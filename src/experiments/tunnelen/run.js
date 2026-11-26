import { makeFFT } from '../../engine/fft.js';
import { hueCol } from '../../lib/colors.js';
import { reduce, nl, setV, fitCanvas } from '../../lib/helpers.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: tunnelen. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver, predictWire, showVerdict } = scope;
let SIG=4,X0=-20;const M=1024,DX=0.1,XL=-M/2*DX,DT=0.02,SPF=6,GAP=2.6,VX=[-25,25],EM=4.5;
const fft=makeFFT(M),re=new Float64Array(M),im=new Float64Array(M),PC=new Float64Array(M),PS=new Float64Array(M),KC=new Float64Array(M),KS=new Float64Array(M),V=new Float64Array(M);
for(let i=0;i<M;i++){const k=2*Math.PI*(i<M/2?i:i-M)/(M*DX),p=-k*k/2*DT;KC[i]=Math.cos(p)/M;KS[i]=Math.sin(p)/M}
let E=1.5,V0=2,A=1.2,dbl=false,t=0,playing=true,Tmax=0,amp0=1,den0=1,pred=null,vdone=false,runs=0,wait=0,xa=0,xb=0.8;
const xAt=i=>XL+i*DX;
function segs(){return dbl?[[-GAP/2-A,-GAP/2],[GAP/2,GAP/2+A]]:[[0,A]]}
function setup(){SIG=dbl?8:4;X0=dbl?-30:-20;const sg=segs();xa=sg[0][0];xb=sg[sg.length-1][1];const Bd=100;
  for(let i=0;i<M;i++){const x=xAt(i);let v=0;for(const [a,b] of sg)if(x>=a&&x<b)v=V0;V[i]=v;
    const d=Math.min(i,M-1-i);const ab=d<Bd?Math.exp(-2*(((Bd-d)/Bd)**2)*DT):1;PC[i]=Math.cos(-v*DT/2)*ab;PS[i]=Math.sin(-v*DT/2)*ab}}
function launch(){t=0;Tmax=0;wait=0;const k=Math.sqrt(2*E);let n=0;
  for(let i=0;i<M;i++){const x=xAt(i),g=Math.exp(-((x-X0)**2)/(4*SIG*SIG));re[i]=g*Math.cos(k*x);im[i]=g*Math.sin(k*x);n+=g*g}
  n=Math.sqrt(n*DX);amp0=0;for(let i=0;i<M;i++){re[i]/=n;im[i]/=n;const a=Math.hypot(re[i],im[i]);if(a>amp0)amp0=a}den0=amp0*amp0}
function step(){for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*PC[i]-b*PS[i];im[i]=a*PS[i]+b*PC[i]}
  fft(re,im,false);for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*KC[i]-b*KS[i];im[i]=a*KS[i]+b*KC[i]}
  fft(re,im,true);for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*PC[i]-b*PS[i];im[i]=a*PS[i]+b*PC[i]}t+=DT}
function parts(){let L=0,R=0;for(let i=0;i<M;i++){const x=xAt(i),d=(re[i]*re[i]+im[i]*im[i])*DX;if(x<xa)L+=d;else if(x>=xb)R+=d}return[L,R]}
/* transfer matrix */
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],cd=(a,b)=>{const q=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/q,(a[1]*b[0]-a[0]*b[1])/q]},ca=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cx=z=>{const m=Math.exp(z[0]);return[m*Math.cos(z[1]),m*Math.sin(z[1])]};
function mm(P,Q){return[[ca(cm(P[0][0],Q[0][0]),cm(P[0][1],Q[1][0])),ca(cm(P[0][0],Q[0][1]),cm(P[0][1],Q[1][1]))],[ca(cm(P[1][0],Q[0][0]),cm(P[1][1],Q[1][0])),ca(cm(P[1][0],Q[0][1]),cm(P[1][1],Q[1][1]))]]}
function Tof(e,sg,v0){const xs=[],vs=[0];for(const [a,b] of sg){xs.push(a,b);vs.push(v0,0)}
  const kk=vs.map(v=>{const d=e-v;return Math.abs(d)<1e-9?[1e-5,0]:d>0?[Math.sqrt(2*d),0]:[0,Math.sqrt(-2*d)]});
  let Mt=[[[1,0],[0,0]],[[0,0],[1,0]]];
  xs.forEach((x,j)=>{const k1=kk[j],k2=kk[j+1],e1=cx([-k1[1]*x,k1[0]*x]),e2=cx([-k2[1]*x,k2[0]*x]),ik1=[-k1[1],k1[0]],ik2=[-k2[1],k2[0]];
    const D=[[e1,cd([1,0],e1)],[cm(ik1,e1),cd([-ik1[0],-ik1[1]],e1)]];
    const Di=[[cd([.5,0],e2),cd([.5,0],cm(ik2,e2))],[cm([.5,0],e2),cd(cm([-.5,0],e2),ik2)]];
    Mt=mm(Di,mm(D,Mt))});
  const m22=Mt[1][1];return 1/(m22[0]*m22[0]+m22[1]*m22[1])}
