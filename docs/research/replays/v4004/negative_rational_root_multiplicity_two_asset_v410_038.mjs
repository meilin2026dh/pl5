/** Versioned research-only static filter; INTERNAL/AI_AUTHORED. */
export const rationalMultiplicityTwoAsset=Object.freeze({
  "id": "V410_038",
  "version": "1.0.0",
  "classification": "INTERNAL/AI_AUTHORED",
  "family": "research_candidate",
  "scope": "RESEARCH_ONLY",
  "domain": 100000,
  "encoding": "little-endian-bit-index",
  "definition": "Five digits are descending coefficients of a polynomial of degree at most four; keep iff the maximum multiplicity of a strictly negative rational root is exactly two. Zero polynomial and constants have label zero; zero roots are excluded.",
  "K": 222,
  "maskSha256": "432c6f5bcb47c8b898506938890ee78a2b844a9538a2425c652a73cf56fedfb4",
  "decisionCommit": "6404297aab36c406b83b34b151cadc848c037433"
});
function primitivePairs038(){
 const pairs=[];const gcd=(a,b)=>b?gcd(b,a%b):a;
 for(let p=1;p<=9;p++)for(let q=1;q<=9;q++)if(gcd(p,q)===1)pairs.push([p,q]);
 return pairs;
}
const rationalPairs038=primitivePairs038();
export function rationalMultiplicityTwoKeep(d){
 if(!Array.isArray(d)||d.length!==5)throw Error("five decimal digits required");
 for(let i=0;i<5;i++)if(!Number.isInteger(d[i])||d[i]<0||d[i]>9)throw Error("invalid decimal digit");
 const c=d.slice();while(c.length&&c[0]===0)c.shift();
 while(c.length&&c[c.length-1]===0)c.pop();
 if(c.length<3)return false;
 let maximum=0;
 for(const [p,q] of rationalPairs038){
  if(c[0]%q||c.at(-1)%p)continue;
  let v=c.slice(),m=0;
  while(v.length>1){
   const out=[];let previous=0,ok=true;
   for(let i=0;i<v.length-1;i++){
    const t=v[i]-p*previous;
    if(t%q!==0){ok=false;break}
    previous=t/q;out.push(previous);
   }
   if(!ok||v.at(-1)!==p*previous)break;
   m++;v=out;
   if(m>2)return false;
  }
  maximum=Math.max(maximum,m);
 }
 return maximum===2;
}
export function compileRationalMultiplicityTwoMask(){
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++){
  const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10);
  if(rationalMultiplicityTwoKeep(d))mask[n>>3]|=1<<(n&7);
 }
 return mask;
}
function derivativeOracle038(d){
 const c=d.slice();while(c.length&&c[0]===0)c.shift();
 if(c.length<2)return 0;
 const degree=c.length-1;let maximum=0;
 // Include non-reduced fractions as an independent superset. Evaluate
 // homogeneous derivatives by the direct sum, not linear division.
 for(let p=1;p<=9;p++)for(let q=1;q<=9;q++){
  let m=0;
  for(let j=0;j<degree;j++){
   let z=0;
   for(let i=0;i<=degree-j;i++){
    let factor=1;for(let k=0;k<j;k++)factor*=degree-i-k;
    z+=c[i]*factor*(-p)**(degree-i-j)*q**i;
   }
   if(z!==0)break;
   m++;
  }
  maximum=Math.max(maximum,m);
 }
 return maximum;
}
export function testRationalMultiplicityTwoAsset(keep,compile){
 const mask=compile(),census=[0,0,0,0,0];
 if(mask.length!==12500||rationalPairs038.length!==55)throw Error("mask or pair length");
 let checks=0;
 for(let n=0;n<100000;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const label=derivativeOracle038(d),expected=label===2;
  census[label]++;
  if(keep(d)!==expected||Boolean(mask[n>>3]&(1<<(n&7)))!==expected)throw Error("independent member mismatch");
  checks++;
 }
 const controls=[["00000",false],["00007",false],["10000",false],["00011",false],["00121",true],["00144",true],["01331",false],["14641",false],["01210",true],["00100",false]];
 for(const [s,k] of controls)if(keep(Array.from(s,Number))!==k)throw Error("asset control");
 const invalid=[null,[],[1,2,3,4,10],[1,2,3,4,-1],[1,2,3,4,0.5],[1,2,3,4,"5"],Array(5),new Uint8Array(5),[1,2,3,4,NaN]];
 let rejected=0;for(const d of invalid){try{keep(d)}catch{rejected++}}
 const fresh=compile();if(!fresh.every((v,i)=>v===mask[i]))throw Error("repeat compilation");
 const before=fresh[0];mask[0]^=255;
 if(fresh[0]!==before||mask[0]===fresh[0]||rejected!==9||checks!==100000||JSON.stringify(census)!=="[93267,6502,222,8,1]")throw Error("asset census or ownership");
 return {K:census[2],checks,census,primitivePairs:rationalPairs038.length,controls:controls.length,rejected,freshMask:true};
}
