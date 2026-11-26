/* Fase-kleurentabel en kleurhulpjes. Verbatim uit het origineel. */
/* colour table for phase */
const LR=new Uint8Array(512),LG=new Uint8Array(512),LB=new Uint8Array(512);
for(let h=0;h<512;h++){const H=h/512*360,s=.82,l=.6,a=s*Math.min(l,1-l);
  const f=n=>{const k=(n+H/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};
  LR[h]=f(0);LG[h]=f(8);LB[h]=f(4)}
function hueCol(ph){const h=((ph/(2*Math.PI)+1)%1*512)|0;return`rgb(${LR[h]},${LG[h]},${LB[h]})`}
function wl2rgb(w){let r=0,g=0,b=0;
  if(w<380)return'#6b4fa0';if(w>720)return'#7a1010';
  if(w<440){r=(440-w)/60;b=1}else if(w<490){g=(w-440)/50;b=1}else if(w<510){g=1;b=(510-w)/20}
  else if(w<580){r=(w-510)/70;g=1}else if(w<645){r=1;g=(645-w)/65}else r=1;
  return`rgb(${Math.round(r*255)},${Math.round(g*255)},${Math.round(b*255)})`}
export { LR, LG, LB, hueCol, wl2rgb };
