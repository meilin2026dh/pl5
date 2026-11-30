/** V4.1 candidate 009; INTERNAL/AI_AUTHORED. Static finite-field matrix structure. */
export function hankelRankTwo(d){
 const [a,b,c,e,f]=d;
 const determinant=a*c*f+2*b*c*e-a*e*e-b*b*f-c*c*c;
 if(determinant%7!==0)return false;
 return [a*c-b*b,a*e-b*c,b*e-c*c,a*f-c*c,b*f-c*e,c*f-e*e].some(x=>x%7!==0);
}
export function auditHankelRankTwo(reference,compilePredicate,createRegistry,boundedReplacement){
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 // An independent rank oracle counts projective kernel directions.
 const directions=[];
 for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++){
  if((a||b||c)===1)directions.push([a,b,c]);
 }
 check(directions.length===57,"projective census");
 const oracle=new Uint8Array(7**5);
 let residueChecks=0,positiveResidues=0,expected=0;
 const index=d=>d.reduce((k,x)=>7*k+x%7,0);
 for(let n=0;n<oracle.length;n++){
  let k=n;const d=Array(5);
  for(let i=4;i>=0;i--){d[i]=k%7;k=Math.floor(k/7)}
  let kernelDirections=0;
  for(const [a,b,c] of directions){
   if([0,1,2].every(i=>(a*d[i]+b*d[i+1]+c*d[i+2])%7===0))kernelDirections++;
  }
  const f=kernelDirections===1;
  check(f===hankelRankTwo(d),"projective kernel oracle");
  oracle[n]=Number(f);residueChecks++;
  if(f){positiveResidues++;expected+=d.reduce((k,x)=>k*(x<3?2:1),1)}
 }
 const mask=compilePredicate(hankelRankTwo),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_009",mask),groups=new Map();
 let memberChecks=0,reverseChecks=0,liftChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===Boolean(oracle[index(d)]),"decimal lift oracle");memberChecks++;
  check(f===hankelRankTwo([...d].reverse()),"reversal");reverseChecks++;
  check(f===hankelRankTwo(d.map(x=>x<3?x+7:x>=7?x-7:x)),"residue relabeling");liftChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(row.K===expected,"weighted residue count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const bounded=boundedReplacement(reference,{id:"V410_009",mask},100000);
 check(bounded.zero.loss>=bounded.one.loss&&bounded.one.loss>=bounded.two.loss&&bounded.two.loss>=minErrors,"loss ordering");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"rank-two 3x3 Hankel matrix over F7",K:row.K,residueChecks,positiveResidues,kernelDirections:directions.length,memberChecks,reverseChecks,liftChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_009").disjoint).map(x=>x.id),bounded};
}
export const frozenHankelRank={"classification":"INTERNAL/AI_AUTHORED","rule":"rank-two 3x3 Hankel matrix over F7","K":14299,"residueChecks":16807,"positiveResidues":2352,"kernelDirections":57,"memberChecks":100000,"reverseChecks":100000,"liftChecks":100000,"referenceCount":20,"atoms":14266,"splitAtoms":4248,"minErrors":13256,"matches":[],"conflicts":[],"bounded":{"domain":100000,"referenceCount":20,"targetId":"V410_009","K":14299,"pairs":190,"zero":{"loss":14299,"table":0},"one":{"ids":["mod2_zero"],"loss":14299,"table":0},"two":{"ids":["mod2_zero","mod3_zero"],"loss":14299,"table":0}}};
