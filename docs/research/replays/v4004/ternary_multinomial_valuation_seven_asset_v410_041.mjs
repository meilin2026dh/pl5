/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const ternarySevenAsset=Object.freeze({
  "id": "V410_041",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the 3-adic valuation of the integer multinomial coefficient (sum of five digits)! / product of their factorials is exactly seven.",
  "K": 630,
  "maskSha256": "58456fb80c77ac664471262e0566c8e69966642cbb830c8b870ef935117caec6",
  "decisionCommit": "30861d44caf710cb504db55c0aef550974e990bf"
});
export function ternarySevenKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 let v=0,total=0;
 for(const x of d){total+=x;for(let q=3;q<=x;q*=3)v-=Math.floor(x/q);}
 for(let q=3;q<=total;q*=3)v+=Math.floor(total/q);
 return v===7;
}
export function compileTernarySevenMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(ternarySevenKeep(d))mask[n>>3]|=1<<(n&7);}
 return mask;
}
export function testTernarySevenAsset(keep,compile){
 const fact=[1n];for(let i=1;i<=45;i++)fact.push(fact[i-1]*BigInt(i));
 const mask=compile(),census=Array(9).fill(0);let checks=0;
 if(mask.length!==12500)throw Error("mask length");
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),s=d.reduce((a,b)=>a+b,0);
  const denominator=d.reduce((a,b)=>a*fact[b],1n);
  if(fact[s]%denominator!==0n)throw Error("nonintegral quotient");
  let q=fact[s]/denominator,v=0;while(q%3n===0n){q/=3n;v++;}
  if(v>=census.length)throw Error("valuation range");census[v]++;
  const expected=v===7;
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected||keep(d.slice().reverse())!==expected)throw Error("member or reflection "+n);
  checks++;
 }
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++;}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const first=fresh[0];mask[0]^=255;
 if(fresh[0]!==first||mask[0]===fresh[0]||rejected!==9||checks!==100000||JSON.stringify(census)!=="[2566,9548,26750,27071,21392,7132,4875,630,36]")throw Error("census or ownership");
 return {K:census[7],checks,census,rejected,freshMask:true};
}