/* canvas */
const cv=$('tc'),ctx=cv.getContext('2d');let dpr=1;
function size(){dpr=fitCanvas(cv);draw();graph();stm(0)}
function draw(){const W=cv.width,H=cv.height;if(W<10)return;ctx.fillStyle='#06070a';ctx.fillRect(0,0,W,H);
  const l=10*dpr,r=10*dpr,tp=14*dpr,bt=H-26*dpr,X=x=>l+(x-VX[0])/(VX[1]-VX[0])*(W-l-r),Y=e=>bt-(e/EM)*(bt-tp);
  for(const [a,b] of segs()){ctx.fillStyle='#3a3f4e';ctx.fillRect(X(a),Y(V0),X(b)-X(a),bt-Y(V0));ctx.fillStyle='#5a6072';ctx.fillRect(X(a),Y(V0),X(b)-X(a),2*dpr)}
  const sc=(bt-tp)*0.34/den0;
  for(let px=0;px<W-l-r;px+=Math.max(1,dpr)){const x=VX[0]+px/(W-l-r)*(VX[1]-VX[0]),i=Math.round((x-XL)/DX),d=re[i]*re[i]+im[i]*im[i];if(d*sc<0.5)continue;
    ctx.fillStyle=hueCol(Math.atan2(im[i],re[i]));ctx.globalAlpha=.75;ctx.fillRect(l+px,bt-Math.min(bt-tp,d*sc),Math.max(1,dpr),Math.min(bt-tp,d*sc))}
  ctx.globalAlpha=1;const ey=Y(E);ctx.setLineDash([5*dpr,5*dpr]);ctx.strokeStyle='#ffb39c';ctx.lineWidth=1.5*dpr;ctx.beginPath();ctx.moveTo(l,ey);ctx.lineTo(W-r,ey);ctx.stroke();ctx.setLineDash([]);
  const as=(bt-tp)*0.16/amp0;ctx.strokeStyle='#ff4b4b';ctx.lineWidth=2*dpr;ctx.beginPath();
  for(let px=0;px<=W-l-r;px+=Math.max(1,dpr)){const x=VX[0]+px/(W-l-r)*(VX[1]-VX[0]),i=Math.round((x-XL)/DX),y=ey-re[i]*as;px?ctx.lineTo(l+px,y):ctx.moveTo(l+px,y)}ctx.stroke();
  ctx.strokeStyle='#272b36';ctx.lineWidth=1*dpr;ctx.beginPath();ctx.moveTo(l,bt);ctx.lineTo(W-r,bt);ctx.stroke();
  ctx.font=`600 ${12*dpr}px Inter,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
  const tag=(s,x,y,bg)=>{const w=ctx.measureText(s).width+12*dpr;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x-w/2,y-10*dpr,w,20*dpr,6*dpr);ctx.fill();ctx.fillStyle='#0b0c11';ctx.fillText(s,x,y)};
  const below=E<V0;tag(below?'E < V':'E > V',(X(xa)+X(xb))/2,Math.max(tp+12*dpr,Y(V0)-16*dpr),below?'#9fc3ff':'#ffb39c');
  tag('E > V',X(-17),bt+13*dpr,'#ffb39c');tag('E > V',X(17),bt+13*dpr,'#ffb39c');}
const gs=$('tg');
function graph(){const W=gs.clientWidth,H=gs.clientHeight;if(!W)return;const l=46,r=14,tp=18,b=40,X=e=>l+e/4.2*(W-l-r),Y=v=>tp+(1-v)*(H-tp-b);let s='';
  for(const v of [0,0.25,0.5,0.75,1])s+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#272b36"/><text x="${l-8}" y="${Y(v)+4}" text-anchor="end" font-size="13" fill="#a4aab7">${Math.round(v*100)}%</text>`;
  for(let e=0;e<=4;e++)s+=`<text x="${X(e)}" y="${H-b+20}" text-anchor="middle" font-size="13" fill="#a4aab7">${e}</text>`;
  s+=`<text x="${(l+W-r)/2}" y="${H-4}" text-anchor="middle" font-size="13" fill="#a4aab7">energie van het elektron</text>`;
  s+=`<rect x="${l}" y="${tp}" width="${Math.max(0,X(V0)-l)}" height="${H-tp-b}" fill="#9fc3ff" opacity=".06"/><line x1="${X(V0)}" x2="${X(V0)}" y1="${tp}" y2="${H-b}" stroke="#9fc3ff" stroke-dasharray="4 4"/>`;
  s+=`<text x="${Math.min(X(V0)+6,W-r-80)}" y="${tp+14}" font-size="13" fill="#9fc3ff" style="paint-order:stroke;stroke:#101219;stroke-width:4px">hoogte muur</text>`;
  let d='',sg=segs();for(let k=0;k<=400;k++){const e=0.01+4.19*k/400;d+=(k?'L':'M')+X(e).toFixed(1)+' '+Y(Math.min(1,Tof(e,sg,V0))).toFixed(1)}
  s+=`<path d="${d}" fill="none" stroke="#5cc8ff" stroke-width="2.5"/>`;
  const te=Tof(E,sg,V0);s+=`<circle cx="${X(E)}" cy="${Y(te)}" r="7" fill="#ff7a59" stroke="#101219" stroke-width="2"/><text x="${X(E)+(X(E)>W*0.7?-12:12)}" y="${Y(te)-12}" text-anchor="${X(E)>W*0.7?'end':'start'}" font-size="14" font-weight="600" fill="#eef0f5" style="paint-order:stroke;stroke:#101219;stroke-width:4px">${nl(te*100,1)}%</text>`;
  gs.innerHTML=s}
