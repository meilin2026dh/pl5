/** Versioned research-only static filtering asset; INTERNAL/AI_AUTHORED. */
export const localizedMatchingAsset=Object.freeze({
  "id": "V410_046",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the minimum total squared digit and positional distance of two disjoint edges has multiple optimal matchings, all leaving the same single position unmatched.",
  "K": 2284,
  "maskSha256": "a7b8acf88e6cd2255f046eb66fcfdcfb318018a5e0a589132e7968a8f7e28ea2",
  "decisionCommit": "02a3b7d5f49ef10882c93308f809e8d6dc33e205"
});
export function localizedMatchingKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const edges=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([(1<<i)|(1<<j),(d[i]-d[j])**2+(i-j)**2]);
 let best=Infinity,count=0,free=0;
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
  const [a,w]=edges[i],[b,z]=edges[j];if(a&b)continue;
  const score=w+z,m=31^(a|b);
  if(score<best){best=score;count=1;free=m;}else if(score===best){count++;free|=m;}
 }
 return count>1&&(free&(free-1))===0;
}
export function compileLocalizedMatchingMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(localizedMatchingKeep(d))m[n>>3]|=1<<(n&7);
 }
 return m;
}
export function testLocalizedMatchingAsset(keep,compile){
 function oracle(d){
  const cost=(a,b)=>(d[a]-d[b])**2+(a-b)**2;
  let best=Infinity,owners=0,ties=0;
  for(let u=0;u<5;u++){
   const [a,b,c,e]=[0,1,2,3,4].filter(i=>i!==u);
   const scores=[cost(a,b)+cost(c,e),cost(a,c)+cost(b,e),cost(a,e)+cost(b,c)];
   for(const score of scores){
    if(score<best){best=score;owners=1<<u;ties=1;}else if(score===best){owners|=1<<u;ties++;}
   }
  }
  return ties>1&&(owners&(owners-1))===0;
 }
 const expected=new Uint8Array(12500),mask=compile();
 if(!(mask instanceof Uint8Array)||mask.length!==expected.length)throw Error("mask length");
 let K=0,checks=0,reversalChecks=0,complementChecks=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),e=oracle(d);
  if(keep(d)!==e||keep(d.slice().reverse())!==e||keep(d.map(x=>9-x))!==e)throw Error("matching member or symmetry "+n);
  if(e){expected[n>>3]|=1<<(n&7);K++;}checks++;reversalChecks++;complementChecks++;
 }
 if(!mask.every((v,i)=>v===expected[i]))throw Error("independent mask parity");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d);}catch{rejected++;}}
 const fresh=compile(),old=fresh[0];mask[0]^=255;
 if(K!==2284||rejected!==9||!fresh.every((v,i)=>v===expected[i])||fresh[0]!==old||fresh[0]===mask[0])throw Error("matching census or ownership");
 return {K,checks,reversalChecks,complementChecks,rejected,byteChecks:expected.length,freshMask:true};
}
