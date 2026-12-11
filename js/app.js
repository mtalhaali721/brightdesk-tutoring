{
const CUR='Rs';
/* Your WhatsApp number in international format, digits only (country code, no + or leading 0). */
const WA='923000000000';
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
 {lv:'A',n:'Computer Science',c:'9618',col:'#0c0b0d',ab:'{}',p:4500,d:'Data structures, Python and both theory papers.',t:['Data structures and algorithms','Python programming','Theory papers 1 and 3']}
];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>CUR+' '+n.toLocaleString('en-US');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
let store={les:[],lv:'O'};
try{store=Object.assign(store,JSON.parse(localStorage.getItem('bd2')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bd2',JSON.stringify(store))}catch(e){}};
let lv=store.lv;

/* headline word stagger */
document.querySelectorAll('h1.big .w').forEach((w,i)=>w.style.animationDelay=(.15+i*.09)+'s');

/* live clock + exam series */
const tick=()=>{try{$('clock').textContent='Karachi, PK · '+new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Karachi'})}catch(e){}};tick();setInterval(tick,30000);
{const now=new Date(),y=now.getFullYear();const s=[[new Date(y,3,25),'May/June '+y],[new Date(y,9,1),'Oct/Nov '+y],[new Date(y+1,3,25),'May/June '+(y+1)]].find(x=>x[0]>now);const wk=Math.round((s[0]-now)/6048e5);$('exam').textContent=`Next Cambridge series: ${s[1]} · about ${wk} weeks away`}

/* floating bubbles that dodge the cursor */
const stage=$('stage');
const B=['∑','⚛','⚗','❦','{}','∫','π','A*'];
const bubs=B.map((g,i)=>{const el=document.createElement('div');el.className='bub';const s=[70,62,76,58,66,54,60,64][i];el.style.setProperty('--s',s+'px');el.textContent=g;el.setAttribute('aria-hidden','true');stage.appendChild(el);return {el,s,a:i/B.length*Math.PI*2+.3,ph:i*1.7,x:0,y:0,vx:0,vy:0}});
let mx=-999,my=-999;
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
stage.addEventListener('pointerleave',()=>{mx=my=-999});
let t0=performance.now();
function loop(t){
 const W=stage.clientWidth,H=stage.clientHeight,cx=W/2,cy=H/2,rx=Math.min(W*.42,300),ry=H*.36,k=(t-t0)/1000;
 bubs.forEach((b,i)=>{
  const tx=cx+Math.cos(b.a+k*.08)*rx*(i%2?.78:1)+Math.sin(k*.9+b.ph)*8-b.s/2;
  const ty=cy+Math.sin(b.a+k*.08)*ry*(i%2?.8:1)+Math.cos(k*1.1+b.ph)*10-b.s/2;
  let fx=(tx-b.x)*.04,fy=(ty-b.y)*.04;
  const dx=b.x+b.s/2-mx,dy=b.y+b.s/2-my,d=Math.hypot(dx,dy);
  if(d<120&&d>0){const f=(120-d)/120*6;fx+=dx/d*f;fy+=dy/d*f}
  b.vx=(b.vx+fx)*.82;b.vy=(b.vy+fy)*.82;b.x+=b.vx;b.y+=b.vy;
  b.el.style.transform=`translate(${b.x}px,${b.y}px) rotate(${Math.sin(k+b.ph)*8}deg)`;
 });
 if(!reduce)requestAnimationFrame(loop);
}
{const W=stage.clientWidth,H=stage.clientHeight;bubs.forEach((b,i)=>{b.x=W/2+Math.cos(b.a)*Math.min(W*.42,300)*(i%2?.78:1)-b.s/2;b.y=H/2+Math.sin(b.a)*H*.36*(i%2?.8:1)-b.s/2})}
requestAnimationFrame(loop);

/* syllabus code marquee */
$('codes').innerHTML=[0,1].map(()=>S.map(s=>`<span><b>${s.c}</b>${s.lv} Level ${s.n}</span>`).join('')).join('');

/* render */
function render(){
 document.querySelectorAll('[data-lv]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv===lv));
 const r=S.map((s,i)=>({...s,i})).filter(s=>!lv||s.lv===lv);
 $('track').innerHTML=r.map(s=>`<button class="slide" data-book="${s.i}" data-cur="Book" style="background:${s.col}"><span class="glyph">${esc(s.ab)}</span><span><small>${s.lv==='O'?'O Level':'AS & A Level'} · ${s.c}</small><h3>${s.n}</h3><p>${s.d}</p></span><span class="go">Book a free trial →</span></button>`).join('');
 $('list').innerHTML=r.map(s=>`<button class="row" data-book="${s.i}" data-peek="${s.i}" data-cur="Book"><span class="ic" style="background:${s.col}">${esc(s.ab)}</span><h3>${s.n}<small>${s.lv} Level · ${s.c}</small></h3><span class="mono">${s.t[0]}</span><span class="pr">${money(s.p)}<span class="mono" style="font-size:11px"> /hr</span></span></button>`).join('');
 const base=lv==='A'?4500:3000;
 $('rateP').textContent=`Showing ${lv==='A'?'A Level':'O Level'} rates. Switch level at the top of the page.`;
 const P=[
  {n:'Single',v:base,u:'one 60-minute lesson',f:['Shared whiteboard','Recording and notes','Homework questions']},
  {n:'Monthly',v:Math.round(base*8*.9/100)*100,u:'8 lessons · save 10%',f:['Everything in single','Monthly parent update','Past papers marked weekly'],hot:1},
  {n:'Crash course',v:Math.round(base*12*.6/100)*100,u:'12 group sessions, Mar–May',f:['Groups of up to 6','Timed past-paper practice','Examiner-style feedback']}];
 $('packs').innerHTML=P.map(p=>`<div class="pk rv in${p.hot?' hot':''}"><h3>${p.n}</h3><div class="v">${money(p.v)}</div><span class="m">${p.u}</span><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${p.hot?'':'ink'}" href="#subjects">Choose a subject</a></div>`).join('');
 $('myCount').textContent=store.les.length;
}
document.querySelectorAll('[data-lv]').forEach(b=>b.addEventListener('click',()=>{lv=b.dataset.lv;store.lv=lv;save();render();$('track').scrollTo({left:0})}));

/* draggable carousel with momentum */
const tr=$('track');let down=false,sx=0,sl=0,moved=0,vel=0,lx=0,raf=0;
tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=lx=e.clientX;sl=tr.scrollLeft;vel=0;cancelAnimationFrame(raf);tr.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));tr.scrollLeft=sl-dx;vel=e.clientX-lx;lx=e.clientX;if(moved>4)$('car').classList.add('used')});
addEventListener('pointerup',()=>{if(!down)return;down=false;const glide=()=>{if(Math.abs(vel)<.5){tr.classList.remove('drag');return}tr.scrollLeft-=vel;vel*=.94;raf=requestAnimationFrame(glide)};reduce?tr.classList.remove('drag'):glide()});
tr.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault()}},true);
tr.addEventListener('scroll',()=>{if(tr.scrollLeft>20)$('car').classList.add('used')},{passive:true});
const step=d=>{const s=tr.querySelector('.slide');tr.scrollBy({left:d*((s?s.offsetWidth:300)+18),behavior:reduce?'auto':'smooth'})};
$('prev').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});

