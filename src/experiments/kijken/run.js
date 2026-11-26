import { N, V0, VW, XS, WX, WT } from '../../engine/grid.js';
import { SimHost } from '../../engine/simHost.js';
import { blochStr, blochDrag } from '../../lib/bloch.js';
import { LR, LG, LB } from '../../lib/colors.js';
import { reduce, nl } from '../../lib/helpers.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: kijken. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver } = scope;
/* De Sim rekent in een Web Worker (zie engine/simHost.js); verder is alles het origineel. */
const host = new SimHost(); scope.onDestroy(() => host.destroy());
const TAGC=['#eafff5','#5cc8ff','#ff7a8f','#7ee0a0','#b49cff'];
let Dm=0,phi=0,read='pad',show=0,pred=null,verdictShown=false;
let sim=null,ready=false,idle=0,a,am,c,sn,cdfE,cdfT;
let hy=[],hu=[],ht=[],nh=0,lastN=-1,flashes=[],slitFlash=[0,0];
const NB=Math.ceil(VW/2);let bins=[0,1,2,3,4].map(()=>new Float64Array(NB));
let pend=0,burst=0,streaming=false,rate=0,racc=0;
const cw=$('kcw'),cd=$('kcd'),co=$('kco'),xw=cw.getContext('2d'),xd=cd.getContext('2d'),xo=co.getContext('2d');
const off=document.createElement('canvas');off.width=off.height=VW;const xf=off.getContext('2d');
const img=xf.createImageData(VW,VW),A2=new Float32Array(VW*VW),H2=new Float32Array(VW*VW);
let dpr=1;
const gam=()=>Math.sqrt(Math.max(0,1-Dm*Dm));
const full=()=>Dm>=0.999;

function size(){dpr=Math.min(2,devicePixelRatio||1);
  for(const cv of [cw,cd,co]){cv.width=Math.max(1,Math.round(cv.clientWidth*dpr));cv.height=Math.max(1,Math.round(cv.clientHeight*dpr))}
  redrawDots();drawWave(true);drawBloch()}

function drawWave(force){
  if(!sim||!sim.re||!sim.m)return;if(sim.done&&!force&&idle>2)return;
  const re=sim.re,im=sim.im,m=sim.m,g=gam(),cp=Math.cos(phi),sp=Math.sin(phi);let mL=0,mR=0;
  for(let py=0;py<VW;py++)for(let px=0;px<VW;px++){
    const x=px+V0,y=py+V0,i=y*N+x,o=py*VW+px;let ar=re[i],ai=im[i],d;
    if(x<WX+WT){d=ar*ar+ai*ai;H2[o]=Math.atan2(ai,ar);if(x<WX&&d>mL)mL=d}
    else{const j=(255-y)*N+x,br=re[j]*cp-im[j]*sp,bi=re[j]*sp+im[j]*cp;
      d=ar*ar+ai*ai+br*br+bi*bi+2*g*(ar*br+ai*bi);H2[o]=Math.atan2(ai+bi,ar+br);if(d>mR)mR=d}
    A2[o]=d}
  if(mL>sim.pkL)sim.pkL=mL;if(mR>sim.pkR)sim.pkR=mR;
  const nL=Math.max(mL,sim.pkL*0.004,1e-12),nR=Math.max(mR,sim.pkR*0.004,1e-12),dt=img.data;
  for(let py=0;py<VW;py++)for(let px=0;px<VW;px++){
    const x=px+V0,y=py+V0,i=y*N+x,o=(py*VW+px)*4,q=py*VW+px;
    if(x>=WX&&x<WX+WT&&m[i]===0&&m[(255-y)*N+x]===0){dt[o]=70;dt[o+1]=75;dt[o+2]=92;dt[o+3]=255;continue}
    let b=Math.sqrt(A2[q]/(x<WX?nL:nR));b=b>1?1:Math.pow(b,0.8);
    const h=((H2[q]/(2*Math.PI)+1)%1*512)|0,sat=x<WX+WT?1:g;
    const r=200+(LR[h]-200)*sat,gg=205+(LG[h]-205)*sat,bb=215+(LB[h]-215)*sat;
    let R=6+(r-6)*b,G=7+(gg-7)*b,Bl=10+(bb-10)*b;
    if(x===XS){R+=22;G+=22;Bl+=26}
    dt[o]=R;dt[o+1]=G;dt[o+2]=Bl;dt[o+3]=255}
  xf.putImageData(img,0,0);
  const W=cw.width,H=cw.height,sx=v=>(v-V0)/VW*W,sy=v=>(v-V0)/VW*H;
  xw.imageSmoothingEnabled=true;xw.imageSmoothingQuality='high';xw.drawImage(off,0,0,W,H);
  if(Dm>0){[116,140].forEach((yc,k)=>{const f=slitFlash[k];
    xw.fillStyle=k?`rgba(255,122,143,${0.25+0.55*Dm+f*0.2})`:`rgba(92,200,255,${0.25+0.55*Dm+f*0.2})`;
    xw.fillRect(sx(WX+WT+1),sy(yc-5),sx(WX+WT+6)-sx(WX+WT+1),sy(yc+5)-sy(yc-5));
    if(f>0){xw.strokeStyle=k?'#ff7a8f':'#5cc8ff';xw.lineWidth=2*dpr;xw.beginPath();xw.arc(sx(WX+WT+3.5),sy(yc),(4+(1-f)*14)*dpr,0,7);xw.stroke()}})}
  xw.font=`500 ${13*dpr}px Inter,sans-serif`;xw.textBaseline='top';xw.lineWidth=4*dpr;xw.strokeStyle='#06070a';xw.fillStyle='rgba(238,240,245,.85)';
  const lab=(t,x,al)=>{xw.textAlign=al;xw.strokeText(t,sx(x),10*dpr);xw.fillText(t,sx(x),10*dpr)};
  lab('bron',52,'center');lab(Dm>0?'detector':'spleten',WX+4,'center');lab('scherm',XS+1,'right');
}

