/* INTERNAL/AI_AUTHORED V3.8.46: structural preflight cost boundary for combination optimization.
Single task: certify when grouped incidence counting can beat direct enumeration in an explicit cost model, without enumerating group pairs to determine the bound.

For a complete simple graph on n vertices with m edges, let g be the number of
canonical resource groups, z the number with size > 1, s_i the vertex support
size of group i, and h_j the histogram of s_i. C(x)=x(x-1)/2.
Direct pair visits P=C(m), direct union calls Q=3*C(n,4).
Grouped visits V=C(g)+g. Exact degree probes D=sum_{i<j} min(s_i,s_j)
+sum_{i: size_i>1} s_i, equivalently
D=sum_j j*(h_j*sum_{l>j}h_l+C(h_j))+sum_{i:size_i>1}s_i.
Each cross-group pair and non-singleton diagonal can make at most one union;
each positive group-pair count consumes >=1 direct query, so U=min(Q,C(g)+z)
is an upper bound on union calls. Histogram calculation takes O(g+n) visits
after group construction, with no group-pair scans.

Model: p direct pair, u union, r bundled edge read/signature grouping,
w bundled degree update, v group visit, d degree probe, a group summary,
b histogram slot, c fixed preflight and dispatch. All nonnegative.
A=r*m+2*w*m+a*g+b*(n+1)+c is the preflight cost.
L=p*P+u*Q-A-v*V-d*D-u*U is a lower bound on the grouped-route saving.
Use grouped only if L>0 under the fixed model. For a conservative wall-cost
interpretation require lower bounds for direct terms and upper bounds for
grouped terms (including differing union sizes, allocations and map work);
the present illustrative coefficients do not establish those bounds.
Fallback after grouping still costs A above direct, so this is a per-grouped-
route certificate, NOT an unconditional dominance guarantee for hybrid
dispatch. Include fallback overhead in workload totals. Group state built in
the preflight must be reused, not rebuilt; this experiment audits counters
only, not an integrated dispatcher. No extra CI work or timing claims.
Three fixed models and 13 reused development profiles, no weight fitting.
Previous source head 94ee75e7dee465b0544cc18923d554d1c6c4f8fe; previous archive CI workflow runs 46221414670
and 46221414719 completed successfully, both specialized jobs list V3.8.45
as part of the executed final step. No new cross-platform acceptance.
Reproduce: node docs/research/experiments/quotient_cache_dispatch_v3846.mjs
*/
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function readFrozen(name,sha){
 const source=fs.readFileSync(new URL(name,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const bytes=Buffer.from(source);
 assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),sha);
 return source;
}
function audit(previous,source){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const s="function run(source)",t="const source=fs.readFileSync";
 check(previous.split(s).length===2&&previous.split(t).length===2,"prior anchors");
 const report=new Function("source",previous.slice(previous.indexOf(s),previous.indexOf(t))+"\nreturn run(source);")(source);
 const start="const n=10,e=[];",end="const median=";
 const {e,n,profiles}=new Function(source.slice(source.indexOf(start),source.indexOf(end))+"\nreturn {e,n,profiles};")();
 const C=x=>x*(x-1)/2;
 // Illustrative fixed scalar models, not measured timings or calibrated weights.
 const models=[
  {name:"unit",p:1,u:1,r:1,w:1,v:1,d:1,a:1,b:1,c:1},
  {name:"degree_heavy",p:1,u:1,r:1,w:1,v:1,d:4,a:1,b:1,c:1},
  {name:"union_heavy",p:1,u:4,r:1,w:1,v:1,d:1,a:1,b:1,c:1}
 ];
 const rows=profiles.map((p,i)=>{
  const groups=new Map();
  for(let k=0;k<e.length;k++){
   const key=JSON.stringify([...new Set(p.resources[k])].sort((a,b)=>a-b));
   if(!groups.has(key))groups.set(key,{m:0,vs:new Set()});
   const g=groups.get(key);g.m++;for(const v of e[k])g.vs.add(v);
  }
  const g=groups.size,h=Array(n+1).fill(0);
  let z=0,D=0;
  for(const x of groups.values()){
   h[x.vs.size]++;if(x.m>1){z++;D+=x.vs.size}
  }
  let rest=g;
  for(let j=0;j<=n;j++){rest-=h[j];D+=j*(h[j]*rest+C(h[j]))}
  const P=C(e.length),Q=3*n*(n-1)*(n-2)*(n-3)/24,V=C(g)+g,U=Math.min(Q,C(g)+z),r=report.rows[i];
  check(r.profile===p.name&&r.groups===g&&r.directPairVisits===P&&r.directUnionCalls===Q&&r.groupVisits===V&&r.degreeProbes===D&&r.groupUnionCalls<=U,"preflight "+p.name);
  const costs=models.map(k=>{
   const direct=k.p*P+k.u*Q;
   const pre=k.r*e.length+k.w*2*e.length+k.a*g+k.b*(n+1)+k.c;
   const upper=k.v*V+k.d*D+k.u*U;
   const actual=k.v*V+k.d*D+k.u*r.groupUnionCalls;
   const lowerMargin=direct-pre-upper,actualMargin=direct-pre-actual;
   const select=lowerMargin>0;
   // If fallback occurs after building groups, preflight cost is sunk.
   const hybridMargin=select?actualMargin:-pre;
   check(lowerMargin<=actualMargin&&(!select||actualMargin>0),"bound "+p.name);
   return {model:k.name,select,lowerMargin,actualMargin,hybridMargin,pre};
  });
  return {profile:p.name,g,z,D,V,U,actualU:r.groupUnionCalls,costs};
 });
 const summaries=models.map((m,i)=>{
  const a=rows.map(r=>r.costs[i]);
  return {model:m.name,selected:a.filter(x=>x.select).length,actualPositive:a.filter(x=>x.actualMargin>0).length,hybridMargin:a.reduce((s,x)=>s+x.hybridMargin,0),minimumCertifiedMargin:Math.min(...a.filter(x=>x.select).map(x=>x.lowerMargin))};
 });
 check(rows.length===13&&summaries[0].selected===10,"frozen");
 check(rows.filter(r=>r.g===45).length===3&&rows.filter(r=>r.g===45).every(r=>r.costs.every(k=>!k.select&&k.hybridMargin<0)),"singleton negative control");
 return {classification:"INTERNAL/AI_AUTHORED",rows,summaries,limitations:"Scalar model only. All operation charges assumed, not measured. Preflight cost included even for fallback; group metadata construction is simulated separately from the previous oracle in this audit. No production dispatch, timing or historical coverage claim."};
}
const previous=readFrozen('./quotient_cache_incidence_v3845.mjs','21749c90418b446d44bf1788793afb7ee791818b');
const source=readFrozen('./quotient_subset_benchmark_v3827.js','c0492072047a10cc2e56a5fa61f45ea8bb322ba2');
console.log(JSON.stringify(audit(previous,source),null,2));
