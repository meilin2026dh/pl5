/**
 * PL5-R1/R2 | 2026-12-15 | INTERNAL/AI_AUTHORED
 * Frozen reference head: d2dfdc3aaabc0b0a3ba1e50aa3245cb4feb1ca8a; 104 opt-in rules, 87 defaults.
 * Single task: explore induced four-cycle count on five-position natural
 * visibility graphs. Fix exact labels 0..5, no fitted parameters.
 * Admission precondition: nonconstant mask before any registry comparisons.
 * References: Lacasa et al., PNAS (2008), doi:10.1073/pnas.0709247105;
 * Iacovacci and Lacasa, PRE (2016), doi:10.1103/PhysRevE.94.052309
 * (sequential motif profiles, not an independent original mathematical claim);
 * Evans and Saeedi, JCG 6(1) (2015), Lemma 2 and ordered terrain X/bar
 * properties: https://jocg.org/index.php/jocg/article/view/2988
 * The abstract 64-graph enumeration tests necessary properties only;
 * it does not claim sufficiency or characterize larger graphs.
 * All six labels are constant: stop before pair capacity checks. Preserve
 * negative results; no registration, historical coverage or cost claim.
 * Prior bridge scoped search found no visibility motif filter; full failure
 * census, cross-area dedup and earliest charter remain incomplete.
 * Reproduce: node docs/research/replays/v4004/visibility_induced_cycle_negative_20261215.mjs
 * No changes to default configuration, frozen data, main or workflow.
 */
function visibilityCycleAudit(){
 const N=100000,L=6,counts=Array(L).fill(0);
 const sets=Array.from({length:5},(_,omit)=>[0,1,2,3,4].filter(x=>x!==omit));
 const cycles=[[0,1,2,3],[0,1,3,2],[0,2,1,3]];
 const graph=()=>Array.from({length:5},()=>Array(5).fill(false));
 const edge=(g,i,j)=>{g[i][j]=g[j][i]=true;};
 function degreeCount(g){
  let c=0;for(const s of sets)if(s.every(i=>s.reduce((z,j)=>z+Number(g[i][j]),0)===2))c++;
  return c;
 }
 function cycleCount(g){
  let c=0;for(const s of sets)for(const t of cycles){
   const [a,b,e,f]=t.map(i=>s[i]);
   if(g[a][b]&&g[b][e]&&g[e][f]&&g[f][a]&&!g[a][e]&&!g[b][f])c++;
  }return c;
 }
 function direct(d){
  const g=graph();
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   let ok=true;for(let k=i+1;k<j;k++)if((j-i)*d[k]>=(j-k)*d[i]+(k-i)*d[j])ok=false;
   if(ok)edge(g,i,j);
  }return g;
 }
 function oracle(d){
  const g=graph();
  for(let i=0;i<5;i++){
   let p=-100,q=1;
   for(let j=i+1;j<5;j++){let a=d[j]-d[i],b=j-i;if(a*q>p*b){edge(g,i,j);p=a;q=b;}}
  }return g;
 }
 function admissible(g){
  for(let i=0;i<4;i++)if(!g[i][i+1])return false;
  for(let i=0;i<5;i++)for(let j=i+2;j<5;j++){
   if(g[i][j]&&!Array.from({length:j-i-1},(_,k)=>k+i+1).some(k=>g[i][k]&&g[k][j]))return false;
   for(let k=i+1;k<j;k++)for(let l=j+1;l<5;l++)if(g[i][j]&&g[k][l]&&!g[i][l])return false;
  }return true;
 }
 const control=graph();for(const [i,j] of [[0,1],[1,2],[2,3],[3,0]])edge(control,i,j);
 if(degreeCount(control)!==1||cycleCount(control)!==1)throw Error("positive C4 control");
 edge(control,0,2);
 if(degreeCount(control)!==0||cycleCount(control)!==0)throw Error("chord control");
 const extra=[];for(let i=0;i<5;i++)for(let j=i+2;j<5;j++)extra.push([i,j]);
 let abstractAdmissible=0,abstractCycleGraphs=0,abstractChecks=0;
 for(let m=0;m<64;m++){
  const g=graph();for(let i=0;i<4;i++)edge(g,i,i+1);
  extra.forEach(([i,j],k)=>{if(m&(1<<k))edge(g,i,j);});
  const c=degreeCount(g);
  if(c!==cycleCount(g))throw Error("abstract motif parity");
  abstractChecks++;
  if(admissible(g)){abstractAdmissible++;if(c)abstractCycleGraphs++;}
 }
 const patterns=new Set();
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),a=direct(d),b=oracle(d),r=direct(d.slice().reverse());
  const c=degreeCount(a);
  if(c!==cycleCount(b)||c!==degreeCount(r)||!admissible(a)||
     a.some((row,i)=>row.some((v,j)=>v!==b[i][j]||v!==r[4-i][4-j])))throw Error("visibility parity "+n);
  counts[c]++;patterns.add(extra.map(([i,j])=>Number(a[i][j])).join(""));
 }
 if(counts.join()!=="100000,0,0,0,0,0"||abstractAdmissible!==25||abstractCycleGraphs!==0||abstractChecks!==64)throw Error("negative family evidence changed");
 return {classification:"INTERNAL/AI_AUTHORED",task:"five-position natural visibility induced four-cycle filtering family",domain:N,frozenLabels:[0,1,2,3,4,5],counts,fullMemberChecks:N,independentEdgeChecks:N*10,reversalChecks:N,abstractChecks,abstractAdmissible,abstractCycleGraphs,observedGraphPatterns:patterns.size,positiveControls:2,degenerateLabels:6,registryPairChecks:0,decision:"archive negative; all masks constant; no registration"};
}
console.log(JSON.stringify(visibilityCycleAudit()));
