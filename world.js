// Pokéworld: the same content as the main page, shown as a small pixel-art game.
// openWorld(box) builds it inside box and returns { render, go(section) }.
window.openWorld = (box, leave) => {
const R = box.attachShadow({ mode: 'open' });
R.innerHTML = `<style>
:host{--ink:#231f33;--red:#d92f35;--deep:#9f1b27;--sun:#ffd23e;--sky:#8fdcf5;--night:#1c2350;--px:'Jersey 15','Trebuchet MS',sans-serif}
*{box-sizing:border-box;min-width:0}
.body{color-scheme:light;background:#fff;color:var(--ink);font:17px/1.55 'Nunito Sans',system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,ol,dl,dd{margin:0;padding:0}ul,ol{list-style:none}
h1,h2,h3,nav,button,.btn,.px{font-family:var(--px)}
h1{font-size:clamp(58px,8vw,96px);line-height:.95;font-weight:700}
h2{font-size:clamp(40px,5vw,58px);line-height:1.05;font-weight:700}
h3{font-size:29px;line-height:1.15;font-weight:700}
h1,h2,h3{font-weight:400!important}canvas{image-rendering:pixelated;display:block}
a{color:inherit}
button,.btn{font-size:23px;color:var(--ink);cursor:pointer}
:focus-visible{outline:4px solid var(--sun);outline-offset:2px;box-shadow:0 0 0 2px var(--ink)}
.wrap{max-width:1180px;margin:auto}
section{padding:clamp(56px,8vw,104px) max(5vw,16px)}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:4px 20px;background:#fff;border:3px solid var(--ink);border-radius:8px;box-shadow:0 4px 0 var(--ink);text-decoration:none}
.btn:hover{background:var(--sun)}.btn:active{transform:translateY(4px);box-shadow:none}
.row{display:flex;flex-wrap:wrap;gap:12px}
/* text box, as in the handheld games */
.box{background:#fff;border:4px solid var(--ink);border-radius:12px;box-shadow:inset 0 0 0 4px #b8c6dc}
/* nav */
header{position:sticky;top:0;z-index:9;background:var(--red);color:#fff;border-bottom:4px solid var(--ink);padding:0 max(5vw,16px)}
header .wrap{display:flex;align-items:center;gap:20px;min-height:60px}
header a{text-decoration:none;white-space:nowrap}
.brand{flex:none;display:flex;gap:10px;align-items:center;font:400 27px var(--px)}
.ball{width:28px;height:28px;border:3px solid var(--ink);border-radius:50%;background:radial-gradient(circle,#fff 0 3px,var(--ink) 3.5px 5.5px,#0000 6px),linear-gradient(#ff6a5e 0 42%,var(--ink) 42% 58%,#fff 58%)}
nav{margin-left:auto;display:flex;overflow-x:auto;scrollbar-width:none}
nav a,.ball{flex:none}nav a{padding:10px 12px;font-size:18px;min-height:44px;font-size:22px}nav a:hover{text-decoration:underline;text-underline-offset:5px}
#leave{flex:none;min-height:42px;background:#fff;border:3px solid var(--ink);border-radius:8px;padding:2px 14px;font-size:21px}#leave:hover{background:var(--sun)}
/* hero */
#top{position:relative;padding:0;background:var(--sky);isolation:isolate;overflow:clip;display:flex;flex-direction:column}
#scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.intro{padding:clamp(28px,4vw,52px) max(5vw,16px) 0}
.intro p{max-width:34em;margin-top:12px;font-weight:600}
.intro .role{font:400 clamp(28px,3vw,36px)/1.1 var(--px);margin-top:8px}
.arena{width:100%;max-width:1080px;margin:0 auto;padding:0 16px;height:clamp(300px,38vw,370px);position:relative}
.who{position:absolute}.who canvas{position:relative;height:auto}
.who::before{content:'';position:absolute;left:-32%;right:-32%;bottom:-16px;height:44px;border-radius:50%;background:#3f9447;box-shadow:inset 0 5px 0 #a9e27c}
#me{left:12%;bottom:24px}#me canvas{width:clamp(110px,15vw,170px)}
#pal{position:absolute;left:92%;bottom:-8px}#pal canvas{width:clamp(56px,8vw,96px)}
#foe{right:11%;bottom:84px}#foe canvas{width:clamp(88px,12vw,132px)}
.bob{animation:bob 1.2s steps(2) infinite}@keyframes bob{50%{transform:translateY(4px)}}
.hit{animation:hit .5s steps(2) 1}@keyframes hit{25%,75%{opacity:.15;transform:translateX(8px)}50%{opacity:1}}
.hp{position:absolute;padding:9px 16px 11px;width:min(270px,44vw);font:400 22px/1.2 var(--px)}
.hp div{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.hp i{display:block;height:12px;margin-top:7px;border:3px solid var(--ink);border-radius:6px;background:#cfd5e2;overflow:hidden}
.hp b{display:block;height:100%;background:#35b558;transition:width .6s steps(12)}
#hpfoe{left:50%;top:22px;transform:translateX(-62%)}
.cmd{width:100%;max-width:1080px;margin:0 auto;padding:0 16px 32px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:10px}
#say{padding:20px 24px;font:400 clamp(24px,2.5vw,30px)/1.3 var(--px);min-height:132px}
#say a{display:inline-block;padding:6px 0}
#moves{padding:14px;display:grid;grid-template-columns:1fr 1fr;gap:4px}
#moves button{background:none;border:0;border-radius:6px;text-align:left;min-height:48px;padding:4px 8px 4px 28px;position:relative;font-size:clamp(23px,2.3vw,27px)}
#moves button:hover,#moves button:focus-visible{background:var(--sun)}
#moves button::before{content:'';position:absolute;left:9px;top:50%;margin-top:-7px;border:7px solid #0000;border-left:10px solid var(--red);border-right:0}
#moves button:disabled{color:#6d6b7c;background:none;cursor:default;text-decoration:line-through}#moves button:disabled::before{opacity:0}
.note{font-size:14px}
/* trainer card */
#about{background:#2c7d46;color:#fff;border-top:4px solid var(--ink)}
.card{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,5vw,64px);align-items:center}
.card p{margin-top:16px;max-width:34em}
.id{color:var(--ink);background:linear-gradient(115deg,#ffe58a 0 48%,#ffd23e 48% 74%,#ffe58a 74%);border:4px solid var(--ink);border-radius:18px;box-shadow:0 10px 0 #174f2b;overflow:hidden}
.id header,.id .top{display:flex;justify-content:space-between;align-items:center;padding:10px 20px;background:var(--red);color:#fff;border-bottom:4px solid var(--ink);font:400 26px var(--px)}
.id .in{display:grid;grid-template-columns:minmax(0,1fr) 34%;gap:16px;padding:20px;align-items:end}
.id dl{display:grid;gap:9px}.id dt{font-size:14px;line-height:1.2}.id dd{font:400 26px/1.15 var(--px)}
.id canvas{width:100%;background:#fff;border:3px solid var(--ink);border-radius:8px;padding:12px 10px 0}
/* skills */
.team{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:36px;gap:20px}
.mon{border:4px solid var(--ink);border-radius:16px;overflow:hidden;background:#fff}
.mon .art{height:200px;display:grid;place-items:end center;position:relative;background:linear-gradient(var(--c1) 62%,var(--c2) 62%)}
.mon canvas{width:150px;margin-bottom:12px}
.mon .t{padding:18px 20px 20px}.mon ul{margin-top:14px;display:grid;gap:7px}
.mon li{background:var(--c3);border-radius:6px;padding:7px 12px;font-weight:700}
/* dex */
#projects{background:var(--red);color:#fff;border-block:4px solid var(--ink)}
.lamps{display:flex;gap:12px;align-items:center;margin-bottom:22px}
.lamps i{width:18px;height:18px;border-radius:50%;border:3px solid var(--ink);background:#ff8d7c}
.lamps i:first-child{width:58px;height:58px;border:5px solid #fff;outline:3px solid var(--ink);background:radial-gradient(circle at 34% 30%,#fff 0 12%,#6fd6ff 14% 45%,#2277c9 75%);margin-right:8px}
.lamps i:nth-child(3){background:var(--sun)}.lamps i:nth-child(4){background:#5fd46f}
.dex{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px;margin-top:32px;color:var(--ink)}
.list{display:grid;gap:10px;align-content:start}
.list button{display:grid;grid-template-columns:56px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;padding:10px 14px;background:#fff;border:4px solid var(--ink);border-radius:10px;min-height:84px}
.list canvas{width:56px}.list b{font-weight:400;font-size:27px;line-height:1.1;display:block}.list span span{font:15px/1.35 'Nunito Sans',sans-serif}
.list button[aria-pressed=true]{background:var(--sun)}
.screen{background:#e9edf4;border:4px solid var(--ink);border-radius:14px 14px 14px 48px;padding:20px;display:flex;flex-direction:column}
.view{flex:1;background:#fff;border:4px solid var(--ink);border-radius:8px;overflow:hidden}
.view .art{height:180px;display:grid;place-items:end center;background:linear-gradient(#bfeaf7 65%,#8fd06a 65%)}.view .art canvas{width:150px;margin-bottom:10px}
.view .t{padding:20px 22px 22px}.view p{margin-top:8px}.view ul{margin:12px 0 0 20px;list-style:square}
.view .row{margin-top:14px;gap:8px}.view .row span{background:#dfe8fb;border-radius:6px;padding:3px 10px;font-weight:700;font-size:15px}
.ctl{display:flex;justify-content:flex-end;gap:12px;padding-top:16px}
/* journey */
#journey{background:#f6dc8f}
.route{margin-top:36px;position:relative;display:grid;gap:22px}
.route::before{content:'';position:absolute;left:29px;top:20px;bottom:20px;border-left:10px dotted #b98a3d}
.route>li{display:grid;grid-template-columns:68px minmax(0,1fr);gap:20px;position:relative}
.route svg{width:68px}
.sign{background:#fff;border:4px solid var(--ink);border-radius:12px;padding:18px 24px;display:grid;grid-template-columns:215px minmax(0,1fr);gap:4px 24px}
.sign .px{line-height:1.2;font-size:25px;color:var(--deep)}.sign ul{margin:8px 0 0 18px;list-style:square}
/* badges */
#badges{background:#2b56b5;color:#fff;border-block:4px solid var(--ink)}
.case{margin-top:36px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 24px}
.case li{display:grid;grid-template-columns:104px minmax(0,1fr);gap:18px;align-items:center}
.case svg{width:104px;background:#1d3f8d;border-radius:50%;padding:18px}
/* off duty */
#life{background:var(--sun);border-bottom:4px solid var(--ink)}
.bag{margin-top:36px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:20px}
.bag li{grid-column:span 2;background:#fff;border:4px solid var(--ink);border-radius:16px;padding:22px;display:grid;grid-template-columns:72px minmax(0,1fr);gap:18px;align-items:center}
.bag li:nth-child(-n+2){grid-column:span 3;grid-template-columns:38% minmax(0,1fr);padding:0;gap:0;overflow:hidden;align-items:stretch}
.bag li:nth-child(-n+2) .pic{background:#bfeaf7;border-right:4px solid var(--ink);display:grid;place-items:center;padding:28px 16px}
.bag li:nth-child(2) .pic{background:#ffc4d3}
.bag li:nth-child(-n+2) .tx{padding:26px 24px;align-self:center}.bag li:nth-child(-n+2) h3{font-size:34px}
@media(min-width:861px){.bag li:nth-child(3n+3):nth-last-child(2),.bag li:nth-child(3n+3):nth-last-child(2)+li{grid-column:span 3}.bag li:nth-child(3n+3):last-child{grid-column:span 6}}
.bag canvas{width:100%;max-width:150px}.bag p{margin-top:6px}.bag .btn{margin-top:14px}
/* contact */
#contact{background:var(--night);color:#fff;position:relative;isolation:isolate;padding-bottom:clamp(230px,30vw,340px);overflow:clip}
#camp{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
#contact .box{color:var(--ink);max-width:760px;padding:28px clamp(20px,4vw,36px);margin-top:28px}
#ask{font:400 clamp(26px,2.8vw,33px)/1.25 var(--px);margin-bottom:18px;min-height:2.5em}
#contact .row+.row{margin-top:22px;padding-top:20px;border-top:3px dotted #9aa6c0;align-items:center}
footer{background:#10142f;color:#d5daf2;padding:22px max(5vw,16px);font-size:14px}
@media(max-width:860px){
 .card,.dex,.team{grid-template-columns:minmax(0,1fr)}
 .mon{display:grid;grid-template-columns:38% minmax(0,1fr)}.mon .art{height:100%}.mon canvas{width:min(130px,90%)}
 .case{grid-template-columns:repeat(2,minmax(0,1fr))}.bag li{grid-column:span 3}.bag li:nth-child(-n+2){grid-column:span 6}
 .brand span:last-child{display:none}nav{margin-left:0}
}
@media(max-width:560px){
 .bag li{grid-column:span 6}.cmd,.case{grid-template-columns:minmax(0,1fr)}#say{min-height:118px;padding:16px 20px}
 #me{left:9%}#foe{right:13%}#hpfoe{left:16px;transform:none;top:16px;width:170px}.arena{height:325px}
 .sign{grid-template-columns:minmax(0,1fr);padding:16px 18px}.route>li{gap:12px;grid-template-columns:56px minmax(0,1fr)}.route svg{width:56px}.route::before{left:23px}
 .case svg{width:84px}.case li{grid-template-columns:84px minmax(0,1fr)}.id .in{padding:16px}.id dd{font-size:23px}
 header .wrap{gap:8px}nav a{padding:10px 9px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

:host{display:block}</style>
<div class="body"><header id="bar"><div class="wrap"><a class="brand" href="#top" aria-label="Back to top"><span class="ball"></span><span data-t="name"></span></a>
<nav aria-label="Sections"><a href="#about">About</a><a href="#skills">Skills</a><a href="#journey">Work</a><a href="#projects">Projects</a><a href="#badges">Badges</a><a href="#life">Outside work</a><a href="#contact">Contact</a></nav><button id="leave">Real world</button></div></header>
<main>
<section id="top"><canvas id="scene" aria-hidden="true"></canvas>
<div class="intro"><div class="wrap"><h1 data-t="name"></h1><div class="role" data-t="role"></div><p data-t="pitch"></p></div></div>
<div class="arena">
 <div class="hp box" id="hpfoe"><div><span>Recruiter</span><span id="hpn">100 doubts</span></div><i><b id="hpb" style="width:100%"></b></i></div>
 <div class="who" id="foe"><canvas data-s="recruiter" role="img" aria-label="Pixel art recruiter in a suit"></canvas></div>
 <div class="who" id="me"><canvas data-s="avatar" role="img" aria-label="Pixel art avatar of Yamini"></canvas><div id="pal"><canvas class="bob" data-s="fire" aria-hidden="true"></canvas></div></div>
</div>
<div class="cmd"><div class="box" id="say" aria-live="polite"></div><div class="box" id="moves"></div></div>
</section>

<section id="about"><div class="wrap card"><div><h2 data-w="about"></h2><div id="bio"></div><div class="row" style="margin-top:24px"><a class="btn" style="color:var(--ink)" href="#journey">My work</a><a class="btn" style="color:var(--ink)" href="#life">Outside work</a></div></div>
<div class="id"><div class="top"><span data-w="card"></span><span class="ball"></span></div><div class="in"><dl id="facts"></dl><canvas data-s="avatar" aria-hidden="true"></canvas></div></div></div></section>

<section id="skills"><div class="wrap"><h2 data-w="skills"></h2><div class="team" id="team"></div></div></section>

<section id="journey"><div class="wrap"><h2 data-w="work"></h2><ol class="route" id="route"></ol></div></section>

<section id="projects"><div class="wrap"><div class="lamps" aria-hidden="true"><i></i><i></i><i></i><i></i></div><h2 data-w="projects"></h2>
<div class="dex"><div class="list" id="list"></div><div class="screen"><div class="view" id="view" aria-live="polite"></div><div class="ctl"><button class="btn" id="prev">Previous</button><button class="btn" id="next">Next</button></div></div></div></div></section>

<section id="badges"><div class="wrap"><h2 data-w="awards"></h2><ul class="case" id="case"></ul></div></section>

<section id="life"><div class="wrap"><h2 data-w="life"></h2><ul class="bag" id="bag"></ul></div></section>

<section id="contact"><canvas id="camp" aria-hidden="true"></canvas><div class="wrap"><h2 data-w="contact"></h2>
<div class="box"><p id="ask" aria-live="polite"></p><div class="row"><button class="btn" id="yes">Yes</button><button class="btn" id="no">No</button></div>
<div class="row" id="links"></div></div></div></section>
</main>
<footer><div class="wrap">Fan-made and not affiliated with Nintendo, Game Freak, Creatures or The Pokémon Company. All artwork here is original.</div></footer></div>`;
const $=i=>R.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const url=u=>/^(https?:|mailto:|[\w./-]+$)/i.test(u)?esc(u):'#';
// fills the page from SITE; the editor calls it again after every change
const render=()=>{const S=SITE,first=S.name.split(' ')[0];
R.querySelectorAll('[data-t]').forEach(e=>e.textContent=S[e.dataset.t]);
R.querySelectorAll('[data-w]').forEach(e=>e.textContent=S.words[e.dataset.w]);
const L=S.look;SPRITES.avatar.p={s:L.skin,t:L.skinShade,h:L.hair,m:L.streak,r:L.lips,j:L.jacket,w:L.shirt,p:'#2b2f3d',f:'#ffffff',F:'#cfd3da'};
const paint=r=>r.querySelectorAll('canvas[data-s]').forEach(c=>sprite(c,c.dataset.s));

// battle
let hp=100;$('hpb').style.width='100%';$('hpb').style.background='#35b558';$('hpn').textContent='100 doubts';$('say').textContent=S.words.game;const used=new Set;
const drawMoves=()=>$('moves').innerHTML=S.moves.map((m,i)=>`<button id="mv${i}" ${used.has(i)?'disabled':''}>${esc(m.name)}</button>`).join('');
$('moves').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='again'){hp=100;used.clear();drawMoves();$('say').textContent='The recruiter has a few more questions.';}
 else{const i=+b.id.slice(2),m=S.moves[i];if(used.has(i))return;used.add(i);
  hp=used.size===S.moves.length?0:Math.max(1,hp-m.power);
  $('say').textContent=`${m.name}! ${m.says}`;
  const c=$('foe').querySelector('canvas');c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit');
  if(hp)drawMoves();else{$('say').insertAdjacentHTML('beforeend',' <br><a href="#contact">No doubts left. Get in touch</a>');$('moves').innerHTML='<button id="again">Play again</button>';}
  $('moves').querySelector('button:not(:disabled)')?.focus({preventScroll:true});}
 $('hpb').style.width=hp+'%';$('hpb').style.background=hp>50?'#35b558':hp>20?'#f0b323':'#d92f35';$('hpn').textContent=hp+' doubts';};
