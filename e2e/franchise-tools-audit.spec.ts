import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { FRANCHBOOK_OUTLINE } from '../lib/data/franchbookOutline';
const az = JSON.parse(readFileSync('messages/az.json','utf8'));
const book = az.franchise.franchbook;
const values = { brand: 'Audit Café', sector: 'Restoran', operationDescription: 'A sufficiently detailed operating description.', standards: 'Documented operating standards.', staff: 'Defined roles and training plan.', supply: 'Approved suppliers and goods control.', openingProcess: 'A clear opening and daily control process.' };
const fixture = Object.fromEntries(FRANCHBOOK_OUTLINE.map(({key})=>[key,{purpose:'Purpose for review.',procedure:['A documented step.'],controls:['A control to review.'],template:'Template for human review.'}]));

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('dk_user_language_set','e2e'));
  await page.route('**/api/franchise/readiness-report', route=>route.fulfill({json:{report:'Test response. No AI request.'}}));
});
for (const locale of ['', '/en', '/ru', '/tr']) {
  test(`all five subpages and ROI validation ${locale || 'az'}`, async ({ page }) => {
    await page.setViewportSize({width:390,height:844});
    for (const slug of ['radar','hazirliq-testi','alici-cheklisti','francbuk-generatoru','roi-kalkulyatoru']) {
      expect((await page.goto(`${locale}/franchise/${slug}`))?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByTestId('franchise-tool-shell')).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    }
    await expect(page.getByTestId('roi-annual')).toBeEnabled();
    await expect(page.getByTestId('roi-line-netProfit')).toHaveText(/31[.,\s]?200 ₼/);
    const annual = await page.getByTestId('roi-value').textContent();
    await page.getByTestId('roi-monthly').click();
    await expect(page.getByTestId('roi-line-netProfit')).toHaveText(/2[.,\s]?600 ₼/);
    await expect(page.getByTestId('roi-value')).toHaveText(annual!);
    const margin = page.getByTestId('roi-marginPercent').locator('input');
    await margin.fill('101');
    await expect(page.getByTestId('roi-error')).toBeVisible();
    await expect(page.getByTestId('roi-value')).toHaveText('–');
    await margin.fill('60');
    await expect(page.getByTestId('roi-error')).toHaveCount(0);
    await margin.fill('abc');
    await expect(page.getByTestId('roi-value')).toHaveText('–');
    await margin.fill('60');
    await expect(page.getByTestId('roi-value')).toHaveText(annual!);
  });
}

test('Radar exposes sources, four US references and a keyboard-safe retryable interest form', async ({ page }) => {
  let attempts=0;
  await page.route('**/api/lead/franchise-radar',async route=>{attempts++;await route.fulfill({status:attempts===1?503:200,json:{success:attempts>1}})});
  await page.goto('/franchise/radar');
  await expect(page.getByTestId('radar-verified')).toBeEnabled();
  await expect(page.locator('[data-testid^="radar-brand-"]')).toHaveCount(10);
  await page.getByTestId('radar-verified').click();
  await expect(page.locator('[data-testid^="radar-brand-"]')).toHaveCount(4);
  await page.getByTestId('radar-search').fill('Dunkin');
  await expect(page.locator('[data-testid^="radar-brand-"]')).toHaveCount(1);
  await expect(page.getByTestId('radar-source-dunkin')).toHaveAttribute('href','https://www.franchising.inspirebrands.com/dunkin');
  const interest=page.getByTestId('radar-interest-dunkin');
  await interest.click();
  const dialog=page.getByTestId('franchise-radar-dialog');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(interest).toBeFocused();
  await interest.click();
  await dialog.locator('input').nth(0).fill('Audit Preview');
  await dialog.locator('input').nth(1).fill('audit@example.invalid');
  await dialog.locator('input[type=checkbox]').check();
  await dialog.getByRole('button',{name:az.franchiseRadar.lead.submit,exact:true}).click();
  await expect(dialog.getByRole('alert')).toBeVisible();
  await dialog.getByRole('button',{name:az.franchiseRadar.lead.submit,exact:true}).click();
  await expect(dialog).toContainText(az.franchiseRadar.lead.successTitle);
});

