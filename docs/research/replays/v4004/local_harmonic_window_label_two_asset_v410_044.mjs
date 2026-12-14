/** Versioned research-only static filtering asset; INTERNAL/AI_AUTHORED. */
export const harmonicWindowAsset=Object.freeze({
  "id": "V410_044",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the last four digits form a harmonic quadruple of distinct coordinates with cross-ratio -1, and the first four do not.",
  "K": 632,
  "maskSha256": "9f22238bb0ecaff54a05cd3d97c0dea1e197fce27046e9940d5b729cb775da93",
  "decisionCommit": "06b41232bccb20b1ed569c88f7740da2747eb4da"
});
function harmonic(a,b,c,d){
 return new Set([a,b,c,d]).size===4&&(a-c)*(b-d)===-(a-d)*(b-c);
}
export function harmonicWindowKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 return harmonic(d[1],d[2],d[3],d[4])&&!harmonic(d[0],d[1],d[2],d[3]);
}
export function compileHarmonicWindowMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(harmonicWindowKeep(d))m[n>>3]|=1<<(n&7);}
 return m;
}
export function testHarmonicWindowAsset(keep,compile){
 // Independent constructive oracle, solving for the fourth coordinate.
 const table=new Uint8Array(10000);let tuples=0;
 for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++){
  if(a===b||a===c||b===c)continue;
  const den=2*c-a-b,num=(a+b)*c-2*a*b;
  if(!den||num%den!==0)continue;
  const d=num/den;
  if(d<0||d>9||d===a||d===b||d===c)continue;
  table[1000*a+100*b+10*c+d]=1;tuples++;
 }
 const mask=compile(),expected=new Uint8Array(12500);
 if(!(mask instanceof Uint8Array)||mask.length!==expected.length)throw Error("mask length");
 let K=0,checks=0,reversalChecks=0,reverseK=0,both=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const left=Boolean(table[Math.floor(n/10)]),right=Boolean(table[n%10000]),e=right&&!left;
  if(keep(d)!==e||keep(d.slice().reverse())!==(left&&!right))throw Error("member or reversal "+n);
  if(e){expected[n>>3]|=1<<(n&7);K++;both+=Number(d[2]===(d[0]+d[1])%10);}
  reverseK+=Number(left&&!right);checks++;reversalChecks++;
 }
 if(!mask.every((v,i)=>v===expected[i]))throw Error("independent mask parity");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++;}}
 const fresh=compile();
 if(!fresh.every((v,i)=>v===expected[i]))throw Error("repeat compilation");
 const first=fresh[0];mask[0]^=255;
 if(fresh[0]!==first||fresh[0]===mask[0]||K!==632||reverseK!==632||both!==64||tuples!==64||checks!==100000||rejected!==9)
  throw Error("census or ownership");
 return {K,checks,reversalChecks,reverseK,tuples,fixedIntersection:both,rejected,byteChecks:expected.length,freshMask:true};
}
