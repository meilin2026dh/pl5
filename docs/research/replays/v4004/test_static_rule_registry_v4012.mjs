/** V4.1 static registry audit, INTERNAL/AI_AUTHORED. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import {createRegistry,crossingPartition,additiveCollision,compilePredicate} from './static_rule_registry_v4012.mjs';
function pinned(path,sha){const s=fs.readFileSync(new URL(path,import.meta.url),'utf8').replace(/\r\n/g,'\n'),b=Buffer.from(s);if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==sha)throw Error('source drift: '+path);return s;}
const sources=[["./static_replay.mjs","2cd85ab88478a73181034d1dea733ffc85110653"],["./test_crossing_partition_v4010.mjs","6fed9ac38c18a11dade17d8e111e9c3a6a107313"],["./test_additive_collision_v4011.mjs","4a306851d20f6b565ad2c7500b042f122ce673d7"]].map(([p,s])=>pinned(p,s));
function audit(sources){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)},equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const [base,cross,add]=sources;
 const extract=(s,start,end,name)=>{
  const i=s.indexOf(start),j=s.indexOf(end,i+start.length);check(i>=0&&j>i,"source boundary");
  return new Function(s.slice(i,j)+";return "+name+";")();
 };
 const R=extract(base,"function frozenRules()","function plan(R)","frozenRules")();
 const priorCross=extract(cross,"function crossing(d)","function audit(source,crossing)","crossing");
 const priorAdd=extract(add,"function additiveCollision(d)","function audit(source,prior,additiveCollision)","additiveCollision");
 const registry=createRegistry(R.N),rows=[];
 for(let j=0;j<R.names.length;j++)rows.push(registry.register(R.names[j],R.packed[j]));
 const candidates=[["V410_001",crossingPartition,priorCross],["V410_002",additiveCollision,priorAdd]];
 let memberChecks=0;
 for(const [id,fn,prior] of candidates){
  const mask=compilePredicate(fn);
  for(let i=0;i<R.N;i++){
   const d=String(i).padStart(5,"0").split("").map(Number);
   check(Boolean(mask[i>>3]&(1<<(i&7)))===prior(d),"candidate disagreement");memberChecks++;
  }
  rows.push(registry.register(id,mask));
 }
 check(rows.length===14&&rows.every(r=>!r.degenerate&&r.matches.length===0),"unexpected alias");
 check(rows[12].K===4050&&rows[13].K===37440,"candidate counts");
 const conflicts=[];let pairChecks=0;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const x=registry.pair(rows[i].id,rows[j].id);
  check(x.both+x.onlyA===rows[i].K&&x.both+x.onlyB===rows[j].K&&x.both+x.onlyA+x.onlyB+x.neither===R.N,"pair conservation");
  if(x.disjoint)conflicts.push([rows[i].id,rows[j].id]);pairChecks++;
 }
 check(registry.pair("V410_001","V410_002").disjoint,"candidate conflict");
 const toy=createRegistry(8);let exhaustiveChecks=0;
 for(let a=0;a<256;a++)for(let b=0;b<256;b++){
  const actual=toy.compare(Uint8Array.of(a),Uint8Array.of(b)),v=[0,0,0,0];
  for(let i=0;i<8;i++)v[2*((a>>i)&1)+((b>>i)&1)]++;
  check(equal(actual,{both:v[3],onlyA:v[2],onlyB:v[1],neither:v[0],equal:a===b,complement:a+b===255,disjoint:v[3]===0}),"toy exhaustive");exhaustiveChecks++;
 }
 const m=Uint8Array.of(5);toy.register("A",m);m[0]=0;
 check(toy.get("A")[0]===5,"input alias");const g=toy.get("A");g[0]=0;check(toy.get("A")[0]===5,"output alias");
 check(equal(toy.register("B",Uint8Array.of(5)).matches,[{id:"A",relation:"equal"}]),"duplicate");
 check(equal(toy.register("C",Uint8Array.of(250)).matches,[{id:"A",relation:"complement"},{id:"B",relation:"complement"}]),"complement");
 check(toy.register("zero",Uint8Array.of(0)).degenerate&&toy.register("all",Uint8Array.of(255)).degenerate,"constant");
 let rejectionChecks=0;for(const f of [()=>createRegistry(9),()=>toy.register("A",m),()=>toy.register("",m),()=>toy.register("invalid",Uint8Array.of(1,2)),()=>toy.get("unknown"),()=>compilePredicate(()=>1)]){let failed=false;try{f()}catch{failed=true}check(failed,"invalid input accepted");rejectionChecks++}
 return {result:{classification:"INTERNAL/AI_AUTHORED",domain:R.N,referenceRules:12,researchCandidates:2,rows,conflicts,memberChecks,pairChecks,exhaustiveChecks,rejectionChecks},registry};
}
const {result,registry}=audit(sources);
if(JSON.stringify(result)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","domain":100000,"referenceRules":12,"researchCandidates":2,"rows":[{"id":"mod2_zero","K":50000,"degenerate":false,"matches":[]},{"id":"mod3_zero","K":33334,"degenerate":false,"matches":[]},{"id":"mod5_zero","K":20000,"degenerate":false,"matches":[]},{"id":"mod7_zero","K":14286,"degenerate":false,"matches":[]},{"id":"mod11_zero","K":9091,"degenerate":false,"matches":[]},{"id":"mod13_zero","K":7693,"degenerate":false,"matches":[]},{"id":"omega_ge3","K":56540,"degenerate":false,"matches":[]},{"id":"bigomega_ge3","K":67028,"degenerate":false,"matches":[]},{"id":"squarefree_one","K":60794,"degenerate":false,"matches":[]},{"id":"spectral_C1_gt_C2","K":49330,"degenerate":false,"matches":[]},{"id":"det_H_gt_0","K":15053,"degenerate":false,"matches":[]},{"id":"F3_squarefactor","K":34488,"degenerate":false,"matches":[]},{"id":"V410_001","K":4050,"degenerate":false,"matches":[]},{"id":"V410_002","K":37440,"degenerate":false,"matches":[]}],"conflicts":[["spectral_C1_gt_C2","V410_001"],["V410_001","V410_002"]],"memberChecks":200000,"pairChecks":91,"exhaustiveChecks":65536,"rejectionChecks":6}))throw Error('frozen evidence mismatch');
const fingerprints=result.rows.map(({id})=>({id,sha256:crypto.createHash('sha256').update(registry.get(id)).digest('hex')}));
console.log(JSON.stringify({...result,fingerprints}));
