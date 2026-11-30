/** V4.0.04 retrospective static replay; INTERNAL/AI_AUTHORED adapter.
 * Source rules: V3.7.50/52/54/56/60/61/62 and V3.7.31 subset Bellman.
 * Historical records are not used to choose the portfolio.
 * Fixed pseudorandom controls; no claim of formal independent calibration.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
function frozenRules(){
const N=100000,spf=Int32Array.from({length:N},(_,i)=>i),names=["mod2_zero","mod3_zero","mod5_zero","mod7_zero","mod11_zero","mod13_zero","omega_ge3","bigomega_ge3","squarefree_one","spectral_C1_gt_C2","det_H_gt_0","F3_squarefactor"];
for(let p=2;p*p<N;p++)if(spf[p]===p)for(let j=p*p;j<N;j+=p)if(spf[j]===j)spf[j]=p;
const trim=a=>{a=a.map(x=>(x%3+3)%3);while(a.length&&a.at(-1)===0)a.pop();return a};
function rem(a,b){a=trim(a);b=trim(b);while(a.length>=b.length&&a.length){const o=a.length-b.length,c=a.at(-1)*b.at(-1)%3;for(let j=0;j<b.length;j++)a[o+j]-=c*b[j];a=trim(a);}return a;}
function repeat(d){let a=trim(d);if(a.length<2)return false;let b=trim(a.slice(1).map((v,i)=>v*(i+1)));while(b.length)[a,b]=[b,rem(a,b)];return a.length>=2;}
const signatures=new Uint16Array(N),counts=new Uint32Array(4096),packed=names.map(()=>new Uint8Array(N/8));
for(let n=0;n<N;n++){
let x=n,omega=n===0?-1:0,big=omega,square=n===0?-1:1;
while(x>1){const p=spf[x];let k=0;while(x%p===0){x/=p;k++;}omega++;big+=k;if(k>1)square=0;}
const d=[10000,1000,100,10,1].map(q=>Math.floor(n/q)%10),[a,b,c,f,g]=d;
const c1=d.reduce((v,z,i)=>v+z*d[(i+1)%5],0),c2=d.reduce((v,z,i)=>v+z*d[(i+2)%5],0);
const flags=[...([2,3,5,7,11,13].map(p=>n%p===0)),omega>=3,big>=3,square===1,c1>c2,a*c*g+2*b*c*f-a*f*f-b*b*g-c*c*c>0,repeat(d)];
let s=0;for(let j=0;j<flags.length;j++)if(flags[j]){s|=1<<j;packed[j][n>>3]|=1<<(n&7);}signatures[n]=s;counts[s]++;
}
return {N,names,signatures,counts,packed};
}
function plan(R){
const n=R.names.length,S=1<<n,counts=Array.from(R.counts);for(let j=0;j<n;j++)for(let s=0;s<S;s++)if(!(s&(1<<j)))counts[s]+=counts[s|(1<<j)];
const work=Array(S).fill(0),orders=Array.from({length:S},()=>[]),pop=Array(S).fill(0);
for(let s=1;s<S;s++){pop[s]=pop[s&(s-1)]+1;let best=Infinity;for(let j=0;j<n;j++)if(s&(1<<j)){let p=s^(1<<j),v=work[p]+counts[p];if(v<best){best=v;orders[s]=[...orders[p],j];}}work[s]=best;}
const feasible=Array.from({length:S},(_,s)=>s).filter(s=>counts[s]>0&&counts[s]<=100).sort((a,b)=>counts[b]-counts[a]||work[a]-work[b]||pop[a]-pop[b]||a-b);
if(!feasible.length)throw Error("no feasible positive conjunction");
const chosen=feasible[0];let prefix=0;const stages=orders[chosen].map(j=>{let before=counts[prefix];prefix|=1<<j;return {rule:R.names[j],mask:prefix,K:counts[prefix],marginal:before-counts[prefix]};});
return {chosen,K:counts[chosen],work:work[chosen],order:orders[chosen],stages,feasible:feasible.length,empty:counts.filter(x=>!x).length,allK:counts.at(-1),counts};
}
function replay(raw){
const N=100000,from="2016-11-30",to="2026-11-29",caps=[7693,700,100],divisors=[13,143,1001];
const lines=raw.trim().split(/\r?\n/);if(lines.shift()!=="period,date,winningNumber")throw Error("schema");
const data=[];let lastIssue=-1,lastDate="";
for(const line of lines){const [issue,date,number,...extra]=line.split(",");if(extra.length||!/^\d{7}$/.test(issue)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^\d{5}$/.test(number)||+issue<=lastIssue||date<=lastDate||issue.slice(0,4)!==date.slice(0,4))throw Error("bad row");
lastIssue=+issue;lastDate=date;if(date>=from&&date<=to)data.push({issue,date,number});}
if(data.length!==3486||data[0].date!==from||data.at(-1).date!==to)throw Error("window drift");
for(let i=1;i<data.length;i++){const a=data[i-1],b=data[i];if(a.issue.slice(0,4)===b.issue.slice(0,4)?+b.issue!==+a.issue+1:b.issue.slice(4)!=="001")throw Error("gap");}
const count=divisors.map(d=>Array.from({length:N},(_,i)=>i).filter(x=>x%d===0).length);if(count.some((v,i)=>v!==caps[i]))throw Error("candidate count");
function rng(seed){let x=seed>>>0;if(!x)x=1;return max=>{let v,lim=Math.floor(4294967296/max)*max;do{x^=x<<13;x^=x>>>17;x^=x<<5;v=x>>>0;}while(v>=lim);return v%max;};}
const perm=Int32Array.from({length:N},(_,i)=>i), swaps=new Int32Array(caps[0]),rank=new Uint16Array(N);
const summaries=()=>({n:0,retained:[0,0,0],randomRetained:[0,0,0],bothFinal:0,algorithmOnly:0,randomOnly:0,neither:0});
const all=summaries(),years={},windows={early:summaries(),middle:summaries(),late:summaries()};
const repeatTotals=Array(32).fill(0),ledger=[];
for(let index=0;index<data.length;index++){
  const {issue,date}=data[index];
  const next=rng((4003001^Math.imul(+issue,0x9e3779b1))>>>0);
  for(let i=0;i<caps[0];i++){const j=i+next(N-i);swaps[i]=j;const a=perm[i];perm[i]=perm[j];perm[j]=a;rank[perm[i]]=i+1;}
  const samples=repeatTotals.map((_,r)=>{const draw=rng((Math.imul(r+1,0x85ebca6b)^Math.imul(+issue,0xc2b2ae35)^4003002)>>>0);const set=new Set();while(set.size<100)set.add(draw(N));return set;});
  const target=+data[index].number;
  const hit=divisors.map(d=>Number(target%d===0));const pos=rank[target];const random=caps.map(k=>Number(pos!==0&&pos<=k));
  for(let i=0;i<samples.length;i++)repeatTotals[i]+=Number(samples[i].has(target));
  const year=date.slice(0,4);const win=date<"2019-01-01"?"early":date<"2023-01-01"?"middle":"late";
  years[year]??=summaries();
  for(const a of [all,years[year],windows[win]]){a.n++;for(let i=0;i<3;i++){a.retained[i]+=hit[i];a.randomRetained[i]+=random[i];}if(hit[2]&&random[2])a.bothFinal++;else if(hit[2])a.algorithmOnly++;else if(random[2])a.randomOnly++;else a.neither++;}
  ledger.push({issue,date,retained:hit,randomRetained:random});
  for(let i=0;i<caps[0];i++)rank[perm[i]]=0;
  for(let i=caps[0]-1;i>=0;i--){const j=swaps[i],a=perm[i];perm[i]=perm[j];perm[j]=a;}
}
if(perm.some((v,i)=>v!==i))throw Error("permutation restore");
const sorted=[...repeatTotals].sort((a,b)=>a-b);
const stages=caps.map((K,i)=>({stage:i+1,rule:["mod13_zero","mod11_zero","mod7_zero"][i],K,retained:all.retained[i],removed:all.n-all.retained[i],matchedRandom:all.randomRetained[i],compression:(N-K)/N}));
return {schema:"pl5-ten-year-static-filter-replay-v4004-1",window:{from,to,rows:data.length},rulePlan:{ruleIndices:[5,4,3],portfolioMask:56,K:100,fullInventory:12,subsetCount:4096,feasibleNonemptyAtCap:1780,emptySubsets:460,allRulesK:0,scalarWork:108393,selection:"maximum nonempty K<=100, then minimum scalar work, fewer rules, smallest mask; fixed without historical rows"},stages,overall:all,years,windows,randomRepeat:{runs:32,counts:repeatTotals,min:sorted[0],max:sorted.at(-1),median:(sorted[15]+sorted[16])/2,mean:repeatTotals.reduce((a,b)=>a+b,0)/32},ledger};
}
const R=frozenRules();
const expected=["08a36d3e68efc65f25518ceb7e5d6257da1f65b90234a3af6667f04f478de880","fdc130107904e8963650d35fcfcb37da457b154908afc038186e9bb14049b4eb","a84402c183cef24981f911f3809d7624ddb34311b5aafaac9a17b272649aea48","e69ff3ea78c61c5f028e1dc8cab9ddb9b7b062acbbaf72bf6eee633c5a00de53","1d2db7b4757e9cd502ad7552a6db181dcafe5dadd78bb7ba16219cb18bd8af61","182efc79462e0ee4f30e5dcc9b62880a33ccfe58f9a067d3fe7d19716f629fd3","81f9a06309cc767642ce3537e88e287fc35f15365bc84ff28f57efaa675458ec","c5100fc20864148c5dcf5c1a267f2c97c284819d3637ebecc0496a466f1ab075","95e91457b62a786ef8fc85f78b153ab88b4c56f59789525fa9f3d5ac415c8214","104a690fdb96ebfd10778f5a47c3f5c2be8930ab25b2cd1e67d637a5b409ee6d","37df0bd077a846f9295b9ca70fc6301d5b5bd4c4e91a200ee7f50a2aa50cc300","add6821f47298fa40d5be931593426c2eceabb87f7959619c002daf64c03b724"];
const actual=R.packed.map(a=>crypto.createHash('sha256').update(a).digest('hex'));
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error('frozen mask hash mismatch');
const P=plan(R);
if(P.chosen!==56||P.K!==100||P.feasible!==1780||P.empty!==460||P.allK!==0||P.work!==108393||P.order.join(',')!=='5,4,3')throw Error('plan drift');
for(let x=0;x<R.N;x++)if(Boolean((R.signatures[x]&56)===56)!==(x%1001===0))throw Error('membership drift');
const input=fs.readFileSync(new URL('./public_mirror_20161130_20261129.csv',import.meta.url));
const blob=crypto.createHash('sha1').update('blob '+input.length+'\0').update(input).digest('hex');
if(blob!=="1a499c8c88660d859bd2b8a96f8a6421d0b22846")throw Error('snapshot bytes changed');
const report=replay(input.toString('utf8'));
if(report.overall.retained.join(',')!=='273,27,5'||report.overall.randomRetained.join(',')!=='256,34,2'||report.randomRepeat.mean!==4.0625)throw Error('replay drift');
console.log(JSON.stringify(report,null,2));