const passes=t=>show===0||(show===1&&(t===1||t===3))||(show===2&&(t===2||t===4));
function dot(y,u,t){if(!passes(t))return;const W=cd.width,H=cd.height,X=(0.1+0.8*u)*W,Y=y/VW*H;
  xd.globalAlpha=.14;xd.fillStyle=TAGC[t];xd.beginPath();xd.arc(X,Y,3.4*dpr,0,7);xd.fill();
  xd.globalAlpha=1;xd.beginPath();xd.arc(X,Y,1.15*dpr,0,7);xd.fill()}
function redrawDots(){xd.fillStyle='#06070a';xd.fillRect(0,0,cd.width,cd.height);for(let i=0;i<nh;i++)dot(hy[i],hu[i],ht[i])}
function clearHits(){hy=[];hu=[];ht=[];nh=0;flashes=[];bins=[0,1,2,3,4].map(()=>new Float64Array(NB));redrawDots()}

function sample(cdf){const r=Math.random()*cdf[VW-1];let lo=0,hi=VW-1;
  while(lo<hi){const mid=(lo+hi)>>1;if(cdf[mid]<r)lo=mid+1;else hi=mid}return lo+Math.random()}
function interf(k){return c[k]*Math.cos(phi)-sn[k]*Math.sin(phi)}
function buildCdf(){if(!ready)return;const g=gam();cdfE=new Float64Array(VW);cdfT=new Float64Array(VW);let e=0,t=0;
  for(let k=0;k<VW;k++){e+=Math.max(0,a[k]+am[k]+2*g*interf(k));t+=a[k];cdfE[k]=e;cdfT[k]=t}}
function addHit(){if(nh>=30000){streaming=false;sync();return}
  let y,t=0;
  if(full()){const top=Math.random()<0.5;y=sample(cdfT);if(!top)y=VW-y;
    if(read==='pad'){t=top?1:2;slitFlash[top?0:1]=1}
    else{const k=Math.min(VW-1,y|0),s=a[k]+am[k],pp=s>0?(s+2*interf(k))/(2*s):0.5;t=Math.random()<pp?3:4}}
  else y=sample(cdfE);
  const u=Math.random();hy.push(y);hu.push(u);ht.push(t);nh++;bins[t][Math.min(NB-1,(y/2)|0)]++;dot(y,u,t);
  if(passes(t)&&flashes.length<40)flashes.push({y,u,t:0})}

