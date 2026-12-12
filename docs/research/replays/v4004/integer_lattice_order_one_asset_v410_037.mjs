/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const latticeAsset=Object.freeze({
  "id": "V410_037",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Digits a,b,c,d encode a nonsingular integer matrix A=[a,b;c,d]; e=1 and (1,1) belongs to A Z^2 (additive order one in the quotient).",
  "K": 550,
  "maskSha256": "949aae477c9d6be96bd270a353e052f88d9c3ec3211e37dff9701ca642930ca8",
  "decisionCommit": "ec96b491274895cdcf087cb4af83d43412c0bb36"
});
export function latticeKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const [a,b,c,v,e]=d,D=a*v-b*c;
 return e===1&&D!==0&&(v-b)%D===0&&(a-c)%D===0;
}
export function compileLatticeMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(latticeKeep(d))m[n>>3]|=1<<(n&7);
 }
 return m;
}
export function testLatticeAsset(keep,compile){
 // For nonsingular A, Cramer's rule bounds both integer coordinates by 9.
 // Enumerate bounded integer witnesses using both original equations,
 // without divisibility or the direct predicate.
 const words=new Set();let matrixChecks=0;
 for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)for(let c=0;c<=9;c++)for(let d=0;d<=9;d++){
  matrixChecks++;
  if(a*d===b*c)continue;
  let found=false;
  for(let x=-9;x<=9&&!found;x++)for(let y=-9;y<=9;y++){
   if(a*x+b*y===1&&c*x+d*y===1){found=true;break}
  }
  if(found)words.add(10000*a+1000*b+100*c+10*d+1);
 }
 const m=compile();let K=0,checks=0;
 if(m.length!==12500)throw Error("mask length");
 for(let n=0;n<100000;n++){
  const d=[...String(n).padStart(5,"0")].map(Number),expected=words.has(n);
  if(keep(d)!==expected||Boolean(m[n>>3]&(1<<(n&7)))!==expected)throw Error("independent member mismatch");
  K+=Number(expected);checks++;
 }
 const controls=[[[1,0,0,1,1],true],[[0,1,1,0,1],true],[[1,1,1,2,1],true],[[2,0,0,2,1],false],[[1,1,1,1,1],false],[[1,0,0,1,2],false],[[0,0,0,0,1],false],[[9,9,9,9,1],false]];
 for(const [d,e] of controls)if(keep(d)!==e)throw Error("asset control");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];let rejected=0;
 for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===m[i]))throw Error("repeat compilation");
 const before=fresh[0];m[0]^=255;if(fresh[0]!==before||fresh[0]===m[0])throw Error("mask ownership");
 if(K!==550||words.size!==550||matrixChecks!==10000||checks!==100000||rejected!==9)throw Error("asset census");
 return {K,checks,matrixChecks,rejected,freshMask:true,controls:controls.length};
}
