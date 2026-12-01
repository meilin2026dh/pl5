/** Fixed three-rule query budget comparison; INTERNAL/AI_AUTHORED. */
function runSearch(triples,query,budget,seed,method,target){
 let state=seed>>>0;
 const next=n=>{state^=state<<13;state^=state>>>17;state^=state<<5;return (state>>>0)%n};
 const remaining=triples.map((_,i)=>i),pos=Int32Array.from(remaining),seen=new Set();
 const score=k=>k===0?Number.MAX_SAFE_INTEGER:k<=target?k:target+k;
 let best=Infinity,first=null,feasible=0,zero=0,bestK=null,anchor=-1,anchorScore=Infinity;
 const shared=(a,b)=>a.filter(x=>b.includes(x)).length;
 for(let t=0;t<budget;t++){
  let idx;
  if(method==="local"&&anchor>=0&&t%5!==0){
   const near=remaining.filter(i=>shared(triples[i],triples[anchor])===2);
   idx=near.length?near[next(near.length)]:remaining[next(remaining.length)];
  }else idx=remaining[next(remaining.length)];
  if(seen.has(idx))throw Error("repeated query");
  seen.add(idx);
  const p=pos[idx],last=remaining.pop();if(p<remaining.length){remaining[p]=last;pos[last]=p}
  const k=query(idx);if(!Number.isInteger(k)||k<0)throw Error("invalid count");
  if(k===0)zero++;
  if(k>0&&k<=target){feasible++;if(first===null)first=t+1;if(bestK===null||k<bestK)bestK=k}
  const s=score(k);
  if(t%5===0||s<anchorScore){anchor=idx;anchorScore=s}
  best=Math.min(best,s);
 }
 return {queries:seen.size,first,feasible,zero,bestK};
}
export function auditSearch(rules,domain){
 const m=rules.length,L=Math.ceil(domain/8),check=(x,msg)=>{if(!x)throw Error(msg)};
 check(m===20&&domain===100000&&rules.every(x=>x.mask.length===L),"fixed inventory");
 const triples=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++)triples.push([i,j,k]);
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length);
 const count=([i,j,k])=>{let n=0;for(let b=0;b<L;b++)n+=pop[rules[i].mask[b]&rules[j].mask[b]&rules[k].mask[b]];return n};
 const oracle=triples.map(count);
 check(oracle.filter(k=>k===0).length===68&&oracle.filter(k=>k>0&&k<=100).length===38,"prior census");
 const seeds=Array.from({length:16},(_,i)=>i+1),budget=120,target=100;
 const rows=seeds.map(seed=>({seed,...Object.fromEntries(["random","local"].map(method=>[method,runSearch(triples,i=>oracle[i],budget,seed,method,target)]))}));
 const summary=Object.fromEntries(["random","local"].map(method=>{const v=rows.map(r=>r[method]);return [method,{runs:v.length,queries:v.reduce((s,x)=>s+x.queries,0),successes:v.filter(x=>x.first!==null).length,feasible:v.reduce((s,x)=>s+x.feasible,0),zero:v.reduce((s,x)=>s+x.zero,0),firstOrBudgetPlusOne:v.reduce((s,x)=>s+(x.first??budget+1),0),bestExact:v.filter(x=>x.bestK===Math.min(...oracle.filter(k=>k>0))).length}]}));
 const pair={moreFeasible:rows.filter(r=>r.local.feasible>r.random.feasible).length,equalFeasible:rows.filter(r=>r.local.feasible===r.random.feasible).length,lessFeasible:rows.filter(r=>r.local.feasible<r.random.feasible).length};
 // Replay query bookkeeping on small synthetic objective tables, checking all queried indices and exhaustive-budget results.
 let toyChecks=0;const toy=[[0,1,2],[0,1,3],[0,2,3],[1,2,3]];
 for(let code=0;code<256;code++){const v=toy.map((_,i)=>(code>>(2*i))&3);
  for(const method of ["random","local"]){const visited=[];const s=runSearch(toy,i=>{visited.push(i);return v[i]},4,code+1,method,2);
   check(new Set(visited).size===4&&s.queries===4&&s.zero===v.filter(x=>x===0).length&&s.feasible===v.filter(x=>x>0&&x<=2).length,"toy counts");
   const hits=visited.map(i=>v[i]);const f=hits.findIndex(x=>x>0&&x<=2);check(s.first===(f<0?null:f+1)&&s.bestK===(v.includes(1)?1:v.includes(2)?2:null),"toy outcomes");toyChecks++;
  }
 }
 return {classification:"INTERNAL/AI_AUTHORED",domain,ruleCount:m,triples:triples.length,budget,target,oracleFeasible:38,oracleZero:68,toyChecks,summary,pair,rows};
}
export const frozenSearch={"classification":"INTERNAL/AI_AUTHORED","domain":100000,"ruleCount":20,"triples":1140,"budget":120,"target":100,"oracleFeasible":38,"oracleZero":68,"toyChecks":512,"summary":{"random":{"runs":16,"queries":1920,"successes":16,"feasible":49,"zero":114,"firstOrBudgetPlusOne":608,"bestExact":3},"local":{"runs":16,"queries":1920,"successes":16,"feasible":94,"zero":101,"firstOrBudgetPlusOne":436,"bestExact":3}},"pair":{"moreFeasible":14,"equalFeasible":2,"lessFeasible":0},"rows":[{"seed":1,"random":{"queries":120,"first":21,"feasible":3,"zero":7,"bestK":6},"local":{"queries":120,"first":21,"feasible":5,"zero":3,"bestK":6}},{"seed":2,"random":{"queries":120,"first":79,"feasible":3,"zero":6,"bestK":6},"local":{"queries":120,"first":23,"feasible":9,"zero":0,"bestK":6}},{"seed":3,"random":{"queries":120,"first":24,"feasible":2,"zero":7,"bestK":6},"local":{"queries":120,"first":15,"feasible":3,"zero":4,"bestK":29}},{"seed":4,"random":{"queries":120,"first":17,"feasible":5,"zero":6,"bestK":54},"local":{"queries":120,"first":51,"feasible":5,"zero":9,"bestK":54}},{"seed":5,"random":{"queries":120,"first":83,"feasible":3,"zero":6,"bestK":29},"local":{"queries":120,"first":45,"feasible":9,"zero":8,"bestK":20}},{"seed":6,"random":{"queries":120,"first":8,"feasible":1,"zero":4,"bestK":36},"local":{"queries":120,"first":52,"feasible":4,"zero":4,"bestK":66}},{"seed":7,"random":{"queries":120,"first":18,"feasible":3,"zero":11,"bestK":22},"local":{"queries":120,"first":2,"feasible":6,"zero":13,"bestK":20}},{"seed":8,"random":{"queries":120,"first":75,"feasible":2,"zero":11,"bestK":29},"local":{"queries":120,"first":4,"feasible":6,"zero":8,"bestK":20}},{"seed":9,"random":{"queries":120,"first":11,"feasible":5,"zero":11,"bestK":52},"local":{"queries":120,"first":4,"feasible":8,"zero":8,"bestK":36}},{"seed":10,"random":{"queries":120,"first":48,"feasible":1,"zero":6,"bestK":34},"local":{"queries":120,"first":33,"feasible":5,"zero":5,"bestK":22}},{"seed":11,"random":{"queries":120,"first":16,"feasible":3,"zero":7,"bestK":22},"local":{"queries":120,"first":4,"feasible":5,"zero":5,"bestK":43}},{"seed":12,"random":{"queries":120,"first":81,"feasible":4,"zero":7,"bestK":22},"local":{"queries":120,"first":33,"feasible":4,"zero":8,"bestK":22}},{"seed":13,"random":{"queries":120,"first":54,"feasible":3,"zero":4,"bestK":36},"local":{"queries":120,"first":15,"feasible":9,"zero":12,"bestK":52}},{"seed":14,"random":{"queries":120,"first":35,"feasible":5,"zero":6,"bestK":43},"local":{"queries":120,"first":19,"feasible":6,"zero":1,"bestK":34}},{"seed":15,"random":{"queries":120,"first":15,"feasible":2,"zero":9,"bestK":54},"local":{"queries":120,"first":89,"feasible":4,"zero":10,"bestK":54}},{"seed":16,"random":{"queries":120,"first":23,"feasible":4,"zero":6,"bestK":52},"local":{"queries":120,"first":26,"feasible":6,"zero":3,"bestK":6}}]};
