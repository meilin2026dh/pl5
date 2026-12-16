/** PL5-R2/R5 — scoped frozen-reference redundancy verification, 2026-12-12.
 * INTERNAL/AI_AUTHORED. Parent 060122802dd61644b1dfba61a607d33a631d4fcd.
 * Mission baseline: docs/research/replays/v4004/PROJECT_ORIGIN_CALIBRATION_20261201.md.
 * Historical earliest full wording still missing; current authorization controls.
 * One task: compare the new exact certificate against independently regrouping
 * every identity for each rule in the actual 12-mask frozen reference panel.
 * Hypothesis/gate: all three metrics and witness validity match, fixed counts
 * unchanged; reject any mismatch. Scope chosen to bound oracle work; this is
 * not the 58-mask legacy bridge or the full 101-rule inventory.
 * No history/target windows, default or registry changes. No speed claim.
 * Prior failure boundary: individual functional redundancy does not imply
 * simultaneous deletion or equivalent conjunction. Retain all masks.
 * Classical dependency-error adaptation; no mathematical priority claim.
 * V3/N1/E1 scoped isolated core; Node CLI and cross-platform test pending.
 * 初心符合性审查: 符合; actual frozen reference comparison adds evidence for
 * R2; R5 integration partial; no historical replay or execution-cost claim.
 * Next task: full frozen inventory transport and independent oracle within
 * budget, without changing existing registry or default rule configuration.
 * Reproduce: node docs/research/algorithms/tests/test_single_rule_redundancy_frozen_reference.mjs
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import {auditRuleRedundancy} from '../single_rule_redundancy_certificate.mjs';
function pinned(url,expected){
 const s=fs.readFileSync(url,'utf8').replace(/\r\n/g,'\n'),b=Buffer.from(s);
 if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==expected)throw Error('source drift');
 return s;
}
const source=pinned(new URL('../../replays/v4004/static_replay.mjs',import.meta.url),'2cd85ab88478a73181034d1dea733ffc85110653');
pinned(new URL('../single_rule_redundancy_certificate.mjs',import.meta.url),'2e69c9a3e14eaee485dd619b39a42bddacab7992');
function checkReference(R,audit){
 const expected=[50000,33334,20000,14286,9091,7693,56540,67028,60794,49330,15053,34488];
 if(R.N!==100000||R.names.length!==12||R.packed.length!==12)throw Error("scope drift");
 const rules=R.names.map((id,j)=>({id,mask:R.packed[j]})),bit=(m,n)=>Number(Boolean(m[n>>3]&(1<<(n&7))));
 const got=audit(rules,R.N);
 const rows=[];
 for(let j=0;j<rules.length;j++){
  const cells=new Map();let K=0;
  for(let n=0;n<R.N;n++){
   let key="";
   for(let k=0;k<rules.length;k++)if(k!==j)key+=String(bit(rules[k].mask,n));
   const v=bit(rules[j].mask,n);K+=v;
   const c=cells.get(key)||[0,0];c[v]++;cells.set(key,c);
  }
  if(K!==expected[j])throw Error("frozen count mismatch");
  let minErrors=0,splitAtoms=0,separatedPairs=0;
  for(const [x,y] of cells.values()){minErrors+=Math.min(x,y);splitAtoms+=Number(x>0&&y>0);separatedPairs+=x*y;}
  const row=got.rows[j];
  if(row.id!==rules[j].id||row.minErrors!==minErrors||row.splitAtoms!==splitAtoms||row.separatedPairs!==separatedPairs||Boolean(row.witness)!==Boolean(minErrors))throw Error("oracle mismatch "+rules[j].id);
  if(row.witness){const [x,y]=row.witness;if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>=R.N||y<0||y>=R.N||bit(rules[j].mask,x)!==0||bit(rules[j].mask,y)!==1||rules.some((q,k)=>k!==j&&bit(q.mask,x)!==bit(q.mask,y)))throw Error("witness mismatch");}
  rows.push({id:row.id,K,minErrors,splitAtoms,separatedPairs});
 }
 if(got.base!==R.N||got.atoms!==new Set(R.signatures).size)throw Error("domain mismatch");
 return {classification:"INTERNAL/AI_AUTHORED",scope:"12 frozen reference masks only",domain:R.N,atoms:got.atoms,readChecks:got.readChecks,neighborChecks:got.neighborChecks,oracleRows:rows.length,oracleIdentities:R.N*rows.length,zeroLoss:rows.filter(x=>x.minErrors===0).map(x=>x.id),rows};
}
const start=source.indexOf('function frozenRules()'),end=source.indexOf('function plan(R)');
if(start<0||end<=start)throw Error('source boundary');
const R=new Function(source.slice(start,end)+';return frozenRules()')();
const actual=checkReference(R,auditRuleRedundancy);
const expected={"classification":"INTERNAL/AI_AUTHORED","scope":"12 frozen reference masks only","domain":100000,"atoms":1079,"readChecks":1200000,"neighborChecks":6343,"oracleRows":12,"oracleIdentities":1200000,"zeroLoss":[],"rows":[{"id":"mod2_zero","K":50000,"minErrors":20511,"splitAtoms":460,"separatedPairs":27371498},{"id":"mod3_zero","K":33334,"minErrors":22216,"splitAtoms":451,"separatedPairs":23282019},{"id":"mod5_zero","K":20000,"minErrors":17710,"splitAtoms":445,"separatedPairs":17769009},{"id":"mod7_zero","K":14286,"minErrors":13527,"splitAtoms":422,"separatedPairs":13461230},{"id":"mod11_zero","K":9091,"minErrors":9029,"splitAtoms":401,"separatedPairs":8310833},{"id":"mod13_zero","K":7693,"minErrors":7658,"splitAtoms":400,"separatedPairs":7539231},{"id":"omega_ge3","K":56540,"minErrors":5376,"splitAtoms":125,"separatedPairs":5711452},{"id":"bigomega_ge3","K":67028,"minErrors":65,"splitAtoms":14,"separatedPairs":4570},{"id":"squarefree_one","K":60794,"minErrors":19589,"splitAtoms":417,"separatedPairs":11306732},{"id":"spectral_C1_gt_C2","K":49330,"minErrors":43803,"splitAtoms":492,"separatedPairs":59499522},{"id":"det_H_gt_0","K":15053,"minErrors":15023,"splitAtoms":484,"separatedPairs":19438846},{"id":"F3_squarefactor","K":34488,"minErrors":33990,"splitAtoms":499,"separatedPairs":43668557}]};
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('frozen report mismatch');
console.log(JSON.stringify(actual));
