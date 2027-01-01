// The site's own editor. In Claude, only the owner sees the Edit button, and Save keeps the change.
// Anywhere else (GitHub Pages), add #edit to the address, make changes, then copy them into content.js.
{
const game = true, KEY = 'site-draft';
const clone = o => JSON.parse(JSON.stringify(o)), ORIG = clone(SITE);
// shape of the content, taken from content.js, so nothing imported can break the page
const shape = v => Array.isArray(v) ? [v.length ? (typeof v[0] === 'object' && !Array.isArray(v[0]) ? shape(Object.assign({}, ...[...v].reverse())) : shape(v[0])) : ''] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v === 'number' ? 0 : '';
const T = shape(ORIG);
const fit = (v, t) => Array.isArray(t) ? (Array.isArray(v) ? v.map(x => fit(x, t[0])) : []) : t && typeof t === 'object' ? Object.fromEntries(Object.keys(t).map(k => [k, fit(v?.[k], t[k])])) : typeof t === 'number' ? Math.max(0, +v || 0) : v == null || typeof v === 'object' ? '' : String(v);
const whole = o => { if (!o || typeof o.name !== 'string') throw Error(); const r = fit(o, T); r.about.facts = r.about.facts.map(f => [f[0] || '', f[1] || '']); for (const k in ORIG.look) r.look[k] = r.look[k] || ORIG.look[k]; for (const k in ORIG.words) r.words[k] = r.words[k] || ORIG.words[k]; return r; };

// what the form shows: [key, label, type, hint]; types: line, text, list, pick, num
const creatures = ['muffin', 'owl', 'soap', 'cup', 'bot', 'ghost', 'crab'], P = game;
const GROUPS = [
 { t: 'Intro', at: 'top', f: [['name', 'Name', 'line'], ['role', 'Headline', 'line'], ['pitch', 'Short intro', 'text']] },
 { t: 'About me', at: 'about', f: [['about.text', 'Paragraphs', 'list', 'One paragraph per line']], list: 'about.facts', one: 'fact', pair: ['Label', 'Answer'] },
 { t: 'Quick questions (Real world)', at: 'about', list: 'asks', one: 'question', f: [['q', 'Question', 'line'], ['a', 'Your answer', 'text']] },
 { t: 'Brand ideas (Real world)', at: 'ideas', list: 'ideas', one: 'idea', f: [['brand', 'Brand', 'line'], ['problem', 'The problem', 'text'], ['audience', 'Who it is for', 'text'], ['idea', 'Your idea', 'text'], ['image', 'Mock-up image file', 'line']] },
 { t: 'Work and education', at: 'journey', list: 'journey', one: 'entry', f: [['title', 'Title', 'line'], ['place', 'Where', 'line'], ['when', 'When', 'line'], ['text', 'Highlights', 'list', 'One per line'], P && ['kind', 'Building', 'pick', ['work', 'school']]] },
 { t: 'Results chart (Real world)', at: 'journey', list: 'results', one: 'bar', f: [['label', 'When', 'line'], ['value', 'Percent of target', 'num'], ['note', 'Shown when selected', 'line']] },
 { t: 'Projects', at: 'projects', list: 'projects', one: 'project', f: [['name', 'Name', 'line'], ['summary', 'One-line summary', 'line'], ['type', 'Type and dates', 'line'], ['detail', 'Description', 'text'], ['did', 'What I did', 'list', 'One per line'], P && ['tools', 'Tags', 'list', 'One per line'], ['demo', 'Main link', 'line'], ['code', 'Second link', 'line'], P && ['creature', 'Picture', 'pick', creatures]] },
 { t: 'Game and posts (Real world)', at: 'made', f: [['game.title', 'Game name', 'line'], ['game.text', 'About the game', 'text']], list: 'posts', one: 'post', lf: [['title', 'Caption', 'line'], ['image', 'Image file', 'line'], ['url', 'Link', 'line', 'https://']] },
 { t: 'Skills', at: 'skills', list: 'skills', one: 'skill group', f: [['title', 'Title', 'line'], P && ['note', 'Note', 'line'], ['moves', 'Skills', 'list', 'One per line'], ['where', 'Where I used each skill, same order', 'list'], P && ['kind', 'Picture', 'pick', ['fire', 'water', 'grass']]] },
 { t: 'Badges', at: 'badges', list: 'achievements', one: 'badge', f: [['title', 'Title', 'line'], ['text', 'Details', 'line'], P && ['shape', 'Shape', 'pick', ['star', 'bolt', 'gem', 'flame', 'drop', 'leaf']]] },
 { t: 'Outside work', at: 'life', list: 'life', one: 'hobby', f: [['title', 'Title', 'line'], ['text', 'Description', 'text'], ['url', 'Link', 'line', 'https://'], ['link', 'Link button text', 'line'], P && ['icon', 'Icon', 'pick', ['camera', 'gamepad', 'dumbbell', 'shuttle', 'goggles', 'watch', 'candy', 'mic']]] },
 P && { t: 'Recruiter game (Pokéworld)', at: 'top', list: 'moves', one: 'strength', f: [['name', 'Strength', 'line'], ['says', 'What it tells the recruiter', 'text'], ['power', 'Doubts removed', 'num']] },
 { t: 'Contact and links', at: 'contact', f: [['email', 'Email', 'line'], ['resume', 'Résumé link', 'line', 'https://']], list: 'links', one: 'link', lf: [['label', 'Name', 'line'], ['url', 'Link', 'line', 'https://']] },
 { t: 'Section headings', at: 'about', f: [['words.about', 'About', 'line'], ['words.card', 'Details card (Pokéworld)', 'line'], ['words.work', 'Work', 'line'], ['words.chart', 'Results chart (Real world)', 'line'], ['words.intro', 'Line on the first screen', 'line'], ['words.ideas', 'Brand ideas', 'line'], ['words.made', 'Game and posts', 'line'], ['words.asks', 'Quick questions (Real world)', 'line'], ['words.projects', 'Projects', 'line'], ['words.skills', 'Skills', 'line'], ['words.awards', 'Badges', 'line'], ['words.life', 'Outside work', 'line'], ['words.contact', 'Contact', 'line'], ['words.note', 'Contact message (Real world)', 'text'], ['words.game', 'Opening line of the game (Pokéworld)', 'text']] },
 { t: 'Avatar colours', at: 'top', look: true }
].filter(Boolean);
const LOOK = { skin: 'Skin', skinShade: 'Blush', hair: 'Hair', streak: 'Hair streaks', lips: 'Lips', jacket: 'Jacket', shirt: 'Shirt' };

let db = null, ready = false, saved = clone(ORIG), past = [], open = false, openGroup = 0, dirty = false, last = '';
const get = (o, p) => p.split('.').reduce((a, k) => a[k], o);
const put = (o, p, v) => { const k = p.split('.'), z = k.pop(); k.reduce((a, x) => a[x], o)[z] = v; };
const e = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const host = document.createElement('div'); document.body.append(host);
const R = host.attachShadow({ mode: 'open' }), $ = i => R.getElementById(i);
R.innerHTML = `<style>
:host{all:initial}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
.p,#go{font:16px/1.45 system-ui,sans-serif;color:#191919;color-scheme:light}
button{font:inherit;color:inherit;background:#fff;border:1px solid #a9a9a4;border-radius:8px;min-height:44px;padding:6px 14px;cursor:pointer}button:hover{border-color:#191919}button:disabled{opacity:.45;cursor:default}
.main{background:#191919;color:#fff;border-color:#191919}
:focus-visible{outline:3px solid #2563c9;outline-offset:1px}
#go{position:fixed;right:16px;bottom:16px;z-index:60;background:#191919;color:#fff;border:2px solid #fff;border-radius:99px;padding:8px 24px;font-weight:600}
.p{position:fixed;z-index:70;top:0;right:0;bottom:0;width:400px;background:#fff;border-left:1px solid #a9a9a4;display:flex;flex-direction:column}
.h{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid #ddd}.h b{flex:1;font-size:19px}
.v{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 16px;border-bottom:1px solid #ddd}.v [aria-pressed=true]{background:#ffd93b;border-color:#191919;font-weight:600}
.s{flex:1;overflow:auto;padding:0 16px 24px}
details.g{border-bottom:1px solid #ddd}.g>summary{padding:14px 0;font-weight:600;cursor:pointer}.g>div{padding-bottom:18px;display:grid;gap:14px}
label{display:grid;gap:4px;font-size:14px;color:#4c4c49}
input,textarea,select{font:16px/1.45 system-ui,sans-serif;color:#191919;background:#fff;border:1px solid #a9a9a4;border-radius:8px;padding:9px 11px;width:100%;min-height:44px}textarea{resize:vertical;field-sizing:content;min-height:72px}#ptext{field-sizing:fixed;height:84px;max-height:20vh}
input[type=color]{padding:4px}.c{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.i{border:1px solid #ccc;border-radius:10px}.i>summary{padding:10px 12px;cursor:pointer;overflow-wrap:anywhere}.i>div{padding:4px 12px 12px;display:grid;gap:12px}
.b{display:flex;gap:8px;flex-wrap:wrap}.b button{padding:6px 12px}
.f{border-top:1px solid #ddd;padding:12px 16px;display:grid;gap:10px}#msg{font-size:14px;color:#4c4c49;min-height:1.45em}
@media(max-width:820px){.p{top:auto;left:0;width:auto;height:62vh;border-left:0;border-top:2px solid #191919}}
</style><button id="go" hidden>Edit</button>
<section class="p" id="panel" aria-label="Edit site" hidden><div class="h"><b>Edit site</b><button id="undo">Undo</button><button id="x">Close</button></div>
<div class="v" role="group" aria-label="Which view to show"><button id="vr">Real world</button><button id="vp">Pokéworld</button></div><div class="s" id="form"></div>
<div class="f"><div id="msg" role="status"></div><div class="b"><button class="main" id="save">Save</button><button id="copy">Copy content</button><button id="paste">Paste content</button><button id="revert">Discard changes</button></div>
<div id="pbox" hidden><label>Paste the copied content here<textarea id="ptext" rows="3"></textarea></label><div class="b" style="margin-top:8px"><button id="pgo">Use this content</button></div></div></div></section>`;

const msg = t => { $('msg').textContent = t; };
const keep = () => { try { dirty ? localStorage.setItem(KEY, JSON.stringify(SITE)) : localStorage.removeItem(KEY); } catch {} };
const buttons = () => { $('undo').disabled = !past.length; $('revert').disabled = !dirty; $('save').disabled = !dirty || !ready; };
let timer; const refresh = () => { clearTimeout(timer); timer = setTimeout(() => { render(); keep(); }, 150); };
const changed = () => { dirty = JSON.stringify(SITE) !== JSON.stringify(saved); buttons(); refresh(); msg(dirty ? (db ? 'Not saved yet' : 'Changed. Copy the content to keep it.') : ''); };
const step = tag => { if (tag && tag === last) return; last = tag; past.push(clone(SITE)); if (past.length > 100) past.shift(); };

const field = (path, [k, label, type, x]) => {
  const p = path ? path + '.' + k : k, v = get(SITE, p), id = 'f-' + p.replace(/\./g, '-'), a = `id="${id}" data-p="${p}" data-t="${type}"`;
  if (type === 'pick') return `<label>${label}<select ${a}>${x.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
  if (type === 'text' || type === 'list') return `<label>${label}${type === 'list' ? ' (one per line)' : ''}<textarea ${a} rows="3">${e(type === 'list' ? v.join('\n') : v)}</textarea></label>`;
  return `<label>${label}<input ${a} type="${type === 'num' ? 'number' : 'text'}" ${type === 'num' ? 'min="0"' : ''} ${typeof x === 'string' ? `placeholder="${x}"` : ''} value="${e(v)}"></label>`;
};
const item = (g, x, i, n) => {
  const p = g.list + '.' + i, name = g.pair ? x[0] : x.title || x.name || x.label || x.q || x.brand;
  const inner = (g.pair ? g.pair.map((l, j) => [j, l, 'line']) : g.lf || g.f.filter(Boolean)).map(f => field(p, f)).join('');
  return `<details class="i" data-i="${p}"><summary>${e(name || 'New ' + g.one)}</summary><div>${inner}<div class="b"><button data-do="up" data-l="${g.list}" data-n="${i}" ${i ? '' : 'disabled'}>Move up</button><button data-do="down" data-l="${g.list}" data-n="${i}" ${i < n - 1 ? '' : 'disabled'}>Move down</button><button data-do="del" data-l="${g.list}" data-n="${i}">Remove</button></div></div></details>`;
};
const form = show => {
  const was = show || [...R.querySelectorAll('.i[open]')].map(d => d.dataset.i), top = $('form').scrollTop;
  $('form').innerHTML = GROUPS.map((g, i) => `<details class="g" data-g="${i}" ${i === openGroup ? 'open' : ''}><summary>${g.t}</summary><div>${
    g.look ? `<div class="c">${Object.entries(LOOK).map(([k, l]) => `<label>${l}<input type="color" id="f-look-${k}" data-p="look.${k}" data-t="line" value="${e(SITE.look[k])}"></label>`).join('')}</div>` :
    (g.list && !g.pair && !g.lf ? '' : g.f.map(f => field('', f)).join('')) + (g.list ? get(SITE, g.list).map((x, n, a) => item(g, x, n, a.length)).join('') + `<div><button data-do="add" data-l="${g.list}">Add ${g.one}</button></div>` : '')
  }</div></details>`).join('');
  R.querySelectorAll('.i').forEach(d => d.open = was.includes(d.dataset.i));
  R.querySelectorAll('.g').forEach(d => d.ontoggle = () => { if (!d.open) return; const n = +d.dataset.g; if (n === openGroup) return; openGroup = n; R.querySelectorAll('.g').forEach(o => { if (o !== d) o.open = false; }); document.getElementById(GROUPS[n].at)?.scrollIntoView(); window.worldGo?.(GROUPS[n].at); });
  $('form').scrollTop = top; buttons();
};
$('form').oninput = ev => { const t = ev.target, p = t.dataset.p; if (!p) return; step(p);
  put(SITE, p, t.dataset.t === 'list' ? t.value.split('\n').map(s => s.trim()).filter(Boolean) : t.dataset.t === 'num' ? Math.max(0, +t.value || 0) : t.value);
  const d = t.closest('.i'); if (d && /\.(title|name|label|0)$/.test(p) && t.dataset.t === 'line') d.querySelector('summary').textContent = t.value || 'Untitled'; changed(); };
$('form').onclick = ev => { const b = ev.target.closest('[data-do]'); if (!b) return; const a = get(SITE, b.dataset.l), n = +b.dataset.n, d = b.dataset.do; step('');
  let at = n;
  if (d === 'add') { const t = get(T, b.dataset.l)[0], x = Array.isArray(t) ? ['', ''] : clone(t); for (const k in x) if (Array.isArray(x[k])) x[k] = []; const o = get(ORIG, b.dataset.l)[0]; for (const k of ['kind', 'creature', 'shape', 'icon']) if (x[k] === '' && o) x[k] = o[k]; if ('link' in x) x.link = 'See more'; if ('power' in x) x.power = 25; a.push(x); at = a.length - 1; }
  if (d === 'del') { a.splice(n, 1); at = -1; }
  if (d === 'up' || d === 'down') { at = n + (d === 'up' ? -1 : 1); [a[n], a[at]] = [a[at], a[n]]; }
  form(at < 0 ? [] : [b.dataset.l + '.' + at]); changed(); if (d === 'del') msg('Removed. Undo brings it back.');
  if (d === 'add') R.querySelector(`[data-i="${b.dataset.l}.${at}"] input`)?.focus(); };
const swap = (o, note) => { window.SITE = o; last = ''; form(); changed(); if (note) msg(note); };
$('undo').onclick = () => { if (past.length) swap(past.pop()); };
$('revert').onclick = () => { step(''); swap(clone(saved), 'Back to the last saved version. Undo brings your changes back.'); };
$('save').onclick = async () => { const now = clone(SITE); $('save').disabled = true; msg('Saving');
  try { await db.doc('site/content').set({ json: JSON.stringify(now) }); saved = now; changed(); if (!dirty) msg('Saved'); }
  catch { buttons(); msg("That didn't save. Your changes are still here, so try again."); } };
const text = () => '// All the words on the site. Easiest way to change them: open the site and use its editor (see README.md).\nwindow.SITE = ' + JSON.stringify(SITE, null, 2) + ';\n';
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(text()); msg(db ? 'Copied. Keep it somewhere safe as a backup, or paste it into content.js on GitHub.' : 'Copied. Paste it over everything in content.js on GitHub.'); } catch { $('pbox').hidden = false; $('ptext').value = text(); $('ptext').select(); msg('Select the text below and copy it.'); } };
$('paste').onclick = () => { $('pbox').hidden = !$('pbox').hidden; if (!$('pbox').hidden) $('ptext').focus(); };
$('pgo').onclick = () => { const s = $('ptext').value; try { const o = whole(JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1))); step(''); $('ptext').value = ''; $('pbox').hidden = true; swap(o, 'Content replaced. Check the page, then save it.'); } catch { msg("That isn't content copied from an editor, so nothing changed."); } };
const layout = () => { const w = innerWidth > 820, r = document.documentElement.style; r.setProperty('--edw', open && w ? '400px' : '0px'); r.setProperty('--edh', open && !w ? '62vh' : '0px'); document.body.style.paddingRight = open && w ? '400px' : ''; document.body.style.paddingBottom = open && !w ? '62vh' : ''; };
addEventListener('resize', layout);
const start = () => { window.openSite?.(); open = true; $('panel').hidden = false; $('go').hidden = true; layout(); msg('');
  let d; try { d = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (d && !dirty) try { const o = whole(d); if (JSON.stringify(o) !== JSON.stringify(SITE)) { window.SITE = o; form(); changed(); msg('Picked up your unsaved changes.'); return; } } catch {}
  form(); if (!db) msg('Only you see these changes. Copy the content to keep them.'); else if (!ready) msg('Saving is not available right now. Reload the page to try again.'); };
const view = on => { $('vr').setAttribute('aria-pressed', !on); $('vp').setAttribute('aria-pressed', !!on); };
$('vr').onclick = () => setWorld(false); $('vp').onclick = () => setWorld(true);
window.worldChanged = on => { view(on); if (open) $(on ? 'vp' : 'vr').focus(); }; view(location.hash === '#pokeworld');
$('go').onclick = start;
$('x').onclick = () => { open = false; $('panel').hidden = true; $('go').hidden = false; layout(); $('go').focus(); };
addEventListener('beforeunload', ev => { if (dirty && open) ev.preventDefault(); });

(async () => {
  const use = window.claude?.use;
  if (!use) { $('save').hidden = true; const h = () => { if (location.hash === '#edit' && !open) start(); }; addEventListener('hashchange', h); h(); return; }
  const [d, user] = await Promise.all([use('db'), use('user')]);
  const owner = (await user?.isOwner()) ?? false;
  if (d) try { const s = await d.doc('site/content').get();
    if (s.exists) { saved = whole(JSON.parse(s.data().json)); window.SITE = clone(saved); render(); }
    ready = !s.metadata?.fromCache; db = d; } catch { db = d; }
  if (!owner) return;
  $('go').hidden = false; if (!db) $('save').hidden = true;
})();
}
