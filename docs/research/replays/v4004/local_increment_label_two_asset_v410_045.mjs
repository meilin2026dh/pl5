/** Versioned research-only static filtering asset; INTERNAL/AI_AUTHORED. */
export const incrementWindowAsset=Object.freeze({
  "id": "V410_045",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the last four digits have three absolute adjacent increments forming a nonzero Pythagorean triple, and the first four do not.",
  "K": 912,
  "maskSha256": "f87147e0f5e0824d36b1b63b1b83340d2ee8e34e32fa096e4dfda7632e3d0506",
  "decisionCommit": "c732ea306ec512eafab833cb3588b012a2fee2e8"
});
function incrementTriple(a,b,c,d){
 const x=b-a,y=c-b,z=d-c;
 if(!x||!y||!z)return false;
 const u=x*x,v=y*y,w=z*z;
 return u+v===w||u+w===v||v+w===u;
}
export function incrementWindowKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 return incrementTriple(d[1],d[2],d[3],d[4])&&!incrementTriple(d[0],d[1],d[2],d[3]);
}
export function compileIncrementWindowMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(incrementWindowKeep(d))m[n>>3]|=1<<(n&7);
 }
 return m;
}
export function testIncrementWindowAsset(keep,compile){
 // Independent constructive oracle: enumerate signed walks of bounded triple 3,4,5.
 const table=new Uint8Array(10000);let tuples=0;
 for(const [x,y,z] of [[3,4,5],[3,5,4],[4,3,5],[4,5,3],[5,3,4],[5,4,3]])
  for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])for(let a=0;a<10;a++){
   const b=a+i*x,c=b+j*y,d=c+k*z;
   if([b,c,d].some(v=>v<0||v>9))continue;
   const n=1000*a+100*b+10*c+d;
   if(table[n])throw Error("duplicate walk");
   table[n]=1;tuples++;
  }
 const mask=compile(),expected=new Uint8Array(12500);
 if(!(mask instanceof Uint8Array)||mask.length!==expected.length)throw Error("mask length");
 let K=0,checks=0,reversalChecks=0,reverseK=0,first=0,second=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const left=Boolean(table[Math.floor(n/10)]),right=Boolean(table[n%10000]),e=right&&!left;
  if(keep(d)!==e||keep(d.slice().reverse())!==(left&&!right))throw Error("member or reversal "+n);
  if(e){expected[n>>3]|=1<<(n&7);K++;first+=Number(d[2]===(d[0]+d[1])%10);second+=Number(d[3]===(d[1]+d[2])%10);}
  reverseK+=Number(left&&!right);checks++;reversalChecks++;
 }
 if(!mask.every((v,i)=>v===expected[i]))throw Error("independent mask parity");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++;}}
 const fresh=compile();
 if(!fresh.every((v,i)=>v===expected[i]))throw Error("repeat compilation");
 const old=fresh[0];mask[0]^=255;
 if(fresh[0]!==old||fresh[0]===mask[0]||K!==912||reverseK!==912||first!==93||second!==75||tuples!==104||checks!==100000||rejected!==9)
  throw Error("census or ownership");
 return {K,checks,reversalChecks,reverseK,tuples,fixedIntersections:[first,second],rejected,byteChecks:expected.length,freshMask:true};
}
