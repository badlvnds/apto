// ---------- DELE B1 / B2 mock exams ----------
// Content lives in level packs (src/js/lvl/*.js), loaded only when a level is picked. Each pack calls lvlAdd(level, version, data).
// Task types follow the official Instituto Cervantes specifications; texts and recordings are Apto's own.
const LVL = {B1:{}, B2:{}};
const LVL_PACK = {B1:'__PACK_B1__', B2:'__PACK_B2__'};
const LVL_SPEC = {
  B1:{r:70, a:40, w:60, s:15, prep:15},
  B2:{r:70, a:40, w:80, s:20, prep:20}
};
const LVL_LOADING = {};
let LM = null;   // the level mock in progress
function lvlAdd(l, v, d){ LVL[l][v] = d; }
function loadLvl(l){
  if (Object.keys(LVL[l]).length) return Promise.resolve();
  return LVL_LOADING[l] || (LVL_LOADING[l] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = LVL_PACK[l]; s.onload = ok; s.onerror = () => { LVL_LOADING[l] = null; no(); }; document.head.appendChild(s); }));
}
const lvlVers = l => Object.keys(LVL[l]).map(Number).sort((a,b) => a-b);
const lvlData = () => LVL[LM.l][LM.v];
const LET = 'ABCDEFGHIJKLMN';
const nItems = T => T.qs ? T.qs.length : T.ans ? T.ans.length : T.items ? T.items.length : 0;
const partItems = (D, p) => D[p].reduce((s, T) => s + nItems(T), 0);
const paras = s => s.split(/\n\n+/).map(p => `<p>${p}</p>`).join('');

// ---------- level switch (A2 / B1 / B2) on the DELE mock screen ----------
function lvlChipsHTML(){
  const T_ = t(), cur = S.set.dlvl || 'A2';
  return `<div class="filters lvlpick" role="group" aria-label="${esc(T_.lvPick)}"><span class="note">${esc(T_.lvPick)}</span>${['A2','B1','B2'].map(l => `<button type="button" class="chip" data-lvl="${l}" aria-pressed="${l===cur}">${l}</button>`).join('')}</div>`;
}
function wireLvlChips(){ view.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { S.set.dlvl = b.dataset.lvl; save(); go(deleMock); }); }

function lvlHub(l){
  current = deleMock;
  const T_ = t();
  view.innerHTML = `<div class="stack">${backRow(deleHub, 'DELE')}${lvlChipsHTML()}<span class="eyebrow">DELE ${l}</span><h1>${esc(T_.lvMockT(l))}</h1><p class="lede">${esc(T_.lvLoading)}</p></div>`;
  wireBack(deleHub); wireLvlChips();
  loadLvl(l).then(() => { if (current === deleMock && (S.set.dlvl || 'A2') === l) lvlHubView(l); })
    .catch(() => { const p = view.querySelector('.lede'); if (p) p.textContent = T_.lvLoadErr; });
}
function lvlHubView(l){
  const T_ = t(), vs = lvlVers(l), sp = LVL_SPEC[l], full = S.set.mockFull !== false;
  let v = (S.set.lv && S.set.lv[l]) || vs[0];
  if (!vs.includes(v)) v = vs[0];
  if (!vs.length){
    view.innerHTML = `<div class="stack">${backRow(deleHub, 'DELE')}${lvlChipsHTML()}<span class="eyebrow">DELE ${l}</span><h1>${esc(T_.lvMockT(l))}</h1><section class="panel"><p>${esc(T_.lvSoon)}</p></section></div>`;
    wireBack(deleHub); wireLvlChips(); return;
  }
  const D = LVL[l][v];
  const part = (p, name, min, extra) => `<p><b>${esc(name)} · ${min} min</b>${extra?` <span class="note">${esc(extra)}</span>`:''}</p><ul class="focus">${D[p].map((T, i) => `<li><span lang="es">Tarea ${i+1} · ${esc(T.title)}</span>${nItems(T) ? ' · ' + esc(T_.nQ(nItems(T))) : ''}</li>`).join('')}</ul>`;
  view.innerHTML = `<div class="stack">${backRow(deleHub, 'DELE')}${lvlChipsHTML()}<span class="eyebrow">DELE ${l}</span><h1>${esc(T_.lvMockT(l))}</h1>
    <p class="summary">${esc(T_.lvSum(full, sp, partItems(D,'r'), partItems(D,'a')))}</p>
    <p class="note">${esc(T_.lvNote)}</p>
    <section class="panel"><div class="radios">${[['full',T_.lvFull,T_.lvFullSub(sp)],['short',T_.lvShort,T_.lvShortSub(sp)]].map(([k,lb,h])=>`<label class="radio"><input type="radio" name="mkind" value="${k}" ${full===(k==='full')?'checked':''}> <span><b>${esc(lb)}</b><br><span class="note">${esc(h)}</span></span></label>`).join('')}</div></section>
    <section class="panel"><h2>${esc(T_.rulesT)}</h2><ul class="focus">${T_.lvRules(full, sp).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
      <details class="script"><summary>${esc(T_.mDiffT)}</summary><ul class="focus">${T_.lvDiff.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
      <details class="script"><summary>${esc(T_.breakdownT)}</summary>${part('r', T_.partRead, sp.r)}${part('a', T_.partAud, sp.a)}${full ? part('w', T_.partWrite, sp.w) + part('s', T_.partSpeak, sp.s, T_.lvPrep(sp.prep)) : ''}</details></section>
    <section class="panel"><div class="filters" role="group" aria-label="${esc(T_.verPick)}"><span class="note">${esc(T_.verPick)}</span>${[1,2,3,4].map(n=>`<button type="button" class="chip" data-lv="${n}" aria-pressed="${n===v}" ${vs.includes(n)?'':'disabled'}>${n}</button>`).join('')}</div>${vs.length < 4 ? `<p class="note">${esc(T_.lvMoreSoon)}</p>` : ''}</section>
    <section class="panel"><h2>${esc(T_.voices)}</h2>${voiceBoxHTML()}</section>
    <div class="row"><button class="btn primary" id="m-start" type="button">${esc(T_.mockStart)} · DELE ${l} · ${esc(T_.variant)} ${v}</button></div></div>`;
  wireBack(deleHub); wireLvlChips(); wireVoiceBox();
  view.querySelectorAll('input[name=mkind]').forEach(i => i.onchange = () => { S.set.mockFull = i.value === 'full'; save(); lvlHubView(l); });
  view.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { S.set.lv = S.set.lv || {}; S.set.lv[l] = +b.dataset.lv; save(); lvlHubView(l); });
  $('#m-start').onclick = () => { LM = {l, v, full, part:'r', ans:{}, w:{}, plays:{}, end: Date.now() + sp.r*60000}; go(() => lvlRead(0)); };
}