/* custom cursor with label + hover preview */
const cur=$('cur'),peek=$('peek');let cx=-100,cy=-100,px=-100,py=-100;
if(fine&&!reduce){document.body.classList.add('cc');
 addEventListener('pointermove',e=>{cx=e.clientX;cy=e.clientY;
  const lab=e.target.closest&&e.target.closest('[data-cur],.track');
  cur.classList.toggle('lab',!!lab);if(lab)$('curL').textContent=lab.dataset.cur||'Drag';
  const pk=e.target.closest&&e.target.closest('[data-peek]');
  if(pk){const s=S[+pk.dataset.peek];if(peek.dataset.i!==pk.dataset.peek){peek.dataset.i=pk.dataset.peek;peek.innerHTML=`<span class="mono" style="color:#a6a8bf">${s.lv} Level · ${s.c}</span><b>${s.n}</b><ul>${s.t.map(x=>`<li>${x}</li>`).join('')}</ul>`;peek.style.borderTop=`6px solid ${s.col==='#0c0b0d'?'#9f81a3':s.col}`}peek.classList.add('on')}else peek.classList.remove('on')});
 const follow=()=>{px+=(cx-px)*.22;py+=(cy-py)*.22;cur.style.transform=`translate(${px-6}px,${py-4}px)`;peek.style.left=px+'px';peek.style.top=py+'px';requestAnimationFrame(follow)};follow();
 document.addEventListener('pointerleave',()=>{cx=cy=-100});
}

