/** V4.1 candidate 005; INTERNAL/AI_AUTHORED, static only. */
export function affinePlane(d){
 const s=[...new Set(d)];
 for(let a=0;a<s.length;a++)for(let b=a+1;b<s.length;b++)for(let c=b+1;c<s.length;c++)for(let e=c+1;e<s.length;e++)if((s[a]^s[b]^s[c]^s[e])===0)return true;
 return false;
}
export function auditAffinePlane(reference,compilePredicate,createRegistry){
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 function rankOracle(d){
  const s=[...new Set(d)];if(s.length<4)return false;
  const pivots=[0,0,0,0];let rank=0;
  for(let i=1;i<s.length;i++){
   let v=s[i]^s[0];
   for(let k=3;k>=0&&v;k--)if(v&(1<<k)){
    if(pivots[k])v^=pivots[k];else{pivots[k]=v;rank++;break}
   }
  }
  return rank<s.length-1;
 }
 // Independently count supports using rank, then count all words having that support.
 let supportChecks=0,positive4=0,positive5=0,expected=0;
 for(let bits=0;bits<1024;bits++){
  const d=Array.from({length:10},(_,i)=>i).filter(i=>bits&(1<<i));
  if(d.length!==4&&d.length!==5)continue;
  const f=rankOracle(d);check(f===affinePlane(d),"support oracle");supportChecks++;
  if(f){if(d.length===4){positive4++;expected+=240}else{positive5++;expected+=120}}
 }
 const mask=compilePredicate(affinePlane),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_005",mask),groups=new Map();
 let membershipChecks=0,rotationChecks=0,xorChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===rankOracle(d),"rank oracle");membershipChecks++;
  check(f===affinePlane([...d.slice(1),d[0]]),"position rotation");rotationChecks++;
  check(f===affinePlane(d.map(x=>x^1)),"affine translation");xorChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(supportChecks===462&&row.K===expected,"support multiplicity");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const conflicts=reference.filter(x=>registry.pair(x.id,"V410_005").disjoint).map(x=>x.id);
 return {classification:"INTERNAL/AI_AUTHORED",rule:"four distinct values form affine plane in F2^4",K:row.K,supportChecks,positive4,positive5,membershipChecks,rotationChecks,xorChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts};
}
export const frozenAffinePlane={"classification":"INTERNAL/AI_AUTHORED","rule":"four distinct values form affine plane in F2^4","K":17280,"supportChecks":462,"positive4":18,"positive5":108,"membershipChecks":100000,"rotationChecks":100000,"xorChecks":100000,"referenceCount":16,"atoms":4439,"splitAtoms":1633,"minErrors":15503,"matches":[],"conflicts":["V410_001"]};
