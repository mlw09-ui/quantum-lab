/* 1D radix-2 FFT (experiment 3 en 5). Verbatim uit het origineel. */
export function makeFFT(n){const co=new Float64Array(n/2),si=new Float64Array(n/2),rv=new Uint16Array(n),bits=Math.round(Math.log2(n));
  for(let k=0;k<n/2;k++){co[k]=Math.cos(2*Math.PI*k/n);si[k]=-Math.sin(2*Math.PI*k/n)}
  for(let i=0;i<n;i++){let r=0,x=i;for(let b=0;b<bits;b++){r=(r<<1)|(x&1);x>>=1}rv[i]=r}
  return (r,m,inv)=>{
    for(let a=0;a<n;a++){const b=rv[a];if(b>a){let t=r[a];r[a]=r[b];r[b]=t;t=m[a];m[a]=m[b];m[b]=t}}
    for(let s=2;s<=n;s<<=1){const h=s>>1,st=n/s;
      for(let o=0;o<n;o+=s)for(let k=0;k<h;k++){const c=co[k*st],sn=inv?-si[k*st]:si[k*st],p=o+k,q=p+h;
        const tr=r[q]*c-m[q]*sn,ti=r[q]*sn+m[q]*c;r[q]=r[p]-tr;m[q]=m[p]-ti;r[p]+=tr;m[p]+=ti}}}}
