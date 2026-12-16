/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const semigroupAsset=Object.freeze({
  "id": "V410_020",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Five positive Kunz coordinates for multiplicity six; additive closure of residue tails and Frobenius number equal to twice genus minus one",
  "K": 286,
  "maskSha256": "3f0cad193f1b91a970db382359f886ff6a8b9fa5c1eb581ee53c7abb8d311661",
  "decisionCommit": "54742f01b46efc03ef65ebcfd2564bddcbb3866d"
});
export function semigroupKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 if(d.includes(0))return false;
 // Kunz inequalities, including the carry into the next multiple of six.
 const x=[0,...d];
 for(let i=1;i<=5;i++)for(let j=i;j<=5;j++){
  const r=(i+j)%6;
  if(x[i]+x[j]+Math.floor((i+j)/6)<x[r])return false;
 }
 const F=Math.max(...d.map((v,i)=>6*v+i+1))-6;
 return F===2*d.reduce((s,v)=>s+v,0)-1;
}
export function compileSemigroupMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(semigroupKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testSemigroupAsset(keep,compile){
 // Independent oracle: generate all integers up to the largest representative.
 function oracle(d){
  if(d.includes(0))return false;
  const gens=[6,...d.map((v,i)=>6*v+i+1)],max=Math.max(...gens);
  const seen=new Uint8Array(max+1);seen[0]=1;
  for(let n=1;n<=max;n++)for(const g of gens)if(n>=g&&seen[n-g]){seen[n]=1;break}
  for(let n=0;n<=max;n++){
   const r=n%6;
   if(Boolean(seen[n])!==(r===0||Math.floor(n/6)>=d[r-1]))return false;
  }
  let f=max;while(seen[f])f--;
  for(let n=0;n<=f;n++)if(seen[n]+seen[f-n]!==1)return false;
  return true;
 }
 const mask=compile();let K=0,checks=0,positiveCoordinates=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),expected=oracle(d);
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("asset independent member");
  K+=Number(expected);checks++;positiveCoordinates+=Number(d.every(x=>x>0));
 }
 if(K!==286||checks!==100000||positiveCoordinates!==59049||mask.length!==12500)throw Error("asset census");
 const fresh=compile();mask[0]^=255;
 if(mask[0]===fresh[0]||fresh.length!==12500)throw Error("asset ownership");
 const bad=[null,[],[0,0,0,0,10],[0,0,0,0,-1],[0,0,0,0,0.5],[0,0,0,0,"1"],Array(5),new Uint8Array(5),[0,0,0,0,NaN]];
 let rejected=0;for(const d of bad){try{keep(d)}catch{rejected++}}
 if(rejected!==bad.length)throw Error("asset invalid inputs");
 const controls=[["12345",true],["97531",true],["11111",false],["00000",false],["91111",false]];
 for(const [s,expected] of controls){const d=s.split("").map(Number);if(keep(d)!==expected||oracle(d)!==expected)throw Error("asset control")}
 return {K,checks,positiveCoordinates,rejected,freshMask:true,controls:controls.length};
}
