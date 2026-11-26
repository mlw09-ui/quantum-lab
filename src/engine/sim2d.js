/* 2D split-step Fourier-engine voor de dubbele spleet (experiment 1 en 2).
   Alles hieronder is letterlijk de originele code; alleen import/export toegevoegd. */
import { N, B, DT, XS, WX, WT } from './grid.js';

/* FFT tables */
const CO=new Float64Array(N/2),SI=new Float64Array(N/2),REV=new Uint16Array(N);
for(let k=0;k<N/2;k++){CO[k]=Math.cos(2*Math.PI*k/N);SI[k]=-Math.sin(2*Math.PI*k/N)}
for(let i=0;i<N;i++){let r=0,x=i;for(let b=0;b<8;b++){r=(r<<1)|(x&1);x>>=1}REV[i]=r}
function fft1(r,m,inv){
  for(let a=0;a<N;a++){const b=REV[a];if(b>a){let t=r[a];r[a]=r[b];r[b]=t;t=m[a];m[a]=m[b];m[b]=t}}
  for(let s=2;s<=N;s<<=1){const h=s>>1,st=N/s;
    for(let o=0;o<N;o+=s){for(let k=0;k<h;k++){
      const c=CO[k*st],sn=inv?-SI[k*st]:SI[k*st],p=o+k,q=p+h;
      const tr=r[q]*c-m[q]*sn,ti=r[q]*sn+m[q]*c;
      r[q]=r[p]-tr;m[q]=m[p]-ti;r[p]+=tr;m[p]+=ti}}}
}
const cr=new Float64Array(N),ci=new Float64Array(N);
function fft2(re,im,inv){
  for(let y=0;y<N;y++)fft1(re.subarray(y*N,y*N+N),im.subarray(y*N,y*N+N),inv);
  for(let x=0;x<N;x++){
    for(let y=0;y<N;y++){cr[y]=re[y*N+x];ci[y]=im[y*N+x]}
    fft1(cr,ci,inv);
    for(let y=0;y<N;y++){re[y*N+x]=cr[y];im[y*N+x]=ci[y]}
  }
}
/* kinetic propagator (with 1/N² of the inverse FFT folded in) and edge absorber */
const KC=new Float64Array(N*N),KS=new Float64Array(N*N),ABS=new Float64Array(N*N);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const kx=2*Math.PI*(i<N/2?i:i-N)/N,ky=2*Math.PI*(j<N/2?j:j-N)/N,ph=-(kx*kx+ky*ky)/2*DT;
  KC[j*N+i]=Math.cos(ph)/(N*N);KS[j*N+i]=Math.sin(ph)/(N*N);
  const dx=Math.min(i,N-1-i),dy=Math.min(j,N-1-j);let a=1;
  if(dx<B)a*=Math.exp(-0.35*(((B-dx)/B)**2)*DT);
  if(dy<B)a*=Math.exp(-0.35*(((B-dy)/B)**2)*DT);
  ABS[j*N+i]=a;
}
class Sim{
  constructor(p,acc){
    this.p=p;this.acc=acc;this.re=new Float64Array(N*N);this.im=new Float64Array(N*N);
    this.m=new Float64Array(N*N);this.P=new Float64Array(N);this.C=new Float64Array(N);this.S=new Float64Array(N);this.max=Math.ceil(320/p.k/DT)+120;
    const lo1=128-p.d/2-p.w/2,lo2=128+p.d/2-p.w/2;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const i=y*N+x;let v=ABS[i];
      if(x>=WX&&x<WX+WT){
        const o1=p.mode!=='onder'&&y>=lo1&&y<lo1+p.w,o2=p.mode!=='boven'&&y>=lo2&&y<lo2+p.w;
        if(!(o1||o2))v=0;
      }
      this.m[i]=v;
    }
    this.reset();
  }
  reset(){
    const k=this.p.k;
    for(let y=0;y<N;y++){const gy=Math.exp(-((y-127.5)**2)/(4*36*36));
      for(let x=0;x<N;x++){const g=gy*Math.exp(-((x-52)**2)/(4*81)),i=y*N+x;
        this.re[i]=g*Math.cos(k*x);this.im[i]=g*Math.sin(k*x)}}
    this.steps=0;this.peak=0;this.done=false;this.pkL=0;this.pkR=0;
  }
  step(){
    const re=this.re,im=this.im,m=this.m,n=N*N;
    for(let i=0;i<n;i++){re[i]*=m[i];im[i]*=m[i]}
    fft2(re,im,false);
    for(let i=0;i<n;i++){const a=re[i],b=im[i],c=KC[i],s=KS[i];re[i]=a*c-b*s;im[i]=a*s+b*c}
    fft2(re,im,true);
    this.steps++;
    if(this.acc)for(let y=0;y<N;y++){const i=y*N+XS,j=(255-y)*N+XS;this.P[y]+=re[i]*re[i]+im[i]*im[i];this.C[y]+=re[i]*re[j]+im[i]*im[j];this.S[y]+=re[i]*im[j]-im[i]*re[j]}
    if(this.steps%10===0){
      let t=0;for(let y=0;y<N;y++)for(let x=WX+WT;x<N;x++){const i=y*N+x;t+=re[i]*re[i]+im[i]*im[i]}
      if(t>this.peak)this.peak=t;
      if((this.steps>80&&t<0.01*this.peak)||this.steps>this.max)this.done=true;
    }
  }
}
export { fft1, fft2, KC, KS, ABS, Sim };
