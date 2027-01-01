import { LG, T, traduit } from './langues.js';
import { MOIS } from './saisons.js';
import { FR, ZH } from './lecons.js';
import { MODES, PARTIE, TEMPS, COLS, manche } from './quiz.js';
import { duo, nouveau, code, decode, URLOK, PARTAGE, REGLES } from './duo.js';
// Widgets, saving and calendar. One document per day (d-), idea (p-), person (l-), coin (m-) and timed session (t-); 'run' is the session under way.
const $ = id => document.getElementById(id);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('nuage:' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('nuage:' + k, JSON.stringify(v)); } catch {} } };

// ---- the whole page lives on New York time, wherever the device is
const NY = 'America/New_York', fNY = new Intl.DateTimeFormat('en-US', { timeZone: NY, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }), d2 = n => String(n).padStart(2, '0');
const mur = (t = Date.now()) => { const o = {}; for (const p of fNY.formatToParts(new Date(t))) if (p.type !== 'literal') o[p.type] = +p.value; return o; };
const cle = (t = Date.now()) => { const p = mur(t); return `${p.year}-${d2(p.month)}-${d2(p.day)}`; };
const hm = t => { const p = mur(t); return `${d2(p.hour)}:${d2(p.minute)}`; };
function instant(k, h = '00:00') { const [y, m, d] = k.split('-').map(Number), [a, b] = h.split(':').map(Number), voulu = Date.UTC(y, m - 1, d, a, b); let t = voulu; for (let i = 0; i < 2; i++) { const p = mur(t); t += voulu - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); } return t; }
const plus = (k, n) => { const [y, m, d] = k.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
const intl = (k, o) => new Intl.DateTimeFormat(LG === 'en' ? 'en-US' : 'fr-FR', { timeZone: 'UTC', ...o }).format(new Date(k + 'T12:00:00Z'));
const semaineDe = k => LG === 'zh' ? '日一二三四五六'[new Date(k + 'T12:00:00Z').getUTCDay()] : intl(k, { weekday: 'short' }), dateDe = k => LG === 'zh' ? `${+k.slice(5, 7)}月${+k.slice(8)}日` : intl(k, { day: 'numeric', month: 'short' });
function soleil(t = Date.now()) { // height of the sun over New York, in degrees, and how far through the day it is
  const r = Math.PI / 180, n = t / 864e5 + 2440587.5 - 2451545, g = (357.529 + .98560028 * n) * r, l = (280.459 + .98564736 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * r, e = 23.439 * r, dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)); let H = ((18.697374558 + 24.06570982441908 * n) * 15 - 74.01) * r - ra; H = Math.atan2(Math.sin(H), Math.cos(H));
  const lat = 40.71 * r, demi = Math.acos(Math.max(-1, Math.min(1, -Math.tan(lat) * Math.tan(dec)))); return [Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H)) / r, Math.max(-1, Math.min(1, H / demi))];
}

let jour = cle();
let docs = store.get('docs', {});           // id -> data; ids: d-<date>, p-<n> ideas, l-<n> people
let maison = null, col = null;
const day = () => docs['d-' + jour] ?? {};
const liste = p => Object.entries(docs).filter(([k, v]) => k.startsWith(p) && v && !v.mort).sort((a, b) => (b[1].at || 0) - (a[1].at || 0));

const neuf = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

// ---- saving: this browser at once, then the private database
const attente = new Map(Object.entries(store.get('attente', {}))); let envoi = false, minuteur = 0;
const versAutre = new Map(Object.entries(store.get('versAutre', {}))); let lien2 = null; // records on their way to the other phone
const gardeAutre = () => store.set('versAutre', Object.fromEntries(versAutre));
function note(id, data) { if (PARTAGE.test(id)) { data = data ? { ...data, at: Date.now() } : { mort: 1, at: Date.now() }; if (store.get('duo', null)) { versAutre.set(id, data); gardeAutre(); setTimeout(() => lien2?.vide()); } } if (data) docs[id] = data; else delete docs[id]; store.set('docs', docs); attente.set(id, data ?? null); garde(); clearTimeout(minuteur); minuteur = setTimeout(envoie, 500); }
const change = patch => note('d-' + jour, { ...day(), ...patch, at: Date.now() });
async function envoie() {
  if (!col || envoi) return; envoi = true;
  for (const [id, data] of [...attente]) { try { data ? await col.doc(id).set(data) : await col.doc(id).delete(); if (attente.get(id) === data) attente.delete(id); } catch { minuteur = setTimeout(envoie, 15000); break; } }
  envoi = false; garde(); if (attente.size && col) { clearTimeout(minuteur); minuteur = setTimeout(envoie, 3000); }
}
function garde() { store.set('attente', Object.fromEntries(attente)); $('garde').textContent = !day().line ? '' : attente.size ? '先记在这台设备上' : '收好了'; }
(async () => {
  const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]).catch(() => []);
  const id = await user?.id?.(); if (!db || !id) return;
  col = db.collection('data/users/' + id);
  col.onSnapshot(s => { if (s.metadata?.fromCache && !s.docs.length) return; const n = {}; s.docs.forEach(d => n[d.id] = { ...d.data() }); for (const [k, v] of attente) { if (v) n[k] = v; else delete n[k]; } docs = n; store.set('docs', docs); rend(); }, () => {});
  envoie();
})();

// ---- what the house says
let taire = 0;
function dit(t) { const e = $('dit'); e.textContent = t; e.style.opacity = 1; clearTimeout(taire); taire = setTimeout(() => e.style.opacity = 0, 5000); }
taire = setTimeout(() => $('dit').style.opacity = 0, 9000);
const hop = id => { const e = $(id); e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); };

// ---- mood
const N = 'M20 50C8 50 6 34 18 32 16 18 34 12 42 20 52 6 74 12 74 26 90 24 94 48 80 50Z';
const HUM = [['joie', '开心', '<path d="M34 34q4-7 8 0M56 34q4-7 8 0M42 40q7 7 14 0"/>', '云笑了，整栋房子跟着晃了晃'], ['calme', '平静', '<path d="M38 32v1M60 32v1M43 40q6 4 12 0"/>', '很稳。女孩在屋里慢慢飘'], ['sommeil', '困', '<path d="M32 32q6 6 12 0M54 32q6 6 12 0"/>', '云闭上眼睛了，你也可以'], ['triste', '难过', '<path d="M38 31v1M60 31v1M43 42q6-6 12 0"/>', '云陪你待一会儿，不用马上好起来'], ['colere', '生气', '<path d="M32 27l10 4M66 27l-10 4M42 41q4-5 7 0 4 4 8 0"/>', '气就气吧，云很厚，踩两脚没事']];
for (const [k, l, f, t] of HUM) { const b = make('button'); b.dataset.k = k; b.innerHTML = `<svg viewBox="4 6 92 50" fill="none" stroke="var(--brun)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${N}" fill="#fffdf8"/>${f}</svg>${l}`; b.onclick = () => { const v = day().mood === k ? '' : k; change({ mood: v }); humeurDite(); rend(); maison?.va('humeur'); if (v) dit(t); }; $('humeurs').append(b); }

// ---- piggy bank
const argent = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const sous = () => Math.round(liste('m-').reduce((a, [, v]) => a + (+v.amt || 0), 0) * 100) / 100;
let scenePig = null;
const look = 'nacre';
import('./pig.js').then(({ pigStage }) => { scenePig = pigStage($('pig3d'), look); $('pig3d').onclick = () => { scenePig.bouge(); dit('哼哼。小猪冲你眨了眨眼'); }; }).catch(e => console.error(e));
const qui = 'pyjC';
function verse(sens) {
  const v = Math.round(parseFloat($('somme').value) * 100) / 100; if (!(v > 0)) { $('somme').focus(); return; } if (sens < 0 && v > sous()) { dit('小猪肚子里没有这么多'); return; }
  note(neuf('m-'), { amt: v * sens, at: Date.now() }); $('somme').value = ''; rend(); hop('t-cochon');
  if (sens > 0) { scenePig?.nourrir(); maison?.nourrir(); dit('叮！小猪吃下 ' + argent(v)); } else { scenePig?.bouge(); dit('取出 ' + argent(v) + '，小猪有点舍不得'); }
}
$('fsomme').onsubmit = e => { e.preventDefault(); verse(1); }; $('retire').onclick = () => verse(-1);
$('annule').onclick = () => { const d = liste('m-')[0]; if (d) { note(d[0], null); rend(); dit('撤回了上一笔'); } };

// ---- sleep
$('sommeil').oninput = e => { change({ sleep: +e.target.value, src: 'main' }); lune(); maison?.sommeil(+e.target.value); };
$('sommeil').onchange = () => { maison?.va('sommeil'); const h = day().sleep || 0; dit(h < 6 ? '枕头说：今天早点来找我' : h < 9 ? '枕头很满意，眼睛还没睁开' : '睡得像一朵云'); };
function lune() { const h = day().sleep || 0, t = h / 12, u = 1 - t; $('lune').setAttribute('transform', `translate(${u * u * 20 + 2 * u * t * 130 + t * t * 240} ${u * u * 108 - 2 * u * t * 52 + t * t * 108})`); $('heures').textContent = h ? h + ' h' : '—'; const auto = day().src === 'health'; $('ditsom').textContent = auto ? '来自 Health' : h ? '手动' : '拖动月亮'; $('sommeil').hidden = auto; $('health').hidden = auto; }
$('ghealth').onclick = () => agenda();

// ---- movement, in minutes
const GES = [['danse', '跳舞', 20, 'danse'], ['planche', '平板支撑', 2, 'planche'], ['yoga', '拉伸', 10, 'yoga'], ['force', '力量', 15, 'force']];
let geste = null;
for (const [k, l] of GES) { const b = make('button'); b.dataset.k = k; b.append(make('span', '', l), make('small')); b.onclick = () => { geste = geste === k ? null : k; if (geste) $('minutes').value = store.get('min-' + k, GES.find(g => g[0] === k)[2]); rend(); if (geste) { $('minutes').focus(); $('minutes').select(); } }; $('gestes').append(b); }
const pasMin = s => { const v = +$('minutes').value || 0, p = v + s > 5 || v > 5 ? 5 : 1; $('minutes').value = Math.max(1, Math.min(600, v + s * p)); };
$('mplus').onclick = () => pasMin(1); $('mmoins').onclick = () => pasMin(-1);
$('fmin').onsubmit = e => { e.preventDefault(); const v = Math.round(+$('minutes').value * 10) / 10; if (!(v > 0) || !geste) return; const k = geste, g = GES.find(g => g[0] === k); store.set('min-' + k, v); const m = { ...(day().mins || {}) }; m[k] = Math.round(((m[k] || 0) + v) * 10) / 10; change({ mins: m }); geste = null; rend(); hop('t-corps'); maison?.va(k); dit(`${g[1]} ${v} 分钟，树上结了新的无花果`); };
$('mzero').onclick = () => { const m = { ...(day().mins || {}) }; delete m[geste]; change({ mins: m, moves: (day().moves || []).filter(x => x !== geste) }); geste = null; rend(); };
const faits = d => new Set([...(d?.moves || []), ...Object.keys(d?.mins || {}).filter(k => d.mins[k] > 0)]);
function nbFigues() { let n = 0; for (let i = 0; i < 7; i++) n += faits(docs['d-' + plus(jour, -i)]).size; return n; }

