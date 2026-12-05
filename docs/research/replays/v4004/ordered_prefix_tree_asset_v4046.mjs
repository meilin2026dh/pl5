/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const prefixTreeAsset=Object.freeze({
  "id": "V410_016",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Ordered dyadic leaf intervals: depth=1+(digit mod 5); sequential aligned intervals exactly cover [0,32)",
  "K": 448,
  "maskSha256": "9f963f42e65bca2ab0e128efbc0e805aeaa7a3255451b89a0669f3fb1ef925d2",
  "decisionCommit": "9bc2edac905e92c7da1354a0f7b4ebefda310b0d"
});
export function prefixTreeKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 let cursor=0;
 for(const x of d){const width=1<<(4-x%5);if(cursor%width||cursor+width>32)return false;cursor+=width;}
 return cursor===32;
}
export function compilePrefixTreeMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(prefixTreeKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testPrefixTreeAsset(keep,compile){
 // Independent grammar: repeatedly replace one leaf by its two children.
 let shapes=new Set(["0"]);
 for(let i=1;i<5;i++){
  const next=new Set();
  for(const word of shapes)for(let j=0;j<word.length;j++){
   const k=String(Number(word[j])+1);next.add(word.slice(0,j)+k+k+word.slice(j+1));
  }
  shapes=next;
 }
 if(shapes.size!==14)throw Error("asset grammar census");
 const mask=compile();let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number);
  const oracle=shapes.has(d.map(x=>1+x%5).join(""));
  if(keep(d)!==oracle||Boolean(mask[n>>3]&(1<<(n&7)))!==oracle)throw Error("asset independent oracle");
  K+=Number(oracle);checks++;
 }
 if(K!==448||mask.length!==12500)throw Error("asset census");
 const fresh=compile();mask[0]^=255;
 if(mask[0]===fresh[0]||fresh.length!==12500)throw Error("asset ownership");
 const bad=[null,[],[0,0,0,0,10],[0,0,0,0,-1],[0,0,0,0,0.5],[0,0,0,0,"1"],Array(5),new Uint8Array(5),[0,0,0,0,NaN]];
 let rejected=0;for(const d of bad){try{keep(d)}catch{rejected++}}
 if(rejected!==bad.length)throw Error("asset invalid inputs");
 if(keep([2,1,1,1,2])||!keep([2,2,1,1,1]))throw Error("asset alignment control");
 return {K,checks,rejected,freshMask:true,shapeCount:shapes.size,alignmentControl:true};
}
