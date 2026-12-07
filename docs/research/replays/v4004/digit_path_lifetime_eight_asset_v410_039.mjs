/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const pathLifetimeEightAsset=Object.freeze({
  "id": "V410_039",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the maximum finite lifetime of the lower-level connected components on the five-digit path is exactly eight; equivalently max over i<j of max(d[i..j])-max(d[i],d[j]) equals eight.",
  "K": 2976,
  "maskSha256": "459a7ea872b4a6415ae6421a1934560d3c413fe710ee73ddf8f67a31bb978278",
  "decisionCommit": "745b880b2664e89face886a89e0c829c68ffb8a0"
});
function pathLabel039(d){
 let best=0;
 for(let i=0;i<5;i++){let h=d[i];for(let j=i+1;j<5;j++){h=Math.max(h,d[j]);best=Math.max(best,h-Math.max(d[i],d[j]));}}
 return best;
}
export function pathLifetimeEightKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 return pathLabel039(d)===8;
}
export function compilePathLifetimeEightMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(pathLifetimeEightKeep(d))mask[n>>3]|=1<<(n&7);}
 return mask;
}
function levelBlockOracle039(d){
 let previous=[],best=0;
 for(let h=0;h<=9;h++){
  const next=[];
  for(let i=0;i<5;){if(d[i]>h){i++;continue;}let j=i+1;while(j<5&&d[j]<=h)j++;
   const births=previous.filter(b=>i<=b.lo&&b.hi<=j).map(b=>b.birth).sort((a,b)=>a-b);
   if(births.length>1)best=Math.max(best,h-births[1]);
   next.push({lo:i,hi:j,birth:Math.min(...d.slice(i,j))});i=j;}
  previous=next;
 }
 return best;
}
export function testPathLifetimeEightAsset(keep,compile){
 const mask=compile(),census=Array(10).fill(0);let checks=0;
 if(mask.length!==12500)throw Error("mask length");
 for(let n=0;n<100000;n++){const d=Array.from(String(n).padStart(5,"0"),Number),label=levelBlockOracle039(d),expected=label===8;census[label]++;
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected||keep(d.slice().reverse())!==expected||keep(d.map(x=>x-Math.min(...d)))!==expected)throw Error("path asset member/invariance mismatch "+n);checks++;}
 const controls=[["00000",false],["01234",false],["08000",true],["19111",true],["09000",false],["09010",false],["08918",true],["77777",false]];
 for(const [s,k] of controls)if(keep(Array.from(s,Number))!==k)throw Error("path asset control "+s);
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const before=fresh[0];mask[0]^=255;
 if(fresh[0]!==before||mask[0]===fresh[0]||rejected!==9||checks!==100000||JSON.stringify(census)!=="[18832,12216,13456,13636,12776,11000,8536,5716,2976,856]")throw Error("path asset census or ownership");
 return {K:census[8],checks,census,controls:controls.length,rejected,freshMask:true};
}
