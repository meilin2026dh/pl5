/** V4.1 candidate 002; INTERNAL/AI_AUTHORED, static mathematical structure only. */
import fs from 'node:fs';
import crypto from 'node:crypto';
function pinned(path,sha){const s=fs.readFileSync(new URL(path,import.meta.url),'utf8').replace(/\r\n/g,'\n'),b=Buffer.from(s);if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==sha)throw Error('source drift: '+path);return s;}
const source=pinned('./static_replay.mjs','2cd85ab88478a73181034d1dea733ffc85110653'),prior=pinned('./test_crossing_partition_v4010.mjs','6fed9ac38c18a11dade17d8e111e9c3a6a107313');
function additiveCollision(d){
 const values=[...new Set(d)],sums=new Set();
 for(let i=0;i<values.length;i++)for(let j=i+1;j<values.length;j++){
  const s=values[i]+values[j];if(sums.has(s))return true;sums.add(s);
 }
 return false;
}
function audit(source,prior,additiveCollision){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const R=new Function(source.slice(source.indexOf("function frozenRules()"),source.indexOf("function plan(R)"))+";return frozenRules();")();
 const crossing=new Function(prior.slice(prior.indexOf("function crossing(d)"),prior.indexOf("function audit(source,crossing)"))+";return crossing;")();
 function oracle(d){
  const v=[...new Set(d)].sort((a,b)=>a-b);
  for(let a=0;a<v.length;a++)for(let b=a+1;b<v.length;b++)for(let c=b+1;c<v.length;c++)for(let e=c+1;e<v.length;e++)
   if(v[a]+v[e]===v[b]+v[c])return true;
  return false;
 }
 const supportWeight=[0,1,30,150,240,120],sets=Array(6).fill(0),positiveSets=Array(6).fill(0),bySize=Array(6).fill(0),totalBySize=Array(6).fill(0);
 let formula=0,total=0;
 for(let b=1;b<1024;b++){
  const d=Array.from({length:10},(_,i)=>i).filter(i=>b&(1<<i)),k=d.length;
  if(k>5)continue;sets[k]++;total+=supportWeight[k];if(oracle(d)){positiveSets[k]++;formula+=supportWeight[k]}
 }
 check(total===100000,"support census");
 const counts=new Uint32Array(8192),hits=new Uint32Array(8192),pairCount=Array(13).fill(0),pairHit=Array(13).fill(0);
 let K=0,memberChecks=0,permutationChecks=0,reflectionChecks=0;
 for(let i=0;i<R.N;i++){
  const d=String(i).padStart(5,"0").split("").map(Number),k=new Set(d).size,f=additiveCollision(d),s=R.signatures[i]|(Number(crossing(d))<<12);
  check(f===oracle(d),"member mismatch "+i);memberChecks++;
  check(f===additiveCollision([d[3],d[1],d[4],d[0],d[2]]),"permutation");permutationChecks++;
  check(f===additiveCollision(d.map(x=>9-x)),"reflection");reflectionChecks++;
  counts[s]++;totalBySize[k]++;if(f){K++;hits[s]++;bySize[k]++}
  for(let j=0;j<13;j++)if(s&(1<<j)){pairCount[j]++;if(f)pairHit[j]++}
 }
 check(K===formula,"formula count");
 for(let j=1;j<=5;j++){check(totalBySize[j]===sets[j]*supportWeight[j],"support size count");check(bySize[j]===positiveSets[j]*supportWeight[j],"positive support count")}
 let atoms=0,splitAtoms=0,minErrors=0;
 for(let i=0;i<counts.length;i++)if(counts[i]){atoms++;if(hits[i]&&hits[i]<counts[i])splitAtoms++;minErrors+=Math.min(hits[i],counts[i]-hits[i])}
 const pairs=[...R.names,"crossing_equality_partition"].map((name,j)=>({name,existingCount:pairCount[j],intersection:pairHit[j],symmetricDifference:pairCount[j]+K-2*pairHit[j]}));
 check(pairs.every(p=>p.symmetricDifference>0&&p.symmetricDifference<R.N),"duplicate or complement");
 check(splitAtoms>0&&minErrors>0,"no additional expressivity");
 return {classification:"INTERNAL/AI_AUTHORED",domain:R.N,rule:"distinct digit pair-sum collision",K,sets,positiveSets,bySize,memberChecks,permutationChecks,reflectionChecks,referenceRules:13,atoms,splitAtoms,minBooleanApproximationErrors:minErrors,pairs};
}
const result=audit(source,prior,additiveCollision);
if(JSON.stringify(result)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","domain":100000,"rule":"distinct digit pair-sum collision","K":37440,"sets":[0,10,45,120,210,252],"positiveSets":[0,0,0,0,50,212],"bySize":[0,0,0,0,12000,25440],"memberChecks":100000,"permutationChecks":100000,"reflectionChecks":100000,"referenceRules":13,"atoms":1344,"splitAtoms":858,"minBooleanApproximationErrors":36883,"pairs":[{"name":"mod2_zero","existingCount":50000,"intersection":18720,"symmetricDifference":50000},{"name":"mod3_zero","existingCount":33334,"intersection":12480,"symmetricDifference":45814},{"name":"mod5_zero","existingCount":20000,"intersection":7224,"symmetricDifference":42992},{"name":"mod7_zero","existingCount":14286,"intersection":5301,"symmetricDifference":41124},{"name":"mod11_zero","existingCount":9091,"intersection":3450,"symmetricDifference":39631},{"name":"mod13_zero","existingCount":7693,"intersection":2866,"symmetricDifference":39401},{"name":"omega_ge3","existingCount":56540,"intersection":21078,"symmetricDifference":51824},{"name":"bigomega_ge3","existingCount":67028,"intersection":25087,"symmetricDifference":54294},{"name":"squarefree_one","existingCount":60794,"intersection":22791,"symmetricDifference":52652},{"name":"spectral_C1_gt_C2","existingCount":49330,"intersection":18660,"symmetricDifference":49450},{"name":"det_H_gt_0","existingCount":15053,"intersection":5798,"symmetricDifference":40897},{"name":"F3_squarefactor","existingCount":34488,"intersection":12816,"symmetricDifference":46296},{"name":"crossing_equality_partition","existingCount":4050,"intersection":0,"symmetricDifference":41490}]}))throw Error('frozen evidence mismatch');
console.log(JSON.stringify(result));