// ---- desk time: she works while the clock runs
const mien = store.get('mien', ''), ACT = [['工作', '#2a7d52'], ...(mien ? [[mien, '#d79a12']] : []), ['创作', '#c9513f'], ['法语', '#2f86bd']], CORPS = '#8a3f63', AUTRE = '#a08d6b', NUIT = '#43361a';
const teinte = k => ACT.find(a => a[0] === k)?.[1] ?? AUTRE;
const duree = m => { m = Math.round(m); return m < 60 ? m + ' 分' : Math.floor(m / 60) + ' 小时' + (m % 60 ? ' ' + m % 60 + ' 分' : ''); };
for (const [k, c] of ACT) { const b = make('button', 'p'); const i = make('i'); i.style.background = c; b.append(i, k); b.onclick = () => commence(k); $('choix').insertBefore(b, $('fautre')); }
$('fautre').onsubmit = e => { e.preventDefault(); const t = $('autreact').value.trim(); if (t) { commence(t); $('autreact').value = ''; } };
function commence(k) { if (docs.run) return; if (!ACT.some(a => a[0] === k)) store.set('mien', k); note('run', { k, s: Date.now(), at: Date.now() }); rend(); dit(GENRE(`她去书桌了，开始${k}`)); }
$('fini').onclick = () => { const r = docs.run; if (!r) return; const e = Date.now(); note('run', null); if (e - r.s >= 1000) note(neuf('t-'), { k: r.k, s: r.s, e, at: e }); rend(); hop('t-temps'); dit(e - r.s < 60000 ? '记下了，不到一分钟也算' : GENRE(`${r.k} ${duree((e - r.s) / 60000)}，她跳起来庆祝了`)); };
function horloge() { const r = docs.run, m0 = mur(); maison?.heure(m0.hour, m0.minute, !!r); $('pastille').hidden = !r; $('choix').hidden = !!r; $('encours').hidden = !r; if (!r) return; const s = Math.max(0, Math.floor((Date.now() - r.s) / 1000)); $('quoi').textContent = r.k; { const t = ` ${Math.floor(s / 3600)}:${String(Math.floor(s / 60 % 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, p = $('pastille'); if (p.dataset.k !== r.k) { p.dataset.k = r.k; p.replaceChildren(r.k, t); } else p.lastChild.nodeValue = t; } if (document.activeElement !== $('depuis')) $('depuis').value = hm(r.s); $('chrono').textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':'); if (s % 30 === 0) temps(); }
setInterval(horloge, 1000);
let nuits = []; // sleep read from the calendar: [start, end]
function seances(d) { const a = instant(d), b = instant(plus(d, 1)); const L = liste('t-').map(([id, v]) => ({ id, ...v })); if (docs.run) L.push({ id: 'run', ...docs.run, e: Date.now() }); return L.filter(v => v.e > a && v.s < b).map(v => ({ ...v, a: Math.max(v.s, a), b: Math.min(v.e, b) })).sort((x, y) => x.a - y.a); }
function bilan(d) { const m = new Map(); for (const v of seances(d)) { const k = teinte(v.k) === AUTRE ? '其他' : v.k; m.set(k, (m.get(k) || 0) + (v.b - v.a) / 60000); } const x = Object.values(docs['d-' + d]?.mins || {}).reduce((a, b) => a + b, 0); if (x) m.set('运动', x); return m; }
const ORDRE = [...ACT.map(a => a[0]), '其他', '运动'], coul = k => k === '运动' ? CORPS : k === '其他' ? AUTRE : teinte(k);
let vuJ = null, evG = []; // the day shown on the clock (null: today); events from Google Calendar
const plansDe = d => { const a = instant(d), b = instant(plus(d, 1)); return [...liste('e-').map(([id, v]) => ({ id, ...v })), ...evG].filter(v => v.e > a && v.s < b).sort((x, y) => x.s - y.s); };
const NSV = 'http://www.w3.org/2000/svg', sv = (t, a, txt) => { const e = document.createElementNS(NSV, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; };
function temps() {
  const auj = vuJ || jour, a = instant(auj), J = instant(plus(auj, 1)) - a, b = bilan(auj), tot = [...b.values()].reduce((x, y) => x + y, 0), now = Date.now(), S0 = seances(auj), Pl = plansDe(auj);
  $('quelj').textContent = auj === jour ? '今天' : auj === plus(jour, -1) ? '昨天' : auj === plus(jour, 1) ? '明天' : `${dateDe(auj)} 星期${semaineDe(auj)}`; $('japres').disabled = auj >= plus(jour, 60);
  const p = (f, r) => { const q = f * Math.PI * 2 - Math.PI / 2; return `${(150 + Math.cos(q) * r).toFixed(1)} ${(150 + Math.sin(q) * r).toFixed(1)}`; }, arc = (s, e, r) => { let u = Math.max(0, (s - a) / J), v = Math.min(1, (e - a) / J); if (v - u < .004) v = u + .004; if (v - u > .999) v = u + .999; return `M${p(u, r)}A${r} ${r} 0 ${v - u > .5 ? 1 : 0} 1 ${p(v, r)}`; };
  const G = $('rond24'); G.replaceChildren(sv('circle', { cx: 150, cy: 150, r: 112, fill: 'none', stroke: 'var(--rose)', 'stroke-width': 30 }));
  for (let h = 0; h < 24; h++) G.append(sv('path', { d: `M${p(h / 24, h % 6 ? 91 : 88)}L${p(h / 24, 95)}`, stroke: 'var(--brun)', 'stroke-width': h % 6 ? 1.2 : 2.6 })); for (const h of [0, 6, 12, 18]) { const [x, y] = p(h / 24, 142).split(' '); G.append(sv('text', { x, y: +y + 5, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600, fill: 'currentColor' }, h)); }
  const trait = (s, e, r, w, c, t, o = {}) => { const x = sv('path', { d: arc(s, e, r), fill: 'none', stroke: c, 'stroke-width': w, ...o }), l = sv('title', {}, t); x.append(l); G.append(x); };
  for (const [s, e] of nuits.filter(n => n[1] > a && n[0] < a + J)) trait(s, e, 112, 30, NUIT, `睡眠 ${hm(s)}–${hm(e)}`);
  for (const v of S0) trait(v.a, v.b, 112, 28, teinte(v.k), `${v.k} ${hm(v.a)}–${hm(v.b)}`); for (const v of Pl) trait(Math.max(v.s, a), Math.min(v.e, a + J), 80, 9, teinte(v.k), `${v.k} ${hm(v.s)}–${hm(v.e)}`, { 'stroke-dasharray': '5 3' });
  if (auj === jour) { const f = (now - a) / J; G.append(sv('path', { d: `M${p(f, 70)}L${p(f, 130)}`, stroke: '#c9533d', 'stroke-width': 3.5, 'stroke-linecap': 'round' })); }
  $('total').textContent = tot >= .5 ? duree(tot) : auj > jour ? '还没到' : '还没开始';
  const mx = Math.max(...b.values(), 1); $('barres').replaceChildren(...ORDRE.filter(k => b.has(k)).map(k => { const l = make('li'), r = make('i'); r.style.cssText = `width:${b.get(k) / mx * 100}%;background:${coul(k)}`; const c = make('span'); c.append(r); l.append(make('b', '', k), c, make('em', '', duree(b.get(k)))); return l; }));
  const S = Array.from({ length: 7 }, (_, i) => { const d = plus(jour, i - 6); return [d, bilan(d)]; }), somme = m => [...m.values()].reduce((x, y) => x + y, 0), haut = Math.max(60, ...S.map(([, m]) => somme(m)));
  $('semaine').replaceChildren(...S.map(([d, m], i) => { const c = make('button', d === auj ? 'auj' : ''), p = make('span', 'pile'), t = somme(m); c.type = 'button'; c.setAttribute('aria-pressed', d === auj); c.onclick = () => { vuJ = d === jour ? null : d; temps(); }; for (const k of ORDRE.filter(k => m.has(k)).reverse()) { const s = make('span'); s.style.cssText = `height:${m.get(k) / haut * 100}%;background:${coul(k)}`; s.title = `${k} ${duree(m.get(k))}`; p.append(s); } c.append(make('small', '', t >= 1 ? (t < 60 ? Math.round(t) + '分' : (t / 60).toFixed(1) + 'h') : ''), p, make('b', '', i === 6 ? '今天' : semaineDe(d))); return c; }));
  const vus = new Set(S.flatMap(([, m]) => [...m.keys()])); $('legende').replaceChildren(...ORDRE.filter(k => vus.has(k)).map(k => { const s = make('span'), i = make('i'); i.style.background = coul(k); s.append(i, k); return s; }));
  if (!$('listeT').contains(document.activeElement)) { const L = [...S0.filter(v => v.id !== 'run').map(v => ({ ...v, ...docs[v.id], id: v.id })), ...Pl.map(v => ({ ...v, plan: 1 }))].sort((x, y) => x.s - y.s); $('videT').hidden = !!L.length;
    $('listeT').replaceChildren(...L.map(v => { const id = v.id, li = make('li', v.plan ? 'plan' : ''), c = make('i'), x = make('button', 'x', '×'), h = (q, l) => { const n = make('input'); n.type = 'time'; n.id = q + '-' + id; n.value = hm(v[q]); n.setAttribute('aria-label', l); n.onchange = () => regle(id, li); n.onblur = () => setTimeout(rend); return n; }; c.style.background = teinte(v.k); if (v.plan) c.style.cssText = `background:none;box-shadow:inset 0 0 0 3px ${teinte(v.k)}`;
      if (v.g) { li.append(c, make('b', '', v.k), make('span', '', `${hm(v.s)}–${hm(v.e)}`)); return li; }
      x.setAttribute('aria-label', '删掉这一段'); x.onclick = () => { note(id, null); x.blur(); rend(); }; li.append(c, make('b', '', v.k), h('s', '开始'), make('span', '', '–'), h('e', '结束')); if (v.plan && v.e <= now) { const f = make('button', 'p', '做了'); f.type = 'button'; f.onclick = () => { note(id, null); note(neuf('t-'), { k: v.k, s: v.s, e: v.e, at: Date.now() }); f.blur(); rend(); dit('记到时间里了'); }; li.append(f); } li.append(x); return li; })); }
}
$('javant').onclick = () => { vuJ = plus(vuJ || jour, -1); temps(); }; $('japres').onclick = () => { vuJ = plus(vuJ || jour, 1); if (vuJ === jour) vuJ = null; temps(); }; $('quelj').onclick = () => { vuJ = null; temps(); };
const plage = (k, a, b) => { const s = instant(k, a); let e = instant(k, b); if (e <= s) e = instant(plus(k, 1), b); return [s, e]; };
function regle(id, li) { const v = docs[id], [a, b] = [...li.querySelectorAll('input')].map(n => n.value); if (!v || !a || !b) return; const [s, e] = plage(cle(v.s), a, b); note(id, { ...v, s, e }); }
// the start of the running session can be moved; a time later than now means yesterday
$('depuis').onchange = () => { const r = docs.run, h = $('depuis').value; if (!r || !h) return; let s = instant(jour, h); if (s > Date.now()) s = instant(plus(jour, -1), h); note('run', { ...r, s }); horloge(); temps(); dit(`好，从 ${h} 算起`); };
$('depuis').onblur = () => horloge();
for (const [k] of ACT) $('aquoi').append(new Option(k, k)); $('aquoi').append(new Option('别的事', ''));
$('aquoi').onchange = () => $('aautre').hidden = $('aquoi').value !== '';
$('fajout').onsubmit = e => { e.preventDefault(); const k = $('aquoi').value || $('aautre').value.trim(), d = $('ajour').value || jour, a = $('ade').value, b = $('aa').value; if (!k || !a || !b) { dit('还差一点：做了什么、几点到几点'); return; } const [s, f] = plage(d, a, b); const futur = f > Date.now() + 6e4; note(neuf(futur ? 'e-' : 't-'), { k, s, e: f, at: Date.now() }); vuJ = d === jour ? null : d; $('ade').value = $('aa').value = $('aautre').value = ''; rend(); dit(futur ? '排进日程了' : '补上了'); };

// ---- the canelé (French) or the dumpling (Chinese): one lesson a day
const LEC = store.get('lecon', LG === 'fr' ? 'fr' : 'zh'), LEX = LEC === 'zh' ? ZH : FR; let ph = Math.floor(Date.parse(jour) / 864e5) % LEX.length;
$('lecnom').textContent = LEC === 'zh' ? 'le jiaozi' : 'le canelé'; $('lecdit').textContent = LEC === 'zh' ? '中文课' : '法语课'; $('fr').lang = LEC === 'zh' ? 'zh-CN' : 'fr'; $('t-phrase').classList.toggle('chinois', LEC === 'zh'); $('trad').hidden = LEC === 'zh'; $('t-essai').hidden = LEC === 'zh';
function phrase() { const L = LEX[ph], en = LG === 'en'; $('fr').textContent = L[0]; $('py').textContent = LEC === 'zh' ? L[1] : ''; $('zh').textContent = LEC === 'zh' ? L[LG === 'fr' ? 3 : 2] : L[en ? 2 : 1]; $('zh').hidden = LEC !== 'zh'; $('expl').textContent = LEC === 'zh' ? L[LG === 'fr' ? 5 : 4] : L[en ? 4 : 3]; $('trad').setAttribute('aria-expanded', 'false'); $('numlec').textContent = `${ph + 1} / ${LEX.length}`; }
$('trad').onclick = () => { const h = $('zh').hidden = !$('zh').hidden; $('trad').setAttribute('aria-expanded', String(!h)); };
$('autre').onclick = () => { ph = (ph + 1) % LEX.length; phrase(); }; $('avantlec').onclick = () => { ph = (ph + LEX.length - 1) % LEX.length; phrase(); };
if (!('speechSynthesis' in window)) $('lire').hidden = $('lent').hidden = true;
function parle(v0) { const l = LEC === 'zh' ? 'zh' : 'fr'; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(LEX[ph][0].replace('…', '')); u.lang = l === 'zh' ? 'zh-CN' : 'fr-FR'; u.rate = v0; const V = speechSynthesis.getVoices(), v = V.find(v => v.lang.replace('_', '-') === u.lang) || V.find(v => v.lang.startsWith(l)); if (v) u.voice = v; u.onerror = e => { if (e.error !== 'canceled' && e.error !== 'interrupted') dit('这台设备上没有这种语言的语音'); }; speechSynthesis.speak(u); } catch { dit('这台设备上没有这种语言的语音'); } }
$('lire').onclick = () => parle(.9); $('lent').onclick = () => parle(.55);
$('essai').onchange = () => { change({ essai: $('essai').value.trim() }); if ($('essai').value.trim()) dit('造句收好了'); };

// ---- ideas for the shell
// the shell: sitting still. The time is kept by the clock, not by the page, so closing or reloading changes nothing.
const assises = () => liste('t-').filter(([, v]) => v.k === '冥想'); let audio = null, mer = null, mtic = 0, veille = null, mbip = 0;
const son0 = () => { audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (navigator.audioSession) navigator.audioSession.type = 'playback'; audio.resume(); return audio; };
function bol(v = .32) { try { const a = son0(), t = a.currentTime + .03; for (const [f, g, d] of [[196, 1, 7], [198.2, .6, 7], [531, .45, 4.5], [1019, .2, 2.4], [1620, .08, 1.2]]) { const o = a.createOscillator(), n = a.createGain(); o.frequency.value = f; n.gain.setValueAtTime(0, t); n.gain.linearRampToValueAtTime(v * g, t + .02); n.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(n).connect(a.destination); o.start(t); o.stop(t + d + .1); } } catch {} }
function vagues(oui) { try { if (mer) { const m = mer; mer = null; m.g.gain.linearRampToValueAtTime(0, audio.currentTime + 1.2); setTimeout(() => { m.n.stop(); m.l.stop(); }, 1500); } if (!oui) return; const a = son0(), b = a.createBuffer(1, a.sampleRate * 5, a.sampleRate), d = b.getChannelData(0); let x = 0; for (let i = 0; i < d.length; i++) d[i] = (x = .97 * x + .03 * (Math.random() * 2 - 1)) * 5; for (let i = 0, k = a.sampleRate / 2; i < k; i++) d[i] = d[i] * i / k + d[d.length - k + i] * (1 - i / k); const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), v = a.createGain(), l = a.createOscillator(), q = a.createGain(); n.buffer = b; n.loop = true; n.loopEnd = 4.5; f.type = 'lowpass'; f.frequency.value = 900; v.gain.value = .5; l.frequency.value = .1; q.gain.value = .38; l.connect(q).connect(v.gain); g.gain.value = 0; g.gain.linearRampToValueAtTime(.5, a.currentTime + 2.5); n.connect(f).connect(v).connect(g).connect(a.destination); n.start(); l.start(); mer = { n, l, g }; } catch {} }
const eveil = async oui => { try { if (oui && !veille) { veille = await navigator.wakeLock?.request('screen'); veille?.addEventListener('release', () => veille = null); } else if (!oui) { await veille?.release(); veille = null; } } catch {} };
for (const m of [3, 5, 10, 15, 20, 30]) { const b = make('button', '', m + ' 分'); b.type = 'button'; b.onclick = () => { $('mduree').value = m; choixM(); }; b.dataset.m = m; $('mchoix').append(b); }
const choixM = () => { for (const b of $('mchoix').children) b.setAttribute('aria-pressed', b.dataset.m === $('mduree').value); }; $('mduree').value = store.get('mduree', 10); $('mduree').oninput = choixM; choixM(); $('mvagues').checked = store.get('mvagues', false); $('mvagues').onchange = () => store.set('mvagues', $('mvagues').checked);
$('fmed').onsubmit = e => { e.preventDefault(); const m = Math.min(180, Math.max(1, Math.round(+$('mduree').value) || 10)); $('mduree').value = m; store.set('mduree', m); store.set('med', { s: Date.now(), m }); bol(); if ($('mvagues').checked) vagues(true); medite(); };
$('mstop').onclick = () => finMed(true);
function finMed(tot) { const x = store.get('med', null); if (!x) return; store.set('med', null); const f = tot ? Math.min(Date.now(), x.s + x.m * 6e4) : x.s + x.m * 6e4, mn = Math.round((f - x.s) / 6e4); vagues(false); if (!tot && Date.now() - f < 4000) { bol(); setTimeout(bol, 3500); } if (f - x.s >= 55e3) { note(neuf('t-'), { k: '冥想', s: x.s, e: f, at: Date.now() }); dit(`坐了 ${mn} 分钟，贝壳里多了一颗珍珠`); } else dit('太短了，这次不记'); medite(); rend(); }
function medite() { const x = store.get('med', null), la = !!x; $('fmed').hidden = la; $('massis').hidden = !la; $('t-coq').classList.toggle('calme', la); clearInterval(mtic); eveil(la); if (!la) { maison?.dort(false); return; } const bat = () => { const r = x.s + x.m * 6e4 - Date.now(); if (r <= 0) return finMed(false); const s = Math.ceil(r / 1000); $('mreste').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; const p = (Date.now() - x.s) / 1000 % 10; $('msouffle').textContent = p < 4 ? '吸气' : '呼气'; $('msvg').style.setProperty('--dec', '0s'); }; $('msvg').style.animationDelay = ''; for (const e of $('msvg').querySelectorAll('.resp')) e.style.animationDelay = -((Date.now() - x.s) / 1000 % 10) + 's'; bat(); mtic = setInterval(bat, 250); if (feuille?.open && $('t-coq').closest('dialog')) maison?.dort(true); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && store.get('med', null)) medite(); });

// ---- people on the web
// a long record of meetings, as long as she likes; the earlier ones stay open underneath
const grandit = a => { const d = a.closest('dialog'), y = d?.scrollTop; a.style.height = 'auto'; a.style.height = a.scrollHeight + 4 + 'px'; if (d) d.scrollTop = y; };
const gens = v => (v.name || '').split(/[,，、;；\n]+/).map(t => t.trim()).filter(Boolean);
$('ltxt').value = store.get('ltxt', ''); $('lien').value = store.get('lqui', ''); $('ltxt').oninput = () => { store.set('ltxt', $('ltxt').value); grandit($('ltxt')); }; $('lien').oninput = () => store.set('lqui', $('lien').value); $('lcherche').oninput = () => reseau();
$('flien').onsubmit = e => { e.preventDefault(); const t = $('ltxt').value.trim(), n = $('lien').value.trim(); if (!t && !n) { $('ltxt').focus(); return; } note(neuf('l-'), { name: n, txt: t, j: $('ljour').value || jour, at: Date.now() }); $('ltxt').value = $('lien').value = ''; store.set('ltxt', ''); store.set('lqui', ''); $('ljour').value = jour; $('lcherche').value = ''; rend(); grandit($('ltxt')); maison?.va('liens'); dit('记在网上了'); };
let lmod = null, lsur = null;
const liensT = () => liste('l-').sort((a, b) => (b[1].j || cle(b[1].at)).localeCompare(a[1].j || cle(a[1].at)) || b[1].at - a[1].at);
function reseau() {
  const L = liensT(), q = $('lcherche').value.trim().toLowerCase(), V = q ? L.filter(([, v]) => `${v.name || ''} ${v.txt || ''}`.toLowerCase().includes(q)) : L; $('lcherche').hidden = L.length < 4; $('lavant').hidden = !L.length; $('lavant').textContent = `前面写的，${L.length} 段`; $('lrien').hidden = !q || V.length > 0;
  if (lmod && $('ljournal').contains(document.activeElement)) return;
  $('ljournal').replaceChildren(...V.map(([id, v]) => { const li = make('li'); li.id = 'e' + id; const h = make('header'), d = make('b', '', dateDe(v.j || cle(v.at))); d.append(make('small', '', ' ' + (v.j || cle(v.at)).slice(0, 4))); h.append(d); const g = make('span', 'qui', gens(v).join('、')); g.dataset.brut = ''; h.append(g); li.append(h);
    const b = (t, f) => { const x = make('button', 'lien', t); x.type = 'button'; x.onclick = f; return x; }, r = make('div', 'rang');
    if (lmod === id) { const n = make('input'), a = make('textarea'); n.type = 'text'; n.value = v.name || ''; n.setAttribute('aria-label', '和谁'); n.placeholder = '和谁'; a.value = v.txt || ''; a.setAttribute('aria-label', '这一段记录'); a.oninput = () => grandit(a); const ok = make('button', 'p', '存好'); ok.onclick = () => { lmod = null; document.activeElement?.blur(); note(id, { ...docs[id], name: n.value.trim(), txt: a.value.trim() }); rend(); }; r.append(ok, b('不改了', () => { lmod = null; document.activeElement?.blur(); reseau(); })); li.append(n, a, r); requestAnimationFrame(() => grandit(a)); }
    else { if (v.txt) { const p = make('p', '', v.txt); p.dataset.brut = ''; li.append(p); } r.append(b(v.txt ? '改' : '补一段', () => { lmod = id; lsur = null; document.activeElement?.blur(); reseau(); $('e' + id).querySelector('textarea').focus({ preventScroll: true }); }), b(lsur === id ? '真的删掉？' : '删', () => { if (lsur !== id) { lsur = id; document.activeElement?.blur(); reseau(); return; } lsur = null; note(id, null); rend(); })); li.append(r); }
    return li; })); }
const NS = 'http://www.w3.org/2000/svg', el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
let brins = [], souris = null, tire = 0;
const RY = 9, AN = 4;
function pt(i, k, t) { // a point on ray i at distance k; it drifts, and leans towards the pointer
  const a = i / RY * Math.PI * 2 - 1.2, w = Math.sin(Math.min(1, k) * Math.PI * .8), o = Math.sin(t * 1.3 + i * 1.7 + k * 4) * 3.4 * w + Math.sin(t * 19 - k * 7 + i) * 7 * w * tire; let x = 150 + Math.cos(a) * 126 * k * (1 + (i % 3) * .06) - Math.sin(a) * o, y = 73 + Math.sin(a) * 62 * k * (1 + (i % 2) * .08) + Math.cos(a) * o + k * k * 2;
  if (souris) { const dx = souris[0] - x, dy = souris[1] - y, f = Math.exp(-(dx * dx + dy * dy) / 1500) * .28 * Math.min(1, k * 3) * (k > 1 ? .2 : 1); x += dx * f; y += dy * f; } return [x, y];
}
function fildessin(t) { let d = ''; const f = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1); for (let i = 0; i < RY; i++) { d += 'M' + f(pt(i, 0, t)) + 'Q' + f(pt(i, .5, t)) + ' ' + f(pt(i, 1.16, t)); for (let r = 1; r <= AN; r++) { const k = r / (AN + .25) + (i % 2) * .03, k2 = r / (AN + .25) + ((i + 1) % RY % 2) * .03, a = pt(i, k, t), b = pt((i + 1) % RY, k2, t), c = pt(0, 0, t), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += 'M' + f(a) + 'Q' + f([m[0] + (c[0] - m[0]) * .3, m[1] + (c[1] - m[1]) * .3 + 2]) + ' ' + f(b); } } return d; }
const chemin = el('path', { fill: 'none', stroke: 'var(--lait)', 'stroke-opacity': .62, 'stroke-width': 1.7, 'stroke-linecap': 'round' }), betes = el('g', {}), fin = el('path', { stroke: 'var(--lait)', 'stroke-opacity': .6, 'stroke-width': 1.3 });
{ betes.innerHTML = '<g stroke="var(--feuille)" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M-6-2q-8-6-12 2M-7 1q-8-1-12 7M-6 4q-6 3-7 10M6-2q8-6 12 2M7 1q8-1 12 7M6 4q6 3 7 10"/></g><circle r="8.5" fill="var(--feuille)"/><circle cx="-3.4" cy="-1" r="3.3" fill="#fff"/><circle cx="3.4" cy="-1" r="3.3" fill="#fff"/><circle cx="-3" cy="-.5" r="1.7" fill="#22170c"/><circle cx="3" cy="-.5" r="1.7" fill="#22170c"/><path d="M-2 4q2 2 4 0" stroke="#fff4e8" stroke-width="1.3" fill="none"/>'; betes.style.pointerEvents = 'none'; }
function remue(t) { chemin.setAttribute('d', fildessin(t)); for (const b of brins) { const p = pt(b.i, b.k, t); b.g.setAttribute('transform', `translate(${p[0]} ${p[1]})`); } const p = pt(5, .98, t), l = 22 + Math.sin(t * .8) * 16; fin.setAttribute('d', `M${p[0]} ${p[1]}V${p[1] - 44 + l}`); betes.setAttribute('transform', `translate(${p[0]} ${p[1] - 44 + l}) rotate(${Math.sin(t * 2) * 9})`); }
function toile() {
  const s = $('toile'), vus = new Set(), g = []; for (const [id, v] of liensT()) for (const n of gens(v)) if (g.length < 8 && !vus.has(n)) { vus.add(n); g.push([id, v, n]); } s.replaceChildren(chemin, fin, betes);
  brins = g.map(([id, v, nom], n) => { const vu = (v.j || cle(v.at)) === jour, i = [0, 3, 7, 1, 4, 8, 2, 6][n], hautp = Math.sin(i / RY * Math.PI * 2 - 1.2) < 0, k = el('g', { tabindex: 0, role: 'button', 'aria-label': nom });
    k.append(el('circle', { r: 22, fill: 'transparent' }), el('circle', { r: vu ? 11 : 8, fill: vu ? 'var(--jaune)' : '#fdf3e6', stroke: 'var(--brun)', 'stroke-width': 1.5 })); const t = el('text', { y: hautp ? -15 : 26, 'text-anchor': 'middle' }); t.textContent = nom.length > 9 ? nom.slice(0, 8) + '…' : nom; k.append(t);
    const f = () => { tire = 1; $('lcherche').value = ''; reseau(); const e = $('e' + id); e?.scrollIntoView({ block: 'start', behavior: 'smooth' }); e?.classList.add('ici'); setTimeout(() => e?.classList.remove('ici'), 1800); }; k.onclick = f; k.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; s.append(k); return { g: k, i, k: .84 - (n % 2) * .12 }; });
  if (!$('ljour').value) $('ljour').value = jour; $('ljour').max = jour; reseau();
  remue(0);
}
{ const s = $('toile'), calme = matchMedia('(prefers-reduced-motion: reduce)'); let vu = false, av = 0; s.addEventListener('pointermove', e => { const m = s.getScreenCTM(); if (m) souris = [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d]; }); s.addEventListener('pointerenter', () => tire = Math.max(tire, .35)); s.addEventListener('pointerleave', () => souris = null);
  const pas = t => { if (!vu) return; if (t - av > 28 && !document.hidden) { tire *= .95; av = t; if (!calme.matches) remue(t / 1000); } requestAnimationFrame(pas); }; new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !vu) { vu = true; requestAnimationFrame(pas); } vu = v; }).observe(s); }

// ---- journal
$('ligne').oninput = e => change({ line: e.target.value });
$('ligne').onblur = () => { if (day().line) { maison?.va('journal'); dit('书页翻过去了'); } };

// ---- sky and night
const CIEL = [['soleil', '晴', '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M5 19l1.7-1.7M17.3 6.7L19 5"/>'], ['nuages', '多云', '<path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5 1A3.6 3.6 0 0117 18z"/>'], ['pluie', '下雨', '<path d="M7 14a4 4 0 010-8 5.5 5.5 0 0110.5 1A3.6 3.6 0 0117 14zM8 17.5L7 20.5M12.5 17.5l-1 3M17 17.5l-1 3"/>'], ['neige', '下雪', '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>'], ['nuit', '开灯关灯', '<path d="M14 3a9 9 0 107 13A8 8 0 0114 3z"/>'], ['auto', '跟着纽约的太阳走', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>']];
let ciel = store.get('ciel', 'soleil'), auto = true, nuit = false; // auto: the light follows the sun over New York
for (const [k, l, p] of CIEL) { const b = make('button'); b.dataset.k = k; b.title = l; b.setAttribute('aria-label', l); b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`; b.onclick = () => { if (k === 'nuit') { nuit = !nuit; auto = false; } else if (k === 'auto') { auto = true; dit('光线跟着纽约走：现在 ' + hm(Date.now())); } else { ciel = k; store.set('ciel', k); } cieux(); if (k === 'nuit') maison?.va('nuit'); }; $('ciel').append(b); }
function cieux() {
  const [alt, part] = auto ? soleil() : nuit ? [-20, .5] : [38, -.25]; if (auto) nuit = alt < -1; document.body.classList.toggle('nuit', nuit); document.body.style.setProperty('--nuit', Math.max(0, Math.min(1, (5 - alt) / 12)).toFixed(3));
  for (const b of $('ciel').children) b.setAttribute('aria-pressed', b.dataset.k === 'nuit' ? nuit : b.dataset.k === 'auto' ? auto : b.dataset.k === ciel); maison?.temps(ciel); maison?.lumiere(alt, part);
}

// ---- Google Calendar, read only
async function agenda() {
  const msg = $('agmsg'), btn = $('agbtn'); btn.hidden = true; msg.hidden = false; msg.textContent = '正在翻日历…';
  try {
    const mcp = await window.claude?.use('mcp'); if (!mcp) throw { code: 'absent' };
    
    const r = await mcp.callTool('Google Calendar', 'list_events', { startTime: plus(jour, -7) + 'T00:00:00', endTime: plus(jour, 3) + 'T00:00:00', timeZone: NY, orderBy: 'startTime', pageSize: 150 });
    let p = r.payload; if (typeof p === 'string') p = JSON.parse(p); store.set('agenda', true); derniere = Date.now(); const dodo = /睡眠|睡觉|入睡|sleep|sommeil/i, tous = (p?.events || []).filter(e => e.status !== 'cancelled'); evG = tous.filter(e => e.start?.dateTime && !dodo.test(e.summary || '')).map(e => ({ g: 1, k: e.summary || '…', s: +new Date(e.start.dateTime), e: +new Date(e.end?.dateTime || e.start.dateTime) })); temps(); sommeils(tous.filter(e => dodo.test(e.summary || '') && e.start?.dateTime)); montre(tous.filter(e => !dodo.test(e.summary || '')));
  } catch (e) { msg.textContent = e?.code === 'absent' ? '在 Claude 里打开这个页面，就能接上日历。' : '日历没接上。确认 Google Calendar 已连接，再试一次。'; btn.hidden = false; btn.textContent = '再试一次'; }
}
let derniere = 0; document.addEventListener('visibilitychange', () => { if (!document.hidden && store.get('agenda', false) && Date.now() - derniere > 6e5) agenda(); });
function sommeils(ev) { // Health sleep arrives as calendar events; overlaps are merged, and a night belongs to the day it ends
  const L = ev.map(e => [+new Date(e.start.dateTime), +new Date(e.end?.dateTime)]).filter(([s, e]) => e > s && e - s < 16 * 36e5 && e <= Date.now() + 6e4).sort((x, y) => x[0] - y[0]); nuits = [];
  for (const n of L) { const d = nuits.at(-1); if (d && n[0] <= d[1]) d[1] = Math.max(d[1], n[1]); else nuits.push([...n]); }
  const par = {}; for (const [s, e] of nuits) { const k = cle(e); par[k] = (par[k] || 0) + (e - s) / 36e5; }
  for (const k in par) { const h = Math.round(par[k] * 10) / 10, d = docs['d-' + k] || {}; if (d.sleep !== h || d.src !== 'health') note('d-' + k, { ...d, sleep: h, src: 'health', at: Date.now() }); }
  $('ithealth').textContent = nuits.length ? '' : '日历里还没找到睡眠记录。'; rend();
}
function montre(ev) {
  const ul = $('agenda'), now = Date.now(); ul.replaceChildren(); let last = '', n = 0;
  for (const e of ev.filter(e => e.status !== 'cancelled')) {
    const plein = !e.start?.dateTime, T = x => x?.dateTime ? Date.parse(x.dateTime) : x?.date ? instant(x.date) : NaN, s = T(e.start), f = T(e.end); if (isNaN(s) || f < now || n >= 5) continue; n++;
    const k = cle(s) <= jour ? '今天' : '星期' + semaineDe(cle(s)); if (k !== last) { ul.append(make('li', 'd', k)); last = k; }
    const li = make('li', s <= now && now < f && !plein ? 'n' : ''); li.append(make('time', '', plein ? '全天' : hm(s)), make('b', '', e.summary || '（没写名字）')); ul.append(li);
  }
  $('agmsg').hidden = n > 0; $('agmsg').textContent = '这几天是空的，可以什么都不做。';
}
$('agbtn').onclick = agenda; if (store.get('agenda', false)) agenda();

// ---- the bookcase: a book goes in once it has notes
const TL = ['#c9533d', '#7f9f8b', '#e6be73', '#efc3b5', '#6f8794', '#e9dcc6', '#8b6148', '#c3d2c3', '#a8705a', '#4f6b5e'], CL = new Set([2, 3, 5, 7, 1]); let ouvertL = null;
function bibliotheque() {
  const L = liste('b-').sort((a, b) => (a[1].lu || 0) - (b[1].lu || 0)); $('nlivres').textContent = L.length ? `读完 ${L.length} 本` : '书柜'; $('lvide').hidden = !!L.length; if (ouvertL && !docs[ouvertL]) ouvertL = null;
  $('etagere').replaceChildren(...L.map(([id, v]) => { let q = 7; for (const c of v.titre) q = (q * 31 + c.codePointAt(0)) % 9973; const li = make('li'), b = make('button', '', v.titre); b.title = v.titre; b.setAttribute('aria-expanded', ouvertL === id); b.style.cssText = `background:${TL[q % 10]};color:${CL.has(q % 10) ? '#3d2a23' : '#fff'};height:${104 + q % 5 * 7}px`; b.onclick = () => { ouvertL = ouvertL === id ? null : id; ote = 0; rend(); if (ouvertL) $('lnote').value = docs[id].note; }; li.append(b); return li; }));
  const v = docs[ouvertL]; $('fiche').hidden = !v; if (v) { $('lnom').replaceChildren(v.titre, make('small', '', [v.auteur, v.lu ? cle(v.lu) + ' 读完' : ''].filter(Boolean).join('，'))); $('lote').textContent = ote ? '真的拿走？笔记也会删掉' : '从书柜拿走'; }
  return L.map(([id, v]) => ({ id, titre: v.titre }));
}
let ote = 0;

// ---- the two of them, and the telephone to family
const ilya = k => { const n = Math.round((Date.parse(jour + 'T12:00:00Z') - Date.parse(k + 'T12:00:00Z')) / 864e5); return n <= 0 ? '今天' : n === 1 ? '昨天' : n < 60 ? n + ' 天前' : dateDe(k); };
const parJour = p => liste(p).sort((a, b) => b[1].jour.localeCompare(a[1].jour) || (b[1].at || 0) - (a[1].at || 0));
const NOUS = ['一起吃饭', '散步', '视频', '抱抱', '说开了一件事'], CAD = ['妈妈', '爸爸', '外婆', '奶奶', '一家人']; let appel = store.get('appel', '妈妈');
for (const l of NOUS) { const b = make('button', '', l); b.onclick = () => nous(l); $('pnous').append(b); }
$('njour').value = $('tjour').value = jour; $('njour').max = $('tjour').max = jour;
function nous(quoi) { note(neuf('c-'), { quoi, jour: $('njour').value || jour, at: Date.now() }); $('nquoi').value = ''; rend(); hop('t-nous'); maison?.va('ami'); bavarde(0); }
$('fnous').onsubmit = e => { e.preventDefault(); const t = $('nquoi').value.trim(); t ? nous(t) : $('nquoi').focus(); };
$('aulit').onclick = () => { maison?.ensemble(); $('maison').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); setTimeout(() => bavarde(2), 9000); };
$('ftel').onsubmit = e => { e.preventDefault(); const nom = appel === '+' ? $('tnom').value.trim() : appel, t = $('tquoi').value.trim(); if (!nom) { $('tnom').focus(); return; } if (!t) { $('tquoi').focus(); return; } note(neuf('f-'), { nom, quoi: t, jour: $('tjour').value || jour, at: Date.now() }); $('tquoi').value = $('tnom').value = ''; if (appel === '+') { store.set('autrenom', nom); appel = nom; } rend(); hop('t-tel'); $('tel').classList.remove('sonne'); void $('tel').offsetWidth; $('tel').classList.add('sonne'); maison?.sonne(); dit(`${nom}那边，记下了`); };
let cadre = '';
function coeurs() {
  const lignes = (ul, L, f) => ul.replaceChildren(...L.map(([id, v]) => { const li = make('li'), x = make('button', 'x', '×'); x.setAttribute('aria-label', '删掉：' + v.quoi); x.onclick = () => { note(id, null); rend(); }; li.append(make('time', '', ilya(v.jour)), make('b'), x); li.children[1].append(...[f(v)].flat()); return li; }));
  const n = parJour('c-'), f = parJour('f-'); lignes($('lnous'), n, v => v.quoi); lignes($('ltel'), f, v => [v.nom, LG === 'fr' ? ' : ' : LG === 'en' ? ': ' : '：', v.quoi]); $('nousdit').textContent = n.length ? `一起的 ${n.length} 件小事` : '我们俩'; $('teldit').textContent = f.length ? `为家人做了 ${f.length} 件事` : '打给家里';
  const autre = store.get('autrenom', '') || f.map(x => x[1].nom).find(x => !CAD.includes(x)), noms = [...CAD, ...(autre && !CAD.includes(autre) ? [autre] : []), '+']; if (!noms.includes(appel)) appel = '妈妈'; $('tnom').hidden = appel !== '+'; $('tquoi').placeholder = appel === '+' ? '为 TA 做了什么？' : `为${appel}做了什么？`;
  const id = noms.join() + appel; if (id === cadre) return; cadre = id; const c = $('cadran'), tour = noms.indexOf(appel) * -360 / noms.length; c.style.transform = `rotate(${tour}deg)`;
  if (c.children.length !== noms.length) c.replaceChildren(...noms.map(() => { const b = make('button'); b.type = 'button'; b.append(make('span')); return b; }));
  noms.forEach((l, i) => { const b = c.children[i], a = i / noms.length * Math.PI * 2 - Math.PI / 2; b.style.left = 78 + Math.cos(a) * 53 + 'px'; b.style.top = 78 + Math.sin(a) * 53 + 'px'; b.firstChild.textContent = l; b.firstChild.style.transform = `rotate(${-tour}deg)`; b.setAttribute('aria-label', l === '+' ? '别的家人' : l); b.setAttribute('aria-pressed', l === appel); b.onclick = () => { appel = l; store.set('appel', l); rend(); $(l === '+' ? 'tnom' : 'tquoi').focus(); }; });
}
$('flivre').onsubmit = e => { e.preventDefault(); const titre = $('ltitre').value.trim(), n = $('lnotes').value.trim(); if (!titre) { dit('先写书名'); $('ltitre').focus(); return; } if (!n) { dit('写几句笔记，它才能进书柜'); $('lnotes').focus(); return; } const t = Date.now(); note(neuf('b-'), { titre, auteur: $('lauteur').value.trim(), note: n, lu: t, at: t }); for (const k of ['ltitre', 'lauteur', 'lnotes']) $(k).value = ''; rend(); hop('t-livres'); maison?.va('livres'); dit(`《${titre}》进书柜了`); };
$('lgarde').onclick = () => { const v = docs[ouvertL], n = $('lnote').value.trim(); if (!v) return; if (!n) { dit('笔记不能是空的'); return; } note(ouvertL, { ...v, note: n, at: Date.now() }); rend(); dit('笔记存好了'); };
$('lote').onclick = () => { if (!ote) { ote = 1; rend(); return; } note(ouvertL, null); ouvertL = null; ote = 0; rend(); };

