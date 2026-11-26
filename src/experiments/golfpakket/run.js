import { makeFFT } from '../../engine/fft.js';
import { LR, LG, LB } from '../../lib/colors.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: golfpakket. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver } = scope;
const M=512,DX=0.2,XL=-M/2*DX,DT=0.025,SPF=4,OM=0.3,V0B=2.2,WB=0.8,NL=256,DP=Math.PI/(NL*DX);
const fftM=makeFFT(M),fftL=makeFFT(NL);
const VIEW={vrij:[-40,40,-6,6],veer:[-16,16,-6,6],barriere:[-30,30,-6,6]};
const LEV={vrij:[0.5,2,4.5,8,12.5],veer:[0.5,2,4.5,8,12.5],barriere:[0.5,1.2,2.2,3.2,4.5,8,12.5]};
let pot='vrij',sig=1.5,p0=2,cat=false,cloud=true,playing=true,t=0,pred=null,verdictShown=false,predT=0,rcount=0;
const re=new Float64Array(M),im=new Float64Array(M),V=new Float64Array(M),PC=new Float64Array(M),PS=new Float64Array(M);
const KC=new Float64Array(M),KS=new Float64Array(M),KK=new Float64Array(M),fr=new Float64Array(M),fi=new Float64Array(M);
const wr=new Float64Array(NL),wi=new Float64Array(NL);
for(let i=0;i<M;i++){const k=2*Math.PI*(i<M/2?i:i-M)/(M*DX),ph=-k*k/2*DT;KK[i]=k;KC[i]=Math.cos(ph)/M;KS[i]=Math.sin(ph)/M}
let cx=[],cp=[],dens0=1,mom0=1,W0=1;
const xAt=i=>XL+i*DX;
const Vf=x=>pot==='veer'?0.5*OM*OM*x*x:pot==='barriere'?V0B*Math.exp(-x*x/(2*WB*WB)):0;
const dVf=x=>pot==='veer'?OM*OM*x:pot==='barriere'?-V0B*x/(WB*WB)*Math.exp(-x*x/(2*WB*WB)):0;
function setPot(){const Bd=40;
  for(let i=0;i<M;i++){const v=Vf(xAt(i));V[i]=v;let a=1;const d=Math.min(i,M-1-i);
    if(pot!=='veer'&&d<Bd)a=Math.exp(-3*(((Bd-d)/Bd)**2)*DT);
    PC[i]=Math.cos(-v*DT/2)*a;PS[i]=Math.sin(-v*DT/2)*a}}
function gauss(){const u=Math.random()||1e-9,v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function packets(){const c=cat&&pot!=='barriere';
  if(pot==='vrij')return c?[[-14,p0],[14,-p0]]:[[-20,p0]];
  if(pot==='veer')return c?[[-10,p0],[10,-p0]]:[[-10,p0]];
  return[[-15,p0]]}
function init(){
  t=0;re.fill(0);im.fill(0);const pk=packets();
  for(const [x0,q] of pk)for(let i=0;i<M;i++){const x=xAt(i),g=Math.exp(-((x-x0)**2)/(4*sig*sig));re[i]+=g*Math.cos(q*x);im[i]+=g*Math.sin(q*x)}
  let n=0;for(let i=0;i<M;i++)n+=re[i]*re[i]+im[i]*im[i];n=Math.sqrt(n*DX);
  dens0=0;for(let i=0;i<M;i++){re[i]/=n;im[i]/=n;const d=re[i]*re[i]+im[i]*im[i];if(d>dens0)dens0=d}
  mom0=0;const mp=momentum();for(let i=0;i<M;i++)if(mp[i]>mom0)mom0=mp[i];
  W0=1/Math.PI;
  cx=[];cp=[];const n1=Math.round(600/pk.length);
  for(const [x0,q] of pk)for(let k=0;k<n1;k++){cx.push(x0+sig*gauss());cp.push(q+gauss()/(2*sig))}
  rcount=0;
}
function momentum(){for(let i=0;i<M;i++){fr[i]=re[i];fi[i]=im[i]}fftM(fr,fi,false);const out=new Float64Array(M);for(let i=0;i<M;i++)out[i]=fr[i]*fr[i]+fi[i]*fi[i];return out}
function step(){
  for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*PC[i]-b*PS[i];im[i]=a*PS[i]+b*PC[i]}
  fftM(re,im,false);
  for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*KC[i]-b*KS[i];im[i]=a*KS[i]+b*KC[i]}
  fftM(re,im,true);
  for(let i=0;i<M;i++){const a=re[i],b=im[i];re[i]=a*PC[i]-b*PS[i];im[i]=a*PS[i]+b*PC[i]}
  for(let k=0;k<cx.length;k++){cp[k]-=dVf(cx[k])*DT/2;cx[k]+=cp[k]*DT;cp[k]-=dVf(cx[k])*DT/2}
  t+=DT;
}

