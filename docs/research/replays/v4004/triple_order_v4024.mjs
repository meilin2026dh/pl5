/** Fixed triple order cost census; INTERNAL/AI_AUTHORED. Abstract per-item costs only. */
export function auditOrder(rules,domain){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const m=rules.length,L=Math.ceil(domain/8);
 check(Number.isInteger(domain)&&domain>=1&&domain<=100000&&m>=3&&m<=20,"budget");
 check(new Set(rules.map(x=>x.id)).size===m&&rules.every(x=>typeof x.id==="string"&&x.id&&typeof x.discovery==="boolean"&&x.mask instanceof Uint8Array&&x.mask.length===L),"rules");
 if(domain%8)check(rules.every(x=>(x.mask[L-1]>>(domain%8))===0),"padding");
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length),one=rules.map(x=>x.mask.reduce((s,b)=>s+pop[b],0)),pair=Array.from({length:m},()=>Array(m).fill(0));
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){let s=0;for(let b=0;b<L;b++)s+=pop[rules[i].mask[b]&rules[j].mask[b]];pair[i][j]=pair[j][i]=s}
 const scenarios=[[1,1],[1,4],[4,1]].map(([referenceCost,discoveryCost])=>({referenceCost,discoveryCost,groups:Array.from({length:4},(_,discoveryRules)=>({discoveryRules,triples:0,inputWork:0,staticWork:0,conditionalWork:0,optimalWork:0,staticOptimal:0,conditionalOptimal:0,conditionalWorseThanStatic:0,conditionalBetterThanStatic:0}))}));
 const orders=(i,j,k)=>[[i,j,k],[i,k,j],[j,i,k],[j,k,i],[k,i,j],[k,j,i]];
 for(const scenario of scenarios){
  const c=rules.map(x=>x.discovery?scenario.discoveryCost:scenario.referenceCost);
  const work=([i,j,k])=>domain*c[i]+one[i]*c[j]+pair[i][j]*c[k];
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){
   const ids=[i,j,k],g=scenario.groups[ids.filter(t=>rules[t].discovery).length],all=orders(i,j,k);
   const score=(a,b)=>(domain-one[b])*c[a]-(domain-one[a])*c[b]||a-b;
   const fixed=[...ids].sort(score),a=fixed[0],rest=fixed.slice(1).sort((b,d)=>(one[a]-pair[a][d])*c[b]-(one[a]-pair[a][b])*c[d]||b-d);
   const baseline=work(ids),st=work(fixed),cond=work([a,...rest]),opt=Math.min(...all.map(work));
   check(cond<=st&&opt<=cond&&opt<=baseline,"cost bound");
   g.triples++;g.inputWork+=baseline;g.staticWork+=st;g.conditionalWork+=cond;g.optimalWork+=opt;
   g.staticOptimal+=Number(st===opt);g.conditionalOptimal+=Number(cond===opt);g.conditionalWorseThanStatic+=Number(cond>st);g.conditionalBetterThanStatic+=Number(cond<st);
  }
 }
 return {classification:"INTERNAL/AI_AUTHORED",domain,ruleCount:m,singleCounts:m,pairCounts:m*(m-1)/2,triples:m*(m-1)*(m-2)/6,scenarios};
}
export function testOrder(audit){
 let cases=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const masks=[a,b,c],r=masks.map((v,i)=>({id:String(i),discovery:i!==0,mask:Uint8Array.of(v)})),got=audit(r,4);
  const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  for(const sc of got.scenarios){
   const costs=[sc.referenceCost,sc.discoveryCost,sc.discoveryCost],g=sc.groups[2];
   const simulate=o=>{let work=0;for(let n=0;n<4;n++)for(const i of o){work+=costs[i];if(!(masks[i]&(1<<n)))break}return work};
   const count=(i,subset)=>subset.filter(n=>masks[i]&(1<<n)).length,full=[0,1,2,3];
   const ranked=[0,1,2].sort((i,j)=>(4-count(j,full))/costs[j]-(4-count(i,full))/costs[i]||i-j),first=ranked[0],remain=full.filter(n=>masks[first]&(1<<n));
   const conditional=[first,...ranked.slice(1).sort((i,j)=>(remain.length-count(j,remain))/costs[j]-(remain.length-count(i,remain))/costs[i]||i-j)];
   if(g.triples!==1||g.inputWork!==simulate(orders[0])||g.staticWork!==simulate(ranked)||g.conditionalWork!==simulate(conditional)||g.optimalWork!==Math.min(...orders.map(simulate))||g.staticOptimal!==Number(g.staticWork===g.optimalWork)||g.conditionalOptimal!==Number(g.conditionalWork===g.optimalWork))throw Error("elementwise short circuit oracle");
  }
  cases++;
 }
 return cases;
}
export const frozenOrder={"classification":"INTERNAL/AI_AUTHORED","domain":100000,"ruleCount":20,"singleCounts":20,"pairCounts":190,"triples":1140,"scenarios":[{"referenceCost":1,"discoveryCost":1,"groups":[{"discoveryRules":0,"triples":220,"inputWork":31422396,"staticWork":27031100,"conditionalWork":26976120,"optimalWork":26972392,"staticOptimal":206,"conditionalOptimal":219,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13},{"discoveryRules":1,"triples":528,"inputWork":76493176,"staticWork":62603867,"conditionalWork":62582679,"optimalWork":62582593,"staticOptimal":498,"conditionalOptimal":527,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":29},{"discoveryRules":2,"triples":336,"inputWork":47589678,"staticWork":38682794,"conditionalWork":38609169,"optimalWork":38609169,"staticOptimal":289,"conditionalOptimal":336,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":47},{"discoveryRules":3,"triples":56,"inputWork":6854666,"staticWork":6282032,"conditionalWork":6262898,"optimalWork":6262898,"staticOptimal":43,"conditionalOptimal":56,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13}]},{"referenceCost":1,"discoveryCost":4,"groups":[{"discoveryRules":0,"triples":220,"inputWork":31422396,"staticWork":27031100,"conditionalWork":26976120,"optimalWork":26972392,"staticOptimal":206,"conditionalOptimal":219,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13},{"discoveryRules":1,"triples":528,"inputWork":96348784,"staticWork":90939496,"conditionalWork":90116466,"optimalWork":90116466,"staticOptimal":437,"conditionalOptimal":528,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":91},{"discoveryRules":2,"triples":336,"inputWork":89558712,"staticWork":86407636,"conditionalWork":86407572,"optimalWork":86407572,"staticOptimal":335,"conditionalOptimal":336,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":1},{"discoveryRules":3,"triples":56,"inputWork":27418664,"staticWork":25128128,"conditionalWork":25051592,"optimalWork":25051592,"staticOptimal":43,"conditionalOptimal":56,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13}]},{"referenceCost":4,"discoveryCost":1,"groups":[{"discoveryRules":0,"triples":220,"inputWork":125689584,"staticWork":108124400,"conditionalWork":107904480,"optimalWork":107889568,"staticOptimal":206,"conditionalOptimal":219,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13},{"discoveryRules":1,"triples":528,"inputWork":286117096,"staticWork":109037892,"conditionalWork":108980096,"optimalWork":108980096,"staticOptimal":506,"conditionalOptimal":528,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":22},{"discoveryRules":2,"triples":336,"inputWork":148389678,"staticWork":45096972,"conditionalWork":44984096,"optimalWork":44984096,"staticOptimal":316,"conditionalOptimal":336,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":20},{"discoveryRules":3,"triples":56,"inputWork":6854666,"staticWork":6282032,"conditionalWork":6262898,"optimalWork":6262898,"staticOptimal":43,"conditionalOptimal":56,"conditionalWorseThanStatic":0,"conditionalBetterThanStatic":13}]}]};
