import { N, V0, VW, XS, WX, WT, LD } from '../../engine/grid.js';
import { SimHost } from '../../engine/simHost.js';
import { LR, LG, LB } from '../../lib/colors.js';
import { reduce, nl } from '../../lib/helpers.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: dubbele-spleet. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver } = scope;
/* De Sim rekent in een Web Worker (zie engine/simHost.js); verder is alles het origineel. */
const host = new SimHost(); scope.onDestroy(() => host.destroy());
/* state */
let p={mode:'beide',d:24,w:6,k:1.2},main=null,bg=null,P=null,Pc=null,cdf=null,ready=false,idle=0;
let hx=[],hu=[],bins=new Float64Array(Math.ceil(VW/2)),nh=0,flashes=[];
let pend=0,burst=0,streaming=false,rate=0,racc=0,pred=null,verdictShown=false,lastN=-1;

const cw=$('cw'),cd=$('cd'),co=$('co'),xw=cw.getContext('2d'),xd=cd.getContext('2d'),xo=co.getContext('2d');
const off=document.createElement('canvas');off.width=off.height=VW;const xf=off.getContext('2d');
const img=xf.createImageData(VW,VW),A2=new Float32Array(VW*VW);
let dpr=1;
function size(){dpr=Math.min(2,devicePixelRatio||1);
  for(const c of [cw,cd,co]){c.width=Math.max(1,Math.round(c.clientWidth*dpr));c.height=Math.max(1,Math.round(c.clientHeight*dpr))}
  redrawDots();drawWave(true)}

function drawWave(force){
  if(!main||!main.re||!main.m)return;
  if(main.done&&!force&&idle>2)return;
  const re=main.re,im=main.im,m=main.m;let mL=0,mR=0;
  for(let py=0;py<VW;py++)for(let px=0;px<VW;px++){
    const x=px+V0,i=(py+V0)*N+x,a=re[i]*re[i]+im[i]*im[i];A2[py*VW+px]=a;
    if(x<WX){if(a>mL)mL=a}else if(x>=WX+WT&&a>mR)mR=a}
  if(mL>main.pkL)main.pkL=mL;if(mR>main.pkR)main.pkR=mR;
  const nL=Math.max(mL,main.pkL*0.004,1e-12),nR=Math.max(mR,main.pkR*0.004,1e-12),d=img.data;
  for(let py=0;py<VW;py++)for(let px=0;px<VW;px++){
    const x=px+V0,y=py+V0,i=y*N+x,o=(py*VW+px)*4;
    if(x>=WX&&x<WX+WT&&m[i]===0){d[o]=70;d[o+1]=75;d[o+2]=92;d[o+3]=255;continue}
    let b=Math.sqrt(A2[py*VW+px]/(x<WX?nL:nR));b=b>1?1:Math.pow(b,0.8);
    const h=((Math.atan2(im[i],re[i])/(2*Math.PI)+1)%1*512)|0;
    let r=6+(LR[h]-6)*b,g=7+(LG[h]-7)*b,bl=10+(LB[h]-10)*b;
    if(x===XS){r+=22;g+=22;bl+=26}
    d[o]=r;d[o+1]=g;d[o+2]=bl;d[o+3]=255;
  }
  xf.putImageData(img,0,0);
  const W=cw.width,H=cw.height;
  xw.imageSmoothingEnabled=true;xw.imageSmoothingQuality='high';xw.drawImage(off,0,0,W,H);
  xw.font=`500 ${13*dpr}px Inter,sans-serif`;xw.textBaseline='top';xw.lineWidth=4*dpr;xw.strokeStyle='#06070a';xw.fillStyle='rgba(238,240,245,.85)';
  const lab=(t,x,al)=>{xw.textAlign=al;const X=(x-V0)/VW*W;xw.strokeText(t,X,10*dpr);xw.fillText(t,X,10*dpr)};
  lab('bron',52,'center');lab('wand met spleten',WX+2,'center');lab('scherm',XS+1,'right');
}

function dot(y,u){const W=cd.width,H=cd.height,X=(0.1+0.8*u)*W,Y=y/VW*H;
  xd.fillStyle='rgba(160,255,215,.13)';xd.beginPath();xd.arc(X,Y,3.4*dpr,0,7);xd.fill();
  xd.fillStyle='#eafff5';xd.beginPath();xd.arc(X,Y,1.15*dpr,0,7);xd.fill()}
function redrawDots(){xd.fillStyle='#06070a';xd.fillRect(0,0,cd.width,cd.height);for(let i=0;i<nh;i++)dot(hx[i],hu[i])}

function sample(){const r=Math.random()*cdf[VW-1];let lo=0,hi=VW-1;
  while(lo<hi){const mid=(lo+hi)>>1;if(cdf[mid]<r)lo=mid+1;else hi=mid}return lo+Math.random()}
function addHit(){if(nh>=30000){streaming=false;syncStream();return}
  const y=sample(),u=Math.random();hx.push(y);hu.push(u);bins[Math.min(bins.length-1,(y/2)|0)]++;nh++;dot(y,u);
  if(flashes.length<40)flashes.push({y,u,t:0})}