function drawOverlay(){
  const W=co.width,H=co.height;xo.clearRect(0,0,W,H);
  for(const f of flashes){f.t++;xo.strokeStyle=`rgba(255,179,156,${1-f.t/18})`;xo.lineWidth=1.5*dpr;
    xo.beginPath();xo.arc((0.1+0.8*f.u)*W,f.y/VW*H,(2+f.t*0.7)*dpr,0,7);xo.stroke()}
  flashes=flashes.filter(f=>f.t<18);
  if(!ready||!$('kCount').checked)return;
  let cnt=0;const cb=new Float64Array(NB);
  for(let t=0;t<5;t++)if(passes(t))for(let b=0;b<NB;b++){cb[b]+=bins[t][b];cnt+=bins[t][b]}
  if(cnt<30)return;
  let sP=0,mP=0;for(let k=0;k<VW;k++)sP+=a[k]+am[k];
  for(let k=0;k<VW;k++){const v=(a[k]+am[k]+2*Math.hypot(c[k],sn[k]))/sP;if(v>mP)mP=v}
  const sc=0.86/mP;
  xo.strokeStyle='#ff7a59';xo.lineWidth=2*dpr;xo.beginPath();
  const sm=b=>(cb[Math.max(0,b-1)]+cb[b]+cb[Math.min(NB-1,b+1)])/3;
  for(let b=0;b<NB;b++){const x=(0.07+Math.min(1.02,sm(b)/(cnt*2)*sc))*W,y=(b*2+1)/VW*H;b?xo.lineTo(x,y):xo.moveTo(x,y)}
  xo.stroke()}

/* Bloch sphere */
const svg=$('kbs'),view={yaw:0.55,pitch:0.32};let cur=[1,0,0],dirty=true;
function target(){const g=gam();return[g*Math.cos(phi),g*Math.sin(phi),0]}
function drawBloch(){const W=svg.clientWidth;if(!W)return;
  svg.innerHTML=blochStr(W,view,cur,{id:'k',labels:{z:'boven',mz:'onder',x:'+',mx:'−',y:'+i',my:'−i'},mixed:'gemengd'});dirty=false}
blochDrag(svg,view,drawBloch,listen);

function readouts(){
  const g=gam(),pct=v=>Math.round(v*100)+'%';
  $('kvD').textContent=pct(Dm);$('kvP').textContent=Math.round(phi*180/Math.PI)+'°';
  $('kmV').textContent=pct(g);$('kmD').textContent=pct(Dm);$('kbV').style.width=pct(g);$('kbD').style.width=pct(Dm);
  $('kmS').textContent=(g*g+Dm*Dm).toFixed(2).replace('.',',');
  for(const id of ['kD','kP']){const e=$(id);e.style.setProperty('--v',((e.value-e.min)/(e.max-e.min)*100)+'%')}
  for(const b of $('kread').children){b.disabled=!full();b.classList.toggle('on',b.dataset.r===read)}
  $('kvR').textContent=full()?'':'alleen bij 100%';
  const names=!full()?['Alles','—','—']:read==='pad'?['Alles','Boven','Onder']:['Alles','Groep plus','Groep min'];
  [...$('kshow').children].forEach((b,i)=>{b.textContent=names[i];b.disabled=i>0&&!full();b.classList.toggle('on',i===show)});
}
function status(){const s=$('kstatus');s.classList.toggle('ready',ready);
  s.querySelector('span').textContent=ready?'Golf doorgerekend. Detector en fase kun je nu vrij verschuiven.':'Golf wordt doorgerekend. Elektronen wachten even.'}
function changed(){if(!full()){show=0}readouts();buildCdf();clearHits();dirty=true}
function sync(){$('kStream').textContent=streaming?'Stroom uit':'Stroom aan'}

