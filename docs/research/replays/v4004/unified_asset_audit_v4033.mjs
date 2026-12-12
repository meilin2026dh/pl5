/** Unified static inventory and role accounting. INTERNAL/AI_AUTHORED. Aggregate only. */
export function aggregateLibrary(rules,domain){
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 check(Number.isSafeInteger(domain)&&domain>0&&domain%8===0,"domain");
 check(rules.length>0&&new Set(rules.map(x=>x.id)).size===rules.length&&rules.every(x=>typeof x.id==="string"&&x.id&&typeof x.family==="string"&&x.mask instanceof Uint8Array&&x.mask.length===domain/8),"inventory");
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length);
 const count=m=>m.reduce((s,v)=>s+pop[v],0);
 const counts=rules.map(x=>count(x.mask));
 const rows=rules.map((x,i)=>({id:x.id,family:x.family,K:counts[i]}));
 const intersection=items=>{const active=new Uint8Array(domain/8).fill(255);return items.map(x=>{const before=count(active);for(let k=0;k<active.length;k++)active[k]&=x.mask[k];const K=count(active);return {id:x.id,K,excluded:before-K}})};
 const canonical=[],aliases=[],constants=[];
 for(let i=0;i<rules.length;i++){
  if(counts[i]===0||counts[i]===domain)constants.push(rules[i].id);
  const j=canonical.find(j=>counts[i]===counts[j]&&rules[i].mask.every((x,k)=>x===rules[j].mask[k]));
  if(j===undefined)canonical.push(i);else aliases.push({id:rules[i].id,canonical:rules[j].id});
 }
 let pairs=0,disjoint=0,complement=0,strict=0,emptyOrFullOperand=0;
 for(let i=0;i<rules.length;i++)for(let j=i+1;j<rules.length;j++){
  let K=0;for(let k=0;k<domain/8;k++)K+=pop[rules[i].mask[k]&rules[j].mask[k]];
  check(K<=Math.min(counts[i],counts[j])&&K>=Math.max(0,counts[i]+counts[j]-domain),"pair bounds");
  pairs++;disjoint+=Number(K===0);complement+=Number(K===0&&counts[i]+counts[j]===domain);
  strict+=Number(K>0&&K<counts[i]&&K<counts[j]);
  emptyOrFullOperand+=Number(counts[i]===0||counts[i]===domain||counts[j]===0||counts[j]===domain);
 }
 const cumulative=intersection(rules),reversed=intersection([...rules].reverse());
 check(cumulative.at(-1).K===reversed.at(-1).K,"intersection order");
 const families=[...new Set(rules.map(x=>x.family))].map(family=>{const subset=rules.filter(x=>x.family===family);return {family,configurations:subset.length,intersectionK:intersection(subset).at(-1).K}});
 return {domain,namedConfigurations:rules.length,uniqueExactMasks:canonical.length,nonconstantUniqueMasks:canonical.filter(i=>counts[i]>0&&counts[i]<domain).length,aliases,constants,pairCounts:{pairs,disjoint,complement,strictBothMarginal:strict,emptyOrFullOperand},families,singleRules:rows,cumulative,finalK:cumulative.at(-1).K};
}
export function testAggregate(){
 const mk=(id,n)=>({id,family:"toy",mask:Uint8Array.of(n)});
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const x=aggregateLibrary([mk("a",a|240),mk("b",b|240),mk("c",c|240)],8);
  const n=[a|240,b|240,c|240],p=v=>v.toString(2).replace(/0/g,"").length;
  if(x.finalK!==p(n[0]&n[1]&n[2])||x.uniqueExactMasks!==new Set(n).size||x.pairCounts.pairs!==3||x.singleRules.some((q,i)=>q.K!==p(n[i])))throw Error("toy enumeration");checks++;
 }
 const z=aggregateLibrary([mk("zero",0),mk("full",255),mk("a",15),mk("b",240),mk("alias",15)],8);
 if(z.finalK!==0||z.aliases.length!==1||z.uniqueExactMasks!==4||z.constants.length!==2||z.pairCounts.complement!==3||z.pairCounts.disjoint!==6)throw Error("degenerate toy");
 return checks+1;
}
