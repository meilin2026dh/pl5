/** Exact bounded-exclusion cost cache, extracted as a reusable research interface.
 * Source: docs/research/experiments/quotient_order_statistic_theorem_v3841.mjs
 * Frozen source blob f0b3ba07f2f312acd61ef726753a8b3ce1d47f3e.
 * INTERNAL/AI_AUTHORED. Fixed eligible IDs, nonnegative safe integer costs.
 * Returns exact cost multiset and surviving witnesses, not a prescribed global ID tie-break.
 * Query counts distinct exclusions; unknown IDs consume the same exclusion budget.
 * No runtime or storage advantage claimed; not a default filtering path.
 */
export function buildBoundedExclusionCache(items, weights, paid, coefficient, k, r) {
  const integer=x=>Number.isSafeInteger(x)&&x>=0;
  const denseEvery=(a,predicate)=>{
    if(!Array.isArray(a))return false;
    for(let i=0;i<a.length;i++)if(!Object.hasOwn(a,i)||!predicate(a[i]))return false;
    return true;
  };
  if(!denseEvery(items,x=>x!=null)||!denseEvery(weights,integer)||!Array.isArray(paid)||!integer(coefficient)||!integer(k)||!integer(r)||r===0||!integer(k+r))throw new RangeError("invalid fixed cost model");
  const q=k+r;
  const validResource=x=>integer(x)&&x<weights.length;
  if(!denseEvery(paid,validResource))throw new RangeError("invalid paid resource");
  const seen=new Set(), rows=[];
  let maxDirect=0, weightSum=0;
  for(const w of weights){weightSum+=w;if(!integer(weightSum))throw new RangeError("unsafe total weight");}
  for(const x of items){
    if(!x||!integer(x.id)||seen.has(x.id)||!integer(x.direct)||!denseEvery(x.resources,validResource))throw new RangeError("invalid or duplicate eligible ID");
    seen.add(x.id);maxDirect=Math.max(maxDirect,x.direct);
    rows.push({id:x.id,direct:x.direct,resources:new Set(x.resources)});
  }
  if(!integer(coefficient*maxDirect)||!integer(coefficient*maxDirect+weightSum))throw new RangeError("unsafe cost bound");
  rows.sort((a,b)=>a.direct-b.direct||a.id-b.id);
  const retained=[];
  let subsetTests=0;
  for(const x of rows){
    let witnesses=0;
    for(const y of retained){
      subsetTests++;
      if(y.resources.size<=x.resources.size&&[...y.resources].every(z=>x.resources.has(z)))witnesses++;
      if(witnesses===q)break;
    }
    if(witnesses<q)retained.push(x);
  }
  const paidSet=new Set(paid);
  const base=[...paidSet].reduce((s,i)=>s+weights[i],0);
  const entries=Object.freeze(retained.map(x=>{
    let cost=coefficient*x.direct+base;
    for(const i of x.resources)if(!paidSet.has(i))cost+=weights[i];
    return Object.freeze({id:x.id,cost});
  }).sort((a,b)=>a.cost-b.cost||a.id-b.id).slice(0,q));
  function query(excluded=[]){
    if(!denseEvery(excluded,integer))throw new RangeError("invalid excluded ID");
    const f=new Set(excluded);
    if(f.size>k)throw new RangeError("exclusion budget exceeded");
    return entries.filter(x=>!f.has(x.id)).slice(0,r).map(x=>({id:x.id,cost:x.cost}));
  }
  return Object.freeze({entries,query,eligibleCount:rows.length,retainedCount:retained.length,subsetTests,costEvaluations:retained.length,k,r});
}
