/* Kleine gedeelde hulpjes. Verbatim uit het origineel. */
export const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const nl=(v,d=2)=>v.toFixed(d).replace('.',',');
export function setV(e){e.style.setProperty('--v',((e.value-e.min)/(e.max-e.min)*100)+'%')}
export function fitCanvas(cv){const r=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(cv.clientWidth*r));cv.height=Math.max(1,Math.round(cv.clientHeight*r));return r}
