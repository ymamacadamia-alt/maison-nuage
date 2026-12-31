import { MOIS } from './saisons.js';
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
const semaineDe = k => '日一二三四五六'[new Date(k + 'T12:00:00Z').getUTCDay()], dateDe = k => `${+k.slice(5, 7)}月${+k.slice(8)}日`;
function soleil(t = Date.now()) { // height of the sun over New York, in degrees, and how far through the day it is
  const r = Math.PI / 180, n = t / 864e5 + 2440587.5 - 2451545, g = (357.529 + .98560028 * n) * r, l = (280.459 + .98564736 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * r, e = 23.439 * r, dec = Math.asin(Math.sin(e) * Math.sin(l)), ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)); let H = ((18.697374558 + 24.06570982441908 * n) * 15 - 74.01) * r - ra; H = Math.atan2(Math.sin(H), Math.cos(H));
  const lat = 40.71 * r, demi = Math.acos(Math.max(-1, Math.min(1, -Math.tan(lat) * Math.tan(dec)))); return [Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H)) / r, Math.max(-1, Math.min(1, H / demi))];
}

let jour = cle();
let docs = store.get('docs', {});           // id -> data; ids: d-<date>, p-<n> ideas, l-<n> people
let maison = null, col = null;
const day = () => docs['d-' + jour] ?? {};
const liste = p => Object.entries(docs).filter(([k, v]) => k.startsWith(p) && v).sort((a, b) => (b[1].at || 0) - (a[1].at || 0));

const neuf = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

