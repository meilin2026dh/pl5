import {auditStaticInteractions} from '../static_interactions_v3782.mjs';
function selfTest(audit) {
  function check(x,msg){if(!x)throw Error(msg);}
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function permutations(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>j!==i)).map(t=>[x,...t]));}
  function oracle(masks,size,hard){
    const n=masks.length,ids=Array.from({length:size},(_,i)=>i).filter(i=>((hard>>BigInt(i))&1n)===1n);
    const keeps=(j,i)=>((masks[j]>>BigInt(i))&1n)===1n;
    const orders=permutations(Array.from({length:n},(_,j)=>j)),total=Array(n).fill(0);
    for(const order of orders){let live=ids;for(const j of order){const next=live.filter(i=>keeps(j,i));total[j]+=live.length-next.length;live=next;}}
    const mult=Array(n+1).fill(0),solo=Array(n).fill(0),exclusive=Array(n).fill(0);
    for(const i of ids){
      const fail=[];for(let j=0;j<n;j++)if(!keeps(j,i))fail.push(j);
      mult[fail.length]++;for(const j of fail)solo[j]++;if(fail.length===1)exclusive[fail[0]]++;
    }
    return {ids,keeps,orders,total,mult,solo,exclusive};
  }
  let cases=0,permutationChecks=0,pairChecks=0,edges=0;
  for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)for(let h=0;h<8;h++){
    const masks=[a,b,c].map(BigInt),hard=BigInt(h),r=audit(masks,3,hard),o=oracle(masks,3,hard);
    check(r.base===o.ids.length&&r.retained===o.mult[0]&&r.excluded===r.base-r.retained&&eq(r.multiplicity,o.mult),"counts");
    for(let j=0;j<3;j++){const x=r.rules[j];check(x.solo===o.solo[j]&&x.exclusive===o.exclusive[j]&&x.overlapping===x.solo-x.exclusive,"rule counts");check(x.shapley.numerator*o.orders.length===o.total[j]*x.shapley.denominator,"exact shares");}
    for(const x of r.pairs){const overlap=o.ids.filter(i=>!o.keeps(x.left,i)&&!o.keeps(x.right,i)).length,union=o.ids.filter(i=>!o.keeps(x.left,i)||!o.keeps(x.right,i)).length;check(x.overlap===overlap&&x.union===union&&x.rightAfterLeft===union-o.solo[x.left]&&x.leftAfterRight===union-o.solo[x.right],"pair counts");check(union?x.jaccard.numerator*union===x.jaccard.denominator*overlap:x.jaccard.numerator===0,"jaccard");check(x.duplicate===(o.solo[x.left]===overlap&&o.solo[x.right]===overlap),"duplicate");pairChecks++;}
    cases++;permutationChecks+=o.orders.length;
  }
  // Frozen full-domain construction from V3.7.34 test; direct arithmetic oracle.
  let b=0n,c=0n;
  for(let i=0;i<10;i++)b|=((1n<<1000n)-1n)<<BigInt(10000*i);
  for(let i=0;i<100;i++)c|=((1n<<100n)-1n)<<BigInt(1000*i);
  const r=audit([(1n<<10000n)-1n,b,c],100000);
  check(r.retained===100&&r.excluded===99900&&eq(r.multiplicity,[100,2700,24300,72900]),"full domain");
  check(r.rules.every(x=>x.solo===90000&&x.exclusive===900&&x.shapley.numerator===33300&&x.shapley.denominator===1),"full shares");edges++;
  const d=audit(Array(12).fill(0n),100000);
  check(d.multiplicity[12]===100000&&d.rules.every(x=>x.shapley.numerator===25000&&x.shapley.denominator===3&&x.exclusive===0),"12 duplicate rules");edges++;
  const e=audit([7n],3,0n);check(e.base===0&&e.retained===0&&e.excluded===0&&e.rules[0].shapley.numerator===0,"empty base");edges++;
  for(const f of [()=>audit([],3),()=>audit(Array(13).fill(0n),3),()=>audit([0n],100001),()=>audit([0n],0),()=>audit([8n],3),()=>audit([-1n],3),()=>audit([0],3),()=>audit(Array(1),3),()=>audit([0n],3,8n),()=>audit([0n],3,null)]){
    let rejected=false;try{f();}catch(err){rejected=err instanceof RangeError;}check(rejected,"invalid contract");edges++;
  }
  check(cases===4096&&permutationChecks===24576&&pairChecks===12288&&edges===13,"ledger");
  return {classification:"INTERNAL/AI_AUTHORED",cases,permutationChecks,pairChecks,edges,fullDomain:{retained:r.retained,excluded:r.excluded,multiplicity:r.multiplicity},duplicateRules:12};
}
console.log(JSON.stringify(selfTest(auditStaticInteractions)));