// ---- recipes, in the winnowing basket
let recOuverte = null;
{ const [, , , mots] = MOIS[mur().month]; for (const m of mots.split('，')[0].split('、')) { const b = make('button', '', m); b.type = 'button'; b.onclick = () => { const i = $('ringr'), t = b.textContent; i.value = i.value.trim() ? i.value.trimEnd() + '\n' + t : t; i.focus(); }; $('rmois').append(b); } }
$('frec').onsubmit = e => { e.preventDefault(); const nom = $('rnom').value.trim(); if (!nom) { $('rnom').focus(); return; } const id = recOuverte || neuf('r-'); note(id, { nom, ingr: $('ringr').value.trim(), fait: $('rfait').value.trim(), mois: docs[id]?.mois || mur().month, at: Date.now() }); recOuverte = null; videRec(); rend(); dit('菜谱收进竹匾了'); };
function videRec() { for (const k of ['rnom', 'ringr', 'rfait']) $(k).value = ''; $('rote').hidden = $('rneuf').hidden = !recOuverte; }
$('rneuf').onclick = () => { recOuverte = null; videRec(); rend(); }; $('rote').onclick = () => { if (recOuverte) { note(recOuverte, null); recOuverte = null; videRec(); rend(); } };
function recettes() { const L = liste('r-'); $('rnb').textContent = L.length ? `${L.length} 道菜` : '菜谱'; $('rvide').hidden = !!L.length; $('lrec').replaceChildren(...L.map(([id, v]) => { const b = make('button', '', v.nom); b.type = 'button'; b.dataset.brut = 1; b.setAttribute('aria-pressed', recOuverte === id); b.onclick = () => { recOuverte = recOuverte === id ? null : id; videRec(); if (recOuverte) { $('rnom').value = v.nom; $('ringr').value = v.ingr; $('rfait').value = v.fait; } rend(); }; return b; })); }

