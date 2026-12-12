/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const faceCountAsset=Object.freeze({
  "id": "V410_024",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Five decimal counts of nonempty faces of ranks 1..5 of a downward-closed family on at most five labelled vertices; empty face implicit, counts above nine not encoded",
  "K": 68,
  "maskSha256": "d10d439fe6d5713feb0c21e7f6803b58fea2094c2b08ff3eda27e9f0918baec6",
  "decisionCommit": "ece4672b8d1d2c221ecaf6bc1f261bf253a38d8c"
});
export function faceCountKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const choose=(n,k)=>{if(k>n||k<0)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v};
 if(d.some((v,i)=>v>choose(5,i+1)))return false;
 for(let i=1;i<5;i++){let m=d[i],shadow=0;for(let j=i+1;j>=1&&m;j--){let a=j;while(choose(a+1,j)<=m)a++;m-=choose(a,j);shadow+=choose(a,j-1)}if(m||shadow>d[i-1])return false}
 return true;
}
export function compileFaceCountMask(){const mask=new Uint8Array(12500);for(let n=0;n<100000;n++){const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);if(faceCountKeep(d))mask[n>>3]|=1<<(n&7)}return mask}
export function testFaceCountAsset(keep,compile){
 // Independent enumeration by maximal-face antichains; no shadow arithmetic.
 const faces=Array.from({length:31},(_,i)=>i+1),words=new Set();let families=0;
 const rank=s=>{let k=0;while(s){k+=s&1;s>>=1}return k};
 function visit(start,maxima){
  families++;const down=new Set();
  for(const s of maxima)for(let t=s;t;t=(t-1)&s)down.add(t);
  const counts=[0,0,0,0,0];for(const s of down)counts[rank(s)-1]++;
  if(counts.every(v=>v<=9))words.add(counts.join(""));
  for(let i=start;i<faces.length;i++){const s=faces[i];if(maxima.every(t=>(s&t)!==s&&(s&t)!==t))visit(i+1,[...maxima,s])}
 }
 visit(0,[]);
 const mask=compile();let K=0,checks=0;
 for(let n=0;n<100000;n++){const s=String(n).padStart(5,"0"),d=[...s].map(Number),expected=words.has(s);if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("face asset independent member");K+=Number(expected);checks++}
 const controls=[["00000",true],["21000",true],["33100",true],["46410",true],["59720",true],["30010",false],["59820",false],["60000",false],["59999",false]];
 for(const [s,e] of controls)if(keep([...s].map(Number))!==e||words.has(s)!==e)throw Error("face asset control");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];let rejected=0;
 for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("face asset repeat");const before=fresh[0];mask[0]^=255;if(fresh[0]!==before||fresh[0]===mask[0])throw Error("face asset ownership");
 if(families!==7580||words.size!==68||K!==68||checks!==100000||rejected!==9||fresh.length!==12500)throw Error("face asset census");
 return {K,checks,rejected,freshMask:true,controls:controls.length,families,encodable:words.size};
}
