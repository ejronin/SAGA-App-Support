/* SAGA site script: the sample-assembly renderer, the mark's build sequence and page behaviour.
   Plain script, no dependencies. Pages stay readable and navigable without it. */
// SVG element with attributes (null or undefined ones are skipped) and children.
const E=(n,a={},c=[])=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);e.append(...c);return e};
// Small isometric renderer for the sample assembly (a detent knob). Parts are extruded outlines.
const ISO=(()=>{
const C=Math.cos(Math.PI/6),S=.5;
const pr=(x,y,z)=>[(x-y)*C,(x+y)*S-z];
const circ=(r,n=48,cx=0,cy=0)=>Array.from({length:n},(_,i)=>{const a=i/n*2*Math.PI;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]});
const sq=(h,r)=>{const o=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*Math.PI/2;o.push([a*(h-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t)])}});return o};
const gear=(r,n,d)=>{const o=[];for(let i=0;i<n;i++)[[0,-d],[.28,-d],[.38,0],[.72,0],[.82,-d]].forEach(([f,k])=>{const a=(i+f)/n*2*Math.PI;o.push([(r+k)*Math.cos(a),(r+k)*Math.sin(a)])});return o};
const screw=(x,y)=>[{p:circ(2.6,20,x,y),z:8,h:28},{p:circ(6,24,x,y),z:36,h:5,bore:circ(2.6,6,x,y)}];
const k=33;
// name, step, lift when exploded, prisms
const parts=[
{n:'Base plate',s:1,l:0,g:[{p:sq(46,10),z:0,h:10,bore:circ(15),holes:[[k,k],[-k,k],[-k,-k],[k,-k]].map(c=>circ(3.2,20,...c))}]},
{n:'Bearing',s:2,l:30,g:[{p:circ(24),z:10,h:8,bore:circ(11)}]},
{n:'Drive gear',s:3,l:62,g:[{p:gear(33,18,5),z:18,h:8}]},
{n:'Cover',s:4,l:112,g:[{p:sq(42,9),z:10,h:26,bore:circ(13),holes:[[k,k],[-k,k],[-k,-k],[k,-k]].map(c=>circ(3.2,20,...c))}]},
{n:'Shaft',s:3,l:62,shaft:1,g:[{p:circ(8,32),z:26,h:26}]},
{n:'Screw',s:5,l:158,g:screw(-k,-k)},{n:'Screw',s:5,l:158,g:screw(k,-k)},{n:'Screw',s:5,l:158,g:screw(-k,k)},
{n:'Knob',s:6,l:192,g:[{p:gear(24,24,1.8),z:36,h:20},{p:circ(18),z:56,h:2}]},
{n:'Screw',s:5,l:158,g:screw(k,k)}];
const P=a=>'M'+a.map(q=>q.map(v=>+v.toFixed(1)).join()).join('L');
// st: {t,l,m,r fills, line, lw, side:true -> one flat tone, op, blend}
function prism(g,dz,st){const z=g.z+dz,top=g.p.map(([x,y])=>pr(x,y,z+g.h)),bot=g.p.map(([x,y])=>pr(x,y,z)),n=g.p.length;let o=[],runs=[],cur=null;
 const face=i=>{const a=g.p[i],b=g.p[(i+1)%n],nx=b[1]-a[1],ny=a[0]-b[0],L=Math.hypot(nx,ny);if(nx+ny<=1e-6)return-1;const u=(ny-nx)/L;return st.one?0:u>.35?0:u>-.45?1:2};
 const f=Array.from({length:n},(_,i)=>face(i));let s=f.findIndex((v,i)=>v!==f[(i+n-1)%n]);if(s<0)s=0;
 for(let j=0;j<n;j++){const i=(s+j)%n;if(!cur||cur.f!==f[i]){cur={f:f[i],a:[i]};runs.push(cur)}cur.a.push((i+1)%n)}
 const fl=[st.l,st.m,st.r];
 for(const r of runs)if(r.f>=0){const d=P([...r.a.map(i=>top[i]),...r.a.slice().reverse().map(i=>bot[i])])+'Z';if(st.l)o.push(E('path',{d,fill:fl[r.f],stroke:fl[r.f],'stroke-width':'.3'}))}
 if(st.t)o.push(E('path',{d:P(top)+'Z',fill:st.t}));
 if(g.bore&&st.h)o.push(E('path',{d:P(g.bore.map(([x,y])=>pr(x,y,z+g.h)))+'Z',fill:st.h}));
 if(g.holes&&st.h)for(const q of g.holes)o.push(E('path',{d:P(q.map(([x,y])=>pr(x,y,z+g.h)))+'Z',fill:st.h}));
 if(st.line){let d=P(top)+'Z';for(const r of runs)if(r.f>=0)d+=P(r.a.map(i=>bot[i]));
  for(let i=0;i<n;i++)if((f[i]<0)!==(f[(i+n-1)%n]<0))d+=P([top[i],bot[i]]);
  for(const q of[g.bore,...(g.holes||[])])if(q)d+=P(q.map(([x,y])=>pr(x,y,z+g.h)))+'Z';
  o.push(E('path',{d,fill:'none',stroke:st.line,'stroke-width':st.lw||1,'stroke-linejoin':'round'}))}
 return o}
