/** V4.0.05 frozen replay ledger acceptance. INTERNAL/AI_AUTHORED.
 * Independent arithmetic-progression membership oracle and aggregation checks;
 * same-engine full replay equality for pseudorandom controls.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
function audit(csv, report) {
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const rows=csv.trimEnd().split(/\r?\n/);
  check(rows.shift()==="period,date,winningNumber","CSV schema");
  check(rows.length===3486&&report.ledger.length===rows.length,"ledger length");
  const caps=[7693,700,100],divisors=[13,143,1001];
  const masks=divisors.map(d=>new Set(Array.from({length:Math.floor(99999/d)+1},(_,j)=>j*d)));
  check(masks.every((m,i)=>m.size===caps[i]),"mask cardinality");
  const make=()=>({n:0,retained:[0,0,0],randomRetained:[0,0,0],bothFinal:0,algorithmOnly:0,randomOnly:0,neither:0});
  const overall=make(),years={},windows={early:make(),middle:make(),late:make()};
  let lastIssue=0,lastDate="";
  function add(s,a,b){s.n++;for(let j=0;j<3;j++){s.retained[j]+=a[j];s.randomRetained[j]+=b[j];}s[a[2]?(b[2]?"bothFinal":"algorithmOnly"):(b[2]?"randomOnly":"neither")]++;}
  for(let i=0;i<rows.length;i++){
    const [issue,date,value,...extra]=rows[i].split(",");
    check(!extra.length&&/^\d{7}$/.test(issue)&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&/^\d{5}$/.test(value)&&date.slice(0,4)===issue.slice(0,4)&&+issue>lastIssue&&date>lastDate,"invalid CSV row "+i);
    if(i)check(Math.floor(+issue/1000)===Math.floor(lastIssue/1000)?+issue===lastIssue+1:issue.slice(4)==="001","issue gap "+i);
    lastIssue=+issue;lastDate=date;
    const row=report.ledger[i],a=masks.map(m=>Number(m.has(+value))),b=row.randomRetained;
    check(row.issue===issue&&row.date===date&&JSON.stringify(row.retained)===JSON.stringify(a),"static membership "+i);
    check(Array.isArray(b)&&b.length===3&&b.every(x=>x===0||x===1)&&b[0]>=b[1]&&b[1]>=b[2],"control nesting "+i);
    const year=date.slice(0,4),win=date<"2019-01-01"?"early":date<"2023-01-01"?"middle":"late";
    years[year]??=make();for(const s of [overall,years[year],windows[win]])add(s,a,b);
  }
  check(rows[0].split(",")[1]===report.window.from&&lastDate===report.window.to&&report.window.rows===rows.length,"date bounds");
  for(const [key,value] of Object.entries({overall,years,windows}))check(JSON.stringify(report[key])===JSON.stringify(value),"summary "+key);
  for(let j=0;j<3;j++){
    const s=report.stages[j];
    check(s.K===caps[j]&&s.retained===overall.retained[j]&&s.removed===overall.n-s.retained&&s.matchedRandom===overall.randomRetained[j]&&s.compression===(100000-caps[j])/100000,"stage "+j);
  }
  const r=report.randomRepeat,counts=r.counts,sorted=[...counts].sort((a,b)=>a-b);
  check(r.runs===32&&counts.length===32&&counts.every(x=>Number.isInteger(x)&&x>=0&&x<=rows.length)&&r.min===sorted[0]&&r.max===sorted[31]&&r.median===(sorted[15]+sorted[16])/2&&r.mean===counts.reduce((a,b)=>a+b,0)/32,"repeat summary");
  return {classification:"INTERNAL/AI_AUTHORED",rows:rows.length,independentStaticMembershipChecks:3*rows.length,nestedControlRows:rows.length,yearGroups:Object.keys(years).length,timeGroups:3,overall,repeatSummaryChecked:true};
}
function testMutations(csv,report){
  let rejected=0;
  for(const mutate of [r=>r.ledger[0].retained[0]^=1,r=>r.ledger[0].randomRetained=[0,1,0],r=>r.years["2017"].n++,r=>r.randomRepeat.mean++,r=>r.stages[2].removed--]){
    const bad=JSON.parse(JSON.stringify(report));mutate(bad);try{audit(csv,bad)}catch{rejected++;}
  }
  if(rejected!==5)throw Error("mutation accepted");
  return rejected;
}
const input=fs.readFileSync(new URL('./public_mirror_20161130_20261129.csv',import.meta.url));
const reportBytes=fs.readFileSync(new URL('./report.json',import.meta.url));
const gitBlob=buf=>crypto.createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex');
assert.equal(gitBlob(input),'1a499c8c88660d859bd2b8a96f8a6421d0b22846');
// JSON line endings can be normalized by checkout; compare content instead.
const report=JSON.parse(reportBytes.toString('utf8')).report;
const csv=input.toString('utf8');
const result=audit(csv,report);
const rejected=testMutations(csv,report);
const actual=JSON.parse(execFileSync(process.execPath,[fileURLToPath(new URL('./static_replay.mjs',import.meta.url))],{encoding:'utf8',maxBuffer:4*1024*1024,timeout:120000}));
assert.deepEqual(actual,report);
console.log(JSON.stringify({...result,rejected,fullReplayEquality:true}));
