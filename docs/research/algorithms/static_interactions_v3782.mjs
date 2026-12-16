/** INTERNAL/AI_AUTHORED — reusable static exclusion interaction audit.
 * Derived from V3.7.82 static_exclusion_v3782.py (blob 1b18956021ad75d0b07b9306b688e047c87b2bcc)
 * and V3.7.34 filter_interactions_v3734.py (blob ca6908a5179adbfeeb43a4f6daef43e32f14e6e4).
 * Input: 1..12 frozen BigInt KEEP masks, universe 1..100000, optional hard KEEP mask.
 * Bit i denotes identity i; only hard-mask identities are counted. No default rule changes.
 * For identity excluded by r rules, each gets exact 1/r Shapley share (first excluding rule
 * in a uniform permutation). Exclusive contribution counts identities excluded by one rule.
 * Pair overlap is redundancy, not positive superadditive exclusion. Individually redundant
 * rules need not be jointly removable. Fractions use safe integers: lcm(1..12)*100000 < 2^53.
 * No history, timing or default-path claim. Signature scan uses O(n*size + 2^n*n^2) bounded work.
 */
export function auditStaticInteractions(masks,size,hard) {
  if(!Number.isSafeInteger(size)||size<1||size>100000||!Array.isArray(masks)||masks.length<1||masks.length>12)throw new RangeError("bounded inventory: 1..12 rules, 1..100000 identities");
  const full=(1n<<BigInt(size))-1n;
  if(hard===undefined)hard=full;
  const valid=x=>typeof x==="bigint"&&x>=0n&&x<=full;
  if(!valid(hard))throw new RangeError("invalid hard mask");
  for(let i=0;i<masks.length;i++)if(!Object.hasOwn(masks,i)||!valid(masks[i]))throw new RangeError("invalid keep mask");
  const n=masks.length,signature=new Uint16Array(size),counts=new Uint32Array(1<<n);
  // The signature stores the set of rules excluding each identity.
  function eachSetBit(mask,visit){
    const hex=mask.toString(16);
    for(let j=0;j<hex.length;j++){
      const x=parseInt(hex[hex.length-1-j],16);
      for(let b=0;b<4;b++)if(x&(1<<b))visit(j*4+b);
    }
  }
  for(let j=0;j<n;j++)eachSetBit(hard&~masks[j],i=>{signature[i]|=1<<j;});
  eachSetBit(hard,i=>{counts[signature[i]]++;});
  function gcd(a,b){while(b){const c=a%b;a=b;b=c;}return a;}
  let scale=1;for(let r=1;r<=n;r++)scale=scale*r/gcd(scale,r);
  const multiplicity=Array(n+1).fill(0),solo=Array(n).fill(0),exclusive=Array(n).fill(0),shares=Array(n).fill(0);
  const overlaps=Array.from({length:n},()=>Array(n).fill(0));
  for(let s=0;s<counts.length;s++){
    const c=counts[s];if(!c)continue;
    const members=[];for(let j=0;j<n;j++)if(s&(1<<j))members.push(j);
    const r=members.length;multiplicity[r]+=c;
    if(!r)continue;
    if(r===1)exclusive[members[0]]+=c;
    for(let a=0;a<r;a++){
      const i=members[a];solo[i]+=c;shares[i]+=c*(scale/r);
      for(let b=a+1;b<r;b++)overlaps[i][members[b]]+=c;
    }
  }
  const fraction=(a,b)=>{const g=gcd(a,b);return {numerator:a/g,denominator:b/g};};
  const pairs=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const overlap=overlaps[i][j],union=solo[i]+solo[j]-overlap;
    pairs.push({left:i,right:j,overlap,union,rightAfterLeft:solo[j]-overlap,leftAfterRight:solo[i]-overlap,jaccard:union?fraction(overlap,union):fraction(0,1),duplicate:solo[i]===overlap&&solo[j]===overlap});
  }
  const base=multiplicity.reduce((a,b)=>a+b,0),retained=multiplicity[0],excluded=base-retained;
  if(shares.reduce((a,b)=>a+b,0)!==excluded*scale)throw Error("attribution invariant");
  return {base,retained,excluded,multiplicity,rules:solo.map((x,i)=>({index:i,solo:x,exclusive:exclusive[i],overlapping:x-exclusive[i],shapley:fraction(shares[i],scale)})),pairs};
}
