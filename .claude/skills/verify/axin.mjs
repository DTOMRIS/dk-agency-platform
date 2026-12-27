/**
 * Əsas axınlar — ziyarətçi, üzv və admin kimi tıklayır, nəticəni lokal bazaya HƏQİQƏTƏN yazıb geri oxuyur.
 * (e2e/ testləri yazmır: onlar canlı bazaya qoşulmuş serverdə də işləyə bilər. Bu fayl yalnız basla.sh serveri üçündür.)
 *
 *   node .claude/skills/verify/axin.mjs            # çıxış kodu 0 = hamısı keçdi; şəkillər $VERIFY_ASILI/sekil/
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const KOK = resolve(import.meta.dirname, '../../..');
const { chromium } = createRequire(join(KOK, 'x.js'))('@playwright/test');
const ASILI = process.env.VERIFY_ASILI ?? '/tmp/dk-verify';
const SEKIL = join(ASILI, 'sekil');
// Bu robot bazaya YAZIR: yalnız basla.sh-in açdığı (saxta bazalı) serverə bağlanır, 3000-dəki təsadüfi serverə yox
let port;
try {
  process.kill(Number(readFileSync(join(ASILI, 'app.pid'), 'utf8')), 0);
  port = readFileSync(join(ASILI, 'port'), 'utf8').trim();
} catch {
  console.error('✗ lokal yoxlama serveri açıq deyil — əvvəl: bash .claude/skills/verify/basla.sh');
  process.exit(2);
}
const BASE = `http://localhost:${port}`;
const SIFRE = 'Lokal-Yoxlama-1';
mkdirSync(SEKIL, { recursive: true });

const hazir = process.env.PW_CHROMIUM_PATH ?? ['/opt/pw-browsers/chromium'].find(existsSync);
const brauzer = await chromium.launch(hazir ? { executablePath: hazir } : {});
// Giriş limiti (IP başına 5 cəhd / 15 dəq.) təkrar işlətməyə mane olmasın: hər işə salma öz saxta ünvanı ilə gəlir
const IP = `10.${[0, 0, 0].map(() => Math.floor(Math.random() * 250) + 1).join('.')}`;
let sehv = 0;

async function axin(ad, is, { en = 1280 } = {}) {
  const ctx = await brauzer.newContext({ viewport: { width: en, height: en < 500 ? 844 : 900 }, locale: 'az-AZ', extraHTTPHeaders: { 'x-forwarded-for': IP } });
  await ctx.addInitScript(() => localStorage.setItem('dk_user_language_set', 'e2e')); // dil yönləndirməsi olmasın (L-053)
  const s = await ctx.newPage();
  s.setDefaultTimeout(20_000);
  const xeta = [];
  s.on('pageerror', (e) => xeta.push(e.message));
  try {
    await is(s);
    if (xeta.length) throw new Error(`brauzer xətası: ${xeta[0]}`);
    console.log(`✓ ${ad}`);
  } catch (e) {
    sehv++;
    console.log(`✗ ${ad}\n    ${String(e.message).split('\n').slice(0, 3).join(' | ')}`);
  }
  await s.screenshot({ path: join(SEKIL, `${ad.replace(/[^\p{L}\d]+/gu, '-')}.png`) }).catch(() => {});
  await ctx.close();
}
const tut = (sert, mesaj) => { if (!sert) throw new Error(mesaj); };

async function giris(s, email, sifre = SIFRE) {
  await s.goto(`${BASE}/auth/login`, { waitUntil: 'networkidle' });
  await s.fill('#login-email', email);
  await s.fill('input[type="password"]', sifre);
  const [cavab] = await Promise.all([
    s.waitForResponse((r) => r.url().includes('/api/') && r.url().includes('auth') && r.request().method() === 'POST'),
    s.locator('[data-testid="login-form"] button[type="submit"]').click(),
  ]);
  return cavab.status();
}

const iz = `Lokal sınaq ${Date.now()}`;

await axin('səhv şifrə içəri buraxmır', async (s) => {
  const kod = await giris(s, 'admin@dkagency.com.tr', 'yanlis-sifre');
  tut(kod >= 400, `səhv şifrə HTTP ${kod}`);
  await s.goto(`${BASE}/dashboard`);
  tut(s.url().includes('/auth/login'), `girişsiz /dashboard açıldı: ${s.url()}`);
});

await axin('üzv admin panelə girə bilmir', async (s) => {
  tut((await giris(s, 'test@test.com')) === 200, 'üzv girişi alınmadı');
  await s.goto(`${BASE}/dashboard`);
  tut(s.url().includes('/b2b-panel'), `üzv ${s.url()} ünvanında qaldı`);
  const r = await s.request.get(`${BASE}/api/admin/members`);
  tut(r.status() === 401 || r.status() === 403, `üzv üçün admin API HTTP ${r.status()}`);
});

await axin('ziyarətçi sayt formundan mesaj göndərir', async (s) => {
  await s.goto(BASE, { waitUntil: 'networkidle' });
  await s.mouse.wheel(0, 1500);
  await s.getByTestId('whatsapp-float').click();
  const f = s.getByTestId('message-form');
  await f.locator('input[name="name"]').fill(iz);
  await f.locator('input[name="phone"]').fill('+994 50 123 45 67');
  await f.locator('textarea[name="message"]').fill('Food cost hesabatı haqqında məlumat istəyirəm');
  await f.getByRole('button', { name: 'Göndər', exact: true }).click();
  await s.getByTestId('message-form-sent').waitFor();
});

await axin('admin həmin mesajı müraciətlərdə görür', async (s) => {
  tut((await giris(s, 'admin@dkagency.com.tr')) === 200, 'admin girişi alınmadı');
  await s.goto(`${BASE}/dashboard/muracietler`);
  await s.getByText(iz).filter({ visible: true }).first().waitFor();
});

await axin('elanlar siyahısı və elan səhifəsi açılır', async (s) => {
  await s.goto(`${BASE}/ilanlar`);
  // Hidrasiyadan əvvəlki klik itir (L-053); networkidle isə şəkil hostu bağlı olanda heç gəlmir — ona görə təkrar basılır
  const detal = s.getByText('Elanın detalları');
  for (let i = 0; i < 8 && !(await detal.isVisible()); i++) {
    await s.getByText('Elana bax').first().click({ timeout: 2000 }).catch(() => {});
    await s.waitForTimeout(1000);
  }
  await detal.waitFor({ timeout: 2000 });
});

await axin('ictimai səhifələr 390 px-də yana daşmır', async (s) => {
  for (const yol of ['/', '/tanitim', '/toolkit', '/blog', '/haberler', '/ilanlar', '/kitablar', '/ru', '/en', '/tr']) {
    const r = await s.goto(BASE + yol);
    tut(r.status() === 200, `${yol} HTTP ${r.status()}`);
    const d = await s.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    tut(d <= 0, `${yol} ${d}px yana daşır`);
  }
}, { en: 390 });

await brauzer.close();
console.log(sehv ? `\n${sehv} axın sındı · şəkillər: ${SEKIL}` : `\nHamısı keçdi · şəkillər: ${SEKIL}`);
process.exit(sehv ? 1 : 0);
