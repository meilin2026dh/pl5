// V3.8.49: static symbolic Boolean filtering order information boundary.
// INTERNAL/AI_AUTHORED; no historical inputs or production rules.
function audit(){
  const check=(x,msg)=>{if(!x)throw Error(msg)};
  const pop=x=>{let n=0;while(x){n+=x&1;x>>>=1}return n};
  const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
  const rowsOf=(m,omitted)=>{
    const full=(1<<m)-1, p=full^(1<<omitted);
    return [...Array(1<<m).keys()].filter(x=>pop(x&p)%2!==((m-1)%2)).concat(full)
  };
  const count=(rows,mask)=>rows.filter(x=>(x&mask)===mask).length;
  const direct=(rows,order)=>rows.reduce((total,x)=>{
    let cost=0;for(const i of order){cost++;if(!(x&(1<<i)))break}return total+cost;
  },0);
  const prefix=(rows,order)=>{let mask=0,cost=0;for(const i of order){cost+=count(rows,mask);mask|=1<<i}return cost};
  const results=[];
  for(const m of [3,4,5]){
    const full=(1<<m)-1, orders=perms([...Array(m).keys()]);
    const worlds=Array.from({length:m},(_,j)=>rowsOf(m,j));
    const low=Array.from({length:1<<m},(_,s)=>s).filter(s=>pop(s)<=m-2);
    const observed=low.map(s=>count(worlds[0],s));
    for(const rows of worlds){
      check(rows.length===(1<<(m-1))+1,"universe");
      check(count(rows,full)===1,"nonempty common final intersection");
      check(low.every((s,i)=>count(rows,s)===observed[i] && observed[i]===(1<<(m-1-pop(s)))+1),"lower-order equivalence");
    }
    const costs=worlds.map((rows,j)=>orders.map(p=>{
      const a=direct(rows,p),b=prefix(rows,p);
      check(a===b,"independent cost oracles");
      check(a===(1<<m)+m-2+Number(p[m-1]!==j),"exact cost and unique optimal last rule");
      return a;
    }));
    const opt=(1<<m)+m-2;
    for(let i=0;i<orders.length;i++){
      const regrets=costs.map(c=>c[i]-opt);
      check(regrets.filter(x=>x===0).length===1 && regrets.reduce((a,b)=>a+b,0)===m-1,"regret");
    }
    const optCounts=costs.map(c=>c.filter(v=>v===opt).length);
    check(optCounts.every(x=>x===orders.length/m),"balanced optimum");
    const uniform=Array.from({length:1<<m},(_,i)=>i);
    const control=orders.map(p=>direct(uniform,p));
    check(control.every(x=>x===control[0]),"uniform control");
    results.push({m,worlds:m,identities:worlds[0].length,lowOrderCounts:observed.length,finalCount:1,ordersPerWorld:orders.length,orderChecks:m*orders.length,optimalCost:opt,otherCost:opt+1,optimalOrdersPerWorld:optCounts[0],deterministicWorstRegret:1,randomizedMinimaxRegretNumerator:m-1,randomizedMinimaxRegretDenominator:m,uniformControlCost:control[0]});
  }
  return {classification:"INTERNAL/AI_AUTHORED",results,totalOrderChecks:results.reduce((s,x)=>s+x.orderChecks,0)};
}
console.log(JSON.stringify(audit()));
