/** INTERNAL/AI_AUTHORED — reusable exact equivalent conjunction pruning.
 * Reuses V3.7.35 exact subset equivalence (blob 073feaf174a8c4e04cda5d42fe42c89c9bb7fa57)
 * and V3.7.31 scalar-order Bellman recurrence (blob c8b1ee23aecb015c3cfcc4eaa58bf37fe49bc27b).
 * Fixed 1..12 BigInt KEEP masks, size 1..100000, optional hard KEEP mask.
 * Objective: minimize rule count, then scalar short-circuit checks, then genome.
 * Order ties use lexicographic index order. No minimum-active or nonempty constraint:
 * empty hard/final domains and empty chosen subsets are legitimate.
 * Count equality implies identity equality ONLY because subsets are nested above full conjunction.
 * Count census uses rejection signatures (same convention as static_interactions_v3782)
 * and subset zeta transform; no array of per-subset full candidate bitmaps.
 * Complexity O(n*size + n^2*2^n) time including order tie handling,
 * O(size + n*2^n) auxiliary storage (excluding input/output bitmaps).
 * candidateMask is BigInt; serialize explicitly if needed. Work counts scalar checks,
 * not measured runtime. No history, timing or default-path advantage claimed.
 */
export function exactEquivalentPruning(masks,size,hard) {
  if(!Number.isSafeInteger(size)||size<1||size>100000||!Array.isArray(masks)||masks.length<1||masks.length>12)throw new RangeError("bounded inventory: 1..12 rules, 1..100000 identities");
  const full=(1n<<BigInt(size))-1n;
  if(hard===undefined)hard=full;
  const valid=x=>typeof x==="bigint"&&x>=0n&&x<=full;
  if(!valid(hard))throw new RangeError("invalid hard mask");
  for(let i=0;i<masks.length;i++)if(!Object.hasOwn(masks,i)||!valid(masks[i]))throw new RangeError("invalid keep mask");
  const n=masks.length,total=1<<n,all=total-1;
  const signatures=new Uint16Array(size),sums=new Uint32Array(total);
  function eachSetBit(mask,visit){
    const hex=mask.toString(16);
    for(let j=0;j<hex.length;j++){
      const v=parseInt(hex[hex.length-1-j],16);
      for(let b=0;b<4;b++)if(v&(1<<b))visit(4*j+b);
    }
  }
  // A rule subset survives iff disjoint from the identity's exclusion signature.
  for(let i=0;i<n;i++)eachSetBit(hard&~masks[i],id=>{signatures[id]|=1<<i;});
  eachSetBit(hard,id=>{sums[signatures[id]]++;});
  // Subset zeta transform: sums[t] = sum of histogram entries indexed by subsets of t.
  for(let i=0;i<n;i++)for(let s=0;s<total;s++)if(s&(1<<i))sums[s]+=sums[s^(1<<i)];
  const counts=Array.from({length:total},(_,s)=>sums[all^s]);
  const work=new Uint32Array(total),lengths=new Uint8Array(total),orders=Array(total);
  orders[0]=[];
  let transitions=0;
  function lexLess(a,b){
    for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]<b[i];
    return false;
  }
  for(let s=1;s<total;s++){
    lengths[s]=lengths[s&(s-1)]+1;
    let best=Infinity,order=null;
    for(let i=0;i<n;i++)if(s&(1<<i)){
      const parent=s^(1<<i),cost=work[parent]+counts[parent];
      transitions++;
      if(cost>best)continue;
      const candidate=[...orders[parent],i];
      if(cost<best||lexLess(candidate,order)){best=cost;order=candidate;}
    }
    work[s]=best;orders[s]=order;
  }
  // Every subset conjunction contains the full conjunction: equal cardinality proves exact equality.
  const retained=counts[all],cores=[];
  let best=all,equivalents=0,essential=all;
  for(let s=0;s<total;s++)if(counts[s]===retained){
    equivalents++;essential&=s;
    let minimal=true;
    for(let i=0;i<n;i++)if((s&(1<<i))&&counts[s^(1<<i)]===retained){minimal=false;break;}
    if(minimal)cores.push(s);
    if(lengths[s]<lengths[best]||(lengths[s]===lengths[best]&&(work[s]<work[best]||(work[s]===work[best]&&s<best))))best=s;
  }
  let target=hard,reconstructed=hard;
  for(let i=0;i<n;i++){target&=masks[i];if(best&(1<<i))reconstructed&=masks[i];}
  if(target!==reconstructed)throw Error("exact bitmap preservation invariant");
  return {base:counts[0],retained,subsets:total,transitions,equivalentSubsets:equivalents,minimalCores:cores,essentialGenome:essential,chosenGenome:best,chosenRuleCount:lengths[best],chosenOrder:orders[best],chosenWork:work[best],originalWork:work[all],originalOrder:orders[all],candidateMask:target,counts,work:Array.from(work)};
}
