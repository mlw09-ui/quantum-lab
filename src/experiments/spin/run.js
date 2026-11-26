import { setV } from '../../lib/helpers.js';
import { blochStr, blochDrag } from '../../lib/bloch.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: spin. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver, predictWire, showVerdict } = scope;
const svg=$('gs'),bs=$('gbs'),view={yaw:0.55,pitch:0.32};
let th=[0,90,0],useB=true,counts=[[0,0],[0,0],[0,0]],parts=[],streaming=true,acc=0,burst=0,last={s:0,ax:0},pred=null,vdone=false,G=null;
const mags=()=>useB?[0,1,2]:[0,2];
function geom(){const W=svg.clientWidth,H=svg.clientHeight;if(!W)return null;const ms=mags(),n=ms.length,cy=H*0.5,sp=Math.min(H*0.22,60),mh=Math.min(H*0.34,96);
  const x0=W*0.06,xe=W*0.95,xs=ms.map((m,i)=>x0+(xe-x0)*(i+0.85)/(n+0.35));
  /* telefoon: de figuur is daar hoger (CSS .sgfig) en elke magneet krijgt de helft van zijn vak */
  const narrow=W<560,mw=narrow?Math.min((xe-x0)/(n+0.35)*0.5,96):Math.min(W*0.12,96);
  return{W,H,cy,sp,mw,mh,x0,xs,ms,narrow}}
const lab=a=>a===0?'Z':a===90?'X':a===180?'−Z':a+'°';
function pUp(s,a){return s===null?0.5:Math.cos((a-s)*Math.PI/360)**2}
function spawn(){if(!G||parts.length>140)return;parts.push({pts:[[G.x0+18,G.cy]],tgt:[[G.xs[0],G.cy]],atMagnet:0,s:null,dead:false})}
function advance(p){const sp=Math.max(3,G.W*0.006);
  while(p.tgt.length){const [tx,ty]=p.tgt[0],[x,y]=p.pts[0],dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
    if(d>sp){p.pts[0]=[x+dx/d*sp,y+dy/d*sp];return}
    p.pts[0]=[tx,ty];p.tgt.shift();if(p.onArrive){const f=p.onArrive;p.onArrive=null;f();return}}
  if(!p.tgt.length&&!p.onArrive){if(p.atMagnet!==undefined)decide(p);else p.dead=true}}
function routeTo(p,i){p.atMagnet=i;p.tgt=[[G.xs[i],G.cy]]}
function decide(p){const i=p.atMagnet,m=G.ms[i],a=th[m],up=Math.random()<pUp(p.s,a);p.s=up?a:a+180;counts[m][up?0:1]++;last={s:p.s,ax:a};p.atMagnet=undefined;
  const xo=G.xs[i]+G.mw/2+16,yo=G.cy+(up?-G.sp:G.sp);
  if(up&&i<G.ms.length-1){p.tgt=[[xo,yo],[xo+20,yo]];p.onArrive=null;p.tgt.push([G.xs[i+1]-G.mw/2-6,G.cy]);p.atMagnet=i+1;p.tgt.push([G.xs[i+1],G.cy])}
  else{p.tgt=[[xo,yo],[Math.min(G.W-10,xo+40),yo]]}
  if(!vdone&&pred&&useB&&th[0]===0&&th[1]===90&&th[2]===0){const c=counts[2];if(c[0]+c[1]>=40){vdone=true;const pct=Math.round(c[1]/(c[0]+c[1])*100),r={
    '50':['Precies','Ongeveer de helft gaat weer omlaag ('+pct+'%). De X-meting heeft de Z-informatie gewist.'],
    '0':['Verrassend, toch?','Je zou denken dat ze nog omhoog waren, maar '+pct+'% gaat omlaag. Meten langs X wist wat het atoom over Z "wist".'],
    '100':['Net niet','X keert ze niet om, het maakt ze 50/50: '+pct+'% gaat omlaag. Langs Z is het atoom na de X-meting weer een muntje.']}[pred];
    showVerdict('gverdict',r[0],r[1]+' Zet magneet 2 eens uit.')}}}