// ---- the couple: who is who, resolutions, quiz, moods, kisses
let reglage = store.get('duo', null); const ROLE = () => reglage?.role || 'a', AUTREP = () => ROLE() === 'a' ? 'b' : 'a', LUI = () => store.get('moi', ROLE() === 'b' ? 'lui' : 'elle') === 'lui', GENRE = t => LUI() ? t.replaceAll('她', '他') : t; // whose house this is: hers, or the guitarist's
const nomDe = r => docs['h-' + r]?.nom || (r === ROLE() ? store.get('surnom', '') || T('我') : T(LUI() ? '她' : '他'));
const annee = () => { const p = mur(); return p.month === 12 ? p.year + 1 : p.year; };
function humeurDite(plusv = {}) { const o = docs['h-' + ROLE()] || {}; note('h-' + ROLE(), { nom: store.get('surnom', '') || o.nom || '', mood: day().mood || '', ...plusv }); }
const resol = r => liste('n-').filter(([, v]) => v.par === r && v.an === annee()).sort((a, b) => a[1].cree - b[1].cree);
$('fresol').onsubmit = e => { e.preventDefault(); const t = $('nresol').value.trim(); if (!t) return; if (resol(ROLE()).length >= 6) { dit('六个愿望就够了，先做完一个'); return; } note(neuf('n-'), { t, par: ROLE(), an: annee(), fait: 0, cree: Date.now() }); $('nresol').value = ''; rend(); dit('写到墙上了'); };
function resolutions() { $('anres').textContent = annee(); for (const [r, ul, h] of [[ROLE(), 'resmoi', 'resmoin'], [AUTREP(), 'reslui', 'resluin']]) { $(h).textContent = nomDe(r); $(ul).replaceChildren(...resol(r).map(([id, v]) => { const li = make('li', v.fait ? 'fait' : ''), b = make('button', 'coche', v.fait ? '✓' : ''), t = make('span', '', v.t); t.dataset.brut = 1; b.type = 'button'; b.disabled = r !== ROLE(); b.setAttribute('aria-label', '做到了'); b.setAttribute('aria-pressed', !!v.fait); b.onclick = () => { note(id, { ...v, fait: v.fait ? 0 : Date.now() }); rend(); if (!v.fait) dit('做到了一个！'); }; li.append(b, t); if (r === ROLE()) { const x = make('button', 'x', '×'); x.type = 'button'; x.setAttribute('aria-label', '拿掉'); x.onclick = () => { note(id, null); rend(); }; li.append(x); } return li; })); } $('resvide').hidden = !!reglage; }
// the endless quiz: rounds of five against the clock; round n of a subject is the same for both
const totDe = r => { const v = docs['q-tot-' + r]; return { pts: 0, q: 0, j: 0, s: 0, ms: 0, m: {}, r: {}, ...(v && !v.mort ? v : {}) }; }, ptsDe = r => totDe(r).pts + 100 * Object.entries(docs).reduce((x, [k, v]) => x + (/^q-\d/.test(k) && k.endsWith('-' + r) && v ? v.pts || 0 : 0), 0);
let qmode = store.get('qmode', 'tout'), partie = store.get('partie', null), qQ = null, qfin = 0, qtic = 0, qsuite = 0; if (partie && !MODES.some(m => m[0] === partie.mode)) partie = null;
for (const [k, l] of MODES) { const b = make('button', '', l); b.type = 'button'; b.dataset.k = k; b.onclick = () => { qmode = k; store.set('qmode', k); quiz(); }; $('qmodes').append(b); }
const nbr = n => n.toLocaleString(LG === 'fr' ? 'fr-FR' : 'en-US');
function quiz() {
  const A = totDe(ROLE()), B = totDe(AUTREP()); $('qmoi').textContent = nomDe(ROLE()); $('qlui').textContent = nomDe(AUTREP()); $('pmoi').textContent = nbr(ptsDe(ROLE())); $('plui').textContent = nbr(ptsDe(AUTREP()));
  for (const [e, v] of [['smoi', A], ['slui', B]]) $(e).textContent = v.q ? `答对 ${Math.round(v.j / v.q * 100)}%，最多连对 ${v.ms}` : '还没玩';
  for (const b of $('qmodes').children) b.setAttribute('aria-pressed', b.dataset.k === (partie?.mode || qmode)); const n = A.m[qmode] || 0; $('qgo').textContent = partie ? `接着玩，第 ${partie.n + 1} 局` : `开始第 ${n + 1} 局`;
  const L = MODES.flatMap(([k, l]) => { const o = []; for (let i = Math.max(A.m[k] || 0, B.m[k] || 0) - 1; i >= 0 && o.length < 4; i--) { const x = A.r[k + i], y = B.r[k + i]; if (x != null || y != null) o.push([l, i, x, y]); } return o; }).filter(x => reglage || x[2] != null).slice(0, 8);
  $('qduel').replaceChildren(...L.map(([l, i, x, y]) => { const li = make('li'), b = make('b'); b.append(l, ` ${i + 1}`); li.append(b, make('span', x > (y ?? -1) && y != null ? 'gagne' : '', x == null ? '…' : String(x))); if (reglage) li.append(make('span', y > (x ?? -1) && x != null ? 'gagne' : '', y == null ? '…' : String(y))); return li; })); $('qduelt').hidden = !L.length;
}
const ecran = k => { for (const e of ['qaccueil', 'qjeu', 'qres']) $(e).hidden = e !== k; $('score').hidden = k === 'qjeu'; maison?.dort(k === 'qjeu'); };
$('qgo').onclick = () => { if (!partie) partie = { mode: qmode, n: totDe(ROLE()).m[qmode] || 0, rep: [], pts: 0 }; qQ = manche(partie.mode, partie.n, LG); question(); };
$('qencore').onclick = () => $('qgo').click(); $('qmenu').onclick = () => { ecran('qaccueil'); quiz(); };
const drap = i => { const e = make('i', 'drap'); e.style.backgroundPosition = `${i % COLS / (COLS - 1) * 100}% ${Math.floor(i / COLS) / 13 * 100}%`; return e; };
function question() {
  clearTimeout(qsuite); store.set('partie', partie); const i = partie.rep.length; if (i >= PARTIE) { termine(); return; } ecran('qjeu'); const q = qQ[i]; $('qnum').replaceChildren(...Array.from({ length: PARTIE }, (_, k) => make('i', k < i ? partie.rep[k] ? 'oui' : 'non' : k === i ? 'la' : '')));
  $('qtexte').textContent = q.q; $('qtexte').classList.toggle('calcul', !!q.calcul); $('qpts').textContent = nbr(partie.pts); const v = $('qvisu'); v.replaceChildren(); v.hidden = q.drapeau == null && !q.forme; if (q.drapeau != null) v.append(drap(q.drapeau)); if (q.forme) { const s = sv('svg', { viewBox: '0 0 400 320', role: 'img', 'aria-label': q.q }); s.append(sv('path', { d: q.forme })); v.append(s); }
  $('qchoix').replaceChildren(...q.o.map((o, j) => { const b = make('button'); b.type = 'button'; if (o.d != null) { b.append(drap(o.d)); b.setAttribute('aria-label', String.fromCharCode(65 + j)); } else b.textContent = o; b.onclick = () => repond(j); return b; })); $('qchoix').className = 'choix4' + (q.o[0].d != null ? ' draps' : '');
  qfin = performance.now() + TEMPS * 1000; clearInterval(qtic); qtic = setInterval(chrono2, 100); chrono2();
}
function chrono2() { const r = Math.max(0, qfin - performance.now()); $('qbarre').style.transform = `scaleX(${r / TEMPS / 1000})`; $('qbarre').classList.toggle('vite', r < 4000); if (!r) repond(-1); }
function repond(j) {
  if (!qfin) return; clearInterval(qtic); const reste = Math.max(0, qfin - performance.now()) / 1000 / TEMPS; qfin = 0; const i = partie.rep.length, q = qQ[i], ok = j === q.juste, g = ok ? (100 + Math.round(50 * reste)) * (i === PARTIE - 1 ? 2 : 1) : 0, t = totDe(ROLE());
  partie.rep.push(ok ? 1 : 0); partie.pts += g; store.set('partie', partie); const s = ok ? t.s + 1 : 0; note('q-tot-' + ROLE(), { ...t, pts: t.pts + g, q: t.q + 1, j: t.j + ok, s, ms: Math.max(t.ms, s) });
  [...$('qchoix').children].forEach((b, k) => { b.disabled = true; b.className = k === q.juste ? 'juste' : k === j ? 'faux' : 'pale'; if (q.o[k].d != null) b.append(make('small', '', q.o[k].n)); }); $('qpts').textContent = nbr(partie.pts); if (g) { const p = make('b', 'plus', '+' + g); $('qpts').append(p); } $('qnum').children[i].className = ok ? 'oui' : 'non'; quiz(); murs(); qsuite = setTimeout(question, ok ? 1000 : 2300);
}
function termine() {
  const { mode, n, pts, rep } = partie, t = totDe(ROLE()), r = { ...t.r, [mode + n]: pts }, K = Object.keys(r); for (const k of K.slice(0, Math.max(0, K.length - 120))) delete r[k]; note('q-tot-' + ROLE(), { ...t, m: { ...t.m, [mode]: n + 1 }, r }); partie = null; store.set('partie', null); ecran('qres');
  const o = totDe(AUTREP()).r[mode + n], b = rep.reduce((x, y) => x + y, 0); $('qrpts').textContent = nbr(pts); $('qrdit').textContent = b === PARTIE ? '五题全对！' : `答对 ${b} 题`; $('qrlui').textContent = !reglage ? '' : o == null ? '对方还没玩这一局，题目会一样' : o > pts ? `对方这局 ${o} 分，比你高` : o < pts ? `对方这局 ${o} 分，你赢了` : '打平了！'; rend(); if (b === PARTIE) hop('t-quiz');
}
function arrete() { clearInterval(qtic); clearTimeout(qsuite); if (partie && qfin) repond(-1); clearTimeout(qsuite); qfin = 0; if (partie && partie.rep.length >= PARTIE) termine(); ecran('qaccueil'); quiz(); }
document.addEventListener('visibilitychange', () => { if (document.hidden && qfin) arrete(); });