// e: 0..1 or fn(part,i)->lift ; style: fn(part,i)->style|null ; x: x-ray, keep hidden geometry
function draw(e,style,x){const lift=(p,i)=>typeof e=='function'?e(p,i):p.l*e;const cv=parts.find(p=>p.n=='Cover'),ci=parts.indexOf(cv),cl=style(cv,ci)?lift(cv,ci):null;
 return parts.flatMap((p,i)=>{const st=style(p,i);if(!st)return[];const dz=lift(p,i);
 const cut=g=>{if(x||cl==null)return g;if(!(p.shaft||p.n=='Screw'))return g;const lo=g.z+dz,hi=lo+g.h,ct=36+cl,cb=10+cl;if(hi<=cb||lo>=ct)return g;return hi<=ct?null:{...g,z:ct-dz,h:hi-ct}};
 return E('g',{opacity:st.op,style:st.blend&&'mix-blend-mode:'+st.blend},p.g.map(cut).filter(Boolean).flatMap(g=>prism(g,dz,st)))})}
return{draw,parts,pr}})();
const INK='#16181A',MAG='#E5007D',PRI='#D9DCD8';
// Mark: three parts on a 64 x 100 grid, 20-unit strokes, 4-unit joints. The key slides in from the right.
const M={base:'M64 100H0V80H44V74H64Z',cap:'M0 0H64V20H20V26H0Z',key:'M0 30H20V40H64V70H44V60H0Z',
 baseS:'M64 100H0V80H42V76H64Z',capS:'M0 0H64V20H22V24H0Z',keyS:'M0 32H22V40H64V68H42V60H0Z'};