drawMoves();

$('bio').innerHTML=S.about.text.map(p=>`<p>${esc(p)}</p>`).join('');
$('facts').innerHTML=[['Name',S.name],...S.about.facts].map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('');
const K={fire:['#ffd9a0','#f3a75a','#ffe6cc'],water:['#c4ecff','#5bb4ea','#dcf2ff'],grass:['#def3b4','#8fd06a','#e6f5d2']};
$('team').innerHTML=S.skills.map(s=>({...s,kind:K[s.kind]?s.kind:'fire'})).map(s=>`<article class="mon" style="--c1:${K[s.kind][0]};--c2:${K[s.kind][1]};--c3:${K[s.kind][2]}"><div class="art"><canvas data-s="${s.kind}" aria-hidden="true"></canvas></div><div class="t"><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p><ul>${s.moves.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></div></article>`).join('');

// projects
let cur=window.dexAt||0;
$('list').innerHTML=S.projects.map((p,i)=>`<button id="p${i}"><canvas data-s="${p.creature}" aria-hidden="true"></canvas><span><b>${esc(p.name)}</b><span>${esc(p.summary)}</span></span></button>`).join('');
const show=i=>{if(!S.projects.length){$('view').innerHTML='';return;}window.dexAt=cur=(i+S.projects.length)%S.projects.length;const p=S.projects[cur];
 const go=[['Try it',p.demo],['See the code',p.code]].filter(a=>a[1]).map(a=>`<a class="btn" href="${url(a[1])}">${a[0]}</a>`).join('');
 $('view').innerHTML=`<div class="art"><canvas class="bob" data-s="${p.creature}" aria-hidden="true"></canvas></div><div class="t"><h3>${esc(p.name)}</h3><div class="note">${esc(p.type)}</div><p>${esc(p.detail)}</p><ul>${p.did.map(d=>`<li>${esc(d)}</li>`).join('')}</ul><div class="row">${p.tools.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${go&&`<div class="row">${go}</div>`}</div>`;
 paint($('view'));[...$('list').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===cur));};