// a kiss lifts the other's mood by one step
const MIEUX = { colere: 'triste', triste: 'calme', sommeil: 'calme', calme: 'joie', '': 'joie', joie: 'joie' };
$('embrasse').onclick = () => { maison?.bisou(true); if (reglage) { note('k-' + Date.now().toString(36) + '-' + ROLE(), { de: ROLE() }); dit('亲亲送出去了'); } else dit('mua！'); feuille.close(); };
function recuBisous(ids) { const L = ids.filter(id => docs[id]?.de === AUTREP() && !docs[id].mort && docs[id].at > store.get('bisouvu', 0)); if (!L.length) return; store.set('bisouvu', Math.max(...L.map(id => docs[id].at))); const m = MIEUX[day().mood || ''] || 'joie'; change({ mood: m }); humeurDite(); rend(); const quand2 = () => { if (!maison) { setTimeout(quand2, 800); return; } maison.bisou(false); maison.humeur(m); dit(L.length > 1 ? `收到 ${L.length} 个亲亲，云开心起来了` : '收到一个亲亲，云开心起来了'); }; quand2(); }
const agoM = t => { const m = Math.round((Date.now() - t) / 60000); return m < 2 ? '刚刚' : m < 60 ? `${m} 分钟前` : m < 1440 ? `${Math.round(m / 60)} 小时前` : `${Math.round(m / 1440)} 天前`; };
function couple() { const o = docs['h-' + AUTREP()], h = HUM.find(x => x[0] === o?.mood), frais = o && Date.now() - o.at < 1728e5; $('sonhum').hidden = !reglage || !h; if (h) { $('sonnom').textContent = nomDe(AUTREP()); $('sonmood').textContent = h[1]; $('sonquand').textContent = agoM(o.at); }
  const svg = reglage && h && frais ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 2 96 56" width="256" height="176" fill="none" stroke="#4a332b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="${N}" fill="#fffdf8"/>${h[2]}</svg>` : ''; if (maison && maison.sa !== svg) { maison.sa = svg; maison.autre(svg); }
  const e = $('duoetat'); e.textContent = !reglage ? '还没连上' : etatDuo === 'en' ? docs['h-' + AUTREP()] ? '连上了' : '连上了，等对方加入' : etatDuo === 'refus' ? '数据库拒绝了，检查第 3 步的规则' : '离线，联网后自动同步'; $('duohors').hidden = !!reglage || !!window.claude; $('duoen').hidden = !reglage; $('duoclaude').hidden = !window.claude; }
