import {optimizeWeightedOrder} from '../weighted_filter_order_v3731.mjs';
import {exactEquivalentPruning} from '../exact_equivalent_pruning_v3735.mjs';
function selfTest(opt,prune){
  const check=(x,m)=>{if(!x)throw Error(m);},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));
  const orders=perms([0,1,2]),profiles=[[1,1,1],[1,2,3],[3,1,2],[0,1,2]];
  let configurations=0,weightedCases=0,permutationChecks=0,greedyLosses=0,edgeChecks=0,firstGreedyLoss=null;
  for(let x=0;x<4096;x++){
    const masks=[x&7,(x>>3)&7,(x>>6)&7],hard=(x>>9)&7;
    const ids=[0,1,2].filter(i=>hard&(1<<i));
    const counts=Array.from({length:8},(_,s)=>ids.filter(id=>masks.every((m,j)=>!(s&(1<<j))||!!(m&(1<<id)))).length);
    configurations++;
    for(const w of profiles){
      const out=opt(counts,w,10);
      const cost=p=>ids.reduce((sum,id)=>{for(const i of p){sum+=w[i];if(!(masks[i]&(1<<id)))break;}return sum;},0);
      const c=orders.map(cost),best=Math.min(...c),bestIndex=c.indexOf(best);
      check(out.optimalCost===best&&eq(out.order,orders[bestIndex]),"exact cost/order");
      check(out.fixedCost===c[0]&&out.greedyCost===cost(out.greedyOrder),"baseline");
      check(out.validationUpdates===12&&out.transitions===12&&out.greedyComparisons===3,"work ledger");
      const threshold=d=>d===0?null:String(Math.floor(10/d)+1);
      check(out.strictBreakEvenVsFixed===threshold(out.fixedCost-best)&&out.strictBreakEvenVsGreedy===threshold(out.greedyCost-best),"break even");
      if(out.greedyCost>best){greedyLosses++;if(!firstGreedyLoss)firstGreedyLoss={masks,hard,w,optimalCost:best,greedyCost:out.greedyCost};}
      weightedCases++;permutationChecks+=orders.length;
    }
  }
  const throws=f=>{let ok=false;try{f()}catch(e){ok=e instanceof RangeError;}check(ok,"expected rejection");edgeChecks++;};
  for(const f of [()=>opt([1,1],[1,2]),()=>opt([2,1,1,1],[1]),()=>opt([1,2],[1]),()=>opt([2,2,2,1],[1,1]),()=>opt([1,0],[-1]),()=>opt([1,0],Array(1)),()=>opt(Array(2),[1]),()=>opt([100001,0],[1]),()=>opt([2,1],[Number.MAX_SAFE_INTEGER]),()=>opt([1,0],[1],-1),()=>opt([1,0],[1.5])])throws(f);
  check(opt([0,0],[Number.MAX_SAFE_INTEGER],10).optimalCost===0,"empty domain");edgeChecks++;
  check(opt([1,1],[0]).strictBreakEvenVsFixed===null,"no saving");edgeChecks++;
  check(opt([1,1],[1]).offlineCost===null,"no assumed overhead");edgeChecks++;
  check(opt([1,0,1,0],[1,1],Number.MAX_SAFE_INTEGER).strictBreakEvenVsFixed===null,"optimal baseline");edgeChecks++;
  const masks=Array(12).fill(0n),full=(1n<<100000n)-1n;
  for(let i=0;i<6;i++)masks[i]=(1n<<1000n)-1n;
  for(let i=6;i<12;i++)masks[i]=(1n<<100n)-1n;
  const frozen=prune(masks,100000,full),unit=opt(frozen.counts,Array(12).fill(1)),weighted=opt(frozen.counts,[...Array(6).fill(1),...Array(6).fill(2)],50000);
  check(unit.optimalCost===frozen.originalWork&&eq(unit.order,frozen.originalOrder),"reuse census and unit recurrence");
  check(weighted.retained===100&&weighted.optimalCost<=weighted.fixedCost,"full domain");
  check(configurations===4096&&weightedCases===16384&&permutationChecks===98304&&edgeChecks===15&&greedyLosses>0,"ledger");
  return {classification:"INTERNAL/AI_AUTHORED",configurations,weightedCases,permutationChecks,greedyLosses,firstGreedyLoss,edgeChecks,fullDomain:{base:weighted.base,retained:weighted.retained,unitCost:unit.optimalCost,weightedCost:weighted.optimalCost,fixedCost:weighted.fixedCost,greedyCost:weighted.greedyCost,validationUpdates:weighted.validationUpdates,transitions:weighted.transitions,strictBreakEvenVsFixed:weighted.strictBreakEvenVsFixed,strictBreakEvenVsGreedy:weighted.strictBreakEvenVsGreedy}};
}
console.log(JSON.stringify(selfTest(optimizeWeightedOrder,exactEquivalentPruning)));