/* STM */
const ss=$('ss');let tipX=0.1,dir=1,trace=[],sD=0.6;
const hS=x=>{let h=0;for(let k=0;k<9;k++){const c=0.06+k*0.11;h+=0.08*Math.exp(-((x-c)**2)/(2*0.028**2))}return h};
function stm(dt){const W=ss.clientWidth,H=ss.clientHeight;if(!W)return;tipX+=dir*dt*0.12;if(tipX>0.96){dir=-1;trace=[]}if(tipX<0.04){dir=1;trace=[]}
  const I=Math.exp(-2*10*(sD-hS(tipX)));trace.push([tipX,I]);if(trace.length>400)trace.shift();
  const sy=H*0.52,sc=(H*0.36)/1.2,X=u=>14+u*(W-28);let s='';
  for(let k=0;k<9;k++){const c=0.06+k*0.11;s+=`<circle cx="${X(c)}" cy="${sy+16}" r="${Math.min(26,(W-28)*0.05)}" fill="#ff7a59" opacity=".85"/><circle cx="${X(c)-6}" cy="${sy+10}" r="5" fill="#ffd0c0" opacity=".7"/>`}
  const ty=sy-sD*sc*0.9;s+=`<path d="M${X(tipX)} ${ty}L${X(tipX)-16} ${ty-60}L${X(tipX)+16} ${ty-60}Z" fill="#c9ced9"/>`;
  const gl=Math.min(1,I/Math.exp(-2*10*(0.6-0.08)));s+=`<line x1="${X(tipX)}" y1="${ty}" x2="${X(tipX)}" y2="${sy+16-Math.min(26,(W-28)*0.05)}" stroke="#ffd36e" stroke-width="3" stroke-dasharray="2 4" opacity="${(0.15+0.85*gl).toFixed(2)}"/>`;
  const by=H-14,bh=H*0.26,Imax=Math.exp(-2*10*(sD-0.08));let p='';trace.forEach(([u,i],k)=>{p+=(k?'L':'M')+X(u).toFixed(1)+' '+(by-Math.min(1,i/Imax)*bh).toFixed(1)});
  s+=`<line x1="14" x2="${W-14}" y1="${by}" y2="${by}" stroke="#272b36"/><path d="${p}" fill="none" stroke="#5cc8ff" stroke-width="2"/><text x="14" y="${by-bh-6}" font-size="13" fill="#a4aab7">tunnelstroom terwijl de naald beweegt</text>`;
  ss.innerHTML=s}
