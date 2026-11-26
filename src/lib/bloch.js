/* Bloch-bol als SVG-string, en slepen om te draaien. Verbatim uit het origineel,
   met één toevoeging: opt.mixed tekent een label als de pijl in het midden staat
   (dat deed experiment 2 met een eigen kopie van deze functie). listen is de
   opruimbare addEventListener van de pagina. */
export function blochStr(W,view,vec,opt={}){
  const c=W/2,R=W*0.36,cy=Math.cos(view.yaw),sy=Math.sin(view.yaw),cp=Math.cos(view.pitch),sp=Math.sin(view.pitch);
  const pr=p=>{const x1=p[0]*cy-p[1]*sy,y1=p[0]*sy+p[1]*cy,y2=y1*cp-p[2]*sp,z2=y1*sp+p[2]*cp;return[c+R*x1,c-R*z2,y2]};
  const f=v=>v.toFixed(1),lb=Object.assign({z:'|0⟩',mz:'|1⟩',x:'+',mx:'−',y:'+i',my:'−i'},opt.labels||{});
  const col=opt.col||'#ff7a59';let s=`<defs><radialGradient id="bg${opt.id||''}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#2b3142"/><stop offset="1" stop-color="#11131a"/></radialGradient></defs>`;
  s+=`<circle cx="${c}" cy="${c}" r="${R}" fill="url(#bg${opt.id||''})" stroke="#3a4050"/>`;
  const ring=(fn,cl,w)=>{let fr='',bk='',pv=pr(fn(0));for(let i=1;i<=72;i++){const q=pr(fn(i/72*2*Math.PI)),sg=`M${f(pv[0])} ${f(pv[1])}L${f(q[0])} ${f(q[1])}`;if(pv[2]+q[2]>0)bk+=sg;else fr+=sg;pv=q}
    s+=`<path d="${bk}" stroke="${cl}" stroke-width="${w}" stroke-dasharray="3 4" opacity=".55" fill="none"/><path d="${fr}" stroke="${cl}" stroke-width="${w}" fill="none"/>`};
  ring(t=>[Math.cos(t),Math.sin(t),0],'#8a93a8',1.4);ring(t=>[Math.sin(t),0,Math.cos(t)],'#4a5162',1);ring(t=>[0,Math.sin(t),Math.cos(t)],'#4a5162',1);
  if(opt.axis){const a=opt.axis,p1=pr(a.map(v=>v*1.25)),p2=pr(a.map(v=>-v*1.25));s+=`<line x1="${f(p1[0])}" y1="${f(p1[1])}" x2="${f(p2[0])}" y2="${f(p2[1])}" stroke="#ffd36e" stroke-width="2" stroke-dasharray="6 5"/>`}
  const ax=[[[0,0,1],lb.z,1],[[0,0,-1],lb.mz,1],[[1,0,0],lb.x,0],[[-1,0,0],lb.mx,0],[[0,1,0],lb.y,0],[[0,-1,0],lb.my,0]];
  for(const [p,t,big] of ax){const q=pr(p),o=pr(p.map(v=>v*1.2));
    s+=`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="3" fill="${big?(p[2]>0?'#5cc8ff':'#ff7a8f'):'#8a93a8'}"/>`;
    s+=`<text x="${f(o[0])}" y="${f(o[1]+5)}" text-anchor="middle" font-size="${big?15:13}" font-weight="${big?600:400}" fill="${big?'#eef0f5':'#a4aab7'}" style="paint-order:stroke;stroke:#13151c;stroke-width:4px">${t}</text>`}
  if(opt.trail)opt.trail.forEach((p,i)=>{const q=pr(p);s+=`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="2" fill="${col}" opacity="${(0.15+0.6*i/opt.trail.length).toFixed(2)}"/>`});
  const L=Math.hypot(...vec),O=pr([0,0,0]),T=pr(vec);
  if(L<0.04){s+=`<circle cx="${f(O[0])}" cy="${f(O[1])}" r="6" fill="${col}"/>`;
    if(opt.mixed)s+=`<text x="${f(O[0]+12)}" y="${f(O[1]-10)}" font-size="13" fill="#ffb39c" style="paint-order:stroke;stroke:#13151c;stroke-width:4px">${opt.mixed}</text>`}
  else{const dx=T[0]-O[0],dy=T[1]-O[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,hl=Math.min(14,l*0.5),bx=T[0]-ux*hl,by=T[1]-uy*hl;
    s+=`<line x1="${f(O[0])}" y1="${f(O[1])}" x2="${f(bx)}" y2="${f(by)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
    s+=`<path d="M${f(T[0])} ${f(T[1])}L${f(bx-uy*7)} ${f(by+ux*7)}L${f(bx+uy*7)} ${f(by-ux*7)}Z" fill="${col}"/><circle cx="${f(O[0])}" cy="${f(O[1])}" r="3.5" fill="${col}"/>`}
  return s}
export function blochDrag(svg,view,redraw,listen){let d=null;
  listen(svg,'pointerdown',e=>{d=[e.clientX,e.clientY];svg.setPointerCapture(e.pointerId)});
  listen(svg,'pointermove',e=>{if(!d)return;view.yaw+=(e.clientX-d[0])*0.01;view.pitch=Math.max(-1.3,Math.min(1.3,view.pitch+(e.clientY-d[1])*0.01));d=[e.clientX,e.clientY];redraw()});
  listen(svg,'pointerup',()=>{d=null})}