function drawOverlay(){
  const W=co.width,H=co.height;xo.clearRect(0,0,W,H);
  for(const f of flashes){f.t++;xo.strokeStyle=`rgba(255,179,156,${1-f.t/18})`;xo.lineWidth=1.5*dpr;
    xo.beginPath();xo.arc((0.1+0.8*f.u)*W,f.y/VW*H,(2+f.t*0.7)*dpr,0,7);xo.stroke()}
  flashes=flashes.filter(f=>f.t<18);
  if(!P)return;
  let sP=0,mP=0;for(let k=0;k<VW;k++){sP+=P[V0+k]}for(let k=0;k<VW;k++){const v=P[V0+k]/sP;if(v>mP)mP=v}
  const sc=0.86/mP,X=v=>(0.07+Math.min(1.02,v*sc))*W;
  if($('tClass').checked&&Pc&&p.mode==='beide'){let s=0;for(let k=0;k<VW;k++)s+=Pc[V0+k];
    xo.setLineDash([5*dpr,5*dpr]);xo.strokeStyle='rgba(238,240,245,.8)';xo.lineWidth=1.6*dpr;xo.beginPath();
    for(let k=0;k<VW;k++){const x=X(Pc[V0+k]/s),y=(k+.5)/VW*H;k?xo.lineTo(x,y):xo.moveTo(x,y)}xo.stroke();xo.setLineDash([])}
  if($('tCount').checked&&nh>=30){xo.strokeStyle='#ff7a59';xo.lineWidth=2*dpr;xo.beginPath();
    const L=bins.length,sm=b=>(bins[Math.max(0,b-1)]+bins[b]+bins[Math.min(L-1,b+1)])/3;
    for(let b=0;b<L;b++){const x=X(sm(b)/(nh*2)),y=(b*2+1)/VW*H;b?xo.lineTo(x,y):xo.moveTo(x,y)}xo.stroke()}
  if($('tTheory').checked&&p.mode==='beide'){const lam=2*Math.PI/p.k;xo.strokeStyle='#ffb39c';xo.lineWidth=2*dpr;
    for(let n=-12;n<=12;n++){const s=n*lam/p.d;if(Math.abs(s)>=1)continue;
      const y=127.5+LD*Math.tan(Math.asin(s)),Y=(y-V0)/VW*H;if(Y<0||Y>H)continue;
      xo.beginPath();xo.moveTo(W-14*dpr,Y);xo.lineTo(W,Y);xo.stroke()}}
}

function finishRun(){
  P=main.P.slice();cdf=new Float64Array(VW);let c=0;for(let k=0;k<VW;k++){c+=P[V0+k];cdf[k]=c}
  ready=true;
  if(p.mode==='beide')bg=host.create({...p,mode:'boven'},true);
  status();
}
function finishBg(){const t=bg.P;Pc=new Float64Array(N);for(let y=0;y<N;y++)Pc[y]=t[y]+t[255-y];host.drop(bg);bg=null;status()}
function status(){const s=$('status');s.classList.toggle('ready',ready);
  s.querySelector('span').textContent=ready?'Golf doorgerekend. Elk elektron landt volgens deze kansverdeling.':'Golf wordt doorgerekend. Elektronen wachten even tot de engine klaar is.';
  $('eClass').textContent=p.mode!=='beide'?'(alleen met beide spleten)':(Pc?'':'(wordt berekend…)')}

function rebuild(){
  host.drop(main);host.drop(bg);main=host.create({...p},true);bg=null;P=null;Pc=null;cdf=null;ready=false;idle=0;
  hx=[];hu=[];bins=new Float64Array(Math.ceil(VW/2));nh=0;flashes=[];redrawDots();status();
}
function readouts(){
  const f=v=>v.toFixed(1).replace('.',','),lam=2*Math.PI/p.k;
  $('vd').textContent=p.d+' punten';$('vw').textContent=p.w+' punten';$('vk').textContent='λ = '+f(lam);
  $('fl').textContent=f(lam);$('fL').textContent=String(LD);$('fd').textContent=String(p.d);$('fy').textContent=f(lam*LD/p.d);
  for(const id of ['sd','sw','sk']){const e=$(id);e.style.setProperty('--v',((e.value-e.min)/(e.max-e.min)*100)+'%')}
}
function syncStream(){$('bStream').textContent=streaming?'Stroom uit':'Stroom aan'}

function showVerdict(){
  verdictShown=true;const t={
    veel:['Goed gegokt','Je zag een golfpatroon, opgebouwd uit losse deeltjes. Precies dat is het rare: elk elektron landt als één puntje, maar samen tekenen ze strepen die alleen een golf kan maken.'],
    twee:['Twee strepen? Bijna iedereen denkt dat','Zo gaat het met knikkers en verfspetters. Maar het scherm laat een heleboel strepen zien, met donkere banden waar bijna niets landt. Een golf door twee spleten doet dat, een knikker niet.'],
    vlek:['Half goed','In het midden landt inderdaad het meest. Maar kijk naar de donkere banden ertussen: daar komt bijna niets, terwijl het met één spleet open juist vol zou zitten.']}[pred];
  $('vTitle').textContent=t[0];$('vText').textContent=t[1]+' Probeer nu eens één spleet dicht te doen.';$('verdict').hidden=false;
}

