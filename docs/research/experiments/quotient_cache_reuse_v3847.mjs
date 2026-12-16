/* INTERNAL/AI_AUTHORED V3.8.47: retained-group metadata reuse for an early combination-optimization veto.
Single task: avoid full incidence construction for a subset of existing V3.8.46 fallback cases.
The upstream solver groups retained edges, not all edges. Let k be its existing
group count and g the full signature group count. Since k<=g, and each full
group has vertex support >=2, V>=C(k)+k, D>=2*C(k), and the upper bound
U=min(Q,C(g)+z)>=min(Q,C(k)). All V3.8.46 model weights are nonnegative.
Consequently B=r*m+2*w*m+a*k+b*(n+1)+c+v*(C(k)+k)+2*d*C(k)+u*min(Q,C(k))
is a lower bound on the COST USED IN THE PREVIOUS CERTIFICATE (not the actual
grouped cost). If B>=p*P+u*Q, its strict positive-margin test cannot pass.
Read k from the existing Map.size after retained-group construction. Do not
charge its sunk construction again. No full group or histogram construction
is needed on the veto route; the new guard itself costs t per invocation.
Against the previous hybrid policy the model savings are avoided preflight
cost minus 13*t per model. No claim of zero incremental guard cost.
Negative control: identical retained groups can hide different full query
frequencies (630 vs 602+28), hence never substitute retained incidence.
Uses the previous 13 frozen development profiles and one mathematical
counterexample, no timing sweep or expanded CI workflow. Preserves all 39
prior selection outcomes, including five fallback cases not caught early.
Reproduce: node docs/research/experiments/quotient_cache_reuse_v3847.mjs
Previous head fdcba3f72bbcc2e0a9d30c7436dbdf08845fe9aa; archive workflow
runs 46234441122 and 46234441167 completed successfully. New audit unaccepted.
*/
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function pinned(name,sha){
 const s=fs.readFileSync(new URL(name,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const bytes=Buffer.from(s);assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),sha);return s;
}
function auditReuse(frozen,incidence,dispatch,solver){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const cut=(s,a,b)=>{check(s.split(a).length===2&&s.split(b).length===2&&s.indexOf(a)<s.indexOf(b),"anchors");return s.slice(s.indexOf(a),s.indexOf(b));};
 const {n,e,profiles}=new Function(cut(frozen,"const n=10,e=[];","const median=")+"\nreturn {n,e,profiles};")();
 const previous=new Function("previous","source",cut(dispatch,"function audit(previous,source){","const previous=readFrozen")+"\nreturn audit(previous,source);")(incidence,frozen);
 let body=cut(solver,"function audit(p,n,enabled){","function evaluate(frozen,reference){");
 const anchor="const ordered=[...groups.values()]";
 check(body.split(anchor).length===2,"metadata anchor");
 // Execute exact upstream prefix, return already-built retained group metadata.
 body=body.replace(anchor,"return {g:groups.size,retained,groups:[...groups]};\n"+anchor);
 const metadata=new Function(body+"\nreturn audit;")();
 const C=x=>x*(x-1)/2,m=e.length,P=C(m),Q=3*n*(n-1)*(n-2)*(n-3)/24;
 const models=[
  {name:"unit",p:1,u:1,r:1,w:1,v:1,d:1,a:1,b:1,c:1},
  {name:"degree_heavy",p:1,u:1,r:1,w:1,v:1,d:4,a:1,b:1,c:1},
  {name:"union_heavy",p:1,u:4,r:1,w:1,v:1,d:1,a:1,b:1,c:1}];
 const rows=profiles.map((p,j)=>{
  const retained=metadata(p,n,false),g=retained.g,prior=previous.rows[j];
  check(prior.profile===p.name&&g<=prior.g,"group lower bound");
  const costs=models.map((k,l)=>{
   const old=prior.costs[l],direct=k.p*P+k.u*Q;
   const lowerPre=k.r*m+2*k.w*m+k.a*g+k.b*(n+1)+k.c;
   const lowerCertificateCost=lowerPre+k.v*(C(g)+g)+k.d*2*C(g)+k.u*Math.min(Q,C(g));
   const veto=lowerCertificateCost>=direct;
   check(lowerCertificateCost<=direct-old.lowerMargin&&(!veto||!old.select),"safe veto "+p.name);
   const saved=veto?old.pre:0;
   return {model:k.name,veto,select:old.select,lowerCertificateCost,direct,saved,oldHybridMargin:old.hybridMargin,newMarginBeforeGuard:old.hybridMargin+saved};
  });
  return {profile:p.name,retainedGroups:g,fullGroups:prior.g,retainedEdges:retained.retained.length,costs};
 });
 // Negative control: retained group metadata cannot replace full incidence.
 const base={direct:e.map((_,i)=>i),resources:e.map(()=>[]),weights:[0]};
 const changed={...base,resources:base.resources.map((r,i)=>i===m-1?[0]:r)};
 check(JSON.stringify(metadata(base,n,false))===JSON.stringify(metadata(changed,n,false)),"identical retained metadata");
 const frequencies=p=>{const q={};for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  if(e[i].some(v=>e[j].includes(v)))continue;
  const k=JSON.stringify([...new Set([...p.resources[i],...p.resources[j]])].sort((a,b)=>a-b));q[k]=(q[k]||0)+1;}return q;};
 const a=frequencies(base),b=frequencies(changed);
 check(a["[]"]===630&&b["[]"]===602&&b["[0]"]===28,"negative control");
 const summaries=models.map((k,j)=>{
  const r=rows.map(x=>x.costs[j]),saved=r.reduce((s,x)=>s+x.saved,0);
  return {model:k.name,veto:r.filter(x=>x.veto).length,selected:r.filter(x=>x.select).length,saved,oldMargin:r.reduce((s,x)=>s+x.oldHybridMargin,0),newMarginBeforeGuard:r.reduce((s,x)=>s+x.newMarginBeforeGuard,0),guardBreakEven:saved/rows.length};
 });
 check(JSON.stringify(summaries.map(x=>[x.veto,x.selected,x.saved,x.oldMargin,x.newMarginBeforeGuard]))===JSON.stringify([[2,10,384,10840,11224],[3,7,552,8391,8943],[2,10,384,27967,28351]]),"frozen summary");
 return {classification:"INTERNAL/AI_AUTHORED",rows,summaries,negativeControl:{sameRetainedMetadata:true,base:a,changed:b},limitations:"Reused retained group count only; full incidence still required when not vetoed. Model charges only; guard cost t per profile must be subtracted (13*t per model). Veto preserves V3.8.46 decisions, not actual optimal route or wall time. Audit only, no production or historical data changes."};
}

const report=auditReuse(pinned('./quotient_subset_benchmark_v3827.js','c0492072047a10cc2e56a5fa61f45ea8bb322ba2'),
 pinned('./quotient_cache_incidence_v3845.mjs','21749c90418b446d44bf1788793afb7ee791818b'),
 pinned('./quotient_cache_dispatch_v3846.mjs','e9d525a9825c5b7f5dc4dace3814a92c76374018'),
 pinned('./quotient_disjoint_top3_audit_v3840.mjs','d23548d83fe9102527e47f38fa4dadfd14beea1b'));
console.log(JSON.stringify(report,null,2));