const cv=$('wc'),ctx=cv.getContext('2d'),off=document.createElement('canvas'),ox=off.getContext('2d');let dpr=1,img=null;
function size(){dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(cv.clientWidth*dpr));cv.height=Math.max(1,Math.round(cv.clientHeight*dpr));draw()}
function wcol(v){if(v>=0){const s=Math.sqrt(Math.min(1,v));
    return s<0.6?[6+(255-6)*s/0.6,7+(122-7)*s/0.6,10+(89-10)*s/0.6]:[255,122+(232-122)*(s-0.6)/0.4,89+(170-89)*(s-0.6)/0.4]}
  const s=Math.sqrt(Math.min(1,-v));return[6+(92-6)*s,7+(200-7)*s,10+(255-10)*s]}
function draw(){
  const W=cv.width,H=cv.height;if(W<10)return;
  const [xa,xb,pa,pb]=VIEW[pot],g=8*dpr,lw=Math.max(30*dpr,W*0.06),sw=Math.max(56*dpr,W*0.17),bh=Math.max(64*dpr,H*0.22);
  const mx=lw,my=g,mw=W-lw-sw-g*2,mh=H-bh-g*3-14*dpr;
  const X=x=>mx+(x-xa)/(xb-xa)*mw,P=p=>my+(pb-p)/(pb-pa)*mh;
  ctx.fillStyle='#06070a';ctx.fillRect(0,0,W,H);
  /* Wigner */
  const i0=Math.max(0,Math.ceil((xa-XL)/DX)),i1=Math.min(M-1,Math.floor((xb-XL)/DX)),st=Math.max(1,Math.ceil((i1-i0)/240)),nc=Math.floor((i1-i0)/st)+1;
  const k0=Math.ceil(-pb/DP),k1=Math.floor(-pa/DP),nr=k1-k0+1;
  if(!img||img.width!==nc||img.height!==nr){off.width=nc;off.height=nr;img=ox.createImageData(nc,nr)}
  const d=img.data;
  for(let c=0;c<nc;c++){const j=i0+c*st;
    for(let m=-NL/2;m<NL/2;m++){const a=j+m,b=j-m,q=(m+NL)%NL;
      if(a<0||a>=M||b<0||b>=M){wr[q]=0;wi[q]=0;continue}
      wr[q]=re[a]*re[b]+im[a]*im[b];wi[q]=re[a]*im[b]-im[a]*re[b]}
    fftL(wr,wi,false);
    for(let r=0;r<nr;r++){const k=k0+r,v=wr[(k+NL)%NL]*DX/Math.PI/W0,col=wcol(v),o=(r*nc+c)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}}
  ox.putImageData(img,0,0);ctx.imageSmoothingEnabled=true;
  const xs0=xAt(i0),xs1=xAt(i0+(nc-1)*st),ps0=-k0*DP,ps1=-k1*DP;
  ctx.drawImage(off,X(xs0),P(ps0),X(xs1)-X(xs0),P(ps1)-P(ps0));
  /* classical orbits */
  ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
  ctx.strokeStyle='rgba(200,206,220,.28)';ctx.lineWidth=1*dpr;
  for(const E of LEV[pot])for(const sg of [1,-1]){ctx.beginPath();let on=false;
    for(let s=0;s<=300;s++){const x=xa+(xb-xa)*s/300,k=E-Vf(x);if(k<0){on=false;continue}const p=sg*Math.sqrt(2*k);
      on?ctx.lineTo(X(x),P(p)):ctx.moveTo(X(x),P(p));on=true}ctx.stroke()}
  ctx.strokeStyle='rgba(200,206,220,.18)';ctx.beginPath();ctx.moveTo(mx,P(0));ctx.lineTo(mx+mw,P(0));ctx.stroke();
  if(cloud){ctx.fillStyle='rgba(240,244,250,.75)';for(let k=0;k<cx.length;k++){const x=X(cx[k]),y=P(cp[k]);if(x<mx||x>mx+mw||y<my||y>my+mh)continue;ctx.fillRect(x-dpr,y-dpr,2*dpr,2*dpr)}}
  ctx.restore();
  ctx.strokeStyle='#272b36';ctx.lineWidth=1*dpr;ctx.strokeRect(mx,my,mw,mh);
  /* position strip */
  const by=my+mh+g,bb=by+bh;ctx.fillStyle='#0b0c11';ctx.fillRect(mx,by,mw,bh);
  let dm=0;for(let i=0;i<M;i++){const q=re[i]*re[i]+im[i]*im[i];if(q>dm)dm=q}const dn=Math.max(dm,dens0*0.15);
  for(let px=0;px<mw;px+=Math.max(1,dpr)){const x=xa+(px/mw)*(xb-xa),i=Math.round((x-XL)/DX);if(i<0||i>=M)continue;
    const dd=Math.min(1.1,(re[i]*re[i]+im[i]*im[i])/dn),h=((Math.atan2(im[i],re[i])/(2*Math.PI)+1)%1*512)|0;
    if(dd<0.003)continue;ctx.fillStyle=`rgb(${LR[h]},${LG[h]},${LB[h]})`;const hh=dd*(bh-6*dpr);ctx.fillRect(mx+px,bb-hh,Math.max(1,dpr),hh)}
  if(pot!=='vrij'){const vr=pot==='veer'?0.5*OM*OM*xb*xb:V0B*1.5;ctx.strokeStyle='rgba(200,206,220,.6)';ctx.lineWidth=1.5*dpr;ctx.beginPath();
    for(let s=0;s<=200;s++){const x=xa+(xb-xa)*s/200,y=bb-Math.min(1,Vf(x)/vr)*(bh-6*dpr);s?ctx.lineTo(X(x),y):ctx.moveTo(X(x),y)}ctx.stroke();
    if(pot==='barriere'){const y=bb-(p0*p0/2)/vr*(bh-6*dpr);ctx.setLineDash([4*dpr,4*dpr]);ctx.strokeStyle='#ffb39c';ctx.beginPath();ctx.moveTo(mx,y);ctx.lineTo(mx+mw,y);ctx.stroke();ctx.setLineDash([])}}
  /* momentum strip */
  const sx=mx+mw+g,sww=W-sx-g;ctx.fillStyle='#0b0c11';ctx.fillRect(sx,my,sww,mh);
  const mp=momentum();ctx.fillStyle='#ff7a59';
  for(let py=0;py<mh;py+=Math.max(1,dpr)){const p=pb-(py/mh)*(pb-pa);let i=Math.round(p*M*DX/(2*Math.PI));i=(i%M+M)%M;
    const dd=Math.min(1.1,mp[i]/mom0);if(dd<0.003)continue;ctx.fillRect(sx,my+py,dd*(sww-4*dpr),Math.max(1,dpr))}
  /* labels */
  ctx.font=`500 ${12*dpr}px Inter,sans-serif`;ctx.fillStyle='rgba(238,240,245,.8)';ctx.lineWidth=4*dpr;ctx.strokeStyle='#06070a';
  const lab=(s,x,y,al)=>{ctx.textAlign=al;ctx.strokeText(s,x,y);ctx.fillText(s,x,y)};
  ctx.textBaseline='top';lab('faseruimte',mx+8*dpr,my+6*dpr,'left');lab('plaats',mx+6*dpr,by+4*dpr,'left');lab('impuls',sx+4*dpr,my+6*dpr,'left');
  ctx.textBaseline='alphabetic';ctx.fillStyle='rgba(164,170,183,.9)';
  for(let x=Math.ceil(xa/10)*10;x<=xb;x+=10)lab(String(x),X(x),H-4*dpr,'center');
  ctx.textBaseline='middle';for(let p=Math.ceil(pa/2)*2;p<=pb;p+=2)lab(String(p),mx-6*dpr,P(p),'right');
}
function stats(){
  let n=0,m1=0,m2=0;for(let i=0;i<M;i++){const d=re[i]*re[i]+im[i]*im[i],x=xAt(i);n+=d;m1+=d*x;m2+=d*x*x}
  const sx=Math.sqrt(Math.max(0,m2/n-(m1/n)**2));
  const mp=momentum();let q=0,k1=0,k2=0;for(let i=0;i<M;i++){q+=mp[i];k1+=mp[i]*KK[i];k2+=mp[i]*KK[i]*KK[i]}
  const sp=Math.sqrt(Math.max(0,k2/q-(k1/q)**2)),f=v=>v.toFixed(2).replace('.',',');
  $('wmX').textContent=f(sx);$('wmP').textContent=f(sp);$('wmU').textContent=f(sx*sp);
  $('wbU').style.width=Math.min(100,sx*sp/3*100)+'%';
  const sh=pot==='vrij'&&!cat;$('wform').hidden=!sh;if(sh)$('wmF').textContent=f(sig*Math.sqrt(1+(t/(2*sig*sig))**2));
}
function readouts(){const f=v=>v.toFixed(1).replace('.',',');$('wvS').textContent=f(sig);$('wvP').textContent=f(p0);
  for(const id of ['wS','wP']){const e=$(id);e.style.setProperty('--v',((e.value-e.min)/(e.max-e.min)*100)+'%')}
  for(const b of $('wpot').children)b.classList.toggle('on',b.dataset.p===pot);
  $('wCat').disabled=pot==='barriere';$('wPlay').textContent=playing?'Pauze':'Start'}