/* scroll reveal */
if('IntersectionObserver' in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12});document.querySelectorAll('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.08+'s';io.observe(el)})}else document.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));

/* booking */
const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i+1);return d});
const times=d=>d.getDay()===0||d.getDay()===6?['10:00','11:00','12:00','15:00','16:00','17:00']:['16:00','17:00','18:00','19:00','20:00','21:00'];
const taken=(si,di,h)=>(si*13+di*7+parseInt(h)*3)%5===0;
let bk=null;
const waLink=s=>{const msg=`Hi, I'd like to book a ${bk.type==='trial'?'free 30-minute trial':'60-minute lesson'} in ${s.lv} Level ${s.n} (${s.c}).\nStudent: ${bk.name.trim()}\nTime: ${bk.label}${bk.topic&&bk.topic.trim()?`\nTopics: ${bk.topic.trim()}`:''}`;return 'https://wa.me/'+WA+'?text='+encodeURIComponent(msg)};
function drawBook(){
 const s=S[bk.si],d=$('dlg'),day=days[bk.day];
 if(bk.done){d.innerHTML=`<div class="db done"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="34" fill="#4d2fcc"/><path d="M22 37l9 9 19-21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><h3 id="dT" style="font-size:30px;margin:12px 0 6px">Lesson <em>requested</em></h3><p>${s.lv} Level ${s.n} · ${esc(bk.label)}</p><p class="sample">Last step: send the request on WhatsApp so it reaches me. Nothing is charged.</p><div class="df" style="justify-content:center"><a class="btn ink" href="${waLink(s)}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn line" id="seeMy">See my lessons</button><button class="btn line" data-close>Done</button></div></div>`;return}
 d.innerHTML=`<div class="dh"><span class="ic" style="background:${s.col}">${esc(s.ab)}</span><div><h3 id="dT">${s.n}</h3><small>${s.lv} Level · syllabus ${s.c} · Pakistan time</small></div><button class="x" data-close aria-label="Close">×</button></div>
 <div class="db"><div class="seg" role="group" aria-label="Lesson type"><button data-type="trial" aria-pressed="${bk.type==='trial'}">Free trial · 30 min</button><button data-type="full" aria-pressed="${bk.type==='full'}">Lesson · 60 min</button></div>
 <div class="days">${days.map((x,i)=>`<button data-day="${i}" aria-pressed="${bk.day===i}">${x.toLocaleDateString(undefined,{weekday:'short'})}<b>${x.getDate()}</b></button>`).join('')}</div>
 <div class="slots">${times(day).map(h=>{const t=taken(bk.si,bk.day,h);return `<button data-slot="${h}" ${t?'disabled':''} aria-pressed="${bk.slot===h}" aria-label="${h}${t?' already booked':''}">${h}</button>`}).join('')}</div>
 <label for="bn">Student name<input id="bn" value="${esc(bk.name||'')}" autocomplete="name"></label>
 <label for="bt">Topics you want help with (optional)<input id="bt" value="${esc(bk.topic||'')}" placeholder="e.g. moles, Paper 2 timing"></label>
 <p class="err" id="berr" role="alert"></p>
 <div class="df"><b>${bk.type==='trial'?'Free':money(s.p)}</b><button class="btn ink" id="conf">${bk.slot?'Request '+bk.slot:'Pick a time'}</button></div></div>`;
}
const keep=()=>{if($('bn')){bk.name=$('bn').value;bk.topic=$('bt').value}};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-book]');
 if(b){bk={si:+b.dataset.book,day:0,slot:null,type:'trial'};peek.classList.remove('on');drawBook();$('dlg').showModal();return}
 const ty=e.target.closest('[data-type]');if(ty){keep();bk.type=ty.dataset.type;drawBook();return}
 const dy=e.target.closest('[data-day]');if(dy){keep();bk.day=+dy.dataset.day;bk.slot=null;drawBook();return}
 const sl=e.target.closest('[data-slot]');if(sl&&!sl.disabled){keep();bk.slot=sl.dataset.slot;drawBook();return}
 if(e.target.id==='conf'){keep();if(!bk.slot){$('berr').textContent='Pick a time first.';return}if(!bk.name.trim()){$('berr').textContent='Add the student name.';return}
  const s=S[bk.si];bk.label=days[bk.day].toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})+' at '+bk.slot+(bk.type==='trial'?' (free trial)':'');
  store.les.push({s:`${s.lv} Level ${s.n}`,who:bk.name.trim(),label:bk.label,at:Date.now()});save();bk.done=true;drawBook();render();return}
 if(e.target.id==='seeMy'){$('dlg').close();openMy();return}
 if(e.target.closest('[data-close]')){e.target.closest('dialog').close();return}
 const cx2=e.target.closest('[data-cancel]');if(cx2){store.les.splice(+cx2.dataset.cancel,1);save();render();openMy()}
});
['dlg','my'].forEach(i=>$(i).addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close()}));
function openMy(){$('myBody').innerHTML=store.les.length?`<div class="lessons">${store.les.map((l,i)=>`<div><span><b>${esc(l.s)}</b> · ${esc(l.who)}<br><small style="color:var(--mute)">${esc(l.label)}</small></span><button data-cancel="${i}">Cancel</button></div>`).join('')}</div>`:`<div class="empty">No lessons yet. Pick a subject and book a free trial.</div>`;if(!$('my').open)$('my').showModal()}
$('myBtn').addEventListener('click',openMy);

render();
}
