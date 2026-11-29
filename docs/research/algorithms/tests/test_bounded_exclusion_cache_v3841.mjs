import {buildBoundedExclusionCache} from '../bounded_exclusion_cache_v3841.mjs';
function selfTest(build) {
  const check=(x,msg)=>{if(!x)throw new Error(msg);};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const throws=f=>{let ok=false;try{f();}catch(e){ok=e instanceof RangeError;}check(ok,"expected RangeError");};
  function oracle(items,weights,paid,a,F,r){
    return items.filter(x=>!F.includes(x.id)).map(x=>({id:x.id,cost:a*x.direct+[...new Set([...paid,...x.resources])].reduce((s,i)=>s+weights[i],0)})).sort((x,y)=>x.cost-y.cost||x.id-y.id).slice(0,r);
  }
  let states=0,queries=0,sharpness=0,edgeChecks=0;
  for(let z=0;z<64;z++){
    const items=Array.from({length:3},(_,id)=>({id,direct:(z>>(2*id))&1,resources:((z>>(2*id+1))&1)?[0]:[]}));
    for(let P=0;P<2;P++)for(let w=0;w<3;w++)for(let a=0;a<3;a++){
      states++;
      for(let f=0;f<8;f++){
        const F=items.filter(x=>f&(1<<x.id)).map(x=>x.id);
        for(let r=1;r<=Math.max(1,3-F.length);r++){
          const C=build(items,[w],P?[0]:[],a,F.length,r);
          const actual=C.query(F),expected=oracle(items,[w],P?[0]:[],a,F,r);
          check(eq(actual.map(x=>x.cost),expected.map(x=>x.cost)),"cost multiset mismatch");
          check(C.entries.length===Math.min(F.length+r,items.length),"cache size mismatch");
          check(new Set(actual.map(x=>x.id)).size===actual.length&&actual.every(x=>!F.includes(x.id)),"invalid witness");
          queries++;
        }
      }
    }
  }
  for(let k=0;k<=5;k++)for(let r=1;r<=3;r++){
    const items=Array.from({length:k+r},(_,id)=>({id,direct:id,resources:[]}));
    const C=build(items,[],[],1,k,r),F=Array.from({length:k},(_,i)=>i);
    check(C.query(F).length===r,"sharpness full");
    check(C.entries.slice(0,-1).filter(x=>!F.includes(x.id)).length<r,"sharpness reduced");
    sharpness++;
  }
  const items=[{id:2,direct:3,resources:[39,0,39]},{id:1,direct:1,resources:[0]},{id:3,direct:1,resources:[39]}],w=Array(40).fill(2);
  const C=build(items,w,[39,39],2,1,1);
  check(eq(C.query([1]).map(x=>x.cost),oracle(items,w,[39],2,[1],1).map(x=>x.cost)),"wide resource");edgeChecks++;
  check(build([],[],[],0,1,1).query().length===0,"empty");edgeChecks++;
  check(eq(C.query([1,1]),C.query([1])),"duplicate exclusions");edgeChecks++;
  const copy=C.query();copy[0].cost=-99;check(C.query()[0].cost>=0,"immutable result");edgeChecks++;
  for(const f of [()=>C.query([1,2]),()=>build([{id:1,direct:0,resources:[]},{id:1,direct:0,resources:[]}],[],[],1,1,1),()=>build(items,w,[], -1,1,1),()=>build(items,[-1],[],1,1,1),()=>build(items,w,[],1,0,0),()=>build(items,w,[40],1,1,1),()=>build([{id:0,direct:Number.MAX_SAFE_INTEGER,resources:[0]}],[1],[],2,0,1)]){throws(f);edgeChecks++;}
  // Array holes are not valid IDs or costs; Array.every alone skips them.
  for(const f of [()=>build(Array(1),[],[],1,0,1),()=>build(items,Array(40),[],1,0,1),()=>build(items,w,Array(1),1,0,1),()=>build([{id:0,direct:0,resources:Array(1)}],w,[],1,0,1),()=>C.query(Array(1))]){throws(f);edgeChecks++;}
  check(states===1152&&queries===14976&&sharpness===18&&edgeChecks===16,"test ledger");
  return {classification:"INTERNAL/AI_AUTHORED",states,queries,sharpness,edgeChecks};
}
console.log(JSON.stringify(selfTest(buildBoundedExclusionCache)));