$('list').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.id.slice(1));if(innerWidth<=860)$('view').scrollIntoView({block:'nearest'});}};
$('prev').onclick=()=>show(cur-1);$('next').onclick=()=>show(cur+1);show(cur);

// journey: a shop for work, a school with a flag for study
const house=k=>`<svg viewBox="0 0 34 34" shape-rendering="crispEdges" aria-hidden="true"><path fill="#231f33" d="M4 4h26v4h4v10h-2v16H2V18H0V8h4z"/><path fill="${k==='work'?'#d92f35':'#2d63c8'}" d="M6 6h22v4h4v6H2v-6h4z"/><path fill="#ffffff55" d="M6 6h22v2H6z"/><path fill="#fff" d="M4 18h26v14H4z"/><path fill="#cbd3e2" d="M4 18h26v2H4z"/><path fill="#231f33" d="M13 22h8v10h-8z"/><path fill="#8a5a35" d="M15 24h4v8h-4z"/><path fill="#6fc6ee" d="M6 23h5v5H6zM23 23h5v5h-5z"/></svg>`;
$('route').innerHTML=S.journey.map(j=>`<li>${house(j.kind)}<div class="sign"><div class="px">${esc(j.when)}</div><div><h3>${esc(j.title)}</h3><div>${esc(j.place)}</div>${j.text.length?`<ul>${j.text.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div></div></li>`).join('');

// badges: one shape, a light left facet and a dark right one
const B=BADGES;
$('case').innerHTML=S.achievements.map((a,i)=>{const [d,c]=B[a.shape]||B.star;return `<li><svg viewBox="-3 -3 70 70" aria-hidden="true"><clipPath id="c${i}"><path d="${d}"/></clipPath><g clip-path="url(#c${i})"><path fill="${c}" d="M0 0h64v64H0z"/><path fill="#fff" opacity=".45" d="M0 0H32L20 30L0 40Z"/><path fill="#231f33" opacity=".22" d="M32 0H64V64H32L44 32Z"/></g><path d="${d}" fill="none" stroke="#231f33" stroke-width="4" stroke-linejoin="round"/></svg><div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div></li>`;}).join('');

$('bag').innerHTML=S.life.map(l=>`<li><div class="pic"><canvas data-s="${l.icon}" aria-hidden="true"></canvas></div><div class="tx"><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p>${l.url?`<a class="btn" href="${url(l.url)}">${esc(l.link)}</a>`:''}</div></li>`).join('');

// contact
const ask=`Add ${first} to your team?`;$('ask').textContent=ask;
$('yes').onclick=()=>{$('ask').textContent=`${first} would love that! Write to ${S.email} to set up a first chat.`;};
$('no').onclick=()=>{$('ask').textContent=`No problem. One quick chat before you decide?`;};
$('links').innerHTML=`<a class="btn" href="mailto:${esc(S.email)}">${esc(S.email)}</a><button class="btn" id="copy">Copy email</button>`+[...(S.resume?[{label:'Résumé',url:S.resume}]:[]),...S.links].filter(l=>l.url).map(l=>`<a class="btn" href="${url(l.url)}">${esc(l.label)}</a>`).join('');
$('copy').onclick=async e=>{try{await navigator.clipboard.writeText(S.email);e.target.textContent='Copied';}catch{e.target.textContent='Select it instead';}};
paint(R);
};render();

// scenery, drawn small and scaled up so pixels stay chunky
const land=(cv,night)=>{const z=4,W=cv.width=Math.ceil(cv.clientWidth/z),H=cv.height=Math.ceil(cv.clientHeight/z),x=cv.getContext('2d');
 let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,f=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a|0,b|0,Math.ceil(w),Math.ceil(h));};
 const disc=(c,a,b,rx,ry=rx)=>{for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/ry)**2));f(c,a-w,b+y,2*w,1);}};
 const g=Math.round(night?H-30:H-Math.min(82,H*.42));
 const sky=night?['#1c2350','#232c62','#2d3874','#3c4788']:['#6fcdf0','#8fdcf5','#aee8f8','#d2f4fa'];
 for(let y=0;y<g;y++){const t=y/g*3.999,i=t|0,d=t-i;f(sky[i],0,y,W,1);if(d>.8&&i<3&&y%2)for(let a=y%4;a<W;a+=4)f(sky[i+1],a,y,2,1);}
 if(night){for(let i=0;i<W*.5;i++)f(R()>.8?'#ffe9a0':'#aab4ea',R()*W,R()*g*.85,1,1);if(W>150){disc('#fff3c4',W*.88,24,11);disc('#e6d398',W*.88+3,27,3);}}
 else if(W>150){disc('#fff6c0',W*.86,24,15);disc('#ffe27a',W*.86,24,11);
  [[.55,.2],[.7,.36],[.97,.3]].forEach(([a,b])=>{const cx=W*a,cy=g*b;disc('#d9f1fa',cx,cy+3,20,4);disc('#fff',cx-7,cy,9,5);disc('#fff',cx+4,cy-3,10,7);disc('#fff',cx+13,cy+1,7,4);});}
 const hill=(c,b,amp,w,p)=>{for(let a=0;a<W;a++){const h=b+amp*Math.sin(a/w+p)+amp*.5*Math.sin(a/w*2.3+p);f(c,a,g-h,1,h+1);}};
 hill(night?'#2a3570':'#9bd3de',34,10,34,1);hill(night?'#222b5e':'#74c0a5',22,6,22,3);
 const tree=(a,b,r)=>{const [o,m,l]=night?['#0f1534','#16204a','#1f2c5c']:['#256b41','#38924b','#62b957'];f(night?'#0d1230':'#6d4528',a-2,b-4,4,6);disc(o,a,b-r-2,r+1);disc(m,a-1,b-r-3,r-1);disc(l,a-r*.3,b-r*1.4-2,Math.round(r*.45));};
 for(let a=4;a<W+8;a+=11+R()*5)tree(a,g+2,Math.round(8+R()*5));
 const G=night?['#1b2b50','#223660','#2c4470']:['#6cc45c','#7fd068','#4aa24b'];
 f(G[0],0,g,W,H-g);for(let y=g+3,k=4;y<H;y+=k*2,k++)f(G[1],0,y,W,k);
 const tuft=(a,b)=>{f(G[2],a,b-3,1,4);f(G[2],a+2,b-5,1,6);f(G[2],a+4,b-3,1,4);f(G[2],a+1,b-1,3,2);};
 for(let i=0;i<W*.35;i++){const b=g+6+R()*(H-g-6),a=R()*W;tuft(a,b);if(!night&&R()>.72){const c=R()>.5?'#fff':'#ffd23e';f(c,a+7,b-2,3,1);f(c,a+8,b-3,1,3);}}
 if(night){const a=Math.round(W*.68),b=H-8; // tent and campfire
  disc('#46507c',a+34,b,20,4);for(let y=0;y<24;y++){const w=y*.95;f('#d92f35',a-w,b-24+y,w*2,1);f('#9f1b27',a+w*.35,b-24+y,w*.65,1);f('#ffd98a',a-w*.3,b-24+y,y>7?w*.55:0,1);}
  f('#6d4528',a+27,b-1,14,2);disc('#e8402a',a+34,b-6,5,6);disc('#ff9a3c',a+34,b-5,3,5);disc('#ffe27a',a+34,b-3,2,3);}
};
const draw=()=>{land($('scene'));land($('camp'),true);};
const ro=new ResizeObserver(draw);ro.observe($('scene'));ro.observe($('camp'));
$('leave').onclick=leave;
const to=id=>$(id)?.scrollIntoView();
R.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();to(a.getAttribute('href').slice(1));}});
return{render,go:to};
};
