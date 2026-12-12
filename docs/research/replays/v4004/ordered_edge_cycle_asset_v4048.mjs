/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const edgeCycleAsset=Object.freeze({
  "id": "V410_018",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Lexicographic K5 edge labels 0..9; five edges in cyclic order traverse a simple closed cycle visiting all five vertices",
  "K": 120,
  "maskSha256": "f7b202204b152446d4a98c894dce6a38b57a6c382932d03c7b297a286424576f",
  "decisionCommit": "6770a3fb078ebb4011aabce9c51c5f885073354a"
});
export function edgeCycleKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const edges=[3,5,9,17,6,10,18,12,20,24];
 let used=0;
 for(let i=0;i<5;i++){
  const common=edges[d[i]]&edges[d[(i+1)%5]];
  if(!common||(common&(common-1))||(used&common))return false;
  used|=common;
 }
 return used===31;
}
export function compileEdgeCycleMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(edgeCycleKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testEdgeCycleAsset(keep,compile){
 // Independent construction: enumerate vertex permutations, label edges by a
 // lexicographic dictionary, and compare every decimal tuple with that set.
 const labels=new Map();let label=0;
 for(let u=0;u<5;u++)for(let v=u+1;v<5;v++)labels.set(`${u}:${v}`,String(label++));
 const words=new Set();
 function visit(p,left){
  if(!left.length){
   words.add(p.map((u,i)=>{const v=p[(i+1)%5];return labels.get(`${Math.min(u,v)}:${Math.max(u,v)}`)}).join(""));
   return;
  }
  for(const v of left)visit([...p,v],left.filter(x=>x!==v));
 }
 visit([],[0,1,2,3,4]);
 if(words.size!==120)throw Error("asset independent census");
 const mask=compile();let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),d=s.split("").map(Number),expected=words.has(s);
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("asset independent member");
  K+=Number(expected);checks++;
 }
 if(K!==120||mask.length!==12500)throw Error("asset census");
 const fresh=compile();mask[0]^=255;
 if(mask[0]===fresh[0]||fresh.length!==12500)throw Error("asset ownership");
 const bad=[null,[],[0,0,0,0,10],[0,0,0,0,-1],[0,0,0,0,0.5],[0,0,0,0,"1"],Array(5),new Uint8Array(5),[0,0,0,0,NaN]];
 let rejected=0;for(const d of bad){try{keep(d)}catch{rejected++}}
 if(rejected!==bad.length)throw Error("asset invalid inputs");
 const controls=[[0,4,7,9,3],[0,4,7,9,2],[0,1,2,3,0],[0,0,0,0,0]];
 if(!keep(controls[0])||controls.slice(1).some(keep))throw Error("asset closure control");
 return {K,checks,rejected,freshMask:true,oracleWords:words.size,controls:controls.length};
}
