/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const corePartitionAsset=Object.freeze({
  "id": "V410_021",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Five decimal multiplicities of integer partition parts 1..5; keep iff no cell hook length is divisible by five; empty partition included",
  "K": 126,
  "maskSha256": "e1c15a8c469d805e6695519acf9b6370395b04a3bee899daaace69347fed675c",
  "decisionCommit": "b46b209bab76bbbb09c2e72761d8c72c7cd38b33"
});
export function corePartitionKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 // Descending row order; beta numbers are the row length plus rows below.
 const beta=new Set();let below=d.reduce((a,b)=>a+b,0);
 for(let s=5;s>=1;s--)for(let k=0;k<d[s-1];k++)beta.add(s+--below);
 for(const b of beta)if(b>=5&&!beta.has(b-5))return false;
 return true;
}
export function compileCorePartitionMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(corePartitionKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testCorePartitionAsset(keep,compile){
 // Independent direct Ferrers-cell hook count, no beta-number construction.
 function oracle(d){
  const rows=[];for(let s=5;s>=1;s--)for(let k=0;k<d[s-1];k++)rows.push(s);
  for(let r=0;r<rows.length;r++)for(let c=1;c<=rows[r];c++){
   let hook=1+rows[r]-c;
   for(let j=r+1;j<rows.length;j++)if(rows[j]>=c)hook++;
   if(hook%5===0)return false;
  }
  return true;
 }
 const mask=compile();let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),expected=oracle(d);
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("asset independent member");
  K+=Number(expected);checks++;
 }
 if(K!==126||checks!==100000||mask.length!==12500)throw Error("asset census");
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("asset compile repeat");
 mask[0]^=255;if(mask[0]===fresh[0]||fresh.length!==12500)throw Error("asset ownership");
 const bad=[null,[],[0,0,0,0,10],[0,0,0,0,-1],[0,0,0,0,0.5],[0,0,0,0,"1"],Array(5),new Uint8Array(5),[0,0,0,0,NaN]];
 let rejected=0;for(const d of bad){try{keep(d)}catch{rejected++}}
 if(rejected!==bad.length)throw Error("asset invalid inputs");
 const controls=[["00000",true],["00001",false],["00010",true],["50000",false],["40000",true]];
 for(const [s,expected] of controls){const d=s.split("").map(Number);if(keep(d)!==expected||oracle(d)!==expected)throw Error("asset control")}
 return {K,checks,rejected,freshMask:true,controls:controls.length};
}
