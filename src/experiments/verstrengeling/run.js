import { nl, setV } from '../../lib/helpers.js';
import { createScope } from '../../lib/scope.js';

/* Experiment: verstrengeling. Code verbatim uit de originele index.html, alleen verpakt in mount(). */
export function mount(root) {
const scope = createScope(root), { $, listen, resizeObserver, predictWire, showVerdict } = scope;
let mode='k',sheet=[1,1,1,1],rnd=false,ang=[0,0,0,0],st=null,pred=null,vdone=false,quantumRuns=0,last=null,anim=1;
function clear(){st={n:[0,0,0,0],sum:[0,0,0,0],win:0,tot:0,aPlus:0}}clear();
function round(){const x=Math.random()<.5?0:1,y=Math.random()<.5?0:1;let A,B;
  if(mode==='k'){const s=rnd?[0,0,0,0].map(()=>Math.random()<.5?1:-1):sheet;A=s[x];B=s[2+y]}
  else{const d=(ang[x]-ang[2+y])*Math.PI/180;A=Math.random()<.5?1:-1;B=Math.random()<(1+Math.cos(d))/2?A:-A}
  const c=x*2+y;st.n[c]++;st.sum[c]+=A*B;st.tot++;if(A>0)st.aPlus++;const ok=(x&&y)?A!==B:A===B;if(ok)st.win++;last={x,y,A,B,ok};return ok}
function E(c){return st.n[c]?st.sum[c]/st.n[c]:0}
function S(){return E(0)+E(1)+E(2)-E(3)}
function sheetUI(){const L=['Alice, vraag 1','Alice, vraag 2','Bob, vraag 1','Bob, vraag 2'];
  $('bsheet').innerHTML=sheet.map((v,i)=>`<button class="sbtn${v>0?' p':''}" data-i="${i}"><small>${L[i]}</small><b>${v>0?'+':'−'}</b></button>`).join('');
  for(const b of $('bsheet').children)listen(b,'click',()=>{const i=+b.dataset.i;sheet[i]*=-1;sheetUI();clear();ui()})}
function ui(){
  for(const b of $('bmode').children)b.classList.toggle('on',b.dataset.m===mode);$('bK').hidden=mode!=='k';$('bQ').hidden=mode!=='q';
  [['ba1',0],['ba2',1],['bb1',2],['bb2',3]].forEach(([id,k])=>{$('bv'+id.slice(1)).textContent=String(ang[k]).replace('.',',')+'°';setV($(id))});
  const w=st.tot?st.win/st.tot:0;$('bWin').textContent=st.tot?nl(w*100,1)+'%':'—';$('bN').textContent=st.tot.toLocaleString('nl-NL');$('bS').textContent=st.tot?nl(S()):'—';
  $('bfill').style.width=st.tot?Math.max(0,Math.min(100,(w-0.5)/0.4*100))+'%':'0%';$('bfill').classList.toggle('over',w>0.76&&st.tot>200);
  const V=['1','2'];let h='<thead><tr><th>Vragen</th><th>Rondes</th><th>Gelijk</th><th>Winst bij</th></tr></thead><tbody>';
  for(let c=0;c<4;c++){const x=c>>1,y=c&1,n=st.n[c],eq=n?(1+E(c))/2:0;h+=`<tr><td>Alice ${V[x]}, Bob ${V[y]}</td><td>${n}</td><td>${n?Math.round(eq*100)+'%':'—'}</td><td>${x&&y?'verschillend':'gelijk'}</td></tr>`}
  $('btab').innerHTML=h+'</tbody>';
  $('bAl').textContent=st.tot?`Alice alleen ziet in ${Math.round(st.aPlus/st.tot*100)}% van de rondes een +. ${mode==='q'?'Wat Bob ook kiest, dat blijft rond de 50%.':''}`:'';
}
const sv=$('bsc');
function scene(){const W=sv.clientWidth,H=sv.clientHeight;if(!W)return;const cy=H*0.5,ax=W*0.14,bx=W*0.86,sx=W*0.5;let s='';
  s+=`<line x1="${ax}" y1="${cy}" x2="${bx}" y2="${cy}" stroke="#272b36" stroke-width="2" stroke-dasharray="4 6"/>`;
  s+=`<circle cx="${sx}" cy="${cy}" r="${Math.min(26,H*0.14)}" fill="#3a3f4e"/><text x="${sx}" y="${cy+Math.min(26,H*0.14)+20}" text-anchor="middle" font-size="13" fill="#a4aab7">bron</text>`;
  const person=(x,name,q,ans,a)=>{const r=Math.min(34,H*0.2);let o=`<circle cx="${x}" cy="${cy}" r="${r}" fill="#1e222d" stroke="#3a4050"/>`;
    if(mode==='q'){const t=a*Math.PI/180;o+=`<line x1="${x-Math.sin(t)*r*0.75}" y1="${cy+Math.cos(t)*r*0.75}" x2="${x+Math.sin(t)*r*0.75}" y2="${cy-Math.cos(t)*r*0.75}" stroke="#ffd36e" stroke-width="3" stroke-linecap="round"/>`}
    o+=`<text x="${x}" y="${cy-r-12}" text-anchor="middle" font-size="15" font-weight="600" fill="#eef0f5">${name}</text>`;
    if(q!==null)o+=`<text x="${x}" y="${cy+r+20}" text-anchor="middle" font-size="13" fill="#a4aab7">vraag ${q+1}</text>`;
    if(ans!==null&&anim>=1)o+=`<circle cx="${x}" cy="${cy}" r="${r*0.45}" fill="${ans>0?'#7ee0a0':'#b49cff'}"/><text x="${x}" y="${cy+6}" text-anchor="middle" font-size="18" font-weight="700" fill="#0b0c11">${ans>0?'+':'−'}</text>`;return o};
  const L=last||{x:null,y:null,A:null,B:null};s+=person(ax,'Alice',L.x,L.A,ang[L.x??0])+person(bx,'Bob',L.y,L.B,ang[2+(L.y??0)]);
  if(anim<1){const d=(bx-sx-40)*anim;s+=`<circle cx="${sx-d}" cy="${cy}" r="6" fill="#ff7a59"/><circle cx="${sx+d}" cy="${cy}" r="6" fill="#ff7a59"/><line x1="${sx-d}" y1="${cy}" x2="${sx+d}" y2="${cy}" stroke="#ff7a59" stroke-opacity=".35" stroke-width="2"/>`}
  if(last&&anim>=1)s+=`<text x="${sx}" y="${H-12}" text-anchor="middle" font-size="14" font-weight="600" fill="${last.ok?'#7ee0a0':'#ff7a8f'}">${last.ok?'gewonnen':'verloren'}</text>`;
  sv.innerHTML=s}
const cs=$('bcs');
function chart(){const W=cs.clientWidth,H=cs.clientHeight;if(!W)return;const l=40,r=12,t=14,b=34,X=d=>l+d/180*(W-l-r),Y=e=>t+(1-(e+1)/2)*(H-t-b);let s='';
  for(const e of [-1,0,1])s+=`<line x1="${l}" x2="${W-r}" y1="${Y(e)}" y2="${Y(e)}" stroke="#272b36"/><text x="${l-6}" y="${Y(e)+4}" text-anchor="end" font-size="13" fill="#a4aab7">${Math.round((e+1)*50)}%</text>`;
  for(const d of [0,45,90,135,180])s+=`<text x="${X(d)}" y="${H-12}" text-anchor="middle" font-size="13" fill="#a4aab7">${d}°</text>`;
  let q='',k='';for(let d=0;d<=180;d+=2){q+=(d?'L':'M')+X(d).toFixed(1)+' '+Y(Math.cos(d*Math.PI/180)).toFixed(1);k+=(d?'L':'M')+X(d).toFixed(1)+' '+Y(1-2*d/180).toFixed(1)}
  s+=`<path d="${k}" fill="none" stroke="#8a93a8" stroke-width="2" stroke-dasharray="6 5"/><path d="${q}" fill="none" stroke="#5cc8ff" stroke-width="3"/>`;
  s+=`<line x1="${X(45)}" x2="${X(45)}" y1="${Y(Math.cos(Math.PI/4))}" y2="${Y(0.5)}" stroke="#ff7a59" stroke-width="3"/><text x="${X(45)+8}" y="${Y(0.62)}" font-size="13" fill="#ffb39c" style="paint-order:stroke;stroke:#101219;stroke-width:4px">extra</text>`;
  cs.innerHTML=s}
function size(){scene();chart()}
function frame(vis){if(!vis)return;if(anim<1){anim=Math.min(1,anim+0.05);scene()}}
function check(){if(mode==='q'&&st.tot>=1000)quantumRuns++;
  if(pred&&!vdone&&quantumRuns>0&&st.win/st.tot>0.8){vdone=true;const w=nl(st.win/st.tot*100,1)+'%',r={
    nee:['Precies',`Verstrengeld haal je ${w}. Geen spiekbriefje komt boven 75%. Einstein dacht dat er een verborgen afspraak moest zijn; dit spel bewijst dat dat niet kan.`],
    ja:['Helaas, het briefje verliest',`Verstrengeld haal je ${w}, en geen enkel briefje komt boven 75%. Probeer ze gerust allemaal.`],
    alles:['Te optimistisch',`Elk briefje verliest minstens één van de vier vraagcombinaties, dus maximaal 75%. Verstrengeld haal je ${w}, en ook dat is niet 100%.`]}[pred];showVerdict('bverdict',r[0],r[1])}}
predictWire('#bpredict','#bctrl',v=>{pred=v;ui();size()});
for(const b of $('bmode').children)listen(b,'click',()=>{mode=b.dataset.m;clear();last=null;ui();scene()});
listen($('bRand'),'change',e=>{rnd=e.target.checked;clear();ui()});
[['ba1',0],['ba2',1],['bb1',2],['bb2',3]].forEach(([id,k])=>listen($(id),'input',e=>{ang[k]=+e.target.value;clear();ui();scene()}));
listen($('bBest'),'click',()=>{ang=[0,90,45,315];['ba1','ba2','bb1','bb2'].forEach((id,k)=>$(id).value=ang[k]);clear();ui();scene()});
listen($('bRun'),'click',()=>{for(let i=0;i<1000;i++)round();anim=1;ui();scene();check()});
listen($('bOne'),'click',()=>{round();anim=0;ui();scene()});
listen($('bClr'),'click',()=>{clear();last=null;ui();scene()});
sheetUI();ui();const ro=resizeObserver(size);ro.observe($('bfw'));ro.observe($('bcf'));
return { frame, size, destroy: scope.destroy };
}
