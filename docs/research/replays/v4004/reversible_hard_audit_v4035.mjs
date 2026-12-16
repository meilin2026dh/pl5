/** Independent hard-filter execution audit; INTERNAL/AI_AUTHORED. */
export function hardAudit(rules,domain){
 if(!Number.isSafeInteger(domain)||domain<8||domain%8||new Set(rules.map(r=>r.id)).size!==rules.length||rules.some(r=>!(r.mask instanceof Uint8Array)||r.mask.length!==domain/8))throw Error("invalid hard-filter input");
 const cuts=new Uint16Array(domain);
 const kept=new Uint8Array(domain/8).fill(255),stages=rules.map(r=>({id:r.id,before:0,after:0,newly_removed:0,already_removed:0,raw_removed:0,unique_recoverable:0}));
 let K=0;
 for(let n=0;n<domain;n++){
  let alive=true,sole=-1;
  const byte=n>>3,bit=1<<(n&7);
  for(let i=0;i<rules.length;i++){
   const row=stages[i],passes=Boolean(rules[i].mask[byte]&bit);
   row.before+=Number(alive);
   if(!passes){cuts[n]++;sole=i;row.raw_removed++;if(alive)row.newly_removed++;else row.already_removed++;alive=false;}
   row.after+=Number(alive);
  }
  if(alive)K++;else kept[byte]&=255^bit;
  if(cuts[n]===1)stages[sole].unique_recoverable++;
 }
 return {K,kept,cuts,stages};
}
export function testHardAudit(){
 let checks=0;
 const pop=x=>x.toString(2).replace(/0/g,"").length;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const masks=[a|240,b|240,c|240],rules=masks.map((m,i)=>({id:String(i),mask:Uint8Array.of(m)})),r=hardAudit(rules,8);
  let active=255;
  for(let i=0;i<3;i++){
   const s=r.stages[i],after=active&masks[i],without=masks.filter((_,j)=>j!==i).reduce((x,y)=>x&y,255);
   if(s.before!==pop(active)||s.after!==pop(after)||s.newly_removed!==pop(active)-pop(after)||s.raw_removed!==8-pop(masks[i])||s.already_removed!==s.raw_removed-s.newly_removed||s.unique_recoverable!==pop(without)-r.K)throw Error("toy stage disagreement");
   active=after;
  }
  if(r.kept[0]!==active||r.K!==pop(active)||hardAudit([...rules].reverse(),8).kept[0]!==active)throw Error("toy conjunction");
  for(let n=0;n<8;n++)if(r.cuts[n]!==masks.filter(m=>!(m&(1<<n))).length)throw Error("toy cut multiplicity");
  checks++;
 }
 return checks;
}