const LET={a:'M0 100V0H64V100H44V74H20V100ZM20 20V54H44V20Z',g:'M64 0V20H20V80H44V62H34V43H64V100H0V0Z'};
const mark=(i,k,{small,title='SAGA mark',h}={})=>`<svg viewBox="0 0 64 100" ${h?`height="${h}"`:''} role="img" aria-label="${title}"><path fill="${i}" d="${small?M.baseS:M.base}"/><path fill="${i}" d="${small?M.capS:M.cap}"/><path data-p="key" fill="${k}" d="${small?M.keyS:M.key}"/></svg>`;
const word=(i,k,{h}={})=>`<svg viewBox="0 0 304 100" ${h?`height="${h}"`:''} role="img" aria-label="SAGA"><path fill="${i}" d="${M.base}"/><path fill="${i}" d="${M.cap}"/><path data-p="key" fill="${k}" d="${M.key}"/><g fill="${i}" fill-rule="evenodd"><path transform="translate(80)" d="${LET.a}"/><path transform="translate(160)" d="${LET.g}"/><path transform="translate(240)" d="${LET.a}"/></g></svg>`;
// Build sequence: everything starts as a ghost; each part arrives magenta and turns to ink when the next one lands.
function build(el,{full=true,ink=INK,key=MAG,ghost='#9BA19D',pad=40,onstep=()=>{}}={}){
 const P=[{d:M.base,x:0,f:[0,26]},{d:M.cap,x:0,f:[0,-26]},...(full?[{d:LET.a,x:80,f:[0,26]},{d:LET.g,x:160,f:[0,-26]},{d:LET.a,x:240,f:[0,26]}]:[]),{d:M.key,x:0,f:[44,0]}],N=P.length,W=full?304:64;
 el.replaceChildren(E('svg',{viewBox:`-2 -28 ${W+(full?4:pad+4)} 156`,role:'img','aria-label':`The SAGA ${full?'wordmark':'mark'} being built one part at a time`},[E('g',{fill:'none',stroke:ghost,'stroke-width':1,'fill-rule':'evenodd'},P.map(p=>E('path',{transform:`translate(${p.x})`,d:p.d}))),...P.map(p=>E('path',{'fill-rule':'evenodd',d:p.d}))]));
 const n=[...el.querySelectorAll('svg>path')],g=el.querySelector('g'),e=x=>1-Math.pow(1-x,4);
 // t runs 0..N. Part i travels during [i, i+1).
 const at=t=>{onstep(t);n.forEach((q,i)=>{const u=Math.max(0,Math.min(1,(t-i)*1.25)),k=e(u),p=P[i];q.setAttribute('transform',`translate(${p.x+p.f[0]*(1-k)} ${p.f[1]*(1-k)})`);q.style.opacity=u?Math.min(1,u*5):0;q.setAttribute('fill',i==N-1||t<i+1?key:ink)});g.style.opacity=t>=N?0:1};
 let r=0;const run=(ms=340)=>{cancelAnimationFrame(r);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return at(N);let a=0;const f=m=>{a=a||m;const t=Math.min(N,(m-a)/ms);at(t);if(t<N)r=requestAnimationFrame(f)};at(0);r=requestAnimationFrame(f)};
 at(N);return{at:t=>{cancelAnimationFrame(r);at(t)},run,N}}
const STEPS=[['Set the base down','Recess facing up. Everything else stacks on this plate.','Base plate','BP-01',1],['Press in the bearing','Push the outer ring, not the inner one, until it sits flat.','Bearing','BR-22',1],['Seat the drive gear','Shaft up. It should turn freely before you go on.','Drive gear','DG-18',1],['Lower the cover','The shaft passes through the center hole.','Cover','CV-04',1],['Fix the cover','Start all four by hand, then tighten corner to corner.','M5 × 28 screw','HW-05',4],['Push on the knob','Press straight down until it stops.','Knob','KB-24',1]];
// Step player. later: draw later parts as ghosts (illustrations only).
function player(svg,{dark,later,lift=78}={}){
 const line=dark?'#101112':INK,L=dark?'#7d8588':'#9BA19D',pl=dark?{t:'#c3c8c4',l:'#666c6e',m:'#8f9592',r:'#a9afab',h:'#16181a',line,lw:.8}:{t:'#fff',l:'#8f9692',m:'#c4c9c5',r:'#eceeec',h:INK,line,lw:.8},nw={t:'#FF3D9E',l:'#9C0055',m:'#C4006B',r:MAG,h:'#4a0029',line,lw:.8},gh={line:L,lw:.8};
 let s=1,t=1,raf=0,mode='highlight';const ease=x=>1-Math.pow(1-x,4);
 const sty=p=>{if(mode=='showall')return pl;if(p.s>s)return null;if(p.s==s)return mode=='highlight'?nw:pl;return mode=='isolate'?null:mode=='ghost'?'g':pl};
 const paint=()=>{const up=p=>p.s==s&&mode!='showall'?(1-ease(t))*lift:0,g=ISO.draw(0,p=>sty(p)=='g'||(later&&mode=='highlight'&&p.s>s)?gh:null,1);
  svg.replaceChildren(...g,...ISO.draw(up,p=>{const q=sty(p);return q=='g'?null:q}))};
 const api={go(n,anim=true){s=Math.max(1,Math.min(6,n));cancelAnimationFrame(raf);if(!anim||matchMedia('(prefers-reduced-motion: reduce)').matches){t=1;paint()}else{let a=0;t=0;const f=m=>{a=a||m;t=Math.min(1,(m-a)/480);paint();if(t<1)raf=requestAnimationFrame(f)};paint();raf=requestAnimationFrame(f)}},mode(m){mode=m;t=1;cancelAnimationFrame(raf);paint()},hold(v){t=v;paint()},get step(){return s}};return api}
