/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const alphabeticFourAsset=Object.freeze({
  "id": "V410_040",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Keep iff exactly four ordered full binary trees minimize weighted leaf depth for the five ordered weights d[i]+1.",
  "K": 480,
  "maskSha256": "0efdd25557132b16fe1be157379c72ec6a03b90174cbc39a748c9e70b40d2f63",
  "decisionCommit": "35a398eb6b38236352ace70f5039a1e87c6719c0"
});
function alphabeticLabel040(d){
 const w=d.map(x=>x+1),C=Array.from({length:5},()=>Array(5).fill(0)),M=Array.from({length:5},()=>Array(5).fill(0));
 for(let i=0;i<5;i++)M[i][i]=1;
 for(let len=2;len<=5;len++)for(let i=0;i+len<=5;i++){
  const j=i+len-1,total=w.slice(i,j+1).reduce((a,b)=>a+b,0);
  let best=Infinity,ways=0;
  for(let k=i;k<j;k++){const cost=total+C[i][k]+C[k+1][j],m=M[i][k]*M[k+1][j];if(cost<best){best=cost;ways=m;}else if(cost===best)ways+=m;}
  C[i][j]=best;M[i][j]=ways;
 }
 return M[0][4];
}
export function alphabeticFourKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 return alphabeticLabel040(d)===4;
}
export function compileAlphabeticFourMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(alphabeticFourKeep(d))mask[n>>3]|=1<<(n&7);}
 return mask;
}
export function testAlphabeticFourAsset(keep,compile){
 const depths=[];
 for(let code=0;code<1024;code++){
  let x=code,p=0;const ds=[];
  for(let i=0;i<5;i++){const d=1+(x&3),size=1<<(4-d);x>>=2;if(p%size||p+size>16)break;ds.push(d);p+=size;}
  if(ds.length===5&&p===16)depths.push(ds);
 }
 if(depths.length!==14||new Set(depths.map(x=>x.join(','))).size!==14)throw Error("shape census");
 const mask=compile(),census=Array(15).fill(0);let checks=0;
 if(mask.length!==12500)throw Error("mask length");
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),w=d.map(x=>x+1);
  let best=Infinity,m=0;
  for(const ds of depths){let cost=0;for(let i=0;i<5;i++)cost+=w[i]*ds[i];if(cost<best){best=cost;m=1;}else if(cost===best)m++;}
  census[m]++;const expected=m===4;
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected||keep(d.slice().reverse())!==expected)throw Error("member or reflection "+n);
  checks++;
 }
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const first=fresh[0];mask[0]^=255;
 if(fresh[0]!==first||mask[0]===fresh[0]||rejected!==9||checks!==100000||JSON.stringify(census)!=="[0,81500,15680,2240,480,80,20,0,0,0,0,0,0,0,0]")throw Error("census or ownership");
 return {K:census[4],checks,census,shapeCount:depths.length,rejected,freshMask:true};
}
