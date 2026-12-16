/** V4.0.08 independent frozen filter-rule generator audit. INTERNAL/AI_AUTHORED. No historical records read. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=fs.readFileSync(new URL('./static_replay.mjs',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source,'utf8');
if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!=='2cd85ab88478a73181034d1dea733ffc85110653')throw Error('pinned source changed');
function audit(source){
 const fail=(ok,msg)=>{if(!ok)throw Error(msg)};
 const start=source.indexOf("function frozenRules()"),end=source.indexOf("function plan(R)");
 fail(start>=0&&end>start,"source boundaries");
 const R=new Function(source.slice(start,end)+";return frozenRules();")();
 const expectedNames=["mod2_zero","mod3_zero","mod5_zero","mod7_zero","mod11_zero","mod13_zero","omega_ge3","bigomega_ge3","squarefree_one","spectral_C1_gt_C2","det_H_gt_0","F3_squarefactor"];
 fail(JSON.stringify(R.names)===JSON.stringify(expectedNames)&&R.N===100000,"inventory");
 const encode=a=>a.reduce((v,x,i)=>v+(x%3)*3**i,0);
 const decode=(x,len)=>Array.from({length:len},(_,i)=>Math.floor(x/3**i)%3);
 const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%3;return c};
 // Every repeated irreducible divisor of a nonzero polynomial of degree <=4 has degree 1 or 2.
 // Enumerate all monic divisors in those degrees and all nonzero quotient coefficients.
 // Reducible divisors cannot introduce false positives; any squared nonconstant divisor suffices.
 const repeated=new Set();let products=0;
 for(let degree=1;degree<=2;degree++)for(let c=0;c<3**degree;c++){
  const f=[...decode(c,degree),1],square=mul(f,f),qLen=5-2*degree;
  for(let q=1;q<3**qLen;q++){repeated.add(encode(mul(square,decode(q,qLen))));products++}
 }
 fail(!repeated.has(0)&&repeated.has(encode([0,0,1]))&&!repeated.has(encode([0,1])),"polynomial boundary");
 const counts=Array(12).fill(0),packed=expectedNames.map(()=>new Uint8Array(12500));
 const polys=new Set();
 let membershipChecks=0,signatureChecks=0;
 for(let n=0;n<100000;n++){
  let rem=n,distinct=0,total=0,squareFree=n!==0;
  for(let p=2;p*p<=rem;p++){
   let multiplicity=0;
   while(rem%p===0){rem/=p;multiplicity++}
   if(multiplicity){distinct++;total+=multiplicity;if(multiplicity>1)squareFree=false}
  }
  if(rem>1){distinct++;total++}
  const d=String(n).padStart(5,"0").split("").map(Number);
  let adjacent=0,diagonal=0;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   if(j-i===1||j-i===4)adjacent+=d[i]*d[j];else diagonal+=d[i]*d[j];
  }
  const H=[[d[0],d[1],d[2]],[d[1],d[2],d[3]],[d[2],d[3],d[4]]];
  let det=0;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(j!==i){
   const k=3-i-j,inv=Number(i>j)+Number(i>k)+Number(j>k);
   det+=(inv%2?-1:1)*H[0][i]*H[1][j]*H[2][k];
  }
  const code=encode(d);polys.add(code);
  const flags=[...[2,3,5,7,11,13].map(p=>Math.floor(n/p)*p===n),distinct>=3,total>=3,squareFree,adjacent>diagonal,det>0,repeated.has(code)];
  let sig=0;
  for(let j=0;j<12;j++){
   const bit=Number(flags[j]);counts[j]+=bit;
   if(bit){sig|=1<<j;packed[j][n>>3]|=1<<(n&7)}
   fail(bit===((R.packed[j][n>>3]>>(n&7))&1),"rule "+j+" identity "+n);
   membershipChecks++;
  }
  fail(sig===R.signatures[n],"signature "+n);signatureChecks++;
 }
 fail(polys.size===243,"polynomial class coverage");
 return {classification:"INTERNAL/AI_AUTHORED",domain:100000,ruleCount:12,membershipChecks,signatureChecks,polynomialClasses:polys.size,polynomialProducts:products,repeatedPolynomialClasses:repeated.size,counts};
}
const result=audit(source);
if(JSON.stringify(result)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","domain":100000,"ruleCount":12,"membershipChecks":1200000,"signatureChecks":100000,"polynomialClasses":243,"polynomialProducts":96,"repeatedPolynomialClasses":78,"counts":[50000,33334,20000,14286,9091,7693,56540,67028,60794,49330,15053,34488]}))throw Error('archived evidence mismatch');
console.log(JSON.stringify(result));
