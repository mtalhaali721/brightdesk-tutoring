{
const CUR='Rs';
/* Your WhatsApp number in international format, digits only (country code, no + or leading 0). */
const WA='923000000000';

/* Levels shown in the hero question. base = the hourly rate used for the package prices. */
const LV={
 O:{n:'O Level',sub:'Cambridge O Level & IGCSE',g:'O',col:'#4d2fcc',base:3000},
 A:{n:'A Level',sub:'Cambridge AS & A Level',g:'A',col:'#c42740',base:4500},
 B:{n:'Bachelors',sub:'University, years 1 to 4',g:'BS',col:'#1d7a55',base:5500},
 M:{n:'Masters',sub:'Postgraduate courses & thesis',g:'MS',col:'#51254b',base:7500}
};
/* Subjects. lv = level key above, c = syllabus code or year, p = price per 60-minute session, t = topics shown on hover. */
const S=[
 {lv:'O',n:'Mathematics',c:'4024',col:'#4d2fcc',ab:'∑',p:3000,d:'Algebra to trigonometry, with Paper 1 and 2 technique.',t:['Algebra and graphs','Geometry and trigonometry','Statistics and probability']},
 {lv:'O',n:'Additional Maths',c:'4037',col:'#1d14d3',ab:'∫',p:3500,d:'The bridge to A Level maths: functions and first calculus.',t:['Functions and quadratics','Differentiation and integration','Vectors and kinematics']},
 {lv:'O',n:'Physics',c:'5054',col:'#c42740',ab:'⚛',p:3000,d:'Forces, electricity and waves, with practical questions.',t:['Forces and motion','Electricity and circuits','Waves, light and sound']},
 {lv:'O',n:'Chemistry',c:'5070',col:'#1d7a55',ab:'⚗',p:3000,d:'Bonding, moles and organic, explained from the ground up.',t:['Atomic structure and bonding','Stoichiometry and moles','Organic chemistry']},
 {lv:'O',n:'Biology',c:'5090',col:'#51254b',ab:'❦',p:3000,d:'Cells to ecosystems, with diagram and data questions.',t:['Cells and enzymes','Human physiology','Ecology and inheritance']},
 {lv:'O',n:'Computer Science',c:'2210',col:'#0c0b0d',ab:'{}',p:3000,d:'Theory plus pseudocode and programming practice.',t:['Data representation','Algorithms and pseudocode','Programming practice']},
 {lv:'A',n:'Mathematics',c:'9709',col:'#4d2fcc',ab:'∑',p:4500,d:'Pure 1 and 3, mechanics and statistics papers.',t:['Pure Mathematics 1 and 3','Mechanics','Probability and Statistics']},
 {lv:'A',n:'Further Maths',c:'9231',col:'#1d14d3',ab:'∞',p:5500,d:'Complex numbers, matrices and differential equations.',t:['Complex numbers and matrices','Differential equations','Further mechanics and statistics']},
 {lv:'A',n:'Physics',c:'9702',col:'#c42740',ab:'⚛',p:4500,d:'From kinematics to quantum, with Paper 3 and 5 practicals.',t:['Kinematics and dynamics','Fields and electromagnetism','Quantum and nuclear physics']},
 {lv:'A',n:'Chemistry',c:'9701',col:'#1d7a55',ab:'⚗',p:4500,d:'Physical, inorganic and organic, plus spectroscopy.',t:['Physical chemistry','Inorganic chemistry','Organic synthesis and spectroscopy']},
 {lv:'A',n:'Biology',c:'9700',col:'#51254b',ab:'❦',p:4500,d:'Biomolecules to genetics, with planning questions.',t:['Cell biology and biomolecules','Genetics and evolution','Practical skills, Papers 3 and 5']},
 {lv:'A',n:'Computer Science',c:'9618',col:'#0c0b0d',ab:'{}',p:4500,d:'Data structures, Python and both theory papers.',t:['Data structures and algorithms','Python programming','Theory papers 1 and 3']},
 {lv:'B',n:'Calculus',c:'Year 1',col:'#4d2fcc',ab:'∫',p:5500,d:'Limits, derivatives, integrals and series, from first principles.',t:['Limits and continuity','Differentiation and integration','Sequences and series']},
 {lv:'B',n:'Linear Algebra',c:'Year 1–2',col:'#1d14d3',ab:'λ',p:5500,d:'Matrices, vector spaces and eigenvalues, intuition first.',t:['Systems and matrices','Vector spaces','Eigenvalues and diagonalisation']},
 {lv:'B',n:'Probability & Statistics',c:'Year 1–2',col:'#6e4f78',ab:'σ',p:5500,d:'Distributions, inference and regression without the panic.',t:['Random variables','Distributions','Hypothesis tests and regression']},
 {lv:'B',n:'Discrete Maths',c:'Year 1',col:'#51254b',ab:'∀',p:5500,d:'Logic, proofs and graphs for computing students.',t:['Logic and proofs','Sets, relations and functions','Graphs and combinatorics']},
 {lv:'B',n:'Programming',c:'Year 1',col:'#0c0b0d',ab:'{}',p:5500,d:'Python or C++ from zero: problem solving, not just syntax.',t:['Control flow and functions','Object-oriented basics','Debugging and testing']},
 {lv:'B',n:'Data Structures & Algorithms',c:'Year 2',col:'#1d7a55',ab:'⟨⟩',p:6000,d:'Trees, graphs and complexity, with interview-style practice.',t:['Lists, trees and graphs','Sorting and searching','Big-O analysis']},
 {lv:'B',n:'University Physics',c:'Year 1',col:'#c42740',ab:'⚛',p:5500,d:'Calculus-based mechanics, fields and thermodynamics.',t:['Mechanics','Electricity and magnetism','Waves and thermodynamics']},
 {lv:'B',n:'Database Systems',c:'Year 2–3',col:'#1d14d3',ab:'SQL',p:5500,d:'Relational design, SQL and normalisation for your course project.',t:['ER modelling','SQL queries','Normalisation and transactions']},
 {lv:'M',n:'Machine Learning',c:'MS core',col:'#4d2fcc',ab:'∇',p:8000,d:'The maths behind the models, then building them in Python.',t:['Regression and classification','Neural networks','Model evaluation']},
 {lv:'M',n:'Advanced Statistics',c:'MS core',col:'#6e4f78',ab:'σ',p:7500,d:'Inference, Bayesian methods and multivariate analysis.',t:['Estimation and inference','Bayesian methods','Multivariate analysis']},
 {lv:'M',n:'Numerical Methods',c:'MS core',col:'#1d14d3',ab:'≈',p:7500,d:'Solvers, error analysis and implementing them properly.',t:['Root finding and interpolation','Numerical linear algebra','ODE solvers']},
 {lv:'M',n:'Algorithms & Complexity',c:'MS core',col:'#1d7a55',ab:'O(n)',p:7500,d:'Design paradigms, reductions and NP-completeness.',t:['Greedy and dynamic programming','Graph algorithms','Reductions and NP-completeness']},
 {lv:'M',n:'Data Science with Python',c:'MS elective',col:'#0c0b0d',ab:'{}',p:7500,d:'From messy data to a clear result, project by project.',t:['pandas and NumPy','Visualisation','End-to-end projects']},
 {lv:'M',n:'Research & Thesis',c:'MS thesis',col:'#c42740',ab:'¶',p:8000,d:'Proposal, methodology, analysis and writing, chapter by chapter.',t:['Research question and proposal','Methodology and analysis','Writing and defence prep']}
];
/* Multi-subject pricing: separate sessions get a discount; a combined session covers several subjects in one sitting. */
const DISC={2:.10,3:.15};               // 2 subjects 10% off, 3 or more 15% off
const TOG_MAX=4;                        // most subjects in one combined session
const togLen=n=>Math.min(60+30*(n-1),150); // combined length in minutes: 2 → 90, 3 → 120, 4 → 150

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>CUR+' '+n.toLocaleString('en-US');
const r50=n=>Math.round(n/50)*50;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const lvLabel=s=>s.lv==='A'?'AS & A Level':LV[s.lv].n;
let store={les:[],lv:null,mode:'sep',sel:{}};
try{const raw=localStorage.getItem('bd3');if(raw)store=Object.assign(store,JSON.parse(raw));else{const old=JSON.parse(localStorage.getItem('bd2')||'{}');if(Array.isArray(old.les))store.les=old.les}}catch(e){}
const save=()=>{try{localStorage.setItem('bd3',JSON.stringify(store))}catch(e){}};
let lv=LV[store.lv]?store.lv:null;
let mode=store.mode==='tog'?'tog':'sep';
const sel={O:[],A:[],B:[],M:[]};
Object.keys(sel).forEach(k=>{const v=store.sel&&store.sel[k];if(Array.isArray(v))sel[k]=v.filter(i=>S[i]&&S[i].lv===k)});
const picked=()=>lv?sel[lv]:[];

/* price for a set of subjects */
function quote(ids,m){
 const ss=ids.map(i=>S[i]),n=ss.length;if(!n)return null;
 const sum=ss.reduce((a,s)=>a+s.p,0);
 if(n===1)return{total:sum,len:60,note:'one 60-minute session',save:'',sum};
 if(m==='tog'&&n<=TOG_MAX){const len=togLen(n);return{total:r50(sum/n*len/60),len,note:`one ${len}-minute session covering all ${n}`,save:`${n} subjects in one sitting`,sum,tog:1}}
 const d=DISC[Math.min(n,3)],total=r50(sum*(1-d));
 return{total,len:60,note:`${n} sessions of 60 minutes, one per subject`,save:`Multi-subject ${Math.round(d*100)}% off · you save ${money(sum-total)}`,sum};
}

/* headline word stagger */
document.querySelectorAll('h1.big .w').forEach((w,i)=>w.style.animationDelay=(.15+i*.09)+'s');


/* fly-through camera, step 1: the headline fades, a question asks about the level, then the camera walks in
   towards a card for each level hanging in the corridor, alternating left and right. Those cards are the choice. */
const flyEl=$('top'),world=$('world'),copy=$('copy'),q=$('choose'),walk=$('walk'),hint=$('gateHint'),bar=document.querySelector('header.bar');
const haze=document.querySelector('.haze'),endw=document.querySelector('.endw'),ceil=document.querySelector('.ceil');
const TRAVEL=3150; // how far the camera walks, in px of corridor: past O, A and Bachelors, stopping just before Masters (the corridor is 5600 deep)
$('signs').innerHTML=Object.entries(LV).map(([k,l],i)=>`<button type="button" class="sign" data-lv="${k}" aria-pressed="false" style="--c:${l.col}" aria-label="${l.n}: ${l.sub}, from ${money(Math.min(...S.filter(s=>s.lv===k).map(s=>s.p)))} per session"><i aria-hidden="true">${l.g}</i><b>${l.n}</b><small>${l.sub}</small><span>from ${money(Math.min(...S.filter(s=>s.lv===k).map(s=>s.p)))} / session</span><em aria-hidden="true">Choose →</em></button>`).join('');
const signs=[...document.querySelectorAll('.sign')];
/* each card hangs where it always did: alternating left and right, 800px further down the corridor each time */
let sx=1;
const layout=()=>{sx=innerWidth<=700?.3:1};
layout();addEventListener('resize',layout);
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,easeO=t=>1-Math.pow(1-t,3);
const heroEnd=()=>flyEl.offsetTop+flyEl.offsetHeight-innerHeight;
const camAt=p=>{const t=cl((p-.45)/.55);return p<.45?p/.45*200:200+(TRAVEL-200)*(t*.6+(1-Math.cos(Math.PI*t))/2*.4)};
function shot(p){
 // a slow start while the question shows, then an almost even walk so each card passes at the same pace
 const cam=camAt(p),w=cam/TRAVEL;
 world.style.transform=`translate3d(${(Math.sin(p*9)*14*(1-w)).toFixed(1)}px,0,${cam.toFixed(1)}px)`;
 // the headline leaves first
 const c=cl(p/.12);
 copy.style.opacity=(1-c).toFixed(3);copy.style.transform=`translate3d(0,${(-c*70).toFixed(1)}px,0)`;copy.style.visibility=c>.98?'hidden':'';copy.style.pointerEvents=c>.5?'none':'';
 walk.style.opacity=(1-cl(p/.06)).toFixed(3);
 // the question shows once in the middle, then lifts and fades away before the cards arrive, so it never sits on them
 const qi=easeO(cl((p-.1)/.12)),qo=easeIO(cl((p-.28)/.12)),qa=qi*(1-qo);
 q.style.opacity=qa.toFixed(3);q.style.visibility=qa<.01?'hidden':'visible';
 q.style.transform=`translate(-50%,calc(-50% + ${((1-qi)*40-qo*90).toFixed(1)}px)) scale(${(1-qo*.08).toFixed(3)})`;
 // the camera walks past the cards as before; each fades in down the corridor, can be clicked while in view, and fades as it goes by
 signs.forEach((s,i)=>{
  const z=1000+i*800,d=z-cam,o=Math.min(cl((p-.42)/.08),sx<1?cl(d/120):cl((d+160)/220)); // on phones a card fades before it grows past the screen edge
  s.style.transform=`translate3d(${((i%2?300:-300)*sx).toFixed(1)}px,-40px,${-z}px)`;
  s.style.opacity=o.toFixed(3);s.style.visibility=p<.42?'hidden':'visible';s.style.pointerEvents=o>.6?'':'none'; // passed cards stay focusable for the keyboard
 });
 haze.style.opacity=(1-cl((p-.4)/.4)*.5).toFixed(3);const clear=(1-cl((p-.06)/.08)).toFixed(3);endw.style.opacity=(1-qa).toFixed(3);ceil.style.opacity=clear; // the BRIGHTDESK sign at the far end steps aside only while the question shows, then stays in view; the ceiling lights fade so nothing sits behind the question
 const h=cl((p-.9)/.08);hint.style.opacity=h.toFixed(3);hint.style.visibility=h<.01?'hidden':'';
}
/* a level card reached with the keyboard: walk the camera to just in front of it */
$('signs').addEventListener('focusin',e=>{
 const s=e.target.closest('.sign');if(!s||!s.matches(':focus-visible'))return;
 const z=1000+signs.indexOf(s)*800,want=z-480;let lo=.45,hi=1;
 for(let k=0;k<30;k++){const m=(lo+hi)/2;if(camAt(m)<want)lo=m;else hi=m}
 scrollTo({top:flyEl.offsetTop+lo*(flyEl.offsetHeight-innerHeight),behavior:reduce?'auto':'smooth'});
});
let heroJump=()=>{}; // puts the camera straight at the current scroll point (used when coming back from step 2)
{let cur=0,target=0,last=-1;
 const measure=()=>{const span=flyEl.offsetHeight-innerHeight;target=span>0?cl(-flyEl.getBoundingClientRect().top/span):0};
 heroJump=()=>{measure();cur=last=target;shot(cur)};
 const rig=()=>{if(!flyEl.offsetHeight){requestAnimationFrame(rig);return} // hidden once a level is chosen
  cur=reduce?target:cur+(target-cur)*.1;if(Math.abs(target-cur)<.0004)cur=target;if(cur!==last){last=cur;shot(cur)}requestAnimationFrame(rig)};
 addEventListener('scroll',measure,{passive:true});addEventListener('resize',()=>{measure();last=-1});
 measure();cur=target;rig();
 document.querySelectorAll('a[href="#choose"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();scrollTo({top:heroEnd(),behavior:reduce?'auto':'smooth'})}));
}
const solid=()=>bar.classList.toggle('solid',scrollY>heroEnd()-4);
addEventListener('scroll',solid,{passive:true});addEventListener('resize',solid);solid();

/* phone menu: the header links fold into a dropdown under "Menu" */
const menuBtn=$('menuBtn');
const menu=on=>{bar.classList.toggle('open',on);menuBtn.setAttribute('aria-expanded',on);menuBtn.textContent=on?'Close':'Menu'};
menuBtn.addEventListener('click',()=>menu(!bar.classList.contains('open')));
$('mnav').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('click',e=>{if(bar.classList.contains('open')&&!e.target.closest('header.bar'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menu(false);menuBtn.focus()}});

/* the gate: every visit starts locked, so the page ends at step 1 until a level is chosen */
const lock=on=>{document.body.classList.toggle('locked',on);solid()};
const nudge=()=>{const l=$('signs');l.classList.remove('nudge');void l.offsetWidth;l.classList.add('nudge')};
lock(true);
if(location.hash&&location.hash!=='#top'&&location.hash!=='#choose')history.replaceState(null,'',location.pathname+location.search);
document.addEventListener('click',e=>{ // while locked, links to later sections lead back to the chooser instead
 const a=e.target.closest('a[href^="#"]');if(!a||!document.body.classList.contains('locked'))return;
 const h=a.getAttribute('href');if(h==='#top'||h==='#choose')return;
 e.preventDefault();scrollTo({top:heroEnd(),behavior:reduce?'auto':'smooth'});setTimeout(nudge,reduce?0:500);
},true);



/* step 2: subject tiles */
$('tabs').insertAdjacentHTML('beforeend',Object.entries(LV).map(([k,l])=>`<button type="button" data-lv="${k}" aria-pressed="false">${l.n}</button>`).join(''));
const moveInd=()=>{const b=$('tabs').querySelector('[aria-pressed=true]'),ind=$('ind');if(!b){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`};
addEventListener('resize',moveInd);
function drawTiles(){
 const t=$('tiles');
 if(!lv){t.innerHTML=`<div class="tiles-empty"><span aria-hidden="true">↑</span> Tell me what you're studying first, and the subjects and prices appear here.</div>`;return}
 const ids=sel[lv];
 t.innerHTML=S.map((s,i)=>({s,i})).filter(x=>x.s.lv===lv).map(({s,i},k)=>{const on=ids.includes(i);return `<button type="button" class="tile" data-pick="${i}" data-peek="${i}" data-cur="${on?'Remove':'Add'}" aria-pressed="${on}" style="--c:${s.col};--i:${k}"><span class="tk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="ic" aria-hidden="true">${esc(s.ab)}</span><small>${esc(lvLabel(s))} · ${esc(s.c)}</small><h3>${esc(s.n)}</h3><p>${esc(s.d)}</p><span class="pr"><b>${money(s.p)}</b> / session</span></button>`}).join('')
  // the free call card closes the list, as the free-call print closes the gallery
  +`<button type="button" class="tile tcall" data-panel="call" style="--c:var(--vi)"><span class="ic" aria-hidden="true">?</span><small>Free · 30 minutes</small><h3>Confused? We've got you covered</h3><p>Not sure what to pick? Book a free one-to-one call and talk it through with us.</p><span class="go">Book a quick call →</span></button>`;
}

/* step 2 as a gallery: each subject hangs as a framed print on the outer wall of a curved hall.
   The hall is a ring round a centre C; the camera walks along the ring, so scrolling = turning the ring. */
let view=reduce&&!store.view?'l':store.view==='l'?'l':'g';
const gal=$('subjects'),gcam=$('gcam'),gworld=$('gworld'),hall=$('hall');
const G={Ro:1500,Ri:880,H:820,first:16,step:14,look:24,ahead:-6}; // radii in px, angles in degrees; look turns the camera towards the prints
let geo={},prints=[],curPrint=-2,gCur=0,gTarget=0,entry=0,entryT0=0;
function buildWalls(){
 const s=cl(innerWidth/1440,.42,1);geo={s,Ro:G.Ro*s,Ri:G.Ri*s,H:Math.round(G.H*Math.max(s,.75))};geo.Rm=(geo.Ro+geo.Ri)/2;
 const {Ro,Ri,H}=geo,seg=6,tw=r=>2*r*Math.tan(seg/2*Math.PI/180)+2;let h='';
 const panel=(cls,r,rot,z)=>`<i class="gw ${cls}" style="width:${tw(r).toFixed(1)}px;height:${H}px;margin:${-H/2}px 0 0 ${(-tw(r)/2).toFixed(1)}px;transform:rotateY(${rot}deg) translateZ(${z.toFixed(1)}px)"></i>`;
 for(let a=0;a<360;a+=seg)h+=panel('o',Ro,a-90,-Ro);
 const disc=(cls,y,rx)=>`<i class="${cls}" style="width:${2*Ro}px;height:${2*Ro}px;margin:${-Ro}px 0 0 ${-Ro}px;transform:translateY(${y}px) rotateX(${rx}deg)"></i>`;
 $('gwalls').innerHTML=h+disc('gf',H/2,90)+disc('gc',-H/2,-90);
}
function drawHall(enter){
 const subs=lv?S.map((s,i)=>({s,i})).filter(x=>x.s.lv===lv):[],on=lv?sel[lv]:[],sc=geo.s<1?(.5+geo.s*.5):1;
 // the free-call print hangs last in the row, after every subject, for anyone still unsure what to pick
 const list=subs.length?[...subs,{call:true}]:[];
 prints=list.map((x,k)=>({i:x.call?-1:x.i,call:!!x.call,phi:G.first+k*G.step}));
 const tf=k=>`transform:rotateY(${prints[k].phi-90}deg) translateZ(${(-(geo.Ro-10)).toFixed(1)}px) scale(${sc.toFixed(3)})`;
 hall.innerHTML=list.map((x,k)=>{if(x.call)return `<button type="button" class="print pcall" data-panel="call" aria-label="Confused about what to pick? We've got you covered: book a free 30-minute call" style="--c:var(--vi);--d:${k};${tf(k)}"><span class="pi"><span class="frame"><span class="art"><small>Free · 30 min</small><span class="g">?</span></span></span><span class="plq"><b>Confused? We've got you covered</b><small>One-to-one call · on us</small><span class="pr"><b>Free</b> / 30 minutes</span><span class="add"></span></span></span></button>`;
  const {s,i}=x,p=on.includes(i);return `<button type="button" class="print" data-pick="${i}" data-peek="${i}" data-cur="${p?'Remove':'Add'}" aria-pressed="${p}" aria-label="${esc(s.n)}, ${esc(lvLabel(s))} ${esc(s.c)}, ${money(s.p)} per session" style="--c:${s.col};--d:${k};${tf(k)}"><span class="pi"><span class="frame"><span class="art"><small>${esc(s.c)}</small><span class="g">${esc(s.ab)}</span></span></span><span class="tk" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="plq"><b>${esc(s.n)}</b><small>${esc(lvLabel(s))} · ${esc(s.c)}</small><span class="pr"><b>${money(s.p)}</b> / session</span><span class="add"></span></span></span></button>`}).join('');
 $('gEmpty').hidden=!!lv;$('gNow').textContent=lv?`You are walking past · ${LV[lv].n}`:'You are walking past';
 gal.style.setProperty('--gh',(100+Math.max(prints.length,2)*34)+'vh');
 curPrint=-2;
 if(enter&&!reduce){hall.classList.remove('enter');void hall.offsetWidth;hall.classList.add('enter');entry=1;entryT0=performance.now()}
 gMeasure();
}
const wRange=()=>{const n=Math.max(prints.length,1);return [G.first-G.ahead-8,G.first+(n-1)*G.step-G.ahead-1]}; // the walk stops with the last print in view
function gMeasure(){if(view!=='g')return;const span=gal.offsetHeight-innerHeight;gTarget=span>0?cl(-gal.getBoundingClientRect().top/span):0}
function gShot(p,e){
 const [a,b]=wRange(),walk=a+(b-a)*p-e*20;
 gworld.style.transform=`translateZ(${(-e*700).toFixed(1)}px) rotateY(${(G.look-e*14).toFixed(2)}deg) translate3d(${(-geo.Rm).toFixed(1)}px,0,0) rotateY(${(-walk).toFixed(2)}deg)`;
 // prints well behind the camera are hidden: on narrow screens they would otherwise swing back into view, huge and mirrored
 {const th=geo.s<.7?25:60,f=walk+G.ahead-th;[...hall.children].forEach((el,k)=>{const q=prints[k];if(!q)return;const o=cl((q.phi-f)/8);el.style.opacity=o<1?o.toFixed(3):'';el.style.visibility=o<=0?'hidden':''})}
 let best=-1,bd=1e9;prints.forEach((q,k)=>{const d=Math.abs(q.phi-(walk+G.ahead));if(d<bd){bd=d;best=k}});
 if(best!==curPrint){curPrint=best;const nm=$('gName');nm.textContent=best<0?'Pick your subjects':prints[best].call?'Not sure?':S[prints[best].i].n;if(!reduce){nm.classList.remove('swap');void nm.offsetWidth;nm.classList.add('swap')}}
}
{let lastKey='';
 const gRig=now=>{
  if(entry>0)entry=Math.pow(1-cl((now-entryT0)/1700),3);
  gCur=reduce?gTarget:gCur+(gTarget-gCur)*.1;if(Math.abs(gTarget-gCur)<.0004)gCur=gTarget;
  const key=view+gCur.toFixed(4)+entry.toFixed(4)+prints.length;
  if(view==='g'&&key!==lastKey){lastKey=key;gShot(gCur,entry)}
  requestAnimationFrame(gRig)};
 requestAnimationFrame(gRig);}
addEventListener('scroll',gMeasure,{passive:true});
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{buildWalls();drawHall(false)},150)})}
/* walk to a print: arrows, keyboard focus */
function goPrint(k){
 if(!prints.length||view!=='g')return;k=cl(k,0,prints.length-1);
 const [a,b]=wRange(),p=cl((prints[k].phi-G.ahead-a)/(b-a));
 scrollTo({top:gal.offsetTop+p*(gal.offsetHeight-innerHeight),behavior:reduce?'auto':'smooth'});
}
$('gPrev').addEventListener('click',()=>goPrint((curPrint<0?0:curPrint)-1));
$('gNext').addEventListener('click',()=>goPrint((curPrint<0?0:curPrint)+1));
hall.addEventListener('focusin',e=>{const b=e.target.closest('.print');if(b)goPrint(prints.findIndex(q=>q.i===(b.dataset.pick?+b.dataset.pick:-1)))});
/* drag sideways to walk */
{let gd=null;
 gcam.addEventListener('pointerdown',e=>{if(view!=='g'||e.button)return;gd={x:e.clientX,y:scrollY,moved:0}});
 addEventListener('pointermove',e=>{if(!gd)return;const dx=e.clientX-gd.x;gd.moved=Math.max(gd.moved,Math.abs(dx));if(gd.moved>5){gcam.classList.add('drag');scrollTo({top:gd.y-dx*2.4,behavior:'instant'})}});
 addEventListener('pointerup',()=>{if(!gd)return;gcam.classList.remove('drag');const g=gd;setTimeout(()=>{if(gd===g)gd=null},0)});
 gcam.addEventListener('click',e=>{if(gd&&gd.moved>6){e.stopPropagation();e.preventDefault()}gd=null},true);}
