/** Static research registry; INTERNAL/AI_AUTHORED. No portfolio selection. */
export function createRegistry(domain){
 if(!Number.isSafeInteger(domain)||domain<=0||domain%8!==0)throw Error("domain must be positive and byte-aligned");
 const entries=new Map(),pop=Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,"").length);
 function validate(mask){if(!(mask instanceof Uint8Array)||mask.length!==domain/8)throw Error("invalid mask")}
 function count(mask){return mask.reduce((s,x)=>s+pop[x],0)}
 function compare(a,b){
  validate(a);validate(b);
  let both=0,onlyA=0,onlyB=0;
  for(let i=0;i<a.length;i++){both+=pop[a[i]&b[i]];onlyA+=pop[a[i]&~b[i]];onlyB+=pop[b[i]&~a[i]]}
  const neither=domain-both-onlyA-onlyB;
  return {both,onlyA,onlyB,neither,equal:onlyA+onlyB===0,complement:both+neither===0,disjoint:both===0};
 }
 function register(id,mask){
  if(typeof id!=="string"||!id||entries.has(id))throw Error("invalid or duplicate ID");
  validate(mask);const copy=Uint8Array.from(mask),K=count(copy),matches=[];
  for(const [other,b] of entries){const c=compare(copy,b);if(c.equal||c.complement)matches.push({id:other,relation:c.equal?"equal":"complement"})}
  entries.set(id,copy);
  return {id,K,degenerate:K===0||K===domain,matches};
 }
 function get(id){if(!entries.has(id))throw Error("unknown rule");return Uint8Array.from(entries.get(id))}
 function pair(id,other){return compare(get(id),get(other))}
 return {register,get,pair,compare};
}

export function crossingPartition(d){
 const groups=new Map();
 d.forEach((x,i)=>{if(!groups.has(x))groups.set(x,[]);groups.get(x).push(i)});
 const blocks=[...groups.values()];
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){
  const a=blocks[i],b=blocks[j];
  for(let l=0;l<a.length;l++)for(let r=l+1;r<a.length;r++){
   const inside=b.filter(p=>a[l]<p&&p<a[r]).length;
   if(inside&&inside<b.length)return true;
  }
 }
 return false;
}

export function additiveCollision(d){
 const v=[...new Set(d)].sort((a,b)=>a-b);
 for(let a=0;a<v.length;a++)for(let b=a+1;b<v.length;b++)for(let c=b+1;c<v.length;c++)for(let e=c+1;e<v.length;e++)if(v[a]+v[e]===v[b]+v[c])return true;
 return false;
}

export function compilePredicate(predicate){
 if(typeof predicate!=="function")throw Error("invalid predicate");
 const mask=new Uint8Array(12500);
 for(let i=0;i<100000;i++){
  const d=String(i).padStart(5,"0").split("").map(Number),keep=predicate(d);
  if(typeof keep!=="boolean")throw Error("predicate must return boolean");
  if(keep)mask[i>>3]|=1<<(i&7);
 }
 return mask;
}
