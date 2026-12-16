import {certifyStaticContribution} from '../static_contribution_certificate_v4001.mjs';
function selfTest(certify){
  const check=(b,m)=>{if(!b)throw Error(m);};
  let configurations=0,pairChecks=0,witnessChecks=0;
  const types=[0,0,0,0];
  for(let h=0;h<8;h++)for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){
    const x=certify([BigInt(a),BigInt(b)],BigInt(c),3,BigInt(h));
    const ids=[0,1,2].filter(i=>(h>>i)&1);
    const sig=i=>[(a>>i)&1,(b>>i)&1].join("");
    const keep=i=>(c>>i)&1;
    const before=ids.filter(i=>sig(i)==="11");
    const after=before.filter(keep);
    let pairs=0;
    for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
      pairs+=Number(sig(ids[i])===sig(ids[j])&&keep(ids[i])!==keep(ids[j]));pairChecks++;
    }
    check(x.base===ids.length&&x.retainedBefore===before.length&&x.retainedAfter===after.length&&x.marginal===before.length-after.length,"residual mismatch");
    check(x.classesBefore===new Set(ids.map(sig)).size&&x.classesAfter===new Set(ids.map(i=>sig(i)+keep(i))).size&&x.splitClasses===x.classesAfter-x.classesBefore,"partition mismatch");
    check(x.separatedPairs===pairs&&x.structuralNovelty===(pairs>0)&&x.incrementalExclusion===(before.length>after.length),"contribution mismatch");
    check(x.emptyHardDomain===(ids.length===0)&&x.alreadyEmpty===(before.length===0)&&x.emptiesResidual===(before.length>0&&after.length===0),"empty flag mismatch");
    if(x.witness){const [u,v]=x.witness;check(ids.includes(u)&&ids.includes(v)&&sig(u)===sig(v)&&keep(u)===0&&keep(v)===1,"witness mismatch");witnessChecks++;}
    else check(pairs===0,"missing witness");
    types[2*Number(x.structuralNovelty)+Number(x.incrementalExclusion)]++;configurations++;
  }
  const examples=[3n,12n,7n,5n].map(c=>certify([3n],c,4));
  check(examples.map(x=>2*Number(x.structuralNovelty)+Number(x.incrementalExclusion)).join(",")==="0,1,2,3","four-way controls");
  check(examples[1].emptiesResidual,"conflict control");
  const sameMarginal=[certify([3n],0n,4),certify([3n],4n,4)];
  check(sameMarginal[0].marginal===sameMarginal[1].marginal&&!sameMarginal[0].structuralNovelty&&sameMarginal[1].structuralNovelty,"equal marginal control");
  const noBaseline=certify([],5n,4);
  check(noBaseline.base===4&&noBaseline.separatedPairs===4&&noBaseline.marginal===2,"empty inventory");
  let edges=0;for(const f of [()=>certify([],0n,0),()=>certify([],0n,100001),()=>certify([,],0n,3),()=>certify([8n],0n,3),()=>certify([],8n,3),()=>certify([],0n,3,-1n),()=>certify([],0,3),()=>certify(Array(13).fill(0n),0n,3)]){let ok=false;try{f();}catch(e){ok=e instanceof RangeError;}check(ok,"invalid input accepted");edges++;}
  check(configurations===4096&&pairChecks===3072,"ledger mismatch");
  return {classification:"INTERNAL/AI_AUTHORED",configurations,pairChecks,witnessChecks,types,edges,negativeControls:3};
}
console.log(JSON.stringify(selfTest(certifyStaticContribution)));
