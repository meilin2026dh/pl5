/** V4.1 candidate 008; INTERNAL/AI_AUTHORED. Static graph structure. */
export function uniqueCyclicMatching(d){
 // A cycle of five position vertices; permitted edges join digits whose gap is coprime to 10.
 const edge=(i,j)=>[1,3,7,9].includes(Math.abs(d[i]-d[j]));
 const used=d.map((_,i)=>edge(i,(i+1)%5));
 let k=0;
 for(let i=0;i<5;i++)if(used[i]&&used[(i+2)%5])k++;
 return k===1;
}
export function auditUniqueCyclicMatching(reference,compilePredicate,createRegistry,boundedReplacement){
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 // Independent oracle enumerates unordered pairs of vertex-disjoint edges.
 function oracle(d){
  const edges=[];
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   if(j-i!==1&&j-i!==4)continue;
   let a=10,b=Math.abs(d[i]-d[j]);while(b){[a,b]=[b,a%b]}
   if(a===1)edges.push((1<<i)|(1<<j));
  }
  let count=0;for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(!(edges[i]&edges[j]))count++;
  return count===1;
 }
 const mask=compilePredicate(uniqueCyclicMatching),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_008",mask),groups=new Map();
 let memberChecks=0,rotationChecks=0,reflectionChecks=0,reverseChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===oracle(d),"matching oracle");memberChecks++;
  check(f===uniqueCyclicMatching([...d.slice(1),d[0]]),"rotation");rotationChecks++;
  check(f===uniqueCyclicMatching(d.map(x=>9-x)),"value reflection");reflectionChecks++;
  check(f===uniqueCyclicMatching([...d].reverse()),"reversal");reverseChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 // Independent transfer count: for each 5-bit edge pattern multiply adjacency matrices.
 // Each allowed edge has degree 4, and its complement has degree 6.
 let patternChecks=0,expected=0;
 for(let p=0;p<32;p++){
  const e=Array.from({length:5},(_,i)=>Boolean(p&(1<<i)));
  let count=0;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   if(e[i]&&e[j]&&j-i!==1&&j-i!==4)count++;
  }
  if(count!==1)continue;
  patternChecks++;
  for(let s=0;s<10;s++){
   let v=Array(10).fill(0);v[s]=1;
   for(let i=0;i<5;i++){
    const w=Array(10).fill(0);
    for(let a=0;a<10;a++)for(let b=0;b<10;b++){
     const t=Math.abs(a-b),allowed=t%2===1&&t!==5;
     if(allowed===e[i])w[b]+=v[a];
    }
    v=w;
   }
   expected+=v[s];
  }
 }
 check(row.K===expected,"transfer count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const bounded=boundedReplacement(reference,{id:"V410_008",mask},100000);
 check(bounded.zero.loss>=bounded.one.loss&&bounded.one.loss>=bounded.two.loss&&bounded.two.loss>=minErrors,"loss ordering");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"unique two-edge matching in cyclic coprime-gap graph",K:row.K,patternChecks,memberChecks,rotationChecks,reflectionChecks,reverseChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_008").disjoint).map(x=>x.id),bounded};
}
export const frozenCyclicMatching={"classification":"INTERNAL/AI_AUTHORED","rule":"unique two-edge matching in cyclic coprime-gap graph","K":28800,"patternChecks":10,"memberChecks":100000,"rotationChecks":100000,"reflectionChecks":100000,"reverseChecks":100000,"referenceCount":19,"atoms":9779,"splitAtoms":4487,"minErrors":25387,"matches":[],"conflicts":[],"bounded":{"domain":100000,"referenceCount":19,"targetId":"V410_008","K":28800,"pairs":171,"zero":{"loss":28800,"table":0},"one":{"ids":["mod2_zero"],"loss":28800,"table":0},"two":{"ids":["V410_003","V410_004"],"loss":28604,"table":8}}};
