/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const perronAsset=Object.freeze({
  "id": "V410_026",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Digits a,b,c,d encode a nonnegative 2x2 matrix; b,c positive; fifth digit e is its spectral radius iff e>max(a,d) and (e-a)(e-d)=bc",
  "K": 755,
  "maskSha256": "14070cb7c3d4bec324d885b7f0b17a2d9f99d45b075eaf6844e8aeed0fbf5b10",
  "decisionCommit": "a65f531a440f88449239aaad4dc403b12dbe366e"
});
export function perronKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const [a,b,c,v,e]=d;
 return b>0&&c>0&&e>Math.max(a,v)&&(e-a)*(e-v)===b*c;
}
export function compilePerronMask(){
 const m=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(perronKeep(d))m[n>>3]|=1<<(n&7)}
 return m;
}
export function testPerronAsset(keep,compile){
 // Construct each matrix from two positive offsets and factor pairs.
 // No characteristic-root solver, and no call to the direct predicate.
 const words=new Set();let constructions=0;
 for(let e=1;e<=9;e++)for(let x=1;x<=e;x++)for(let y=1;y<=e;y++){
  const z=x*y;
  for(let b=1;b<=9;b++)if(z%b===0&&z/b<=9){
   const c=z/b;const n=10000*(e-x)+1000*b+100*c+10*(e-y)+e;
   constructions++;words.add(n);
  }
 }
 const m=compile();let K=0,checks=0;
 if(m.length!==12500)throw Error("mask length");
 for(let n=0;n<100000;n++){
  const d=[...String(n).padStart(5,"0")].map(Number),expected=words.has(n);
  if(keep(d)!==expected||Boolean(m[n>>3]&(1<<(n&7)))!==expected)throw Error("independent member mismatch");
  K+=Number(expected);checks++;
 }
 const controls=[["01101",true],["09909",true],["23325",true],["31134",true],["11112",true],["31132",false],["31133",false],["00000",false],["01001",false],["01100",false],["12345",false],["99999",false]];
 for(const [s,e] of controls)if(keep([...s].map(Number))!==e||words.has(Number(s))!==e)throw Error("asset control");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];let rejected=0;
 for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===m[i]))throw Error("repeat compilation");
 const before=fresh[0];m[0]^=255;if(fresh[0]!==before||fresh[0]===m[0])throw Error("mask ownership");
 if(K!==755||constructions!==755||words.size!==755||checks!==100000||rejected!==9)throw Error("asset census");
 return {K,checks,rejected,freshMask:true,controls:controls.length,constructions};
}
