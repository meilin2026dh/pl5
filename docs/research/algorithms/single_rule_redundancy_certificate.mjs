/** INTERNAL/AI_AUTHORED — simultaneous exact single-rule redundancy certificate.
 * PL5-R2/R5. 2026-12-12. Input: 1..128 frozen Boolean KEEP masks,
 * 1..100000 identities, optional hard-domain mask; little-endian packed bits.
 * No history, default, registry or threshold changes.
 * Hypothesis: all single-rule conditional reconstruction errors can be
 * obtained from one occupied-signature table. Acceptance: match independent
 * per-rule regrouping on every frozen small case, match constructed full-domain
 * counts, validate witnesses and reject invalid inputs. Failure: any disagreement.
 * Proof: deleting coordinate j merges only signatures differing exactly in
 * bit j. Each merged pair with masses a,b contributes min(a,b) errors for
 * an optimal Boolean reconstruction and a*b newly indistinguishable pairs.
 * A singleton contributes zero. Each edge is visited from its zero endpoint.
 * Zero error is individual functional redundancy, NOT simultaneous removability
 * or equivalent AND-portfolio pruning. Empty hard domain is vacuous.
 * Complexity: N*m bit reads (hard-domain N), <= A*m neighbor lookups for A
 * occupied signatures. BigInt/map/storage overhead not modeled; no speed claim.
 * Classical partition/dependency error: Huhtala et al., TANE (1999),
 * https://doi.org/10.1093/comjnl/42.2.100 . This is an engineering adaptation,
 * not a mathematical priority claim. Project near neighbors: joint_expressivity_v4015
 * (three candidates), static_contribution_certificate_v4001 (one candidate,
 * at most 12 base rules), unified_asset_audit_v4033 (pair relations).
 * Scoped inventory comparison; cross-area equivalence not exhaustive.
 * Reproduce: node docs/research/algorithms/single_rule_redundancy_certificate.mjs
 * Isolated JS execution report: {"classification":"INTERNAL/AI_AUTHORED","cases":12289,"rowsChecked":36865,"rejected":5,"fullDomain":{"domain":100000,"rules":101,"atoms":32,"readChecks":10100000,"neighborChecks":1616,"nonredundant":[{"id":"r4","minErrors":50000,"splitAtoms":16,"separatedPairs":156250000,"witness":[0,16]}]}}
 * No full repository run or cross-platform acceptance; this new standalone
 * module is not wired into the existing CI and not admitted as a default path.
 * STATE: reuse PROJECT_ORIGIN_CALIBRATION_20261201.md and MCAR2 charter.
 * Earliest full original wording missing. Prior repeated head-only audits
 * had no core increment; redirect to exact redundancy measurement.
 * R2 partial: reusable full-inventory conditional certificate; R5 pending
 * repository integration; R3/R4 unmeasured. V3 isolated oracle/elementary proof,
 * N1 scoped classical basis, E1 static synthetic, no external review.
 * 初心符合性审查: 符合; no historical coverage or runtime advantage claim.
 * Next single task: compare actual frozen inventory with independent grouping
 * under existing resource limits; no promotion before complete evidence.
 */
export function auditRuleRedundancy(rules, domain, hard) {
  if(!Number.isInteger(domain)||domain<1||domain>100000||!Array.isArray(rules)||rules.length<1||rules.length>128)throw Error("bounded inventory");
  const bytes=Math.ceil(domain/8),tail=domain%8,valid=m=>m instanceof Uint8Array&&m.length===bytes&&(!tail||m[bytes-1]<(1<<tail));
  const ids=new Set();
  for(const r of rules){if(!r||typeof r.id!=="string"||!r.id||ids.has(r.id)||!valid(r.mask))throw Error("invalid rule");ids.add(r.id);}
  if(hard!==undefined&&!valid(hard))throw Error("invalid hard domain");
  const bit=(m,n)=>(m[n>>3]>>(n&7))&1,flags=rules.map((_,j)=>1n<<BigInt(j)),atoms=new Map();
  let base=0,readChecks=0,neighborChecks=0;
  for(let n=0;n<domain;n++){
    if(hard!==undefined&&!bit(hard,n))continue;
    base++;let sig=0n;
    for(let j=0;j<rules.length;j++){readChecks++;if(bit(rules[j].mask,n))sig|=flags[j];}
    const a=atoms.get(sig);if(a)a.count++;else atoms.set(sig,{count:1,first:n});
  }
  const rows=rules.map(r=>({id:r.id,minErrors:0,splitAtoms:0,separatedPairs:0,witness:null}));
  for(const [sig,a] of atoms)for(let j=0;j<flags.length;j++){
    if(sig&flags[j])continue;
    neighborChecks++;
    const b=atoms.get(sig|flags[j]);if(!b)continue;
    const r=rows[j];r.minErrors+=Math.min(a.count,b.count);r.splitAtoms++;r.separatedPairs+=a.count*b.count;
    if(r.witness===null)r.witness=[a.first,b.first];
  }
  return {base,atoms:atoms.size,readChecks,neighborChecks,rows};
}

