/** V4.1 candidate 003, INTERNAL/AI_AUTHORED, static research only. */
export function winding(d){
 let s=0;
 for(let i=0;i<5;i++){
  const t=(d[(i+1)%5]-d[i]+10)%10;
  if(t===5)return false;
  s+=t>5?t-10:t;
 }
 return s!==0;
}
export function auditWinding(reference,compilePredicate,createRegistry,domain=100000){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 function cutOracle(d){
  let crossings=0;
  for(let i=0;i<5;i++){
   const diff=d[(i+1)%5]-d[i];
   if(Math.abs(diff)===5)return false;
   if(diff>5)crossings--;if(diff< -5)crossings++;
  }
  return crossings!==0;
 }
 // Convolve the nine allowed increments, then enforce closure modulo ten.
 let dp=new Map([[0,1]]);
 for(let i=0;i<5;i++){
  const next=new Map();
  for(const [sum,count] of dp)for(let step=-4;step<=4;step++)next.set(sum+step,(next.get(sum+step)??0)+count);
  dp=next;
 }
 const formula=10*[...dp].filter(([s])=>s!==0&&s%10===0).reduce((n,[,c])=>n+c,0);
 const mask=compilePredicate(winding),registry=createRegistry(domain),candidate=registry.register("V410_003",mask);
 const pairs=reference.map(({id,mask:m})=>({id,...registry.compare(mask,m)}));
 const atoms=new Map();
 let K=0,checks=0;
 for(let n=0;n<domain;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=winding(d);
  check(f===cutOracle(d),"cut oracle");
  check(f===winding([...d.slice(1),d[0]]),"rotation");
  check(f===winding([...d].reverse()),"reversal");
  check(f===winding(d.map(x=>(x+1)%10)),"cyclic relabel");
  check(f===Boolean(mask[n>>3]&(1<<(n&7))),"compiled mask");
  const key=reference.map(({mask:m})=>m[n>>3]&(1<<(n&7))?"1":"0").join("");
  let row=atoms.get(key);if(!row){row=[0,0];atoms.set(key,row)}
  row[Number(f)]++;K+=Number(f);checks++;
 }
 check(K===formula&&K===candidate.K,"analytic count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of atoms.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 return {classification:"INTERNAL/AI_AUTHORED",rule:"nonzero cyclic winding on Z10",domain,referenceCount:reference.length,K,formula,memberChecks:checks,rotationChecks:checks,reversalChecks:checks,relabelChecks:checks,atoms:atoms.size,splitAtoms,minBooleanApproximationErrors:minErrors,aliases:pairs.filter(x=>x.equal).map(x=>x.id),complements:pairs.filter(x=>x.complement).map(x=>x.id),conflicts:pairs.filter(x=>x.disjoint).map(x=>x.id)};
}
export const frozenReferenceEvidence={"classification":"INTERNAL/AI_AUTHORED","rule":"nonzero cyclic winding on Z10","domain":100000,"referenceCount":14,"K":19540,"formula":19540,"memberChecks":100000,"rotationChecks":100000,"reversalChecks":100000,"relabelChecks":100000,"atoms":2202,"splitAtoms":1416,"minBooleanApproximationErrors":19374,"aliases":[],"complements":[],"conflicts":[]};
