/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const unitFractionAsset=Object.freeze({
  "id": "V410_022",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Five positive decimal denominators 1..9; keep iff the exact sum of their reciprocals equals one",
  "K": 121,
  "maskSha256": "da757852084d1e93133994e0c2d40d74f0b6c887a98fd87af268b2e2090b8155",
  "decisionCommit": "afc9faf42284504bca134db8b4a54d0f2ae6b2e9"
});
export function unitFractionKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 if(d.includes(0))return false;
 const weights=[0,2520,1260,840,630,504,420,360,315,280];
 return d.reduce((a,x)=>a+weights[x],0)===2520;
}
export function compileUnitFractionMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(unitFractionKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testUnitFractionAsset(keep,compile){
 function gcd(a,b){while(b){const t=a%b;a=b;b=t}return a}
 // Independent reduced rational accumulation; no common-denominator table.
 function oracle(d){
  if(d.includes(0))return false;
  let a=0,b=1;
  for(const x of d){a=a*x+b;b*=x;const g=gcd(a,b);a/=g;b/=g;}
  return a===b;
 }
 const mask=compile(),counts=new Map();let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const d=[...String(n).padStart(5,"0")].map(Number),expected=oracle(d);
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("fraction independent member");
  if(expected){K++;const key=[...d].sort((a,b)=>a-b).join("");counts.set(key,(counts.get(key)||0)+1)}
  checks++;
 }
 const multisets=[["26999",20],["28888",5],["33999",10],["34688",60],["36666",5],["44488",10],["44666",10],["55555",1]];
 if(K!==121||checks!==100000||mask.length!==12500||counts.size!==8||multisets.some(([k,v])=>counts.get(k)!==v))throw Error("fraction census");
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("fraction compile repeat");
 const before=fresh[0];mask[0]^=255;if(fresh[0]!==before||fresh[0]===mask[0])throw Error("fraction mask ownership");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++}}
 if(rejected!==invalid.length)throw Error("fraction invalid inputs");
 const controls=[["55555",true],["28888",true],["44888",false],["00000",false],["99999",false],["05555",false],["34688",true]];
 for(const [s,e] of controls){const d=[...s].map(Number);if(keep(d)!==e||oracle(d)!==e)throw Error("fraction control")}
 return {K,checks,rejected,freshMask:true,controls:controls.length,multisets};
}