let etatDuo = 'hors';
function relie() { lien2?.fin(); lien2 = null; if (!reglage || window.claude) return; lien2 = duo(reglage, { file: versAutre, garde: gardeAutre, etat: e => { if (e !== etatDuo) { etatDuo = e; couple(); } }, recoit: R => { const neufs = []; for (const [id, v] of Object.entries(R)) if (!docs[id] || (v.at || 0) > (docs[id].at || 0)) { docs[id] = v; neufs.push(id); } if (neufs.length) { store.set('docs', docs); rend(); recuBisous(neufs.filter(i => i.startsWith('k-'))); } } }); }
function rejoint(c) { reglage = c; store.set('duo', c); store.set('surnom', $('duonom').value.trim()); store.set('bisouvu', Date.now()); for (const [id, v] of Object.entries(docs)) if (/^[nq]-/.test(id) && v) { if (c.role === 'b' && (v.par === 'a' || id.endsWith('-a'))) { delete docs[id]; const n = { ...v, par: v.par && 'b' }; note(id.startsWith('q-') ? id.slice(0, -1) + 'b' : id, n); } else note(id, v); } delete docs['h-a']; if (c.role === 'b') store.set('moi', 'lui'); humeurDite(); relie(); if (construit && maison?.soi !== LUI()) batit(); else rend(); }
$('duoregles').value = REGLES; $('duocopier').onclick = async () => { try { await navigator.clipboard.writeText(REGLES); dit('复制好了'); } catch { $('duoregles').select(); } };
const nomVide = () => { if ($('duonom').value.trim()) return false; $('duomsg').textContent = '先写你的名字，对方会看到'; $('duonom').focus(); return true; };
$('duocree').onclick = async () => { if (nomVide()) return; const u = $('duourl').value.trim().replace(/\/+$/, ''); if (!URLOK.test(u)) { $('duomsg').textContent = '网址不对。它以 https:// 开头，以 firebaseio.com 或 firebasedatabase.app 结尾。'; return; } const c = nouveau(u); $('duomsg').textContent = '正在试…'; try { const r = await fetch(`${u}/duo/${c.salle}.json`); if (r.status === 401 || r.status === 403) throw '数据库拒绝了，检查第 3 步的规则'; if (!r.ok) throw '数据库没有回应，检查网址'; } catch (e) { $('duomsg').textContent = typeof e === 'string' ? e : '连不上，检查网址和网络'; return; } $('duomsg').textContent = ''; rejoint(c); };
$('duojoin').onclick = () => { if (nomVide()) return; const c = decode($('ducode').value); if (!c) { $('duomsg').textContent = '邀请码不完整，让对方重新发一次'; return; } $('duomsg').textContent = ''; $('ducode').value = ''; rejoint(c); };
$('duoinvite').onclick = async () => { const t = code(reglage); $('duocode').value = t; $('duocode').hidden = false; try { if (navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); dit('邀请码复制好了，只发给对方'); } } catch { $('duocode').select(); } };
let sur = 0; $('duoquitte').onclick = () => { if (!sur) { sur = 1; $('duoquitte').textContent = '真的断开？'; return; } sur = 0; $('duoquitte').textContent = '断开'; reglage = null; store.set('duo', null); versAutre.clear(); gardeAutre(); relie(); rend(); };
$('duonom').value = store.get('surnom', '');

