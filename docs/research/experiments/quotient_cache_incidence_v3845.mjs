/* INTERNAL/AI_AUTHORED V3.8.45: exact resource-signature incidence frequency audit.
One task: replace the V3.8.44 prepass pair enumeration mathematically, not in production.
Partition the edges of a simple graph by canonical resource signature A.
For different classes A,B, disjoint count = |A||B| - sum_v d_A(v)d_B(v).
For the same class A, disjoint count = C(|A|,2) - sum_v C(d_A(v),2).
Proof: two distinct edges of a simple graph share at most one vertex, so each
intersecting unordered pair is subtracted exactly once. Add each positive
class-pair count to its canonical resource-union key; this gives the exact
query frequency q independent of cost evaluation and hence identical q-based
cache selection for any fixed M,h,b. Includes all edges, not only retained ones.
No new cost solver, no historical records. Frozen 13 development profiles.
Counters are heterogeneous; do not add them as CPU-equivalent units.
Three all-singleton profiles have 1035 group visits vs 990 pair visits and
no union-call reduction; the extra degree bookkeeping is retained and unpriced.
No timing or memory claim, no integration or CI budget enlargement.
Reproduce: node docs/research/experiments/quotient_cache_incidence_v3845.mjs
*/
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function run(source){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const start="const n=10,e=[];",end="const median=";
 check(source.split(start).length===2&&source.split(end).length===2&&source.indexOf(start)<source.indexOf(end),"source anchors");
 const {e,n,profiles}=new Function(source.slice(source.indexOf(start),source.indexOf(end))+"\nreturn {e,n,profiles};")();
 const union=(a,b)=>JSON.stringify([...new Set([...a,...b])].sort((x,y)=>x-y));
 const choose2=x=>x*(x-1)/2;
 const add=(map,key,q)=>map.set(key,(map.get(key)||0)+q);
 function direct(r){
  const q=new Map();let pairVisits=0,unionCalls=0;
  for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){
   pairVisits++;if(e[i].some(v=>e[j].includes(v)))continue;
   unionCalls++;add(q,union(r[i],r[j]),1);
  }
  return {q,pairVisits,unionCalls};
 }
 function grouped(r){
  const groups=new Map(),q=new Map();let edgeReads=0,degreeUpdates=0,groupVisits=0,degreeProbes=0,unionCalls=0;
  for(let i=0;i<e.length;i++){
   edgeReads++;const key=JSON.stringify(r[i]);
   if(!groups.has(key))groups.set(key,{r:r[i],size:0,deg:new Map()});
   const g=groups.get(key);g.size++;
   for(const v of e[i]){degreeUpdates++;add(g.deg,v,1);}
  }
  const gs=[...groups.values()];
  for(let i=0;i<gs.length;i++)for(let j=i;j<gs.length;j++){
   const a=gs[i],b=gs[j];groupVisits++;
   let count;
   if(i===j){
    if(a.size===1)continue;
    count=choose2(a.size);
    for(const d of a.deg.values()){degreeProbes++;count-=choose2(d);}
   }else{
    count=a.size*b.size;
    const [s,t]=a.deg.size<=b.deg.size?[a.deg,b.deg]:[b.deg,a.deg];
    for(const [v,d] of s){degreeProbes++;count-=d*(t.get(v)||0);}
   }
   check(Number.isSafeInteger(count)&&count>=0,"invalid disjoint count");
   if(count){unionCalls++;add(q,union(a.r,b.r),count);}
  }
  return {q,groups:gs.length,edgeReads,degreeUpdates,groupVisits,degreeProbes,unionCalls};
 }
 const rows=profiles.map(p=>{
  const r=p.resources.map(x=>[...new Set(x)].sort((a,b)=>a-b));
  const a=direct(r),b=grouped(r);
  check(a.q.size===b.q.size,"key count "+p.name);
  for(const [k,v] of a.q)check(b.q.get(k)===v,"frequency "+p.name+" "+k);
  const queries=[...b.q.values()].reduce((s,x)=>s+x,0);
  check(queries===3*n*(n-1)*(n-2)*(n-3)/24,"total");
  return {profile:p.name,keys:b.q.size,queries,groups:b.groups,edgeReads:b.edgeReads,degreeUpdates:b.degreeUpdates,directPairVisits:a.pairVisits,groupVisits:b.groupVisits,degreeProbes:b.degreeProbes,directUnionCalls:a.unionCalls,groupUnionCalls:b.unionCalls};
 });
 const totals=Object.fromEntries(Object.keys(rows[0]).filter(k=>k!=="profile").map(k=>[k,rows.reduce((s,x)=>s+x[k],0)]));
 check(totals.keys===366&&totals.queries===8190&&totals.directPairVisits===12870,"frozen total");
 return {classification:"INTERNAL/AI_AUTHORED",rows,totals,limitations:"Frequency equivalence only. Identical q implies identical selection for any fixed M,h,b. Operation counts are not timing or memory measures. All profiles retained. No historical data or production change."};
}
const source=fs.readFileSync(new URL('./quotient_subset_benchmark_v3827.js',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source);
assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),'c0492072047a10cc2e56a5fa61f45ea8bb322ba2');
const report=run(source);
assert.deepEqual(report.totals,{"keys":366,"queries":8190,"groups":209,"edgeReads":585,"degreeUpdates":1170,"directPairVisits":12870,"groupVisits":3785,"degreeProbes":7909,"directUnionCalls":8190,"groupUnionCalls":2481});
console.log(JSON.stringify(report,null,2));