// ---------- shared pieces ----------
function lvlSave(at){ EXAM_ON = true; saveCur({t:'lvl', LM, at}); }
function lvlTimer(onUp){
  stopTimer();
  const tick = () => { const left = LM.end - Date.now(); setTimer(left); warnCheck(LM.end, LM); if (left <= 0){ stopTimer(); onUp(); } };
  tick(); timer = setInterval(tick, 1000);
}
// Options of multiple-choice items are shown in a fixed, shuffled order per item (same for everyone),
// so the right answer is not always in the same place. Data keeps the original order and index.
function permOf(key, n){
  let h = 2166136261; for (const c of `${LM.l}${LM.v}${key}`) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345 >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}
function optBtns(key, opts, cls, keep){
  const ch = LM.ans[key], order = keep ? [...opts.keys()] : permOf(key, opts.length);
  return `<div class="opts ${cls||''}" data-key="${key}">${order.map((k, pos) => `<button type="button" class="opt${ch===k?' sel':''}" data-k="${k}" aria-pressed="${ch===k}"><span class="l">${LET[pos]}</span><span class="ot" lang="es">${esc(opts[k])}</span></button>`).join('')}</div>`;
}
function wireOpts(){
  view.querySelectorAll('.opts[data-key]').forEach(box => box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    LM.ans[box.dataset.key] = +b.dataset.k; save();
    box.querySelectorAll('.opt').forEach(x => { const on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); });
  }));
  view.querySelectorAll('select[data-key]').forEach(s => s.onchange = () => { if (s.value === '') delete LM.ans[s.dataset.key]; else LM.ans[s.dataset.key] = +s.value; save(); });
}
function selHTML(key, labels, aria, shuffle){
  const ch = LM.ans[key], order = shuffle ? permOf(key, labels.length) : [...labels.keys()];
  return `<select data-key="${key}" aria-label="${esc(aria)}" lang="es"><option value="">—</option>${order.map(k => `<option value="${k}" ${ch===k?'selected':''}>${esc(labels[k])}</option>`).join('')}</select>`;
}
// A gapped text: [n] marks become inline selects.
function gapText(text, mk){ return paras(esc(text).replace(/\[(\d+)\]/g, (_, n) => mk(+n - 1))); }
// Listening block: each recording plays twice, as in the exam.
function playHTML(key, lines){
  const T_ = t(), used = LM.plays[key] || 0, left = Math.max(0, 2 - used);
  return `<div class="player" data-play="${key}"><button class="btn primary pl-b" type="button" ${left?'':'disabled'}>${esc(T_.play)}</button><span class="note pl-o" role="status">${esc(left ? T_.playsLeft(left) : T_.noPlays)}</span></div>${noVoiceHTML(lines)}`;
}
function wirePlays(linesOf){
  view.querySelectorAll('[data-play]').forEach(box => {
    const key = box.dataset.play, b = box.querySelector('.pl-b'), o = box.querySelector('.pl-o'), T_ = t();
    b.onclick = () => {
      if (b.dataset.on){ TTS.stop(); b.dataset.on = ''; b.textContent = T_.play; return; }
      if ((LM.plays[key] || 0) >= 2) return;
      LM.plays[key] = (LM.plays[key] || 0) + 1; save();
      view.querySelectorAll('.pl-b').forEach(x => { if (x !== b && x.dataset.on){ x.dataset.on = ''; x.textContent = T_.play; } });
      b.dataset.on = '1'; b.textContent = T_.stop; o.textContent = T_.playsLeft(2 - LM.plays[key]);
      TTS.speak(linesOf(key), 0.95, () => { b.dataset.on = ''; b.textContent = T_.play; if (LM.plays[key] >= 2){ b.disabled = true; o.textContent = T_.noPlays; } });
    };
  });
}

