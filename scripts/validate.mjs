// Data checks: run before every build. Exits with code 1 on any problem.
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER, PACK_LVL } from './order.mjs';

const read = p => readFileSync(new URL('../src/' + p, import.meta.url), 'utf8');
const errors = [];
const fail = m => errors.push(m);

// CCSE: 300 questions, answer key, translations, explanations
const Q = JSON.parse(read('data/ccse2026.json')), TR = JSON.parse(read('data/tr_all.json')), EX = JSON.parse(read('data/ex_all.json'));
const LIMITS = {1:120, 2:36, 3:24, 4:36, 5:84};
if (Q.length !== 300) fail(`CCSE: expected 300 questions, got ${Q.length}`);
for (const [t, n] of Object.entries(LIMITS)) if (Q.filter(q => q.tarea === +t).length !== n) fail(`CCSE tarea ${t}: expected ${n}`);
for (const q of Q) {
  if (!['a','b','c'].includes(q.ans) || 'abc'.indexOf(q.ans) >= q.opts.length) fail(`CCSE ${q.id}: bad answer`);
  for (const l of ['en','ru','uk']) { const x = TR[q.id]?.[l]; if (!x || x.length !== (q.opts.length === 2 ? 1 : 4)) fail(`CCSE ${q.id}: translation ${l}`); }
  if (!EX[q.id] || EX[q.id].length !== 4 || EX[q.id].some(s => !s)) fail(`CCSE ${q.id}: explanation`);
}

// DELE: evaluate content files in a sandbox with stub globals the content code needs
const content = ['i18n.js','aud.js','aud-b.js','v2-aud.js','v3-aud.js','v4-aud.js','read-a.js','read-b.js','v2-read.js','v2-read-b.js','v3-read.js','v4-read.js','dele.js','gram-b.js','ws.js','more.js','polish.js','vocab.js','tools.js','mock-ws.js','continue.js','lvl.js'];
const ctx = vm.createContext({ console, I18N: undefined, document: { addEventListener(){} }, addEventListener(){} });
const exportNames = 'I18N,AUD,AUDG,AUD_TOPICS,AUD_V2,AUD_V3,AUD_V4,AUDG_V2,AUDG_V3,AUDG_V4,READ_A,READ_B,READ_V2,READ_V3,READ_V4,GRAM,WRITE,SPEAK,VOC';
vm.runInContext(content.map(f => read('js/' + f)).join('\n') + `\n;globalThis.__x = {${exportNames}};`, ctx);
const X = ctx.__x;
[...X.READ_A, ...X.READ_B].forEach(R => R.v = R.v || 1); X.AUD.forEach(a => a.v = a.v || 1); X.AUDG.forEach(g => g.v = g.v || 1);
const READ = [...X.READ_A, ...X.READ_B, ...X.READ_V2, ...X.READ_V3, ...X.READ_V4];
const AUD = [...X.AUD, ...X.AUD_V2, ...X.AUD_V3, ...X.AUD_V4], AUDG = [...X.AUDG, ...X.AUDG_V2, ...X.AUDG_V3, ...X.AUDG_V4];
const ids = [...READ.map(r => r.id), ...AUD.map(a => a.id), ...AUDG.map(g => g.id)];
if (new Set(ids).size !== ids.length) fail('DELE: duplicate ids');
for (const v of [1,2,3,4]) {
  const r = [1,2,3,4].map(n => READ.filter(R => R.v === v && R.task === n).reduce((s,R) => s + R.qs.length, 0));
  const a = [1,2].map(n => AUD.filter(x => x.v === v && x.task === n).length).concat([3,4].map(n => AUDG.find(g => g.v === v && g.task === n)?.qs.length || 0));
  if (r.join() !== '5,8,6,6') fail(`DELE v${v} reading counts ${r}`);
  if (a.join() !== '6,6,6,7') fail(`DELE v${v} listening counts ${a}`);
}
for (const R of READ) {
  for (const l of ['en','ru','uk']) if (!R.textTr?.[l]) fail(`${R.id}: text translation ${l}`);
  R.qs.forEach((q, k) => {
    if (!(q.a >= 0 && q.a < q.o.length)) fail(`${R.id}:${k} answer`);
    for (const l of ['en','ru','uk']) if (!q.tr?.[l]) fail(`${R.id}:${k} tr ${l}`);
    for (const l of ['es','en','ru','uk']) if (!q.tip?.[l]) fail(`${R.id}:${k} tip ${l}`);
  });
}
for (const a of AUD) {
  if (!(a.ans >= 0 && a.ans < a.opts.length)) fail(`${a.id} answer`);
  if (!X.AUD_TOPICS[a.topic]) fail(`${a.id} topic`);
  for (const l of ['en','ru','uk']) if (!a.tr?.[l] || a.tr[l].length !== 5 + a.lines.length) fail(`${a.id} tr ${l}`);
  for (const l of ['es','en','ru','uk']) if (!a.tip?.[l]) fail(`${a.id} tip ${l}`);
}
for (const G of AUDG) G.qs.forEach((q, k) => {
  const max = G.select ? G.stmts.length : G.names.length;
  if (!(q.a >= 0 && q.a < max)) fail(`${G.id}:${k} answer`);
  for (const l of ['es','en','ru','uk']) if (!q.tip?.[l]) fail(`${G.id}:${k} tip ${l}`);
});
for (const s of X.SPEAK.t2) {
  if (!s.photo || !s.photo.by || !s.photo.u || !existsSync(new URL('../public/photos/' + s.photo.f + '.webp', import.meta.url))) fail(`speaking ${s.id}: photo or credit`);
  if (!X.SPEAK.t3.some(d => d.link === s.id)) fail(`speaking ${s.id}: no task 3`);
}
for (const d of X.SPEAK.t3) if (!d.sample || d.sample.length !== d.lines.length) fail(`speaking ${d.id}: sample answers`);
for (const g of X.GRAM) for (const f of ['rule', 'mnemo']) for (const l of ['es','en','ru','uk']) if (!g[f] || !String(g[f][l] || '').trim()) fail(`grammar ${g.id}: no ${f} (${l})`);
for (const g of X.GRAM) [...g.diag, ...g.prac].forEach((it, k) => { if (!it.s.includes('___') || !(it.a >= 0 && it.a < it.o.length)) fail(`grammar ${g.id}:${k}`); });

