/** INTERNAL/AI_AUTHORED — reusable exact signed-filter conflict audit.
 * Based on minimal_conflict_v3771.py (blob 82cf2ae0489a8a54b3cbeebe39fd039bd18fc535).
 * Inputs: 1..12 fixed BigInt KEEP masks, size 1..100000, optional hard KEEP mask.
 * State s has ternary digits 0=wildcard, 1=require exclusion, 2=require retention.
 * A minimal conflict has zero survivors and every single-literal deletion has a survivor.
 * Empty hard domain has the empty core (size zero); null means no conflict.
 * Count recursion splits a wildcard into disjoint signed refinements. In ascending state
 * order, an empty state's shortest core either occurs in a one-deletion parent or is
 * the state itself. Every minimal-core deletion returns its smallest surviving identity.
 * O(n*size+n*3^n) bounded offline work plus returned core ledger; O(size+3^n) working arrays.
 * Not an online pruning speed claim. No historical coverage or default-path claim.
 */
export function auditMinimalConflicts(masks,size,hard){
  if(!Number.isSafeInteger(size)||size<1||size>100000||!Array.isArray(masks)||masks.length<1||masks.length>12)throw new RangeError("bounded inventory: 1..12 rules, 1..100000 identities");
  const full=(1n<<BigInt(size))-1n;
  if(hard===undefined)hard=full;
  const valid=x=>typeof x==="bigint"&&x>=0n&&x<=full;
  if(!valid(hard))throw new RangeError("invalid hard mask");
  for(let j=0;j<masks.length;j++)if(!Object.hasOwn(masks,j)||!valid(masks[j]))throw new RangeError("invalid keep mask");
  const n=masks.length,powers=Array.from({length:n},(_,i)=>3**i),stateCount=3**n;
  const counts=new Uint32Array(stateCount),witness=new Int32Array(stateCount).fill(-1);
  const signature=new Uint32Array(size).fill(powers.reduce((a,b)=>a+b,0));
  function eachSetBit(mask,visit){
    const hex=mask.toString(16);
    for(let j=0;j<hex.length;j++){
      const x=parseInt(hex[hex.length-1-j],16);
      for(let b=0;b<4;b++)if(x&(1<<b))visit(j*4+b);
    }
  }
  for(let j=0;j<n;j++)eachSetBit(hard&masks[j],i=>{signature[i]+=powers[j];});
  eachSetBit(hard,i=>{const s=signature[i];counts[s]++;if(witness[s]===-1)witness[s]=i;});
  // Wildcard count is the disjoint union of the two signed refinements.
  for(let s=stateCount-1;s>=0;s--){
    for(const p of powers){
      if(Math.floor(s/p)%3!==0)continue;
      counts[s]=counts[s+p]+counts[s+2*p];
      const a=witness[s+p],b=witness[s+2*p];
      witness[s]=a<0?b:b<0?a:Math.min(a,b);
      break;
    }
  }
  // -1 means nonconflict; zero is reserved for the empty hard-domain core.
  const width=new Int8Array(stateCount).fill(-1),cores=[];
  const byWidth=Array(n+1).fill(0),coreBySize=Array(n+1).fill(0);
  for(let s=0;s<stateCount;s++){
    if(counts[s]!==0)continue;
    let min=n+1;
    const literals=[];
    for(let j=0;j<n;j++){
      const d=Math.floor(s/powers[j])%3;
      if(d===0)continue;
      const parent=s-d*powers[j];
      if(width[parent]>=0)min=Math.min(min,width[parent]);
      literals.push({ruleIndex:j,requiredTruth:d-1,deletionWitness:witness[parent]});
    }
    if(min===n+1){
      min=literals.length;
      if(literals.some(x=>x.deletionWitness<0))throw Error("minimality invariant");
      coreBySize[min]++;
      cores.push(Object.freeze({state:s,literals:Object.freeze(literals.map(x=>Object.freeze(x)))}));
    }
    width[s]=min;byWidth[min]++;
  }
  function lookup(state){
    if(!Number.isSafeInteger(state)||state<0||state>=stateCount)throw new RangeError("invalid ternary state");
    return {count:counts[state],witness:witness[state]<0?null:witness[state],shortestCoreSize:width[state]<0?null:width[state]};
  }
  return Object.freeze({base:counts[0],stateCount,emptyStates:byWidth.reduce((a,b)=>a+b,0),cores:Object.freeze(cores),coreBySize:Object.freeze(coreBySize),emptyByShortestCore:Object.freeze(byWidth),lookup});
}