test('manual keeps inputs after network failure, retries, exports local-language text and recovers failed saves', async ({ page }) => {
  await page.addInitScript(v=>localStorage.setItem('dk-franchbook-generator',JSON.stringify({step:5,values:v})),values);
  let posts=0,patches=0;
  let releaseGeneration!: () => void;
  let releaseSave!: () => void;
  const generationGate = new Promise<void>(resolve => { releaseGeneration = resolve; });
  const saveGate = new Promise<void>(resolve => { releaseSave = resolve; });
  await page.route('**/api/franchise/franchbook',async route=>{
    if(route.request().method()==='POST'){posts++;if(posts===1){await route.abort('failed');return;}if(posts===2){await route.fulfill({json:{projectId:91,content:{}}});return;}await generationGate;await route.fulfill({json:{projectId:91,content:fixture}});return;}
    patches++;if(patches===1){await route.abort('failed');return;}
    await saveGate;
    expect(route.request().postDataJSON().status).toBe('generated');
    await route.fulfill({json:{success:true}});
  });
  await page.goto('/franchise/francbuk-generatoru');
  await page.getByRole('button',{name:book.generate,exact:true}).click();
  await expect(page.locator('main').getByRole('alert')).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem('dk-franchbook-generator'))).not.toBeNull();
  await page.getByRole('button',{name:book.generate,exact:true}).click();
  await expect(page.locator('main').getByRole('alert')).toBeVisible();
  await page.getByRole('button',{name:book.generate,exact:true}).click();
  await expect(page.locator('main textarea').first()).toBeDisabled();
  await expect(page.getByRole('button',{name:new RegExp(book.back)}).first()).toBeDisabled();
  releaseGeneration();
  await expect(page.getByRole('heading',{level:1})).toHaveText(values.brand);
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:book.result.export,exact:true}).click()]);
  const path=await download.path();
  expect(readFileSync(path!,'utf8')).toContain(book.export.documentTitle);
  expect(readFileSync(path!,'utf8')).toContain(book.export.reviewNote);
  await page.getByRole('button',{name:book.result.save,exact:true}).click();
  await expect(page.locator('main').getByRole('alert')).toContainText(az.franchiseReview.saveError);
  await page.getByRole('button',{name:book.result.save,exact:true}).click();
  await expect(page.locator('main textarea').first()).toBeDisabled();
  releaseSave();
  await expect(page.getByRole('button',{name:book.result.saved,exact:true})).toBeVisible();
  const editor = page.locator('main textarea').first();
  await editor.focus();
  await editor.evaluate(node => (node as HTMLTextAreaElement).setSelectionRange(0, 0));
  await editor.pressSequentially('abc');
  await expect(editor).toBeFocused();
  await expect(editor).toHaveValue('abcPurpose for review.');
  await expect(page.getByRole('button',{name:book.result.save,exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:book.result.saved,exact:true})).toHaveCount(0);
});

test('manual corrupt progress and member lock are recoverable; API still denies anonymous generation', async ({ page, request }) => {
  await page.addInitScript(()=>localStorage.setItem('dk-franchbook-generator','{"step":999,"values":{}}'));
  await page.goto('/franchise/francbuk-generatoru');
  await expect(page.getByTestId('franchise-assessment-start')).toBeEnabled();
  await page.evaluate(v=>localStorage.setItem('dk-franchbook-generator',JSON.stringify({step:5,values:v})),values);
  await page.route('**/api/franchise/franchbook',route=>route.fulfill({status:403,json:{error:'locked',requiredTier:'usta'}}));
  // Navigate without rerunning the corrupt-storage init script.
  await page.getByTestId('franchise-assessment-start').click();
  await page.getByRole('textbox').nth(0).fill(values.brand);
  await page.getByRole('textbox').nth(1).fill(values.sector);
  await page.getByRole('button',{name:book.next,exact:true}).click();
  for(const text of [values.operationDescription,values.standards,values.staff,values.supply,values.openingProcess]) {
    await page.getByRole('textbox').first().fill(text);
    const generate=page.getByRole('button',{name:book.generate,exact:true});
    if(await generate.count()){await generate.click();break;}
    await page.getByRole('button',{name:book.next,exact:true}).click();
  }
  await expect(page.getByRole('heading',{level:1})).toHaveText(book.locked.title);
  await expect(page.locator('main a[href*="/auth/login"]')).toHaveAttribute('href',/next=.*francbuk-generatoru/);
  expect(await page.evaluate(()=>localStorage.getItem('dk-franchbook-generator'))).not.toBeNull();
  const denied=await request.post('/api/franchise/franchbook',{data:{}});
  expect(denied.status()).toBe(401);
});
