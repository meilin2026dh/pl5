/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const positionalEightAsset=Object.freeze({
  "id": "V410_042",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the partial order on five positions with i<j and d[i]<=d[j] has exactly eight linear extensions.",
  "K": 7920,
  "maskSha256": "46ff07c772f089753a232ba89d27ce15c78bddfee51a60a568752b4939ddeb10",
  "decisionCommit": "505e17d85a414d5f8474b819aa4073a97f50eaf1"
});
export function positionalEightKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const pred=new Uint8Array(5),ways=new Uint8Array(32);ways[0]=1;
 for(let j=1;j<5;j++)for(let i=0;i<j;i++)if(d[i]<=d[j])pred[j]|=1<<i;
 for(let s=0;s<32;s++)for(let j=0;j<5;j++)if(!(s&(1<<j))&&(pred[j]&s)===pred[j])ways[s|(1<<j)]+=ways[s];
 return ways[31]===8;
}
export function compilePositionalEightMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(positionalEightKeep(d))mask[n>>3]|=1<<(n&7);}
 return mask;
}
export function testPositionalEightAsset(keep,compile){
 function count(d){
  let ways=0;
  function insert(order,j){
   if(j===5){ways++;return;}
   let start=0;
   for(let t=0;t<order.length;t++)if(d[order[t]]<=d[j])start=t+1;
   for(let k=start;k<=order.length;k++)insert([...order.slice(0,k),j,...order.slice(k)],j+1);
  }
  insert([],0);return ways;
 }
 const mask=compile(),census=new Uint32Array(121);
 if(!(mask instanceof Uint8Array)||mask.length!==12500)throw Error("mask length");
 let checks=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),k=count(d),expected=k===8;census[k]++;
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected||keep(d.map(x=>9-x).reverse())!==expected)throw Error("positional member or dual "+n);
  checks++;
 }
 const frozen=[[1,2002],[2,5148],[3,7722],[4,7524],[5,6732],[6,8118],[7,4158],[8,7920],[9,4158],[10,7326],[11,1584],[12,5676],[14,2508],[15,6336],[16,1584],[18,2508],[20,6468],[24,924],[25,2508],[30,4224],[40,2772],[60,1848],[120,252]];
 const classes=Array.from(census).flatMap((k,i)=>k?[[i,k]]:[]);
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++;}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const first=fresh[0];mask[0]^=255;
 if(fresh[0]!==first||mask[0]===fresh[0]||rejected!==9||checks!==100000||JSON.stringify(classes)!==JSON.stringify(frozen))throw Error("census or ownership");
 return {K:census[8],checks,dualChecks:checks,classes,rejected,freshMask:true};
}
