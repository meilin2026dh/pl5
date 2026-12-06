/** V4.0.06 independent equal-size control reproduction. INTERNAL/AI_AUTHORED.
 * Different implementation of the fixed archived control protocol.
 * Query-only membership verification, no exported candidate sets.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function independentControlAudit(csv,report){
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const N=100000,caps=[7693,700,100],M=4294967296,B=4294967295n;
  // Four byte lookup tables from an exact GF(2) reference. Runtime transition
  // uses linearity of the bit transformation, not the original shift sequence.
  function reference(x){x=(x^(x<<13n))&B;x=x^(x>>17n);return (x^(x<<5n))&B;}
  const tables=Array.from({length:4},(_,j)=>Uint32Array.from({length:256},(_,b)=>Number(reference(BigInt(b)<<(8n*BigInt(j))))));
  function step(x){return (tables[0][x%256]^tables[1][Math.floor(x/256)%256]^tables[2][Math.floor(x/65536)%256]^tables[3][Math.floor(x/16777216)])>>>0;}
  let transitionChecks=0;
  for(let i=0;i<32;i++){const x=2**i;check(step(x)===Number(reference(BigInt(x))),"basis transition");transitionChecks++;}
  for(let x of [0,1,0xffffffff,0x12345678,0x80000001,0xdeadbeef]){check(step(x)===Number(reference(BigInt(x))),"mixed transition");transitionChecks++;}
  // BigInt multiplication modulo 2^32 is a separate seed implementation.
  function seed(issue,rep){const i=BigInt(issue);return Number((rep===null?(4003001n^(i*0x9e3779b1n)):(BigInt(rep+1)*0x85ebca6bn)^(i*0xc2b2ae35n)^4003002n)&B)||1;}
  const mainStats={raw:0,rejected:0},repeatStats={raw:0,rejected:0};
  function bounded(next,limit,stats){const cutoff=M-(M%limit);for(;;){const x=next();stats.raw++;if(x<cutoff)return x%limit;stats.rejected++;}}
  function stream(initial,stats){let state=initial;return limit=>bounded(()=>{state=step(state);return state},limit,stats);}
  // Boundary rejection check, independent of historical input.
  {let vals=[M-1,M-2,0],idx=0,stats={raw:0,rejected:0};check(bounded(()=>vals[idx++],100000,stats)===0&&stats.raw===3&&stats.rejected===2,"rejection boundary");}
  function track(pos,i,j){return pos===i?j:pos===j?i:pos;}
  // Exhaust all 5*4*3 partial shuffle paths and all five query identities.
  let toyChecks=0;
  for(let a=0;a<5;a++)for(let b=1;b<5;b++)for(let c=2;c<5;c++){
    const js=[a,b,c],perm=[0,1,2,3,4];
    for(let i=0;i<3;i++){let j=js[i];[perm[i],perm[j]]=[perm[j],perm[i]];}
    for(let q=0;q<5;q++){let pos=q;for(let i=0;i<3;i++)pos=track(pos,i,js[i]);check(pos===perm.indexOf(q),"toy position oracle");toyChecks++;}
  }
  const rows=csv.trimEnd().split(/\r?\n/);check(rows.shift()==="period,date,winningNumber","CSV schema");check(rows.length===3486&&report.ledger.length===rows.length,"row count");
  const epochs=new Uint32Array(N);let epoch=0,duplicates=0,prevIssue=0,prevDate="";
  const independent=[],counts=Array(32).fill(0),mainCounts=[0,0,0];
  for(let idx=0;idx<rows.length;idx++){
    const [issue,date,value,...extra]=rows[idx].split(",");
    check(!extra.length&&/^\d{7}$/.test(issue)&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&/^\d{5}$/.test(value)&&+issue>prevIssue&&date>prevDate&&issue.slice(0,4)===date.slice(0,4),"CSV row "+idx);
    if(idx)check(issue.slice(0,4)===String(prevIssue).slice(0,4)?+issue===prevIssue+1:issue.slice(4)==="001","issue gap "+idx);
    prevIssue=+issue;prevDate=date;
    const q=+value,draw=stream(seed(issue,null),mainStats);
    // All swap choices executed regardless of queried identity.
    let pos=q;for(let i=0;i<caps[0];i++)pos=track(pos,i,i+draw(N-i));
    const membership=caps.map(k=>Number(pos<k));
    for(let j=0;j<3;j++)mainCounts[j]+=membership[j];
    independent.push({issue,date,randomRetained:membership});
    for(let r=0;r<32;r++){
      epoch++;const next=stream(seed(issue,r),repeatStats);
      let unique=0;
      while(unique<100){const x=next(N);if(epochs[x]===epoch){duplicates++;continue;}epochs[x]=epoch;unique++;}
      counts[r]+=Number(epochs[q]===epoch);
    }
  }
  function compare(r){
    check(r.ledger.length===independent.length,"comparison length");
    for(let i=0;i<independent.length;i++){const a=independent[i],b=r.ledger[i];check(a.issue===b.issue&&a.date===b.date&&JSON.stringify(a.randomRetained)===JSON.stringify(b.randomRetained),"independent control membership "+i);}
    check(JSON.stringify(counts)===JSON.stringify(r.randomRepeat.counts),"repeat totals");
    check(JSON.stringify(mainCounts)===JSON.stringify(r.overall.randomRetained),"main totals");
    check(r.stages.every((s,i)=>s.matchedRandom===mainCounts[i]),"stage totals");
  }
  compare(report);
  let mutationRejections=0;
  for(const mutate of [r=>{const a=r.ledger[0].randomRetained;r.ledger[0].randomRetained=a[0]?[0,0,0]:[1,0,0];},r=>r.randomRepeat.counts[0]++,r=>r.overall.randomRetained[0]++,r=>r.stages[1].matchedRandom++]){
    const copy=JSON.parse(JSON.stringify(report));mutate(copy);let rejected=false;try{compare(copy)}catch{rejected=true;}check(rejected,"mutation accepted");mutationRejections++;
  }
  return {classification:"INTERNAL/AI_AUTHORED",rows:rows.length,transitionChecks,toyChecks,boundaryChecks:1,mainMembershipChecks:3*rows.length,repeatedControlQueries:32*rows.length,mainCounts,repeatCounts:counts,mainStats,repeatStats,duplicateSamples:duplicates,mutationRejections,allArchivedControlsEqual:true};
}
const bytes=fs.readFileSync(new URL('./public_mirror_20161130_20261129.csv',import.meta.url));
assert.equal(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),'1a499c8c88660d859bd2b8a96f8a6421d0b22846');
const report=JSON.parse(fs.readFileSync(new URL('./report.json',import.meta.url),'utf8')).report;
const result=independentControlAudit(bytes.toString('utf8'),report);
assert.deepEqual(result,{"classification":"INTERNAL/AI_AUTHORED","rows":3486,"transitionChecks":38,"toyChecks":300,"boundaryChecks":1,"mainMembershipChecks":10458,"repeatedControlQueries":111552,"mainCounts":[256,34,2],"repeatCounts":[8,6,4,5,2,10,5,2,2,4,2,4,2,5,6,3,4,4,3,4,0,1,4,9,2,0,5,4,5,8,5,2],"mainStats":{"raw":26818067,"rejected":269},"repeatStats":{"raw":11161030,"rejected":160},"duplicateSamples":5670,"mutationRejections":4,"allArchivedControlsEqual":true});
console.log(JSON.stringify(result));
