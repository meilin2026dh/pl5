/** Versioned research-only static filtering asset; INTERNAL/AI_AUTHORED. */
export const distinctGapAsset=Object.freeze({
  "id": "V410_047",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff the five cyclic adjacent absolute digit differences are positive, pairwise distinct and sum to 16.",
  "K": 680,
  "maskSha256": "a0eff4dbb2f37da15cbfba0bac1be02fcbb510f807982c5feb158705f3ec9ffa",
  "decisionCommit": "b6f6ebf6a1a030d029394c031e84580d77718c26"
});
export function distinctGapKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 let seen=0,total=0;
 for(let i=0;i<5;i++){
  const a=Math.abs(d[i]-d[(i+1)%5]),bit=1<<a;
  if(!a||(seen&bit))return false;
  seen|=bit;total+=a;
 }
 return total===16;
}
export function compileDistinctGapMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(distinctGapKeep(d))m[n>>3]|=1<<(n&7);
 }
 return m;
}
export function testDistinctGapAsset(keep,compile){
 const expected=new Uint8Array(12500),mask=compile();
 if(!(mask instanceof Uint8Array)||mask.length!==12500)throw Error("invalid compiled mask");
 let sequences=0,signChecks=0,K=0;
 function visit(p,left){
  if(left.length){for(let i=0;i<left.length;i++)visit([...p,left[i]],left.filter((_,j)=>j!==i));return;}
  for(let b=0;b<32;b++){
   signChecks++;
   const steps=p.map((x,i)=>(b&(1<<i))?x:-x);
   if(steps.reduce((s,x)=>s+x,0)!==0)continue;
   sequences++;
   for(let x=0;x<10;x++){
    let v=x,n=x,valid=true;
    for(let i=0;i<4;i++){v+=steps[i];if(v<0||v>9){valid=false;break;}n=10*n+v;}
    if(!valid)continue;
    if(v+steps[4]!==x||((expected[n>>3]>>(n&7))&1))throw Error("constructive duplicate or closure");
    expected[n>>3]|=1<<(n&7);K++;
   }
  }
 }
 visit([],[1,2,3,4,6]);
 let checks=0,rotationChecks=0,reversalChecks=0,complementChecks=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),e=Boolean((expected[n>>3]>>(n&7))&1);
  if(keep(d)!==e||keep(d.slice(1).concat(d[0]))!==e||keep(d.slice().reverse())!==e||keep(d.map(x=>9-x))!==e)throw Error("member or symmetry "+n);
  checks++;rotationChecks++;reversalChecks++;complementChecks++;
 }
 if(!mask.every((v,i)=>v===expected[i]))throw Error("constructive mask parity");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d);}catch{rejected++;}}
 const fresh=compile();mask[0]^=255;
 if(K!==680||sequences!==240||signChecks!==3840||rejected!==9||!fresh.every((v,i)=>v===expected[i])||fresh[0]===mask[0])throw Error("census or ownership");
 return {K,checks,rotationChecks,reversalChecks,complementChecks,sequences,signChecks,rejected,byteChecks:expected.length,freshMask:true};
}