function frame(){
  const vis=!document.hidden;
  const jobs=[];
  if(main&&!main.done){if(vis||!ready){const n=ready?2:4;jobs.push([main,n])}}
  else if(main&&main.done){if(!ready)finishRun();idle++;if(!reduce&&idle>50&&vis){main.reset();idle=0}}
  if(bg){if(bg.done)finishBg();else jobs.push([bg,2])}
  host.pump(jobs,main&&!main.done?[main]:[]);
  if(ready){
    while(pend>0){addHit();pend--}
    if(burst>0){const k=Math.min(burst,3);for(let i=0;i<k;i++)addHit();burst-=k}
    if(streaming){rate=Math.min(rate*1.02+0.001,6);racc+=rate;while(racc>=1){addHit();racc--}}
  }
  if(nh!==lastN){lastN=nh;$('nHits').textContent=nh.toLocaleString('nl-NL');
    if(!verdictShown&&pred&&p.mode==='beide'&&nh>=150)showVerdict()}
  if(vis){drawWave(false);drawOverlay()}
}

/* events */
for(const b of root.querySelectorAll('#predict .opt'))listen(b,'click',()=>{
  pred=b.dataset.v;$('predict').hidden=true;$('ctrl').hidden=false;streaming=true;rate=0.04;syncStream();size()});
listen($('bStream'),'click',()=>{streaming=!streaming;if(streaming&&rate>1)rate=0.3;if(streaming&&rate===0)rate=0.04;syncStream()});
listen($('b1'),'click',()=>{pend++});
listen($('b100'),'click',()=>{burst+=100});
listen($('bClr'),'click',()=>{hx=[];hu=[];bins=new Float64Array(Math.ceil(VW/2));nh=0;flashes=[];redrawDots()});
function setMode(m){p.mode=m;for(const b of $('mode').children)b.classList.toggle('on',b.dataset.m===m);rebuild()}
for(const b of $('mode').children)listen(b,'click',()=>setMode(b.dataset.m));
listen($('bClose'),'click',()=>{setMode('boven');streaming=true;rate=0.3;syncStream()});
const sl={sd:'d',sw:'w',sk:'k'};
for(const id in sl){const e=$(id);
  listen(e,'input',()=>{p[sl[id]]=+e.value;readouts()});
  listen(e,'change',()=>{p[sl[id]]=+e.value;readouts();rebuild()})}

/* path-difference picture */
const pds=$('pds');
function drawPD(){
  const W=pds.clientWidth,H=pds.clientHeight;if(!W)return;
  const sx=W*0.16,ys=[H*0.42,H*0.58],sxr=W*0.94,cols=['#5cc8ff','#ff7a8f'];let s='';
  s+=`<rect x="${sx-5}" y="0" width="10" height="${H}" fill="#464b5c"/>`;
  for(const y of ys)s+=`<rect x="${sx-6}" y="${y-6}" width="12" height="12" fill="#0b0c11"/>`;
  const lam=Math.max(22,W*0.06);
  ys.forEach((y,j)=>{for(let r=lam;r<W*0.85;r+=lam)s+=`<path d="M${sx+r*Math.cos(1.2)} ${y-r*Math.sin(1.2)} A${r} ${r} 0 0 1 ${sx+r*Math.cos(1.2)} ${y+r*Math.sin(1.2)}" fill="none" stroke="${cols[j]}" stroke-opacity=".55" stroke-width="1.5"/>`});
  const dd=ys[1]-ys[0],L=sxr-sx;
  for(let n=-3;n<=3;n++){const sn=n*lam/dd;if(Math.abs(sn)>=0.95)continue;const y=H/2+L*Math.tan(Math.asin(sn));if(y<14||y>H-14)continue;
    s+=`<line x1="${sx}" y1="${H/2}" x2="${sxr}" y2="${y}" stroke="#eafff5" stroke-opacity="${n?0.22:0.35}" stroke-dasharray="3 5"/><rect x="${sxr}" y="${y-7}" width="${W-sxr}" height="14" rx="3" fill="#eafff5" fill-opacity="${n?0.75:1}"/>`}
  s+=`<rect x="${sxr-2}" y="0" width="2" height="${H}" fill="#eafff5" fill-opacity=".3"/>`;
  s+=`<text x="${sx+10}" y="20" fill="#a4aab7" font-size="14" style="paint-order:stroke;stroke:#0b0c11;stroke-width:4px">twee spleten</text>`;
  s+=`<text x="${sxr-8}" y="20" fill="#a4aab7" font-size="14" text-anchor="end" style="paint-order:stroke;stroke:#0b0c11;stroke-width:4px">heldere strepen</text>`;
  pds.innerHTML=s;
}

readouts();syncStream();
const roW=resizeObserver(size);roW.observe($('fw'));roW.observe($('fs'));
const roP=resizeObserver(drawPD);roP.observe($('pd'));
rebuild();size();
return { frame, size, destroy: scope.destroy };
}