function setView(v){
 view=v;store.view=v;save();
 gal.classList.toggle('g',v==='g');gal.classList.toggle('l',v==='l');
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
 $(v==='g'?'gSlotG':'gSlotL').appendChild($('gbar'));moveInd();gMeasure();
}

/* step 1 → step 2: the chosen level card grows into a doorway of its colour, then opens onto the gallery while the camera moves in */
function portal(btn,k){
 const r=btn.getBoundingClientRect(),l=LV[k],el=document.createElement('div');
 el.className='portal';el.style.cssText=`background:${l.col};left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:22px`;
 el.innerHTML=`<div class="pin"><span class="pg">${l.g}</span><span class="pn">${l.n}</span><span class="pm">Step 2 · entering the ${l.n} gallery</span></div>`;
 document.body.appendChild(el);
 el.querySelector('.pin').animate([{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'none'}],{duration:800,delay:120,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
 let opened=false;
 const open=()=>{ // runs once, when the doorway fills the screen (timers back up the animation events)
  if(opened)return;opened=true;
  el.style.cssText+=`;left:0;top:0;width:100vw;height:100vh;border-radius:0`;
  lock(false);lv=k;persist();drawLevel(true);
  const de=document.documentElement;de.style.scrollBehavior='auto';scrollTo(0,gal.offsetTop+(view==='l'?-60:0));de.style.scrollBehavior='';
  gMeasure();gCur=gTarget;
  setTimeout(()=>{el.animate([{clipPath:'circle(75% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)'}],{duration:950,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=()=>el.remove();setTimeout(()=>el.remove(),1500)},380);
 };
 el.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'22px'},{left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px',borderRadius:'0px'}],{duration:800,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=open;
 setTimeout(open,1000);
}

/* back to step 1: a wash in the level colour spreads from the button, the page jumps back to the chooser underneath, then the wash fades */
function backToLevels(btn){
 const go=()=>{const de=document.documentElement;de.style.scrollBehavior='auto';lock(true);scrollTo(0,heroEnd());heroJump();de.style.scrollBehavior='';
  const c=document.querySelector('#signs [aria-pressed="true"]')||document.querySelector('#signs .sign');if(c)c.focus({preventScroll:true})};
 if(reduce||!btn.animate){go();return}
 const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,el=document.createElement('div');
 el.className='backwipe';el.style.cssText=`background:${lv?LV[lv].col:'var(--vi)'};clip-path:circle(0px at ${x}px ${y}px)`;
 document.body.appendChild(el);
 let done=false;
 const mid=()=>{if(done)return;done=true;go();
  el.animate([{opacity:1},{opacity:0}],{duration:520,delay:120,easing:'ease-out',fill:'forwards'}).onfinish=()=>el.remove();setTimeout(()=>el.remove(),900)};
 el.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(innerWidth,innerHeight)}px at ${x}px ${y}px)`}],{duration:620,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=mid;
 setTimeout(mid,800);
}
$('gBack').addEventListener('click',e=>backToLevels(e.currentTarget));

/* rolling-digit price */
function odo(el,text){
 const ch=[...text];
 if(reduce||el.dataset.v===undefined||el.children.length!==ch.length){
  el.innerHTML=ch.map(c=>/\d/.test(c)?`<span class="od"><span class="ods">${'0123456789'.split('').map(d=>`<span>${d}</span>`).join('')}</span></span>`:`<span class="oc">${c===' '?'&nbsp;':esc(c)}</span>`).join('');
  if(!reduce)el.offsetWidth; // start new columns at 0 so they roll in
 }
 [...el.children].forEach((c,i)=>{const s=c.querySelector('.ods');if(s){s.style.transitionDelay=(i*35)+'ms';s.style.transform=`translateY(-${+ch[i]*10}%)`}});
 el.dataset.v=text;
}

/* step 3: the dock with the live price */
function drawDock(){
 const ids=picked(),q=quote(ids,mode),dock=$('dock'),on=!!q;
 dock.classList.toggle('on',on);dock.inert=!on;document.body.classList.toggle('has-dock',on);
 if(!on)return;
 const prev=new Set([...$('dkChips').querySelectorAll('[data-unpick]')].map(b=>+b.dataset.unpick));
 $('dkChips').innerHTML=ids.map(i=>`<span class="chip${prev.has(i)?'':' new'}" style="--c:${S[i].col}">${esc(S[i].n)}<button type="button" data-unpick="${i}" aria-label="Remove ${esc(S[i].n)}">×</button></span>`).join('');
 const n=ids.length;
 $('dkMode').hidden=n<2;
 $('dkMode').querySelectorAll('[data-mode]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.mode===(mode==='tog'&&n<=TOG_MAX?'tog':'sep'));if(b.dataset.mode==='tog'){b.disabled=n>TOG_MAX;b.title=n>TOG_MAX?`A combined session covers up to ${TOG_MAX} subjects`:''}});
 $('dkNote').textContent=q.tog?'per combined session':n>1?'per round of sessions':'per session';
 odo($('odo'),money(q.total));
 $('dkSr').textContent=`${money(q.total)}, ${q.note}`;
 $('dkSave').textContent=q.save||q.note;
 $('dkSave').classList.toggle('deal',!!q.save&&!q.tog);
 $('dkBook').textContent=n>1?`Book ${n} subjects →`:'Book this →';
}

function drawLevel(enter){
 document.querySelectorAll('[data-lv]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv===lv));
 $('pickK').textContent=lv?`Step 2 · ${LV[lv].n}`:'Step 2';
 moveInd();drawTiles();drawHall(enter);drawDock();
}

/* package prices follow the chosen level */

const persist=()=>{store.lv=lv;store.mode=mode;store.sel=sel;save()};
function setLevel(k,from){
 if(from&&!reduce&&from.animate){portal(from,k);return}
 lock(false);
 lv=k;persist();drawLevel(true);
 if(from||view==='g')scrollTo({top:gal.offsetTop,behavior:reduce?'auto':'smooth'});
}

/* a little "+Rs 3,000" that flies from the tile to the price */
function fly(from,text){
 if(reduce||!from.animate)return;
 const a=from.getBoundingClientRect(),tg=$('dock').classList.contains('on')?$('odo').getBoundingClientRect():{left:innerWidth/2,top:innerHeight-70,width:0,height:0};
 const el=document.createElement('div');el.className='chipfly';el.textContent=text;document.body.appendChild(el);
 const x0=a.left+a.width/2,y0=a.top+a.height/2,x1=tg.left+tg.width/2,y1=tg.top+tg.height/2;
 el.animate([{transform:`translate(${x0}px,${y0}px) translate(-50%,-50%) scale(1)`,opacity:1},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-80}px) translate(-50%,-50%) scale(1.1)`,opacity:1,offset:.45},{transform:`translate(${x1}px,${y1}px) translate(-50%,-50%) scale(.4)`,opacity:0}],{duration:750,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>el.remove();
}
function toggle(i,btn){
 const a=sel[lv],k=a.indexOf(i);
 if(k<0){a.push(i);fly(btn.querySelector('.pr b')||btn,'+'+money(S[i].p))}else a.splice(k,1);
 document.querySelectorAll(`[data-pick="${i}"]`).forEach(b=>{b.setAttribute('aria-pressed',k<0);b.dataset.cur=k<0?'Remove':'Add'});
 persist();drawDock();
 if(k<0&&!reduce){$('odo').classList.remove('pop');void $('odo').offsetWidth;$('odo').classList.add('pop')}
}

/* hover preview that follows the pointer (the custom arrow cursor is off: it doubled up with the normal hand cursor) */
const cur=$('cur'),peek=$('peek');let cx=-100,cy=-100,px=-100,py=-100;
if(fine&&!reduce){
 addEventListener('pointermove',e=>{cx=e.clientX;cy=e.clientY;
  const lab=e.target.closest&&e.target.closest('[data-cur]');
  cur.classList.toggle('lab',!!lab);if(lab)$('curL').textContent=lab.dataset.cur;
  const pk=e.target.closest&&e.target.closest('[data-peek]');
  if(pk){const s=S[+pk.dataset.peek];if(peek.dataset.i!==pk.dataset.peek){peek.dataset.i=pk.dataset.peek;peek.innerHTML=`<span class="mono" style="color:#a6a8bf">${esc(LV[s.lv].n)} · ${esc(s.c)}</span><b>${esc(s.n)}</b><ul>${s.t.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;peek.style.borderTop=`6px solid ${s.col==='#0c0b0d'?'#9f81a3':s.col}`}peek.classList.add('on')}else peek.classList.remove('on')});
 const follow=()=>{px+=(cx-px)*.22;py+=(cy-py)*.22;cur.style.transform=`translate(${px-6}px,${py-4}px)`;peek.style.left=px+'px';peek.style.top=py+'px';requestAnimationFrame(follow)};follow();
 document.addEventListener('pointerleave',()=>{cx=cy=-100});
}

/* scroll reveal */
if('IntersectionObserver' in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)})}else document.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));

/* ---- motion layer ---- */
/* split a heading into words so they can light up on scroll */

/* reading progress bar */
{const prog=$('prog');const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${max>0?(scrollY/max).toFixed(4):0})`};
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();}

/* pointer-only: magnetic buttons + spotlight on cards */
if(fine&&!reduce){
 let mag=null;
 addEventListener('pointermove',e=>{
  const tg=e.target.closest?e.target:null;
  const b=tg&&tg.closest('.btn');
  if(mag&&mag!==b){mag.style.translate='';mag=null}
  if(b){const r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left-r.width/2)*.25).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.35).toFixed(1)}px`;mag=b}
  const c=tg&&tg.closest('.card,.pk,.tile,.lvc');
  if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}
 },{passive:true});
}

/* booking */
const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i+1);return d});
const times=d=>d.getDay()===0||d.getDay()===6?['10:00','11:00','12:00','15:00','16:00','17:00']:['16:00','17:00','18:00','19:00','20:00','21:00'];
const taken=(si,di,h)=>(si*13+di*7+parseInt(h)*3)%5===0;
let bk=null;
const names=ids=>ids.map(i=>`${LV[S[i].lv].n} ${S[i].n}${/^\d+$/.test(S[i].c)?` (${S[i].c})`:''}`);
const waLink=()=>{if(bk.call)return 'https://wa.me/'+WA+'?text='+encodeURIComponent(`Hi, I'd like to book a free 30-minute call.\nName: ${bk.name.trim()}\nTime: ${bk.label}${bk.topic&&bk.topic.trim()?`\nTopic: ${bk.topic.trim()}`:''}`);
 const q=quote(bk.sis,bk.mode),n=bk.sis.length;
 const what=bk.type==='trial'?'a free 30-minute trial':n===1?'a 60-minute session':q.tog?`one combined ${q.len}-minute session`:`${n} separate 60-minute sessions`;
 const msg=`Hi, I'd like to book ${what}.\nSubjects: ${names(bk.sis).join(', ')}\nStudent: ${bk.name.trim()}\nTime: ${bk.label}${bk.type==='trial'?'':`\nQuoted price: ${money(q.total)}`}${bk.topic&&bk.topic.trim()?`\nTopics: ${bk.topic.trim()}`:''}`;
 return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg)};
/* the free 30-minute call: for anyone unsure what to pick, reachable from step 1 and from every level in step 2 */
function drawCall(){
 const d=$('dlg'),day=days[bk.day];
 if(bk.done){d.innerHTML=`<div class="db done"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="34" fill="#4d2fcc"/><path d="M22 37l9 9 19-21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><h3 id="dT" style="font-size:30px;margin:12px 0 6px">Call <em>requested</em></h3><p>Free 30-minute call · ${esc(bk.label)}</p><p class="sample">Last step: send the request on WhatsApp so it reaches us. We'll reply with the call link. Nothing is charged.</p><div class="df" style="justify-content:center"><a class="btn ink" href="${waLink()}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn line" id="seeMy">See my lessons</button><button class="btn line" data-close>Done</button></div></div>`;return}
 d.innerHTML=`<div class="dh"><span class="ic" style="background:var(--vi)"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/></svg></span><div><h3 id="dT">Free 30-minute <em>call</em></h3><small>One to one, online · Pakistan time</small></div><button class="x" data-close aria-label="Close">×</button></div>
 <div class="db"><p class="callp">Not sure which level or subjects to choose? Talk it through with us first. Ask anything: syllabus, timings, prices, how lessons run. No payment and no commitment, we've got you covered.</p>
 <div class="days">${days.map((x,i)=>`<button data-day="${i}" aria-pressed="${bk.day===i}">${x.toLocaleDateString(undefined,{weekday:'short'})}<b>${x.getDate()}</b></button>`).join('')}</div>
 <div class="slots">${times(day).map(h=>{const t=taken(99,bk.day,h);return `<button data-slot="${h}" ${t?'disabled':''} aria-pressed="${bk.slot===h}" aria-label="${h}${t?' already booked':''}">${h}</button>`}).join('')}</div>
 <label for="bn">Your name<input id="bn" value="${esc(bk.name||'')}" autocomplete="name"></label>
 <label for="bt">What would you like to talk about? (optional)<input id="bt" value="${esc(bk.topic||'')}" placeholder="e.g. which A Level subjects suit engineering"></label>
 <p class="err" id="berr" role="alert"></p>
 <div class="df"><b>Free</b><button class="btn ink" id="conf">${bk.slot?'Request '+bk.slot:'Pick a time'}</button></div></div>`;
}

/* our portfolio and how we work: full-screen panels built from the sections further down, so both stay in step */
const sheet=$('sheet');
const cloneOf=s=>{const n=document.querySelector(s).cloneNode(true);n.classList.remove('rv');n.querySelectorAll('.rv').forEach(e=>e.classList.remove('rv'));n.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return n.outerHTML};
const sheetFoot=`<div class="shc"><button type="button" class="btn cta" data-panel="call">Book a free 30-minute call</button><button type="button" class="btn line" data-close>Continue</button></div>`;
function openPanel(k){
 if(k==='call'){if(sheet.open)sheet.close();bk={call:true,day:0,slot:null};peek.classList.remove('on');drawBook();if(!$('dlg').open)$('dlg').showModal();return}
 const body=k==='portfolio'
  ?`${cloneOf('#about .intro')}
   <h4 class="shh">Levels and subjects we teach</h4>
   <div class="pfg">${Object.entries(LV).map(([lk,l])=>`<div class="pfl" style="--c:${l.col}"><i aria-hidden="true">${l.g}</i><b>${l.n}</b><small>${l.sub}</small><ul>${S.filter(s=>s.lv===lk).map(s=>`<li>${esc(s.n)}</li>`).join('')}</ul></div>`).join('')}</div>
   <h4 class="shh">Results and reviews</h4>
   <div class="pfr"><p>Add real student results, grade improvements and reviews here, with each student's permission.</p><p class="sample">Placeholder: nothing is shown until you add your own.</p></div>`
  :`<p class="shl">The same rhythm for every subject, so students always know what comes next.</p>
   ${cloneOf('.steps')}${cloneOf('.chips')}
   <h4 class="shh">Your path on this site</h4>
   <ol class="path"><li><b>Choose your level</b><span>O Level, A Level, Bachelors or Masters.</span></li><li><b>Add your subjects</b><span>Walk the gallery and add one or more. The price per session updates as you go.</span></li><li><b>Book</b><span>Start with a free 30-minute trial, or a full session. Two or more subjects get a discount or one combined sitting.</span></li></ol>`;
 sheet.innerHTML=`<div class="dh"><div><h3 id="shT">${k==='portfolio'?'Our <em>portfolio</em>':'How we <em>work</em>'}</h3></div><button class="x" data-close aria-label="Close">×</button></div><div class="shb">${body}${sheetFoot}</div>`;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}

function drawBook(){
 if(bk.call)return drawCall();
 const ss=bk.sis.map(i=>S[i]),s=ss[0],n=ss.length,d=$('dlg'),day=days[bk.day],q=quote(bk.sis,bk.mode);
 if(bk.done){d.innerHTML=`<div class="db done"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="34" fill="#4d2fcc"/><path d="M22 37l9 9 19-21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><h3 id="dT" style="font-size:30px;margin:12px 0 6px">Session <em>requested</em></h3><p>${esc(ss.map(x=>x.n).join(' + '))} · ${esc(bk.label)}</p><p class="sample">Last step: send the request on WhatsApp so it reaches me. Nothing is charged.</p><div class="df" style="justify-content:center"><a class="btn ink" href="${waLink()}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn line" id="seeMy">See my lessons</button><button class="btn line" data-close>Done</button></div></div>`;return}
 const icons=n===1?`<span class="ic" style="background:${s.col}">${esc(s.ab)}</span>`:`<span class="ics">${ss.slice(0,4).map(x=>`<span class="ic" style="background:${x.col}">${esc(x.ab)}</span>`).join('')}</span>`;
 const paid=n===1?'Session · 60 min':q.tog?`Combined · ${q.len} min`:`${n} sessions · 60 min each`;
 d.innerHTML=`<div class="dh">${icons}<div><h3 id="dT">${n===1?esc(s.n):`${n} <em>subjects</em>`}</h3><small>${n===1?`${esc(lvLabel(s))} · ${esc(s.c)}`:esc(ss.map(x=>x.n).join(' · '))} · Pakistan time</small></div><button class="x" data-close aria-label="Close">×</button></div>
 <div class="db"><div class="seg" role="group" aria-label="Session type"><button data-type="trial" aria-pressed="${bk.type==='trial'}">Free trial · 30 min</button><button data-type="full" aria-pressed="${bk.type==='full'}">${paid}</button></div>
 <div class="days">${days.map((x,i)=>`<button data-day="${i}" aria-pressed="${bk.day===i}">${x.toLocaleDateString(undefined,{weekday:'short'})}<b>${x.getDate()}</b></button>`).join('')}</div>
 <div class="slots">${times(day).map(h=>{const t=taken(bk.sis[0],bk.day,h);return `<button data-slot="${h}" ${t?'disabled':''} aria-pressed="${bk.slot===h}" aria-label="${h}${t?' already booked':''}">${h}</button>`}).join('')}</div>
 ${n>1&&!q.tog&&bk.type==='full'?'<p class="sample" style="margin-top:10px">This is the start time for the first subject. We\'ll agree times for the others on WhatsApp.</p>':''}
 <label for="bn">Student name<input id="bn" value="${esc(bk.name||'')}" autocomplete="name"></label>
 <label for="bt">Topics you want help with (optional)<input id="bt" value="${esc(bk.topic||'')}" placeholder="${s.lv==='B'||s.lv==='M'?'e.g. eigenvalues, assignment 3':'e.g. moles, Paper 2 timing'}"></label>
 <p class="err" id="berr" role="alert"></p>
 <div class="df"><b>${bk.type==='trial'?'Free':money(q.total)}</b><button class="btn ink" id="conf">${bk.slot?'Request '+bk.slot:'Pick a time'}</button></div></div>`;
}
const keep=()=>{if($('bn')){bk.name=$('bn').value;bk.topic=$('bt').value}};
document.addEventListener('click',e=>{
 const pn=e.target.closest('[data-panel]');if(pn){menu(false);openPanel(pn.dataset.panel);return}
 const lb=e.target.closest('[data-lv]');if(lb){setLevel(lb.dataset.lv,lb.closest('#signs')?lb:null);return}
 const vb=e.target.closest('[data-view]');if(vb){setView(vb.dataset.view);return}
 const pb=e.target.closest('[data-pick]');if(pb){toggle(+pb.dataset.pick,pb);return}
 const ub=e.target.closest('[data-unpick]');if(ub){const i=+ub.dataset.unpick,a=sel[lv],k=a.indexOf(i);if(k>=0)a.splice(k,1);persist();document.querySelectorAll(`[data-pick="${i}"]`).forEach(t=>{t.setAttribute('aria-pressed','false');t.dataset.cur='Add'});drawDock();return}
 const mb=e.target.closest('[data-mode]');if(mb&&!mb.disabled){mode=mb.dataset.mode;persist();drawDock();return}
 if(e.target.closest('#dkBook')){const ids=picked();if(!ids.length)return;bk={sis:[...ids],mode,day:0,slot:null,type:'trial'};peek.classList.remove('on');drawBook();$('dlg').showModal();return}
 const ty=e.target.closest('[data-type]');if(ty){keep();bk.type=ty.dataset.type;drawBook();return}
 const dy=e.target.closest('[data-day]');if(dy){keep();bk.day=+dy.dataset.day;bk.slot=null;drawBook();return}
 const sl=e.target.closest('[data-slot]');if(sl&&!sl.disabled){keep();bk.slot=sl.dataset.slot;drawBook();return}
 if(e.target.id==='conf'){keep();if(!bk.slot){$('berr').textContent='Pick a time first.';return}if(!bk.name.trim()){$('berr').textContent=bk.call?'Add your name.':'Add the student name.';return}
  bk.label=days[bk.day].toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})+' at '+bk.slot+(bk.type==='trial'?' (free trial)':'');
  store.les.push({s:bk.call?'Free 30-minute call':names(bk.sis).join(' + '),who:bk.name.trim(),label:bk.label,at:Date.now()});save();bk.done=true;drawBook();$('myCount').textContent=store.les.length;return}
 if(e.target.id==='seeMy'){$('dlg').close();openMy();return}
 if(e.target.closest('[data-close]')){e.target.closest('dialog').close();return}
 const cx2=e.target.closest('[data-cancel]');if(cx2){store.les.splice(+cx2.dataset.cancel,1);save();$('myCount').textContent=store.les.length;openMy()}
});
['dlg','my','sheet'].forEach(i=>$(i).addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()}));
function openMy(){$('myBody').innerHTML=store.les.length?`<div class="lessons">${store.les.map((l,i)=>`<div><span><b>${esc(l.s)}</b> · ${esc(l.who)}<br><small style="color:var(--mute)">${esc(l.label)}</small></span><button data-cancel="${i}">Cancel</button></div>`).join('')}</div>`:`<div class="empty">No lessons yet. Pick your subjects and book a free trial.</div>`;if(!$('my').open)$('my').showModal()}
$('myBtn').addEventListener('click',openMy);

$('myCount').textContent=store.les.length;
buildWalls();setView(view);
drawLevel();
}
