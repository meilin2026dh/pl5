/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. No history or automatic rule selection. */
export const centralMatrixAsset=Object.freeze({
  "id": "V410_014",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "SL2(F5): A(d0)A(d1)A(d2)A(d3)A(d4)=-I; A(x)=[[x,-1],[1,0]]",
  "K": 832,
  "maskSha256": "17199c182a3a62a6e7a1c2ed7a318cfff42ac9e6f02c055cb5a6c32fcc1a6374",
  "decisionCommit": "47060b1a52304864db9e2d80367acc10cdd916af"
});
export function centralMatrixKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 let a=1,b=0,c=0,e=1;
 const mod=x=>(x%5+5)%5;
 for(const x of d)[a,b,c,e]=[mod(a*x+b),mod(-a),mod(c*x+e),mod(-c)];
 return a===4&&b===0&&c===0&&e===4;
}
export function compileCentralMatrixMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(centralMatrixKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
export function testCentralMatrixAsset(keep,compile){
 // Independent scalar product decomposition; no reference-library input.
 const mod=x=>(x%5+5)%5,mask=compile();let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number);
  const [a,b,c,e,f]=d.map(x=>x%5);
  const oracle=mod(a*b*c-c-a)===1&&e===mod(a*b-1)&&f===mod(b*c-1)&&mod(-b)===mod(1-e*f);
  if(keep(d)!==oracle||Boolean(mask[n>>3]&(1<<(n&7)))!==oracle)throw Error("asset independent oracle");
  K+=Number(oracle);checks++;
 }
 if(K!==832)throw Error("asset census");
 const fresh=compile();mask[0]^=255;
 if(mask[0]===fresh[0]||fresh.length!==12500)throw Error("asset ownership");
 const bad=[null,[],[0,0,0,0,10],[0,0,0,0,-1],[0,0,0,0,0.5],[0,0,0,0,"1"],Array(5),new Uint8Array(5),[0,0,0,0,NaN]];
 let rejected=0;for(const d of bad){try{keep(d)}catch{rejected++}}
 if(rejected!==bad.length)throw Error("asset invalid inputs");
 return {K,checks,rejected,freshMask:true};
}
