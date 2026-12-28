/**
 * LOKAL BAZA — DK Agency-ni canlı bazaya toxunmadan işə salmaq üçün (verify skill-i).
 *
 * PGlite (yaddaşda Postgres) + `lib/db/schema.ts` (drizzle-kit export) + əl ilə yazılmış miqrasiyalar + Neon HTTP təqlidi.
 * Niyə jurnaldakı miqrasiyalar yox: onlar bazanı tam qurmur — `listings`-in 17, `news_articles`-in 12 sütunu və
 * `restaurant_audits`, `restaurant_audit_actions` heç bir miqrasiyada yoxdur (TASK-0607). Yeni əl miqrasiyası burada işləyir.
 * Nümunə data burada yox, `lib/db/seed.ts`-dədir (basla.sh işlədir). Proses dayananda baza itir.
 */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const KOK = resolve(import.meta.dirname, '../../..');
const PORT = Number(process.env.VERIFY_BAZA_PORT ?? 5456);
const asili = createRequire(join(resolve(process.env.VERIFY_ASILI ?? '/tmp/dk-verify'), 'x.js'));
const { PGlite } = asili('@electric-sql/pglite');

const pg = new PGlite();
const qovluq = join(KOK, 'drizzle');
const jurnal = JSON.parse(readFileSync(join(qovluq, 'meta/_journal.json'), 'utf8')).entries.map((e) => `${e.tag}.sql`);
const qalan = readdirSync(qovluq).filter((f) => f.endsWith('.sql') && !jurnal.includes(f)).sort();
await pg.exec(readFileSync(process.env.VERIFY_SXEM, 'utf8'));
for (const f of qalan) {
  try {
    await pg.exec(readFileSync(join(qovluq, f), 'utf8'));
  } catch (e) {
    console.error(`✗ miqrasiya ${f}: ${e.message}`);
    process.exit(1);
  }
}

// ── Neon HTTP təqlidi: dəyərlər Postgres mətni kimi qayıdır, tipi sürücü özü çevirir ──
const oldugu = (v) => v;
const xam = new Proxy({}, { get: () => oldugu, has: () => true });
async function sorgu(db, { query, params = [] }, massiv) {
  const r = await db.query(query, params, { rowMode: massiv ? 'array' : 'object', parsers: xam, serializers: xam });
  return {
    command: (query.trim().match(/^[a-z]+/i)?.[0] ?? '').toUpperCase(),
    rowCount: r.affectedRows || r.rows.length,
    rows: r.rows,
    rowAsArray: massiv,
    fields: r.fields.map((f) => ({
      name: f.name, dataTypeID: f.dataTypeID, tableID: 0, columnID: 0, dataTypeSize: -1, dataTypeModifier: -1, format: 'text',
    })),
  };
}

createServer(async (req, res) => {
  const cavab = (kod, g) => {
    res.writeHead(kod, { 'content-type': 'application/json' });
    res.end(JSON.stringify(g));
  };
  let govde = '';
  for await (const h of req) govde += h;
  try {
    const g = JSON.parse(govde);
    const massiv = req.headers['neon-array-mode'] === 'true';
    if (!g.queries) return cavab(200, await sorgu(pg, g, massiv));
    const results = await pg.transaction(async (tx) => {
      const n = [];
      for (const q of g.queries) n.push(await sorgu(tx, q, massiv));
      return n;
    });
    cavab(200, { results });
  } catch (e) {
    // SQL xətası həmişə loga düşür: tətbiq bəzi səhifələrdə xətanı udub boş siyahı göstərir
    console.error('✗ SQL:', e.message, '\n ', govde.slice(0, 300));
    cavab(400, {
      message: e.message, code: e.code, detail: e.detail, hint: e.hint, constraint: e.constraint,
      table: e.table, column: e.column, severity: e.severity, position: e.position,
    });
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`✓ lokal baza hazırdır · 127.0.0.1:${PORT} · sxem + ${qalan.length} miqrasiya`);
});
