/** Structural satisfaction scoring; INTERNAL/AI_AUTHORED. Not probability calibration. Aggregate score strata only. */
export function structuralScoreAudit(rules,domain,hardIds=[]){
 const check=(v,m)=>{if(!v)throw Error(m)};
 check(Number.isSafeInteger(domain)&&domain>0&&domain%8===0,"domain");
 check(rules.length>0&&rules.length<=65535&&new Set(rules.map(r=>r.id)).size===rules.length&&rules.every(r=>typeof r.id==="string"&&r.id&&r.mask instanceof Uint8Array&&r.mask.length===domain/8),"rules");
 check(Array.isArray(hardIds)&&new Set(hardIds).size===hardIds.length&&hardIds.every(id=>rules.some(r=>r.id===id)),"hard ids");
 const hard=rules.filter(r=>hardIds.includes(r.id)),unique=[],aliases=[],constants=[];
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length),count=m=>m.reduce((a,b)=>a+pop[b],0);
 for(const r of rules){
  const K=count(r.mask);
  if(K===0||K===domain){constants.push(r.id);continue}
  const q=unique.find(q=>q.K===K&&q.mask.every((v,i)=>v===r.mask[i]));
  if(q)aliases.push({id:r.id,canonical:q.id});else unique.push({...r,K});
 }
 // Hard constraints are explicit and never relaxed by the score.
 const active=new Uint8Array(domain/8).fill(255);
 for(const r of hard)for(let b=0;b<active.length;b++)active[b]&=r.mask[b];
 const soft=unique.filter(r=>!hard.some(h=>h.mask.every((v,i)=>v===r.mask[i])));
 const hist=new Uint32Array(soft.length+1),scores=new Uint16Array(domain);
 // Rule-major bit scan; scores are equal-unit satisfied distinct soft predicates.
 for(const r of soft)for(let b=0;b<r.mask.length;b++){let v=r.mask[b];while(v){const k=31-Math.clz32(v&-v);scores[8*b+k]++;v&=v-1}}
 let eligible=0,sum=0;
 for(let n=0;n<domain;n++)if(active[n>>3]&(1<<(n&7))){hist[scores[n]]++;eligible++;sum+=scores[n]}
 // Independent candidate-major check and accounting.
 const oracle=new Uint32Array(hist.length);let checks=0;
 for(let n=0;n<domain;n++){
  const keep=hard.every(r=>Boolean(r.mask[n>>3]&(1<<(n&7))));
  check(keep===Boolean(active[n>>3]&(1<<(n&7))),"hard oracle");
  if(keep){const score=soft.reduce((a,r)=>a+((r.mask[n>>3]>>(n&7))&1),0);check(score===scores[n],"score oracle");oracle[score]++}checks++;
 }
 check(hist.every((v,i)=>v===oracle[i])&&eligible===count(active),"histogram oracle");
 let rank=1;const strata=[];
 for(let s=hist.length-1;s>=0;s--)if(hist[s]){strata.push({score:s,count:hist[s],rankStart:rank,rankEnd:rank+hist[s]-1});rank+=hist[s]}
 check(rank===eligible+1,"rank conservation");
 return {domain,namedRules:rules.length,distinctNonconstant:unique.length,aliases:aliases.length,constants:constants.length,hardCount:hard.length,softCount:soft.length,eligible,scoreSum:sum,oracleChecks:checks,strata};
}
export function testStructuralScore(structuralScoreAudit){
 let checks=0;
 const mk=(id,x)=>({id,mask:Uint8Array.of(x)});
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const rules=[mk("a",a|240),mk("b",b|240),mk("c",c|240)];
  const got=structuralScoreAudit(rules,8,["a"]);
  const masks=[...new Set([b|240,c|240])].filter(x=>x!==255&&x!==(a|240));
  const hist=new Map();
  for(let i=0;i<8;i++)if((a|240)&(1<<i)){const s=masks.filter(m=>m&(1<<i)).length;hist.set(s,(hist.get(s)||0)+1)}
  const expected=[...hist].sort((x,y)=>y[0]-x[0]);
  if(JSON.stringify(got.strata.map(x=>[x.score,x.count]))!==JSON.stringify(expected))throw Error("toy score");
  checks++;
 }
 const rules=[mk("a",15),mk("duplicate",15),mk("complement",240),mk("constant",255),mk("zero",0)];
 const z=structuralScoreAudit(rules,8),h=structuralScoreAudit(rules,8,["duplicate"]),e=structuralScoreAudit(rules,8,["zero"]);
 if(z.distinctNonconstant!==2||z.aliases!==1||z.constants!==2||z.strata.length!==1||z.strata[0].score!==1||h.eligible!==4||h.softCount!==1||h.strata[0].score!==0||e.eligible!==0||e.strata.length!==0)throw Error("boundary");
 return checks+3;
}