// ---- what hangs on the walls
let murV = {}; const court = (x, t, l) => { if (x.measureText(t).width <= l) return t; while (t && x.measureText(t + '…').width > l) t = t.slice(0, -1); return t + '…'; };
function feuille2(x, X, Y, r, a, c) { x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = c; x.strokeStyle = c; x.lineCap = 'round'; x.lineWidth = r * .13; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.stroke(); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) { x.save(); x.translate(0, -r * (.12 + i * .22)); x.rotate(k * (1.05 - i * .1)); x.beginPath(); x.ellipse(0, -r * (.27 - i * .03), r * .085, r * (.25 - i * .03), 0, 0, 7); x.fill(); x.restore(); } x.beginPath(); x.ellipse(0, -r * 1.02, r * .09, r * .15, 0, 0, 7); x.fill(); x.restore(); }
const POLI = 'Gabarito,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
function murs() {
  if (!maison) return; const A = resol(ROLE()), B = resol(AUTREP()), na = nomDe(ROLE()), nb = nomDe(AUTREP()), k1 = JSON.stringify([A.map(v => [v[1].t, !!v[1].fait]), B.map(v => [v[1].t, !!v[1].fait]), na, nb, !!reglage, annee()]);
  if (maison.k1 !== k1) { maison.k1 = k1; maison.mur('resol', (x, W, H) => { x.fillStyle = '#fbf1de'; x.fillRect(0, 0, W, H); for (const [X, Y, w, h, c] of [[0, 0, 150, 420, '#efc1b2'], [0, 420, 150, 410, '#46698a'], [W - 150, 0, 150, 360, '#86a894'], [W - 150, 360, 150, 470, '#e8b23f']]) { x.fillStyle = c; x.fillRect(X, Y, w, h); } feuille2(x, 70, 370, 235, .06, '#cb5138'); feuille2(x, 78, 780, 235, -.07, '#fbf1de'); feuille2(x, W - 78, 325, 230, -.06, '#fbf1de'); feuille2(x, W - 72, 780, 250, .06, '#cb5138');
      x.fillStyle = '#4a332b'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `400 88px Nuage,cursive`; x.fillText(annee() + '', W / 2, 78); x.font = `600 38px ${POLI}`; x.fillText(T('新年愿望'), W / 2, 146); const seul = !reglage && !B.length, L = seul ? [[A, na, 210, 810]] : [[A, na, 182, 420], [B, nb, 632, 420]]; for (const [l, n, X, w] of L) { x.textAlign = 'left'; if (!seul) { x.font = `600 36px ${POLI}`; x.fillStyle = '#cb5138'; x.fillText(court(x, n, w), X, 212); } l.slice(0, 6).forEach(([, v], i) => { const y = 284 + i * 88; x.lineWidth = 5; x.strokeStyle = '#4a332b'; x.strokeRect(X, y - 17, 34, 34); if (v.fait) { x.strokeStyle = '#cb5138'; x.lineWidth = 9; x.beginPath(); x.moveTo(X + 4, y); x.lineTo(X + 15, y + 12); x.lineTo(X + 40, y - 24); x.stroke(); } x.fillStyle = v.fait ? '#9a8576' : '#4a332b'; x.font = `600 34px ${POLI}`; const M = v.t.match(/[\u3400-\u9fff\u3000-\u303f\uff00-\uffef]|[^\s\u3400-\u9fff]+\s*|\s+/g) || [], l1 = []; while (M.length && x.measureText((l1.join('') + M[0]).trimEnd()).width <= w - 54) l1.push(M.shift()); if (!l1.length) x.fillText(court(x, v.t, w - 54), X + 54, y + 2); else { x.fillText(l1.join('').trimEnd(), X + 54, M.length ? y - 17 : y + 2); if (M.length) x.fillText(court(x, M.join('').trim(), w - 54), X + 54, y + 21); } }); if (!l.length) { x.fillStyle = '#9a8576'; x.font = `600 36px ${POLI}`; x.fillText('…', X, 290); } } }); }
  const pa = ptsDe(ROLE()), pb = ptsDe(AUTREP()), k2 = [pa, pb, na, nb, !!reglage].join('|');
  if (maison.k2 !== k2) { maison.k2 = k2; maison.mur('quiz', (x, W, H) => { x.fillStyle = '#cb5138'; x.fillRect(0, 0, W, H); x.fillStyle = '#efc1b2'; x.fillRect(0, 0, W * .42, H * .4); x.fillStyle = '#46698a'; x.fillRect(W * .58, H * .22, W * .42, H * .42); feuille2(x, 110, 400, 270, .1, '#86a894'); feuille2(x, W - 90, 590, 290, -.12, '#e8b23f'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fbf1de'; x.font = '700 440px Georgia,serif'; x.fillText('?', W / 2, 330);
      x.fillStyle = '#fbf1de'; x.fillRect(46, 646, W - 92, 190); x.fillStyle = '#4a332b'; const S = reglage ? [[na, pa, .3], [nb, pb, .7]] : [[na, pa, .5]]; for (const [t, p, u] of S) { x.font = `600 36px ${POLI}`; x.fillText(court(x, t, 250), W * u, 690); const n = nbr(p); let c = 92; do { x.font = `700 ${c}px Gabarito,Georgia,serif`; c -= 6; } while (x.measureText(n).width > (reglage ? 270 : 540) && c > 30); x.fillText(n, W * u, 778); } }); }
}
document.fonts?.load('40px Nuage').then(() => { if (maison) { maison.k1 = maison.k2 = ''; murs(); } }).catch(() => {});

// ---- the dumpling: a whole course, loaded when it is first opened
let classe = null; async function leChinois() { try { if (!classe) { const { cours } = await import('./chinois.js'); classe ??= cours({ box: $('classe'), LG, dit, lis: () => docs.chinois, ecris: v => note('chinois', { ...v, at: Date.now() }), dessin: k => docs['zd-' + k]?.d, garde: (k, d) => note('zd-' + k, { d, at: Date.now() }) }); $('classe').addEventListener('phrase', () => ouvre('t-phrase')); } if ($('t-chinois').closest('dialog')) classe.ouvre(); } catch (e) { console.error(e); $('classe').textContent = LG === 'fr' ? 'La leçon ne s’est pas chargée. Ferme et réessaie.' : LG === 'zh' ? '课没加载出来，关掉再试一次。' : 'The lesson did not load. Close and try again.'; } }

// ---- languages
for (const [id, k, v] of [['llui', 'langue', LG], ['llec', 'lecon', LEC]]) for (const b of $(id).children) { b.setAttribute('aria-pressed', b.dataset.k === v); b.onclick = () => { store.set(k, b.dataset.k); if (k === 'langue') store.set('lecon', b.dataset.k === 'fr' ? 'fr' : 'zh'); location.reload(); }; }

for (const b of $('lmoi').children) b.onclick = () => { store.set('moi', b.dataset.k); if (construit) batit(); rend(); };

// ---- The boyfriend: half sweet talk, half bebop
const DOUX = ['Mademoiselle Sichuan Peppercorn, tu fais trembler mes lèvres et mes accords.', 'Tu es ma tierce : sans toi, impossible de savoir si je suis gai ou triste.', "Je pourrais jouer toute la nuit, pourvu que tu restes dans la pièce.", "J'ai cherché la note bleue pendant des années. Elle était en pyjama.", "Même le silence entre deux notes, je te le garde.", 'Reste encore un chorus. Rien qu’un.', "Tu piques, tu engourdis, et j'en redemande.", "Quand tu travailles, je joue plus doucement. Tu l'avais remarqué ?", "Si tu étais un standard, je ne te jouerais qu'en ballade.", "Je t'aime à contretemps, mais je t'aime sans jamais m'arrêter.", 'Mademoiselle Sichuan Peppercorn, viens là. Le thé refroidit et moi aussi.', "Tu n'as rien à prouver aujourd'hui. Assieds-toi, je m'occupe de la musique.", "Je connais mille accords, et aucun ne sonne comme ton prénom.", "Il y a la lune, il y a toi, et la lune fait de son mieux.", "Je ne lis pas la musique quand tu passes. Je lis autre chose.", "Tu me manques déjà, et tu n'es que dans la cuisine.", "Avec toi, même le lundi swingue.", "J'ai écrit un pont rien que pour avoir une raison de revenir vers toi."];
const BEBOP = ['Sur le II–V, je remplace le G7 par un D♭7♯11 : substitution tritonique, et la basse descend par demi-tons jusqu’au Cmaj7.', 'Gamme bebop dominante : mixolydien plus la septième majeure de passage. Huit notes, donc les notes de l’accord retombent sur les temps.', "J'encercle la tierce : diatonique au-dessus, chromatique en dessous, et j'atterris pile sur le temps fort.", 'Rhythm changes en si bémol. Le pont ? Quatre dominantes par quintes : D7, G7, C7, F7, deux mesures chacune.', "Les Coltrane changes : trois centres tonals à la tierce majeure. Si, sol, mi bémol. L'octave coupée en trois.", 'Voicing drop 2 sur les quatre cordes aiguës : la deuxième voix descend d’une octave, et l’accord respire enfin.', 'Backdoor : Fm7, B♭7, et je rentre en do majeur par la porte de derrière.', 'Sur G7alt, je pense la bémol mineur mélodique. ♭9, ♯9, ♭5, ♯5 : toutes les tensions sont là.', 'La septième du Dm7 descend d’un demi-ton et devient la tierce du G7. Do, si. Toute l’harmonie tient là-dedans.', "Sixte diminuée, école Barry Harris : j'alterne C6 et B°7, et la gamme entière s'harmonise toute seule.", 'Sur Dm7, j’arpège de la tierce à la neuvième : fa, la, do, mi. La fondamentale, je la laisse au contrebassiste.', 'La♭ diminué sur G7 : la♭, si, ré, fa. C’est un G7♭9 sans fondamentale, et ça se déplace par tierces mineures.', 'Triade de la majeur empilée sur G7 : neuvième, onzième augmentée, treizième. Lydien dominant, sans effort.', 'Side-slipping : E♭m7, A♭7 pendant deux temps, puis je glisse un demi-ton plus bas comme si de rien n’était.', 'Le blues à la Parker : F, puis Em7♭5–A7, Dm7–G7, Cm7–F7, et on tombe sur le B♭7 à la cinquième mesure.', 'Je ghoste les croches faibles, j’accentue les sommets de la ligne, et je traîne juste derrière la cymbale.'];
const LIT = ["Dors. Je garde les étoiles.", "Prends toute la couverture, je m'en fiche.", "Ferme les yeux. Demain, je te joue quelque chose de doux.", "Ici, il n'y a rien à faire. C'est tout l'intérêt."];
// on his side, she is the one who answers
const DOUXE = ["Joue encore. Je fais semblant de travailler, mais j'écoute.", "Je n'ai rien compris à ton accord, mais il m'a embrassée.", "Tu fronces les sourcils quand tu cherches une note. Ne change pas ça.", "Mon guitariste, viens manger. Les raviolis n'attendent pas, moi si.", "Quand tu joues, même le piment se calme.", "J'ai gardé le dernier ravioli pour toi. C'est très sérieux.", "Tu me manques dès que tu poses la guitare. Et aussi quand tu la prends.", "Repose tes doigts un peu. Donne-les-moi.", "J'aime la fausse note de tout à l'heure. Elle te ressemblait.", "Avec toi, la maison tient toute seule sur son nuage.", "Si je m'endors pendant ton solo, c'est un compliment.", "Une substitution tritonique ? D'accord. Et un baiser, ça se place où ?", "Il y a du poivre du Sichuan sur mes lèvres. Tu es prévenu.", "Tu n'as pas besoin de jouer pour que je reste."], LITE = ["Pose ta guitare. Ce soir, c'est moi la berceuse.", "Tu as les pieds glacés. Viens quand même.", "Ferme les yeux, mon guitariste. Je garde le nuage.", "Encore cinq minutes. Ou toute la nuit."];
const sacs = [[], [], []]; function tire1(k) { const s = sacs[k], T = (LUI() ? [DOUXE, BEBOP, LITE] : [DOUX, BEBOP, LIT])[k]; if (!s.length) s.push(...T.map((_, i) => i).sort(() => Math.random() - .5)); return T[s.pop()]; }
let dernierMot = Date.now(); function bavarde(k = Math.random() < .5 ? 0 : 1) { dernierMot = Date.now(); maison?.ami(tire1(k), k === 1 && LUI()); }
setInterval(() => { if (!document.hidden && maison && Date.now() - dernierMot > 9e4 && Math.random() < .3) bavarde(0); }, 15000);

// ---- draw everything from the saved data
function rend() {
  const d = day();
  for (const b of $('humeurs').children) b.setAttribute('aria-pressed', b.dataset.k === d.mood);
  const so = sous(); $('tirelire').textContent = argent(so); $('annule').hidden = !liste('m-').length; $('retire').hidden = so <= 0;
  if (document.activeElement !== $('sommeil')) $('sommeil').value = d.sleep || 0; lune();
  const fa = faits(d); for (const b of $('gestes').children) { const k = b.dataset.k, m = d.mins?.[k]; b.setAttribute('aria-pressed', fa.has(k)); b.classList.toggle('sel', geste === k); b.lastChild.textContent = m ? m + ' 分' : k; }
  $('fmin').hidden = !geste; $('qmin').textContent = geste ? GES.find(g => g[0] === geste)[1] : ''; $('mzero').hidden = !fa.has(geste); $('pcorps').hidden = !!geste;
  const nf = nbFigues(); $('figues').textContent = nf ? `这周树上有 ${nf} 颗` : '树在等你';
  if (document.activeElement !== $('ligne') && $('ligne').value !== (d.line || '')) $('ligne').value = d.line || '';
  const pe = liste('p-'); $('perles').replaceChildren(...pe.map(([id, v]) => { const li = make('li', '', v.text), x = make('button', 'x', '×'); x.setAttribute('aria-label', '拿掉：' + v.text); x.onclick = () => { note(id, null); rend(); }; li.append(x); return li; })); $('vieilles').hidden = !pe.length; const SE = assises(), se7 = SE.filter(([, v]) => v.s > Date.now() - 6048e5).reduce((t, [, v]) => t + Math.round((v.e - v.s) / 6e4), 0); $('mbilan').textContent = SE.length ? `最近七天坐了 ${se7} 分钟，一共 ${SE.length} 颗珍珠` : '每坐一次，贝壳里多一颗珍珠';
  toile(); garde(); horloge(); temps(); const bi = bibliotheque(); coeurs(); recettes(); resolutions(); quiz(); couple(); if (document.activeElement !== $('essai')) $('essai').value = d.essai || '';
  if (maison) { maison.livres(bi); maison.mois(mur().month); maison.humeur(d.mood); maison.cochon(so); maison.travail(!!docs.run); maison.sommeil(d.sleep || 0); maison.figues(nf); maison.perles(SE.length); maison.liens(liste('l-').length); maison.journal(!!d.line); murs(); }
}
function quand() { const h = mur().hour; if (maison && affiche !== cle() + !!maison) { affiche = cle() + !!maison; const [, m, n] = cle().split('-').map(Number); maison.jour(LG === 'zh' ? m + '月' : intl(cle(), { month: 'long' }), n, lunaire(cle())); } $('date').textContent = `${h < 5 ? '夜深了' : h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'}，${dateDe(cle())} 星期${semaineDe(cle())}，纽约 ${hm(Date.now())}`; $('ajour').value ||= jour; if (auto) cieux(); if (cle() !== jour) { jour = cle(); $('njour').value = $('tjour').value = $('njour').max = $('tjour').max = jour; rend(); } }
let affiche = ''; setInterval(quand, 30000); quand(); phrase(); rend(); cieux(); relie(); setInterval(couple, 60000);

// ---- the house loads last, so that the widgets work even without 3D
const VERS = { humeur: 't-humeur', cochon: 't-cochon', sommeil: 't-sommeil', corps: 't-corps', journal: 't-journal', coquille: 't-coq', liens: 't-liens', livres: 't-livres', telephone: 't-tel', horloge: 't-temps', canele: 't-phrase', the: 't-nous', saison: 't-recettes', resol: 't-resol', quiz: 't-quiz', calendrier: 't-jour', fenetre: 't-ciel', valise: 't-valise' };
const MOTS = { humeur: '戳到云了。今天是什么云？', cochon: '哼哼。今天喂它几块钱？', fee: '你好呀', sommeil: '枕头还没醒', corps: '动一下，树上就结果', journal: '要她工作，就点下面选一件事', coquille: '坐一会儿吧', liens: '最近见了谁？聊了什么？', telephone: '叮铃铃。今天想打给谁？', livres: '读完一本，写了笔记，就放进来', horloge: '嘀嗒。现在开始做什么？', the: '喝杯茶，说说我们', saison: '今天想做什么菜？', resol: '今年说好的事', quiz: '来一局？', calendrier: '翻翻日历', fenetre: '窗外要什么天气？', valise: '行李箱：语言、搬家', nuit: '' };
// touching something in the house opens its notebook: the real widget moves into the dialog, and goes home afterwards
const feuille = $('feuille'), DEDANS = { 't-temps': 'bureau', 't-ciel': 'ciel' }; let places = []; // the clock also takes in the start and stop buttons, the window the weather
const porte = (e, ou) => { const c = document.createComment(e.id); e.before(c); places.push([c, e]); ou(e); };
function ouvre(id) { range(); const e = $(id); porte(e, e => feuille.append(e)); if (DEDANS[id]) porte($(DEDANS[id]), x => e.querySelector('h2').after(x)); feuille.setAttribute('aria-label', e.querySelector('h2 small').textContent.trim()); if (!feuille.open) feuille.showModal(); feuille.scrollTop = 0; rend(); if (id === 't-chinois') leChinois(); if (id === 't-coq') medite(); if (id === 't-liens') grandit($('ltxt')); }
function range() { if (!places.length) return; if (places.some(p => p[1].id === 't-chinois')) classe?.ferme(); if (places.some(p => p[1].id === 't-coq')) maison?.dort(false); if (places.some(p => p[1].id === 't-quiz')) arrete(); for (const [c, e] of places.reverse()) c.replaceWith(e); places = []; rend(); }
feuille.addEventListener('close', () => { if (!feuille.open) range(); }); $('ferme').onclick = () => feuille.close();
feuille.addEventListener('click', e => { if (e.target !== feuille) return; const r = feuille.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) feuille.close(); });

