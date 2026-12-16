/** INTERNAL/AI_AUTHORED. Frozen static filtering evidence family.
 * Reuses V4.0.02 exact inclusive upper-tail counts (source blob
 * 95054eebc3fd3078d443bdf030dd45dd7259dc12).
 * Canonical manifest and complete ledger, exact rational Holm and Bonferroni.
 * Binding digest is an externally provided identifier, not verified content
 * or proof of chronological registration. No automatic rule admission.
 * Fixed family 1..64; each fixed uniform subset domain 1..32.
 */
import {exactDistinctionTail} from './static_distinction_tail_v4002.mjs';
function createFamilyAudit(exactTail){
  const fail=m=>{throw new RangeError(m);};
  const uint=x=>Number.isSafeInteger(x)&&x>=0;
  const dense=(a,max)=>Array.isArray(a)&&a.length<=max&&Array.from({length:a.length},(_,i)=>Object.hasOwn(a,i)).every(Boolean);
  const keys=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).length===k.length&&k.every(a=>Object.hasOwn(x,a));
  const id=x=>typeof x==="string"&&/^[A-Za-z0-9_.-]{1,80}$/.test(x);
  const digest=x=>typeof x==="string"&&/^[0-9a-f]{64}$/.test(x);
  const gcd=(a,b)=>{while(b){const r=a%b;a=b;b=r;}return a;};
  const frac=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
  const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
  const mul=(p,m)=>p[0]*BigInt(m)>=p[1]?[1n,1n]:frac(p[0]*BigInt(m),p[1]);
  const render=p=>({numerator:String(p[0]),denominator:String(p[1])});
  function freezeFamily(manifest){
    if(!keys(manifest,["familyId","alpha","tests"])||!id(manifest.familyId))fail("invalid manifest");
    const a=manifest.alpha;
    if(!dense(a,2)||a.length!==2||!a.every(uint)||a[0]===0||a[0]>=a[1]||a[1]>1000000000)fail("invalid alpha");
    const input=manifest.tests;
    if(!dense(input,64)||input.length<1)fail("bounded family size 1..64");
    const seen=new Set();
    const tests=input.map(t=>{
      if(!keys(t,["id","bindingDigest","sizes","k"])||!id(t.id)||seen.has(t.id)||!digest(t.bindingDigest))fail("invalid or duplicate test");
      seen.add(t.id);
      if(!dense(t.sizes,32)||t.sizes.length<1||!t.sizes.every(x=>uint(x)&&x>0&&x<=32))fail("invalid partition");
      const n=t.sizes.reduce((s,x)=>s+x,0);
      if(n>32||!uint(t.k)||t.k>n)fail("invalid fixed size");
      return {id:t.id,bindingDigest:t.bindingDigest,sizes:[...t.sizes],k:t.k};
    }).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
    const g=Number(gcd(BigInt(a[0]),BigInt(a[1])));
    return JSON.stringify({familyId:manifest.familyId,alpha:[a[0]/g,a[1]/g],tests});
  }
  function auditFrozenFamily(frozen,results){
    if(typeof frozen!=="string"||frozen.length>100000)fail("invalid freeze");
    let manifest;
    try{manifest=JSON.parse(frozen);}catch{fail("invalid freeze JSON");}
    if(freezeFamily(manifest)!==frozen)fail("noncanonical freeze");
    if(!dense(results,64)||results.length!==manifest.tests.length)fail("incomplete result ledger");
    const specs=new Map(manifest.tests.map(t=>[t.id,t])),seen=new Set(),byId=new Map();
    for(const r of results){
      if(!r||!specs.has(r.id)||seen.has(r.id))fail("unknown or duplicate result ID");
      seen.add(r.id);
      const spec=specs.get(r.id);
      if(r.bindingDigest!==spec.bindingDigest)fail("binding mismatch");
      if(r.status==="ok"){
        if(!keys(r,["id","bindingDigest","status","observed"])||!uint(r.observed))fail("invalid observation");
        const v=exactTail(spec.sizes,spec.k,r.observed);
        if(!uint(v.tail)||!uint(v.total)||v.total===0||v.tail===0||v.tail>v.total)throw Error("tail count invariant");
        byId.set(r.id,{id:r.id,bindingDigest:r.bindingDigest,status:r.status,observed:r.observed,tail:v.tail,total:v.total,degenerate:v.degenerate,p:frac(BigInt(v.tail),BigInt(v.total))});
      }else{
        if(!keys(r,["id","bindingDigest","status","reason"])||!["not_run","invalid"].includes(r.status)||typeof r.reason!=="string"||!r.reason.trim()||r.reason.length>500)fail("invalid unresolved result");
        byId.set(r.id,{id:r.id,bindingDigest:r.bindingDigest,status:r.status,reason:r.reason});
      }
    }
    const m=manifest.tests.length,alpha=manifest.alpha.map(BigInt);
    const rows=manifest.tests.map(t=>byId.get(t.id));
    const base={frozenManifest:frozen,familyId:manifest.familyId,familySize:m,alpha:render(alpha)};
    if(!rows.every(r=>r.status==="ok"))return {...base,complete:false,rows:rows.map(({p,...r})=>({...r,raw:p?render(p):null,holm:null,bonferroni:null,holmRejected:null,bonferroniRejected:null})),holmRejectCount:null,bonferroniRejectCount:null};
    const sorted=[...rows].sort((a,b)=>cmp(a.p,b.p)||(a.id<b.id?-1:a.id>b.id?1:0));
    let prev=[0n,1n],hr=0,br=0;
    for(let i=0;i<m;i++){
      const r=sorted[i],v=mul(r.p,m-i),b=mul(r.p,m);
      if(cmp(v,prev)>0)prev=v;
      r.holm=render(prev);r.bonferroni=render(b);r.rank=i+1;
      r.holmRejected=cmp(prev,alpha)<=0;r.bonferroniRejected=cmp(b,alpha)<=0;
      if(r.holmRejected)hr++;if(r.bonferroniRejected)br++;
    }
    return {...base,complete:true,rows:rows.map(({p,...r})=>({...r,raw:render(p)})),holmRejectCount:hr,bonferroniRejectCount:br};
  }
  return {freezeFamily,auditFrozenFamily};
}
export const {freezeFamily,auditFrozenFamily}=createFamilyAudit(exactDistinctionTail);
