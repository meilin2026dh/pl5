/** V4.1 candidate 011; INTERNAL/AI_AUTHORED. Static five-cycle spectral structure. */
export function balancedCycleSpectrum(d){
 if(new Set(d).size<3)return false;
 let delta=0;
 for(let i=0;i<5;i++)delta+=d[i]*(d[(i+1)%5]-d[(i+2)%5]);
 return delta===0;
}
export function auditBalancedCycle(reference,compilePredicate,createRegistry,boundedReplacement){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 // Independent distance-energy calculation over unordered pairs.
 function oracle(d){
  if(d.every(x=>x===d[0]||x===d.find(y=>y!==d[0])))return false;
  let sides=0,diagonals=0;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   const e=(d[i]-d[j])**2;
   if(j-i===1||j-i===4)sides+=e;else diagonals+=e;
  }
  return sides===diagonals;
 }
 const mask=compilePredicate(balancedCycleSpectrum),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_011",mask),groups=new Map(),supportCounts=[0,0,0,0,0,0];
 let memberChecks=0,rotationChecks=0,reflectionChecks=0,strideChecks=0,translationChecks=0,normalizedCount=0,translatedCount=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7))),o=oracle(d);
  check(f===o,"distance energy oracle");memberChecks++;
  check(f===balancedCycleSpectrum([...d.slice(1),d[0]]),"rotation");rotationChecks++;
  check(f===balancedCycleSpectrum(d.map(x=>9-x)),"value reflection");reflectionChecks++;
  check(f===balancedCycleSpectrum([0,2,4,1,3].map(i=>d[i])),"cycle stride swaps energies");strideChecks++;
  const m=Math.min(...d),normalized=d.map(x=>x-m);
  check(f===balancedCycleSpectrum(normalized),"translation");translationChecks++;
  if(o){supportCounts[new Set(d).size]++;if(m===0){normalizedCount++;translatedCount+=10-Math.max(...d)}}
  const sig=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(sig))groups.set(sig,[0,0]);groups.get(sig)[Number(f)]++;
 }
 check(row.K===translatedCount&&row.K===supportCounts.reduce((a,b)=>a+b,0),"translation orbit count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const bounded=boundedReplacement(reference,{id:"V410_011",mask},100000);
 check(bounded.two.loss>=minErrors,"unrestricted lower bound");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"equal nontrivial five-cycle spectral energies",K:row.K,supportCounts,normalizedCount,translatedCount,memberChecks,rotationChecks,reflectionChecks,strideChecks,translationChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_011").disjoint).map(x=>x.id),bounded};
}
export const frozenBalancedCycle={"classification":"INTERNAL/AI_AUTHORED","rule":"equal nontrivial five-cycle spectral energies","K":880,"supportCounts":[0,0,0,200,560,120],"normalizedCount":280,"translatedCount":880,"memberChecks":100000,"rotationChecks":100000,"reflectionChecks":100000,"strideChecks":100000,"translationChecks":100000,"referenceCount":22,"atoms":20803,"splitAtoms":384,"minErrors":778,"matches":[],"conflicts":["spectral_C1_gt_C2","V410_001","V410_007","V410_008"],"bounded":{"domain":100000,"referenceCount":22,"targetId":"V410_011","K":880,"pairs":231,"zero":{"loss":880,"table":0},"one":{"ids":["mod2_zero"],"loss":880,"table":0},"two":{"ids":["mod2_zero","mod3_zero"],"loss":880,"table":0}}};
