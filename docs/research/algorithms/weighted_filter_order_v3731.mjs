/** INTERNAL/AI_AUTHORED — exact weighted scalar filtering order from a complete frozen intersection count table.
 * Extends V3.7.31 Bellman recurrence (blob c8b1ee23aecb015c3cfcc4eaa58bf37fe49bc27b).
 * Reuse counts from exact_equivalent_pruning_v3735.mjs, not a second mask census.
 * counts[S] is the retained cardinality after applying rules in subset S, incl. hard domain.
 * Nonnegative integer per-rule cost is constant for every surviving identity; no shared or adaptive costs.
 * All n rules are executed in a fixed order, 1..12 rules and base <=100000.
 * Exact cost, lexicographically smallest optimal order; no claim from low-order counts alone.
 * O(n*2^n) validation and optimization, O(2^n) auxiliary space; count-table construction excluded.
 * Greedy and fixed order are separate baselines. Optimization overhead is NOT inferred from transition counts.
 * Optional offlineCost must include all incremental setup/optimization costs in same model units.
 * Strict break-even is a decimal string (integer number of identical executions); null if no saving or no cost supplied.
 * No actual runtime, history or default-path advantage claimed.
 */
export function optimizeWeightedOrder(counts,weights,offlineCost){
  const integer=x=>Number.isSafeInteger(x)&&x>=0;
  const dense=(a,n,p)=>Array.isArray(a)&&a.length===n&&Array.from({length:n},(_,i)=>Object.hasOwn(a,i)&&p(a[i])).every(Boolean);
  if(!Array.isArray(weights)||weights.length<1||weights.length>12||!dense(weights,weights.length,integer))throw new RangeError("1..12 nonnegative integer rule costs");
  const n=weights.length,total=1<<n,all=total-1;
  if(!dense(counts,total,x=>integer(x)&&x<=100000))throw new RangeError("complete exact intersection count table required");
  if(offlineCost!==undefined&&!integer(offlineCost))throw new RangeError("invalid offline cost");
  // Invert the complement-indexed subset zeta table to certify a realizable nonnegative signature histogram.
  const hist=Array.from({length:total},(_,s)=>counts[all^s]);
  let validationUpdates=0;
  for(let i=0;i<n;i++)for(let s=0;s<total;s++)if(s&(1<<i)){hist[s]-=hist[s^(1<<i)];validationUpdates++;}
  if(hist.some(x=>x<0))throw new RangeError("intersection counts are not jointly realizable");
  const bound=weights.reduce((s,w)=>s+BigInt(w)*BigInt(counts[0]),0n);
  if(bound>BigInt(Number.MAX_SAFE_INTEGER))throw new RangeError("unsafe total cost");
  // S contains already applied rules; remaining cost is optimal by Bellman induction.
  const dp=new Float64Array(total),next=new Int8Array(total).fill(-1);
  let transitions=0;
  for(let s=all-1;s>=0;s--){
    let best=Infinity;
    for(let i=0;i<n;i++)if(!(s&(1<<i))){
      const cost=counts[s]*weights[i]+dp[s|(1<<i)];transitions++;
      if(cost<best){best=cost;next[s]=i;}
    }
    dp[s]=best;
  }
  const order=[];for(let s=0;s!==all;){const i=next[s];order.push(i);s|=1<<i;}
  const evalOrder=p=>{let s=0,cost=0;for(const i of p){cost+=counts[s]*weights[i];s|=1<<i;}return cost;};
  const fixed=Array.from({length:n},(_,i)=>i),greedy=[];
  let greedyComparisons=0;
  // Simple baseline: minimum cost per newly excluded identity. Zero-cost steps first;
  // positive-cost steps excluding nothing last. Ties by index. Exact integer comparisons.
  for(let s=0;s!==all;){
    let best=-1;
    const rank=i=>weights[i]===0?0:counts[s]>counts[s|(1<<i)]?1:2;
    for(let i=0;i<n;i++)if(!(s&(1<<i))){
      if(best<0){best=i;continue;}
      greedyComparisons++;
      const a=rank(i),b=rank(best);
      if(a<b||(a===1&&b===1&&BigInt(weights[i])*BigInt(counts[s]-counts[s|(1<<best)])<BigInt(weights[best])*BigInt(counts[s]-counts[s|(1<<i)])))best=i;
    }
    greedy.push(best);s|=1<<best;
  }
  const optimalCost=dp[0],fixedCost=evalOrder(fixed),greedyCost=evalOrder(greedy);
  if(evalOrder(order)!==optimalCost||optimalCost>fixedCost||optimalCost>greedyCost)throw Error("order invariant");
  const strictBreakEven=saving=>offlineCost===undefined||saving===0?null:(BigInt(offlineCost)/BigInt(saving)+1n).toString();
  return {base:counts[0],retained:counts[all],order,optimalCost,fixedCost,greedyOrder:greedy,greedyCost,validationUpdates,transitions,greedyComparisons,offlineCost:offlineCost??null,strictBreakEvenVsFixed:strictBreakEven(fixedCost-optimalCost),strictBreakEvenVsGreedy:strictBreakEven(greedyCost-optimalCost)};
}
