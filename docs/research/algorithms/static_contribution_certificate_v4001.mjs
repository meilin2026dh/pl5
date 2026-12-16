/** INTERNAL/AI_AUTHORED. V4.0 static contribution certificate.
 * Fixed Boolean KEEP masks, up to 12 baseline rules, domain 1..100000.
 * Based on V3.8.3 partition refinement and V3.8.9 pair distinction.
 * A positive distinction count means the new mask is not a function of the
 * baseline signature on the hard domain, not statistical independence.
 * Marginal exclusion is a separate exact set measure. Empty domains and
 * residual collapse are explicitly flagged; no automatic rule admission.
 * Counts fit safe integers. No historical or runtime advantage claimed.
 */
export function certifyStaticContribution(baseline, candidate, size, hard) {
  if(!Number.isSafeInteger(size)||size<1||size>100000||!Array.isArray(baseline)||baseline.length>12)throw new RangeError("bounded domain or rule inventory");
  const full=(1n<<BigInt(size))-1n;
  const valid=x=>typeof x==="bigint"&&x>=0n&&x<=full;
  if(hard===undefined)hard=full;
  if(!valid(hard)||!valid(candidate))throw new RangeError("invalid candidate or hard mask");
  for(let j=0;j<baseline.length;j++)if(!Object.hasOwn(baseline,j)||!valid(baseline[j]))throw new RangeError("invalid baseline mask");
  const n=baseline.length, groups=new Map();
  const hex=x=>x.toString(16);
  const bit=(s,i)=>(parseInt(s[s.length-1-(i>>2)]||"0",16)>>(i&3))&1;
  const hs=hex(hard), cs=hex(candidate), bs=baseline.map(hex);
  let base=0, retainedBefore=0, retainedAfter=0, witness=null;
  for(let i=0;i<size;i++){
    if(!bit(hs,i))continue;
    base++;
    let key=0;for(let j=0;j<n;j++)key|=bit(bs[j],i)<<j;
    const c=bit(cs,i);
    let g=groups.get(key);
    if(!g){g={zero:0,one:0,firstZero:null,firstOne:null};groups.set(key,g);}
    if(c){g.one++;if(g.firstOne===null)g.firstOne=i;}
    else{g.zero++;if(g.firstZero===null)g.firstZero=i;}
    if(key===(1<<n)-1){retainedBefore++;retainedAfter+=c;}
  }
  let splitClasses=0, separatedPairs=0;
  for(const g of groups.values()){
    separatedPairs+=g.zero*g.one;
    if(g.zero&&g.one){
      splitClasses++;
      if(witness===null)witness=[g.firstZero,g.firstOne];
    }
  }
  const marginal=retainedBefore-retainedAfter;
  return {base,retainedBefore,retainedAfter,marginal,classesBefore:groups.size,classesAfter:groups.size+splitClasses,splitClasses,separatedPairs,witness,
    structuralNovelty:separatedPairs>0,incrementalExclusion:marginal>0,
    emptyHardDomain:base===0,alreadyEmpty:retainedBefore===0,emptiesResidual:retainedBefore>0&&retainedAfter===0};
}
