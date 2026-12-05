/** V4.0.07: independent static plan optimality certificate. INTERNAL/AI_AUTHORED.
 * Reuses the pinned rule generator; does not read historical records.
 * Independent submask census and order-tree branch-and-bound, not Bellman DP.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=fs.readFileSync(new URL('./static_replay.mjs',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source,'utf8');
const blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
if(blob!=='2cd85ab88478a73181034d1dea733ffc85110653')throw Error('pinned source changed');
function audit(source){
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  // Only the fixed mathematical generator and static plan are executed.
  const a=source.indexOf("function frozenRules()"),b=source.indexOf("function replay(raw)");
  check(a>=0&&b>a,"source boundary");
  const {R,P}=new Function(source.slice(a,b)+";const R=frozenRules();return {R,P:plan(R)};")();
  function census(signatures,m){
    const c=new Uint32Array(1<<m);let visits=0;
    for(const sig of signatures){
      check(Number.isInteger(sig)&&sig>=0&&sig<c.length,"signature");
      let sub=sig;
      for(;;){c[sub]++;visits++;if(sub===0)break;sub=(sub-1)&sig;}
    }
    return {c,visits};
  }
  function search(c,m,cap){
    let goal=0;
    for(const k of c)if(k<=cap&&k>goal)goal=k;
    if(!goal)return {goal:0,best:null,solutions:[],nodes:0,pruneSize:0,pruneCost:0};
    let best=Infinity,solutions=[],nodes=0,pruneSize=0,pruneCost=0;
    function dfs(mask,order,cost){
      nodes++;
      const k=c[mask];
      if(k<goal){pruneSize++;return;}
      if(k===goal){
        if(cost<best){best=cost;solutions=[];}
        if(cost===best)solutions.push({mask,order});
        return;
      }
      const next=cost+k;
      if(next>best){pruneCost++;return;}
      for(let j=0;j<m;j++)if(!(mask&(1<<j)))dfs(mask|(1<<j),[...order,j],next);
    }
    dfs(0,[],0);
    check(Number.isFinite(best),"no feasible order");
    return {goal,best,solutions,nodes,pruneSize,pruneCost};
  }
  // Oracle: direct row membership and exhaustive order enumeration, no pruning.
  function oracle(signatures,m,cap){
    const c=Array.from({length:1<<m},(_,s)=>signatures.filter(x=>(x&s)===s).length);
    let goal=0,best=Infinity,solutions=[],nodes=0;
    function enumerate(mask,order,cost){
      nodes++;const k=c[mask];
      if(k>0&&k<=cap){
        if(k>goal||k===goal&&cost<best){goal=k;best=cost;solutions=[];}
        if(k===goal&&cost===best)solutions.push({mask,order});
      }
      for(let j=0;j<m;j++)if(!(mask&(1<<j)))enumerate(mask|(1<<j),[...order,j],cost+k);
    }
    enumerate(0,[],0);
    return {c,goal,best:goal?best:null,solutions,nodes};
  }
  let toyCases=0,toyOrders=0,zeroCases=0,tiedCases=0;
  function verifyToy(sig,m,cap){
    const x=census(sig,m),y=oracle(sig,m,cap),z=search(x.c,m,cap);
    check(same(Array.from(x.c),y.c),"toy census");
    check(z.goal===y.goal&&z.best===y.best&&same(z.solutions,y.solutions),"toy optimum");
    toyCases++;toyOrders+=y.nodes;zeroCases+=Number(!z.goal);tiedCases+=Number(z.solutions.length>1);
  }
  for(let n=0;n<64;n++)for(let cap=1;cap<=3;cap++)verifyToy([n&3,(n>>2)&3,(n>>4)&3],2,cap);
  for(const sig of [[0,1,2,3,4,5,6,7],[0,1,1,3,7,7],[1,2,4,8,15,15],[0,0,0,0],[15,15,15]])for(let cap=1;cap<=sig.length;cap++)verifyToy(sig,4,cap);
  const x=census(R.signatures,12),c=x.c;
  check(same(Array.from(c),P.counts),"full census disagreement");
  // Verify per-identity signatures against the actual packed rule membership.
  let membershipChecks=0;
  for(let i=0;i<R.N;i++)for(let j=0;j<12;j++){
    check(((R.packed[j][i>>3]>>(i&7))&1)===((R.signatures[i]>>j)&1),"bitmap disagreement");membershipChecks++;
  }
  const z=search(c,12,100);
  check(z.goal===P.K&&z.best===P.work&&z.solutions.length===1,"full optimum");
  check(z.solutions[0].mask===P.chosen&&same(z.solutions[0].order,P.order),"plan disagreement");
  check(z.goal===100&&z.best===108393&&same(z.solutions,[{mask:56,order:[5,4,3]}]),"frozen optimum");
  const counts=Array.from(c);
  check(counts.filter(k=>k>0&&k<=100).length===1780&&counts.filter(k=>k===0).length===460,"frozen cardinality");
  return {classification:"INTERNAL/AI_AUTHORED",domain:R.N,ruleCount:12,cap:100,subsetCountsChecked:counts.length,submaskVisits:x.visits,membershipChecks,exactCapSubsets:counts.filter(k=>k===100).length,nonemptyAtCap:1780,emptySubsets:460,toyCases,toyOrders,zeroCases,tiedCases,...z};
}
const result=audit(source);
console.log(JSON.stringify(result));