function start(){sim=host.create({mode:'boven',d:24,w:6,k:1.2},true);ready=false;idle=0;status()}
function finish(){
  a=new Float64Array(VW);am=new Float64Array(VW);c=new Float64Array(VW);sn=new Float64Array(VW);
  for(let k=0;k<VW;k++){const y=V0+k;a[k]=sim.P[y];am[k]=sim.P[255-y];c[k]=sim.C[y];sn[k]=sim.S[y]}
  ready=true;buildCdf();status()}

function verdict(){verdictShown=true;const t={
  weg:['Goed gegokt','Zodra de detector weet door welke spleet, zijn de strepen weg. Er blijft één gladde vlek over: precies wat je krijgt als elk elektron gewoon door één spleet ging.'],
  blijven:['Logisch gedacht, maar nee','Er kijkt inderdaad niemand naar de meter, en toch zijn de strepen weg. Het gaat er niet om of iemand kijkt, maar of de informatie ergens bestaat.'],
  meer:['Andersom','Meten maakt de strepen niet scherper, het wist ze uit. Er blijft alleen een gladde vlek over, zonder donkere banden.']}[pred];
  $('kvTitle').textContent=t[0];$('kvText').textContent=t[1]+' Wat denk je dat er gebeurt als de detector maar half goed meet?';$('kverdict').hidden=false}

function frame(vis){
  if(!sim)start();
  if(!sim.done){if(vis||!ready){const n=ready?2:4;host.pump([[sim,n]],[sim])}}
  else{if(!ready)finish();idle++;if(!reduce&&idle>50&&vis){sim.reset();idle=0}}
  if(ready){while(pend>0){addHit();pend--}
    if(burst>0){const k=Math.min(burst,3);for(let i=0;i<k;i++)addHit();burst-=k}
    if(streaming){rate=Math.min(rate*1.02+0.001,6);racc+=rate;while(racc>=1){addHit();racc--}}}
  if(nh!==lastN){lastN=nh;$('kn').textContent=nh.toLocaleString('nl-NL');
    if(!verdictShown&&pred&&full()&&read==='pad'&&nh>=150)verdict()}
  const tg=target();let mv=false;for(let i=0;i<3;i++){const d=tg[i]-cur[i];if(Math.abs(d)>1e-3){cur[i]+=d*0.12;mv=true}else cur[i]=tg[i]}
  if(mv||dirty)drawBloch();
  const fl=slitFlash[0]>0||slitFlash[1]>0;slitFlash=slitFlash.map(f=>Math.max(0,f-0.08));
  if(vis){drawWave(fl);drawOverlay()}
}

for(const b of root.querySelectorAll('#kpredict .opt'))listen(b,'click',()=>{
  pred=b.dataset.v;$('kpredict').hidden=true;$('kctrl').hidden=false;$('kD').value=100;Dm=1;changed();streaming=true;rate=0.04;sync();size()});
listen($('kStream'),'click',()=>{streaming=!streaming;if(streaming)rate=Math.min(Math.max(rate,0.04),0.3);sync()});
listen($('kb1'),'click',()=>{pend++});
listen($('kb100'),'click',()=>{burst+=100});
listen($('kClr'),'click',clearHits);
listen($('kD'),'input',e=>{Dm=e.target.value/100;readouts();dirty=true});
listen($('kD'),'change',e=>{Dm=e.target.value/100;changed()});
listen($('kP'),'input',e=>{phi=e.target.value*Math.PI/180;readouts();dirty=true});
listen($('kP'),'change',e=>{phi=e.target.value*Math.PI/180;changed()});
for(const b of $('kread').children)listen(b,'click',()=>{read=b.dataset.r;show=0;changed()});
for(const b of $('kshow').children)listen(b,'click',()=>{show=+b.dataset.s;readouts();redrawDots()});
listen($('kHalf'),'click',()=>{$('kD').value=50;Dm=0.5;changed();streaming=true;rate=0.3;sync()});

readouts();sync();
const ro=resizeObserver(size);ro.observe($('kfw'));ro.observe($('kfs'));ro.observe($('kbf'));
return { frame, size, destroy: scope.destroy };
}
