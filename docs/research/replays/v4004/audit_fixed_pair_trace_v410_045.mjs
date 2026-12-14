/** PL5-R2: fixed pair execution trace, INTERNAL/AI_AUTHORED.
 * Frozen source e16a7ea49f0473d6dabac94256b915b3180a96b7.
 * Three previously accepted pairs only; no new search, no data reads.
 * Recurrence equations mirrored from affine_recurrence_filters_v3739.py.
 * Local audit used the frozen predicate bodies and independent oracles;
 * this replay imports the original JS modules. Counts are deterministic,
 * evaluation counts are not elapsed time or bitmap performance.
 * Reproduce: node docs/research/replays/v4004/audit_fixed_pair_trace_v410_045.mjs
 */
import {incrementWindowKeep} from './local_increment_label_two_asset_v410_045.mjs';
import {quarticDistinctQuadratics} from './quartic_factorization_v4025.mjs';
function trace(incrementWindowKeep,quarticDistinctQuadratics){
 const N=100000, U=Array.from({length:N},(_,n)=>[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10));
 const is345=(a,b,c,d)=>[Math.abs(b-a),Math.abs(c-b),Math.abs(d-c)].sort((x,y)=>x-y).join(",")==="3,4,5";
 const qOracle=d=>{const m=x=>((x%5)+5)%5,lead=d[0]%5;if(!lead)return false;for(let x=0;x<5;x++)if(d.reduce((v,c)=>m(v*x+c),0)===0)return false;const f=d.slice(1).reverse().map(x=>m(x*[0,1,3,2,4][lead]));let v=[1,0,0,0];for(let i=0;i<25;i++){const t=v[3];v=[0,v[0],v[1],v[2]].map((x,j)=>m(x-t*f[j]));}return v[0]===0&&v[1]===1&&v[2]===0&&v[3]===0;};
 const refs=[
  {id:"legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",keep:d=>d[2]===(d[0]+d[1])%10,K:10000,both:93},
  {id:"legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",keep:d=>d[3]===(d[1]+d[2])%10,K:10000,both:75},
  {id:"V410_010",keep:quarticDistinctQuadratics,K:5760,both:64}
 ];
 let independentMemberChecks=0;
 for(const d of U){
  if(incrementWindowKeep(d)!==(is345(...d.slice(1))&&!is345(...d.slice(0,4)))||quarticDistinctQuadratics(d)!==qOracle(d))throw Error("oracle mismatch");
  independentMemberChecks++;
 }
 const A=U.filter(incrementWindowKeep);if(A.length!==912)throw Error("target cardinality");
 const rows=refs.map(r=>{
  const B=U.filter(r.keep),AB=A.filter(r.keep),BA=B.filter(incrementWindowKeep);
  if(B.length!==r.K||AB.length!==r.both||AB.length!==BA.length||AB.some((d,i)=>d!==BA[i]))throw Error("stage or order mismatch "+r.id);
  return {id:r.id,forward:[N,A.length,AB.length],reverse:[N,B.length,BA.length],removed:[N-A.length,A.length-AB.length],forwardEvaluations:N+A.length,reverseEvaluations:N+B.length,compressionBasisPoints:(N-AB.length)/10};
 });
 return {classification:"INTERNAL/AI_AUTHORED",source:"e16a7ea49f0473d6dabac94256b915b3180a96b7",target:"V410_045",independentMemberChecks,rows,historyRead:false,actualWallClockMeasured:false,defaultScopeChanged:false};
}
console.log(JSON.stringify(trace(incrementWindowKeep,quarticDistinctQuadratics)));
