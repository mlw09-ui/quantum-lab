import { reduce, nl, setV } from '../../lib/helpers.js';
import { blochStr, blochDrag } from '../../lib/bloch.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: qubit. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver, predictWire, showVerdict } = scope;
const svg=$('qbs'),view={yaw:0.55,pitch:0.32},R2=Math.SQRT1_2;
let st=[1,0,0,0],queue=[],trail=[],axis=null,hist=[0,0],circ=[],undo=[],rAx='x',rAng=45,pred=null,vdone=false,dirty=true,flash=0;
const GATES={X:[[1,0,0],180],Y:[[0,1,0],180],Z:[[0,0,1],180],H:[[R2,0,R2],180],S:[[0,0,1],90],T:[[0,0,1],45]};
const CH=[['Breng de pijl naar |1⟩',[0,0,-1]],['Naar + (evenaar, vooraan)',[1,0,0]],['Naar −i',[0,-1,0]],['Een toestand met precies 25% kans op 1',null],['Naar − met maximaal twee poorten',[-1,0,0]]];
let done=CH.map(()=>false);
function bloch(s){const [ar,ai,br,bi]=s;return[2*(ar*br+ai*bi),2*(ar*bi-ai*br),ar*ar+ai*ai-br*br-bi*bi]}
function rot(s,n,a){const c=Math.cos(a/2),q=Math.sin(a/2),[ar,ai,br,bi]=s,[nx,ny,nz]=n;
  const u00=[c,-q*nz],u01=[-q*ny,-q*nx],u10=[q*ny,-q*nx],u11=[c,q*nz];
  const m=(u,r,i)=>[u[0]*r-u[1]*i,u[0]*i+u[1]*r];const a1=m(u00,ar,ai),a2=m(u01,br,bi),b1=m(u10,ar,ai),b2=m(u11,br,bi);
  return[a1[0]+a2[0],a1[1]+a2[1],b1[0]+b2[0],b1[1]+b2[1]]}
function push(name,n,deg){undo.push({st:st.slice(),circ:circ.slice()});queue.push({n,a:deg*Math.PI/180,left:deg*Math.PI/180});circ.push(name);ui()}
function measure(){const p0=st[0]**2+st[1]**2,r=Math.random()<p0?0:1;hist[r]++;undo.push({st:st.slice(),circ:circ.slice()});queue=[];st=r?[0,0,1,0]:[1,0,0,0];circ.push('meet→'+r);flash=1;trail=[];axis=null;ui();
  $('qhist').textContent=`Gemeten: ${r}. Alle metingen tot nu: ${hist[0]} keer 0, ${hist[1]} keer 1.`}
function fmt(r,i){const a=Math.abs(r)<0.005?0:r,b=Math.abs(i)<0.005?0:i;if(!b)return nl(a);if(!a)return nl(b)+'i';return`(${nl(a)} ${b<0?'−':'+'} ${nl(Math.abs(b))}i)`}
function ui(){const p0=st[0]**2+st[1]**2;$('qp0').textContent=Math.round(p0*100)+'%';$('qp1').textContent=Math.round((1-p0)*100)+'%';$('qb0').style.width=p0*100+'%';$('qb1').style.width=(1-p0)*100+'%';
  let [ar,ai,br,bi]=st;const ph=Math.atan2(ai,ar);if(Math.hypot(ar,ai)>1e-6){const c=Math.cos(-ph),s=Math.sin(-ph);[ar,ai]=[ar*c-ai*s,ar*s+ai*c];[br,bi]=[br*c-bi*s,br*s+bi*c]}
  $('qstate').textContent=`|ψ⟩ = ${fmt(ar,ai)} |0⟩ + ${fmt(br,bi)} |1⟩`;
  $('qcirc').innerHTML='<span class="wire">|0⟩</span>'+circ.slice(-14).map(g=>`<span class="g${g.startsWith('meet')?' m':''}">${g}</span>`).join('');
  $('qvR').textContent=rAng+'°';setV($('qR'));for(const b of $('qax').children)b.classList.toggle('on',b.dataset.a===rAx);
  const v=bloch(st);CH.forEach(([t,tg],i)=>{if(done[i]||queue.length)return;let ok=false;
    if(tg)ok=Math.hypot(v[0]-tg[0],v[1]-tg[1],v[2]-tg[2])<0.06;else ok=Math.abs((1-p0)-0.25)<0.015;
    if(i===4)ok=ok&&circ.length<=2&&!circ.some(g=>g.startsWith('meet'));if(ok)done[i]=true});
  $('qch').innerHTML=CH.map(([t],i)=>`<li class="${done[i]?'ok':''}"><i>${done[i]?'✓':''}</i>${t}</li>`).join('');dirty=true}