// ---- saving: this browser at once, then the private database
const attente = new Map(Object.entries(store.get('attente', {}))); let envoi = false, minuteur = 0;
function note(id, data) { if (data) docs[id] = data; else delete docs[id]; store.set('docs', docs); attente.set(id, data ?? null); garde(); clearTimeout(minuteur); minuteur = setTimeout(envoie, 500); }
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
for (const [k, l, f, t] of HUM) { const b = make('button'); b.dataset.k = k; b.innerHTML = `<svg viewBox="4 6 92 50" fill="none" stroke="var(--brun)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${N}" fill="#fffdf8"/>${f}</svg>${l}`; b.onclick = () => { const v = day().mood === k ? '' : k; change({ mood: v }); rend(); maison?.va('humeur'); if (v) dit(t); }; $('humeurs').append(b); }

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
function commence(k) { if (docs.run) return; if (!ACT.some(a => a[0] === k)) store.set('mien', k); note('run', { k, s: Date.now(), at: Date.now() }); rend(); dit(`她去书桌了，开始${k}`); }
$('fini').onclick = () => { const r = docs.run; if (!r) return; const e = Date.now(); note('run', null); if (e - r.s >= 1000) note(neuf('t-'), { k: r.k, s: r.s, e, at: e }); rend(); hop('t-temps'); dit(e - r.s < 60000 ? '记下了，不到一分钟也算' : `${r.k} ${duree((e - r.s) / 60000)}，她跳起来庆祝了`); };
function horloge() { const r = docs.run, m0 = mur(); maison?.heure(m0.hour, m0.minute, !!r); $('pastille').hidden = !r; $('choix').hidden = !!r; $('encours').hidden = !r; if (!r) return; const s = Math.max(0, Math.floor((Date.now() - r.s) / 1000)); $('quoi').textContent = r.k; $('pastille').textContent = `${r.k} ${Math.floor(s / 3600)}:${String(Math.floor(s / 60 % 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; if (document.activeElement !== $('depuis')) $('depuis').value = hm(r.s); $('chrono').textContent = [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':'); if (s % 30 === 0) temps(); }
setInterval(horloge, 1000);
let nuits = []; // sleep read from the calendar: [start, end]
function seances(d) { const a = instant(d), b = instant(plus(d, 1)); const L = liste('t-').map(([id, v]) => ({ id, ...v })); if (docs.run) L.push({ id: 'run', ...docs.run, e: Date.now() }); return L.filter(v => v.e > a && v.s < b).map(v => ({ ...v, a: Math.max(v.s, a), b: Math.min(v.e, b) })).sort((x, y) => x.a - y.a); }
function bilan(d) { const m = new Map(); for (const v of seances(d)) { const k = teinte(v.k) === AUTRE ? '其他' : v.k; m.set(k, (m.get(k) || 0) + (v.b - v.a) / 60000); } const x = Object.values(docs['d-' + d]?.mins || {}).reduce((a, b) => a + b, 0); if (x) m.set('运动', x); return m; }
const ORDRE = [...ACT.map(a => a[0]), '其他', '运动'], coul = k => k === '运动' ? CORPS : k === '其他' ? AUTRE : teinte(k);
function bulle(e, t) { e.tabIndex = 0; const f = () => { const b = $('bulle'), r = e.getBoundingClientRect(), p = $('t-temps').getBoundingClientRect(); b.textContent = t; b.hidden = false; b.style.left = Math.max(70, Math.min(p.width - 70, r.left - p.left + r.width / 2)) + 'px'; b.style.top = r.top - p.top - 6 + 'px'; }; e.onpointerenter = e.onfocus = f; e.onpointerleave = e.onblur = () => $('bulle').hidden = true; e.setAttribute('aria-label', t); return e; }
function temps() {
  const auj = jour, a = instant(auj), b = bilan(auj), tot = [...b.values()].reduce((x, y) => x + y, 0); $('total').textContent = tot >= .5 ? duree(tot) : '还没开始';
  const J = instant(plus(auj, 1)) - a, bloc = (s, e, c, t) => { const x = make('span'); x.style.cssText = `left:${(s - a) / J * 100}%;width:${Math.max(.5, (e - s) / J * 100)}%;background:${c}`; return bulle(x, t); };
  $('ruban').replaceChildren(...nuits.filter(n => n[1] > a && n[0] < a + J).map(([s, e]) => bloc(Math.max(s, a), Math.min(e, a + J), NUIT, `睡眠 ${hm(s)}–${hm(e)}`)), ...seances(auj).map(v => bloc(v.a, v.b, teinte(v.k), `${v.k} ${hm(v.a)}–${v.id === 'run' ? '现在' : hm(v.b)}`)));
  const mx = Math.max(...b.values(), 1); $('barres').replaceChildren(...ORDRE.filter(k => b.has(k)).map(k => { const l = make('li'), r = make('i'); r.style.cssText = `width:${b.get(k) / mx * 100}%;background:${coul(k)}`; const c = make('span'); c.append(r); l.append(make('b', '', k), c, make('em', '', duree(b.get(k)))); return l; }));
  const S = Array.from({ length: 7 }, (_, i) => { const d = plus(auj, i - 6); return [d, bilan(d)]; }), somme = m => [...m.values()].reduce((x, y) => x + y, 0), haut = Math.max(60, ...S.map(([, m]) => somme(m)));
  $('semaine').replaceChildren(...S.map(([d, m], i) => { const c = make('div', i === 6 ? 'auj' : ''), p = make('div', 'pile'), t = somme(m); for (const k of ORDRE.filter(k => m.has(k)).reverse()) { const s = make('span'); s.style.cssText = `height:${m.get(k) / haut * 100}%;background:${coul(k)}`; p.append(bulle(s, `${dateDe(d)} ${k} ${duree(m.get(k))}`)); } c.append(make('small', '', t >= 1 ? (t < 60 ? Math.round(t) + '分' : (t / 60).toFixed(1) + 'h') : ''), p, make('b', '', i === 6 ? '今天' : semaineDe(d))); return c; }));
  const vus = new Set(S.flatMap(([, m]) => [...m.keys()])); $('legende').replaceChildren(...ORDRE.filter(k => vus.has(k)).map(k => { const s = make('span'), i = make('i'); i.style.background = coul(k); s.append(i, k); return s; }));
  if (!$('listeT').contains(document.activeElement)) $('listeT').replaceChildren(...liste('t-').sort((x, y) => y[1].s - x[1].s).slice(0, 40).map(([id, v]) => {
    const li = make('li'), c = make('i'), x = make('button', 'x', '×'), h = (q, l) => { const n = make('input'); n.type = 'time'; n.id = q + '-' + id; n.value = hm(v[q]); n.setAttribute('aria-label', `${v.k} ${l}`); n.onchange = () => regle(id, li); n.onblur = () => setTimeout(rend); return n; }; c.style.background = teinte(v.k);
    x.setAttribute('aria-label', '删掉这一段 ' + v.k); x.onclick = () => { note(id, null); x.blur(); rend(); }; li.append(c, make('b', '', v.k), make('span', '', dateDe(cle(v.s))), h('s', '开始'), make('span', '', '–'), h('e', '结束'), x); return li; }));
}
const plage = (k, a, b) => { const s = instant(k, a); let e = instant(k, b); if (e <= s) e = instant(plus(k, 1), b); return [s, e]; };
function regle(id, li) { const v = docs[id], [a, b] = [...li.querySelectorAll('input')].map(n => n.value); if (!v || !a || !b) return; const [s, e] = plage(cle(v.s), a, b); note(id, { ...v, s, e }); }
// the start of the running session can be moved; a time later than now means yesterday
$('depuis').onchange = () => { const r = docs.run, h = $('depuis').value; if (!r || !h) return; let s = instant(jour, h); if (s > Date.now()) s = instant(plus(jour, -1), h); note('run', { ...r, s }); horloge(); temps(); dit(`好，从 ${h} 算起`); };
$('depuis').onblur = () => horloge();
for (const [k] of ACT) $('aquoi').append(new Option(k, k)); $('aquoi').append(new Option('别的事', ''));
$('aquoi').onchange = () => $('aautre').hidden = $('aquoi').value !== '';
$('fajout').onsubmit = e => { e.preventDefault(); const k = $('aquoi').value || $('aautre').value.trim(), d = $('ajour').value || jour, a = $('ade').value, b = $('aa').value; if (!k || !a || !b) { dit('还差一点：做了什么、几点到几点'); return; } const [s, f] = plage(d, a, b); if (f > Date.now() + 6e4) { dit('结束时间还没到呢'); return; } note(neuf('t-'), { k, s, e: f, at: Date.now() }); $('ade').value = $('aa').value = $('aautre').value = ''; rend(); dit(`补上了：${k} ${a}–${b}`); };

// ---- French sentence of the day (B1–B2)
const PH = [["J'ai beau me coucher tôt, je me réveille toujours fatiguée.", '我就算早睡，醒来还是累。'], ["Il suffit d'un rayon de soleil pour que tout change.", '只要一缕阳光，一切就不一样了。'], ["Je n'ai pas envie de choisir entre l'art et la vie.", '我不想在艺术和生活之间二选一。'], ["Plus j'y pense, moins j'en suis sûre.", '我越想越不确定。'], ["Ce qui me manque le plus, c'est le silence du matin.", '我最想念的，是清晨的安静。'], ["On s'habitue à tout, même à la beauté.", '人什么都会习惯，连美也会。'], ["Si j'avais su, je serais restée plus longtemps.", '早知道，我就多待一会儿了。'], ["Elle fait semblant de dormir pour qu'on la laisse tranquille.", '她假装睡着，好让大家别打扰她。'], ["Autant commencer maintenant, même si ce n'est pas parfait.", '不如现在就开始，哪怕不完美。'], ["Je me suis rendu compte que mes mains se souviennent mieux que moi.", '我发现，我的手比我更记得住事。'], ["Rien ne presse : le figuier prend son temps.", '不用急，无花果树有它自己的节奏。'], ["J'aimerais que tu me racontes ta journée sans rien oublier.", '我希望你把今天一点不漏地讲给我听。'], ["Il faut que je sorte, sinon je vais tourner en rond.", '我得出门，不然会一直原地打转。'], ["Bien qu'il pleuve, la rue a l'air de danser.", '虽然下着雨，街道却像在跳舞。']];
let ph = Math.floor(Date.parse(jour) / 864e5) % PH.length;
function phrase() { $('fr').textContent = PH[ph][0]; $('zh').textContent = PH[ph][1]; $('zh').hidden = true; $('trad').setAttribute('aria-expanded', 'false'); }
$('trad').onclick = () => { const h = $('zh').hidden = !$('zh').hidden; $('trad').setAttribute('aria-expanded', String(!h)); };
$('autre').onclick = () => { ph = (ph + 1) % PH.length; phrase(); hop('t-phrase'); };
if (!('speechSynthesis' in window)) $('lire').hidden = true;
$('lire').onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(PH[ph][0]); u.lang = 'fr-FR'; u.rate = .9; const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('fr')); if (v) u.voice = v; u.onerror = e => { if (e.error !== 'canceled' && e.error !== 'interrupted') dit('这台设备上没有法语语音'); }; speechSynthesis.speak(u); } catch { dit('这台设备上没有法语语音'); } };

// ---- ideas for the shell
$('fperle').onsubmit = e => { e.preventDefault(); const t = $('perle').value.trim(); if (!t) return; note(neuf('p-'), { text: t, at: Date.now() }); $('perle').value = ''; rend(); hop('t-coq'); maison?.va('coquille'); dit('贝壳收下了，多了一颗珍珠'); };

// ---- people on the web
$('flien').onsubmit = e => { e.preventDefault(); const t = $('lien').value.trim(); if (!t) return; note(neuf('l-'), { name: t, at: Date.now() }); $('lien').value = ''; rend(); maison?.va('liens'); };
const NS = 'http://www.w3.org/2000/svg', el = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
let ouvertLien = null, brins = [], souris = null, tire = 0;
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
  const s = $('toile'), g = liste('l-').slice(0, 8); s.replaceChildren(chemin, fin, betes);
  brins = g.map(([id, v], n) => { const vu = v.vu === jour, i = [0, 3, 7, 1, 4, 8, 2, 6][n], hautp = Math.sin(i / RY * Math.PI * 2 - 1.2) < 0, k = el('g', { tabindex: 0, role: 'button', 'aria-label': v.name + (vu ? '，今天联系过' : '，点一下表示今天联系过') });
    k.append(el('circle', { r: 22, fill: 'transparent' }), el('circle', { r: vu ? 13 : 9, fill: vu ? 'var(--jaune)' : 'var(--corail)', stroke: 'var(--brun)', 'stroke-width': 2 })); const t = el('text', { y: hautp ? -17 : 28, 'text-anchor': 'middle' }); t.textContent = v.name; k.append(t);
    const f = () => { ouvertLien = id; tire = 1; note(id, { ...v, vu: vu ? '' : jour }); rend(); if (!vu) { maison?.va('liens'); dit('网上亮了一颗星'); } }; k.onclick = f; k.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; s.append(k); return { g: k, i, k: .84 - (n % 2) * .12 }; });
  if (ouvertLien && docs[ouvertLien]) { const x = el('g', { tabindex: 0, role: 'button', 'aria-label': '从网上拿掉 ' + docs[ouvertLien].name }), t = el('text', { x: 298, y: 148, 'text-anchor': 'end' }); t.textContent = '拿掉 ' + docs[ouvertLien].name; t.style.textDecoration = 'underline'; x.append(t); const f = () => { note(ouvertLien, null); ouvertLien = null; rend(); }; x.onclick = f; x.onkeydown = e => { if (e.key === 'Enter') f(); }; s.append(x); }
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
    let p = r.payload; if (typeof p === 'string') p = JSON.parse(p); store.set('agenda', true); derniere = Date.now(); const dodo = /睡眠|睡觉|入睡|sleep|sommeil/i, tous = (p?.events || []).filter(e => e.status !== 'cancelled'); sommeils(tous.filter(e => dodo.test(e.summary || '') && e.start?.dateTime)); montre(tous.filter(e => !dodo.test(e.summary || '')));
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
  const lignes = (ul, L, f) => ul.replaceChildren(...L.map(([id, v]) => { const li = make('li'), x = make('button', 'x', '×'); x.setAttribute('aria-label', '删掉：' + v.quoi); x.onclick = () => { note(id, null); rend(); }; li.append(make('time', '', ilya(v.jour)), make('b', '', f(v)), x); return li; }));
  const n = parJour('c-'), f = parJour('f-'); lignes($('lnous'), n, v => v.quoi); lignes($('ltel'), f, v => `${v.nom}：${v.quoi}`); $('nousdit').textContent = n.length ? `一起的 ${n.length} 件小事` : '和他'; $('teldit').textContent = f.length ? `为家人做了 ${f.length} 件事` : '打给家里';
  const autre = store.get('autrenom', '') || f.map(x => x[1].nom).find(x => !CAD.includes(x)), noms = [...CAD, ...(autre && !CAD.includes(autre) ? [autre] : []), '+']; if (!noms.includes(appel)) appel = '妈妈'; $('tnom').hidden = appel !== '+'; $('tquoi').placeholder = appel === '+' ? '为 TA 做了什么？' : `为${appel}做了什么？`;
  const id = noms.join() + appel; if (id === cadre) return; cadre = id; const c = $('cadran'), tour = noms.indexOf(appel) * -360 / noms.length; c.style.transform = `rotate(${tour}deg)`;
  if (c.children.length !== noms.length) c.replaceChildren(...noms.map(() => { const b = make('button'); b.type = 'button'; b.append(make('span')); return b; }));
  noms.forEach((l, i) => { const b = c.children[i], a = i / noms.length * Math.PI * 2 - Math.PI / 2; b.style.left = 78 + Math.cos(a) * 53 + 'px'; b.style.top = 78 + Math.sin(a) * 53 + 'px'; b.firstChild.textContent = l; b.firstChild.style.transform = `rotate(${-tour}deg)`; b.setAttribute('aria-label', l === '+' ? '别的家人' : l); b.setAttribute('aria-pressed', l === appel); b.onclick = () => { appel = l; store.set('appel', l); rend(); $(l === '+' ? 'tnom' : 'tquoi').focus(); }; });
}
$('flivre').onsubmit = e => { e.preventDefault(); const titre = $('ltitre').value.trim(), n = $('lnotes').value.trim(); if (!titre) { dit('先写书名'); $('ltitre').focus(); return; } if (!n) { dit('写几句笔记，它才能进书柜'); $('lnotes').focus(); return; } const t = Date.now(); note(neuf('b-'), { titre, auteur: $('lauteur').value.trim(), note: n, lu: t, at: t }); for (const k of ['ltitre', 'lauteur', 'lnotes']) $(k).value = ''; rend(); hop('t-livres'); maison?.va('livres'); dit(`《${titre}》进书柜了`); };
$('lgarde').onclick = () => { const v = docs[ouvertL], n = $('lnote').value.trim(); if (!v) return; if (!n) { dit('笔记不能是空的'); return; } note(ouvertL, { ...v, note: n, at: Date.now() }); rend(); dit('笔记存好了'); };
$('lote').onclick = () => { if (!ote) { ote = 1; rend(); return; } note(ouvertL, null); ouvertL = null; ote = 0; rend(); };

// ---- The boyfriend: half sweet talk, half bebop
const DOUX = ['Mademoiselle Sichuan Peppercorn, tu fais trembler mes lèvres et mes accords.', 'Tu es ma tierce : sans toi, impossible de savoir si je suis gai ou triste.', "Je pourrais jouer toute la nuit, pourvu que tu restes dans la pièce.", "J'ai cherché la note bleue pendant des années. Elle était en pyjama.", "Même le silence entre deux notes, je te le garde.", 'Reste encore un chorus. Rien qu’un.', "Tu piques, tu engourdis, et j'en redemande.", "Quand tu travailles, je joue plus doucement. Tu l'avais remarqué ?", "Si tu étais un standard, je ne te jouerais qu'en ballade.", "Je t'aime à contretemps, mais je t'aime sans jamais m'arrêter.", 'Mademoiselle Sichuan Peppercorn, viens là. Le thé refroidit et moi aussi.', "Tu n'as rien à prouver aujourd'hui. Assieds-toi, je m'occupe de la musique.", "Je connais mille accords, et aucun ne sonne comme ton prénom.", "Il y a la lune, il y a toi, et la lune fait de son mieux.", "Je ne lis pas la musique quand tu passes. Je lis autre chose.", "Tu me manques déjà, et tu n'es que dans la cuisine.", "Avec toi, même le lundi swingue.", "J'ai écrit un pont rien que pour avoir une raison de revenir vers toi."];
const BEBOP = ['Sur le II–V, je remplace le G7 par un D♭7♯11 : substitution tritonique, et la basse descend par demi-tons jusqu’au Cmaj7.', 'Gamme bebop dominante : mixolydien plus la septième majeure de passage. Huit notes, donc les notes de l’accord retombent sur les temps.', "J'encercle la tierce : diatonique au-dessus, chromatique en dessous, et j'atterris pile sur le temps fort.", 'Rhythm changes en si bémol. Le pont ? Quatre dominantes par quintes : D7, G7, C7, F7, deux mesures chacune.', "Les Coltrane changes : trois centres tonals à la tierce majeure. Si, sol, mi bémol. L'octave coupée en trois.", 'Voicing drop 2 sur les quatre cordes aiguës : la deuxième voix descend d’une octave, et l’accord respire enfin.', 'Backdoor : Fm7, B♭7, et je rentre en do majeur par la porte de derrière.', 'Sur G7alt, je pense la bémol mineur mélodique. ♭9, ♯9, ♭5, ♯5 : toutes les tensions sont là.', 'La septième du Dm7 descend d’un demi-ton et devient la tierce du G7. Do, si. Toute l’harmonie tient là-dedans.', "Sixte diminuée, école Barry Harris : j'alterne C6 et B°7, et la gamme entière s'harmonise toute seule.", 'Sur Dm7, j’arpège de la tierce à la neuvième : fa, la, do, mi. La fondamentale, je la laisse au contrebassiste.', 'La♭ diminué sur G7 : la♭, si, ré, fa. C’est un G7♭9 sans fondamentale, et ça se déplace par tierces mineures.', 'Triade de la majeur empilée sur G7 : neuvième, onzième augmentée, treizième. Lydien dominant, sans effort.', 'Side-slipping : E♭m7, A♭7 pendant deux temps, puis je glisse un demi-ton plus bas comme si de rien n’était.', 'Le blues à la Parker : F, puis Em7♭5–A7, Dm7–G7, Cm7–F7, et on tombe sur le B♭7 à la cinquième mesure.', 'Je ghoste les croches faibles, j’accentue les sommets de la ligne, et je traîne juste derrière la cymbale.'];
const LIT = ["Dors. Je garde les étoiles.", "Prends toute la couverture, je m'en fiche.", "Ferme les yeux. Demain, je te joue quelque chose de doux.", "Ici, il n'y a rien à faire. C'est tout l'intérêt."];
const sacs = [[], [], []]; function tire1(k) { const s = sacs[k], T = [DOUX, BEBOP, LIT][k]; if (!s.length) s.push(...T.map((_, i) => i).sort(() => Math.random() - .5)); return T[s.pop()]; }
let dernierMot = Date.now(); function bavarde(k = Math.random() < .5 ? 0 : 1) { dernierMot = Date.now(); maison?.ami(tire1(k)); }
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
  const pe = liste('p-'); $('perles').replaceChildren(...pe.map(([id, v]) => { const li = make('li', '', v.text), x = make('button', 'x', '×'); x.setAttribute('aria-label', '拿掉：' + v.text); x.onclick = () => { note(id, null); rend(); }; li.append(x); return li; }));
  toile(); garde(); horloge(); temps(); const bi = bibliotheque(); coeurs();
  if (maison) { maison.livres(bi); maison.mois(mur().month); maison.humeur(d.mood); maison.cochon(so); maison.travail(!!docs.run); maison.sommeil(d.sleep || 0); maison.figues(nf); maison.perles(pe.length); maison.liens(liste('l-').length); maison.journal(!!d.line); }
}
function quand() { const h = mur().hour; if (maison && affiche !== cle() + !!maison) { affiche = cle() + !!maison; const [, m, n] = cle().split('-').map(Number); maison.jour(m, n, lunaire(cle())); } $('date').textContent = `${h < 5 ? '夜深了' : h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'}，${dateDe(cle())} 星期${semaineDe(cle())}，纽约 ${hm(Date.now())}`; $('ajour').value ||= jour; $('ajour').max = jour; if (auto) cieux(); if (cle() !== jour) { jour = cle(); $('njour').value = $('tjour').value = $('njour').max = $('tjour').max = jour; rend(); } }
let affiche = ''; setInterval(quand, 30000); quand(); phrase(); rend(); cieux();

// ---- the house loads last, so that the widgets work even without 3D
const VERS = { humeur: 't-humeur', cochon: 't-cochon', sommeil: 't-sommeil', corps: 't-corps', journal: 't-journal', coquille: 't-coq', liens: 't-liens', livres: 't-livres', telephone: 't-tel', horloge: 't-temps', radio: 't-phrase', canele: 't-nous', calendrier: 't-jour', fenetre: 't-ciel', valise: 't-valise' };
const MOTS = { humeur: '戳到云了。今天是什么云？', cochon: '哼哼。今天喂它几块钱？', fee: '你好呀', sommeil: '枕头还没醒', corps: '动一下，树上就结果', journal: '要她工作，就点下面选一件事', coquille: '贝壳在听', liens: '今天惦记谁？', telephone: '叮铃铃。今天想打给谁？', livres: '读完一本，写了笔记，就放进来', horloge: '嘀嗒。现在开始做什么？', radio: '巴黎电台，今天的一句', canele: '给他留半个可露丽', calendrier: '翻翻日历', fenetre: '窗外要什么天气？', valise: '行李箱：把记录带到另一台设备', nuit: '' };
// touching something in the house opens its notebook: the real widget moves into the dialog, and goes home afterwards
const feuille = $('feuille'), DEDANS = { 't-temps': 'bureau', 't-ciel': 'ciel' }; let places = []; // the clock also takes in the start and stop buttons, the window the weather
const porte = (e, ou) => { const c = document.createComment(e.id); e.before(c); places.push([c, e]); ou(e); };
function ouvre(id) { range(); const e = $(id); porte(e, e => feuille.append(e)); if (DEDANS[id]) porte($(DEDANS[id]), x => e.querySelector('h2').after(x)); feuille.setAttribute('aria-label', e.querySelector('h2 small').textContent.trim()); if (!feuille.open) feuille.showModal(); feuille.scrollTop = 0; rend(); }
function range() { if (!places.length) return; for (const [c, e] of places.reverse()) c.replaceWith(e); places = []; rend(); }
feuille.addEventListener('close', () => { if (!feuille.open) range(); }); $('ferme').onclick = () => feuille.close();
feuille.addEventListener('click', e => { if (e.target !== feuille) return; const r = feuille.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) feuille.close(); });

// ---- take every record to another device: copy as text, paste it there
$('emporte').onclick = async () => { const t = JSON.stringify({ maison: 1, docs }); $('valise').value = t; $('valise').hidden = false; try { await navigator.clipboard.writeText(t); $('msgv').textContent = `复制好了，一共 ${Object.keys(docs).length} 条。到另一台设备上粘贴。`; } catch { $('valise').select(); $('msgv').textContent = '全选框里的文字，手动复制。'; } };
$('apporte').onclick = () => { const v = $('valise'); if (v.hidden || !v.value.trim()) { v.hidden = false; v.value = ''; v.focus(); $('msgv').textContent = '把另一台设备复制的内容粘贴到这里，再点一次“搬进来”。'; return; } let d; try { d = JSON.parse(v.value); if (!d.maison || typeof d.docs !== 'object') throw 0; } catch { $('msgv').textContent = '这段内容认不出来，回去重新复制一次。'; return; } let n = 0; for (const [k, x] of Object.entries(d.docs)) if (/^[a-z]-/.test(k) && x && typeof x === 'object' && !((docs[k]?.at || 0) >= (x.at || 0) && docs[k])) { note(k, x); n++; } v.value = ''; v.hidden = true; rend(); $('msgv').textContent = `搬进来 ${n} 条，原有的都还在。`; };
let construit = null;
function batit() {
  const ici = maison?.ou(); maison?.fin(); affiche = ''; maison = construit?.($('maison'), { style: look, qui, pick(n) { if (n === 'nuit') { nuit = !nuit; auto = false; cieux(); dit(nuit ? '灯亮了，银河在窗外' : '天亮了'); return; } if (n === 'ami') { bavarde(); return; } if (n === 'fee' && document.body.classList.contains('poche')) { $('suivre').click(); dit(suit ? '跟着她走，再点她一下就看全屋' : '看全屋'); return; } if (n === 'calendrier' && !window.claude) { dit(`${dateDe(jour)} 星期${semaineDe(jour)}，农历${lunaire(jour)}`); return; } if (n === 'saison') { dit(`${mur().month}月的四川：${MOIS[mur().month][3]}`); return; } dit(MOTS[n]); if (VERS[n]) ouvre(VERS[n]); } }) ?? null;
  maison?.place(ici); maison?.suivre(suit); poche(); rend(); cieux(); quand();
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
if (petit.matches) $('dit').textContent = '两指放大，单指挪动，点东西就能记';
let suit = false; $('suivre').onclick = () => { suit = !suit; $('suivre').setAttribute('aria-pressed', suit); maison?.suivre(suit); };
import('./house.js').then(m => { construit = m.createHouse; batit(); }).catch(e => { console.error(e); $('dit').textContent = '房子没能打开，旁边的小组件照样能用'; $('dit').style.opacity = 1; clearTimeout(taire); });
