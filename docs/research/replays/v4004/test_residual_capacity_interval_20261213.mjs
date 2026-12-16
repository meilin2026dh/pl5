/* PL5-R1/R2 — 2026-12-13 — INTERNAL/AI_AUTHORED
 * Sole task: exact residual-conditioned capacity feasibility audit.
 * Baseline: conditionalEnvelopeV410 and exactStablePairLedger at eaad63d99669e20ba50516da3db237960fc6d217.
 * Given a fixed total K and known residual membership: N=domain, S=reference
 * size, M=residual population, Rm=residual intersection with reference,
 * a=target positives in residual, b=target positives in residual/reference,
 * loss=exact positive conditional reconstruction error on residual atoms.
 * Remaining t=K-a positives must lie in singleton reference/nonreference
 * regions of sizes S-Rm and N-M-(S-Rm). Thus attainable intersection counts
 * form exactly the integer interval b+max(0,t-outside)..b+min(t,inside).
 * Every integer in it admits a singleton assignment. Intersect it with
 * [1, min(cap,S-1,K-1)] and require loss>0. Rejection is sound; feasibility
 * does NOT assert attainability by a fixed interpretable filtering rule.
 * This finite-set counting identity refines the prior envelope using known
 * residual counts; no claim of mathematical priority. No rule construction,
 * historical data, parameters, or changed registration criteria.
 * Predeclared test: all pairs of reference masks and target completions on
 * six elements, all caps; exact interval and gate parity, strict improvement
 * over positive loss plus cardinality-only envelope, malformed input rejection.
 * Evidence: same functions executed in isolated JavaScript runtime.
 * Actual result: {"classification":"INTERNAL/AI_AUTHORED","domain":6,"groupsChecked":447488,"completions":524288,"capChecks":2684928,"priorPossible":1177200,"newPossible":951360,"additionalRejects":225840,"invalidChecks":5}
 * Scope: synthetic exhaustive check only (V1/N0/E1), no frozen roster test,
 * no full-domain cost claim, no cross-platform acceptance.
 * Reproduce: node docs/research/replays/v4004/test_residual_capacity_interval_20261213.mjs
 * STATE: mission aligned, reuse previous calibration; earliest full wording
 * and comprehensive cross-discussion dedup still missing. Prior negative
 * results retained; no main, defaults, frozen data, registry or CI changes.
 * Next sole task: measure additional sound rejections on already frozen
 * 101-rule residual census; no new operator and no altered gate until verified.
 */
function residualCapacityInterval(N,S,M,Rm,a,b,K,loss,cap){
 const v=[N,S,M,Rm,a,b,K,loss,cap];
 if(!v.every(Number.isSafeInteger)||N<1||S<0||S>N||M<0||M>N||Rm<0||Rm>Math.min(S,M)||S-Rm>N-M||a<0||a>M||b<0||b>Math.min(a,Rm)||a-b>M-Rm||K<a||K-a>N-M||loss<0||loss>Math.min(b,Rm-b)||cap<1)throw Error("invalid residual capacity input");
 const inside=S-Rm,outside=N-M-inside,t=K-a;
 const lo=b+Math.max(0,t-outside),hi=b+Math.min(t,inside);
 return {lo,hi,possible:loss>0&&Math.max(1,lo)<=Math.min(hi,cap,S-1,K-1)};
}

function audit(){
 const N=6,limit=1<<N;
 const pop=x=>{let s=0;while(x){s+=x&1;x>>>=1}return s};
 let groupsChecked=0,completions=0,capChecks=0,priorPossible=0,newPossible=0,additionalRejects=0;
 for(let p=0;p<limit;p++)for(let q=0;q<limit;q++){
  const atoms=[0,0,0,0];
  for(let n=0;n<N;n++)atoms[((p>>n)&1)+2*((q>>n)&1)]|=1<<n;
  const residual=atoms.filter(g=>pop(g)>1),mask=residual.reduce((x,y)=>x|y,0),M=pop(mask);
  for(const r of [p,q]){
   const S=pop(r),Rm=pop(r&mask),classes=new Map();
   for(let c=0;c<limit;c++){
    const K=pop(c),known=c&mask,k=pop(c&r);
    const key=known* (N+1)+K;
    let row=classes.get(key);
    if(!row){row={K,a:pop(known),b:pop(known&r),loss:0,ks:new Set()};classes.set(key,row);}
    // independent full partition reconstruction error restricted to r
    let loss=0;
    for(const g of atoms){const h=g&r;loss+=Math.min(pop(c&h),pop(h&~c));}
    if(row.ks.size&&row.loss!==loss)throw Error("loss depends on singleton completion");
    row.loss=loss;row.ks.add(k);completions++;
   }
   for(const row of classes.values()){
    groupsChecked++;
    const {a,b,K,loss,ks}=row;
    const exact=Array.from(ks);
    const lo=Math.min(...exact),hi=Math.max(...exact);
    for(let cap=1;cap<=N;cap++){
     const z=residualCapacityInterval(N,S,M,Rm,a,b,K,loss,cap);
     const oracle=loss>0&&exact.some(k=>k>0&&k<=cap&&k<S&&k<K);
     const previous=loss>0&&Math.max(1,S+K-N)<=Math.min(cap,S-1,K-1);
     if(z.lo!==lo||z.hi!==hi||hi-lo+1!==ks.size||z.possible!==oracle||z.possible&&!previous)throw Error("residual capacity oracle mismatch");
     capChecks++;priorPossible+=Number(previous);newPossible+=Number(z.possible);additionalRejects+=Number(previous&&!z.possible);
    }
   }
  }
 }
 let invalidChecks=0;
 for(const args of [[6,3,0,1,0,0,0,0,1],[6,3,4,0,0,0,0,0,1],[6,3,4,2,4,1,4,0,1],[6,3,4,2,2,1,1,0,1],[6,3,4,2,2,1,2,2,1]]){
  let rejected=false;try{residualCapacityInterval(...args)}catch{rejected=true}if(!rejected)throw Error("invalid accepted");invalidChecks++;
 }
 if(!additionalRejects||priorPossible-newPossible!==additionalRejects)throw Error("no incremental rejection");
 return {classification:"INTERNAL/AI_AUTHORED",domain:N,groupsChecked,completions,capChecks,priorPossible,newPossible,additionalRejects,invalidChecks};
}

console.log(JSON.stringify(audit()));