function restart(){setPot();init();readouts();stats();draw()}
function verdict(){verdictShown=true;const t={
  snel:['Precies','Een smal pakket bestaat uit heel veel verschillende snelheden. Die lopen uit elkaar, dus het smeert snel uit. In de faseruimte zie je de vlek scheef trekken.'],
  blijft:['Helaas, het ontploft bijna','Niets duwt het uit elkaar, maar dat hoeft ook niet. Een smal pakket bevat veel snelheden, en die lopen gewoon uit elkaar.'],
  gelijk:['Nee, smaller gaat sneller','Een smal pakket heeft een brede impuls (rechts), dus veel verschillende snelheden. Daardoor smeert het veel sneller uit dan een breed pakket.']}[pred];
  $('wvTitle').textContent=t[0];$('wvText').textContent=t[1]+' Vergelijk het met een breed pakket.';$('wverdict').hidden=false}

let fc=0;
function frame(vis){
  if(playing&&vis){for(let s=0;s<SPF;s++)step();
    if((pot==='vrij'&&t>34)||(pot==='barriere'&&t>26)){rcount++;if(rcount>40)init()}}
  if(pred&&!verdictShown&&t>9&&sig<0.9)verdict();
  if(vis&&(playing||fc%10===0))draw();
  if(vis&&fc%6===0)stats();fc++;
}

for(const b of root.querySelectorAll('#wpredict .opt'))listen(b,'click',()=>{
  pred=b.dataset.v;$('wpredict').hidden=true;$('wctrl').hidden=false;sig=0.6;$('wS').value=0.6;pot='vrij';playing=true;restart();size()});
listen($('wPlay'),'click',()=>{playing=!playing;readouts()});
listen($('wReset'),'click',restart);
for(const b of $('wpot').children)listen(b,'click',()=>{pot=b.dataset.p;if(pot==='veer'&&p0>2){p0=0;$('wP').value=0}if(pot==='barriere'){p0=2;$('wP').value=2}restart()});
listen($('wS'),'input',e=>{sig=+e.target.value;restart()});
listen($('wP'),'input',e=>{p0=+e.target.value;restart()});
listen($('wCat'),'change',e=>{cat=e.target.checked;restart()});
listen($('wCl'),'change',e=>{cloud=e.target.checked;draw()});
listen($('wWide'),'click',()=>{sig=3;$('wS').value=3;playing=true;restart()});
setPot();init();readouts();
const ro=resizeObserver(size);ro.observe($('wfw'));
return { frame, size, destroy: scope.destroy };
}
