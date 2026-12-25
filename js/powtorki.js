/* CappyReview – planowanie powtórek dla klasy (uproszczone SM-2). Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const R = g.POW = {}, MS = 864e5, n = d => { const [r, m, x] = d.split('-').map(Number); return Math.round(Date.UTC(r, m - 1, x) / MS); }, s = k => new Date(k * MS).toISOString().slice(0, 10);
  R.dodaj = (d, i) => s(n(d) + i); R.roznica = (a, b) => n(b) - n(a); R.tydz = d => (new Date(n(d) * MS).getUTCDay() + 6) % 7 + 1; /* 1 = poniedziałek */
  R.dataOk = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && s(n(d)) === d;
  /* najbliższy dzień z lekcją: od d włącznie; brak dni = każdy dzień */
  R.lekcja = (d, dni) => { if (!dni || !dni.length) return d; for (let i = 0; i < 7; i++) { const x = R.dodaj(d, i); if (dni.includes(R.tydz(x))) return x; } return d; };
  R.nowy = (taught, dni) => ({ int: 0, ease: 2.5, due: R.lekcja(R.dodaj(taught, 1), dni), reps: 0, laps: 0, last: '', g: 0 });
  /* g: 3 dobrze, 2 średnio, 1 słabo */
  R.ocen = (st, g, dzis, dni) => { const o = { ...st, last: dzis, g }; if (g < 2) { o.laps++; o.reps = 0; o.int = 1; } else { const q = g === 3 ? 5 : 3; o.reps++; o.ease = Math.round(Math.max(1.3, o.ease + .1 - (5 - q) * (.08 + (5 - q) * .02)) * 100) / 100; /* powtórka przed czasem nie wydłuża odstępu na zapas */ const pod = st.last && st.due > dzis ? Math.min(st.int, R.roznica(st.last, dzis)) : st.int; const x = o.reps === 1 ? 1 : o.reps === 2 ? 3 : Math.round(pod * o.ease); o.int = Math.min(180, Math.max(st.due > dzis && st.reps ? st.int : 1, x)); } o.due = R.lekcja(R.dodaj(dzis, o.int), dni); return o; };
  /* przybliżona siła pamięci 0–1: w dniu planowanej powtórki około 0,9 wartości początkowej */
  R.sila = (t, dzis) => { const st = t.st, od = Math.max(0, R.roznica(st.last || t.taught, dzis)), p = st.g === 1 ? .5 : st.g === 2 ? .8 : 1; return Math.max(.05, p * .9 ** (od / Math.max(1, st.int))); };
  R.zalegle = (tem, dzis) => tem.filter(t => t.qs.length && t.taught <= dzis && t.st.due <= dzis && t.st.last !== dzis).sort((a, b) => (R.roznica(b.st.due, dzis) + 1) / Math.max(1, b.st.int) + b.st.laps - (R.roznica(a.st.due, dzis) + 1) / Math.max(1, a.st.int) - a.st.laps || (a.st.due < b.st.due ? -1 : 1));
  /* pytanie najdawniej zadane, przy remisie pierwsze na liście */
  R.pytanie = (t, bez = []) => t.qs.filter(q => !bez.includes(q.id)).sort((a, b) => (a.last || '') < (b.last || '') ? -1 : (a.last || '') > (b.last || '') ? 1 : 0)[0];
  /* [{t, q}] – powtórka: zaległe tematy, a gdy jest ich mniej niż 3, dochodzą najsłabsze; sprawdzian: najsłabsze z działu, potem drugie pytania */
  R.dobierz = (tem, ile, dzis, dzial) => { const sl = l => l.map(t => [t, R.sila(t, dzis)]).sort((a, b) => a[1] - b[1]).map(x => x[0]); let l; if (dzial != null) l = sl(tem.filter(t => t.unit === dzial && t.qs.length && t.taught <= dzis)); else { l = R.zalegle(tem, dzis).slice(0, ile); if (l.length < 3) l = l.concat(sl(tem.filter(t => t.qs.length && t.taught <= dzis && t.st.last !== dzis && !l.includes(t))).slice(0, Math.min(3, ile) - l.length)); } const o = [], uz = []; for (let k = 0; k < (dzial != null ? 20 : 1) && o.length < ile; k++) { let b = 0; for (const t of l) { if (o.length >= ile) break; const q = R.pytanie(t, uz); if (q) { uz.push(q.id); o.push({ t: t.id, q: q.id }); b++; } } if (!b) break; } return o; };
  /* wiersze CSV → {l: [{title, unit, qs}], zle} ; kolumny: temat; pytanie; odpowiedź; dział */
  R.zWierszy = w => { let k = { t: 0, q: 1, a: 2, u: 3 }; const nag = (w[0] || []).map(x => x.trim().toLowerCase()), sz = re => nag.findIndex(x => re.test(x)); if (sz(/^(pytanie|question)/) >= 0) { k = { t: sz(/^(temat|topic)/), q: sz(/^(pytanie|question)/), a: sz(/^(odpow|answer)/), u: sz(/^(dzia|unit)/) }; w = w.slice(1); } const m = new Map(); let zle = 0, ost = ''; w.forEach(r => { const f = i => i < 0 ? '' : (r[i] || '').trim(), t = f(k.t) || ost, q = f(k.q); if (!t || !q) { if (r.some(x => x.trim())) zle++; return; } ost = t; const kl = f(k.u) + '\n' + t; if (!m.has(kl)) m.set(kl, { title: t.slice(0, 120), unit: f(k.u).slice(0, 80), qs: [] }); m.get(kl).qs.push({ q: q.slice(0, 600), a: f(k.a).slice(0, 600) }); }); return { l: [...m.values()], zle }; };
  if (typeof module !== 'undefined' && module.exports) module.exports = R;
})(typeof window !== 'undefined' ? window : globalThis);
