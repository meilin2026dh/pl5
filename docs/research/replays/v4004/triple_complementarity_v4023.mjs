/** Fixed three-rule static complementarity census; INTERNAL/AI_AUTHORED. No candidate identities exported. */
export function auditTripleComplementarity(rules,domain){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const m=rules.length,L=Math.ceil(domain/8);
 check(Number.isInteger(domain)&&domain>=1&&domain<=100000&&m>=3&&m<=20,"budget");
 check(new Set(rules.map(x=>x.id)).size===m&&rules.every(x=>typeof x.id==="string"&&x.id&&typeof x.discovery==="boolean"&&x.mask instanceof Uint8Array&&x.mask.length===L),"invalid rules");
 if(domain%8)check(rules.every(x=>(x.mask[L-1]>>(domain%8))===0),"padding");
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length),S=new Uint32Array(1<<m);
 // Independent count path 1: partition into signatures, then superset zeta transform.
 for(let n=0;n<domain;n++){let s=0;for(let i=0;i<m;i++)if(rules[i].mask[n>>3]&(1<<(n&7)))s|=1<<i;S[s]++}
 for(let i=0;i<m;i++){const b=1<<i;for(let j=0;j<S.length;j+=2*b)for(let k=0;k<b;k++)S[j+k]+=S[j+k+b]}
 check(S[0]===domain,"domain conservation");
 // Independent count path 2: direct intersection of packed masks.
 function count(indices){let c=0;for(let b=0;b<L;b++){let v=255;for(const i of indices)v&=rules[i].mask[b];c+=pop[v]}return c}
 const C=indices=>S[indices.reduce((s,i)=>s|(1<<i),0)];
 for(let i=0;i<m;i++){check(C([i])===count([i]),"single oracle");for(let j=i+1;j<m;j++)check(C([i,j])===count([i,j]),"pair oracle")}
 const groups=Array.from({length:4},(_,discoveryRules)=>({discoveryRules,triples:0,zero:0,pairConflict:0,genuineTripleConflict:0,nonemptyAtMost100:0,nonemptyAllRulesStrictlyContribute:0,nonemptyAtMost100AllRulesStrictlyContribute:0,belowProductReference:0,equalProductReference:0,aboveProductReference:0,totalRetained:0,totalMarginalExclusion:0,discoveryShapleySixths:0,referenceShapleySixths:0}));
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let k=j+1;k<m;k++){
  const ids=[i,j,k],g=groups[ids.filter(t=>rules[t].discovery).length],v=C(ids),one=ids.map(t=>C([t])),pair=ids.map(t=>C(ids.filter(u=>u!==t)));
  check(v===count(ids),"triple oracle");g.triples++;g.totalRetained+=v;
  const margin=pair.map(x=>x-v);check(margin.every(x=>x>=0),"monotonicity");g.totalMarginalExclusion+=margin.reduce((s,x)=>s+x,0);
  if(v===0){g.zero++;if(pair.some(x=>x===0))g.pairConflict++;else g.genuineTripleConflict++}
  else{if(v<=100)g.nonemptyAtMost100++;if(margin.every(x=>x>0)){g.nonemptyAllRulesStrictlyContribute++;if(v<=100)g.nonemptyAtMost100AllRulesStrictlyContribute++}}
  const delta=v*domain*domain-one[0]*one[1]*one[2];g[delta<0?"belowProductReference":delta>0?"aboveProductReference":"equalProductReference"]++;
  const shap=ids.map((t,p)=>2*(domain-one[p])+ids.filter(u=>u!==t).reduce((s,u)=>s+C([u])-C([t,u]),0)+2*margin[p]);
  check(shap.every(x=>x>=0)&&shap.reduce((s,x)=>s+x,0)===6*(domain-v),"Shapley efficiency");
  for(let p=0;p<3;p++)g[rules[ids[p]].discovery?"discoveryShapleySixths":"referenceShapleySixths"]+=shap[p];
 }
 check(groups.reduce((s,g)=>s+g.triples,0)===m*(m-1)*(m-2)/6,"triple census");
 return {classification:"INTERNAL/AI_AUTHORED",domain,ruleCount:m,discoveryCount:rules.filter(x=>x.discovery).length,singleChecks:m,pairChecks:m*(m-1)/2,tripleChecks:m*(m-1)*(m-2)/6,groups};
}
export function testTripleComplementarity(audit){
 let cases=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const raw=[a,b,c],rules=raw.map((v,i)=>({id:String(i),discovery:i!==0,mask:Uint8Array.of(v)})),g=audit(rules,4).groups[2];
  // Direct elementwise oracle for triple conflict, margins and six order permutations.
  const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],cnt=x=>Array.from({length:4},(_,n)=>n).filter(n=>x.every(i=>raw[i]&(1<<n))).length;
  const K=cnt([0,1,2]),p=[[0,1],[0,2],[1,2]].map(cnt),contrib=[0,0,0];
  for(const o of orders){let s=[],before=4;for(const i of o){s.push(i);const after=cnt(s);contrib[i]+=before-after;before=after}}
  if(g.triples!==1||g.totalRetained!==K||g.zero!==Number(K===0)||g.pairConflict!==Number(K===0&&p.includes(0))||g.genuineTripleConflict!==Number(K===0&&!p.includes(0))||g.totalMarginalExclusion!==p.reduce((s,x)=>s+x-K,0)||g.referenceShapleySixths!==contrib[0]||g.discoveryShapleySixths!==contrib[1]+contrib[2]||g.nonemptyAllRulesStrictlyContribute!==Number(K>0&&p.every(x=>x>K)))throw Error("toy direct oracle");
  cases++;
 }
 return cases;
}
export const frozenTripleComplementarity={"classification":"INTERNAL/AI_AUTHORED","domain":100000,"ruleCount":20,"discoveryCount":8,"singleChecks":20,"pairChecks":190,"tripleChecks":1140,"groups":[{"discoveryRules":0,"triples":220,"zero":0,"pairConflict":0,"genuineTripleConflict":0,"nonemptyAtMost100":1,"nonemptyAllRulesStrictlyContribute":210,"nonemptyAtMost100AllRulesStrictlyContribute":1,"belowProductReference":61,"equalProductReference":0,"aboveProductReference":159,"totalRetained":1012930,"totalMarginalExclusion":5234380,"discoveryShapleySixths":0,"referenceShapleySixths":125922420},{"discoveryRules":1,"triples":528,"zero":12,"pairConflict":11,"genuineTripleConflict":1,"nonemptyAtMost100":18,"nonemptyAllRulesStrictlyContribute":508,"nonemptyAtMost100AllRulesStrictlyContribute":18,"belowProductReference":223,"equalProductReference":3,"aboveProductReference":302,"totalRetained":1448561,"totalMarginalExclusion":10292282,"discoveryShapleySixths":121672765,"referenceShapleySixths":186435869},{"discoveryRules":2,"triples":336,"zero":40,"pairConflict":40,"genuineTripleConflict":0,"nonemptyAtMost100":18,"nonemptyAllRulesStrictlyContribute":295,"nonemptyAtMost100AllRulesStrictlyContribute":18,"belowProductReference":165,"equalProductReference":0,"aboveProductReference":171,"totalRetained":612564,"totalMarginalExclusion":5035869,"discoveryShapleySixths":142263869,"referenceShapleySixths":55660747},{"discoveryRules":3,"triples":56,"zero":16,"pairConflict":15,"genuineTripleConflict":1,"nonemptyAtMost100":1,"nonemptyAllRulesStrictlyContribute":40,"nonemptyAtMost100AllRulesStrictlyContribute":1,"belowProductReference":26,"equalProductReference":0,"aboveProductReference":30,"totalRetained":74640,"totalMarginalExclusion":661224,"discoveryShapleySixths":33152160,"referenceShapleySixths":0}]};
