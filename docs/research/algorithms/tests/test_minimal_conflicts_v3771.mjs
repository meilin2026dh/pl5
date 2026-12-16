import {auditMinimalConflicts} from '../minimal_conflicts_v3771.mjs';
function selfTest(audit){
  const check=(x,msg)=>{if(!x)throw Error(msg);};
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const throws=f=>{let ok=false;try{f();}catch(e){ok=e instanceof RangeError;}check(ok,"expected RangeError");};
  const powers=[1,3,9],digits=s=>powers.map(p=>Math.floor(s/p)%3);
  function oracle(masks,hard,s){
    const d=digits(s),kept=[];
    for(let i=0;i<3;i++)if(hard&(1<<i)){
      if(d.every((x,j)=>x===0||x===1+((masks[j]>>i)&1)))kept.push(i);
    }
    return kept;
  }
  let cases=0,stateChecks=0,subsetChecks=0,coreChecks=0,witnessChecks=0;
  for(let z=0;z<512;z++){
    const masks=[z&7,(z>>3)&7,(z>>6)&7];
    for(let hard=0;hard<8;hard++){
      const result=audit(masks.map(BigInt),3,BigInt(hard));
      const known=Array.from({length:27},(_,s)=>oracle(masks,hard,s));
      const expectedCores=[];
      const byWidth=[0,0,0,0],byCore=[0,0,0,0];
      for(let s=0;s<27;s++){
        const kept=known[s],d=digits(s),members=d.map((x,j)=>x?j:-1).filter(x=>x>=0);
        let w=null;
        for(let t=0;t<(1<<members.length);t++){
          const selected=members.filter((_,k)=>t&(1<<k));
          const sub=selected.reduce((a,j)=>a+d[j]*powers[j],0);
          if(!known[sub].length)w=w===null?selected.length:Math.min(w,selected.length);
          subsetChecks++;
        }
        check(same(result.lookup(s),{count:kept.length,witness:kept[0]??null,shortestCoreSize:w}),"state or width mismatch");
        if(w!==null)byWidth[w]++;
        if(!kept.length&&members.every(j=>known[s-d[j]*powers[j]].length)){
          const literals=members.map(j=>({ruleIndex:j,requiredTruth:d[j]-1,deletionWitness:known[s-d[j]*powers[j]][0]}));
          expectedCores.push({state:s,literals});byCore[members.length]++;witnessChecks+=members.length;coreChecks++;
        }
        stateChecks++;
      }
      check(same(result.cores,expectedCores)&&same(result.coreBySize,byCore)&&same(result.emptyByShortestCore,byWidth),"core ledger mismatch");
      check(result.emptyStates===byWidth.reduce((a,b)=>a+b,0),"empty ledger mismatch");
      cases++;
    }
  }
  const triple=audit([3n,6n,5n],3);
  check([8,20,24].every(s=>triple.lookup(s).count===1),"pair compatibility");
  check(triple.lookup(26).shortestCoreSize===3&&triple.lookup(26).count===0,"three-way negative control");
  const repeated=audit(Array(12).fill(1n),2);
  check(repeated.stateCount===531441&&repeated.emptyStates===523250&&repeated.cores.length===132&&repeated.coreBySize[2]===132&&repeated.emptyByShortestCore[2]===523250,"12-rule repeated inventory");
  const mask=(1n<<100n)-1n,full=(1n<<100000n)-1n;
  const domain=audit([mask,full,mask],100000);
  check(domain.base===100000&&domain.lookup(26).count===100&&domain.lookup(26).witness===0,"full-domain static count");
  const empty=audit([0n,1n],1,0n);
  check(empty.emptyStates===9&&same(empty.cores,[{state:0,literals:[]}])&&empty.lookup(8).shortestCoreSize===0,"empty hard-domain core");
  let edges=0;
  for(const f of [()=>audit([],1),()=>audit(Array(13).fill(0n),1),()=>audit([0n],0),()=>audit([0n],100001),()=>audit([2n],1),()=>audit([-1n],1),()=>audit([1],1),()=>audit(Array(1),1),()=>audit([0n],1,2n),()=>audit([0n],1,-1n),()=>triple.lookup(-1),()=>triple.lookup(27),()=>triple.lookup(1.5)]){throws(f);edges++;}
  check(cases===4096&&stateChecks===110592&&subsetChecks===512000&&edges===13,"test ledger");
  return {classification:"INTERNAL/AI_AUTHORED",cases,stateChecks,subsetChecks,coreChecks,witnessChecks,edges,repeated:{stateCount:repeated.stateCount,emptyStates:repeated.emptyStates,cores:repeated.cores.length},fullDomain:{base:domain.base,retained:domain.lookup(26).count},emptyHardCore:empty.lookup(8).shortestCoreSize};
}
console.log(JSON.stringify(selfTest(auditMinimalConflicts)));