for (const T of X.VOC) T.w.forEach((w, k) => { if (w.length !== 4 || w.some(x => !x)) fail(`vocab ${T.id}:${k}`); });
if (X.VOC.length !== 9) fail('vocab: expected 9 topics');

// DELE B1 / B2 packs: structure as in the Instituto Cervantes specifications
const SPEC = {
  B2: { r: [['mc',6],['match',10],['frag',6],['cloze',14]], a: [['amc',6],['awho',6],['along',6],['amatch',6],['along',6]], w: [[150,180],[150,180]], s: ['prop','photo','survey'] },
  B1: { r: [['match',6],['mc',6],['match',6],['frag',6],['cloze',6]], a: [['amc',6],['along',6],['along',6],['amatch',6],['awho',6]], w: [[100,120],[130,150]], s: ['mono','conv','photo','role'] }
};
const lv = {};
const wcount = s => (String(s).match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g) || []).length;
const photos = new Set(X.SPEAK.t2.map(s => s.photo.f));
for (const [l, files] of Object.entries(PACK_LVL)) {
  const c = vm.createContext({ LVL: {} }); c.lvlAdd = (L, v, d) => { (c.LVL[L] = c.LVL[L] || {})[v] = d; };
  files.forEach(f => vm.runInContext(read('js/' + f), c));
  lv[l] = Object.keys(c.LVL[l] || {}).length;
  for (const [v, D] of Object.entries(c.LVL[l] || {})) {
    const at = `${l} v${v}`, sp = SPEC[l];
    const items = T => T.qs ? T.qs.length : T.ans ? T.ans.length : T.items.length;
    ['r','a'].forEach(p => {
      if (D[p].length !== sp[p].length) fail(`${at} ${p}: expected ${sp[p].length} tasks`);
      D[p].forEach((T, i) => {
        const [type, n] = sp[p][i] || [];
        if (T.type !== type || items(T) !== n) fail(`${at} ${p}${i+1}: expected ${type} with ${n} items, got ${T.type} with ${items(T)}`);
        if (!T.title || !T.instr) fail(`${at} ${p}${i+1}: title/instructions`);
        const gaps = T.text ? (T.text.match(/\[(\d+)\]/g) || []).length : 0;
        if (T.type === 'mc' || T.type === 'along') T.qs.forEach((q, k) => { if (q.o.length !== 3 || !(q.a >= 0 && q.a < 3) || !q.tip) fail(`${at} ${p}${i+1}.${k+1}`); });
        if (T.type === 'amc') T.items.forEach((q, k) => { if (q.o.length !== 3 || !(q.a >= 0 && q.a < 3) || !q.tip || !q.lines.length) fail(`${at} ${p}${i+1}.${k+1}`); });
        if (T.type === 'match') T.qs.forEach((q, k) => { if (!(q.a >= 0 && q.a < T.texts.length) || !q.tip) fail(`${at} ${p}${i+1}.${k+1}`); });
        if (T.type === 'awho') { if (T.names.length !== 2) fail(`${at} ${p}${i+1}: two names`); T.qs.forEach((q, k) => { if (!(q.a >= 0 && q.a < 3) || !q.tip) fail(`${at} ${p}${i+1}.${k+1}`); }); }
        if (T.type === 'frag') { if (T.frags.length !== n + 2 || gaps !== n || new Set(T.ans).size !== n || T.ans.some(a => a >= T.frags.length) || T.tips.length !== n) fail(`${at} ${p}${i+1}: fragments`); }
        if (T.type === 'cloze') { if (gaps !== n || T.opts.length !== n || T.opts.some(o => o.length !== 3) || T.ans.some((a, k) => !(a >= 0 && a < 3)) || T.tips.length !== n) fail(`${at} ${p}${i+1}: cloze`); }
        if (T.type === 'amatch') { if (T.stmts.length !== 9 || T.items.length !== n || new Set(T.ans).size !== n || T.ans.some(a => a >= 9) || T.tips.length !== n) fail(`${at} ${p}${i+1}: statements`); }
      });
    });
    if (D.w.length !== 2) fail(`${at}: two writing tasks`);
    D.w.forEach((W, i) => { const [a, b] = sp.w[i]; if (W.words[0] !== a || W.words[1] !== b) fail(`${at} w${i+1}: words ${a}-${b}`);
      (W.opts || [W]).forEach(o => { const m = wcount(o.model); if (!o.instr || m < a || m > b + 10) fail(`${at} w${i+1}: model has ${m} words`); });
      if (!W.check || !W.check.length) fail(`${at} w${i+1}: checklist`); });
    if (D.s.map(x => x.kind).join() !== sp.s.join()) fail(`${at} s: expected ${sp.s.join(', ')}`);
    D.s.forEach((x, i) => { if (!x.model || !x.instr || !x.min) fail(`${at} s${i+1}`); if (x.photo && !photos.has(x.photo)) fail(`${at} s${i+1}: unknown photo ${x.photo}`); });
  }
}

// Interface strings: every language has the same keys as Spanish
const keys = l => Object.keys(X.I18N[l]).sort().join();
for (const l of ['en','ru','uk']) if (keys(l) !== keys('es')) fail(`i18n ${l}: keys differ from es`);

if (!JS_ORDER.every(f => { try { read('js/' + f); return true; } catch { return false; } })) fail('build: missing js file');

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK · CCSE 300 · DELE A2 ${READ.length} reading texts, ${AUD.length + AUDG.length} listening items, ${X.GRAM.length} grammar topics · B1 ${lv.B1} versions · B2 ${lv.B2} versions`);
