import {exactEquivalentPruning} from '../exact_equivalent_pruning_v3735.mjs';
function selfTest(solve){
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  let cases=0,subsetChecks=0,permutationChecks=0,coreChecks=0,edges=0;
  function oracle(masks,size,hard){
    const n=masks.length,T=1<<n,all=T-1;
    const rows=[];
    // Direct identity scanning and exhaustive permutations, independent of zeta and DP.
    for(let s=0;s<T;s++){
      const ids=Array.from({length:n},(_,i)=>i).filter(i=>s&(1<<i));
      const base=Array.from({length:size},(_,i)=>i).filter(i=>hard&(1n<<BigInt(i)));
      const pass=(id,i)=>Boolean(masks[i]&(1n<<BigInt(id)));
      const kept=base.filter(id=>ids.every(i=>pass(id,i)));
      let best=Infinity,order;
      function enumerate(prefix,rest,live,cost){
        if(!rest.length){permutationChecks++;if(cost<best){best=cost;order=prefix;}return;}
        for(const i of rest)enumerate([...prefix,i],rest.filter(j=>j!==i),live.filter(id=>pass(id,i)),cost+live.length);
      }
      enumerate([],ids,base,0);
      rows.push({s,kept,count:kept.length,work:best,order,n:ids.length});
    }
    const target=rows[all].kept,exact=rows.filter(x=>eq(x.kept,target));
    const cores=exact.filter(x=>!exact.some(y=>y.s!==x.s&&(y.s&x.s)===y.s)).map(x=>x.s);
    const best=[...exact].sort((a,b)=>a.n-b.n||a.work-b.work||a.s-b.s)[0];
    return {rows,target,exact,cores,best,essential:exact.reduce((s,x)=>s&x.s,all)};
  }
  for(let code=0;code<4096;code++){
    const masks=[0,1,2].map(i=>BigInt((code>>(3*i))&7)),hard=BigInt((code>>9)&7);
    const actual=solve(masks,3,hard),ref=oracle(masks,3,hard);
    cases++;
    for(const x of ref.rows){
      check(actual.counts[x.s]===x.count&&actual.work[x.s]===x.work,"subset census/cost mismatch");subsetChecks++;
    }
    check(actual.chosenGenome===ref.best.s&&actual.chosenRuleCount===ref.best.n&&actual.chosenWork===ref.best.work&&eq(actual.chosenOrder,ref.best.order),"minimum equivalent plan mismatch");
    check(eq(actual.originalOrder,ref.rows[7].order)&&actual.originalWork===ref.rows[7].work,"original order mismatch");
    check(actual.equivalentSubsets===ref.exact.length&&actual.essentialGenome===ref.essential&&eq(actual.minimalCores,ref.cores),"equivalent cores mismatch");
    check(actual.candidateMask===ref.target.reduce((s,id)=>s|(1n<<BigInt(id)),0n),"identity preservation mismatch");
    coreChecks+=ref.cores.length;
  }
  const full=(1n<<100000n)-1n,A=(1n<<1000n)-1n,B=((1n<<100n)-1n)|(full^A);
  const x=solve([...Array(6).fill(A),...Array(6).fill(B)],100000);
  check(x.base===100000&&x.retained===100&&x.chosenGenome===65&&x.chosenRuleCount===2&&x.equivalentSubsets===3969&&x.minimalCores.length===36&&x.essentialGenome===0&&x.chosenWork===101000&&x.transitions===24576,"full-domain duplicate-rule check");
  const nonGlobal=solve([1n,3n,5n],3);
  check(eq(nonGlobal.minimalCores,[1,6])&&nonGlobal.chosenGenome===1,"inclusion-minimal is not minimum cardinality");edges++;
  const sameCount=solve([3n,5n],3);
  check(sameCount.counts[1]===sameCount.counts[2]&&sameCount.retained===1&&sameCount.chosenGenome===3,"same-count distinct masks");edges++;
  const empty=solve([0n,7n],3,0n);
  check(empty.chosenGenome===0&&empty.equivalentSubsets===4&&eq(empty.minimalCores,[0]),"empty hard domain");edges++;
  const noChange=solve([7n,7n],3);
  check(noChange.chosenGenome===0&&noChange.chosenWork===0&&noChange.retained===3,"identity rules");edges++;
  const conflict=solve([1n,2n],2);
  check(conflict.retained===0&&conflict.chosenGenome===3,"empty final conjunction");edges++;
  for(const f of [()=>solve([],1),()=>solve(Array(13).fill(1n),1),()=>solve([1n],0),()=>solve([1n],100001),()=>solve([1],1),()=>solve([-1n],1),()=>solve([2n],1),()=>solve(Array(1),1),()=>solve([1n],1,2n),()=>solve([1n],1,null)]){
    let ok=false;try{f();}catch(e){ok=e instanceof RangeError;}check(ok,"invalid input not rejected");edges++;
  }
  check(cases===4096&&subsetChecks===32768&&permutationChecks===65536&&edges===15,"ledger mismatch");
  return {classification:"INTERNAL/AI_AUTHORED",cases,subsetChecks,permutationChecks,coreChecks,edges,fullDomain:{base:x.base,retained:x.retained,subsets:x.subsets,transitions:x.transitions,equivalentSubsets:x.equivalentSubsets,minimalCores:x.minimalCores.length,chosenGenome:x.chosenGenome,chosenWork:x.chosenWork,originalWork:x.originalWork}};
}
console.log(JSON.stringify(selfTest(exactEquivalentPruning)));
