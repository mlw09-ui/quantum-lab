import { hueCol, wl2rgb } from '../../lib/colors.js';
import { reduce, nl, setV, fitCanvas } from '../../lib/helpers.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: doos. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver, predictWire, showVerdict } = scope;
const NMAX=6,cv=$('dc'),ctx=cv.getContext('2d');
let on=[true,true,false,false,false,false],ph=new Array(NMAX).fill(0),L=0.8,t=0,hist=new Array(NMAX).fill(0),flash=0,flashN=-1,dpr=1,pred=null,vdone=false,predAt=0;
const E1eV=()=>0.376/(L*L);
function chips(){$('dchips').innerHTML=on.map((v,i)=>`<button class="chip${v?' on':''}" data-n="${i}">n = ${i+1}</button>`).join('');
  for(const b of $('dchips').children)listen(b,'click',()=>{const i=+b.dataset.n;on[i]=!on[i];if(!on.some(x=>x))on[i]=true;chips()})}
function amps(){const k=on.filter(Boolean).length;return on.map(v=>v?1/Math.sqrt(k):0)}
function readouts(){$('dvL').textContent=nl(L)+' nm';$('dE1').textContent=nl(E1eV())+' eV';const dE=3*E1eV(),w=1240/dE;
  $('dlam').textContent=Math.round(w)+' nm';$('dsw').style.background=wl2rgb(w);
  $('dswt').textContent=w<380?'ultraviolet, onzichtbaar':w>720?'infrarood, onzichtbaar':'zichtbaar licht';setV($('dL'))}
function measure(n){const a=amps();let r=Math.random(),k=0;for(;k<NMAX;k++){r-=a[k]*a[k];if(r<=0)break}k=Math.min(k,NMAX-1);
  if(n===1){on=on.map((_,i)=>i===k);chips();flash=1;flashN=k;$('dout').textContent=`Gemeten: n = ${k+1}, E = ${(k+1)**2} · E₁ = ${nl((k+1)**2*E1eV())} eV. De superpositie is weg.`}
  hist[k]++;return k}
