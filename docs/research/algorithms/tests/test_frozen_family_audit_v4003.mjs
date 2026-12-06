import {freezeFamily,auditFrozenFamily} from '../frozen_family_audit_v4003.mjs';
function selfTest(api){
  const {freezeFamily,auditFrozenFamily}=api;
  const check=(v,msg)=>{if(!v)throw Error(msg);};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const dig=i=>String(i).repeat(64);
  const spec=(id,sizes,k,i)=>({id,bindingDigest:dig(i),sizes,k});
  const row=(t,observed)=>({id:t.id,bindingDigest:t.bindingDigest,status:"ok",observed});
  const ts=[spec("a",Array(10).fill(2),10,1),spec("b",Array(8).fill(2),8,2),spec("c",Array(6).fill(2),6,3)];
  const manifest={familyId:"example",alpha:[1,20],tests:ts};
  const f=freezeFamily(manifest),rr=ts.map((t,i)=>row(t,10-2*i));
  const out=auditFrozenFamily(f,rr);
  check(out.holmRejectCount===2&&out.bonferroniRejectCount===1,"Holm step-down example");
  check(eq(out,auditFrozenFamily(f,[...rr].reverse())),"result order dependence");
  check(f===freezeFamily({...manifest,alpha:[2,40],tests:[...ts].reverse()}),"freeze canonicalization");
  const partial=auditFrozenFamily(f,[rr[0],{id:"b",bindingDigest:dig(2),status:"not_run",reason:"fixture"},rr[2]]);
  check(!partial.complete&&partial.familySize===3&&partial.rows.every(r=>r.holmRejected===null&&r.bonferroniRejected===null),"unresolved gate");
  const failed=auditFrozenFamily(f,[rr[0],{id:"b",bindingDigest:dig(2),status:"invalid",reason:"fixture"},rr[2]]);
  check(!failed.complete&&failed.holmRejectCount===null,"invalid gate");
  // Shared uniform size-four subset on eight abstract IDs. Alpha=4/5 is
  // a nontrivial stress threshold, not a recommended admission threshold.
  const partitions=[[2,2,2,2],[2,2,2,2],[4,4]];
  const labels=[[0,0,1,1,2,2,3,3],[0,1,0,1,2,3,2,3],[0,1,0,1,0,1,0,1]];
  const tests=partitions.map((s,i)=>spec("p"+i,s,4,i+1));
  const shared=freezeFamily({familyId:"shared",alpha:[4,5],tests});
  const mixedTests=[ts[0],tests[0],tests[1]];
  const mixedFreeze=freezeFamily({familyId:"mixed",alpha:[1,2],tests:mixedTests});
  const bits=Array.from({length:256},(_,x)=>x).filter(x=>x.toString(2).replaceAll("0","").length===4);
  const score=(x,l)=>{let d=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)if(l[i]===l[j]&&((x>>i)&1)!==((x>>j)&1))d++;return d;};
  const scores=labels.map(l=>bits.map(x=>score(x,l)));
  let familyChecks=0,tailChecks=0,adjustedChecks=0,holmAny=0,bonfAny=0,partialNullAny=0;
  const sameFraction=(p,n,d)=>BigInt(p.numerator)*BigInt(d)===BigInt(p.denominator)*BigInt(n);
  for(let j=0;j<bits.length;j++){
    const res=auditFrozenFamily(shared,tests.map((t,i)=>row(t,scores[i][j])));
    const tails=scores.map(a=>a.filter(v=>v>=a[j]).length);
    const order=[0,1,2].sort((a,b)=>tails[a]-tails[b]||a-b);
    let top=0;
    for(let k=0;k<3;k++){
      const i=order[k],r=res.rows[i],b=Math.min(70,3*tails[i]);
      top=Math.max(top,Math.min(70,(3-k)*tails[i]));
      check(r.tail===tails[i]&&r.total===70&&sameFraction(r.raw,tails[i],70),"independent tail");tailChecks++;
      check(sameFraction(r.holm,top,70)&&sameFraction(r.bonferroni,b,70)&&r.holmRejected===(top<=56)&&r.bonferroniRejected===(b<=56),"independent adjustment");adjustedChecks++;
    }
    holmAny+=Number(res.holmRejectCount>0);bonfAny+=Number(res.bonferroniRejectCount>0);familyChecks++;
    // One fixed alternative score on a separate abstract domain; two nulls
    // still share the same uniform subset.
    const mixed=auditFrozenFamily(mixedFreeze,[row(ts[0],10),row(tests[0],scores[0][j]),row(tests[1],scores[1][j])]);
    partialNullAny+=Number(mixed.rows.filter(r=>r.id!=="a").some(r=>r.holmRejected));
  }
  check(holmAny>0&&holmAny<=56&&bonfAny<=56&&partialNullAny>0&&partialNullAny<=35,"nontrivial finite familywise calibration");
  const bigTests=Array.from({length:64},(_,i)=>spec("t"+String(i).padStart(2,"0"),[1],0,1));
  const big=auditFrozenFamily(freezeFamily({familyId:"bound",alpha:[1,20],tests:bigTests}),bigTests.map(t=>row(t,0)));
  check(big.familySize===64&&big.holmRejectCount===0&&big.rows.every(r=>r.degenerate&&r.holm.numerator==="1"&&r.holm.denominator==="1"),"bound and ties");
  let invalid=0;
  for(const fn of [
    ()=>freezeFamily({...manifest,alpha:[0,20]}),()=>freezeFamily({...manifest,alpha:[1,1]}),
    ()=>freezeFamily({...manifest,tests:[]}),()=>freezeFamily({...manifest,tests:[ts[0],ts[0]]}),
    ()=>freezeFamily({...manifest,tests:[{...ts[0],observed:2}]}),()=>freezeFamily({...manifest,tests:[{...ts[0],sizes:[33]}]}),
    ()=>freezeFamily({...manifest,tests:[{...ts[0],bindingDigest:"bad"}]}),
    ()=>freezeFamily({...manifest,tests:[,]}),()=>auditFrozenFamily(" "+f,rr),
    ()=>auditFrozenFamily(f,rr.slice(0,2)),()=>auditFrozenFamily(f,[rr[0],rr[0],rr[2]]),
    ()=>auditFrozenFamily(f,[{...rr[0],id:"unknown"},rr[1],rr[2]]),
    ()=>auditFrozenFamily(f,[{...rr[0],bindingDigest:dig(9)},rr[1],rr[2]]),
    ()=>auditFrozenFamily(f,[{...rr[0],observed:999},rr[1],rr[2]]),
    ()=>auditFrozenFamily(f,[{...rr[0],status:"invalid"},rr[1],rr[2]]),
    ()=>auditFrozenFamily(f,[{...rr[0],extra:1},rr[1],rr[2]]),
    ()=>freezeFamily({...manifest,tests:[...bigTests,spec("overflow",[1],0,1)]})
  ]){let ok=false;try{fn();}catch(e){ok=e instanceof RangeError;}check(ok,"invalid input accepted");invalid++;}
  check(familyChecks===70&&tailChecks===210&&adjustedChecks===210&&invalid===17,"ledger");
  return {classification:"INTERNAL/AI_AUTHORED",familyChecks,tailChecks,adjustedChecks,partialNullChecks:70,holmAny,bonfAny,partialNullAny,invalid,boundedFamily:64,stepDown:{holm:out.holmRejectCount,bonferroni:out.bonferroniRejectCount},unresolvedBlocked:true};
}
console.log(JSON.stringify(selfTest({freezeFamily,auditFrozenFamily})));