function draw(){const W=svg.clientWidth;if(!W)return;svg.innerHTML=blochStr(W,view,bloch(st),{id:'q',axis,trail,col:flash>0?'#ffd36e':'#ff7a59'});dirty=false}
blochDrag(svg,view,draw,listen);
function size(){draw()}
function frame(vis){if(!vis)return;flash=Math.max(0,flash-0.04);
  if(queue.length){const q=queue[0],d=Math.sign(q.left)*Math.min(Math.abs(q.left),reduce?Math.abs(q.left):0.07);st=rot(st,q.n,d);q.left-=d;axis=q.n;trail.push(bloch(st));if(trail.length>60)trail.shift();
    if(Math.abs(q.left)<1e-9){queue.shift();if(!queue.length)ui()}dirty=true}
  if(pred&&!vdone&&circ.length>=2&&circ[0]==='H'&&circ[1]==='H'&&!queue.length){vdone=true;const r={
    '0':['Precies','Twee keer H is weer |0⟩. De eerste H zet de pijl op de evenaar, de tweede draait hem terug. Dit is interferentie: de twee wegen naar |1⟩ doven elkaar uit.'],
    '1':['Nee, terug bij 0','H is geen kwartslag om een vaste as, maar een halve slag om de as tussen X en Z. Twee keer een halve slag is een hele slag: terug bij |0⟩.'],
    'eq':['Nee, terug bij 0','De superpositie verdwijnt weer. De twee wegen naar |1⟩ doven elkaar uit, dus je komt met 100% zekerheid bij |0⟩ uit.']}[pred];showVerdict('qverdict',r[0],r[1])}
  if(dirty||flash>0)draw()}
$('qgates').innerHTML=Object.keys(GATES).map(g=>`<button class="b gate" data-g="${g}">${g}</button>`).join('');
for(const b of $('qgates').children)listen(b,'click',()=>{const [n,a]=GATES[b.dataset.g];push(b.dataset.g,n,a)});
for(const b of $('qax').children)listen(b,'click',()=>{rAx=b.dataset.a;ui()});
listen($('qR'),'input',e=>{rAng=+e.target.value;ui()});
listen($('qRot'),'click',()=>{const n=rAx==='x'?[1,0,0]:rAx==='y'?[0,1,0]:[0,0,1];push('R'+rAx+'('+rAng+'°)',n,rAng)});
listen($('qM'),'click',measure);
listen($('qM100'),'click',()=>{const p0=st[0]**2+st[1]**2;let a=0;for(let i=0;i<100;i++)if(Math.random()<p0)a++;hist[0]+=a;hist[1]+=100-a;$('qhist').textContent=`100 kopieën gemeten: ${a} keer 0, ${100-a} keer 1. De pijl zelf blijft staan, want we maten kopieën.`});
listen($('qUndo'),'click',()=>{const u=undo.pop();if(!u)return;queue=[];st=u.st;circ=u.circ;trail=[];axis=null;ui()});
listen($('qReset'),'click',()=>{queue=[];st=[1,0,0,0];circ=[];undo=[];trail=[];axis=null;hist=[0,0];$('qhist').textContent='';ui()});
predictWire('#qpredict','#qctrl',v=>{pred=v;st=[1,0,0,0];circ=[];push('H',GATES.H[0],180);push('H',GATES.H[0],180);size()});
ui();const ro=resizeObserver(size);ro.observe($('qbf'));
return { frame, size, destroy: scope.destroy };
}