function step(){for(const p of parts){if(p.atMagnet!==undefined&&!p.tgt.length){decide(p);continue}advance(p)}parts=parts.filter(p=>!p.dead)}
function draw(){G=geom();if(!G)return;const {W,H,cy,sp,mw,mh,xs,ms}=G;let s='';
  s+=`<rect x="${G.x0-8}" y="${cy-22}" width="34" height="44" rx="8" fill="#3a3f4e"/><text x="${G.x0+9}" y="${cy+46}" text-anchor="middle" font-size="13" fill="#a4aab7">oven</text>`;
  xs.forEach((x,i)=>{const m=ms[i],a=th[m],last=i===ms.length-1,xo=x+mw/2+16;
    s+=`<path d="M${x+mw/2} ${cy}L${xo} ${cy-sp}" stroke="#2c3140" stroke-width="10" stroke-linecap="round"/><path d="M${x+mw/2} ${cy}L${xo} ${cy+sp}" stroke="#2c3140" stroke-width="10" stroke-linecap="round"/>`;
    s+=`<rect x="${x-mw/2}" y="${cy-mh/2}" width="${mw}" height="${mh}" rx="10" fill="#1e222d" stroke="#3a4050"/>`;
    const r=Math.min(mw,mh)*(G.narrow?0.34:0.26),ang=a*Math.PI/180;s+=`<circle cx="${x}" cy="${cy-4}" r="${r}" fill="none" stroke="#3a4050"/><line x1="${x-Math.sin(ang)*r}" y1="${cy-4+Math.cos(ang)*r}" x2="${x+Math.sin(ang)*r}" y2="${cy-4-Math.cos(ang)*r}" stroke="#ffd36e" stroke-width="3" stroke-linecap="round"/><circle cx="${x+Math.sin(ang)*r}" cy="${cy-4-Math.cos(ang)*r}" r="4" fill="#ffd36e"/>`;
    s+=`<text x="${x}" y="${cy+mh/2-8}" text-anchor="middle" font-size="14" font-weight="600" fill="#eef0f5">${lab(a)}</text><text x="${x}" y="${cy-mh/2-8}" text-anchor="middle" font-size="13" fill="#a4aab7">magneet ${m+1}</text>`;
    const c=counts[m],tot=c[0]+c[1]||1;
    s+=`<text x="${Math.min(xo+4,W-34)}" y="${cy+sp+24}" font-size="13" fill="#ff7a8f">↓ ${c[1]}</text>`;
    s+=`<text x="${Math.min(xo+4,W-34)}" y="${cy-sp-12}" font-size="13" fill="#5cc8ff">↑ ${c[0]}</text>`;
    if(last&&c[0]+c[1]>0)s+=`<text x="${W-6}" y="${cy+sp+44}" text-anchor="end" font-size="13" fill="#a4aab7">${Math.round(c[1]/tot*100)}% ↓</text>`;
    if(!last)s+=`<rect x="${xo-4}" y="${cy+sp-8}" width="8" height="16" rx="2" fill="#5a6072"/>`});
  for(const p of parts){const [x,y]=p.pts[0];s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${G.narrow?4:3.2}" fill="#eafff5"/>`}
  svg.innerHTML=s}
function drawBloch(){const W=bs.clientWidth;if(!W)return;const r=last.s*Math.PI/180,a=last.ax*Math.PI/180;
  bs.innerHTML=blochStr(W,view,[Math.sin(r),0,Math.cos(r)],{id:'g',axis:[Math.sin(a),0,Math.cos(a)],labels:{z:'↑ Z',mz:'↓ Z',x:'+X',mx:'−X',y:'+Y',my:'−Y'}})}
blochDrag(bs,view,drawBloch,listen);
function klassiek(){const s=$('gks'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const w=(W-40)/2;let o='';
  [[0,'Klassiek verwacht'],[1,'Gemeten']].forEach(([k,t])=>{const x=10+k*(w+20);o+=`<rect x="${x}" y="24" width="${w}" height="${H-34}" rx="12" fill="#06070a" stroke="#272b36"/><text x="${x+12}" y="16" font-size="14" fill="#a4aab7">${t}</text>`;
    const cx=x+w/2,cy=24+(H-34)/2;if(!k)o+=`<ellipse cx="${cx}" cy="${cy}" rx="${w*0.14}" ry="${(H-34)*0.36}" fill="#eafff5" opacity=".55"/>`;
    else o+=`<ellipse cx="${cx}" cy="${cy-(H-34)*0.24}" rx="${w*0.16}" ry="${(H-34)*0.11}" fill="#5cc8ff"/><ellipse cx="${cx}" cy="${cy+(H-34)*0.24}" rx="${w*0.16}" ry="${(H-34)*0.11}" fill="#ff7a8f"/>`});s.innerHTML=o}
function readouts(){for(const [k,id] of [[0,'gA'],[1,'gB'],[2,'gC']]){$('gv'+id[1]).textContent=lab(th[k]);setV($(id))}
  const ms=mags(),lm=ms[ms.length-1],c=counts[lm],tot=c[0]+c[1];$('gDown').textContent=tot?Math.round(c[1]/tot*100)+'%':'—';
  const prev=th[ms[ms.length-2]];$('gPred').textContent=Math.round((1-pUp(prev,th[lm]))*100)+'%';$('gStream').textContent=streaming?'Stroom uit':'Stroom aan';$('gC').disabled=false}
function reset(){counts=[[0,0],[0,0],[0,0]];parts=[];readouts()}
function size(){draw();drawBloch();klassiek()}
let fc=0;
function frame(vis){if(!vis)return;if(!G)G=geom();if(!G)return;
  if(streaming&&pred){acc+=0.18;while(acc>=1){spawn();acc--}}if(burst>0){spawn();spawn();burst-=2}
  step();step();draw();if(fc%4===0){readouts();drawBloch()}fc++}
predictWire('#gpredict','#gctrl',v=>{pred=v;th=[0,90,0];useB=true;$('gA').value=0;$('gB').value=90;$('gC').value=0;$('gUseB').checked=true;reset();size()});
listen($('gStream'),'click',()=>{streaming=!streaming;readouts()});
listen($('g1'),'click',()=>spawn());listen($('g100'),'click',()=>{burst+=100});listen($('gClr'),'click',reset);
[['gA',0],['gB',1],['gC',2]].forEach(([id,k])=>listen($(id),'input',e=>{th[k]=+e.target.value;reset()}));
listen($('gUseB'),'change',e=>{useB=e.target.checked;$('gB').disabled=!useB;reset();G=geom();draw()});
readouts();const ro=resizeObserver(()=>{parts=[];G=geom();size()});ro.observe($('gfw'));ro.observe($('gbf'));ro.observe($('gkf'));
return { frame, size, destroy: scope.destroy };
}