// ---------- reading ----------
function rTaskHTML(T, ti){
  const T_ = t(), k0 = `r${ti}:`;
  const head = `<p class="note" lang="es">${esc(T.instr)}</p>`;
  if (T.type === 'mc') return `${head}<article class="panel doc" lang="es">${T.title?`<h3>${esc(T.title)}</h3>`:''}${paras(esc(T.text))}</article>
    ${T.qs.map((q, k) => `<section class="panel qcard"><span class="eyebrow">${esc(T_.qOf(k+1, T.qs.length))}</span><p class="qtext sm" lang="es">${esc(q.q)}</p>${optBtns(k0+k, q.o)}</section>`).join('')}`;
  if (T.type === 'match') return `${head}${T.texts.map((x, j) => `<article class="panel doc" lang="es"><span class="eyebrow">${LET[j]}${x.t?' · '+esc(x.t):''}</span>${paras(esc(x.b))}</article>`).join('')}
    <section class="panel"><ol class="mlist">${T.qs.map((q, k) => `<li><span lang="es">${esc(q.q)}</span>${selHTML(k0+k, T.texts.map((x, j) => LET[j] + (x.t ? ' · ' + x.t : '')), q.q)}</li>`).join('')}</ol></section>`;
  if (T.type === 'frag') return `${head}<article class="panel doc gapdoc" lang="es">${T.title?`<h3>${esc(T.title)}</h3>`:''}${gapText(T.text, n => `<b class="gapno">(${n+1})</b> ${selHTML(k0+n, T.frags.map((_, j) => LET[j]), T_.lvGap(n+1))}`)}</article>
    <section class="panel"><h3>${esc(T_.lvFrags)}</h3><ol class="frags" lang="es">${T.frags.map((f, j) => `<li><b>${LET[j]}.</b> ${esc(f)}</li>`).join('')}</ol></section>`;
  if (T.type === 'cloze') return `${head}<article class="panel doc gapdoc" lang="es">${T.title?`<h3>${esc(T.title)}</h3>`:''}${gapText(T.text, n => `<b class="gapno">(${n+1})</b> ${selHTML(k0+n, T.opts[n], T_.lvGap(n+1), true)}`)}</article>`;
  return '';
}
function lvlRead(i){
  current = () => lvlRead(i);
  const T_ = t(), D = lvlData(), T = D.r[i], last = i === D.r.length - 1;
  view.innerHTML = `<div class="stack mock"><span class="eyebrow">DELE ${LM.l} · ${esc(T_.partRead)} · Tarea ${i+1}/${D.r.length}</span><h2 class="task-t" lang="es">${esc(T.title)}</h2>
    ${rTaskHTML(T, i)}
    <div class="row">${i?`<button class="btn" id="m-prev" type="button">${esc(T_.prevTask)}</button>`:''}<span class="sp"></span><button class="btn primary" id="m-next" type="button">${esc(last ? T_.toAud : T_.nextTask)}</button></div></div>`;
  lvlSave({p:'r', i}); wireOpts();
  const pv = $('#m-prev'); if (pv) pv.onclick = () => go(() => lvlRead(i-1));
  $('#m-next').onclick = () => last ? lvlToAud() : go(() => lvlRead(i+1));
  lvlTimer(lvlToAud);
}
function lvlToAud(){ TTS.stop(); LM.part = 'a'; LM.warned = false; LM.end = Date.now() + LVL_SPEC[LM.l].a*60000; go(() => lvlAud(0)); }

// ---------- listening ----------
function aTaskHTML(T, ti){
  const T_ = t(), k0 = `a${ti}:`, head = `<p class="note" lang="es">${esc(T.instr)}</p>`;
  if (T.type === 'amc') return head + T.items.map((it, k) => `<section class="panel qcard"><span class="eyebrow">${esc(T_.recOf(k+1, T.items.length))}</span>${playHTML(`${k0}${k}`, it.lines)}<p class="qtext sm" lang="es">${esc(it.q)}</p>${optBtns(k0+k, it.o)}</section>`).join('');
  if (T.type === 'along') return `${head}<section class="panel">${T.intro?`<p lang="es">${esc(T.intro)}</p>`:''}${playHTML(k0+'x', T.lines)}</section>
    ${T.qs.map((q, k) => `<section class="panel qcard"><span class="eyebrow">${esc(T_.qOf(k+1, T.qs.length))}</span><p class="qtext sm" lang="es">${esc(q.q)}</p>${optBtns(k0+k, q.o)}</section>`).join('')}`;
  if (T.type === 'awho') return `${head}<section class="panel">${T.intro?`<p lang="es">${esc(T.intro)}</p>`:''}${playHTML(k0+'x', T.lines)}</section>
    <section class="panel"><ol class="mlist">${T.qs.map((q, k) => `<li><span lang="es">${esc(q.q)}</span>${optBtns(k0+k, [T.names[0], T.names[1], T_.lvNone], 'row3 whoopts', true)}</li>`).join('')}</ol></section>`;
  if (T.type === 'amatch') return `${head}<section class="panel"><h3>${esc(T_.lvStmts)}</h3><ol class="frags" lang="es">${T.stmts.map((s, j) => `<li><b>${LET[j]}.</b> ${esc(s)}</li>`).join('')}</ol></section>
    ${T.items.map((it, k) => `<section class="panel qcard"><span class="eyebrow">${esc(T_.lvPerson(k+1))}</span>${playHTML(`${k0}${k}`, it.lines)}<label class="vrow"><span>${esc(T_.lvStmtFor(k+1))}</span>${selHTML(k0+k, T.stmts.map((_, j) => LET[j]), T_.lvStmtFor(k+1))}</label></section>`).join('')}`;
  return '';
}
function aLinesOf(T, key){ const k = key.split(':')[1]; return k === 'x' ? T.lines : T.items[+k].lines; }
function lvlAud(i){
  current = () => lvlAud(i);
  const T_ = t(), D = lvlData(), T = D.a[i], last = i === D.a.length - 1;
  view.innerHTML = `<div class="stack mock"><span class="eyebrow">DELE ${LM.l} · ${esc(T_.partAud)} · Tarea ${i+1}/${D.a.length}</span><h2 class="task-t" lang="es">${esc(T.title)}</h2>
    ${aTaskHTML(T, i)}
    <div class="row">${i?`<button class="btn" id="m-prev" type="button">${esc(T_.prevTask)}</button>`:''}<span class="sp"></span><button class="btn primary" id="m-next" type="button">${esc(!last ? T_.nextTask : LM.full ? T_.toWrite : T_.finishMock)}</button></div></div>`;
  lvlSave({p:'a', i}); wireOpts(); wirePlays(key => aLinesOf(T, key));
  const pv = $('#m-prev'); if (pv) pv.onclick = () => { TTS.stop(); go(() => lvlAud(i-1)); };
  $('#m-next').onclick = () => { TTS.stop(); !last ? go(() => lvlAud(i+1)) : lvlAfterAud(); };
  lvlTimer(lvlAfterAud);
}
function lvlAfterAud(){ TTS.stop(); if (LM.full){ LM.part = 'w'; LM.warned = false; LM.end = Date.now() + LVL_SPEC[LM.l].w*60000; go(lvlWrite); } else lvlFinish(); }

