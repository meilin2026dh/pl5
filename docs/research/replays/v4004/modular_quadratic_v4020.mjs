/** V4.1 candidate 007; INTERNAL/AI_AUTHORED. Static finite-field structure. */
export function modularQuadratic(d){
 const q=(d[2]-2*d[1]+d[0]+22)%11;
 return q!==0&&(d[3]-2*d[2]+d[1]+22)%11===q&&(d[4]-2*d[3]+d[2]+22)%11===q;
}
export function auditModularQuadratic(reference,compilePredicate,createRegistry,boundedReplacement){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 // Independent enumeration of non-linear degree-two polynomials over F11.
 const expected=new Set();let coefficientChecks=0,excluded=0;
 for(let a=1;a<11;a++)for(let b=0;b<11;b++)for(let c=0;c<11;c++){
  const d=Array.from({length:5},(_,i)=>(a*i*i+b*i+c)%11);
  coefficientChecks++;
  if(d.includes(10)){excluded++;continue}
  const n=d.reduce((v,x)=>10*v+x,0);
  check(!expected.has(n),"polynomial uniqueness");expected.add(n);
 }
 const mask=compilePredicate(modularQuadratic),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_007",mask),groups=new Map();
 let memberChecks=0,reverseChecks=0,reflectionChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===expected.has(n),"coefficient oracle");memberChecks++;
  check(f===modularQuadratic([...d].reverse()),"reversal");reverseChecks++;
  check(f===modularQuadratic(d.map(x=>9-x)),"reflection");reflectionChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(row.K===expected.size&&coefficientChecks===1210&&excluded+row.K===coefficientChecks,"count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const bounded=boundedReplacement(reference,{id:"V410_007",mask},100000);
 check(bounded.zero.loss>=bounded.one.loss&&bounded.one.loss>=bounded.two.loss&&bounded.two.loss>=minErrors,"loss ordering");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"nonlinear degree-two polynomial over F11",K:row.K,coefficientChecks,excluded,memberChecks,reverseChecks,reflectionChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_007").disjoint).map(x=>x.id),bounded};
}
export const frozenModularQuadratic={"classification":"INTERNAL/AI_AUTHORED","rule":"nonlinear degree-two polynomial over F11","K":760,"coefficientChecks":1210,"excluded":450,"memberChecks":100000,"reverseChecks":100000,"reflectionChecks":100000,"referenceCount":18,"atoms":9325,"splitAtoms":454,"minErrors":736,"matches":[],"conflicts":["V410_001"],"bounded":{"domain":100000,"referenceCount":18,"targetId":"V410_007","K":760,"pairs":153,"zero":{"loss":760,"table":0},"one":{"ids":["mod2_zero"],"loss":760,"table":0},"two":{"ids":["mod2_zero","mod3_zero"],"loss":760,"table":0}}};
