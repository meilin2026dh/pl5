// INTERNAL/AI_AUTHORED; PL5-R1/R2, fixed structural screening only.
// Reference: Rabin, Delon, Gousseau, Transportation Distances on the Circle,
// DOI 10.1007/s10851-011-0284-0, median formula; no mathematical priority claim.
// Five positions on a unit-edge cycle. Center integer mass b_i=5*d_i-sum(d).
// Every feasible flow differs by a constant from the prefix flow P_i.
// L1 cost is minimized by subtracting the median of the five P_i.
// Independent oracle cuts each of five edges in turn and accumulates flow.
// Freeze the single predicate: minimum integer L1 cost is prime.
// No parameter selection, historical inputs, registry changes or acceptance.
// Nonconstant mask and independent cost agreement are necessary, not sufficient.
// Baseline ef7d81394f1e78cda46d0573b3e30c7586a85079; full 104-rule residual gate pending.
function runCircularBalanceAudit(){
  const N=100000, hist=new Map(), selected=new Uint8Array(N);
  const sum=a=>a.reduce((x,y)=>x+y,0);
  function medianCost(d){
    const s=sum(d); let p=0;
    const a=d.map(x=>(p+=5*x-s)).sort((x,y)=>x-y);
    return a.reduce((v,x)=>v+Math.abs(x-a[2]),0);
  }
  function cutCost(d){
    const s=sum(d);let best=Infinity;
    for(let k=0;k<5;k++){
      let total=0, load=0;
      for(let j=0;j<4;j++){load+=5*d[(k+j)%5]-s; total+=Math.abs(load);}
      best=Math.min(best,total);
    }
    return best;
  }
  function prime(x){if(x<2)return false;for(let k=2;k*k<=x;k++)if(x%k===0)return false;return true;}
  let K=0, min=Infinity,max=0;
  for(let n=0;n<N;n++){
    const d=Array.from(String(n).padStart(5,'0'),Number);
    const a=medianCost(d),b=cutCost(d);
    if(a!==b)throw Error("independent cut mismatch "+n);
    if(a!==medianCost(d.slice(1).concat(d[0])))throw Error("rotation "+n);
    if(a!==medianCost(d.slice().reverse()))throw Error("reversal "+n);
    if(a!==medianCost(d.map(x=>9-x)))throw Error("complement "+n);
    if(a!==medianCost(d.map(x=>x+1)))throw Error("translation "+n);
    min=Math.min(min,a);max=Math.max(max,a);hist.set(a,(hist.get(a)||0)+1);
    if(prime(a)){selected[n]=1;K++;}
  }
  if(medianCost([0,0,0,0,0])!==0||medianCost([1,0,0,0,0])!==6)throw Error("boundary");
  if(sum([...hist.values()])!==N)throw Error("census");
  return {classification:"INTERNAL/AI_AUTHORED",domain:N,memberCostChecks:N,rotationChecks:N,reversalChecks:N,complementChecks:N,translationChecks:N,K,min,max,histogram:[...hist].sort((a,b)=>a[0]-b[0])};
}
const expected={"classification":"INTERNAL/AI_AUTHORED","domain":100000,"memberCostChecks":100000,"rotationChecks":100000,"reversalChecks":100000,"complementChecks":100000,"translationChecks":100000,"K":18160,"min":0,"max":72,"histogram":[[0,10],[5,80],[6,180],[8,170],[10,690],[11,580],[12,160],[13,560],[14,150],[15,2000],[16,1230],[17,500],[18,1160],[19,500],[20,3910],[21,1940],[22,1050],[23,1820],[24,990],[25,5920],[26,2600],[27,1580],[28,2380],[29,1480],[30,7360],[31,2820],[32,1970],[33,2560],[34,1810],[35,7500],[36,2780],[37,1960],[38,2500],[39,1820],[40,6460],[41,2360],[42,1810],[43,2160],[44,1660],[45,4240],[46,1900],[47,1380],[48,1730],[49,1300],[50,1260],[51,1180],[52,920],[53,1060],[54,840],[55,760],[56,720],[57,520],[58,610],[59,460],[60,400],[61,340],[62,250],[63,260],[64,190],[65,140],[66,120],[67,80],[68,70],[69,40],[70,30],[71,20],[72,10]]};
const actual=runCircularBalanceAudit();
if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("frozen census drift");
console.log(JSON.stringify(actual));
