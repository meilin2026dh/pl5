/** V4.1 candidate 004; INTERNAL/AI_AUTHORED, static only. */
export function nonseparableOrder(d){
 if(new Set(d).size!==5)return false;
 for(let skip=0;skip<5;skip++){
  const [a,b,c,e]=d.filter((_,i)=>i!==skip);
  if(c<a&&a<e&&e<b||b<e&&e<a&&a<c)return true;
 }
 return false;
}
export function auditNonseparable(reference,compilePredicate,createRegistry){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 function separable(d){
  if(d.length<=1)return true;
  for(let k=1;k<d.length;k++){
   const l=d.slice(0,k),r=d.slice(k);
   if((Math.max(...l)<Math.min(...r)||Math.min(...l)>Math.max(...r))&&separable(l)&&separable(r))return true;
  }
  return false;
 }
 function oracle(d){return new Set(d).size===5&&!separable(d)}
 let perms=0,positivePerms=0;
 function visit(d){if(d.length===5){perms++;const f=nonseparableOrder(d);check(f===oracle(d),"permutation oracle");positivePerms+=Number(f);return}
 for(let j=0;j<5;j++)if(!d.includes(j))visit([...d,j])}
 visit([]);
 const mask=compilePredicate(nonseparableOrder),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_004",mask),groups=new Map();
 let membershipChecks=0,reverseChecks=0,complementChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===oracle(d),"member oracle");membershipChecks++;
  check(f===nonseparableOrder([...d].reverse()),"reversal");reverseChecks++;
  check(f===nonseparableOrder(d.map(x=>9-x)),"value reflection");complementChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(perms===120&&positivePerms===30&&row.K===positivePerms*252,"combinatorial count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const conflicts=reference.filter(x=>registry.pair(x.id,"V410_004").disjoint).map(x=>x.id);
 return {classification:"INTERNAL/AI_AUTHORED",rule:"nonseparable distinct-digit order",K:row.K,perms,positivePerms,membershipChecks,reverseChecks,complementChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts};
}
export const frozenNonseparable={"classification":"INTERNAL/AI_AUTHORED","rule":"nonseparable distinct-digit order","K":7560,"perms":120,"positivePerms":30,"membershipChecks":100000,"reverseChecks":100000,"complementChecks":100000,"referenceCount":15,"atoms":3618,"splitAtoms":821,"minErrors":7468,"matches":[],"conflicts":["V410_001"]};
