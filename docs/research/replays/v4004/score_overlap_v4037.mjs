/** Exact finite-domain structural score covariance audit; INTERNAL/AI_AUTHORED. Aggregate only. */
export function overlapAudit(rules,N){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 check(Number.isInteger(N)&&N>0&&N<=100000&&N%8===0,"domain");
 check(rules.length>0&&rules.length<=100&&new Set(rules.map(x=>x.id)).size===rules.length&&rules.every(x=>typeof x.id==="string"&&x.id&&x.mask instanceof Uint8Array&&x.mask.length===N/8),"rules");
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length);
 const cnt=mask=>mask.reduce((a,x)=>a+pop[x],0);
 const canon=[],constants=[];
 let aliases=0;
 for(const r of rules){
  const K=cnt(r.mask);
  if(K===0||K===N){constants.push(r.id);continue}
  if(canon.some(x=>x.K===K&&x.mask.every((v,i)=>v===r.mask[i]))){aliases++;continue}
  canon.push({...r,K});
 }
 const m=canon.length;
 let trace=0,off=0,pos=0,neg=0,zero=0,positiveCovSum=0,negativeCovSum=0;
 let frobenius=0n;
 for(let i=0;i<m;i++){
  const a=canon[i],v=a.K*(N-a.K);trace+=v;frobenius+=BigInt(v)**2n;
  for(let j=i+1;j<m;j++){
   const b=canon[j];let both=0;
   for(let k=0;k<N/8;k++)both+=pop[a.mask[k]&b.mask[k]];
   const cov=N*both-a.K*b.K;
   off+=cov;frobenius+=2n*BigInt(cov)**2n;
   if(cov>0){pos++;positiveCovSum+=cov}else if(cov<0){neg++;negativeCovSum+=cov}else zero++;
  }
 }
 // Exact independent candidate-major first and second moments of the unweighted count.
 let sum=0,squares=0;
 for(let i=0;i<N;i++){let s=0;for(const r of canon)s+=(r.mask[i>>3]>>(i&7))&1;sum+=s;squares+=s*s}
 const varianceNumerator=N*squares-sum*sum;
 check(sum===canon.reduce((a,x)=>a+x.K,0)&&varianceNumerator===trace+2*off,"variance identity");
 check(pos+neg+zero===m*(m-1)/2&&off===positiveCovSum+negativeCovSum,"pair census");
 const rankNumerator=BigInt(trace)**2n;
 check(m===0?frobenius===0n:rankNumerator>=frobenius&&rankNumerator<=BigInt(m)*frobenius,"effective dimension bounds");
 return {domain:N,named:rules.length,nonconstantUnique:m,aliases,constants:constants.length,pairs:{positive:pos,negative:neg,zero},scoreSum:sum,scoreSquareSum:squares,varianceNumerator,varianceDenominator:N*N,diagonalNumerator:trace,offDiagonalNumerator:2*off,positiveOffDiagonalNumerator:2*positiveCovSum,negativeOffDiagonalNumerator:2*negativeCovSum,participationRatio:{numerator:rankNumerator.toString(),denominator:frobenius.toString()}};
}
export function testOverlap(overlapAudit){
 const mk=(id,x)=>({id,mask:Uint8Array.of(x)});
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const v=[a|240,b|240,c|240],r=overlapAudit(v.map((x,i)=>mk(String(i),x)),8);
  const distinct=[...new Set(v)].filter(x=>x!==255&&x!==0);
  const xs=Array.from({length:8},(_,i)=>distinct.map(x=>(x>>i)&1));
  const counts=distinct.map((_,j)=>xs.reduce((s,x)=>s+x[j],0));
  const C=distinct.map((_,j)=>distinct.map((_,k)=>xs.reduce((s,x)=>s+(8*x[j]-counts[j])*(8*x[k]-counts[k]),0)/8));
  const tr=C.reduce((s,row,i)=>s+row[i],0),fr=C.flat().reduce((s,x)=>s+BigInt(x)**2n,0n);
  if(r.diagonalNumerator!==tr||r.participationRatio.denominator!==String(fr)||r.participationRatio.numerator!==String(BigInt(tr)**2n))throw Error("toy covariance");
  checks++;
 }
 const c=overlapAudit([mk("a",15),mk("same",15),mk("opposite",240),mk("full",255),mk("zero",0)],8);
 if(c.varianceNumerator!==0||c.diagonalNumerator!==32||c.offDiagonalNumerator!==-32||c.aliases!==1||c.constants!==2||c.participationRatio.numerator!==c.participationRatio.denominator)throw Error("complement cancellation");
 const z=overlapAudit([mk("full",255)],8);if(z.nonconstantUnique||z.varianceNumerator||z.participationRatio.denominator!=="0")throw Error("constant case");
 return checks+2;
}
