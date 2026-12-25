## TASK ID
TASK-XXXX

## Nə dəyişdi
- 

## Nə dəyişmədi (do-not-touch ihlalı yox)
- [ ] lib/data/listingFieldConfig.ts toxunulmadı
- [ ] lib/db/schema.ts toxunulmadı (migration olmadan)
- [ ] lib/utils/listingStatus.ts toxunulmadı
- [ ] Auth faylları toxunulmadı

## dk-validator çıxışı (məcburi)
<!-- Stop hook 5/8 check avtomatik. Tam 8-check: npm run dk:validate -->
```
Verdict: PASS / BLOCK
```

## Checklist
- [ ] Dəyişiklik qeydi `docs/tasks/TASK-XXXX.md` kartında yazıldı
- [ ] Ortaq fayllara toxunulmadı: CHANGELOG, DEVLOG, STATE, SYSTEM-MAP, SYSTEM-AUDIT (L-071, CI yoxlayır)
- [ ] `tsc --noEmit` 0 error
- [ ] Real test keçdi (mock deyil)
- [ ] dk-validator PASS (çıxış yuxarıda)
