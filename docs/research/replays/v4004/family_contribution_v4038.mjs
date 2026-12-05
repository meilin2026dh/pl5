/** Exact family-level variance attribution of structural filter counts; INTERNAL/AI_AUTHORED. Aggregate only. */
export function familyContribution(rules,N){
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 check(Number.isInteger(N)&&N>0&&N<=100000&&N%8===0,"domain");
 check(rules.length>0&&rules.length<=100&&new Set(rules.map(r=>r.id)).size===rules.length&&rules.every(r=>typeof r.id==="string"&&r.id&&typeof r.family==="string"&&r.family&&r.mask instanceof Uint8Array&&r.mask.length===N/8),"rules");
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length);
 const canon=[];let constants=0,aliases=0;
 for(const r of rules){
  const K=r.mask.reduce((s,b)=>s+pop[b],0);
  if(K===0||K===N){constants++;continue}
  const q=canon.find(x=>x.K===K&&x.mask.every((b,i)=>b===r.mask[i]));
  if(q){q.families.add(r.family);aliases++}else canon.push({mask:r.mask,K,families:new Set([r.family])});
 }
 // A mask shared by different families belongs to a separate shared group.
 // This makes attribution invariant to registration order.
 const byGroup=new Map();
 for(const r of canon){const key=JSON.stringify([...r.families].sort());if(!byGroup.has(key))byGroup.set(key,[]);byGroup.get(key).push(r)}
 const keys=[...byGroup.keys()].sort(),groups=keys.map(k=>byGroup.get(k)),g=keys.length;
 const sums=Array(g).fill(0),products=Array.from({length:g},()=>Array(g).fill(0)),counts=new Uint16Array(g);
 for(let n=0;n<N;n++){
  for(let i=0;i<g;i++){let s=0;for(const r of groups[i])s+=(r.mask[n>>3]>>(n&7))&1;counts[i]=s;sums[i]+=s}
  for(let i=0;i<g;i++)for(let j=i;j<g;j++)products[i][j]+=counts[i]*counts[j];
 }
 const C=Array.from({length:g},()=>Array(g).fill(0));
 // Independent rule-pair bitmap oracle, preserving ordered pairs in a diagonal block.
 for(let i=0;i<g;i++)for(let j=i;j<g;j++){
  let both=0;
  for(const a of groups[i])for(const b of groups[j]){
   for(let k=0;k<N/8;k++)both+=pop[a.mask[k]&b.mask[k]];
  }
  check(products[i][j]===both,"block oracle");
  check(sums[i]===groups[i].reduce((s,r)=>s+r.K,0),"sum oracle");
  C[i][j]=C[j][i]=N*both-sums[i]*sums[j];
 }
 const total=C.flat().reduce((s,v)=>s+v,0);
 const rows=keys.map((key,i)=>{
  const within=C[i][i],phi=C[i].reduce((s,v)=>s+v,0),between=phi-within,leaveOut=2*phi-within;
  check(within>=0&&total>=0&&total-leaveOut>=0,"variance boundary");
  return {families:JSON.parse(key),uniqueMasks:groups[i].length,withinNumerator:within,crossNumerator:between,shapleyNumerator:phi,leaveOutChangeNumerator:leaveOut};
 });
 check(rows.reduce((s,r)=>s+r.shapleyNumerator,0)===total,"Shapley conservation");
 return {domain:N,namedRules:rules.length,distinctNonconstant:canon.length,aliases,constants,varianceDenominator:N*N,varianceNumerator:total,rows,covarianceNumerators:C};
}
export function testFamilyContribution(familyContribution){
 const mk=(id,mask,family)=>({id,mask:Uint8Array.of(mask),family});
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const input=[mk("a",a|240,"A"),mk("b",b|240,"B"),mk("c",c|240,"C")],out=familyContribution(input,8);
  const oracle=new Map();
  for(const r of input){const mask=r.mask[0];if(mask===255||mask===0)continue;if(!oracle.has(mask))oracle.set(mask,[]);oracle.get(mask).push(r.family)}
  const groupKeys=[...new Set([...oracle.values()].map(v=>JSON.stringify([...new Set(v)].sort())))].sort();
  const columns=groupKeys.map(k=>Array.from({length:8},(_,n)=>[...oracle].filter(([m,f])=>JSON.stringify([...new Set(f)].sort())===k&&(m&(1<<n))).length));
  const g=columns.length,perm=[];
  function visit(p){if(p.length===g){perm.push(p);return}for(let i=0;i<g;i++)if(!p.includes(i))visit([...p,i])}
  visit([]);
  function value(indices){const v=Array.from({length:8},(_,n)=>indices.reduce((s,i)=>s+columns[i][n],0));return 8*v.reduce((s,x)=>s+x*x,0)-v.reduce((s,x)=>s+x,0)**2}
  const phi=Array(g).fill(0);
  for(const p of perm){const prefix=[];for(const i of p){const before=value(prefix);prefix.push(i);phi[i]+=value(prefix)-before}}
  if(out.rows.length!==g||out.varianceNumerator!==value(Array.from({length:g},(_,i)=>i))||out.rows.some((r,i)=>r.shapleyNumerator*perm.length!==phi[i]||r.leaveOutChangeNumerator!==out.varianceNumerator-value(Array.from({length:g},(_,j)=>j).filter(j=>j!==i))))throw Error("permutation oracle");
  const rev=familyContribution([...input].reverse(),8);
  if(JSON.stringify(rev)!==JSON.stringify(out))throw Error("registration order");
  checks++;
 }
 const z=familyContribution([mk("x",15,"A"),mk("y",15,"B"),mk("z",240,"C")],8);
 if(z.rows.length!==2||z.rows[0].families.join()!=="A,B"||z.varianceNumerator!==0||z.rows.some(r=>r.shapleyNumerator!==0||r.leaveOutChangeNumerator!==-16))throw Error("shared complement");
 return checks+1;
}