function size(){dpr=fitCanvas(cv);draw()}
function draw(){
  const W=cv.width,H=cv.height;if(W<10)return;ctx.fillStyle='#06070a';ctx.fillRect(0,0,W,H);
  const a=amps(),lm=52*dpr,rm=Math.max(70*dpr,W*0.16),top=16*dpr,dh=H*0.62,sh=H-dh-top-34*dpr;
  const fullW=W-lm-rm,bw=fullW*(L/1.5),bx=lm+(fullW-bw)/2,EM=40,Y=e=>top+dh-(e/EM)*dh;
  ctx.fillStyle='#2a2e3a';ctx.fillRect(bx-6*dpr,top,6*dpr,dh+sh+12*dpr);ctx.fillRect(bx+bw,top,6*dpr,dh+sh+12*dpr);
  ctx.font=`500 ${12*dpr}px Inter,sans-serif`;ctx.textBaseline='middle';
  const mx=Math.max(...hist,1);
  for(let n=1;n<=NMAX;n++){const y=Y(n*n),act=a[n-1]>0,fl=flashN===n-1?flash:0;
    ctx.strokeStyle=act?'rgba(238,240,245,.85)':'rgba(160,166,180,.3)';ctx.lineWidth=(act?1.6:1)*dpr;ctx.setLineDash(act?[]:[3*dpr,4*dpr]);
    ctx.beginPath();ctx.moveTo(bx,y);ctx.lineTo(bx+bw,y);ctx.stroke();ctx.setLineDash([]);
    const amp=Math.min(dh*0.045,(Y(1)-Y(4))*0.42);ctx.strokeStyle=act?'#ff7a59':'rgba(255,122,89,.25)';ctx.lineWidth=(act?2.2:1.2)*dpr;ctx.beginPath();
    for(let s=0;s<=120;s++){const u=s/120,yy=y-amp*Math.sin(n*Math.PI*u)*Math.cos((n*n)*t*0.6);s?ctx.lineTo(bx+u*bw,yy):ctx.moveTo(bx,yy)}ctx.stroke();
    if(fl>0){ctx.fillStyle=`rgba(255,179,156,${fl*0.35})`;ctx.fillRect(bx,y-amp-6*dpr,bw,2*amp+12*dpr)}
    ctx.fillStyle='rgba(164,170,183,.95)';ctx.textAlign='right';ctx.fillText(n===1?'E₁':n*n+'E₁',lm-10*dpr,y);
    const hw=(hist[n-1]/mx)*(rm-34*dpr);ctx.fillStyle='#5cc8ff';ctx.fillRect(bx+bw+16*dpr,y-5*dpr,hw,10*dpr);
    if(hist[n-1]){ctx.textAlign='left';ctx.fillStyle='#eef0f5';ctx.fillText(String(hist[n-1]),bx+bw+20*dpr+hw,y)}}
  const sy=top+dh+12*dpr,sb=sy+sh;ctx.fillStyle='#0b0c11';ctx.fillRect(bx,sy,bw,sh);
  let norm=0;for(const v of a)norm+=v;norm=norm*norm*1.05;
  for(let px=0;px<bw;px+=Math.max(1,dpr)){const u=px/bw;let r=0,im=0;
    for(let k=0;k<NMAX;k++){if(!a[k])continue;const s=a[k]*Math.sin((k+1)*Math.PI*u),w=-((k+1)**2)*t*0.6;r+=s*Math.cos(w);im+=s*Math.sin(w)}
    const d=(r*r+im*im)/norm;ctx.fillStyle=hueCol(Math.atan2(im,r));const hh=d*(sh-4*dpr);ctx.fillRect(bx+px,sb-hh,Math.max(1,dpr),hh)}
  ctx.fillStyle='rgba(238,240,245,.8)';ctx.textAlign='left';ctx.textBaseline='top';ctx.fillText('waar is het elektron',bx+6*dpr,sy+4*dpr);
  ctx.textAlign='center';ctx.fillStyle='rgba(164,170,183,.95)';ctx.fillText('muur',bx-3*dpr,H-18*dpr);ctx.fillText('muur',bx+bw+3*dpr,H-18*dpr);
}
function frame(vis){if(!vis)return;if(!reduce)t+=0.016;flash=Math.max(0,flash-0.03);
  if(pred&&!vdone&&performance.now()-predAt>2500){vdone=true;const r={kwadraat:['Precies','De treden gaan met n²: E₁, 4E₁, 9E₁... Hoe hoger, hoe groter de sprong. Druk op "Meet de energie" en je krijgt altijd precies één trede.'],
    gelijk:['Bijna','Het zijn inderdaad vaste treden, maar ze worden steeds groter: E₁, 4E₁, 9E₁, 16E₁. Dat komt doordat de energie met de golflengte in het kwadraat gaat.'],
    alles:['Nee, alleen vaste treden','Opgesloten mag het elektron alleen energieën hebben waarbij de golf precies past: E₁, 4E₁, 9E₁... Meet maar: je krijgt nooit iets ertussen.']}[pred];showVerdict('dverdict',r[0],r[1])}
  draw()}
predictWire('#dpredict','#dctrl',v=>{pred=v;predAt=performance.now();size()});
listen($('dMeas'),'click',()=>measure(1));
listen($('dMeas100'),'click',()=>{for(let i=0;i<100;i++)measure(100);$('dout').textContent='100 keer dezelfde superpositie gemaakt en gemeten. Elke keer precies één trede.'});
listen($('dClr'),'click',()=>{hist.fill(0)});
listen($('dL'),'input',e=>{L=+e.target.value;readouts()});
chips();readouts();const ro=resizeObserver(size);ro.observe($('dfw'));
return { frame, size, destroy: scope.destroy };
}
