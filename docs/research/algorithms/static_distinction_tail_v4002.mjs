/** INTERNAL/AI_AUTHORED. Exact bounded static distinction null distribution.
 * Extends V3.8.8 fixed-size comparator from moments to inclusive upper tails.
 * Fixed partition and uniform k-subset on 1..32 abstract identities only.
 * Integer counts <= 2^32; unattainable observed scores rejected.
 * Not a historical or search-adaptive evidence certificate.
 */
export function exactDistinctionTail(sizes,k,observed){
  if(!Array.isArray(sizes)||sizes.length>32)throw new RangeError("bounded partition");
  let n=0,maxD=0;
  for(let i=0;i<sizes.length;i++){
    const s=sizes[i];
    if(!Object.hasOwn(sizes,i)||!Number.isSafeInteger(s)||s<1||s>32)throw new RangeError("invalid atom size");
    n+=s;maxD+=Math.floor(s*s/4);
  }
  if(n<1||n>32||!Number.isSafeInteger(k)||k<0||k>n||!Number.isSafeInteger(observed)||observed<0||observed>maxD)throw new RangeError("invalid bounded input");
  // Exact integer counts, each at most 2^32. DP index: selected count and score.
  const choose=(s)=>{const v=[1];for(let i=1;i<=s;i++)v.push(v[i-1]*(s-i+1)/i);return v;};
  const width=maxD+1;
  let dp=new Float64Array((k+1)*width);dp[0]=1;
  let seen=0,cap=0;
  for(const s of sizes){
    const next=new Float64Array(dp.length),c=choose(s);
    for(let j=0;j<=Math.min(seen,k);j++)for(let d=0;d<=cap;d++){
      const v=dp[j*width+d];if(!v)continue;
      for(let t=0;t<=Math.min(s,k-j);t++)next[(j+t)*width+d+t*(s-t)]+=v*c[t];
    }
    dp=next;seen+=s;cap+=Math.floor(s*s/4);
  }
  const counts=Array.from(dp.slice(k*width,(k+1)*width));
  const total=counts.reduce((a,b)=>a+b,0),tail=counts.slice(observed).reduce((a,b)=>a+b,0);
  if(total!==choose(n)[k]||!counts.every(Number.isSafeInteger))throw Error("exact count invariant");
  if(!counts[observed])throw new RangeError("unattainable observed score");
  return {total,tail,counts,degenerate:counts.filter(Boolean).length===1};
}
