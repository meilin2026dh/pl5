/* INTERNAL/AI_AUTHORED V3.8.44: selective combination-optimization cache certificate.
For one disjoint paid-set key, q is known from a static query schedule before
cost search. Each uncached query evaluates at least one eligible witness:
a finite minimum cannot be established without a cost evaluation. A top-three
cache build evaluates at most M distinct retained group entries (one ordered
pass), and a cache hit requires no full evaluation. Hence D >= q-M.
For modeled incremental cost h*q+b, choose a cache only if q-M>h*q+b.
Here h=1/2,b=0 fixed in advance: q>2M. Report twice the net to avoid fractions.
The prepass counts every pair, not only selected keys; its overhead and
dispatch overhead are separate, unpriced. This is not a timing guarantee.
All 13 frozen development profiles are retained, including negative results.
Run: node docs/research/experiments/quotient_cache_selective_v3844.mjs
No CI workload enlargement; standalone certificate. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function pinned(name,sha){
 const s=fs.readFileSync(new URL(name,import.meta.url),'utf8').replace(/\r\n/g,'\n');
 const b=Buffer.from(s);assert.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),sha);return s;
}
const run=function(frozenSource,source){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const cut=(s,a,b)=>{check(s.split(a).length===2&&s.split(b).length===2&&s.indexOf(a)<s.indexOf(b),"anchors");return s.slice(s.indexOf(a),s.indexOf(b));};
 const f=new Function(cut(frozenSource,"const n=10,e=[];","const median=")+"\nreturn {n,profiles,expected,solve};")();
 let body=cut(source,"function audit(p,n,enabled){","function evaluate(frozen,reference){");
 const replace=(a,b)=>{check(body.split(a).length===2,"anchor "+a);body=body.replace(a,b)};
 replace("function audit(p,n,enabled){","function audit(p,n,enabled){");
 replace("const values=new Array(m*(m-1)),",`const M=ordered.reduce((s,g)=>s+g.length,0),frequency=new Map(),ledger=new Map();let prepassPairs=0;
 if(enabled==="select"){for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){prepassPairs++;if(triangle(mask[i]|mask[j]))continue;const key=JSON.stringify([...new Set([...r[i],...r[j]])].sort((a,b)=>a-b));frequency.set(key,(frequency.get(key)||0)+1);}}
 const values=new Array(m*(m-1)),`);
 replace("if(!tri)disPairs++;","const prev=checks;if(!tri)disPairs++;");
 replace("if(!tri&&enabled){",`const disKey=tri?null:JSON.stringify(paidSet);
 if(!tri&&(enabled===true||(enabled==="select"&&frequency.get(disKey)>2*M))){`);
 replace("if(!Number.isSafeInteger(best))",`if(!tri){const row=ledger.get(disKey)||{q:0,checks:0};row.q++;row.checks+=checks-prev;ledger.set(disKey,row);}
 if(!Number.isSafeInteger(best))`);
 replace("return {values,searches,checks,visits,","return {M,frequency,ledger,prepassPairs,values,searches,checks,visits,");
 const audit=new Function(body+"\nreturn audit;")();
 const fields=["keys","selected","queries","selectedQueries","baseline","all","select","guaranteedNet2","actualNet2","prepassPairs","selectedLookups"];
 const totals=Object.fromEntries(fields.map(x=>[x,0]));
 const rows=f.profiles.map((p,i)=>{
  const a=audit(p,f.n,false),b=audit(p,f.n,true),c=audit(p,f.n,"select"),ref=f.solve(p,true);
  check(ref.optimum===f.expected[i][0]&&ref.values.length===1980,"reference");
  for(const x of [a,b,c])check(JSON.stringify(x.values)===JSON.stringify(ref.values),"exact cost "+p.name);
  const t=Object.fromEntries(fields.map(x=>[x,0]));t.prepassPairs=c.prepassPairs;t.selectedLookups=c.lookupTests;
  check(a.M===b.M&&b.M===c.M&&a.ledger.size===b.ledger.size&&a.ledger.size===c.ledger.size&&a.ledger.size===c.frequency.size,"keys");
  for(const [key,x] of a.ledger){
    const y=b.ledger.get(key),z=c.ledger.get(key),q=c.frequency.get(key),on=q>2*c.M;
    check(q===x.q&&q===y.q&&q===z.q&&x.checks>=q&&y.checks<=c.M,"bounds "+p.name);
    check(z.checks===(on?y.checks:x.checks),"dispatch "+p.name);
    t.keys++;t.queries+=q;t.baseline+=x.checks;t.all+=y.checks;t.select+=z.checks;
    if(on){t.selected++;t.selectedQueries+=q;t.guaranteedNet2+=q-2*c.M;t.actualNet2+=2*(x.checks-z.checks)-q;}
  }
  check(t.actualNet2>=t.guaranteedNet2&&t.guaranteedNet2>=0&&t.queries===630&&t.selected===c.disEntries&&t.selectedQueries===c.disEntries+c.disHits&&a.triHits===c.triHits&&a.checks-t.baseline===c.checks-t.select,"reconcile "+p.name);
  for(const k of fields)totals[k]+=t[k];return {profile:p.name,M:c.M,...t};
 });
 check(totals.keys===366&&totals.queries===8190&&totals.baseline===16023&&totals.all===5014,"frozen ledger");
 return {classification:"INTERNAL/AI_AUTHORED",h:0.5,b:0,orderedPairs:25740,totals,rows,limitations:"Static query schedule only; no target window or historical data. Net2 is twice the model net benefit; extra prepass/dispatch and non-evaluation build overhead are not priced. No wall-time, memory, or general workload guarantee. No production change."};
};
const report=run(pinned('./quotient_subset_benchmark_v3827.js','c0492072047a10cc2e56a5fa61f45ea8bb322ba2'),pinned('./quotient_disjoint_top3_audit_v3840.mjs','d23548d83fe9102527e47f38fa4dadfd14beea1b'));
assert.deepEqual(report.totals,{"keys":366,"selected":46,"queries":8190,"selectedQueries":5589,"baseline":16023,"all":5014,"select":10037,"guaranteedNet2":4731,"actualNet2":6383,"prepassPairs":12870,"selectedLookups":5856});
console.log(JSON.stringify(report,null,2));