// ---- take every record to another device: copy as text, paste it there
$('emporte').onclick = async () => { const t = JSON.stringify({ maison: 1, docs }); $('valise').value = t; $('valise').hidden = false; try { await navigator.clipboard.writeText(t); $('msgv').textContent = `复制好了，一共 ${Object.keys(docs).length} 条。到另一台设备上粘贴。`; } catch { $('valise').select(); $('msgv').textContent = '全选框里的文字，手动复制。'; } };
$('apporte').onclick = () => { const v = $('valise'); if (v.hidden || !v.value.trim()) { v.hidden = false; v.value = ''; v.focus(); $('msgv').textContent = '把另一台设备复制的内容粘贴到这里，再点一次“搬进来”。'; return; } let d; try { d = JSON.parse(v.value); if (!d.maison || typeof d.docs !== 'object') throw 0; } catch { $('msgv').textContent = '这段内容认不出来，回去重新复制一次。'; return; } let n = 0; for (const [k, x] of Object.entries(d.docs)) if (/^([a-z]|zd)-|^chinois$/.test(k) && !PARTAGE.test(k) && x && typeof x === 'object' && !((docs[k]?.at || 0) >= (x.at || 0) && docs[k])) { note(k, x); n++; } v.value = ''; v.hidden = true; rend(); $('msgv').textContent = `搬进来 ${n} 条，原有的都还在。`; };
let construit = null;
function batit() {
  const ici = maison && !maison.soi && !LUI() ? maison.ou() : null; maison?.fin(); affiche = ''; maison = construit?.($('maison'), { style: look, qui, soi: LUI() ? 'lui' : 'elle', pick(n) { if (n === 'nuit') { nuit = !nuit; auto = false; cieux(); dit(nuit ? '灯亮了，银河在窗外' : '天亮了'); return; } if (n === 'ami') { bavarde(LUI() ? 0 : undefined); return; } if (n === 'fee' && document.body.classList.contains('poche')) { $('suivre').click(); dit(suit ? GENRE('跟着她走，再点她一下就看全屋') : '看全屋'); if (LUI()) bavarde(1); return; } if (n === 'fee' && LUI()) { bavarde(1); return; } if (n === 'calendrier' && !window.claude) { ouvre('t-temps'); dit(`${dateDe(jour)} 星期${semaineDe(jour)}，农历${lunaire(jour)}`); return; } dit(n === 'canele' ? LEC === 'zh' ? '饺子出笼了，学一课吧' : '可露丽说：今天学一句' : GENRE(MOTS[n])); if (VERS[n]) ouvre(n === 'canele' && LEC === 'zh' ? 't-chinois' : VERS[n]); } }) ?? null;
  if (maison) maison.soi = LUI(); $('choix').querySelector('span').textContent = GENRE('让她去书桌'); $('suivre').textContent = GENRE('跟着她看'); for (const b of $('lmoi').children) b.setAttribute('aria-pressed', (b.dataset.k === 'lui') === LUI()); maison?.renomme('ami', LUI() ? '她' : '他'); maison?.place(ici); maison?.suivre(suit); poche(); maison?.langue(LEC); maison?.renomme('canele', LEC === 'zh' ? '中文课' : '法语课'); rend(); cieux(); quand();
}
const DIX = ['初', '十', '廿', '三'], CH = '日一二三四五六七八九'; // the lunar date, as on a tear-off calendar
function lunaire(k) { try { const p = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(k + 'T12:00:00Z')), g = t => p.find(x => x.type === t)?.value || '', n = parseInt(g('day')); return g('month') + (n ? n === 10 ? '初十' : n === 20 ? '二十' : n === 30 ? '三十' : DIX[Math.floor(n / 10)] + CH[n % 10] : g('day')); } catch { return ''; } }
// ---- on a phone there is only the room
const petit = matchMedia('(max-width:760px),(max-height:520px) and (pointer:coarse)');
function poche() { const p = petit.matches; document.body.classList.toggle('poche', p); maison?.poche(p); maison?.noms(etiquettes && p); $('etiq').setAttribute('aria-pressed', etiquettes); }
let etiquettes = store.get('noms', true); petit.addEventListener('change', poche);
$('etiq').onclick = () => { etiquettes = !etiquettes; store.set('noms', etiquettes); poche(); };
$('loupe').onclick = () => maison?.zoom(); $('maison').addEventListener('zoom', e => { $('loupe').textContent = e.detail ? '看全屋' : '放大'; });
$('pastille').onclick = () => { ouvre('t-temps'); };
traduit(); if (petit.matches) $('dit').textContent = '两指放大，单指挪动，点东西就能记';
let suit = false; $('suivre').onclick = () => { suit = !suit; $('suivre').setAttribute('aria-pressed', suit); maison?.suivre(suit); };
import('./house.js').then(async m => { construit = m.createHouse; batit(); await Promise.race([Promise.all([maison?.pret, document.fonts?.ready]), new Promise(ok => setTimeout(ok, 6000))]); setTimeout(() => window.leveRideau?.(), Math.max(0, 1900 - performance.now())); }).catch(e => { console.error(e); window.leveRideau?.(); $('dit').textContent = '房子没能打开，旁边的小组件照样能用'; $('dit').style.opacity = 1; clearTimeout(taire); });
if (store.get('med', null)) medite();
