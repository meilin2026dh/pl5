/** V4.1 bounded Boolean replacement audit; INTERNAL/AI_AUTHORED. Static only. */
export function boundedReplacement(base,target,N){
 if(!Number.isSafeInteger(N)||N<1||base.length<2)throw Error("invalid domain");
 const all=[...base,target],ids=new Set(all.map(x=>x.id));
 if(ids.size!==all.length||all.some(x=>typeof x.id!=="string"||!x.id||!(x.mask instanceof Uint8Array)||x.mask.length!==Math.ceil(N/8)))throw Error("invalid masks");
 const pack=m=>{const w=new Uint32Array(Math.ceil(N/32));for(let i=0;i<m.length;i++)w[i>>2]|=m[i]<<((i&3)*8);if(N%32)w[w.length-1]&=0xffffffff>>>(32-N%32);return w};
 const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
 const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=pop(a[i]&b[i]);return s};
 const T=pack(target.mask),K=dot(T,T),B=base.map(x=>{const w=pack(x.mask);return {id:x.id,w,n:dot(w,w),p:dot(w,T)}});
 // The canonical table bit i represents the output for input cell i; tie => 0.
 const fit=(n,p)=>{let loss=0,table=0;for(let i=0;i<n.length;i++){if(p[i]<0||p[i]>n[i])throw Error("contingency");loss+=Math.min(p[i],n[i]-p[i]);if(p[i]>n[i]-p[i])table|=1<<i}return {loss,table}};
 const zero=fit([N],[K]);let one=null,two=null,pairs=0;
 for(const a of B){const q={ids:[a.id],...fit([N-a.n,a.n],[K-a.p,a.p])};if(!one||q.loss<one.loss)one=q}
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
  const a=B[i],b=B[j];let ab=0,abt=0;
  for(let k=0;k<T.length;k++){const v=a.w[k]&b.w[k];ab+=pop(v);abt+=pop(v&T[k])}
  const n=[N-a.n-b.n+ab,a.n-ab,b.n-ab,ab],p=[K-a.p-b.p+abt,a.p-abt,b.p-abt,abt];
  const q={ids:[a.id,b.id],...fit(n,p)};if(!two||q.loss<two.loss)two=q;pairs++;
 }
 if(two.loss>one.loss||one.loss>zero.loss)throw Error("nested optimum");
 return {domain:N,referenceCount:base.length,targetId:target.id,K,pairs,zero,one,two};
}
export function testBoundedReplacement(boundedReplacement){
 const item=(id,m)=>({id,mask:Uint8Array.of(m)});let cases=0;
 // Independent enumeration of all Boolean truth tables on every 4-item pair of masks.
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const x=boundedReplacement([item("a",a),item("b",b)],item("t",t),4);
  let best=5,first=-1;
  for(let f=0;f<16;f++){let d=0;for(let i=0;i<4;i++)d+=Number(((f>>>(((a>>>i)&1)+2*((b>>>i)&1)))&1)!==((t>>>i)&1));if(d<best){best=d;first=f}}
  if(x.two.loss!==best||x.two.table!==first)throw Error("brute-force oracle");cases++;
 }
 // Non-byte-aligned input: padding bits must not affect results.
 const x=boundedReplacement([item("a",255),item("b",248)],item("t",248),3);
 if(x.K!==0||x.two.loss!==0)throw Error("tail padding");
 return cases;
}
export const frozenBoundedLocal={"domain":100000,"referenceCount":17,"targetId":"V410_006","K":45272,"pairs":136,"zero":{"loss":45272,"table":0},"one":{"ids":["det_H_gt_0"],"loss":40597,"table":2},"two":{"ids":["mod2_zero","det_H_gt_0"],"loss":40597,"table":12}};