// ---------- writing ----------
function inputHTML(x, key){
  const T_ = t();
  if (!x) return '';
  if (x.kind === 'text') return `<article class="panel doc" lang="es">${x.from?`<span class="eyebrow">${esc(x.from)}</span>`:''}${paras(esc(x.text))}</article>`;
  if (x.kind === 'audio') return `<section class="panel"><p class="note">${esc(T_.lvListenFirst)}</p>${playHTML(key, x.lines)}</section>`;
  if (x.kind === 'chart'){ const max = Math.max(...x.rows.map(r => r[1]));
    return `<article class="panel doc" lang="es"><h3>${esc(x.title)}</h3><div class="tareas">${x.rows.map(r => `<div class="trow"><span class="tt">${esc(r[0])}</span><span class="tc">${r[1]}${esc(x.unit||'')}</span><div class="track"><i class="m" style="width:${Math.round(r[1]/max*100)}%"></i></div></div>`).join('')}</div>${x.src?`<p class="note">${esc(x.src)}</p>`:''}</article>`; }
  return '';
}
function lvlWrite(){
  current = lvlWrite;
  const T_ = t(), D = lvlData();
  view.innerHTML = `<div class="stack mock"><span class="eyebrow">DELE ${LM.l} · ${esc(T_.partWrite)}</span><p class="lede">${esc(T_.lvWriteIntro)}</p>
    ${D.w.map((W, i) => { const st = LM.w[i] || {}, o = W.opts ? (st.o === undefined ? 0 : st.o) : null, cur = W.opts ? W.opts[o] : W;
      return `<h2 lang="es">Tarea ${i+1} · ${esc(W.title)}</h2>
      ${W.opts?`<div class="filters" role="group" aria-label="${esc(T_.lvOptPick)}"><span class="note">${esc(T_.lvOptPick)}</span>${W.opts.map((x, j) => `<button type="button" class="chip" data-wo="${i}:${j}" aria-pressed="${j===o}">${esc(x.label)}</button>`).join('')}</div>`:''}
      ${inputHTML(cur.input, `w${i}:x`)}
      <section class="panel"><p lang="es"><b>${esc(cur.instr)}</b></p><p class="note">${esc(T_.lvWords(W.words[0], W.words[1]))}</p>
        <label class="vrow"><span>${esc(T_.yourText)}</span><textarea class="lw-txt" data-i="${i}" rows="10" lang="es" spellcheck="false">${esc(st.text||'')}</textarea></label>
        <p class="note lw-count" data-i="${i}" role="status"></p><ul class="focus lw-hints" data-i="${i}"></ul></section>`; }).join('')}
    <div class="row"><span class="sp"></span><button class="btn primary" id="m-next" type="button">${esc(T_.toSpeak)}</button></div></div>`;
  lvlSave({p:'w'});
  wirePlays(key => { const i = +key.slice(1).split(':')[0], W = D.w[i], st = LM.w[i] || {}; return (W.opts ? W.opts[st.o||0] : W).input.lines; });
  view.querySelectorAll('[data-wo]').forEach(b => b.onclick = () => { const [i, j] = b.dataset.wo.split(':').map(Number); LM.w[i] = Object.assign(LM.w[i] || {}, {o:j}); save(); lvlWrite(); });
  view.querySelectorAll('.lw-txt').forEach(ta => {
    const i = +ta.dataset.i, W = D.w[i], cnt = view.querySelector(`.lw-count[data-i="${i}"]`), hl = view.querySelector(`.lw-hints[data-i="${i}"]`);
    const upd = () => { const n = wc(ta.value); cnt.textContent = T_.words(n, W.words[0], W.words[1]); cnt.className = 'note lw-count ' + (n >= W.words[0] && n <= W.words[1] ? 'okc' : n > W.words[1] ? 'noc' : ''); hl.innerHTML = writeHints(ta.value, {task: W.letter ? 1 : 2}).map(h => `<li>${esc(h)}</li>`).join(''); };
    ta.oninput = () => { LM.w[i] = Object.assign(LM.w[i] || {}, {text: ta.value}); clearTimeout(ta._t); ta._t = setTimeout(() => { lvlSave({p:'w'}); upd(); }, 400); cnt.textContent = T_.words(wc(ta.value), W.words[0], W.words[1]); };
    upd();
  });
  $('#m-next').onclick = lvlToSpeak;
  lvlTimer(lvlToSpeak);
}
function lvlToSpeak(){ TTS.stop(); LM.part = 's'; LM.warned = false; LM.end = Date.now() + (LVL_SPEC[LM.l].s + LVL_SPEC[LM.l].prep)*60000; go(lvlSpeak); }