function readouts(){$('tvE').textContent=nl(E);$('tvV').textContent=nl(V0);$('tvA').textContent=nl(A,1);for(const id of ['tE','tV','tA','sD'])setV($(id));
  $('svD').textContent=nl(sD)+' nm · stroom ×'+Math.round(Math.exp(-2*10*(sD-1))).toLocaleString('nl-NL')+' t.o.v. 1 nm';$('tPlay').textContent=playing?'Pauze':'Start'}
function restart(){setup();launch();readouts();graph();draw()}
let fc=0;
function frame(vis){if(!vis)return;
  if(playing){for(let s=0;s<SPF;s++)step();const [L,R]=parts();if(R>Tmax)Tmax=R;
    $('tT').textContent=nl(Tmax*100,1)+'%';$('tR').textContent=t>(-X0+SIG*3)/Math.sqrt(2*E)+6?nl(Math.max(0,100-Tmax*100),1)+'%':'—';
    if(t>(30-X0)/Math.max(0.8,Math.sqrt(2*E))+(dbl?25:0)){wait++;if(wait>50){launch();runs++}}}
  if(pred&&!vdone&&runs>=1){vdone=true;const r={soms:['Precies','Een deel van de golf komt erdoor, ook al is de energie lager dan de muur. Maak de muur dikker en kijk hoe snel dat deel kleiner wordt.'],
    terug:['Nee, er lekt iets door','Een knikker kaatst altijd terug, maar een golf wordt in de muur niet meteen nul. Is de muur dun genoeg, dan komt er een stukje aan de andere kant uit.'],
    altijd:['Niet altijd','Het meeste kaatst juist terug. Alleen een klein deel tunnelt erdoor, en dat deel wordt razendsnel kleiner als de muur dikker wordt.']}[pred];showVerdict('tverdict',r[0],r[1])}
  draw();if(!reduce)stm(0.12);fc++}
predictWire('#tpredict','#tctrl',v=>{pred=v;E=1.5;V0=2;A=1.2;$('tE').value=E;$('tV').value=V0;$('tA').value=A;restart();size()});
listen($('tGo'),'click',()=>{launch();playing=true;readouts()});
listen($('tPlay'),'click',()=>{playing=!playing;readouts()});
listen($('tE'),'input',e=>{E=+e.target.value;restart()});
listen($('tV'),'input',e=>{V0=+e.target.value;restart()});
listen($('tA'),'input',e=>{A=+e.target.value;restart()});
listen($('tDbl'),'change',e=>{dbl=e.target.checked;if(dbl){A=0.8;$('tA').value=A;let bE=E,bT=0;for(let x=0.2;x<Math.min(V0,4);x+=0.002){const T=Tof(x,segs(),V0);if(T>bT){bT=T;bE=x}}E=Math.round(bE*100)/100;$('tE').value=E}restart()});
listen($('sD'),'input',e=>{sD=+e.target.value;readouts()});
setup();launch();readouts();
const ro=resizeObserver(size);ro.observe($('tfw'));ro.observe($('tgf'));ro.observe($('sfw'));
return { frame, size, destroy: scope.destroy };
}