function selfTest(audit){
  let cases=0,rowsChecked=0;
  const mk=(id,m)=>({id,mask:Uint8Array.of(m)});
  const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
  function oracle(rules,domain,hard,j){
    const cells=new Map();
    for(let n=0;n<domain;n++){
      if(hard&&!bit(hard,n))continue;
      const key=rules.filter((_,i)=>i!==j).map(r=>bit(r.mask,n)).join("");
      const c=cells.get(key)||[0,0];c[bit(rules[j].mask,n)]++;cells.set(key,c);
    }
    let minErrors=0,splitAtoms=0,separatedPairs=0;
    for(const [a,b] of cells.values()){minErrors+=Math.min(a,b);splitAtoms+=Number(a>0&&b>0);separatedPairs+=a*b;}
    return {minErrors,splitAtoms,separatedPairs};
  }
  function check(rules,domain,hard){
    const got=audit(rules,domain,hard);
    for(let j=0;j<rules.length;j++){
      const x=got.rows[j],y=oracle(rules,domain,hard,j);
      for(const k of Object.keys(y))if(x[k]!==y[k])throw Error("grouping reference disagreement");
      if(x.witness){const [a,b]=x.witness;if(bit(rules[j].mask,a)!==0||bit(rules[j].mask,b)!==1||rules.some((r,i)=>i!==j&&bit(r.mask,a)!==bit(r.mask,b))||(hard&&(!bit(hard,a)||!bit(hard,b))))throw Error("invalid witness");}
      if(Boolean(x.witness)!==Boolean(x.minErrors))throw Error("missing witness");
      rowsChecked++;
    }
    cases++;
  }
  for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++)for(const h of [0,5,15])check([mk("a",a),mk("b",b),mk("c",c)],4,Uint8Array.of(h));
  check([mk("single",5)],4);
  const N=100000, masks=Array.from({length:101},(_,j)=>{
    const mask=new Uint8Array(N/8);
    for(let n=0;n<N;n++){const b=j<5?((n>>j)&1):j<9?((n>>(j-5))&1):j%2;if(b)mask[n>>3]|=1<<(n&7);}
    return {id:"r"+j,mask};
  });
  const full=audit(masks,N);
  if(full.atoms!==32||full.base!==N||full.rows[4].minErrors!==50000||full.rows[4].splitAtoms!==16||full.rows[4].separatedPairs!==156250000||full.rows.some((r,i)=>i!==4&&r.minErrors!==0))throw Error("full-domain constructed oracle");
  let rejected=0;
  for(const call of [()=>audit([],4),()=>audit([mk("a",16)],4),()=>audit([mk("a",1),mk("a",2)],4),()=>audit([mk("a",1)],4,Uint8Array.of(16)),()=>audit([,mk("a",1)],4)]){try{call()}catch{rejected++;}}
  if(rejected!==5)throw Error("invalid input accepted");
  return {classification:"INTERNAL/AI_AUTHORED",cases,rowsChecked,rejected,fullDomain:{domain:N,rules:masks.length,atoms:full.atoms,readChecks:full.readChecks,neighborChecks:full.neighborChecks,nonredundant:full.rows.filter(r=>r.minErrors>0)}};
}

if(typeof process!=='undefined'&&process.argv[1]&&decodeURIComponent(new URL(import.meta.url).pathname).replace(/^\/(?:([A-Za-z]:))/,'$1')===process.argv[1].replace(/\\/g,'/'))console.log(JSON.stringify(selfTest(auditRuleRedundancy)));