// Page behaviour. Each block runs only where its markup exists.
{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
// Header wordmark: rebuilds when pointed at.
const lg=$('.brand-link');
if(lg){let b;lg.addEventListener('pointerenter',()=>{
 if(!b){const h=document.createElement('span');b=build(h);h.firstChild.setAttribute('viewBox','0 0 304 100');h.firstChild.setAttribute('aria-hidden','true');lg.replaceChildren(h)}
 b.run(150)})}
// Home: one part per step.
const stage=$('[data-stage]');
if(stage){const P=player($('svg',stage),{later:1}),B=$$('[data-step]');
 const show=s=>{const q=STEPS[s-1];$('#st-t').textContent=q[0];$('#st-d').textContent=q[1];$('#st-n').textContent=q[4]+' × '+q[2];$('#st-c').textContent=q[3];$('#st-k').textContent=s;
  B.forEach((b,i)=>{b.className=i<s-1?'done':'';if(i==s-1)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})};
 B.forEach((b,i)=>b.addEventListener('click',()=>{P.go(i+1);show(i+1)}));P.go(3,false);P.hold(.16)}
// Blender: view modes on the sample assembly.
const vm=$('[data-modes]');
if(vm){const P=player($('svg',vm));P.go(3,false);P.mode('highlight');
 const B=$$('button',vm);B.forEach(b=>b.addEventListener('click',()=>{P.mode(b.value);B.forEach(x=>x.setAttribute('aria-pressed',x==b))}))}
// Brand book: scrub the wordmark, step the sample.
const bb=$('#build');
if(bb){const t=$('#build-t'),B=build(bb,{onstep:v=>t.value=v});t.addEventListener('input',()=>B.at(+t.value));$('#build-go').addEventListener('click',()=>B.run())}
const sm=$('[data-sample]');
if(sm){const P=player($('svg',sm),{dark:1,later:1});P.go(3,false);P.hold(.16);const sq=$('.seq',sm);
 $('button',sm).addEventListener('click',()=>{P.go(P.step%6+1);sq.setAttribute('aria-label',`Step ${P.step} of 6`);$$('i',sq).forEach((e,i)=>e.className=i<P.step-1?'p':i==P.step-1?'n':'')})}
// Guides: the side menu is the sequence bar.
const rail=$('.rail .secs');
if(rail){const L=$$('a',rail),H=L.map(a=>document.getElementById(a.hash.slice(1))),sq=rail.classList.contains('sequence');
 const mark=()=>{const end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;let n=0;
  H.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<innerHeight*.3)n=i});if(end&&sq)n=L.length-1;
  L.forEach((a,i)=>{a.classList.toggle('done',sq&&i<n);if(i==n)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};
 let w=0;addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(()=>{w=0;mark()})},{passive:true});addEventListener('resize',mark);mark()}
// Help: filter the list of problems as you type.
const q=$('#help-q');
if(q){$('.ask').hidden=false;q.addEventListener('input',()=>{const w=q.value.trim().toLowerCase();let any=0;
 $$('.grp').forEach(g=>{let n=0;$$('li',g).forEach(l=>{const on=(l.textContent+' '+(l.dataset.k||'')).toLowerCase().includes(w);l.hidden=!on;n+=on});g.hidden=!n;any+=n});
 $('#help-none').hidden=any>0})}
}
