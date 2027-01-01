/* SAGA scroll assembly (home page): the S folds into the assembly symbol and the key seats last.
   Progress comes only from the scroll position, so it runs backwards too. Plain script, no dependencies.
   Without this script, or with reduced motion, the section shows the finished symbol standing still. */
(()=>{
const sec=document.querySelector('[data-fold]');if(!sec)return;
const NS='http://www.w3.org/2000/svg',svg=sec.querySelector('.fold-art'),still=matchMedia('(prefers-reduced-motion: reduce)');
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const mix=(a,b,t)=>a+(b-a)*t,clamp=v=>Math.max(0,Math.min(1,v));
// Eased progress of one move that runs from a to b on the 0..1 timeline.
const go=(t,a,b)=>{const u=clamp((t-a)/(b-a));return u<.5?4*u*u*u:1-Math.pow(2-2*u,3)/2};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
// Colors of the approved symbol: top, left (+y) and right (+x) faces, then the open seat.
const INK=rgb('#16181A'),TOP=rgb('#5B6265'),RIGHT=rgb('#34393B'),WALL_L=rgb('#8A908C'),WALL_R=rgb('#A9AFAB'),FLOOR=rgb('#C9CDC9');
const MAG=rgb('#E5007D'),KTOP=rgb('#FF3D9E'),KLEFT=rgb('#B30062');

/* One unit is a third of the S's width (64 / 3 on the mark's grid). x runs right, y towards the viewer, z up.
   The S starts flat on x -1..2. The finished block fills 0..2 on every axis, with its seat at x and y 1..2, z 1..2. */
const U=64/3,px=v=>v/U;
const turnZ=(a,x,y)=>([p,q,r])=>{const c=Math.cos(a),s=Math.sin(a),u=p-x,v=q-y;return[x+u*c+v*s,y-u*s+v*c,r]};
const turnX=(a,y,z)=>([p,q,r])=>{const c=Math.cos(a),s=Math.sin(a),u=q-y,v=r-z;return[p,y+u*c+v*s,z-u*s+v*c]};

const capAt=t=>mix(px(80),1,go(t,.5,.7));
function scene(t,reach){
 const size=go(t,.24,.5),h=mix(px(20),1,size),w=mix(px(20),1,size),seat=go(t,.6,.74);
 const foldB=go(t,.26,.46)*Math.PI,foldC=go(t,.31,.51)*Math.PI,flap=go(t,.36,.57),capZ=capAt(t);
 const B=[],add=(a,b,f,o)=>{if(b.every((v,i)=>v-a[i]>1e-4))B.push({a,b,f:f||(p=>p),...o})};
 // Base: a bar of three. Its left third folds over to the front, and so does its stub, growing into the block under the seat.
 add([0,0,0],[1,1,h]);add([1,0,0],[2,1,h]);
 add([-1,0,0],[0,1,h],turnZ(foldB,0,1));
 add([2-w,0,h],[2,1,h+mix(px(6),1,flap)],turnX(flap*Math.PI,1,h),{wall:{'-z':FLOOR},seat,hole:seat});
 // Cap: the same bar and the same fold. Its stub draws in, then the cap comes down onto the base.
 const c=turnZ(foldC,0,1);
 add([0,0,capZ],[1,1,capZ+h]);add([1,0,capZ],[2,1,capZ+h],0,{wall:{'+y':WALL_L},seat});
 add([-1,0,capZ],[0,1,capZ+h],c,{wall:{'-x':WALL_R},seat});
 add([-1,0,capZ-px(6)*(1-go(t,.24,.33))],[-1+w,1,capZ],c);
 // Key: slides out, closes up into one block, waits above the seat and goes in last.
 const close=go(t,.2,.38),over=go(t,.34,.54),lift=mix(mix(1.9,.8,go(t,.68,.81)),0,go(t,.87,.97));
 const dx=reach*(go(t,.12,.28)-go(t,.5,.66)),y=over,z=mix(px(40),1+lift,go(t,.26,.42)),k={key:go(t,.24,.6)};
 const l=mix(-1,1,close)+dx,r=2+dx,peg=mix(px(10),Math.min(.34,lift),close);
 add([l,y,z],[r,y+1,z+mix(px(20),1,close)],0,k);
 add([l,y,z+px(20)],[l+px(20),y+1,z+px(20)+px(10)*(1-go(t,.18,.26))],0,k);
 add([mix(2-px(20),1.27,close)+dx,mix(0,.27,close)+y,z-peg],[mix(2,1.73,close)+dx,mix(1,.73,close)+y,z],0,k);
 return B}

const AX=['x','y','z'],sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function solid(b){
 const at=(i,j,k)=>b.f([i?b.b[0]:b.a[0],j?b.b[1]:b.a[1],k?b.b[2]:b.a[2]]);
 const o=at(0,0,0);b.v=[];for(let i=0;i<8;i++)b.v.push(at(i&1,i&2,i&4));
 const e=[1,2,4].map(i=>{const d=sub(b.v[i],o),n=Math.hypot(...d);return d.map(v=>v/n)});
 b.faces=[];for(let a=0;a<3;a++)for(const s of[0,1]){const m=1<<a,p=1<<(a+1)%3,q=1<<(a+2)%3,g=s?m:0;
  b.faces.push({id:(s?'+':'-')+AX[a],n:e[a].map(v=>s?v:-v),p:[g,g|p,g|p|q,g|q].map(i=>b.v[i])})}
 return b}
// Painter's order. The blocks never overlap, so a face of one that has the other wholly outside it settles which is nearer.
function order(B,eye){
 const E=1e-3,nearer=(a,b)=>{for(const[p,q,s]of[[a,b,-1],[b,a,1]])for(const f of p.faces){const g=dot(f.n,eye);
  if(Math.abs(g)>1e-3&&q.v.every(v=>dot(f.n,sub(v,f.p[0]))>-E))return g>0?s:-s}return 0};
 const left=B.slice(),out=[];
 while(left.length){let i=left.findIndex(a=>left.every(b=>a===b||nearer(a,b)<=0));if(i<0)i=0;out.push(left.splice(i,1)[0])}
 return out}
// A face pressed against another block is never seen. Leaving it out keeps joined blocks free of hairlines.
const covered=(f,b,B)=>B.some(q=>q!==b&&f.p.every(p=>q.faces.every(g=>dot(g.n,sub(p,g.p[0]))<1e-3)));
function tint(f,b){
 const[x,y,z]=f.n.map(v=>v>0?v*v:0),rest=Math.max(0,1-x-y-z),K=b.key!=null;
 const X=K?MAG:RIGHT,Y=K?blend(MAG,KLEFT,b.key):INK,Z=K?KTOP:TOP;
 let c=[0,1,2].map(i=>X[i]*x+(Y[i])*(y+rest)+Z[i]*z);
 if(b.wall&&b.wall[f.id])c=blend(c,b.wall[f.id],b.seat);
 return`rgb(${c.map(Math.round)})`}

// Letters A, G, A leave by dropping behind the baseline.
const LET=['M0 100V0H64V100H44V74H20V100ZM20 20V54H44V20Z','M64 0V20H20V80H44V62H34V43H64V100H0V0Z'];
let word,letters,art,pool=[],W=1,H=1,cur=-1,want=0,raf=0,last=0,seen=false;
function setup(){
 const c=el('clipPath',{id:'fold-line'},el('defs',{},svg));el('rect',{x:0,y:-1,width:310,height:101.5},c);
 word=el('g',{fill:'#16181A','fill-rule':'evenodd'},svg);const g=el('g',{'clip-path':'url(#fold-line)'},word);
 letters=[0,1,0].map(i=>el('path',{d:LET[i]},g));art=el('g',{'stroke-width':.014,'stroke-linejoin':'round'},svg)}
function paint(t){
 // Camera: straight on, then round and up to the symbol's isometric view.
 const cam=go(t,.22,.66),th=cam*Math.PI/4,ph=cam*Math.asin(1/Math.sqrt(3)),sc=mix(1,Math.sqrt(1.5),cam);
 const ct=Math.cos(th),st=Math.sin(th),cp=Math.cos(ph),sp=Math.sin(ph),eye=[st*cp,ct*cp,sp];
 const out=go(t,.03,.17),pull=go(t,.24,.4)-go(t,.56,.74),zoom=mix(Math.min(1,W*.9/(304/U)),1,out)*(1-.14*pull)*(1+.14*go(t,.66,.82));
 const flat=([x,y,z])=>[(x*ct-y*st)*sc,((y*ct+x*st)*sp-z*cp)*sc];
 // What sits in the middle of the view: the whole word, then the S, then the block.
 const mid=flat([1,1,(capAt(t)+1)/2]),cx=mix(mix(152/U-1,.5,out),mid[0],cam),cy=mix(-50/U,mid[1],cam);
 const P=p=>{const[a,b]=flat(p);return((a-cx)*zoom).toFixed(3)+' '+((b-cy)*zoom).toFixed(3)};
 const path=q=>'M'+q.map(P).join('L')+'Z';let n=0;
 const put=(d,c)=>{const e=pool[n]||(pool[n]=el('path',{},art));n++;e.setAttribute('d',d);e.setAttribute('fill',c);e.setAttribute('stroke',c);e.removeAttribute('display')};
 const B=scene(t,Math.max(.4,Math.min(2.2,W/2-1.7))).map(solid);
 for(const b of order(B,eye))for(const f of b.faces)if(dot(f.n,eye)>1e-3&&!covered(f,b,B)){
  put(path(f.p),tint(f,b));
  if(b.hole&&f.id=='-z'){const m=[0,1,2].map(i=>(f.p[0][i]+f.p[2][i])/2);put(path(f.p.map(p=>m.map((v,i)=>mix(v,p[i],.46*b.hole)))),'#16181A')}}
 for(let i=n;i<pool.length;i++)pool[i].setAttribute('display','none');
 const k=zoom/U;word.setAttribute('transform',`translate(${(-1-cx)*zoom} ${(-100/U-cy)*zoom}) scale(${k})`);
 letters.forEach((e,i)=>e.setAttribute('transform',`translate(${80*(i+1)} ${102*go(t,.03+.025*(2-i),.11+.025*(2-i))})`));
 word.setAttribute('display',out<1?'inline':'none')}

// The section is at most one screen tall and isn't pinned. The fold runs while it rises into view and ends before it leaves.
const read=()=>{const top=sec.getBoundingClientRect().top,from=Math.min(innerHeight*.48,top+scrollY);want=clamp((from-top)/(from+innerHeight*.14))};
// A short glide evens out wheel steps. It always ends exactly where the scroll position says.
const tick=now=>{const dt=Math.min(50,now-last);last=now;cur=Math.abs(want-cur)<4e-4?want:want+(cur-want)*Math.exp(-dt/70);paint(cur);raf=seen&&cur!==want?requestAnimationFrame(tick):0};
const wake=()=>{read();if(!raf&&seen&&cur!==want){last=performance.now();raf=requestAnimationFrame(tick)}};
const fit=()=>{if(!sec.classList.contains('live'))return;const r=svg.getBoundingClientRect(),a=r.width/r.height;H=Math.max(6.4,6.2/a);W=H*a;svg.setAttribute('viewBox',`${-W/2} ${-H/2} ${W} ${H}`);read();cur=want;paint(cur)};
const mode=()=>{sec.classList.toggle('live',!still.matches);if(!still.matches){if(!art)setup();fit()}};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(sec);
addEventListener('scroll',wake,{passive:true});addEventListener('resize',fit);still.addEventListener('change',mode);mode();
})();
