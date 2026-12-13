/** Versioned research-only static filtering asset; INTERNAL/AI_AUTHORED. */
export const binaryProductAsset=Object.freeze({
  "id": "V410_043",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff all four adjacent digit pairs have coefficient 1 at x^3 in their carry-less binary polynomial product over F2.",
  "K": 5250,
  "maskSha256": "59958f42ffce4114d02c0382f36baeba2a43a6ddbd9b4c061d60804880070d21",
  "decisionCommit": "b709753a1255feb6b11176b405eb078559b39b02"
});
export function binaryProductKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 for(let j=0;j<4;j++){let p=0;for(let k=0;k<4;k++)p^=((d[j]>>k)&1)&((d[j+1]>>(3-k))&1);if(p!==1)return false;}
 return true;
}
export function compileBinaryProductMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(binaryProductKeep(d))m[n>>3]|=1<<(n&7);}
 return m;
}
export function testBinaryProductAsset(keep,compile){
 function oracle(d){for(let j=0;j<4;j++){let p=0;for(let k=0;k<4;k++)if((d[j]>>k)&1)p^=d[j+1]<<k;if(((p>>3)&1)!==1)return false;}return true;}
 const mask=compile();if(!(mask instanceof Uint8Array)||mask.length!==12500)throw Error("mask length");
 let K=0,checks=0;
 for(let n=0;n<100000;n++){const d=Array.from(String(n).padStart(5,"0"),Number),e=oracle(d);if(keep(d)!==e||Boolean(mask[n>>3]&(1<<(n&7)))!==e||keep(d.slice().reverse())!==e)throw Error("member or reversal "+n);K+=Number(e);checks++;}
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++;}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const first=fresh[0];mask[0]^=255;if(fresh[0]!==first||mask[0]===fresh[0]||rejected!==9||K!==5250||checks!==100000)throw Error("census or ownership");
 return {K,checks,reversalChecks:checks,rejected,freshMask:true};
}
