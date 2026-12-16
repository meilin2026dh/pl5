import {exactDistinctionTail} from '../static_distinction_tail_v4002.mjs';
function selfTest(run){
  const check=(x,m)=>{if(!x)throw Error(m);};
  function* parts(n,min=1){if(!n){yield [];return;}for(let s=min;s<=n;s++)for(const p of parts(n-s,s))yield [s,...p];}
  let cases=0,subsets=0,tails=0,calibrations=0,degenerate=0;
  for(let n=1;n<=9;n++)for(const sizes of parts(n))for(let k=0;k<=n;k++){
    const labels=sizes.flatMap((s,i)=>Array(s).fill(i));
    const maxD=sizes.reduce((v,s)=>v+Math.floor(s*s/4),0),oracle=Array(maxD+1).fill(0);
    for(let mask=0;mask<1<<n;mask++){
      const bits=labels.map((_,i)=>(mask>>i)&1);
      if(bits.reduce((a,b)=>a+b,0)!==k)continue;
      let d=0;for(let a=0;a<n;a++)for(let b=0;b<a;b++)if(labels[a]===labels[b]&&bits[a]!==bits[b])d++;
      oracle[d]++;subsets++;
    }
    const total=oracle.reduce((a,b)=>a+b,0);
    let suffix=total,seen=0;
    for(let d=0;d<oracle.length;d++){
      if(!oracle[d])continue;
      const r=run(sizes,k,d);
      check(JSON.stringify(r.counts)===JSON.stringify(oracle)&&r.total===total&&r.tail===suffix,"exact distribution or tail");
      check(r.degenerate===(oracle.filter(Boolean).length===1),"degenerate");
      if(r.degenerate)degenerate++;
      // For each attainable threshold, count outcomes with inclusive tail <= that threshold.
      let admitted=0;
      for(let z=d;z<oracle.length;z++)admitted+=oracle[z];
      check(admitted===r.tail,"discrete calibration");
      calibrations++;tails++;seen+=oracle[d];suffix-=oracle[d];
    }
    check(seen===total&&suffix===0,"mass conservation");cases++;
  }
  // Prior V3.8.8 moment counterexample: same mean does not imply same tails.
  const a=run([3,1,1,1],3,2),b=run([2,2,2],3,3);
  check(a.counts.reduce((v,c,d)=>v+c*d,0)===b.counts.reduce((v,c,d)=>v+c*d,0)&&a.total===b.total,"equal means");
  check(a.tail===18&&a.total===20&&b.tail===8&&b.total===20,"different tails");
  const large=run([16,16],16,128);
  check(large.total===601080390&&large.tail===165636900,"32-domain count boundary");
  let edges=0;for(const f of [()=>run([],0,0),()=>run([,],0,0),()=>run([0],0,0),()=>run([33],0,0),()=>run([16,17],0,0),()=>run([2],3,0),()=>run([2],1,0),()=>run([2],1,2),()=>run([2],1,0.5)]){let ok=false;try{f();}catch(e){ok=e instanceof RangeError;}check(ok,"invalid input");edges++;}
  check(cases===782&&subsets===23954,"frozen ledger");
  return {classification:"INTERNAL/AI_AUTHORED",cases,subsets,tails,calibrations,degenerate,edges,large:{total:large.total,tail:large.tail},equalMeanDifferentTails:{a:a.tail,b:b.tail,total:a.total}};
}
console.log(JSON.stringify(selfTest(exactDistinctionTail)));