// ---------- speaking ----------
function photoOf(f){ return SPEAK.t2.find(s => s.photo.f === f); }
function sTaskHTML(Sp, i){
  const T_ = t();
  let body = '';
  if (Sp.kind === 'prop') body = `<article class="panel doc" lang="es"><p><b>${esc(Sp.situation)}</b></p><p class="note">${esc(T_.lvProps)}</p><ol>${Sp.props.map(p => `<li>${esc(p)}</li>`).join('')}</ol></article>`;
  if (Sp.kind === 'photo'){ const s = photoOf(Sp.photo); body = s ? photoHTML(s) : ''; }
  if (Sp.kind === 'survey') body = inputHTML({kind:'chart', title:Sp.chart.title, rows:Sp.chart.rows, unit:Sp.chart.unit, src:Sp.chart.src});
  if (Sp.kind === 'mono') body = `<article class="panel doc" lang="es"><p><b>${esc(Sp.topic)}</b></p></article>`;
  if (Sp.kind === 'role') body = `<article class="panel doc" lang="es"><p><b>${esc(Sp.role)}</b></p></article>`;
  return `<span class="eyebrow">Tarea ${i+1} · ${esc(T_.lvMins(Sp.min))}</span><h2 lang="es">${esc(Sp.title)}</h2>
    <p class="note" lang="es">${esc(Sp.instr)}</p>${body}
    ${Sp.q && Sp.q.length ? `<section class="panel"><p><b>${esc(T_.lvExaminer)}</b></p><ul class="focus" lang="es">${Sp.q.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
    <section class="panel">${recorderHTML()}</section>`;
}
function lvlSpeak(){
  current = lvlSpeak;
  const T_ = t(), D = lvlData(), sp = LVL_SPEC[LM.l];
  view.innerHTML = `<div class="stack mock"><span class="eyebrow">DELE ${LM.l} · ${esc(T_.partSpeak)}</span><p class="lede">${esc(T_.lvSpeakIntro(sp.prep, sp.s))}</p>
    <div class="player"><span><b>${esc(T_.prep)}</b> · ${sp.prep}:00</span><button class="btn primary" id="ls-prep" type="button">${esc(T_.timerStart)}</button><span class="note mono" id="ls-prep-o"></span></div>
    ${D.s.map((Sp, i) => sTaskHTML(Sp, i)).join('')}
    ${selfCheckHTML()}
    <div class="row"><span class="sp"></span><button class="btn primary" id="m-next" type="button">${esc(T_.finishMock)}</button></div></div>`;
  lvlSave({p:'s'}); wireRecorders();
  let pt = null; const po = $('#ls-prep-o');
  $('#ls-prep').onclick = () => { clearInterval(pt); const end = Date.now() + sp.prep*60000; const tick = () => { const left = end - Date.now(); po.textContent = left > 0 ? fmt(left) : T_.timeUpShort; if (left <= 0) clearInterval(pt); }; tick(); pt = setInterval(tick, 1000); };
  $('#m-next').onclick = () => { clearInterval(pt); recStop(); lvlFinish(); };
  lvlTimer(() => { clearInterval(pt); recStop(); lvlFinish(); });
}

// ---------- scoring and result ----------
function lvlRight(T, k){ return T.type === 'amc' ? T.items[k].a : T.qs ? T.qs[k].a : T.ans[k]; }
function lvlScore(){
  const D = lvlData(), res = {};
  ['r','a'].forEach(p => { let ok = 0, n = 0; const tasks = D[p].map(() => [0,0]);
    D[p].forEach((T, ti) => { for (let k = 0; k < nItems(T); k++){ n++; tasks[ti][1]++; if (LM.ans[`${p}${ti}:${k}`] === lvlRight(T, k)){ ok++; tasks[ti][0]++; } } });
    res[p] = {ok, n, tasks}; });
  S.lmocks = S.lmocks || []; S.lmocks.push({at: Date.now(), l: LM.l, v: LM.v, r:[res.r.ok, res.r.n], a:[res.a.ok, res.a.n]}); save();
  LM.res = res;
}
function lvlFinish(){
  if (!LM || LM.done) return; stopTimer(); TTS.stop(); recStop();
  if (!LM.res) lvlScore();
  LM.done = true; clearCur(); EXAM_ON = false;
  const M = LM; go(() => lvlResult(M));
}
function ansTxt(T, k, j){
  if (j === undefined) return null;
  if (T.type === 'mc') return T.qs[k].o[j];
  if (T.type === 'match') return LET[j] + (T.texts[j].t ? ' · ' + T.texts[j].t : '');
  if (T.type === 'frag') return `${LET[j]}. ${T.frags[j]}`;
  if (T.type === 'cloze') return T.opts[k][j];
  if (T.type === 'amc') return T.items[k].o[j];
  if (T.type === 'along') return T.qs[k].o[j];
  if (T.type === 'awho') return [T.names[0], T.names[1], t().lvNone][j];
  if (T.type === 'amatch') return `${LET[j]}. ${T.stmts[j]}`;
  return String(j);
}
function qOfItem(T, k){
  if (T.type === 'amc') return T.items[k].q;
  if (T.qs) return T.qs[k].q;
  if (T.type === 'amatch') return t().lvPerson(k+1);
  return t().lvGap(k+1);
}
const tipOf = (T, k) => T.type === 'amc' ? T.items[k].tip : T.qs ? T.qs[k].tip : (T.tips || [])[k];
function lvlResult(M){
  current = () => lvlResult(M);
  LM = M; const T_ = t(), D = lvlData(), R = M.res;
  const pts = x => Math.round(x.ok / x.n * 250) / 10;
  const bar = (label, ok, n) => { const p = Math.round(ok/n*100); return `<div class="trow"><span class="tt" lang="es">${esc(label)}</span><span class="tc">${ok}/${n}</span><div class="track"><i class="${barCls(p)}" style="width:${p}%"></i></div></div>`; };
  const review = [];
  ['r','a'].forEach(p => D[p].forEach((T, ti) => { for (let k = 0; k < nItems(T); k++){ const ch = M.ans[`${p}${ti}:${k}`], rt = lvlRight(T, k); if (ch !== rt) review.push({p, ti, k, T, ch, rt}); } }));
  const partName = p => p === 'r' ? T_.partRead : T_.partAud;
  view.innerHTML = `<div class="stack"><span class="eyebrow">DELE ${M.l} · ${esc(T_.variant)} ${M.v}</span><h1>${esc(T_.mockDone)}</h1>
    <section class="panel"><div class="stat"><b style="font-size:28px">${pts(R.r)}</b><span>/ 25 · ${esc(T_.partRead)}</span></div>
      <div class="stat"><b style="font-size:28px">${pts(R.a)}</b><span>/ 25 · ${esc(T_.partAud)}</span></div>
      <p class="note">${esc(T_.lvScoreNote)}</p></section>
    <section class="panel"><h2>${esc(T_.byTask)}</h2><div class="tareas">${['r','a'].map(p => D[p].map((T, ti) => bar(`${partName(p)} · Tarea ${ti+1} · ${T.title}`, R[p].tasks[ti][0], R[p].tasks[ti][1])).join('')).join('')}</div></section>
    ${M.full ? `<section class="panel"><h2>${esc(T_.partWrite)}</h2>${D.w.map((W, i) => { const st = M.w[i] || {}, cur = W.opts ? W.opts[st.o||0] : W, n = wc(st.text||'');
      return `<h3 lang="es">Tarea ${i+1} · ${esc(W.title)}${W.opts?' · '+esc(cur.label):''}</h3><p class="note">${esc(T_.words(n, W.words[0], W.words[1]))}</p>
        ${st.text?`<details class="script"><summary>${esc(T_.lvYourText)}</summary><p lang="es" style="white-space:pre-line">${esc(st.text)}</p></details>`:''}
        ${cur.input && cur.input.kind === 'audio' ? `<details class="script"><summary>${esc(T_.transcript)}</summary><p lang="es">${esc(cur.input.lines.map(l => l.t).join(' '))}</p></details>` : ''}
        <details class="script"><summary>${esc(T_.showModel)}</summary><p lang="es" style="white-space:pre-line">${esc(cur.model)}</p><p class="note">${esc(T_.words(wc(cur.model), W.words[0], W.words[1]))}</p></details>
        <ul class="focus" lang="es">${W.check.map(c => `<li>${esc(c)}</li>`).join('')}</ul>`; }).join('')}</section>
      <section class="panel"><h2>${esc(T_.partSpeak)}</h2>${D.s.map((Sp, i) => `<h3 lang="es">Tarea ${i+1} · ${esc(Sp.title)}</h3><details class="script"><summary>${esc(T_.lvModelAns)}</summary><p lang="es" style="white-space:pre-line">${esc(Sp.model)}</p></details>`).join('')}</section>` : ''}
    ${review.length ? `<section class="panel"><h2>${esc(T_.review)} · ${review.length}</h2><div class="blist">${review.map(x => `<div class="bitem rv"><span class="eyebrow">${esc(partName(x.p))} · Tarea ${x.ti+1}</span>
        <p lang="es"><b>${esc(qOfItem(x.T, x.k))}</b></p><p class="note">${esc(T_.lvYour)}: <span lang="es">${esc(ansTxt(x.T, x.k, x.ch) || T_.lvNoAns)}</span></p>
        <p>${esc(T_.lvRight)}: <b lang="es">${esc(ansTxt(x.T, x.k, x.rt))}</b></p>${tipOf(x.T, x.k)?`<div class="tipbox"><span class="eyebrow">${esc(T_.tipT)}</span><p lang="es">${esc(tipOf(x.T, x.k))}</p></div>`:''}</div>`).join('')}</div></section>` : ''}
    <section class="panel"><h2>${esc(T_.transcript)}</h2>${D.a.map((T, ti) => `<details class="script"><summary lang="es">Tarea ${ti+1} · ${esc(T.title)}</summary>${(T.items ? T.items.map((it, k) => `<p class="note">${esc(T_.recOf(k+1, T.items.length))}</p><p lang="es">${esc(it.lines.map(l => l.t).join(' '))}</p>`) : [`<p lang="es">${esc(T.lines.map(l => (l.s === 'm' ? (T.names ? T.names[1] : '—') : (T.names ? T.names[0] : '—')) + ': ' + l.t).join('\n'))}</p>`]).join('')}</details>`).join('')}</section>
    <div class="actions"><button class="btn primary" id="lr-again" type="button">${esc(T_.lvAgain)}</button><button class="btn" id="lr-hub" type="button">DELE</button></div></div>`;
  $('#lr-again').onclick = () => go(deleMock);
  $('#lr-hub').onclick = () => go(deleHub);
}

// ---------- resume (exam card on home) ----------
function lvlInfo(c){
  const L = c.LM, D = LVL[L.l] && LVL[L.l][L.v];
  let open = 0, total = 0;
  if (D) ['r','a'].forEach(p => D[p].forEach((T, ti) => { for (let k = 0; k < nItems(T); k++){ total++; if (L.ans[`${p}${ti}:${k}`] === undefined) open++; } }));
  return {open, total};
}
function lvlResume(c, finishNow){
  LM = c.LM; LM.done = false;
  loadLvl(LM.l).then(() => {
    if (finishNow) return lvlFinish();
    const at = c.at || {p:'r', i:0};
    go(() => at.p === 'r' ? lvlRead(at.i) : at.p === 'a' ? lvlAud(at.i) : at.p === 'w' ? lvlWrite() : lvlSpeak());
  });
}

Object.assign(I18N.es,{lvMockT:l=>`Examen de prueba DELE ${l}`,lvPick:'Nivel',lvLoading:'Cargando el examen…',lvLoadErr:'No se ha podido cargar. Comprueba la conexión y vuelve a intentarlo.',lvSoon:'Este nivel está en preparación. Mientras tanto, practica con el A2 o el B2.',lvMoreSoon:'Las demás versiones de este nivel están en preparación.',
 lvSum:(full,sp,r,a)=>full?`Examen completo: lectura (${sp.r} min, ${r} preguntas), audición (${sp.a} min, ${a} preguntas), expresión escrita (${sp.w} min) y oral (${sp.s} min + ${sp.prep} de preparación).`:`Lectura (${sp.r} min, ${r} preguntas) y audición (${sp.a} min, ${a} preguntas), con corrección automática.`,
 lvNote:'Formato según las especificaciones oficiales del Instituto Cervantes; textos y audios originales de Apto. Las explicaciones están en español, como el examen.',
 lvFull:'Examen completo',lvFullSub:sp=>`Las cuatro pruebas, con tiempo. Unas ${Math.round((sp.r+sp.a+sp.w+sp.s+sp.prep)/60*10)/10} horas.`,lvShort:'Lectura y audición',lvShortSub:sp=>`${sp.r+sp.a} minutos, con corrección automática.`,
 lvRules:(full,sp)=>[`Cada prueba tiene su tiempo: al acabarse, pasas a la siguiente.`,`Cada audio se escucha dos veces, sin transcripción.`,`Ves el resultado y las explicaciones al final.`,...(full?[`La expresión escrita y la oral no se corrigen aquí: al final tienes modelos y una lista para autoevaluarte.`]:[])],
 lvDiff:['Los textos, audios y temas son de Apto, no del Instituto Cervantes.','Los audios son voz sintética; en el examen real son grabaciones con locutores.','En el examen real eliges entre dos temas o dos fotos en la prueba oral; aquí hay uno por tarea, salvo donde se indica.','La nota oficial es APTO / NO APTO por grupos de pruebas; aquí ves puntos de lectura y audición como orientación.'],
 lvPrep:m=>`(+ ${m} min de preparación)`,lvGap:n=>`Hueco ${n}`,lvFrags:'Fragmentos',lvStmts:'Enunciados',lvPerson:n=>`Persona ${n}`,lvStmtFor:n=>`Enunciado de la persona ${n}`,lvNone:'Ninguno',
 lvListenFirst:'Escucha el audio (dos veces) y luego escribe.',lvWriteIntro:'Dos tareas. Controla las palabras: hay un mínimo y un máximo.',lvOptPick:'Elige una opción',lvWords:(a,b)=>`Entre ${a} y ${b} palabras.`,toSpeak:'Ir a la prueba oral',
 lvProps:'Propuestas:',lvExaminer:'El examinador puede preguntarte:',lvMins:m=>`unos ${m} minutos`,lvSpeakIntro:(p,s)=>`Primero ${p} minutos de preparación para las tareas 1 y 2; después unos ${s} minutos de conversación. Grábate para escucharte después.`,
 mockDone:'Resultado del examen de prueba',lvScoreNote:'Orientación: en el DELE necesitas al menos 30 de 50 puntos en cada grupo (lectura + escritura; audición + oral). Aquí solo se puntúan lectura y audición; apunta a 15 de 25 o más en cada una.',
 lvYourText:'Tu texto',lvModelAns:'Respuesta modelo',lvYour:'Tu respuesta',lvRight:'Correcta',lvNoAns:'sin responder',lvAgain:'Otro examen de prueba'});
Object.assign(I18N.en,{lvMockT:l=>`DELE ${l} mock exam`,lvPick:'Level',lvLoading:'Loading the exam…',lvLoadErr:'Couldn’t load it. Check your connection and try again.',lvSoon:'This level is being prepared. Meanwhile, practise with A2 or B2.',lvMoreSoon:'The other versions of this level are being prepared.',
 lvSum:(full,sp,r,a)=>full?`Full exam: reading (${sp.r} min, ${r} questions), listening (${sp.a} min, ${a} questions), writing (${sp.w} min) and speaking (${sp.s} min + ${sp.prep} to prepare).`:`Reading (${sp.r} min, ${r} questions) and listening (${sp.a} min, ${a} questions), marked automatically.`,
 lvNote:'Format follows the official Instituto Cervantes specifications; texts and recordings are Apto’s own. Explanations are in Spanish, like the exam.',
 lvFull:'Full exam',lvFullSub:sp=>`All four papers, timed. About ${Math.round((sp.r+sp.a+sp.w+sp.s+sp.prep)/60*10)/10} hours.`,lvShort:'Reading and listening',lvShortSub:sp=>`${sp.r+sp.a} minutes, marked automatically.`,
 lvRules:(full,sp)=>[`Each paper has its own time: when it runs out you move on.`,`Each recording plays twice, with no transcript.`,`You see your result and explanations at the end.`,...(full?[`Writing and speaking aren’t marked here: at the end you get models and a self-check list.`]:[])],
 lvDiff:['Texts, recordings and topics are Apto’s own, not the Instituto Cervantes’.','Recordings use a synthetic voice; the real exam uses recorded speakers.','In the real speaking paper you choose between two topics or two photos; here there is one per task unless stated.','The official grade is APTO / NO APTO by groups of papers; here reading and listening points are a guide.'],
 lvPrep:m=>`(+ ${m} min to prepare)`,lvGap:n=>`Gap ${n}`,lvFrags:'Fragments',lvStmts:'Statements',lvPerson:n=>`Person ${n}`,lvStmtFor:n=>`Statement for person ${n}`,lvNone:'Neither',
 lvListenFirst:'Listen to the recording (twice), then write.',lvWriteIntro:'Two tasks. Watch the word count: there is a minimum and a maximum.',lvOptPick:'Choose one option',lvWords:(a,b)=>`Between ${a} and ${b} words.`,toSpeak:'Go to speaking',
 lvProps:'Proposals:',lvExaminer:'The examiner may ask:',lvMins:m=>`about ${m} minutes`,lvSpeakIntro:(p,s)=>`First ${p} minutes to prepare tasks 1 and 2, then about ${s} minutes of conversation. Record yourself to listen back.`,
 mockDone:'Mock exam result',lvScoreNote:'Guide: in the DELE you need at least 30 of 50 points in each group (reading + writing; listening + speaking). Only reading and listening are marked here; aim for 15 of 25 or more in each.',
 lvYourText:'Your text',lvModelAns:'Model answer',lvYour:'Your answer',lvRight:'Correct',lvNoAns:'no answer',lvAgain:'Another mock exam'});
Object.assign(I18N.ru,{lvMockT:l=>`Пробный экзамен DELE ${l}`,lvPick:'Уровень',lvLoading:'Загружаю экзамен…',lvLoadErr:'Не удалось загрузить. Проверьте интернет и попробуйте ещё раз.',lvSoon:'Этот уровень готовится. Пока можно заниматься A2 или B2.',lvMoreSoon:'Остальные варианты этого уровня готовятся.',
 lvSum:(full,sp,r,a)=>full?`Полный экзамен: чтение (${sp.r} мин, ${r} вопросов), аудирование (${sp.a} мин, ${a} вопросов), письмо (${sp.w} мин) и устная часть (${sp.s} мин + ${sp.prep} на подготовку).`:`Чтение (${sp.r} мин, ${r} вопросов) и аудирование (${sp.a} мин, ${a} вопросов) с автопроверкой.`,
 lvNote:'Формат по официальным спецификациям Instituto Cervantes; тексты и записи — собственные Apto. Объяснения на испанском, как и сам экзамен.',
 lvFull:'Полный экзамен',lvFullSub:sp=>`Все четыре части с таймером. Около ${Math.round((sp.r+sp.a+sp.w+sp.s+sp.prep)/60*10)/10} ч.`,lvShort:'Чтение и аудирование',lvShortSub:sp=>`${sp.r+sp.a} минут, с автопроверкой.`,
 lvRules:(full,sp)=>[`У каждой части своё время: когда оно заканчивается, переходите к следующей.`,`Каждая запись звучит два раза, без текста.`,`Результат и объяснения — в конце.`,...(full?[`Письмо и устную часть здесь никто не проверяет: в конце будут образцы и список для самопроверки.`]:[])],
 lvDiff:['Тексты, записи и темы — собственные Apto, не Instituto Cervantes.','Записи озвучены синтезированным голосом; на экзамене — живые дикторы.','На настоящем экзамене в устной части выбираете одну из двух тем или фото; здесь по одной на задание, если не указано иное.','Официальная оценка — APTO / NO APTO по группам частей; здесь баллы за чтение и аудирование — ориентир.'],
 lvPrep:m=>`(+ ${m} мин на подготовку)`,lvGap:n=>`Пропуск ${n}`,lvFrags:'Фрагменты',lvStmts:'Утверждения',lvPerson:n=>`Человек ${n}`,lvStmtFor:n=>`Утверждение для человека ${n}`,lvNone:'Никто',
 lvListenFirst:'Прослушайте запись (два раза), потом пишите.',lvWriteIntro:'Два задания. Следите за количеством слов: есть минимум и максимум.',lvOptPick:'Выберите вариант',lvWords:(a,b)=>`От ${a} до ${b} слов.`,toSpeak:'К устной части',
 lvProps:'Предложения:',lvExaminer:'Экзаменатор может спросить:',lvMins:m=>`около ${m} минут`,lvSpeakIntro:(p,s)=>`Сначала ${p} минут на подготовку заданий 1 и 2, потом около ${s} минут разговора. Запишите себя, чтобы потом послушать.`,
 mockDone:'Результат пробного экзамена',lvScoreNote:'Ориентир: на DELE нужно не меньше 30 из 50 баллов в каждой группе (чтение + письмо; аудирование + устная часть). Здесь оцениваются только чтение и аудирование — цельтесь в 15 из 25 и выше в каждом.',
 lvYourText:'Ваш текст',lvModelAns:'Образец ответа',lvYour:'Ваш ответ',lvRight:'Верно',lvNoAns:'без ответа',lvAgain:'Ещё один пробный экзамен'});
Object.assign(I18N.uk,{lvMockT:l=>`Пробний іспит DELE ${l}`,lvPick:'Рівень',lvLoading:'Завантажую іспит…',lvLoadErr:'Не вдалося завантажити. Перевірте інтернет і спробуйте ще раз.',lvSoon:'Цей рівень готується. Поки можна займатися A2 або B2.',lvMoreSoon:'Решта варіантів цього рівня готуються.',
 lvSum:(full,sp,r,a)=>full?`Повний іспит: читання (${sp.r} хв, ${r} питань), аудіювання (${sp.a} хв, ${a} питань), письмо (${sp.w} хв) і усна частина (${sp.s} хв + ${sp.prep} на підготовку).`:`Читання (${sp.r} хв, ${r} питань) і аудіювання (${sp.a} хв, ${a} питань) з автоперевіркою.`,
 lvNote:'Формат за офіційними специфікаціями Instituto Cervantes; тексти й записи — власні Apto. Пояснення іспанською, як і сам іспит.',
 lvFull:'Повний іспит',lvFullSub:sp=>`Усі чотири частини з таймером. Близько ${Math.round((sp.r+sp.a+sp.w+sp.s+sp.prep)/60*10)/10} год.`,lvShort:'Читання й аудіювання',lvShortSub:sp=>`${sp.r+sp.a} хвилин, з автоперевіркою.`,
 lvRules:(full,sp)=>[`Кожна частина має свій час: коли він закінчується, переходите до наступної.`,`Кожен запис звучить двічі, без тексту.`,`Результат і пояснення — наприкінці.`,...(full?[`Письмо й усну частину тут ніхто не перевіряє: наприкінці будуть зразки й список для самоперевірки.`]:[])],
 lvDiff:['Тексти, записи й теми — власні Apto, не Instituto Cervantes.','Записи озвучено синтезованим голосом; на іспиті — живі диктори.','На справжньому іспиті в усній частині обираєте одну з двох тем або фото; тут по одній на завдання, якщо не вказано інше.','Офіційна оцінка — APTO / NO APTO за групами частин; тут бали за читання й аудіювання — орієнтир.'],
 lvPrep:m=>`(+ ${m} хв на підготовку)`,lvGap:n=>`Пропуск ${n}`,lvFrags:'Фрагменти',lvStmts:'Твердження',lvPerson:n=>`Людина ${n}`,lvStmtFor:n=>`Твердження для людини ${n}`,lvNone:'Ніхто',
 lvListenFirst:'Прослухайте запис (двічі), потім пишіть.',lvWriteIntro:'Два завдання. Стежте за кількістю слів: є мінімум і максимум.',lvOptPick:'Оберіть варіант',lvWords:(a,b)=>`Від ${a} до ${b} слів.`,toSpeak:'До усної частини',
 lvProps:'Пропозиції:',lvExaminer:'Екзаменатор може запитати:',lvMins:m=>`близько ${m} хвилин`,lvSpeakIntro:(p,s)=>`Спершу ${p} хвилин на підготовку завдань 1 і 2, потім близько ${s} хвилин розмови. Запишіть себе, щоб потім послухати.`,
 mockDone:'Результат пробного іспиту',lvScoreNote:'Орієнтир: на DELE потрібно щонайменше 30 з 50 балів у кожній групі (читання + письмо; аудіювання + усна частина). Тут оцінюються лише читання й аудіювання — цільтеся в 15 з 25 і вище в кожному.',
 lvYourText:'Ваш текст',lvModelAns:'Зразок відповіді',lvYour:'Ваша відповідь',lvRight:'Правильно',lvNoAns:'без відповіді',lvAgain:'Ще один пробний іспит'});
