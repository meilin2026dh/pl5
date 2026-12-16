import {distinctGapAsset,distinctGapKeep,compileDistinctGapMask,testDistinctGapAsset} from './minimum_distinct_gap_asset_v410_047.mjs';
import {editSortAudit} from './edit_sort_alignment_screen_20261215.mjs';
import {localizedMatchingAsset,localizedMatchingKeep,compileLocalizedMatchingMask,testLocalizedMatchingAsset} from './localized_matching_asset_v410_046.mjs';
import {incrementWindowAsset,incrementWindowKeep,compileIncrementWindowMask,testIncrementWindowAsset} from './local_increment_label_two_asset_v410_045.mjs';
import {harmonicWindowAsset,harmonicWindowKeep,compileHarmonicWindowMask,testHarmonicWindowAsset} from './local_harmonic_window_label_two_asset_v410_044.mjs';
import {binaryProductAsset,binaryProductKeep,compileBinaryProductMask,testBinaryProductAsset} from './binary_polynomial_adjacent_product_asset_v410_043.mjs';
import {positionalEightAsset,positionalEightKeep,compilePositionalEightMask,testPositionalEightAsset} from './positional_order_count_eight_asset_v410_042.mjs';
import {ternarySevenAsset,ternarySevenKeep,compileTernarySevenMask,testTernarySevenAsset} from './ternary_multinomial_valuation_seven_asset_v410_041.mjs';
import {alphabeticFourAsset,alphabeticFourKeep,compileAlphabeticFourMask,testAlphabeticFourAsset} from './alphabetic_tree_multiplicity_four_asset_v410_040.mjs';
import {pathLifetimeEightAsset,pathLifetimeEightKeep,compilePathLifetimeEightMask,testPathLifetimeEightAsset} from './digit_path_lifetime_eight_asset_v410_039.mjs';
import {rationalMultiplicityTwoAsset,rationalMultiplicityTwoKeep,compileRationalMultiplicityTwoMask,testRationalMultiplicityTwoAsset} from './negative_rational_root_multiplicity_two_asset_v410_038.mjs';
import {latticeAsset,latticeKeep,compileLatticeMask,testLatticeAsset} from './integer_lattice_order_one_asset_v410_037.mjs';
import {verifyCenteredHexagon035} from './centered_hexagon_035.mjs';
import {auditCenteredHexagonCombinations} from './centered_hexagon_035_combinations.mjs';
import {auditCenteredHexagonOrder} from './centered_hexagon_035_order.mjs';
import {verifyCyclicLanding031} from './cyclic_landing_031.mjs';
import {perronAsset,perronKeep,compilePerronMask,testPerronAsset} from './integral_perron_root_asset_v4059.mjs';
import {faceCountAsset,faceCountKeep,compileFaceCountMask,testFaceCountAsset} from './simplicial_face_count_asset_v4056.mjs';
import {unitFractionAsset,unitFractionKeep,compileUnitFractionMask,testUnitFractionAsset} from './exact_unit_fraction_asset_v4054.mjs';
import {corePartitionAsset,corePartitionKeep,compileCorePartitionMask,testCorePartitionAsset} from './core_partition_asset_v4052.mjs';
import {semigroupAsset,semigroupKeep,compileSemigroupMask,testSemigroupAsset} from './symmetric_semigroup_asset_v4050.mjs';
import {edgeCycleAsset,edgeCycleKeep,compileEdgeCycleMask,testEdgeCycleAsset} from './ordered_edge_cycle_asset_v4048.mjs';
import {prefixTreeAsset,prefixTreeKeep,compilePrefixTreeMask,testPrefixTreeAsset} from './ordered_prefix_tree_asset_v4046.mjs';
/** V4.1 static legacy registry bridge; INTERNAL/AI_AUTHORED. */
import fs from 'node:fs';
import {centralMatrixAsset,centralMatrixKeep,compileCentralMatrixMask,testCentralMatrixAsset} from './central_matrix_word_asset_v4041.mjs';
import {familyContribution,testFamilyContribution} from './family_contribution_v4038.mjs';
import {overlapAudit,testOverlap} from './score_overlap_v4037.mjs';
import {structuralScoreAudit,testStructuralScore} from './structural_score_v4036.mjs';
import {hardAudit,testHardAudit} from './reversible_hard_audit_v4035.mjs';
import {aggregateLibrary,testAggregate} from './unified_asset_audit_v4033.mjs';
import {auditSearch,frozenSearch} from './triple_budget_search_v4028.mjs';
import {auditBalancedCycle,frozenBalancedCycle} from './balanced_cycle_spectrum_v4027.mjs';
import {quarticDistinctQuadratics,auditQuartic,frozenQuartic} from './quartic_factorization_v4025.mjs';
import {auditOrder,testOrder,frozenOrder} from './triple_order_v4024.mjs';
import {auditTripleComplementarity,testTripleComplementarity,frozenTripleComplementarity} from './triple_complementarity_v4023.mjs';
import {hankelRankTwo,auditHankelRankTwo,frozenHankelRank} from './hankel_rank_v4022.mjs';
import {uniqueCyclicMatching,auditUniqueCyclicMatching,frozenCyclicMatching} from './cyclic_matching_v4021.mjs';
import {modularQuadratic,auditModularQuadratic,frozenModularQuadratic} from './modular_quadratic_v4020.mjs';
import {boundedReplacement,testBoundedReplacement,frozenBoundedLocal} from './bounded_replacement_v4019.mjs';
import {quadrilateralInterior,auditQuadrilateral,frozenQuadrilateral} from './quadrilateral_interior_v4018.mjs';
import {affinePlane,auditAffinePlane,frozenAffinePlane} from './affine_plane_v4017.mjs';
import {nonseparableOrder,auditNonseparable,frozenNonseparable} from './nonseparable_order_v4016.mjs';
import {auditJoint,toyAudit,frozenLocal} from './joint_expressivity_v4015.mjs';
import {winding} from './winding_rule_v4014.mjs';
import {auditWinding,frozenReferenceEvidence} from './winding_rule_v4014.mjs';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRegistry,crossingPartition,additiveCollision,compilePredicate} from './static_rule_registry_v4012.mjs';
// Shared exact restricted Boolean replacement audit (unchanged helper).
function auditMatchingRestricted(refs,target,anchorId,N){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const anchor=refs.find(r=>r.id===anchorId);
 if(!anchor)throw Error("matching anchor absent");
 const support=[];for(let n=0;n<N;n++)if(bit(anchor.mask,n))support.push(n);
 const S=support.length;if(!S)throw Error("matching empty anchor");
 const project=m=>{const b=new Uint8Array(Math.ceil(S/8));for(let i=0;i<S;i++)if(bit(m,support[i]))b[i>>3]|=1<<(i&7);return b;};
 const base=refs.map(r=>({id:r.id,mask:project(r.mask)})),t={id:target.id,mask:project(target.mask)};
 const group=new Map(),labels=Uint8Array.from(support,n=>bit(target.mask,n));
 let K=0,capacity=0,loss=0,split=0;
 for(let i=0;i<S;i++){
  const n=support[i],key=refs.map((r,j)=>{
   const b=bit(r.mask,n);if(b!==bit(base[j].mask,i))throw Error("matching projection parity");return b;
  }).join("");
  const b=labels[i];if(b!==bit(t.mask,i))throw Error("matching target projection");
  K+=b;let g=group.get(key);if(!g){g=[0,0];group.set(key,g);}g[b]++;
 }
 for(const g of group.values()){capacity+=Math.floor((g[0]+g[1])/2);loss+=Math.min(...g);split+=Number(g[0]>0&&g[1]>0);}
 const bounded=boundedReplacement(base,t,S);
 // Independent direct contingency counts on original support, no packed word operations.
 const raw=refs.map(r=>Uint8Array.from(support,n=>bit(r.mask,n)));
 const fit=(a,b)=>{
  const c=Array.from({length:b?4:a?2:1},()=>[0,0]);
  for(let i=0;i<S;i++)c[(a?a[i]:0)+(b?2*b[i]:0)][labels[i]]++;
  let loss=0,table=0;for(let k=0;k<c.length;k++){loss+=Math.min(...c[k]);if(c[k][1]>c[k][0])table|=1<<k;}
  return {loss,table};
 };
 const zero=fit(null,null);let one=null,two=null,pairs=0;
 for(let i=0;i<refs.length;i++){const q={ids:[refs[i].id],...fit(raw[i],null)};if(!one||q.loss<one.loss)one=q;}
 for(let i=0;i<refs.length;i++)for(let j=i+1;j<refs.length;j++){
  const q={ids:[refs[i].id,refs[j].id],...fit(raw[i],raw[j])};if(!two||q.loss<two.loss)two=q;pairs++;
 }
 if(JSON.stringify([zero,one,two])!==JSON.stringify([bounded.zero,bounded.one,bounded.two])||
    bounded.K!==K||bounded.pairs!==pairs||bounded.two.loss<loss||loss>capacity||
    bounded.one.loss<bounded.two.loss||bounded.zero.loss!==Math.min(K,S-K))
  throw Error("matching restricted independent bounded parity");
 return {S,K,capacity,loss,split,bounded,independentPairs:pairs};
}
function testMatchingRestricted(){
 let cases=0,truthTables=0;
 for(let a=1;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const refs=[{id:"a",mask:Uint8Array.of(a)},{id:"b",mask:Uint8Array.of(b)}];
  const out=auditMatchingRestricted(refs,{id:"target",mask:Uint8Array.of(t)},"a",4);
  let best=5;for(let f=0;f<16;f++){
   let e=0;for(let n=0;n<4;n++)if((a>>n)&1)e+=Number(((f>>(((a>>n)&1)+2*((b>>n)&1)))&1)!==((t>>n)&1));
   best=Math.min(best,e);truthTables++;
  }
  if(out.bounded.two.loss!==best||out.loss!==best)throw Error("matching restricted truth table");
  cases++;
 }
 return {cases,truthTables};
}

function reconcile(reference,legacy,createRegistry,domain){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const registry=createRegistry(domain),rows=[],legacyRows=[],aliases=[],complements=[],crossConflicts=[];
 for(const [group,items] of [["reference",reference],["legacy",legacy]]){
  for(const item of items){
   const id=group+":"+item.id;
   const row=registry.register(id,item.mask);rows.push({...row,group});
   if(group==="legacy")legacyRows.push(row);
  }
 }
 const distinct=[];
 for(const row of rows){
  for(const match of row.matches){
   (match.relation==="equal"?aliases:complements).push([match.id,row.id]);
  }
  if(!row.matches.some(x=>x.relation==="equal"))distinct.push(row.id);
 }
 for(const l of legacyRows)for(const q of rows.filter(x=>x.group==="reference"))if(registry.pair(l.id,q.id).disjoint)crossConflicts.push([q.id,l.id]);
 const referenceMatches=reference.map(({id})=>{const full="reference:"+id;return {id,aliases:aliases.filter(p=>p[0]===full&&p[1].startsWith("legacy:")).map(p=>p[1]),complements:complements.filter(p=>p[0]===full&&p[1].startsWith("legacy:")).map(p=>p[1])}});
 check(rows.length===reference.length+legacy.length,"row census");
 return {referenceCount:reference.length,legacyCount:legacy.length,uniqueExactMasks:distinct.length,constantMasks:rows.filter(x=>x.degenerate).map(x=>x.id),aliases,complements,crossConflicts,referenceMatches};
}
function toyTests(reconcile,createRegistry){
 const r=[{id:"A",mask:Uint8Array.of(15)},{id:"B",mask:Uint8Array.of(240)}],l=[{id:"A",mask:Uint8Array.of(15)},{id:"C",mask:Uint8Array.of(0)},{id:"D",mask:Uint8Array.of(255)},{id:"E",mask:Uint8Array.of(3)}];
 const x=reconcile(r,l,createRegistry,8);
 if(x.uniqueExactMasks!==5||x.aliases.length!==1||x.complements.length!==3||x.crossConflicts.length!==4||x.constantMasks.length!==2||x.referenceMatches[0].aliases[0]!=="legacy:A"||x.referenceMatches[1].complements[0]!=="legacy:A")throw Error("toy");
 let rejected=false;try{reconcile(r,[l[0],l[0]],createRegistry,8)}catch{rejected=true}if(!rejected)throw Error("duplicate id");
 return 2;
}
const toyChecks=toyTests(reconcile,createRegistry);
const source=fs.readFileSync(new URL('./static_replay.mjs',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source);
if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!=='2cd85ab88478a73181034d1dea733ffc85110653')throw Error('reference source drift');
const R=new Function(source.slice(source.indexOf('function frozenRules()'),source.indexOf('function plan(R)'))+';return frozenRules()')();
const reference=R.names.map((id,i)=>({id,mask:R.packed[i]}));
reference.push({id:'V410_001',mask:compilePredicate(crossingPartition)},{id:'V410_002',mask:compilePredicate(additiveCollision)});
const p=spawnSync('python',[fileURLToPath(new URL('./export_legacy_static_v4013.py',import.meta.url)),'--inventory'],{encoding:'utf8',maxBuffer:4*1024*1024});
if(p.error||p.status!==0)throw Error('legacy static adapter failed: '+String(p.error??p.stderr).slice(0,1000));
const packet=JSON.parse(p.stdout),rows=packet.masks;
if(!Array.isArray(rows)||rows.length!==58)throw Error('legacy census');
const legacy=rows.map(x=>{if(typeof x.id!=='string'||!x.id||!/^[0-9a-f]{25000}$/.test(x.hex))throw Error('invalid mask transport');const mask=Buffer.from(x.hex,'hex');if(crypto.createHash('sha256').update(mask).digest('hex')!==x.sha256)throw Error('transport fingerprint');const toy=createRegistry(100000);if(toy.register('x',mask).K!==x.K)throw Error('transport count');return {id:x.id,mask}});
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',domain:100000,toyChecks,transportChecks:legacy.length,...reconcile(reference,legacy,createRegistry,100000)}));
const windingReference=auditWinding(reference,compilePredicate,createRegistry);
if(JSON.stringify(windingReference)!==JSON.stringify(frozenReferenceEvidence))throw Error('winding reference evidence drift');
const windingCombined=auditWinding([...reference.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id}))],compilePredicate,createRegistry);
console.log(JSON.stringify({referenceEvidence:windingReference,combinedEvidence:windingCombined}));

const candidateRules=[...reference.slice(12),{id:'V410_003',mask:compilePredicate(winding)}];
const baseline=reference.slice(0,12);
const toyJointChecks=toyAudit(auditJoint);
const jointLocal=auditJoint(baseline,candidateRules,100000);
if(JSON.stringify(jointLocal)!==JSON.stringify(frozenLocal)||toyJointChecks!==4096)throw Error('joint frozen evidence mismatch');
const jointCombined=auditJoint([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id}))],candidateRules,100000);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',toyJointChecks,jointLocal,jointCombined}));

const local004=auditNonseparable([...baseline,...candidateRules],compilePredicate,createRegistry);
if(JSON.stringify(local004)!==JSON.stringify(frozenNonseparable))throw Error('candidate 004 local evidence drift');
const combined004=auditNonseparable([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules],compilePredicate,createRegistry);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local004,combined004}));

const candidate004={id:'V410_004',mask:compilePredicate(nonseparableOrder)};
const local005=auditAffinePlane([...baseline,...candidateRules,candidate004],compilePredicate,createRegistry);
if(JSON.stringify(local005)!==JSON.stringify(frozenAffinePlane))throw Error('candidate 005 local evidence drift');
const combined005=auditAffinePlane([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004],compilePredicate,createRegistry);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local005,combined005}));

const candidate005={id:'V410_005',mask:compilePredicate(affinePlane)};
const local006=auditQuadrilateral([...baseline,...candidateRules,candidate004,candidate005],compilePredicate,createRegistry);
if(JSON.stringify(local006)!==JSON.stringify(frozenQuadrilateral))throw Error('candidate 006 local evidence drift');
const combined006=auditQuadrilateral([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005],compilePredicate,createRegistry);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local006,combined006}));

const target006={id:'V410_006',mask:compilePredicate(quadrilateralInterior)};
const base006=[...baseline,...candidateRules,candidate004,candidate005];
const boundedCases=testBoundedReplacement(boundedReplacement);
const boundedLocal=boundedReplacement(base006,target006,100000);
if(boundedCases!==4096||JSON.stringify(boundedLocal)!==JSON.stringify(frozenBoundedLocal))throw Error('bounded replacement local evidence drift');
const boundedCombined=boundedReplacement([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005],target006,100000);
if(boundedCombined.two.loss<combined006.minErrors)throw Error('unrestricted lower bound');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',boundedCases,boundedLocal,boundedCombined,unrestrictedMinimum:combined006.minErrors}));

const local007=auditModularQuadratic([...base006,target006],compilePredicate,createRegistry,boundedReplacement);
if(JSON.stringify(local007)!==JSON.stringify(frozenModularQuadratic))throw Error('candidate 007 local evidence drift');
const combined007=auditModularQuadratic([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005,target006],compilePredicate,createRegistry,boundedReplacement);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local007,combined007}));

const target007={id:'V410_007',mask:compilePredicate(modularQuadratic)};
const local008=auditUniqueCyclicMatching([...base006,target006,target007],compilePredicate,createRegistry,boundedReplacement);
if(JSON.stringify(local008)!==JSON.stringify(frozenCyclicMatching))throw Error('candidate 008 local evidence drift');
const combined008=auditUniqueCyclicMatching([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005,target006,target007],compilePredicate,createRegistry,boundedReplacement);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local008,combined008}));

const target008={id:'V410_008',mask:compilePredicate(uniqueCyclicMatching)};
const local009=auditHankelRankTwo([...base006,target006,target007,target008],compilePredicate,createRegistry,boundedReplacement);
if(JSON.stringify(local009)!==JSON.stringify(frozenHankelRank))throw Error('candidate 009 local evidence drift');
const combined009=auditHankelRankTwo([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005,target006,target007,target008],compilePredicate,createRegistry,boundedReplacement);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local009,combined009}));

const target009={id:'V410_009',mask:compilePredicate(hankelRankTwo)};
const tripleRules=[...baseline.map(x=>({...x,discovery:false})),...[...candidateRules,candidate004,candidate005,target006,target008,target009].map(x=>({...x,discovery:true}))];
const tripleToy=testTripleComplementarity(auditTripleComplementarity);
const tripleEvidence=auditTripleComplementarity(tripleRules,100000);
if(tripleToy!==4096||JSON.stringify(tripleEvidence)!==JSON.stringify(frozenTripleComplementarity))throw Error('triple complementarity evidence drift');
console.log(JSON.stringify({tripleToy,tripleEvidence}));

const orderToy=testOrder(auditOrder);
const orderEvidence=auditOrder(tripleRules,100000);
if(orderToy!==4096||JSON.stringify(orderEvidence)!==JSON.stringify(frozenOrder))throw Error('order cost evidence drift');
console.log(JSON.stringify({orderToy,orderEvidence}));

const local010=auditQuartic([...base006,target006,target007,target008,target009],compilePredicate,createRegistry,boundedReplacement);
if(JSON.stringify(local010)!==JSON.stringify(frozenQuartic))throw Error('candidate 010 local evidence drift');
const combined010=auditQuartic([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005,target006,target007,target008,target009],compilePredicate,createRegistry,boundedReplacement);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local010,combined010}));

const target010={id:'V410_010',mask:compilePredicate(quarticDistinctQuadratics)};
const local011=auditBalancedCycle([...base006,target006,target007,target008,target009,target010],compilePredicate,createRegistry,boundedReplacement);
if(JSON.stringify(local011)!==JSON.stringify(frozenBalancedCycle))throw Error('candidate 011 local evidence drift');
const combined011=auditBalancedCycle([...baseline.map(x=>({...x,id:'reference:'+x.id})),...legacy.map(x=>({...x,id:'legacy:'+x.id})),...candidateRules,candidate004,candidate005,target006,target007,target008,target009,target010],compilePredicate,createRegistry,boundedReplacement);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',local011,combined011}));

const searchEvidence=auditSearch(tripleRules,100000);
if(JSON.stringify(searchEvidence)!==JSON.stringify(frozenSearch))throw Error('triple budget search evidence drift');
console.log(JSON.stringify({searchEvidence}));

/** V4.1 candidate 012: permutation cycle structure, INTERNAL/AI_AUTHORED.
 * Hypothesis: cycle type (2,3) of i+d[i] mod 5 adds useful static structure.
 * Fixed before expanded reference evaluation; weak or redundant results remain research-only.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; no historical inputs or production edits.
 */
function cycleType23(d){
 const p=d.map((v,i)=>(i+v)%5);
 if(new Set(p).size!==5)return false;
 let seen=0;const lengths=[];
 for(let i=0;i<5;i++){if(seen&(1<<i))continue;let j=i,k=0;do{seen|=1<<j;k++;j=p[j]}while(j!==i);lengths.push(k)}
 return lengths.length===2&&lengths.includes(2)&&lengths.includes(3);
}

function verifyCycleType23(){
 // Construct independent oracle by choosing the two-cycle and orienting the remaining three-cycle.
 const residueWords=new Set();
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){
  const [c,d,e]=[0,1,2,3,4].filter(i=>i!==a&&i!==b);
  for(const order of [[c,d,e],[c,e,d]]){
   const p=[];p[a]=b;p[b]=a;for(let i=0;i<3;i++)p[order[i]]=order[(i+1)%3];
   residueWords.add(p.map((v,i)=>(v-i+5)%5).join(""));
  }
 }
 if(residueWords.size!==20)throw Error("cycle oracle census");
 const mask=new Uint8Array(12500);let K=0,rotationChecks=0,liftChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=cycleType23(d);
  if(f!==residueWords.has(d.map(x=>x%5).join("")))throw Error("cycle construction oracle");
  if(f!==cycleType23([...d.slice(1),d[0]]))throw Error("cycle rotation");rotationChecks++;
  if(f!==cycleType23(d.map(x=>(x+5)%10)))throw Error("residue lift");liftChecks++;
  if(f){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==20*32)throw Error("cycle lift census");
 return {mask,K,residueCount:residueWords.size,memberChecks:100000,rotationChecks,liftChecks};
}

// PL5-R5 / 2026-12-08 / INTERNAL/AI_AUTHORED: exact static signature representation.
// Source 419257f3f2411cfe5db2b300e4300e0de908fe67: 8/9 workflows succeeded;
// static CI run 47980785928 Windows passed, Ubuntu job 147189308619
// exhausted JS heap (3882.9 MB after mark-compact, exit 134) before new family.
// Replace retained concatenation chains with flat strings of identical bits.
// Local Node 22.16.0, fixed synthetic 99-mask / 100000-member workload:
// 100000 full-width + 2048 boundary exact signature comparisons passed;
// separate forced-GC retained-map measurements 303648496 vs 34056544 bytes.
// These measurements are synthetic representation-only, not integrated cost evidence.
// Preserve group order, key contents, independent refinement oracle, masks,
// frozen thresholds, historical data, defaults, workflow and timing-audit loops.
// Root cause not fully isolated; full dual-platform CI required before gate.
// Mission: explainable filtering library, reproducibility; reuse prior calibration;
// earliest original wording unavailable. No new operator or registration.
function flatBooleanSignatureV410(ref,n){
 return ref.map(r=>(r.mask[n>>3]>>(n&7))&1).join("");
}
function cycle23Audit(ref,verified){
 const {mask,K}=verified,groups=new Map(),pairs=ref.map(x=>({id:x.id,both:0,onlyTarget:0,onlyReference:0,neither:0}));
 for(let n=0;n<100000;n++){
  const t=(mask[n>>3]>>(n&7))&1;const signature=flatBooleanSignatureV410(ref,n);
  for(let i=0;i<ref.length;i++){
   const b=(ref[i].mask[n>>3]>>(n&7))&1;
   const p=pairs[i];if(t&&b)p.both++;else if(t)p.onlyTarget++;else if(b)p.onlyReference++;else p.neither++;
  }
  if(!groups.has(signature))groups.set(signature,[0,0]);groups.get(signature)[t]++;
 }
 let minErrors=0,splitAtoms=0,total=0;for(const [a,b] of groups.values()){minErrors+=Math.min(a,b);splitAtoms+=Number(a>0&&b>0);total+=a+b}
 if(total!==100000||pairs.some(p=>p.both+p.onlyTarget!==K||p.both+p.onlyTarget+p.onlyReference+p.neither!==100000))throw Error("cycle audit conservation");
 return {referenceCount:ref.length,atoms:groups.size,splitAtoms,minErrors,aliases:pairs.filter(p=>p.onlyTarget+p.onlyReference===0).map(p=>p.id),complements:pairs.filter(p=>p.both+p.neither===0).map(p=>p.id),conflicts:pairs.filter(p=>p.both===0).map(p=>p.id),nonemptyAtMost100:pairs.filter(p=>p.both>0&&p.both<=100&&p.onlyTarget>0&&p.onlyReference>0).map(p=>({id:p.id,K:p.both,targetMarginal:p.onlyReference,referenceMarginal:p.onlyTarget})),pairs};
}
const cycle23Verified=verifyCycleType23();
const cycle23Toy=cycle23Audit([{id:"same",mask:cycle23Verified.mask},{id:"opposite",mask:Uint8Array.from(cycle23Verified.mask,b=>255-b)}],cycle23Verified);
if(cycle23Toy.aliases.join()!=="same"||cycle23Toy.complements.join()!=="opposite"||cycle23Toy.conflicts.join()!=="opposite"||cycle23Toy.minErrors!==0||cycle23Toy.splitAtoms!==0)throw Error("cycle audit toy");
const target011={id:"V410_011",mask:compilePredicate((d)=>new Set(d).size>=3&&d.reduce((s,x,i)=>s+x*(d[(i+1)%5]-d[(i+2)%5]),0)===0)};
const cycle23Local=[...base006,target006,target007,target008,target009,target010,target011];
const cycle23Combined=[...baseline.map(x=>({...x,id:"reference:"+x.id})),...legacy.map(x=>({...x,id:"legacy:"+x.id})),...candidateRules,candidate004,candidate005,target006,target007,target008,target009,target010,target011];
const cycle23Evidence=cycle23Audit(cycle23Local,cycle23Verified),cycle23Expanded=cycle23Audit(cycle23Combined,cycle23Verified);
const cycle23Target={id:"V410_012",mask:cycle23Verified.mask};
const cycle23Bounded=boundedReplacement(cycle23Combined,cycle23Target,100000);
if(cycle23Local.length!==23||cycle23Combined.length!==81||cycle23Bounded.two.loss<cycle23Expanded.minErrors||cycle23Expanded.minErrors>cycle23Evidence.minErrors)throw Error("cycle evidence bounds");
const {mask:cycle23Mask,...cycle23Counts}=cycle23Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_012",rule:"permutation cycle type (2,3)",...cycle23Counts,maskSha256:crypto.createHash("sha256").update(cycle23Mask).digest("hex"),cycle23Evidence,cycle23Expanded,cycle23Bounded}));


/** V4.1 conditional novelty certificate for candidate 012. INTERNAL/AI_AUTHORED.
 * A Boolean expression of the existing masks is constant on each existing signature atom.
 * Intersecting the target with reference j retains only atoms with bit j=1;
 * hence the exact minimum member disagreement is the sum of minority counts on those atoms.
 * Positive loss certifies a new output even under unrestricted old Boolean expressions.
 * Zero loss is a negative result for this criterion, not a bounded expression cost result.
 * Fixed qualification: both strict marginal exclusions, nonempty K<=100. No historical data.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; no mathematical originality claim.
 */
function conditionalNovelty(ref, target, domain, cap=100){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 if(!Number.isInteger(domain)||domain<1||!Number.isInteger(cap)||cap<1||!ref.length||new Set(ref.map(r=>r.id)).size!==ref.length||[target,...ref.map(r=>r.mask)].some(m=>m.length!==Math.ceil(domain/8)))throw Error("conditional novelty input");
 const groups=new Map(),counts=ref.map(()=>({both:0,onlyTarget:0,onlyReference:0}));
 for(let n=0;n<domain;n++){
  const t=bit(target,n),sig=ref.map(r=>bit(r.mask,n)).join("");
  let g=groups.get(sig);if(!g){g={count:[0,0],witness:[null,null]};groups.set(sig,g)}
  g.count[t]++;if(g.witness[t]===null)g.witness[t]=n;
  for(let i=0;i<ref.length;i++){const b=sig[i]==="1",c=counts[i];if(t&&b)c.both++;else if(t)c.onlyTarget++;else if(b)c.onlyReference++}
 }
 let targetMinErrors=0;
 const rows=ref.map((r,i)=>({id:r.id,...counts[i],minErrors:0,splitAtoms:0,witness:null}));
 for(const [sig,g] of groups){
  const loss=Math.min(...g.count);if(!loss)continue;targetMinErrors+=loss;
  for(let i=0;i<rows.length;i++)if(sig[i]==="1"){
   const r=rows[i];r.minErrors+=loss;r.splitAtoms++;
   if(r.witness===null)r.witness={excluded:g.witness[0],included:g.witness[1]};
  }
 }
 for(const r of rows){
  if(r.minErrors>Math.min(r.both,r.onlyReference)||r.minErrors>targetMinErrors||Boolean(r.witness)!==Boolean(r.minErrors))throw Error("conditional novelty bound");
  if(r.witness){const {included,excluded}=r.witness;if(!bit(target,included)||bit(target,excluded)||!ref.every(q=>bit(q.mask,included)===bit(q.mask,excluded)))throw Error("conditional novelty witness");}
 }
 const qualifying=rows.filter(r=>r.both>0&&r.both<=cap&&r.onlyTarget>0&&r.onlyReference>0);
 return {domain,referenceCount:ref.length,targetMinErrors,qualified:qualifying.length,strictNew:qualifying.filter(r=>r.minErrors>0).length,exactlyExpressible:qualifying.filter(r=>r.minErrors===0).length,qualifying};
}
function testConditionalNovelty(){
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:"a",mask:Uint8Array.of(a)},{id:"b",mask:Uint8Array.of(b)}];
  const out=conditionalNovelty(ref,Uint8Array.of(t),4,4);
  for(let i=0;i<2;i++){
   const mask=i===0?a:b,both=t&mask;
   const eligible=both!==0&&(t&(~mask))!==0&&(mask&(~t))!==0;
   const row=out.qualifying.find(r=>r.id===ref[i].id);
   if(Boolean(row)!==eligible)throw Error("toy eligibility");
   if(!eligible)continue;
   let best=5;
   for(let f=0;f<16;f++){
    let error=0;
    for(let n=0;n<4;n++){
     const signature=((a>>n)&1)+2*((b>>n)&1);
     error+=((f>>signature)&1)!==((both>>n)&1)?1:0;
    }
    best=Math.min(best,error);
   }
   if(row.minErrors!==best)throw Error("toy exhaustive truth-table mismatch");
  }
  checks++;
 }
 return checks;
}
const conditionalNoveltyChecks=testConditionalNovelty();
const conditional012=conditionalNovelty(cycle23Combined,cycle23Verified.mask,100000);
if(conditionalNoveltyChecks!==4096||conditional012.targetMinErrors!==cycle23Expanded.minErrors||conditional012.qualified!==cycle23Expanded.nonemptyAtMost100.length||conditional012.qualifying.some(r=>!cycle23Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("conditional cross-audit");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",conditionalNoveltyChecks,conditional012}));

const catalog=JSON.parse(fs.readFileSync(new URL('./UNIFIED_ASSET_CATALOG_V4033.json',import.meta.url),'utf8'));
const actualModules=packet.inventory.source_rows;
if(actualModules.length!==catalog.declaredModuleCount||actualModules.some(x=>!catalog.modules.some(y=>y.name===x.name&&y.role===x.role)))throw Error('module census drift');
const allStatic=[...cycle23Combined,cycle23Target].map(x=>({...x,family:x.id.startsWith('legacy:legacy.')?(x.id.includes('__')?'mapped_static':'basic_static'):x.id.startsWith('legacy:dsc.')?'dsc_structure':x.id.startsWith('legacy:modular_recurrence.')?'affine_recurrence':x.id.startsWith('reference:')?'frozen_math':'research_candidate'}));
if(allStatic.length!==82||allStatic.filter(x=>x.family==='research_candidate').length!==12||allStatic.filter(x=>x.family==='frozen_math').length!==12)throw Error('static scope');
const unified=aggregateLibrary(allStatic,100000),unifiedToy=testAggregate();
if(unifiedToy!==4097||unified.finalK!==0||unified.pairCounts.pairs!==3321)throw Error('aggregate static contract');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',unifiedToy,unified,sourceModules:actualModules.length,contextualConfigurations:catalog.contextualConfigurations,additionalScopes:catalog.additionalScopes}));

/** V4.1 integrate the pre-existing nine-space static configurations. INTERNAL/AI_AUTHORED. */
function nineOracle(d){
 const odd=d.reduce((s,x)=>s+(x%2),0),sum=d.reduce((s,x)=>s+x,0),span=Math.max(...d)-Math.min(...d);
 return [
 !d.slice(1).some((x,i)=>Math.abs(x-d[i])>=7),
 !d.every(x=>x%3===d[0]%3),
 d.some(x=>x%3===0),
 odd!==0&&odd!==5,
 !((sum%10===0||sum%10===5)&&span<=2)
 ];
}
const nineIds=["step_ge7","all_012_same","zero_road_absent","all_odd_or_even","sum_tail_and_low_span"],nineExpected=[62948,98490,92224,93750,99590],nineRows=packet.nineStatic;
if(!Array.isArray(nineRows)||nineRows.length!==5)throw Error("nine-space census");
const nineMasks=nineRows.map((x,i)=>{
 if(x.id!=="nine."+nineIds[i]||!/^[0-9a-f]{25000}$/.test(x.hex))throw Error("nine-space transport");
 const mask=Buffer.from(x.hex,"hex");
 if(crypto.createHash("sha256").update(mask).digest("hex")!==x.sha256||x.K!==nineExpected[i])throw Error("nine-space count or fingerprint");
 return {id:x.id,family:"nine_space_predefined",mask};
});
// Replay the V2.4 fixture in its published order. Two rule IDs were renamed.
const nineFixture=JSON.parse(fs.readFileSync(new URL('../../../../pl5-cumulative/examples/v24_demo_report.json',import.meta.url),'utf8'));
const nineAliases=new Map([['all_odd_even','all_odd_or_even'],['low_span_tail','sum_tail_and_low_span']]);
if(nineFixture.version!=='nine-spaces-v24'||nineFixture.base!==100000||nineFixture.audit.length!==nineIds.length)
 throw Error('V2.4 ordered replay scope');
const nineOrderedReplay=nineFixture.audit.map((row,i)=>{
 const currentId=nineAliases.get(row.rule)??row.rule;
 if(currentId!==nineIds[i])throw Error('V2.4 replay rule order: '+row.rule);
 return {rule:row.rule,currentId,raw_excluded:0,marginal_excluded:0,overlap_prior:0};
});
let nineChecks=0,nineJoint=0;
for(let n=0;n<100000;n++){
 const expected=nineOracle(String(n).padStart(5,"0").split("").map(Number));
 let retained=true;
 for(let i=0;i<nineMasks.length;i++){
  const keep=Boolean(nineMasks[i].mask[n>>3]&(1<<(n&7)));
  if(keep!==expected[i])throw Error("nine-space member parity");
  nineChecks++;
  if(!keep){
   const row=nineOrderedReplay[i];
   row.raw_excluded++;
   if(retained)row.marginal_excluded++;else row.overlap_prior++;
   retained=false;
  }
 }
 nineJoint+=Number(retained);
}
if(nineChecks!==500000||nineJoint!==51540)throw Error("nine-space independent census");
for(const [i,row] of nineOrderedReplay.entries()){
 for(const key of ['raw_excluded','marginal_excluded','overlap_prior']){
  if(row[key]!==nineFixture.audit[i][key])throw Error('V2.4 ordered replay: '+row.rule+' '+key);
 }
}
if(nineJoint!==nineFixture.strict_remaining)throw Error('V2.4 ordered replay final count');
const expandedUnified=aggregateLibrary([...allStatic,...nineMasks],100000);
if(expandedUnified.namedConfigurations!==87||expandedUnified.pairCounts.pairs!==3741||expandedUnified.finalK!==0||expandedUnified.families.find(x=>x.family==="nine_space_predefined").intersectionK!==nineJoint||catalog.frozenBaselineConfigurations!==87)throw Error("extended inventory scope");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",nineChecks,nineJoint,nineOrderedReplay,expandedUnified}));

/** Reuse the original reversible execution engine, not a new rule or ranking path. */
const hardRules=[...allStatic,...nineMasks];
const digest=b=>crypto.createHash("sha256").update(b).digest("hex");
function hardSummary(rules){
 const result=hardAudit(rules,100000),cuts=Buffer.alloc(200000);
 for(let n=0;n<100000;n++)cuts.writeUInt16LE(result.cuts[n],n*2);
 return {K:result.K,keepSha256:digest(result.kept),cutsSha256:digest(cuts),stages:result.stages};
}
const hardSubset=hardRules.filter(r=>r.family==="nine_space_predefined");
const hardExpected={forward:hardSummary(hardRules),reverse:hardSummary([...hardRules].reverse()),subset:hardSummary(hardSubset),disabled:hardSummary(hardSubset.slice(1)),undoRedo:true};
const hardToy=testHardAudit();
const hardInput=JSON.stringify(hardRules.map(r=>({id:r.id,family:r.family,hex:Buffer.from(r.mask).toString("hex"),sha256:digest(r.mask)})));
const hardRun=spawnSync("python",[fileURLToPath(new URL("./audit_reversible_hard_v4035.py",import.meta.url))],{input:hardInput,encoding:"utf8",maxBuffer:1024*1024,timeout:30000});
if(hardRun.error||hardRun.status!==0)throw Error("reversible hard adapter failed: "+String(hardRun.error??hardRun.stderr).slice(0,1000));
const hardActual=JSON.parse(hardRun.stdout);
if(hardToy!==4096||JSON.stringify(hardActual)!==JSON.stringify(hardExpected))throw Error("reversible hard parity");
if(hardActual.forward.K!==expandedUnified.finalK||hardActual.subset.K!==nineJoint||hardActual.disabled.K-hardActual.subset.K!==hardActual.subset.stages[0].unique_recoverable||hardActual.forward.keepSha256!==hardActual.reverse.keepSha256)throw Error("reversible aggregate invariant");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",hardToy,hardActual}));

const scoreToy=testStructuralScore(structuralScoreAudit);
const scoreActual=structuralScoreAudit(hardRules,100000);
const scoreReverse=structuralScoreAudit([...hardRules].reverse(),100000);
if(scoreToy!==4099||scoreActual.namedRules!==87||scoreActual.distinctNonconstant!==83||scoreActual.eligible!==100000||scoreActual.scoreSum!==scoreReverse.scoreSum||JSON.stringify(scoreActual.strata)!==JSON.stringify(scoreReverse.strata))throw Error('structural score aggregate');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',scoreToy,scoreActual}));

const overlapToy=testOverlap(overlapAudit),overlapActual=overlapAudit(hardRules,100000);
if(overlapToy!==4098||overlapActual.nonconstantUnique!==83||overlapActual.scoreSum!==scoreActual.scoreSum||overlapActual.scoreSquareSum!==scoreActual.strata.reduce((s,x)=>s+x.count*x.score*x.score,0))throw Error('score overlap cross-audit');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',overlapToy,overlapActual}));

const familyToy=testFamilyContribution(familyContribution),familyActual=familyContribution(hardRules,100000);
if(familyToy!==4097||familyActual.distinctNonconstant!==83||familyActual.varianceNumerator!==overlapActual.varianceNumerator||familyActual.rows.reduce((s,r)=>s+r.uniqueMasks,0)!==83)throw Error('family attribution cross-audit');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',familyToy,familyActual}));

/** V4.1 candidate 013, INTERNAL/AI_AUTHORED; frozen functional-graph depth motif.
 * One directed 3-cycle with the other two vertices forming a length-two tail.
 * Hypothesis: extends permutation cycle structure to non-bijective maps and
 * may yield a strict, nonempty capped intersection not expressible by the 87 existing masks.
 * No threshold search, historical inputs, production edits or automatic promotion.
 * Independent constructive oracle: C(5,3)*2*2*3*2^5 = 3840.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; original full record gap retained.
 */
function graphDepthMotif(d){
 const p=d.map((v,i)=>(i+v)%5);
 const cycles=new Set(), depths=[];
 for(let i=0;i<5;i++){
  const route=[];let j=i;
  while(!route.includes(j)){route.push(j);j=p[j]}
  const k=route.indexOf(j);
  const cycle=route.slice(k).sort((a,b)=>a-b);
  if(cycle.length!==3)return false;
  cycles.add(cycle.join(","));
  depths.push(k);
 }
 return cycles.size===1&&depths.filter(k=>k===0).length===3&&depths.filter(k=>k===1).length===1&&depths.filter(k=>k===2).length===1;
}
function verifyGraphDepthMotif(){
 const expected=new Set();
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){
  const remaining=[0,1,2,3,4].filter(i=>i!==a&&i!==b&&i!==c);
  for(const cycle of [[a,b,c],[a,c,b]])for(const [near,far] of [remaining,[remaining[1],remaining[0]]])for(const root of cycle){
   const p=[];for(let i=0;i<3;i++)p[cycle[i]]=cycle[(i+1)%3];
   p[near]=root;p[far]=near;
   expected.add(p.map((v,i)=>(v-i+5)%5).join(""));
  }
 }
 if(expected.size!==120)throw Error("graph constructive census");
 const mask=new Uint8Array(12500);let K=0,memberChecks=0,rotationChecks=0,liftChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=graphDepthMotif(d);
  if(keep!==expected.has(d.map(x=>x%5).join("")))throw Error("graph constructive parity");memberChecks++;
  if(keep!==graphDepthMotif([...d.slice(1),d[0]]))throw Error("graph rotation parity");rotationChecks++;
  if(keep!==graphDepthMotif(d.map(x=>(x+5)%10)))throw Error("graph lift parity");liftChecks++;
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==3840)throw Error("graph census");
 return {mask,K,memberChecks,rotationChecks,liftChecks,residueCount:expected.size};
}
const graphDepthVerified=verifyGraphDepthMotif();
const graphDepthExpanded=cycle23Audit(hardRules,graphDepthVerified);
const graphDepthConditional=conditionalNovelty(hardRules,graphDepthVerified.mask,100000);
const graphDepthReplacement=boundedReplacement(hardRules,{id:"V410_013",mask:graphDepthVerified.mask},100000);
if(hardRules.length!==87||graphDepthConditional.targetMinErrors!==graphDepthExpanded.minErrors||
 graphDepthConditional.qualified!==graphDepthExpanded.nonemptyAtMost100.length||
 graphDepthReplacement.two.loss<graphDepthExpanded.minErrors||
 graphDepthConditional.qualifying.some(r=>!graphDepthExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("graph expanded cross-audit");
const {mask:graphDepthMask,...graphDepthCounts}=graphDepthVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_013",rule:"functional graph 3-cycle and depth-two tail",...graphDepthCounts,maskSha256:digest(graphDepthMask),graphDepthExpanded,graphDepthConditional:{...graphDepthConditional,qualifying:graphDepthConditional.qualifying.map(({witness,...row})=>row)},graphDepthReplacement,decision:"research-only pending full-domain evidence and cross-platform review"}));

/** V4.1 candidate 014; INTERNAL/AI_AUTHORED; frozen noncommutative matrix-word rule.
 * A(x)=[[x,-1],[1,0]] over F5. Keep iff A(d0)...A(d4)=-I.
 * Hypothesis: a central group word yields a strict capped intersection with
 * positive conditional Boolean loss against the 87 frozen configurations.
 * Fixed modulus, length and central element before full inventory evaluation.
 * Independent oracle: A(a)A(b)A(c)=-[A(d)A(e)]^{-1};
 * d=ab-1,e=bc-1; abc-c-a=1, -b=1-de (mod 5).
 * Centrality implies rotation invariance; conjugate transpose implies reversal.
 * No historical inputs, parameter search, score changes or automatic promotion.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; earliest full record gap retained.
 */
function centralWord(d){
 let a=1,b=0,c=0,e=1;
 const mod=x=>(x%5+5)%5;
 for(const x of d){[a,b,c,e]=[mod(a*x+b),mod(-a),mod(c*x+e),mod(-c)]}
 return a===4&&b===0&&c===0&&e===4;
}
function verifyCentralWord(){
 const mod=x=>(x%5+5)%5;
 const residues=new Set();
 // Match explicit first-three product to negative inverse of last-two product.
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++){
  const d=mod(a*b-1),e=mod(b*c-1);
  if(mod(a*b*c-c-a)===1&&mod(-b)===mod(1-d*e))residues.add([a,b,c,d,e].join(""));
 }
 const mask=new Uint8Array(12500);let K=0,memberChecks=0,rotationChecks=0,liftChecks=0,reverseChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=centralWord(d);
  if(keep!==residues.has(d.map(x=>x%5).join("")))throw Error("central word oracle");memberChecks++;
  if(keep!==centralWord([...d.slice(1),d[0]]))throw Error("central word rotation");rotationChecks++;
  // Each one-coordinate residue lift must preserve membership.
  for(let i=0;i<5;i++){const q=d.slice();q[i]=(q[i]+5)%10;if(keep!==centralWord(q))throw Error("central word lift");liftChecks++}
  if(keep!==centralWord([...d].reverse()))throw Error("central word reversal");reverseChecks++;
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==residues.size*32||K===0||K===100000)throw Error("central word census");
 return {mask,K,residueCount:residues.size,memberChecks,rotationChecks,liftChecks,reverseChecks};
}
const centralVerified=verifyCentralWord();
if(centralVerified.K!==832||centralVerified.residueCount!==26||centralVerified.memberChecks!==100000||centralVerified.rotationChecks!==100000||centralVerified.liftChecks!==500000||centralVerified.reverseChecks!==100000)throw Error("central word frozen census");
const centralExpanded=cycle23Audit(hardRules,centralVerified);
const centralConditional=conditionalNovelty(hardRules,centralVerified.mask,100000);
const centralReplacement=boundedReplacement(hardRules,{id:"V410_014",mask:centralVerified.mask},100000);
if(hardRules.length!==87||centralConditional.targetMinErrors!==centralExpanded.minErrors||
 centralConditional.qualified!==centralExpanded.nonemptyAtMost100.length||
 centralReplacement.two.loss<centralExpanded.minErrors||
 centralConditional.qualifying.some(r=>!centralExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("central word cross-audit");
const {mask:centralMask,...centralCounts}=centralVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_014",rule:"SL2(F5) central matrix word",...centralCounts,maskSha256:digest(centralMask),centralExpanded,centralConditional:{...centralConditional,qualifying:centralConditional.qualifying.map(({witness,...row})=>row)},centralReplacement,decision:"research-only pending full inventory and cross-platform review"}));

/** V4.1 incremental research asset registration; frozen 87-rule baseline is not changed. */
const assetTest=testCentralMatrixAsset(centralMatrixKeep,compileCentralMatrixMask);
const assetMask=compileCentralMatrixMask();
const currentAssetManifest=catalog.researchAssetExtensions;
const assetManifest=currentAssetManifest.slice(0,14); // historical frozen roster
if(currentAssetManifest.length!==19||new Set(currentAssetManifest.map(x=>x.id)).size!==19||catalog.knownStaticConfigurations!==106||catalog.staticScope.researchAssetExtensions!==19||!Array.isArray(assetManifest)||assetManifest.length!==14||Object.entries(centralMatrixAsset).some(([k,v])=>assetManifest[0][k]!==v)||assetManifest[0].module!=="central_matrix_word_asset_v4041.mjs"||assetManifest[0].acceptance!=="REGISTERED_RESEARCH_CI_PENDING")throw Error("asset manifest drift");
if(assetTest.checks!==100000||assetTest.rejected!==9||assetTest.K!==centralMatrixAsset.K||digest(assetMask)!==centralMatrixAsset.maskSha256||!assetMask.every((v,i)=>v===centralVerified.mask[i]))throw Error("asset frozen parity");
const frozenBefore=hardRules.map(r=>({id:r.id,sha:digest(r.mask)}));
const assetRegistry=createRegistry(100000);
for(const r of hardRules)assetRegistry.register(r.id,r.mask);
const assetRow=assetRegistry.register(centralMatrixAsset.id,assetMask);
if(assetRow.K!==832||assetRow.degenerate||assetRow.matches.length)throw Error("asset registry novelty drift");
const deltaPairs=hardRules.map(r=>assetRegistry.pair(centralMatrixAsset.id,r.id));
for(let i=0;i<deltaPairs.length;i++){
 const x=deltaPairs[i],y=centralExpanded.pairs[i];
 if(hardRules[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither)throw Error("incremental pair parity");
}
if(hardRules.length!==87||scoreActual.namedRules!==87||deltaPairs.length!==87||frozenBefore.some((r,i)=>r.id!==hardRules[i].id||r.sha!==digest(hardRules[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error("baseline changed");
const copy=assetRegistry.get(centralMatrixAsset.id);copy[0]^=255;
if(digest(assetRegistry.get(centralMatrixAsset.id))!==centralMatrixAsset.maskSha256)throw Error("registry aliasing");
let duplicateRejected=false;try{assetRegistry.register(centralMatrixAsset.id,assetMask)}catch{duplicateRejected=true}
if(!duplicateRejected)throw Error("duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:centralMatrixAsset.id,version:centralMatrixAsset.version,assetTest,maskSha256:centralMatrixAsset.maskSha256,baselineConfigurations:87,registeredResearchConfigurations:88,deltaPairs:87,baselineFingerprintsUnchanged:true,duplicateRejected,scope:"research-only; no default execution or scoring change"}));

/** V4.1 candidate 015: binary matroid circuit, INTERNAL/AI_AUTHORED.
 * Interpret the five decimal digits as four-bit vectors over F2.
 * Keep iff their rank is 4 and their XOR is zero: a minimal dependent 5-set.
 * Fixed definition, no threshold selection, no historical inputs.
 * Hypothesis: a binary linear dependence structure contributes at least one
 * strict two-rule intersection of size 1..100 with positive conditional
 * Boolean loss against all 88 registered research configurations.
 * Independent oracle: enumerate four increasing nonzero digits, derive the
 * fifth by XOR, require it to be larger and <=9; each support has 5! orders.
 * The complement argument proves no proper nonempty dependent subset.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; earliest full original gap.
 */
function binaryCircuit(d){
 const pivots=[0,0,0,0];let rank=0,total=0;
 for(const x of d){
  total^=x;let v=x;
  for(let k=3;k>=0;k--)if(v&(1<<k)){
   if(pivots[k])v^=pivots[k];else{pivots[k]=v;rank++;break}
  }
 }
 return rank===4&&total===0;
}
function verifyBinaryCircuit(){
 // Independent construction: distinct nonzero digits, XOR-zero five-set.
 // A proper zero-XOR subset would have itself or its complement of size <=2,
 // impossible with distinct nonzero vectors. Thus each such set is a circuit.
 const supports=new Set();
 for(let a=1;a<=9;a++)for(let b=a+1;b<=9;b++)for(let c=b+1;c<=9;c++)for(let d=c+1;d<=9;d++){
  const e=a^b^c^d;
  if(e>d&&e<=9)supports.add([a,b,c,d,e].join(""));
 }
 const mask=new Uint8Array(12500);let K=0,memberChecks=0,swapChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=binaryCircuit(d);
  if(keep!==supports.has([...d].sort((a,b)=>a-b).join("")))throw Error("binary circuit oracle");
  memberChecks++;
  for(let i=0;i<4;i++){
   const q=d.slice();[q[i],q[i+1]]=[q[i+1],q[i]];
   if(keep!==binaryCircuit(q))throw Error("binary circuit permutation");
   swapChecks++;
  }
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==supports.size*120||K===0||K===100000)throw Error("binary circuit census");
 return {mask,K,supportCount:supports.size,memberChecks,swapChecks};
}
const binaryCircuitVerified=verifyBinaryCircuit();
if(binaryCircuitVerified.K!==480||binaryCircuitVerified.supportCount!==4||
 binaryCircuitVerified.memberChecks!==100000||binaryCircuitVerified.swapChecks!==400000)throw Error("binary circuit frozen census");
const research88=[...hardRules,{id:centralMatrixAsset.id,mask:assetMask,family:centralMatrixAsset.family}];
if(research88.length!==88||research88.some(r=>r.id==="V410_015")||new Set(research88.map(r=>r.id)).size!==88)throw Error("candidate 015 reference scope");
const binaryCircuitExpanded=cycle23Audit(research88,binaryCircuitVerified);
const binaryCircuitConditional=conditionalNovelty(research88,binaryCircuitVerified.mask,100000);
const binaryCircuitReplacement=boundedReplacement(research88,{id:"V410_015",mask:binaryCircuitVerified.mask},100000);
if(binaryCircuitConditional.targetMinErrors!==binaryCircuitExpanded.minErrors||
 binaryCircuitConditional.qualified!==binaryCircuitExpanded.nonemptyAtMost100.length||
 binaryCircuitReplacement.pairs!==3828||binaryCircuitReplacement.two.loss<binaryCircuitExpanded.minErrors||
 binaryCircuitConditional.qualifying.some(r=>!binaryCircuitExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("binary circuit expanded cross-audit");
const {mask:binaryCircuitMask,...binaryCircuitCounts}=binaryCircuitVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_015",rule:"binary matroid five-element circuit",...binaryCircuitCounts,maskSha256:digest(binaryCircuitMask),binaryCircuitExpanded,binaryCircuitConditional:{...binaryCircuitConditional,qualifying:binaryCircuitConditional.qualifying.map(({witness,...row})=>row)},binaryCircuitReplacement,decision:"research-only pending full inventory and cross-platform review"}));

/** V4.1 candidate 016: ordered full binary prefix-tree depth structure.
 * INTERNAL/AI_AUTHORED. Map digit x to leaf depth 1+(x mod 5).
 * Keep iff the ordered depths describe the left-to-right leaves of a full
 * binary tree. Sequential dyadic interval alignment and exact coverage
 * provide the direct rule; recursive Catalan grammar is the independent oracle.
 * Fixed definition and modulus before inventory evaluation; no tuning.
 * Hypothesis: ordered dyadic structure yields a strict intersection of
 * size 1..100 with positive conditional Boolean loss against all 88 research masks.
 * Negative control: Kraft equality without dyadic alignment is insufficient.
 * No historical inputs or automatic registration; preserve negative results.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; earliest full original gap.
 */
function orderedPrefixTree(d){
 let cursor=0;
 for(const x of d){
  const depth=x%5+1,width=1<<(5-depth);
  if(cursor%width!==0||cursor+width>32)return false;
  cursor+=width;
 }
 return cursor===32;
}
function verifyOrderedPrefixTree(){
 function words(n){
  if(n===1)return [[0]];
  const out=[];
  for(let k=1;k<n;k++)for(const left of words(k))for(const right of words(n-k))out.push([...left,...right].map(x=>x+1));
  return out;
 }
 const shapes=words(5),oracle=new Set(shapes.map(x=>x.map(v=>v-1).join("")));
 if(shapes.length!==14||oracle.size!==14||shapes.some(x=>x.some(v=>v<1||v>4)))throw Error("prefix tree grammar census");
 const mask=new Uint8Array(12500);let K=0,memberChecks=0,reverseChecks=0,liftChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=orderedPrefixTree(d);
  if(keep!==oracle.has(d.map(x=>x%5).join("")))throw Error("prefix tree grammar parity");memberChecks++;
  if(keep!==orderedPrefixTree([...d].reverse()))throw Error("prefix tree reflection");reverseChecks++;
  for(let i=0;i<5;i++){const q=d.slice();q[i]=(q[i]+5)%10;if(keep!==orderedPrefixTree(q))throw Error("prefix tree lift");liftChecks++}
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==14*32||memberChecks!==100000||reverseChecks!==100000||liftChecks!==500000)throw Error("prefix tree full domain census");
 // Initial negative-control fixture had incorrect Kraft mass; corrected before commit.
 const bad=[2,1,1,1,2],good=[2,2,1,1,1];
 if(bad.reduce((s,x)=>s+(1<<(4-x)),0)!==32||orderedPrefixTree(bad)||!orderedPrefixTree(good))throw Error("ordered Kraft negative control");
 return {mask,K,shapeCount:oracle.size,memberChecks,reverseChecks,liftChecks,negativeControls:1};
}
const prefixTreeVerified=verifyOrderedPrefixTree();
const prefixTreeExpanded=cycle23Audit(research88,prefixTreeVerified);
const prefixTreeConditional=conditionalNovelty(research88,prefixTreeVerified.mask,100000);
const prefixTreeReplacement=boundedReplacement(research88,{id:"V410_016",mask:prefixTreeVerified.mask},100000);
if(research88.length!==88||prefixTreeConditional.targetMinErrors!==prefixTreeExpanded.minErrors||
 prefixTreeConditional.qualified!==prefixTreeExpanded.nonemptyAtMost100.length||
 prefixTreeReplacement.pairs!==3828||prefixTreeReplacement.two.loss<prefixTreeExpanded.minErrors||
 prefixTreeConditional.qualifying.some(r=>!prefixTreeExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("prefix tree expanded cross-audit");
const {mask:prefixTreeMask,...prefixTreeCounts}=prefixTreeVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_016",rule:"ordered complete binary prefix-tree leaf depths",...prefixTreeCounts,maskSha256:digest(prefixTreeMask),prefixTreeExpanded,prefixTreeConditional:{...prefixTreeConditional,qualifying:prefixTreeConditional.qualifying.map(({witness,...row})=>row)},prefixTreeReplacement,decision:"research-only pending full inventory and cross-platform review"}));

/** Incremental research asset 016: preserve all 88 predecessor masks and the default 87 baseline. */
const prefixAssetTest=testPrefixTreeAsset(prefixTreeKeep,compilePrefixTreeMask);
const prefixAssetMask=compilePrefixTreeMask();
const prefixEntry=assetManifest[1];
if(Object.entries(prefixTreeAsset).some(([k,v])=>prefixEntry[k]!==v)||prefixEntry.module!=="ordered_prefix_tree_asset_v4046.mjs"||
 prefixEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("prefix asset manifest drift");
if(prefixAssetTest.checks!==100000||prefixAssetTest.rejected!==9||prefixAssetTest.shapeCount!==14||
 prefixAssetTest.K!==prefixTreeAsset.K||digest(prefixAssetMask)!==prefixTreeAsset.maskSha256||
 !prefixAssetMask.every((v,i)=>v===prefixTreeVerified.mask[i]))throw Error("prefix asset frozen parity");
const prefixBefore=research88.map(r=>({id:r.id,sha:digest(r.mask)}));
if(prefixBefore.some((r,i)=>r.id!==research88[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior registration drift");
const prefixRow=assetRegistry.register(prefixTreeAsset.id,prefixAssetMask);
if(prefixRow.K!==448||prefixRow.degenerate||prefixRow.matches.length)throw Error("prefix asset registry novelty drift");
const prefixPairs=research88.map(r=>assetRegistry.pair(prefixTreeAsset.id,r.id));
for(let i=0;i<prefixPairs.length;i++){
 const x=prefixPairs[i],y=prefixTreeExpanded.pairs[i];
 if(research88[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither)throw Error("prefix incremental pair parity");
}
const research89=[...research88,{id:prefixTreeAsset.id,mask:prefixAssetMask,family:prefixTreeAsset.family}];
if(research89.length!==89||new Set(research89.map(r=>r.id)).size!==89||prefixPairs.length!==88||
 prefixBefore.some((r,i)=>r.id!==research89[i].id||r.sha!==digest(research89[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("prefix baseline changed");
const prefixCopy=assetRegistry.get(prefixTreeAsset.id);prefixCopy[0]^=255;
if(digest(assetRegistry.get(prefixTreeAsset.id))!==prefixTreeAsset.maskSha256)throw Error("prefix registry aliasing");
let prefixDuplicateRejected=false;try{assetRegistry.register(prefixTreeAsset.id,prefixAssetMask)}catch{prefixDuplicateRejected=true}
if(!prefixDuplicateRejected)throw Error("prefix duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:prefixTreeAsset.id,version:prefixTreeAsset.version,prefixAssetTest,maskSha256:prefixTreeAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:88,registeredResearchConfigurations:89,deltaPairs:88,priorFingerprintsUnchanged:true,prefixDuplicateRejected,scope:"research-only; no default execution or scoring change"}));

/** V4.1 candidate 017: primitive lower Newton-polygon chain.
 * INTERNAL/AI_AUTHORED. On the five integer points (i,d_i), keep iff
 * the lower convex hull has exactly three maximal edges and each edge
 * is lattice-primitive, gcd(horizontal span, absolute rise)=1.
 * Fixed geometry before reference-mask evaluation. No parameter search.
 * Independent oracle enumerates maximal supporting contact intervals;
 * horizontal spans necessarily partition four as 1+1+2.
 * Hypothesis: positive conditional Boolean loss on a strict nonempty
 * intersection of size <=100 with a reference among all 89 research masks.
 * Reflection and in-domain integer affine shears preserve the predicate.
 * No historical inputs, scoring change or automatic promotion.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md; earliest full original gap.
 */
function primitiveNewtonChain(d){
 const hull=[];
 const cross=(a,b,c)=>(b-a)*(d[c]-d[a])-(c-a)*(d[b]-d[a]);
 for(let i=0;i<5;i++){
  while(hull.length>=2&&cross(hull.at(-2),hull.at(-1),i)<=0)hull.pop();
  hull.push(i);
 }
 if(hull.length!==4)return false;
 const gcd=(a,b)=>b===0?a:gcd(b,a%b);
 for(let j=1;j<hull.length;j++){
  const a=hull[j-1],b=hull[j];
  if(gcd(b-a,Math.abs(d[b]-d[a]))!==1)return false;
 }
 return true;
}
function verifyPrimitiveNewtonChain(){
 // Independent supporting-line enumeration: maximal contact interval for each line.
 function oracle(d){
  const edges=[];
  for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){
   let support=true,first=5,last=-1;
   for(let k=0;k<5;k++){
    const s=(b-a)*(d[k]-d[a])-(d[b]-d[a])*(k-a);
    if(s<0){support=false;break}
    if(s===0){first=Math.min(first,k);last=Math.max(last,k)}
   }
   if(support&&first===a&&last===b)edges.push([a,b]);
  }
  // Four horizontal steps partitioned into three positive edge lengths imply {1,1,2}.
  return edges.length===3&&edges.every(([a,b])=>b-a===1||(b-a===2&&Math.abs(d[b]-d[a])%2===1));
 }
 const mask=new Uint8Array(12500);
 let K=0,memberChecks=0,reflectionChecks=0,affineChecks=0;
 if(!primitiveNewtonChain([4,2,9,1,4])||primitiveNewtonChain([0,0,0,0,0])||
    primitiveNewtonChain([4,2,9,2,4])||primitiveNewtonChain([3,1,0,1,4]))throw Error("Newton control");
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=primitiveNewtonChain(d);
  if(keep!==oracle(d))throw Error("Newton supporting-line oracle");
  memberChecks++;
  if(keep!==primitiveNewtonChain([...d].reverse()))throw Error("Newton reflection");
  reflectionChecks++;
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const q=d.map((x,i)=>x+a+b*i);
   if(q.every(x=>x>=0&&x<=9)){
    if(keep!==primitiveNewtonChain(q))throw Error("Newton affine shear");
    affineChecks++;
   }
  }
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K===0||K===100000)throw Error("Newton census");
 return {mask,K,memberChecks,reflectionChecks,affineChecks,controls:4};
}
const newtonVerified=verifyPrimitiveNewtonChain();
if(newtonVerified.K!==12272||newtonVerified.memberChecks!==100000||
 newtonVerified.reflectionChecks!==100000||newtonVerified.affineChecks!==178578||newtonVerified.controls!==4)throw Error("Newton frozen census");
if(research89.length!==89||new Set(research89.map(r=>r.id)).size!==89||research89.some(r=>r.id==="V410_017"))throw Error("candidate 017 reference scope");
const newtonExpanded=cycle23Audit(research89,newtonVerified);
const newtonConditional=conditionalNovelty(research89,newtonVerified.mask,100000);
const newtonReplacement=boundedReplacement(research89,{id:"V410_017",mask:newtonVerified.mask},100000);
if(newtonConditional.targetMinErrors!==newtonExpanded.minErrors||
 newtonConditional.qualified!==newtonExpanded.nonemptyAtMost100.length||
 newtonReplacement.pairs!==3916||newtonReplacement.two.loss<newtonExpanded.minErrors||
 newtonConditional.qualifying.some(r=>!newtonExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("Newton expanded cross-audit");
const {mask:newtonMask,...newtonCounts}=newtonVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_017",rule:"primitive lower Newton-polygon chain",...newtonCounts,maskSha256:digest(newtonMask),newtonExpanded,newtonConditional:{...newtonConditional,qualifying:newtonConditional.qualifying.map(({witness,...row})=>row)},newtonReplacement,decision:"research-only pending full inventory and cross-platform review"}));

/** V4.1 candidate 018: ordered edge-coded five-vertex simple cycle.
 * INTERNAL/AI_AUTHORED. Lexicographically label the ten undirected edges of
 * K5 by digits 0..9. Keep iff the five edges, in the given cyclic order,
 * traverse a simple closed cycle visiting every vertex exactly once.
 * Fixed labeling and condition before reference-mask evaluation.
 * Direct rule uses incident-vertex bit intersections; independent oracle
 * generates ordered vertex permutations, ranks each unordered pair.
 * Hypothesis: at least one strict two-rule intersection 1..100 has positive
 * conditional Boolean loss against all 89 registered research configurations.
 * No parameter sweep, historical inputs, default change or promotion.
 * MCAR requirement IDs PL5-R1/R2; see MCAR2_PL5_CHARTER_STATE_20261202.md.
 */
function orderedEdgeCycle(d){
 const edge=[3,5,9,17,6,10,18,12,20,24];
 let vertices=0;
 for(let i=0;i<5;i++){
  const v=edge[d[i]]&edge[d[(i+1)%5]];
  if(!v||(v&(v-1))||(vertices&v))return false;
  vertices|=v;
 }
 return vertices===31;
}
function verifyOrderedEdgeCycle(){
 const words=new Set();
 function build(p,remaining){
  if(!remaining.length){
   const word=p.map((a,i)=>{const b=p[(i+1)%5],u=Math.min(a,b),v=Math.max(a,b);return u*(9-u)/2+v-u-1}).join("");
   words.add(word);return;
  }
  for(const v of remaining)build([...p,v],remaining.filter(w=>w!==v));
 }
 build([],[0,1,2,3,4]);
 if(words.size!==120)throw Error("edge cycle oracle census");
 const mask=new Uint8Array(12500);
 let K=0,memberChecks=0,rotationChecks=0,reverseChecks=0;
 const controls=[[0,4,7,9,3],[0,4,7,9,2],[0,1,2,3,0],[0,0,0,0,0]];
 if(!orderedEdgeCycle(controls[0])||controls.slice(1).some(orderedEdgeCycle))throw Error("edge cycle controls");
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),d=s.split("").map(Number),keep=orderedEdgeCycle(d);
  if(keep!==words.has(s))throw Error("edge cycle oracle");memberChecks++;
  if(keep!==orderedEdgeCycle([...d.slice(1),d[0]]))throw Error("edge cycle rotation");rotationChecks++;
  if(keep!==orderedEdgeCycle([...d].reverse()))throw Error("edge cycle reversal");reverseChecks++;
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==120||memberChecks!==100000||rotationChecks!==100000||reverseChecks!==100000)throw Error("edge cycle frozen census");
 return {mask,K,memberChecks,rotationChecks,reverseChecks,controls:controls.length};
}
const edgeCycleVerified=verifyOrderedEdgeCycle();
if(research89.length!==89||new Set(research89.map(r=>r.id)).size!==89||research89.some(r=>r.id==="V410_018"))throw Error("candidate 018 reference scope");
const edgeCycleExpanded=cycle23Audit(research89,edgeCycleVerified);
const edgeCycleConditional=conditionalNovelty(research89,edgeCycleVerified.mask,100000);
const edgeCycleReplacement=boundedReplacement(research89,{id:"V410_018",mask:edgeCycleVerified.mask},100000);
if(edgeCycleConditional.targetMinErrors!==edgeCycleExpanded.minErrors||
 edgeCycleConditional.qualified!==edgeCycleExpanded.nonemptyAtMost100.length||
 edgeCycleReplacement.pairs!==3916||edgeCycleReplacement.two.loss<edgeCycleExpanded.minErrors||
 edgeCycleConditional.qualifying.some(r=>!edgeCycleExpanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("edge cycle expanded cross-audit");
const {mask:edgeCycleMask,...edgeCycleCounts}=edgeCycleVerified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_018",rule:"ordered edge-coded simple five-vertex cycle",...edgeCycleCounts,maskSha256:digest(edgeCycleMask),edgeCycleExpanded,edgeCycleConditional:{...edgeCycleConditional,qualifying:edgeCycleConditional.qualifying.map(({witness,...row})=>row)},edgeCycleReplacement,decision:"research-only pending full inventory and cross-platform review"}));

/** Incremental research asset 018: preserve all 89 predecessor masks and default 87. */
const edgeAssetTest=testEdgeCycleAsset(edgeCycleKeep,compileEdgeCycleMask);
const edgeAssetMask=compileEdgeCycleMask();
const edgeEntry=assetManifest[2];
if(Object.entries(edgeCycleAsset).some(([k,v])=>edgeEntry[k]!==v)||edgeEntry.module!=="ordered_edge_cycle_asset_v4048.mjs"||
 edgeEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("edge asset manifest drift");
if(edgeAssetTest.checks!==100000||edgeAssetTest.rejected!==9||edgeAssetTest.oracleWords!==120||
 edgeAssetTest.controls!==4||edgeAssetTest.K!==edgeCycleAsset.K||digest(edgeAssetMask)!==edgeCycleAsset.maskSha256||
 !edgeAssetMask.every((v,i)=>v===edgeCycleVerified.mask[i]))throw Error("edge asset frozen parity");
const edgeBefore=research89.map(r=>({id:r.id,sha:digest(r.mask)}));
if(edgeBefore.some((r,i)=>r.id!==research89[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior edge registration drift");
const edgeRow=assetRegistry.register(edgeCycleAsset.id,edgeAssetMask);
if(edgeRow.K!==120||edgeRow.degenerate||edgeRow.matches.length)throw Error("edge asset registry novelty drift");
const edgePairs=research89.map(r=>assetRegistry.pair(edgeCycleAsset.id,r.id));
for(let i=0;i<edgePairs.length;i++){
 const x=edgePairs[i],y=edgeCycleExpanded.pairs[i];
 if(research89[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
 x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("edge incremental pair parity");
}
const research90=[...research89,{id:edgeCycleAsset.id,mask:edgeAssetMask,family:edgeCycleAsset.family}];
if(research90.length!==90||new Set(research90.map(r=>r.id)).size!==90||edgePairs.length!==89||
 edgeBefore.some((r,i)=>r.id!==research90[i].id||r.sha!==digest(research90[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("edge baseline changed");
const edgeCopy=assetRegistry.get(edgeCycleAsset.id);edgeCopy[0]^=255;
if(digest(assetRegistry.get(edgeCycleAsset.id))!==edgeCycleAsset.maskSha256)throw Error("edge registry aliasing");
let edgeDuplicateRejected=false;try{assetRegistry.register(edgeCycleAsset.id,edgeAssetMask)}catch{edgeDuplicateRejected=true}
if(!edgeDuplicateRejected)throw Error("edge duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:edgeCycleAsset.id,version:edgeCycleAsset.version,edgeAssetTest,maskSha256:edgeCycleAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:89,registeredResearchConfigurations:90,deltaPairs:89,priorFingerprintsUnchanged:true,edgeDuplicateRejected,scope:"research-only; no default execution or scoring change"}));

/** V4.1 candidate 019: unique labelled degree-vector realization.
 * INTERNAL/AI_AUTHORED; MCAR 2.0 PL5-R1/R2.
 * Frozen rule: interpret digits as degrees of five labelled vertices.
 * Keep iff repeated deletion of a zero-degree or universal vertex
 * reduces the degree list to empty (subtract one after universal deletion).
 * Independent oracle counts realizations by enumerating every simple
 * undirected labelled graph on five vertices (2^10 edge subsets).
 * This is a finite-domain application of classical threshold-graph
 * structure, not a new theorem or an originality claim (N0).
 * Unlike 018 edge traversal and 013 functional graph depth, this is
 * a degree-vector feasibility/uniqueness predicate invariant under
 * vertex relabelling. Semantic distinctness is NOT assumed.
 * Hypothesis: a strict intersection with one of 90 existing masks,
 * 1<=K<=100, has positive conditional minimum Boolean disagreement.
 * Failure: no such intersection, any independent membership mismatch,
 * or inconsistent cross-platform evidence. No tuning or automatic promotion.
 * Fixed scope: 100000 words, 1024 graph subsets, one candidate,
 * existing CI budget, no historical inputs, scoring or default changes.
 */
function uniqueDegree019(d){
 if(d.length!==5||d.some(x=>!Number.isInteger(x)||x<0||x>4))return false;
 let a=[...d].sort((x,y)=>x-y);
 while(a.length){
  if(a[0]===0)a.shift();
  else if(a.at(-1)===a.length-1){a.pop();a=a.map(x=>x-1)}
  else return false;
 }
 return true;
}
function verifyUniqueDegree019(){
 const edges=[],counts=new Map();
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
 for(let m=0;m<1024;m++){
  const d=[0,0,0,0,0];
  for(let k=0;k<10;k++)if((m>>k)&1){const [i,j]=edges[k];d[i]++;d[j]++}
  const s=d.join("");
  counts.set(s,(counts.get(s)||0)+1);
 }
 if(edges.length!==10||[...counts.values()].reduce((a,b)=>a+b,0)!==1024)throw Error("degree oracle graph census");
 const controls=[["00000",1],["44444",1],["11110",3],["22222",12],["55555",0]];
 for(const [s,c] of controls)if((counts.get(s)||0)!==c||uniqueDegree019(s.split("").map(Number))!==(c===1))throw Error("degree controls");
 const mask=new Uint8Array(12500);
 let K=0,memberChecks=0,rotationChecks=0,complementChecks=0,realizable=0,ambiguous=0;
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),d=s.split("").map(Number),keep=uniqueDegree019(d),c=counts.get(s)||0;
  if(keep!==(c===1))throw Error("degree independent realization oracle");
  memberChecks++;
  if(keep!==uniqueDegree019([d[4],...d.slice(0,4)]))throw Error("degree relabelling");
  rotationChecks++;
  if(d.every(x=>x<=4)){
   if(keep!==uniqueDegree019(d.map(x=>4-x)))throw Error("degree graph complement");
   complementChecks++;
  }
  if(c>0)realizable++;
  if(c>1)ambiguous++;
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(K!==332||realizable!==533||ambiguous!==201||memberChecks!==100000||
 rotationChecks!==100000||complementChecks!==3125||realizable!==K+ambiguous)throw Error("degree frozen census");
 return {mask,K,memberChecks,rotationChecks,complementChecks,realizable,ambiguous,graphSubsets:1024,controls:controls.length};
}

const degree019Verified=verifyUniqueDegree019();
if(research90.length!==90||new Set(research90.map(r=>r.id)).size!==90||research90.some(r=>r.id==="V410_019"))throw Error("candidate 019 reference scope");
const degree019Expanded=cycle23Audit(research90,degree019Verified);
const degree019Conditional=conditionalNovelty(research90,degree019Verified.mask,100000);
const degree019Replacement=boundedReplacement(research90,{id:"V410_019",mask:degree019Verified.mask},100000);
if(degree019Conditional.targetMinErrors!==degree019Expanded.minErrors||
 degree019Conditional.qualified!==degree019Expanded.nonemptyAtMost100.length||
 degree019Replacement.pairs!==4005||degree019Replacement.two.loss<degree019Expanded.minErrors||
 degree019Conditional.qualifying.some(r=>!degree019Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("degree expanded cross-audit");
const {mask:degree019Mask,...degree019Counts}=degree019Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_019",rule:"unique labelled degree-vector realization",...degree019Counts,maskSha256:digest(degree019Mask),degree019Expanded,degree019Conditional:{...degree019Conditional,qualifying:degree019Conditional.qualifying.map(({witness,...row})=>row)},degree019Replacement,decision:"research-only pending full inventory and cross-platform review"}));


/** V4.1 candidate 020: symmetric numerical semigroup with multiplicity six.
 * INTERNAL/AI_AUTHORED; MCAR 2.0 PL5-R1/R2.
 * Fixed five positive Kunz coordinates x_i (1..9), i=1..5.
 * Apéry representatives w_i=6*x_i+i, w_0=0. Require closure of
 * the represented residue tails and Frobenius number F=2*g-1,
 * g=sum(x_i). Classical finite-domain structure, no new theorem (N0).
 * Independent oracle generates reachable integers from 6 and the five
 * representatives, compares membership of each residue tail and then
 * checks complementary membership of n and F-n directly.
 * Unlike the polynomial factorization, dyadic prefix tree, graph
 * degree-vector and lattice geometry filters, this uses additive monoids.
 * Semantic independence is not assumed.
 * Frozen hypothesis: at least one strict two-rule intersection of size
 * 1..100 with the 90 registered research configurations has positive
 * conditional minimum Boolean loss. Reject promotion on failure or
 * inconsistent cross-platform evidence. One candidate, no parameter
 * sweep, no historical inputs, unchanged existing CI budget and defaults.
 * Origin: PROJECT_ORIGIN_CALIBRATION_20261201.md and MCAR2 charter;
 * earliest complete original remains unavailable; previous 019 rejected.
 */
function symmetricSemigroup020(d){
 if(d.length!==5||d.some(x=>!Number.isInteger(x)||x<1||x>9))return false;
 const w=[0,...d.map((x,i)=>6*x+i+1)];
 for(let i=1;i<=5;i++)for(let j=1;j<=5;j++)if(w[i]+w[j]<w[(i+j)%6])return false;
 return Math.max(...w)-6===2*d.reduce((s,x)=>s+x,0)-1;
}
function verifySymmetricSemigroup020(){
 function oracle(d){
  if(d.some(x=>x===0))return false;
  const generators=[6,...d.map((x,i)=>6*x+i+1)];
  const max=Math.max(...generators),reachable=new Uint8Array(max+1);
  reachable[0]=1;
  for(let n=0;n<=max;n++)if(reachable[n])for(const a of generators)if(n+a<=max)reachable[n+a]=1;
  // All larger integers are in the proposed residue tails and the generated monoid.
  for(let n=0;n<=max;n++){
   const r=n%6,expected=r===0||Math.floor(n/6)>=d[r-1];
   if(Boolean(reachable[n])!==expected)return false;
  }
  let f=max;
  while(reachable[f])f--;
  for(let n=0;n<=f;n++)if(reachable[n]+reachable[f-n]!==1)return false;
  return true;
 }
 const controls=[["12345",true],["97531",true],["11111",false],["00000",false],["91111",false]];
 for(const [s,expected] of controls){
  const d=s.split("").map(Number);
  if(symmetricSemigroup020(d)!==expected||oracle(d)!==expected)throw Error("semigroup controls");
 }
 const mask=new Uint8Array(12500);
 let K=0,memberChecks=0,positiveCoordinates=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),keep=symmetricSemigroup020(d);
  if(keep!==oracle(d))throw Error("semigroup independent reachability oracle");
  memberChecks++;
  if(d.every(x=>x>0))positiveCoordinates++;
  if(keep){mask[n>>3]|=1<<(n&7);K++}
 }
 if(memberChecks!==100000||positiveCoordinates!==59049||K===0||K===100000)throw Error("semigroup full domain census");
 return {mask,K,memberChecks,positiveCoordinates,controls:controls.length};
}

const semigroup020Verified=verifySymmetricSemigroup020();
if(semigroup020Verified.K!==286||research90.length!==90||new Set(research90.map(r=>r.id)).size!==90||research90.some(r=>r.id==="V410_020"))throw Error("candidate 020 reference scope or census");
const semigroup020Expanded=cycle23Audit(research90,semigroup020Verified);
const semigroup020Conditional=conditionalNovelty(research90,semigroup020Verified.mask,100000);
const semigroup020Replacement=boundedReplacement(research90,{id:"V410_020",mask:semigroup020Verified.mask},100000);
if(semigroup020Conditional.targetMinErrors!==semigroup020Expanded.minErrors||
 semigroup020Conditional.qualified!==semigroup020Expanded.nonemptyAtMost100.length||
 semigroup020Replacement.pairs!==4005||semigroup020Replacement.two.loss<semigroup020Expanded.minErrors||
 semigroup020Conditional.qualifying.some(r=>!semigroup020Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("semigroup expanded cross-audit");
const {mask:semigroup020Mask,...semigroup020Counts}=semigroup020Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_020",rule:"symmetric numerical semigroup multiplicity six",...semigroup020Counts,maskSha256:digest(semigroup020Mask),semigroup020Expanded,semigroup020Conditional:{...semigroup020Conditional,qualifying:semigroup020Conditional.qualifying.map(({witness,...row})=>row)},semigroup020Replacement,decision:"research-only pending full inventory and cross-platform review"}));

/** Incremental research asset 020: preserve all 90 predecessor masks and default 87. */
const semigroupAssetTest=testSemigroupAsset(semigroupKeep,compileSemigroupMask);
const semigroupAssetMask=compileSemigroupMask();
const semigroupEntry=assetManifest[3];
if(Object.entries(semigroupAsset).some(([k,v])=>semigroupEntry[k]!==v)||semigroupEntry.module!=="symmetric_semigroup_asset_v4050.mjs"||
 semigroupEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("semigroup asset manifest drift");
if(semigroupAssetTest.checks!==100000||semigroupAssetTest.rejected!==9||semigroupAssetTest.positiveCoordinates!==59049||
 semigroupAssetTest.controls!==5||semigroupAssetTest.K!==semigroupAsset.K||digest(semigroupAssetMask)!==semigroupAsset.maskSha256||
 !semigroupAssetMask.every((v,i)=>v===semigroup020Verified.mask[i]))throw Error("semigroup asset frozen parity");
const semigroupBefore=research90.map(r=>({id:r.id,sha:digest(r.mask)}));
if(semigroupBefore.some((r,i)=>r.id!==research90[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior semigroup registration drift");
const semigroupRow=assetRegistry.register(semigroupAsset.id,semigroupAssetMask);
if(semigroupRow.K!==286||semigroupRow.degenerate||semigroupRow.matches.length)throw Error("semigroup registry novelty drift");
const semigroupPairs=research90.map(r=>assetRegistry.pair(semigroupAsset.id,r.id));
for(let i=0;i<semigroupPairs.length;i++){
 const x=semigroupPairs[i],y=semigroup020Expanded.pairs[i];
 if(research90[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
 x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("semigroup incremental pair parity");
}
const research91=[...research90,{id:semigroupAsset.id,mask:semigroupAssetMask,family:semigroupAsset.family}];
if(research91.length!==91||new Set(research91.map(r=>r.id)).size!==91||semigroupPairs.length!==90||
 semigroupBefore.some((r,i)=>r.id!==research91[i].id||r.sha!==digest(research91[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("semigroup baseline changed");
const semigroupCopy=assetRegistry.get(semigroupAsset.id);semigroupCopy[0]^=255;
if(digest(assetRegistry.get(semigroupAsset.id))!==semigroupAsset.maskSha256)throw Error("semigroup registry aliasing");
let semigroupDuplicateRejected=false;try{assetRegistry.register(semigroupAsset.id,semigroupAssetMask)}catch{semigroupDuplicateRejected=true}
if(!semigroupDuplicateRejected)throw Error("semigroup duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:semigroupAsset.id,version:semigroupAsset.version,semigroupAssetTest,maskSha256:semigroupAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:90,registeredResearchConfigurations:91,deltaPairs:90,priorFingerprintsUnchanged:true,semigroupDuplicateRejected,scope:"research-only; no default execution or scoring change"}));


/** V4.1 candidate 021: five-core integer partitions, INTERNAL/AI_AUTHORED.
 * PL5-R1/R2, 2026-12-04. Freeze multiplicities d_1..d_5 of parts 1..5.
 * Keep iff no cell hook length is divisible by five. Beta-number
 * closure under subtraction of five is the equivalent abacus test.
 * Distinct from crossing set partitions (001), prefix trees (014)
 * and additive monoids (020): integer partitions with hook constraints.
 * Classical structure application, N0; no new mathematical theorem.
 * Hypothesis: at least one strict two-rule intersection of size 1..100
 * with the 91 existing configurations has positive conditional loss.
 * Otherwise retain negative result; never promote automatically.
 * Existing 5-minute CI budget; one frozen candidate; no parameter sweep,
 * historical window, default or scoring change.
 */
function core021(d){
 const rows=[];for(let s=5;s>=1;s--)for(let k=0;k<d[s-1];k++)rows.push(s);
 const b=new Set(rows.map((s,i)=>s+rows.length-1-i));
 return [...b].every(x=>x<5||b.has(x-5));
}
function hookOracle021(d){
 const heights=Array.from({length:5},(_,i)=>d.slice(i).reduce((a,b)=>a+b,0));
 let i=0;for(let s=5;s>=1;s--)for(let k=0;k<d[s-1];k++,i++)for(let j=1;j<=s;j++)if((s-j+heights[j-1]-i)%5===0)return false;
 return true;
}
function verifyCore021(){
 const controls=[["00000",true],["00001",false],["00010",true],["50000",false],["40000",true]];
 for(const [s,e] of controls){const d=[...s].map(Number);if(core021(d)!==e||hookOracle021(d)!==e)throw Error("core controls")}
 const mask=new Uint8Array(12500);let K=0,memberChecks=0;
 for(let n=0;n<100000;n++){const d=[...String(n).padStart(5,"0")].map(Number),keep=core021(d);
  if(keep!==hookOracle021(d))throw Error("core independent hook oracle");
  if(keep){K++;mask[n>>3]|=1<<(n&7)}memberChecks++;
 }
 if(K!==126||memberChecks!==100000||digest(mask)!=="e1c15a8c469d805e6695519acf9b6370395b04a3bee899daaace69347fed675c")throw Error("core frozen census");
 return {mask,K,memberChecks,controls:controls.length};
}
const core021Verified=verifyCore021();
if(research91.length!==91||new Set(research91.map(r=>r.id)).size!==91||research91.some(r=>r.id==="V410_021"))throw Error("core reference scope");
const core021Expanded=cycle23Audit(research91,core021Verified);
const core021Conditional=conditionalNovelty(research91,core021Verified.mask,100000);
const core021Replacement=boundedReplacement(research91,{id:"V410_021",mask:core021Verified.mask},100000);
if(core021Conditional.targetMinErrors!==core021Expanded.minErrors||
 core021Conditional.qualified!==core021Expanded.nonemptyAtMost100.length||
 core021Replacement.pairs!==4095||core021Replacement.two.loss<core021Expanded.minErrors||
 core021Conditional.qualifying.some(r=>!core021Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("core expanded cross-audit");
const {mask:core021Mask,...core021Counts}=core021Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_021",rule:"five-core integer partition multiplicities",...core021Counts,maskSha256:digest(core021Mask),core021Expanded,core021Conditional:{...core021Conditional,qualifying:core021Conditional.qualifying.map(({witness,...row})=>row)},core021Replacement,decision:"research-only pending full inventory and cross-platform review"}));

/** Incremental research asset 021: preserve all 91 predecessor masks and default 87. */
const coreAssetTest=testCorePartitionAsset(corePartitionKeep,compileCorePartitionMask);
const coreAssetMask=compileCorePartitionMask();
const coreEntry=assetManifest[4];
if(Object.entries(corePartitionAsset).some(([k,v])=>coreEntry[k]!==v)||coreEntry.module!=="core_partition_asset_v4052.mjs"||
 coreEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("core asset manifest drift");
if(coreAssetTest.checks!==100000||coreAssetTest.rejected!==9||coreAssetTest.controls!==5||!coreAssetTest.freshMask||
 coreAssetTest.K!==corePartitionAsset.K||digest(coreAssetMask)!==corePartitionAsset.maskSha256||
 !coreAssetMask.every((v,i)=>v===core021Verified.mask[i]))throw Error("core asset frozen parity");
const coreBefore=research91.map(r=>({id:r.id,sha:digest(r.mask)}));
if(coreBefore.some((r,i)=>r.id!==research91[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior core registration drift");
const coreRow=assetRegistry.register(corePartitionAsset.id,coreAssetMask);
if(coreRow.K!==126||coreRow.degenerate||coreRow.matches.length)throw Error("core asset registry novelty drift");
const corePairs=research91.map(r=>assetRegistry.pair(corePartitionAsset.id,r.id));
for(let i=0;i<corePairs.length;i++){
 const x=corePairs[i],y=core021Expanded.pairs[i];
 if(research91[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
 x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("core incremental pair parity");
}
const research92=[...research91,{id:corePartitionAsset.id,mask:coreAssetMask,family:corePartitionAsset.family}];
if(research92.length!==92||new Set(research92.map(r=>r.id)).size!==92||corePairs.length!==91||
 coreBefore.some((r,i)=>r.id!==research92[i].id||r.sha!==digest(research92[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("core baseline changed");
const coreCopy=assetRegistry.get(corePartitionAsset.id);coreCopy[0]^=255;
if(digest(assetRegistry.get(corePartitionAsset.id))!==corePartitionAsset.maskSha256)throw Error("core registry aliasing");
let coreDuplicateRejected=false;try{assetRegistry.register(corePartitionAsset.id,coreAssetMask)}catch{coreDuplicateRejected=true}
if(!coreDuplicateRejected)throw Error("core duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:corePartitionAsset.id,version:corePartitionAsset.version,coreAssetTest,maskSha256:corePartitionAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:91,registeredResearchConfigurations:92,deltaPairs:91,priorFingerprintsUnchanged:true,coreDuplicateRejected,scope:"research-only; no default execution or scoring change"}));


/** V4.1 candidate 022: exact unit-fraction decomposition, INTERNAL/AI_AUTHORED.
 * PL5-R1/R2; 2026-12-04. Frozen rule: five positive decimal denominators
 * d_i in 1..9, sum_i 1/d_i=1. Zero is rejected. No parameter sweep.
 * Nearest project structure 016: ordered aligned dyadic intervals;
 * 022 uses unrestricted decimal denominators, exact rational sum and
 * permutation invariance, not prefix alignment or modular depth encoding.
 * Classical unit fractions; N0, no mathematical originality claim.
 * Hypothesis: within the 92 frozen reference configurations, at least
 * one strict two-rule intersection with 1<=K<=100 has positive minimum
 * disagreement against all Boolean expressions of the old inventory.
 * Fail closed on member mismatch, census drift or cross-audit disagreement;
 * preserve zero conditional loss as a negative result. No automatic promotion.
 * Existing specialized CI budget; no historical data, default or scoring change.
 * Mission sources: MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, v410_021_asset_acceptance_evidence.json.
 * Prior failure lineage: 013/015/017/019 not promoted, 016 control correction,
 * 020/021 small contributions, intermittent CI timeout; latest parent bitmap
 * workflow 47299707772 cancelled, not treated as successful.
 */
function unitFraction022(d){
 const w=[0,2520,1260,840,630,504,420,360,315,280];
 return d.every(x=>x>0)&&d.reduce((s,x)=>s+w[x],0)===2520;
}
function unitFractionOracle022(d){
 if(d.includes(0))return false;
 const p=d.reduce((a,b)=>a*b,1);
 return d.reduce((s,x)=>s+p/x,0)===p;
}
function verifyUnitFraction022(){
 const controls=[["55555",true],["28888",true],["44888",false],["00000",false],["99999",false]];
 for(const [s,e] of controls){
  const d=[...s].map(Number);
  if(unitFraction022(d)!==e||unitFractionOracle022(d)!==e)throw Error("unit fraction controls");
 }
 const mask=new Uint8Array(12500),counts=new Map();
 let K=0,memberChecks=0;
 for(let n=0;n<100000;n++){
  const d=[...String(n).padStart(5,"0")].map(Number),keep=unitFraction022(d);
  if(keep!==unitFractionOracle022(d))throw Error("unit fraction independent product oracle");
  if(keep){
   K++;mask[n>>3]|=1<<(n&7);
   const key=[...d].sort((a,b)=>a-b).join("");
   counts.set(key,(counts.get(key)||0)+1);
  }
  memberChecks++;
 }
 // Independent local exact rational sorted-multiset construction with
 // permutation expansion established these eight counts and mask digest.
 const expected=[["26999",20],["28888",5],["33999",10],["34688",60],
  ["36666",5],["44488",10],["44666",10],["55555",1]];
 if(K!==121||memberChecks!==100000||counts.size!==expected.length||
  expected.some(([k,v])=>counts.get(k)!==v)||
  digest(mask)!=="da757852084d1e93133994e0c2d40d74f0b6c887a98fd87af268b2e2090b8155")throw Error("unit fraction frozen census");
 return {mask,K,memberChecks,controls:controls.length,multisets:expected};
}
const fraction022Verified=verifyUnitFraction022();
if(research92.length!==92||new Set(research92.map(r=>r.id)).size!==92||
 research92.some(r=>r.id==="V410_022"))throw Error("unit fraction reference scope");
const fraction022Expanded=cycle23Audit(research92,fraction022Verified);
const fraction022Conditional=conditionalNovelty(research92,fraction022Verified.mask,100000);
const fraction022Replacement=boundedReplacement(research92,{id:"V410_022",mask:fraction022Verified.mask},100000);
if(fraction022Conditional.targetMinErrors!==fraction022Expanded.minErrors||
 fraction022Conditional.qualified!==fraction022Expanded.nonemptyAtMost100.length||
 fraction022Replacement.pairs!==4186||fraction022Replacement.two.loss<fraction022Expanded.minErrors||
 fraction022Conditional.qualifying.some(r=>!fraction022Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("unit fraction expanded cross-audit");
const {mask:fraction022Mask,...fraction022Counts}=fraction022Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_022",rule:"exact five-term unit fraction decomposition",...fraction022Counts,maskSha256:digest(fraction022Mask),fraction022Expanded,fraction022Conditional:{...fraction022Conditional,qualifying:fraction022Conditional.qualifying.map(({witness,...row})=>row)},fraction022Replacement,decision:"research-only pending full inventory and cross-platform review"}));

/** Incremental research asset 022: preserve all 92 predecessor masks and default 87. */
const fractionAssetTest=testUnitFractionAsset(unitFractionKeep,compileUnitFractionMask);
const fractionAssetMask=compileUnitFractionMask();
const fractionEntry=assetManifest[5];
if(!fractionEntry||Object.entries(unitFractionAsset).some(([k,v])=>fractionEntry[k]!==v)||
 fractionEntry.module!=="exact_unit_fraction_asset_v4054.mjs"||fractionEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
 new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("fraction asset manifest drift");
if(fractionAssetTest.checks!==100000||fractionAssetTest.rejected!==9||fractionAssetTest.controls!==7||
 !fractionAssetTest.freshMask||fractionAssetTest.K!==unitFractionAsset.K||
 JSON.stringify(fractionAssetTest.multisets)!==JSON.stringify(fraction022Verified.multisets)||
 digest(fractionAssetMask)!==unitFractionAsset.maskSha256||
 !fractionAssetMask.every((v,i)=>v===fraction022Verified.mask[i]))throw Error("fraction asset frozen parity");
const fractionBefore=research92.map(r=>({id:r.id,sha:digest(r.mask)}));
if(fractionBefore.some((r,i)=>r.id!==research92[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior fraction registration drift");
const fractionRow=assetRegistry.register(unitFractionAsset.id,fractionAssetMask);
if(fractionRow.K!==121||fractionRow.degenerate||fractionRow.matches.length)throw Error("fraction asset registry novelty drift");
const fractionPairs=research92.map(r=>assetRegistry.pair(unitFractionAsset.id,r.id));
for(let i=0;i<fractionPairs.length;i++){
 const x=fractionPairs[i],y=fraction022Expanded.pairs[i];
 if(research92[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
  x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("fraction incremental pair parity");
}
const research93=[...research92,{id:unitFractionAsset.id,mask:fractionAssetMask,family:unitFractionAsset.family}];
if(research93.length!==93||new Set(research93.map(r=>r.id)).size!==93||fractionPairs.length!==92||
 fractionBefore.some((r,i)=>r.id!==research93[i].id||r.sha!==digest(research93[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("fraction baseline changed");
const fractionCopy=assetRegistry.get(unitFractionAsset.id);fractionCopy[0]^=255;
if(digest(assetRegistry.get(unitFractionAsset.id))!==unitFractionAsset.maskSha256)throw Error("fraction registry aliasing");
let fractionDuplicateRejected=false;try{assetRegistry.register(unitFractionAsset.id,fractionAssetMask)}catch{fractionDuplicateRejected=true}
if(!fractionDuplicateRejected)throw Error("fraction duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:unitFractionAsset.id,version:unitFractionAsset.version,fractionAssetTest,maskSha256:unitFractionAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:92,registeredResearchConfigurations:93,deltaPairs:92,priorFingerprintsUnchanged:true,fractionDuplicateRejected,scope:"research-only; no default execution or scoring change"}));

/** V4.1 candidate 023: factorial-radix involution filter, INTERNAL/AI_AUTHORED.
 * MCAR 2.0 PL5-R1/R2, 2026-12-04. Freeze the five decimal digits as
 * Lehmer ranks with bounds 5,4,3,2,1, decode by deletion from [0..5],
 * retain iff p[p[i]]=i for all six positions. Unlike 012's residue-lift
 * permutation on five positions and 019's degree-vector realizations,
 * this is a bijective mixed-radix encoding and a fixed-point-of-inverse
 * constraint. Classical encoding and involutions; no new theorem.
 * Literature initial check: Elder et al., FPSAC 2023, Definition 4.1,
 * https://nadialafreniere.github.io/Permutations_FPSAC2023.pdf ;
 * code semantics independent of that reference, N1 only.
 * Gate fixed before reference evaluation: no exact alias/complement,
 * >=1 strict two-rule intersection with 1<=K<=100 and positive
 * conditional minimum Boolean disagreement. Fail closed on mismatch;
 * no automatic promotion. One candidate, no parameter sweep.
 * Independent Python disjoint-pair enumeration and rank decoder agreed
 * on all 100000 members, K=76, counts by transpositions 1/15/45/15.
 * Existing specialized CI budget unchanged; no historical inputs.
 * Parent 4126063f23750e07e5e3422efab81522af564ce8:
 * four CI runs 47347044866/47347044843/47347044647/47347044749 success.
 * Charter and origin calibration read; current authorization A, earlier
 * 2026-11-01/11-23/11-30 summaries B, earliest full original missing.
 * 013/015/017/019 negative outcomes, 016 control correction, 020/021
 * small contributions, 022 conditional negatives and intermittent CI
 * timeouts/cancellations retained. 93 research, 87 default unchanged.
 */
function involution023(d){
 if(d.length!==5||d.some((v,i)=>!Number.isInteger(v)||v<0||v>5-i))return false;
 const pool=[0,1,2,3,4,5],p=[];
 for(const v of d)p.push(pool.splice(v,1)[0]);
 p.push(pool[0]);
 return p.every((v,i)=>p[v]===i);
}
function verifyInvolution023(){
 // Independent construction from disjoint unordered pairs plus fixed points.
 const words=new Set(),byPairs=[0,0,0,0],p=[0,1,2,3,4,5];
 function generate(left,k){
  if(!left.length){
   const word=p.slice(0,5).map((v,i)=>p.slice(i+1).filter(x=>x<v).length).join("");
   if(words.has(word))throw Error("involution oracle duplicate");
   words.add(word);byPairs[k]++;return;
  }
  const [a,...rest]=left;
  generate(rest,k);
  for(const b of rest){
   p[a]=b;p[b]=a;generate(rest.filter(x=>x!==b),k+1);p[a]=a;p[b]=b;
  }
 }
 generate([0,1,2,3,4,5],0);
 const controls=[["00000",true],["10000",true],["00001",true],["54321",true],["11000",false],["60000",false],["05000",false],["00002",false]];
 for(const [s,e] of controls)if(involution023([...s].map(Number))!==e||words.has(s)!==e)throw Error("involution controls");
 const mask=new Uint8Array(12500);let K=0,memberChecks=0;
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),keep=involution023([...s].map(Number));
  if(keep!==words.has(s))throw Error("involution independent construction");
  if(keep){K++;mask[n>>3]|=1<<(n&7)}memberChecks++;
 }
 if(K!==76||memberChecks!==100000||words.size!==76||byPairs.join()!=="1,15,45,15"||
  digest(mask)!=="ce4f002b7b20ed02b7c24b156d79d0930601f8f23e9bd0d4da7531f9ee84e3ee")throw Error("involution frozen census");
 return {mask,K,memberChecks,controls:controls.length,byPairs};
}
const involution023Verified=verifyInvolution023();
if(research93.length!==93||new Set(research93.map(r=>r.id)).size!==93||research93.some(r=>r.id==="V410_023")||hardRules.length!==87)throw Error("involution reference scope");
const involution023Expanded=cycle23Audit(research93,involution023Verified);
const involution023Conditional=conditionalNovelty(research93,involution023Verified.mask,100000);
const involution023Replacement=boundedReplacement(research93,{id:"V410_023",mask:involution023Verified.mask},100000);
if(involution023Conditional.targetMinErrors!==involution023Expanded.minErrors||
 involution023Conditional.qualified!==involution023Expanded.nonemptyAtMost100.length||
 involution023Replacement.pairs!==4278||involution023Replacement.two.loss<involution023Expanded.minErrors||
 involution023Conditional.qualifying.some(r=>!involution023Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("involution expanded cross-audit");
const {mask:involution023Mask,...involution023Counts}=involution023Verified;
const involution023Gate=involution023Expanded.aliases.length===0&&involution023Expanded.complements.length===0&&involution023Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_023",rule:"factorial-radix involution on six elements",...involution023Counts,maskSha256:digest(involution023Mask),involution023Expanded,involution023Conditional:{...involution023Conditional,qualifying:involution023Conditional.qualifying.map(({witness,...row})=>row)},involution023Replacement,staticGate:involution023Gate,decision:"research-only pending full inventory and cross-platform review"}));
/* STATE: R1/R2 partial, R5 predecessor acceptance unchanged, R3/R4 untested.
 * Mission alignment: direct new explainable filtering structure and falsifiable
 * conditional contribution gate. Internal self-review only; no cross-project
 * originality claim. Static K is not historical retrospective coverage or
 * cost improvement. Failure retained; next sole task: check full 93-mask
 * evidence and cross-platform CI, then decide whether to package or reject.
 */

/** V4.1 candidate 024: simplicial face-count vector filter, INTERNAL/AI_AUTHORED.
 * MCAR 2.0 PL5-R1/R2, 2026-12-05 (UTC+8). Five decimal digits count
 * nonempty faces of sizes 1..5 of a downward-closed family on at most
 * five labelled vertices; the empty face is implicit and required.
 * Zero vector allowed, counts exceeding digit bounds not encoded.
 * Frozen mathematical structure, no parameter sweep or historical input.
 * Kruskal-Katona lower-shadow bound via binomial expansion; classical.
 * Kruskal (1963), The Number of Simplices in a Complex,
 * DOI 10.1525/9780520319875-014; statement checked against
 * https://encyclopediaofmath.org/wiki/Kruskal-Katona_theorem
 * and Stanley, Algebraic Combinatorics, ch.13, Theorem 13.6
 * https://math.mit.edu/~rstan/algcomb/chapter13.pdf .
 * N1 only; no mathematical originality claim. Nearest project rule 019
 * uses graph degree vectors and uniqueness; 015 uses binary matroid
 * circuits. This counts all face ranks of a downward-closed set family,
 * not degrees or linear dependence. No equivalence assumed.
 * Frozen gate: no exact alias/complement, >=1 strict two-rule intersection
 * with 1<=K<=100 and positive conditional minimum Boolean disagreement.
 * Fail closed on member/census/cross-audit mismatch. No auto-promotion.
 * Python independent enumeration (cardinality-ordered faces) and
 * binomial criterion agreed across 100000 members; 7580 nonvoid families,
 * 68 distinct encodable vectors, digest below. JS numeric-order oracle
 * independently executed locally, same census. Full repo not run locally.
 * Use existing specialized CI budget only; no history, defaults or scoring.
 * Mission sources: MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, 023 rejection evidence.
 * Earlier confirmations 2026-11-01/11-23/11-30 grade B, latest direct
 * authorization grade A; earliest full original still missing.
 * Parent ebed8bbf6698e9691f54317460f3cda5ad71925b:
 * four successful CI 47368419734/47368419607/47368419621/47368419637.
 * Retain 013/015/017/019/023 negatives, 016 control correction,
 * 020/021/022 limited structure contributions and timeout lineage.
 */
function faceVector024(d){
 const choose=(n,k)=>{if(k>n||k<0)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v};
 if(d.length!==5||d.some((v,i)=>!Number.isInteger(v)||v<0||v>9||v>choose(5,i+1)))return false;
 for(let i=1;i<5;i++){
  let m=d[i],shadow=0;
  for(let j=i+1;j>=1&&m;j--){
   let a=j;while(choose(a+1,j)<=m)a++;
   m-=choose(a,j);shadow+=choose(a,j-1);
  }
  if(m||shadow>d[i-1])return false;
 }
 return true;
}
function verifyFaceVector024(){
 // Exhaustive downset oracle: numeric face masks increase along inclusion.
 // Empty face is always present. No use of binomial-shadow criterion.
 const present=Array(32).fill(false), counts=Array(5).fill(0), words=new Set();
 present[0]=true;
 let families=0;
 const rank=s=>{let k=0;while(s){k+=s&1;s>>=1}return k};
 function visit(s){
  if(s===32){families++;if(counts.every(v=>v<=9))words.add(counts.join(""));return}
  visit(s+1);
  for(let j=0;j<5;j++)if((s&(1<<j))&&!present[s^(1<<j)])return;
  present[s]=true;const r=rank(s)-1;counts[r]++;
  visit(s+1);counts[r]--;present[s]=false;
 }
 visit(1);
 const controls=[["00000",true],["21000",true],["33100",true],["46410",true],["59720",true],["30010",false],["59820",false],["60000",false],["59999",false]];
 for(const [s,e] of controls)if(faceVector024([...s].map(Number))!==e||words.has(s)!==e)throw Error("face vector controls");
 const mask=new Uint8Array(12500);let K=0,memberChecks=0;
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),keep=faceVector024([...s].map(Number));
  if(keep!==words.has(s))throw Error("face vector independent downset construction");
  if(keep){K++;mask[n>>3]|=1<<(n&7)}memberChecks++;
 }
 if(families!==7580||words.size!==68||K!==68||memberChecks!==100000)throw Error("face vector frozen census");
 return {mask,K,memberChecks,controls:controls.length,families};
}

const face024Verified=verifyFaceVector024();
if(digest(face024Verified.mask)!=="d10d439fe6d5713feb0c21e7f6803b58fea2094c2b08ff3eda27e9f0918baec6")throw Error("face vector digest");
if(research93.length!==93||new Set(research93.map(r=>r.id)).size!==93||research93.some(r=>r.id==="V410_024")||hardRules.length!==87)throw Error("face vector reference scope");
const face024Expanded=cycle23Audit(research93,face024Verified);
const face024Conditional=conditionalNovelty(research93,face024Verified.mask,100000);
const face024Replacement=boundedReplacement(research93,{id:"V410_024",mask:face024Verified.mask},100000);
if(face024Conditional.targetMinErrors!==face024Expanded.minErrors||
 face024Conditional.qualified!==face024Expanded.nonemptyAtMost100.length||
 face024Replacement.pairs!==4278||face024Replacement.two.loss<face024Expanded.minErrors||
 face024Conditional.qualifying.some(r=>!face024Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("face vector expanded cross-audit");
const {mask:face024Mask,...face024Counts}=face024Verified;
const face024Gate=face024Expanded.aliases.length===0&&face024Expanded.complements.length===0&&face024Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_024",rule:"simplicial face-count vector",...face024Counts,maskSha256:digest(face024Mask),face024Expanded,face024Conditional:{...face024Conditional,qualifying:face024Conditional.qualifying.map(({witness,...row})=>row)},face024Replacement,staticGate:face024Gate,decision:"research-only pending full inventory and cross-platform review"}));
/* STATE: PL5-R1/R2 partial, R5 unchanged, R3/R4 not measured.
 * Mission alignment: directly tests a new explainable filtering structure.
 * Internal five-function review only: criterion/constructive oracle,
 * near-neighbor distinction, empty and invalid controls, exact census,
 * frozen scope and gate. Cross-project overlap not independently verified.
 * No history or cost evidence; no promotion based on small K.
 * Next sole task: inspect full inventory and both platform records,
 * accept packaging only if gate passes; otherwise preserve negative result.
 */

/** Incremental research asset 024: preserve 93 prior masks and default 87. */
const faceAssetTest=testFaceCountAsset(faceCountKeep,compileFaceCountMask);
const faceAssetMask=compileFaceCountMask(),faceEntry=assetManifest[6];
if(!faceEntry||Object.entries(faceCountAsset).some(([k,v])=>faceEntry[k]!==v)||
 faceEntry.module!=="simplicial_face_count_asset_v4056.mjs"||faceEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
 new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("face asset manifest drift");
if(!face024Gate||faceAssetTest.checks!==100000||faceAssetTest.rejected!==9||faceAssetTest.controls!==9||
 faceAssetTest.families!==7580||faceAssetTest.encodable!==68||!faceAssetTest.freshMask||
 faceAssetTest.K!==faceCountAsset.K||digest(faceAssetMask)!==faceCountAsset.maskSha256||
 !faceAssetMask.every((v,i)=>v===face024Verified.mask[i]))throw Error("face asset frozen parity");
const faceBefore=research93.map(r=>({id:r.id,sha:digest(r.mask)}));
if(faceBefore.some((r,i)=>r.id!==research93[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior face registration drift");
const faceRow=assetRegistry.register(faceCountAsset.id,faceAssetMask);
if(faceRow.K!==68||faceRow.degenerate||faceRow.matches.length)throw Error("face asset registry novelty drift");
const facePairs=research93.map(r=>assetRegistry.pair(faceCountAsset.id,r.id));
for(let i=0;i<facePairs.length;i++){
 const x=facePairs[i],y=face024Expanded.pairs[i];
 if(research93[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
 x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("face incremental pair parity");
}
const research94=[...research93,{id:faceCountAsset.id,mask:faceAssetMask,family:faceCountAsset.family}];
if(research94.length!==94||new Set(research94.map(r=>r.id)).size!==94||facePairs.length!==93||
 faceBefore.some((r,i)=>r.id!==research94[i].id||r.sha!==digest(research94[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("face baseline changed");
const faceCopy=assetRegistry.get(faceCountAsset.id);faceCopy[0]^=255;
if(digest(assetRegistry.get(faceCountAsset.id))!==faceCountAsset.maskSha256)throw Error("face registry aliasing");
let faceDuplicateRejected=false;try{assetRegistry.register(faceCountAsset.id,faceAssetMask)}catch{faceDuplicateRejected=true}
if(!faceDuplicateRejected)throw Error("face duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:faceCountAsset.id,version:faceCountAsset.version,faceAssetTest,maskSha256:faceCountAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:93,registeredResearchConfigurations:94,deltaPairs:93,priorFingerprintsUnchanged:true,faceDuplicateRejected,scope:"research-only; no default execution or scoring change"}));


/** V4.1 candidate 025: cyclic binary disagreement spectrum, INTERNAL/AI_AUTHORED.
 * MCAR 2.0 PL5-R1/R2, 2026-12-05. Fixed before reference evaluation:
 * five digits are half the Hamming disagreements at shifts 1..5 of
 * some binary word on Z/11Z. The half-count is integral by balance
 * of transitions. Equivalently d_j=k-lambda(j) for a subset of size k.
 * Classical periodic autocorrelation; see K.-U. Schmidt, Sequences
 * with Small Correlation, section 2.2, Proposition 2.2.1 and preceding
 * definitions, https://math.uni-paderborn.de/fileadmin-eim/mathematik/AG-Diskrete_Mathematik/Publications-schmidt/sequences.pdf
 * N1 initial comparison only, no new theorem. Unlike 011's energy
 * equality on digit positions or 024's face-rank census, this tests
 * realizability of a five-shift spectrum of a latent binary cycle.
 * Frozen gate: no exact alias/complement and >=1 strict two-rule
 * intersection with 1<=K<=100 and positive conditional Boolean
 * disagreement. Fail closed on member/census/cross-audit mismatch.
 * No parameter sweep, historical inputs, scoring, default changes,
 * or extra CI budget. Python independent enumeration: 63 spectra,
 * 100000-member agreement, SHA256 b65ea047af9a4a36c4014bb4885338e9c5f87b50b5658151b06f5c7a41709ff7.
 * Mission sources read: MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, v410_024_asset_acceptance_evidence.json.
 * Current authorization A; 2026-11-01/11-23/11-30 confirmations B;
 * earliest full original still missing. Parent 7b5cfa7648d301733a108f71004d155d0fcaf4ec:
 * CI 47410466491/47410466510/47410466474 success; 47410466376 cancelled,
 * not counted as success; 024 acceptance applies only to its tested SHA.
 * Preserve 013/015/017/019/023 negatives, 016 control correction,
 * 024 conditional negatives and prior intermittent cancellations.
 */
function verifySpectrum025(){
 const words=new Set(),oracle=new Set();
 // Direct cyclic Hamming comparison for every binary word.
 for(let s=0;s<2048;s++){
  const d=[];
  for(let j=1;j<=5;j++){
   let h=0;
   for(let i=0;i<11;i++)h+=((s>>i)^(s>>((i+j)%11)))&1;
   if(h%2)throw Error("spectrum parity");
   d.push(h/2);
  }
  words.add(d.join(""));
 }
 // Independent oracle: enumerate subsets of size <=5 only, by
 // complement invariance. Each unordered pair contributes to one
 // circular distance class; d_j=k-number of pairs in class j.
 let subsets=0;
 function visit(start,S){
  subsets++;
  const d=Array(5).fill(S.length);
  for(let a=0;a<S.length;a++)for(let b=a+1;b<S.length;b++){
   const gap=S[b]-S[a];d[Math.min(gap,11-gap)-1]--;
  }
  oracle.add(d.join(""));
  if(S.length===5)return;
  for(let i=start;i<11;i++)visit(i+1,[...S,i]);
 }
 visit(0,[]);
 const controls=[["00000",true],["11111",true],["22222",false],["12222",true],["22223",false],["33333",true],["12345",true],["55555",false],["01111",false],["23333",true],["54321",false],["12333",true]];
 for(const [s,e] of controls)if(words.has(s)!==e||oracle.has(s)!==e)throw Error("spectrum controls");
 const mask=new Uint8Array(12500),sumHistogram={};let K=0,memberChecks=0;
 for(let n=0;n<100000;n++){
  const s=String(n).padStart(5,"0"),keep=words.has(s);
  if(keep!==oracle.has(s))throw Error("spectrum independent construction");
  if(keep){K++;mask[n>>3]|=1<<(n&7);const sum=[...s].reduce((a,b)=>a+Number(b),0);sumHistogram[sum]=(sumHistogram[sum]??0)+1}
  memberChecks++;
 }
 if(K!==63||words.size!==63||oracle.size!==63||subsets!==1024||memberChecks!==100000||
 JSON.stringify(sumHistogram)!==JSON.stringify({0:1,5:1,9:5,12:10,14:20,15:26}))throw Error("spectrum frozen census");
 return {mask,K,memberChecks,controls:controls.length,binaryWords:2048,subsets,sumHistogram};
}

const spectrum025Verified=verifySpectrum025();
if(digest(spectrum025Verified.mask)!=="b65ea047af9a4a36c4014bb4885338e9c5f87b50b5658151b06f5c7a41709ff7")throw Error("spectrum digest");
if(research94.length!==94||new Set(research94.map(r=>r.id)).size!==94||research94.some(r=>r.id==="V410_025")||hardRules.length!==87)throw Error("spectrum reference scope");
const spectrum025Expanded=cycle23Audit(research94,spectrum025Verified);
const spectrum025Conditional=conditionalNovelty(research94,spectrum025Verified.mask,100000);
const spectrum025Replacement=boundedReplacement(research94,{id:"V410_025",mask:spectrum025Verified.mask},100000);
if(spectrum025Conditional.targetMinErrors!==spectrum025Expanded.minErrors||
 spectrum025Conditional.qualified!==spectrum025Expanded.nonemptyAtMost100.length||
 spectrum025Replacement.pairs!==4371||spectrum025Replacement.two.loss<spectrum025Expanded.minErrors||
 spectrum025Conditional.qualifying.some(r=>!spectrum025Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("spectrum expanded cross-audit");
const {mask:spectrum025Mask,...spectrum025Counts}=spectrum025Verified;
const spectrum025Gate=spectrum025Expanded.aliases.length===0&&spectrum025Expanded.complements.length===0&&spectrum025Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_025",rule:"cyclic binary disagreement spectrum",...spectrum025Counts,maskSha256:digest(spectrum025Mask),spectrum025Expanded,spectrum025Conditional:{...spectrum025Conditional,qualifying:spectrum025Conditional.qualifying.map(({witness,...row})=>row)},spectrum025Replacement,staticGate:spectrum025Gate,decision:"research-only pending full inventory and cross-platform review"}));
/* STATE: PL5-R1/R2 partial; R5 prior frozen acceptance unchanged; R3/R4 not measured.
 * Internal five-function review: fixed definition, near-neighbor difference,
 * independent subset-pair construction, empty/invalid controls, census,
 * unchanged scope and fail-closed gate. Python independently checked digest;
 * isolated JS census and full-domain comparison executed; full repository
 * not run locally; full-library evidence and new CI pending.
 * Mission alignment: direct new explainable filter structure, not archive
 * work; no mathematical originality or cross-project claim. Static K is
 * not historical coverage or computational cost improvement.
 * Next sole task: evaluate frozen 94-mask evidence and both platforms;
 * package only if gate passes, otherwise preserve negative result.
 */

/** V4.1 residual signature structure discovery, INTERNAL/AI_AUTHORED.
 * MCAR 2.0 PL5-R1/R2, sole task. After 025 rejection, the 94 frozen
 * configurations partition 100000 members into 99490 atoms. Instead
 * of another blind rule trial, identify the remaining structural degrees
 * of freedom. Fixed diagnostic: atom-size census, pair Hamming distances,
 * equal-digit-multiset pairs, and per-reference upper bound on conditional
 * minimum disagreement. No candidate-specific tuning or historical input.
 * For atom size s, any new binary rule contributes at most floor(s/2)
 * to minimum Boolean disagreement; all such contributions are zero on
 * singleton atoms. Thus at most 510 total added disagreement, <=1020
 * residual members, <=510 residual atoms. These are upper bounds only.
 * Each rule's conditional bound sums floor(s/2) over atoms it keeps.
 * Exact partition comparison via direct signatures and iterative
 * refinement; 4096 exhaustive 4-member/3-mask cases checked against
 * brute truth tables, plus leading-zero decimal case. Classical finite
 * partitions; no new mathematics or external review claim. No new
 * filtering rule promoted. Scope and gate unchanged.
 * Mission sources: MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, v410_025_rejection_evidence.json.
 * Latest direct authorization A; prior historical confirmations B;
 * earliest complete original missing. Parent 30c58e7e8acd1cd0c4e43afd789b0ef6ab893dd6
 * CI 47431432798/47431432846/47431432785/47431432735 all success.
 * Retain 013/015/017/019/023/025 negatives, 016 correction, 024 limited
 * contributions, intermittent cancellation/timeout lineage.
 * Existing specialized CI only; no additional jobs or budget increase.
 * No history, scoring, default or registry changes. Full-domain
 * execution pending; no cross-platform acceptance claim.
 */
function residualAtomProfileV4057(ref,domain){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 if(!Number.isInteger(domain)||domain<1||!ref.length||new Set(ref.map(r=>r.id)).size!==ref.length||ref.some(r=>r.mask.length!==Math.ceil(domain/8)))throw Error("residual profile input");
 // Oracle A: direct signatures. Oracle B: refine class labels one rule at a time.
 const groups=new Map(),labels=new Uint32Array(domain);
 for(let n=0;n<domain;n++){
  const sig=flatBooleanSignatureV410(ref,n);
  if(!groups.has(sig))groups.set(sig,[]);
  groups.get(sig).push(n);
 }
 for(const r of ref){
  const next=new Map();
  for(let n=0;n<domain;n++){
   const key=2*labels[n]+bit(r.mask,n);
   if(!next.has(key))next.set(key,next.size);
   labels[n]=next.get(key);
  }
 }
 const seen=new Set(),sizeHistogram={},hammingHistogram={},sameMultisetByDistance={},referenceCapacity=ref.map(r=>({id:r.id,atoms:0,members:0,maxMinority:0}));
 let total=0,residualAtoms=0,residualMembers=0,pairCount=0,maxMinority=0;
 const width=Math.max(1,String(domain-1).length),words=n=>String(n).padStart(width,"0");
 for(const [sig,g] of groups){
  const s=g.length,cls=labels[g[0]];
  if(seen.has(cls)||g.some(n=>labels[n]!==cls))throw Error("partition refinement disagreement");
  seen.add(cls);total+=s;sizeHistogram[s]=(sizeHistogram[s]??0)+1;
  if(s===1)continue;
  residualAtoms++;residualMembers+=s;pairCount+=s*(s-1)/2;maxMinority+=Math.floor(s/2);
  for(let j=0;j<ref.length;j++)if(sig[j]==="1"){
   const r=referenceCapacity[j];r.atoms++;r.members+=s;r.maxMinority+=Math.floor(s/2);
  }
  const ds=g.map(words),sorted=ds.map(s=>[...s].sort().join(""));
  for(let i=0;i<s;i++)for(let j=i+1;j<s;j++){
   let h=0;for(let k=0;k<width;k++)h+=Number(ds[i][k]!==ds[j][k]);
   hammingHistogram[h]=(hammingHistogram[h]??0)+1;
   if(sorted[i]===sorted[j])sameMultisetByDistance[h]=(sameMultisetByDistance[h]??0)+1;
  }
 }
 const excess=domain-groups.size;
 if(total!==domain||seen.size!==groups.size||residualMembers-residualAtoms!==excess||residualAtoms>excess||residualMembers>2*excess||maxMinority>excess||Object.values(hammingHistogram).reduce((a,b)=>a+b,0)!==pairCount)throw Error("residual conservation");
 return {domain,referenceCount:ref.length,atoms:groups.size,excess,residualAtoms,residualMembers,sizeHistogram,pairCount,maxMinority,hammingHistogram,sameMultisetByDistance,referenceCapacity};
}
function testResidualAtomProfileV4057(){
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const ref=[a,b,c].map((x,i)=>({id:String(i),mask:Uint8Array.of(x)})),q=residualAtomProfileV4057(ref,4);
  let pairs=0,minor=0;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs+=Number([a,b,c].every(m=>((m>>i)&1)===((m>>j)&1)));
  const signatures=Array.from({length:4},(_,n)=>[a,b,c].map(m=>(m>>n)&1).join(""));
  for(let t=0;t<16;t++){
   let best=4;
   for(let f=0;f<256;f++){
    let err=0;
    for(let n=0;n<4;n++)err+=Number(((f>>parseInt(signatures[n],2))&1)!==((t>>n)&1));
    best=Math.min(best,err);
   }
   minor=Math.max(minor,best);
  }
  if(q.atoms!==new Set(signatures).size||q.pairCount!==pairs||q.maxMinority!==minor)throw Error("residual toy oracle");
  checks++;
 }
 // Leading-zero digit orientation is represented, not collapsed by sorting.
 const all=residualAtomProfileV4057([{id:"constant",mask:Uint8Array.of(0,0)}],12);
 if(all.atoms!==1||all.residualMembers!==12||all.pairCount!==66||all.sameMultisetByDistance[2]!==1)throw Error("residual decimal toy");
 return checks+1;
}
const residualToyV4057=testResidualAtomProfileV4057();
const residualProfileV4057=residualAtomProfileV4057(research94,100000);
if(residualToyV4057!==4097||residualProfileV4057.referenceCount!==94||
 residualProfileV4057.atoms!==spectrum025Expanded.atoms||residualProfileV4057.atoms!==99490||
 residualProfileV4057.excess!==510||hardRules.length!==87)throw Error("residual frozen scope");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"residual signature structural profile",toyChecks:residualToyV4057,...residualProfileV4057}));
/* STATE: R1/R2 partial, R5 unchanged, R3/R4 not measured.
 * Mission alignment: directly narrows new-rule discovery to unresolved
 * structure; no new rule or originality claim, no cross-project review.
 * Internal five-function review: partition equivalence, brute truth
 * tables, bound, decimal leading-zero case, frozen delivery scope.
 * Next sole task: read both platform residual profiles, select at most
 * one general interpretable mathematical rule using aggregate structure,
 * freeze before full screening; do not encode individual residual IDs.
 * Negative or invariant structure retained; no gate relaxation.
 */


/** V4.1 candidate 026: nonnegative 2x2 matrix integral Perron-root filter.
 * INTERNAL/AI_AUTHORED; MCAR 2.0 PL5-R1/R2, 2026-12-05; one task.
 * Parent 583528eecf12e8611b0ebfe00c43494822243fc8.
 * Both raw platform profiles (jobs 145415894048, 145415894481) from
 * https://github.com/meilin2026dh/pl5/actions/runs/47440275389 agree:
 * 99490 atoms; 425 residual atoms, 935 members, 637 pairs, maximum
 * minority count 443; 51 equal-multiset pairs, 586 different-multiset
 * pairs; Hamming distances 1..5: 46,78,137,184,192. All four parent
 * workflows successful. No residual member identities used for selection.
 * Reason for single frozen choice: broadly distributed positional and
 * multiset differences motivate a position-dependent algebraic relation
 * rather than another very sparse latent-combinatorial encoding.
 * No family sweep or threshold optimization. Static selection only.
 *
 * Definition: digits a,b,c,d encode M=[[a,b],[c,d]], fifth digit e.
 * Keep iff b,c>0 and e>max(a,d) and (e-a)(e-d)=bc. In this case
 * M(b,e-a)^T=e(b,e-a)^T with both entries positive. The two real roots
 * are (a+d +/- sqrt((a-d)^2+4bc))/2; the larger root is e, and since
 * a+d>=0, its modulus dominates that of the smaller root (ties allowed
 * when a=d=0). Conversely b,c>0 force the larger root >max(a,d).
 * Thus the predicate is exactly an integral spectral-radius certificate
 * in the specified one-digit range, including periodic matrices.
 * Classical foundation: Perron 1907, doi:10.1007/BF01449896;
 * Frobenius 1912, nonnegative matrices; see Hawkins 2008,
 * doi:10.1007/s00407-008-0026-x. N1 initial comparison, not a new
 * theorem. Unlike 014's finite-field matrix-word condition or 009's
 * Hankel rank, this uses an exact integer spectral-root certificate;
 * unlike 025, it does not encode latent binary correlation spectra.
 * Semantic distinction must still pass frozen full-library screening.
 *
 * Predeclared acceptance: retain existing 94/87 scope, no exact alias
 * or complement, at least one strict two-rule intersection with
 * 1<=K<=100 and positive conditional Boolean disagreement, all cross
 * checks and required platform CI. Standalone K=755 is not a quality
 * claim; no gate relaxation. No history or cost measurement.
 * Independent Python full-domain predicate versus divisor construction
 * gave identical sets, K=755, packed SHA256 below. JS isolated
 * predicate versus discriminant oracle, 100000 member comparisons,
 * 100000 each transpose and basis-swap checks, 12 controls passed.
 * Full repository execution and full-library novelty pending CI.
 *
 * Mission sources actually read: MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, parent diff and raw logs.
 * Direct latest authorization A, earlier 11-01/11-23/11-30 summaries B;
 * earliest full original missing, existing calibrated baseline reused.
 * Preserve earlier 013/015/017/019/023/025 negatives, 016 correction,
 * 024 conditional negatives, and intermittent timeout/cancellation lineage.
 * No changes to assets, defaults, scoring, main or historical files.
 * Existing bounded audit and CI configuration only; no new jobs.
 */
function verifyPerron026(){
 const mask=new Uint8Array(12500),oracle=new Uint8Array(12500);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const encode=(a,b,c,d,e)=>10000*a+1000*b+100*c+10*d+e;
 // Independent oracle: solve the larger characteristic root for each matrix.
 let matrices=0,integralRoots=0;
 for(let a=0;a<10;a++)for(let b=1;b<10;b++)for(let c=1;c<10;c++)for(let d=0;d<10;d++){
  matrices++;const D=(a-d)**2+4*b*c,q=Math.floor(Math.sqrt(D));
  if(q*q!==D||(a+d+q)%2)continue;
  const e=(a+d+q)/2;if(e>9)continue;
  integralRoots++;const n=encode(a,b,c,d,e);oracle[n>>3]|=1<<(n&7);
 }
 // Direct predicate uses integer multiplication, not characteristic-root enumeration.
 let K=0,memberChecks=0,transposeChecks=0,basisSwapChecks=0;
 for(let n=0;n<100000;n++){
  const [a,b,c,d,e]=Array.from(String(n).padStart(5,"0"),Number);
  const keep=b>0&&c>0&&e>Math.max(a,d)&&(e-a)*(e-d)===b*c;
  if(Number(keep)!==bit(oracle,n))throw Error("Perron member mismatch");
  if(keep){K++;mask[n>>3]|=1<<(n&7)}
  memberChecks++;
 }
 for(let n=0;n<100000;n++){
  const [a,b,c,d,e]=Array.from(String(n).padStart(5,"0"),Number),t=bit(mask,n);
  if(t!==bit(mask,encode(a,c,b,d,e)))throw Error("Perron transpose invariant");
  if(t!==bit(mask,encode(d,c,b,a,e)))throw Error("Perron basis invariant");
  transposeChecks++;basisSwapChecks++;
 }
 const controls=[["01101",true],["09909",true],["23325",true],["31134",true],["11112",true],["31132",false],["31133",false],["00000",false],["01001",false],["01100",false],["12345",false],["99999",false]];
 for(const [s,e] of controls)if(Boolean(bit(mask,Number(s)))!==e||Boolean(bit(oracle,Number(s)))!==e)throw Error("Perron control");
 if(K!==755||matrices!==8100||integralRoots!==K||memberChecks!==100000||transposeChecks!==100000||basisSwapChecks!==100000)throw Error("Perron frozen census");
 return {mask,K,matrices,integralRoots,memberChecks,transposeChecks,basisSwapChecks,controls:controls.length};
}
const perron026Verified=verifyPerron026();
if(digest(perron026Verified.mask)!=="14070cb7c3d4bec324d885b7f0b17a2d9f99d45b075eaf6844e8aeed0fbf5b10")throw Error("Perron frozen mask digest");
if(research94.length!==94||new Set(research94.map(r=>r.id)).size!==94||research94.some(r=>r.id==="V410_026")||hardRules.length!==87)throw Error("Perron frozen reference scope");
const perron026Expanded=cycle23Audit(research94,perron026Verified);
const perron026Conditional=conditionalNovelty(research94,perron026Verified.mask,100000);
const perron026Replacement=boundedReplacement(research94,{id:"V410_026",mask:perron026Verified.mask},100000);
const perron026Capacity=new Map(residualProfileV4057.referenceCapacity.map(x=>[x.id,x.maxMinority]));
if(perron026Conditional.targetMinErrors!==perron026Expanded.minErrors||
 perron026Expanded.atoms!==99490||perron026Expanded.minErrors>443||perron026Expanded.splitAtoms>425||
 perron026Conditional.qualified!==perron026Expanded.nonemptyAtMost100.length||
 perron026Replacement.pairs!==4371||perron026Replacement.two.loss<perron026Expanded.minErrors||
 perron026Conditional.qualifying.some(r=>!perron026Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)||r.minErrors>perron026Capacity.get(r.id)))throw Error("Perron expanded cross-audit");
const {mask:perron026Mask,...perron026Counts}=perron026Verified;
const perron026Gate=perron026Expanded.aliases.length===0&&perron026Expanded.complements.length===0&&perron026Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_026",rule:"integral Perron-root matrix certificate",...perron026Counts,maskSha256:digest(perron026Mask),perron026Expanded,perron026Conditional:{...perron026Conditional,qualifying:perron026Conditional.qualifying.map(({witness,...row})=>row)},perron026Replacement,staticGate:perron026Gate,decision:"research-only pending frozen full-library and platform evidence"}));
/* STATE: PL5-R1/R2 partial; R5 unchanged; R3/R4 not measured.
 * Mission alignment: conforms, directly advances explainable filtering
 * rule discovery using residual aggregate diagnostics without member-specific
 * fitting. Internal five-function review: exact integer definition,
 * distinct near-neighbor structure, smaller-root and reducibility negatives,
 * independent oracles and invariants, unchanged scope/gate. Not external review.
 * No mathematical novelty or verified cross-project overlap claim.
 * V3 for isolated membership only, N1, E1; full-library gate and CI pending.
 * Next sole task: inspect frozen 026 results and both platforms, verify
 * conditional independent contribution and gate, retain negative evidence
 * or package only after acceptance. Do not add a second candidate.
 */

/** Incremental research asset 026: preserve prior 94 masks and default 87. */
const perronAssetTest=testPerronAsset(perronKeep,compilePerronMask);
const perronAssetMask=compilePerronMask(),perronEntry=assetManifest[7];
if(!perronEntry||Object.entries(perronAsset).some(([k,v])=>perronEntry[k]!==v)||
 perronEntry.module!=="integral_perron_root_asset_v4059.mjs"||perronEntry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
 new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("Perron asset manifest drift");
if(!perron026Gate||perronAssetTest.checks!==100000||perronAssetTest.rejected!==9||perronAssetTest.controls!==12||
 perronAssetTest.constructions!==755||!perronAssetTest.freshMask||
 perronAssetTest.K!==perronAsset.K||digest(perronAssetMask)!==perronAsset.maskSha256||
 !perronAssetMask.every((v,i)=>v===perron026Verified.mask[i]))throw Error("Perron asset frozen parity");
const perronBefore=research94.map(r=>({id:r.id,sha:digest(r.mask)}));
if(perronBefore.some((r,i)=>r.id!==research94[i].id||r.sha!==digest(assetRegistry.get(r.id))))throw Error("prior Perron registration drift");
const perronRow=assetRegistry.register(perronAsset.id,perronAssetMask);
if(perronRow.K!==755||perronRow.degenerate||perronRow.matches.length)throw Error("Perron registry novelty drift");
const perronPairs=research94.map(r=>assetRegistry.pair(perronAsset.id,r.id));
for(let i=0;i<perronPairs.length;i++){
 const x=perronPairs[i],y=perron026Expanded.pairs[i];
 if(research94[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||x.neither!==y.neither||
 x.both+x.onlyA+x.onlyB+x.neither!==100000)throw Error("Perron incremental pair parity");
}
const research95=[...research94,{id:perronAsset.id,mask:perronAssetMask,family:perronAsset.family}];
if(research95.length!==95||new Set(research95.map(r=>r.id)).size!==95||perronPairs.length!==94||
 perronBefore.some((r,i)=>r.id!==research95[i].id||r.sha!==digest(research95[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
 hardRules.length!==87||scoreActual.namedRules!==87)throw Error("Perron baseline changed");
const perronCopy=assetRegistry.get(perronAsset.id);perronCopy[0]^=255;
if(digest(assetRegistry.get(perronAsset.id))!==perronAsset.maskSha256)throw Error("Perron registry aliasing");
let perronDuplicateRejected=false;try{assetRegistry.register(perronAsset.id,perronAssetMask)}catch{perronDuplicateRejected=true}
if(!perronDuplicateRejected)throw Error("Perron duplicate registration");
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:perronAsset.id,version:perronAsset.version,perronAssetTest,maskSha256:perronAsset.maskSha256,baselineConfigurations:87,priorResearchConfigurations:94,registeredResearchConfigurations:95,deltaPairs:94,priorFingerprintsUnchanged:true,perronDuplicateRejected,scope:"research-only; no default execution or scoring change"}));


/** V4.1 candidate 027: positive interior lattice-point count certificate.
 * INTERNAL/AI_AUTHORED; MCAR 2.0 PL5-R1/R2, 2026-12-05, sole task.
 * Parent 9521dd89ad840ba8fc33b7a93437bfd5d4b4d03b; four CI successful
 * 47474387349/47474387416/47474387347/47474387313.
 * Mission charter and origin calibration reread, 026 acceptance ledger
 * reread; earlier complete origin remains missing. Current direct
 * authorization A; dated 11-01/11-23/11-30 summaries B. Cross-discussion
 * search and shared index summary found no verified distinct implementation
 * or fingerprint beyond 026; absence is not proof. One engineering
 * deliverable, no parallel asset or second rule.
 * Fixed definition before full-library screening: (0,0),(a,b),(c,d)
 * are noncollinear lattice vertices, e in 1..9 equals strict interior
 * lattice-point count. By Pick's theorem, 2e=|ad-bc|-B+2 with
 * B=gcd(a,b)+gcd(c,d)+gcd(a-c,b-d); gcd uses absolute values.
 * Positivity excludes empty interiors; no parameter search or fitting.
 * Classical foundation: G. Pick, Geometrisches zur Zahlenlehre,
 * Lotos 19 (1899), 311-319; see Beck and Robins, Computing the
 * Continuous Discretely, Theorem 2.8 (https://www.math.kth.se/math/GRU/2012.2013/SF2742/texter/BeckRobinsBook.pdf).
 * N1: initial bibliographic comparison, original text not inspected.
 * Compared to 006 (strict hull of five sample points), this counts
 * all interior lattice points of an encoded triangle; 017 is a
 * primitive lower Newton chain, not this count; 026 is an integer
 * spectral root. No mathematical originality claimed.
 * R1 acceptance: full-domain independent barycentric enumeration
 * agrees, leading-zero/degenerate/boundary/large-count controls,
 * coordinate exchange and vertex exchange invariants. R2: fixed
 * 95/87 scope, no exact aliases or complements, >=1 strict two-rule
 * intersection with 1<=K<=100 and positive conditional Boolean
 * disagreement, existing bounded replacement audit and all CI.
 * Python independent formula and strict barycentric count checked
 * all 10000 triangles, degenerate 570, zero 1460, >9 3752,
 * K=4218; packed fingerprint below. Static K is not quality.
 * No history, cost comparison, scoring, default or asset changes.
 * Retain 013/015/017/019/023/025 negatives, 016 correction,
 * 024/026 conditional negatives and intermittent CI failures.
 * Existing bounded audit and CI only; no additional workflow jobs.
 */
function verifyPick027(){
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const encode=(a,b,c,d,e)=>10000*a+1000*b+100*c+10*d+e;
 const direct=(a,b,c,d,e)=>{
  const D=Math.abs(a*d-b*c);
  return D>0&&e>0&&2*e===D-gcd(a,b)-gcd(c,d)-gcd(a-c,b-d)+2;
 };
 const mask=new Uint8Array(12500),oracle=new Uint8Array(12500),histogram=Array(10).fill(0);
 let triangles=0,degenerate=0,zero=0,above9=0,K=0,memberChecks=0,coordinateChecks=0,vertexChecks=0;
 // Independent oracle: strict oriented edge tests, not area/boundary formula.
 for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)for(let d=0;d<10;d++){
  triangles++;const orientation=a*d-b*c;
  if(!orientation){degenerate++;continue}
  let inside=0;
  for(let x=0;x<10;x++)for(let y=0;y<10;y++){
   const u=a*y-b*x,v=(c-a)*(y-b)-(d-b)*(x-a),w=-c*(y-d)+d*(x-c);
   if(orientation>0?u>0&&v>0&&w>0:u<0&&v<0&&w<0)inside++;
  }
  if(!inside){zero++;continue}
  if(inside>9){above9++;continue}
  histogram[inside]++;
  const n=encode(a,b,c,d,inside);oracle[n>>3]|=1<<(n&7);
 }
 for(let n=0;n<100000;n++){
  const [a,b,c,d,e]=Array.from(String(n).padStart(5,"0"),Number);
  const keep=direct(a,b,c,d,e);
  if(Number(keep)!==bit(oracle,n))throw Error("Pick member mismatch");
  if(keep){K++;mask[n>>3]|=1<<(n&7)}
  memberChecks++;
 }
 for(let n=0;n<100000;n++){
  const [a,b,c,d,e]=Array.from(String(n).padStart(5,"0"),Number),t=bit(mask,n);
  if(t!==bit(mask,encode(b,a,d,c,e)))throw Error("Pick coordinate exchange");
  if(t!==bit(mask,encode(c,d,a,b,e)))throw Error("Pick vertex exchange");
  coordinateChecks++;vertexChecks++;
 }
 const controls=[["30331",true],["03301",true],["04403",true],["30332",false],["30330",false],["03302",false],["03300",false],["00000",false],["11111",false],["20420",false],["12345",false],["90909",false],["04409",false],["90099",false]];
 for(const [s,t] of controls)if(Boolean(bit(mask,Number(s)))!==t||Boolean(bit(oracle,Number(s)))!==t)throw Error("Pick control "+s);
 if(K!==4218||triangles!==10000||degenerate!==570||zero!==1460||above9!==3752||triangles!==K+degenerate+zero+above9||
 JSON.stringify(histogram)!==JSON.stringify([0,536,446,690,588,226,598,412,268,454])||
 memberChecks!==100000||coordinateChecks!==100000||vertexChecks!==100000)throw Error("Pick census");
 return {mask,K,triangles,degenerate,zero,above9,histogram,memberChecks,coordinateChecks,vertexChecks,controls:controls.length};
}


const pick027Verified=verifyPick027();
if(digest(pick027Verified.mask)!=="89383f8206448ff00868b445e13e2698864ad029271016a038813a55edadf0fe")throw Error("Pick frozen digest");
if(research95.length!==95||new Set(research95.map(r=>r.id)).size!==95||research95.some(r=>r.id==="V410_027")||hardRules.length!==87)throw Error("Pick scope");
const pick027Expanded=cycle23Audit(research95,pick027Verified);
const pick027Conditional=conditionalNovelty(research95,pick027Verified.mask,100000);
const pick027Replacement=boundedReplacement(research95,{id:"V410_027",mask:pick027Verified.mask},100000);
if(pick027Expanded.atoms<99490||pick027Expanded.minErrors>443||
 pick027Conditional.targetMinErrors!==pick027Expanded.minErrors||
 pick027Conditional.qualified!==pick027Expanded.nonemptyAtMost100.length||
 pick027Replacement.pairs!==4465||pick027Replacement.two.loss<pick027Expanded.minErrors||
 pick027Conditional.qualifying.some(r=>!pick027Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("Pick cross-audit");
const {mask:pick027Mask,...pick027Counts}=pick027Verified;
const pick027Gate=pick027Expanded.aliases.length===0&&pick027Expanded.complements.length===0&&pick027Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_027",rule:"positive interior lattice-point count",...pick027Counts,maskSha256:digest(pick027Mask),pick027Expanded,pick027Conditional:{...pick027Conditional,qualifying:pick027Conditional.qualifying.map(({witness,...row})=>row)},pick027Replacement,staticGate:pick027Gate,decision:"research-only pending frozen full-library and platform evidence"}));
/* STATE: R1/R2 partial; R5 unchanged; R3/R4 not measured.
 * Internal five-function self-review: exact Pick formula, distinct
 * prior encoding, independent strict interior oracle, degeneracy and
 * boundary negatives, scope/gate preservation. No external review.
 * V3 isolated membership, N1, E1; full-library and CI pending.
 * Mission alignment: conforms; single explainable candidate, no
 * archive repetition, no lowered gate or claim of historical coverage.
 * Cross-project overlap not independently verified. Next sole task:
 * verify frozen 027 full-library screening and required platform CI,
 * retain negatives or package only if unchanged gate passes.
 */


/** V4.1 candidate 028: positive Euclidean division-block length.
 * INTERNAL/AI_AUTHORED; MCAR 2.0 PL5-R1/R2; 2026-12-05; sole task.
 * Parent 60cf905e2cde5a7eb0dc4448af99a4c8a04af126; four associated CI runs successful:
 * 47485012376/47485012398/47485012400/47485012483.
 * Mission charter, origin calibration and 027 rejection evidence read.
 * Earlier 11-01/11-23/11-30 authorizations remain summarized, earliest
 * complete original missing. Cross-discussion search found no verified
 * distinct implementation or fingerprint for this rule. No duplicate import.
 * Definition frozen without family sweep: first two digits encode A,
 * next two B, fifth e. A,B positive, e positive equals the number of
 * Euclidean division steps starting from max(A,B), min(A,B), including
 * the final zero remainder. Leading zeros retained. No history accessed.
 * Classical Euclidean algorithm (Elements VII.1-2, subtractive form);
 * division-block count is a standard algorithmic statistic, not a new
 * theorem. Unlike 027's boundary gcd terms, this uses the full ordered
 * remainder trajectory length; mathematical novelty not claimed, N0.
 * Independent oracle groups repeated subtractions by divisor, not modulo.
 * Acceptance: full-domain parity, operand swap and positive common
 * integer scaling invariance, explicit controls and frozen fingerprint.
 * Fixed 95/87 scope; no exact aliases/complements, >=1 strict two-rule
 * intersection with 1<=K<=100 and positive conditional minimum difference.
 * Existing bounded replacement and required cross-platform CI. Reject
 * on failure, preserve negative evidence. Standalone K is not quality.
 * Local Python modulo/subtraction parity and JS isolated verification:
 * {"K":9801,"positivePairs":9801,"memberChecks":100000,"swapChecks":100000,"scaleChecks":58900,"histogram":[0,847,1756,2454,2366,1518,658,178,22,2],"controls":12}. No complete local repository run.
 * No change to existing assets, defaults, scoring or historical data.
 * Preserve 013/015/017/019/023/025/027 negative evidence, 016 correction,
 * 024/026 conditional negatives and intermittent CI timeout lineage.
 */
function verifyEuclid028(){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const encode=(a,b,e)=>1000*a+10*b+e;
 const direct=(a,b)=>{if(!a||!b)return 0;let x=Math.max(a,b),y=Math.min(a,b),t=0;while(y){[x,y]=[y,x%y];t++}return t};
 const mask=new Uint8Array(12500),oracle=new Uint8Array(12500),histogram=Array(10).fill(0);
 let K=0,positivePairs=0,memberChecks=0,swapChecks=0,scaleChecks=0;
 // Independent enumeration: one quotient block is a maximal sequence of subtractions.
 for(let a=1;a<100;a++)for(let b=1;b<100;b++){
  positivePairs++;let x=Math.max(a,b),y=Math.min(a,b),t=0;
  while(y){while(x>=y)x-=y;[x,y]=[y,x];t++}
  if(t<1||t>9)throw Error("Euclid digit range");
  const n=encode(a,b,t);oracle[n>>3]|=1<<(n&7);histogram[t]++;
 }
 for(let n=0;n<100000;n++){
  const a=Math.floor(n/1000),b=Math.floor(n/10)%100,e=n%10;
  const keep=e>0&&direct(a,b)===e;
  if(Number(keep)!==bit(oracle,n))throw Error("Euclid member mismatch");
  if(keep){mask[n>>3]|=1<<(n&7);K++}memberChecks++;
 }
 for(let n=0;n<100000;n++){
  const a=Math.floor(n/1000),b=Math.floor(n/10)%100,e=n%10;
  if(bit(mask,n)!==bit(mask,encode(b,a,e)))throw Error("Euclid swap invariant");
  swapChecks++;
  if(a&&b)for(let k=2;k*Math.max(a,b)<100;k++){
   if(bit(mask,n)!==bit(mask,encode(k*a,k*b,e)))throw Error("Euclid scaling invariant");
   scaleChecks++;
  }
 }
 const controls=[["01011",true],["01021",true],["02032",true],["03022",true],["02031",false],["00010",false],["00011",false],["01000",false],["01010",false],["99991",true],["99999",false],["55899",true]];
 for(const [s,t] of controls)if(Boolean(bit(mask,Number(s)))!==t||Boolean(bit(oracle,Number(s)))!==t)throw Error("Euclid control "+s);
 if(K!==9801||positivePairs!==9801||memberChecks!==100000||swapChecks!==100000||
 JSON.stringify(histogram)!==JSON.stringify([0,847,1756,2454,2366,1518,658,178,22,2]))throw Error("Euclid census");
 return {mask,K,positivePairs,memberChecks,swapChecks,scaleChecks,histogram,controls:controls.length};
}
const euclid028Verified=verifyEuclid028();
if(digest(euclid028Verified.mask)!=="33bd9fbffb918e9549a8947016b8fc6984bbb1ab7d0023116afac04eee28a364")throw Error("Euclid frozen digest");
if(research95.length!==95||new Set(research95.map(r=>r.id)).size!==95||research95.some(r=>r.id==="V410_028")||hardRules.length!==87)throw Error("Euclid scope");
const euclid028Expanded=cycle23Audit(research95,euclid028Verified);
const euclid028Conditional=conditionalNovelty(research95,euclid028Verified.mask,100000);
const euclid028Replacement=boundedReplacement(research95,{id:"V410_028",mask:euclid028Verified.mask},100000);
if(euclid028Expanded.atoms!==99495||euclid028Expanded.minErrors>443||
 euclid028Conditional.targetMinErrors!==euclid028Expanded.minErrors||
 euclid028Conditional.qualified!==euclid028Expanded.nonemptyAtMost100.length||
 euclid028Replacement.pairs!==4465||euclid028Replacement.two.loss<euclid028Expanded.minErrors||
 euclid028Conditional.qualifying.some(r=>!euclid028Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("Euclid cross-audit");
const {mask:euclid028Mask,...euclid028Counts}=euclid028Verified;
const euclid028Gate=euclid028Expanded.aliases.length===0&&euclid028Expanded.complements.length===0&&euclid028Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_028",rule:"positive Euclidean division-block length",...euclid028Counts,maskSha256:digest(euclid028Mask),euclid028Expanded,euclid028Conditional:{...euclid028Conditional,qualifying:euclid028Conditional.qualifying.map(({witness,...row})=>row)},euclid028Replacement,staticGate:euclid028Gate,decision:"research-only pending frozen full-library and platform evidence"}));
/* STATE: R1/R2 partial; R5 unchanged; R3/R4 not measured.
 * Internal five-function review: exact step convention, distinct trajectory
 * statistic, zero/leading-zero and final-step controls, separate oracle,
 * unchanged scope and acceptance. No external review. N0/E1/V3 isolated.
 * Mission alignment conforms: one interpretable new rule, no redundant
 * archive work or lowered gate. Cross-project overlap unverified.
 * Next sole task: verify frozen 028 full-library output and platform CI,
 * reject or package based on unchanged gate; preserve all negatives.
 */


/** V4.1 cap-aware conditional structural envelope, 2026-12-05.
 * INTERNAL/AI_AUTHORED; MCAR 2.0, PL5-R1/R2, sole task.
 * Parent d667333dd20f35e40cdb464a3fa6e72827182631; four parent PR CI successful:
 * 47495655120/47495655168/47495655110/47495655162.
 * Mission charter and origin calibration read at parent; earliest full
 * origin remains missing; current direct authorization A, dated prior
 * authorization summaries B. Prior 027/028 rejection retained.
 * Cross-discussion search found earlier Boolean-rank, contribution and
 * overlap work but no verified distinct cap-aware conditional envelope
 * implementation; no import and no claim of originality.
 *
 * Hypothesis: under the existing two-rule gate, full-domain splitting
 * is insufficient; a size-aware per-reference exact upper bound
 * separates structural impossibility from a failed candidate.
 * Let N be domain size, S reference size, T frozen target size, H the
 * sum of floor(atom size/2) over atoms retained by the reference.
 * Strict marginals and cap C force L=max(1,S+T-N), U=min(C,S-1,T-1).
 * If L>U no valid intersection exists. For fixed intersection size k,
 * the maximal possible conditional Boolean disagreement is
 * min(k,S-k,H). Proof: upper bound by target and complement counts and
 * atom minorities. For k<=H allocate k members without exceeding
 * floor(size/2) in any atom; for k>=S-H use the symmetric complement;
 * in between distribute k-H additional members to odd atoms only,
 * leaving every atom's minority unchanged. Thus the bound is attained
 * for abstract subsets of the reference, and any T-k outside members
 * can be selected because k>=S+T-N and k<=T. Maximizing over the interval
 * gives min(H,U,S-L); floor(S/2) is already bounded by H.
 * This is a finite-set capacity identity, not a new filtering rule or
 * a theorem of mathematical originality. Attainability by a fixed
 * interpretable rule is not implied; no subset is constructed.
 * Acceptance: exhaustive four-member truth-table oracle for all two
 * reference masks, target cardinalities and cap values; full 95-mask
 * structural census, prior conditional losses below bounds, frozen
 * 95/87 scope, same cross-platform CI. No target/member identities
 * emitted, no parameter search, no altered assets/defaults/score.
 * Budget: reuse existing profile and test entrypoint, no extra CI jobs.
 * Negative result lineage: 013/015/017/019/023/025/027/028 rejected;
 * 016 correction and 024/026 conditional negatives retained.
 * Local isolated oracle actually executed: {"checks":10240,"targets":1920}.
 * N0, V1 isolated oracle, E1 toy; full inventory/CI not yet verified.
 */

function conditionalEnvelopeV410(N,S,T,H,cap){
 if(![N,S,T,H,cap].every(Number.isSafeInteger)||N<1||S<0||S>N||T<0||T>N||H<0||H>Math.floor(S/2)||cap<1)throw Error("conditional envelope input");
 const lo=Math.max(1,S+T-N),hi=Math.min(cap,S-1,T-1);
 if(lo>hi)return {feasible:false,lo,hi,maxErrors:0};
 return {feasible:true,lo,hi,maxErrors:Math.min(H,hi,S-lo)};
}
function testConditionalEnvelopeV410(){
 let checks=0,targets=0;
 const pop=x=>{let s=0;while(x){s+=x&1;x>>>=1}return s};
 for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const sig=Array.from({length:4},(_,n)=>((a>>n)&1)+2*((b>>n)&1));
  for(const [i,r] of [a,b].entries()){
   const S=pop(r),sizes=[0,0,0,0];for(let n=0;n<4;n++)if((r>>n)&1)sizes[sig[n]]++;
   const H=sizes.reduce((s,x)=>s+Math.floor(x/2),0);
   const actual=Array.from({length:5},()=>[]);
   for(let t=0;t<16;t++){
    const k=pop(t&r),T=pop(t);
    if(!k||k>=T||k>=S)continue;
    let best=5;
    for(let f=0;f<16;f++){
     let error=0;for(let n=0;n<4;n++)error+=Number(((f>>sig[n])&1)!==((t&r)>>n&1));
     best=Math.min(best,error);
    }
    actual[T].push({k,best});targets++;
   }
   for(let T=0;T<=4;T++)for(let cap=1;cap<=4;cap++){
    const rows=actual[T].filter(x=>x.k<=cap),x=conditionalEnvelopeV410(4,S,T,H,cap);
    if(x.feasible!==Boolean(rows.length)||x.maxErrors!==Math.max(0,...rows.map(x=>x.best))||
      (rows.length&&(x.lo!==Math.min(...rows.map(x=>x.k))||x.hi!==Math.max(...rows.map(x=>x.k)))))throw Error("conditional envelope oracle "+[a,b,i,T,cap]);
    checks++;
   }
  }
 }
 return {checks,targets};
}
const capEnvelopeToyV410=testConditionalEnvelopeV410();
if(capEnvelopeToyV410.checks!==10240||capEnvelopeToyV410.targets!==1920)throw Error("conditional envelope toy census");
const capEnvelopeProfileV410=residualAtomProfileV4057(research95,100000);
if(capEnvelopeProfileV410.atoms!==99495||capEnvelopeProfileV410.referenceCount!==95||hardRules.length!==87)throw Error("conditional envelope frozen scope");
const capEnvelopeRunsV410=[
 {id:"V410_027",targetK:pick027Counts.K,expanded:pick027Expanded,conditional:pick027Conditional},
 {id:"V410_028",targetK:euclid028Counts.K,expanded:euclid028Expanded,conditional:euclid028Conditional}
].map(({id,targetK,expanded,conditional})=>{
 const rows=expanded.pairs.map((p,i)=>{
  const r=capEnvelopeProfileV410.referenceCapacity[i],S=p.both+p.onlyReference;
  if(r.id!==p.id||p.both+p.onlyTarget!==targetK)throw Error("conditional envelope reference drift");
  const q=conditionalEnvelopeV410(100000,S,targetK,r.maxMinority,100);
  const observed=conditional.qualifying.find(x=>x.id===p.id);
  if(observed&&(!q.feasible||observed.both<q.lo||observed.both>q.hi||observed.minErrors>q.maxErrors))throw Error("conditional envelope observed bound");
  return {id:p.id,S,H:r.maxMinority,...q,qualified:Boolean(observed),observedErrors:observed?.minErrors??null};
 });
 if(rows.filter(r=>r.qualified).length!==conditional.qualified)throw Error("conditional envelope qualification");
 return {id,targetK,feasibleReferences:rows.filter(r=>r.feasible).length,
  feasiblePositiveCapacity:rows.filter(r=>r.feasible&&r.maxErrors>0).length,
  qualifiedPositiveCapacity:rows.filter(r=>r.qualified&&r.maxErrors>0).length,
  qualifiedZeroCapacity:rows.filter(r=>r.qualified&&r.maxErrors===0).length,
  qualifiedPositiveObserved:rows.filter(r=>r.qualified&&r.observedErrors>0).length,rows};
});
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"cap-aware conditional structural envelope",toy:capEnvelopeToyV410,referenceCount:95,defaultCount:87,atoms:capEnvelopeProfileV410.atoms,cap:100,runs:capEnvelopeRunsV410}));
/* STATE: R1/R2 partial, R5 unchanged, R3/R4 not measured.
 * Mission alignment conforms: exact capacity diagnostic corrects the
 * discovery path after two failed conditional screens; no new asset.
 * Internal self-review: strict marginals, feasibility, attainable
 * minority bound, exhaustive oracle, predecessor scope and budget.
 * Not external review. No historical coverage or cost improvement claim.
 * Next sole task: verify frozen 95-mask envelope output on both
 * platforms and distinguish structural impossibility from unsuccessful
 * rule families before freezing the next interpretable rule. Do not
 * change gate or encode member identities.
 */

/** V4.1 candidate 029: ordered first-free allocation feasibility.
 * INTERNAL/AI_AUTHORED; 2026-12-05; MCAR 2.0 PL5-R1/R2; sole task.
 * Parent 8d1bf0cb49027ba8ff739d98c7c6280c6cf235c3; four parent PR CI successful:
 * 47505765001/47505765031/47505765029/47505764998.
 * Read origin calibration, protected mission charter and capacity
 * acceptance commit. A=current explicit authorization; B=2026-11-01,
 * 11-23 and 11-30 dated summaries; earliest complete origin missing.
 * Cross-discussion search: existing 026 same SHA, earlier polynomial,
 * finite-field and Boolean combination work; no verified distinct
 * implementation of this predicate. Do not duplicate imported assets.
 * Freeze five digits as preferences for five ordered slots 0..4;
 * sequentially allocate first free slot >= preference, retain iff
 * all five allocations succeed. No member-specific exceptions,
 * parameters, family sweep, historical input or rule tuning.
 * Classical parking-function criterion: sorted d[i]<=i (zero-based).
 * Konheim & Weiss, An Occupancy Discipline and Applications,
 * SIAM J Appl Math 14 (1966), 1266-1274; initial bibliographic
 * comparison via https://mathworld.wolfram.com/ParkingFunction.html
 * (original paper not inspected). Classical count 6^4=1296.
 * Unlike 016 prefix-tree depth, 018 ordered graph edges, 023
 * factorial-radix involution or 028 integer recurrence, this encodes
 * feasible ordered slot allocation; actual novelty remains subject to
 * full-inventory semantic and conditional gates. No originality claim.
 * Prewritten acceptance: independent allocation vs sorted predicate
 * full-domain equality, rotation/reversal, ten controls, frozen
 * packed SHA256; no aliases or complements; at least one strict
 * two-rule intersection 1<=K<=100 with positive conditional
 * minimum Boolean difference; bounded replacement and all required CI.
 * Also use existing cap envelope to cross-check observed losses.
 * Failure preserves negative evidence; 95/87 scope fixed. Smaller
 * standalone cardinality is not quality or historical coverage.
 * Local isolated JS verification {"K":1296,"memberChecks":100000,"rotationChecks":100000,"reverseChecks":100000,"controls":10}.
 * Independent Python cumulative-count vs allocation full-domain
 * parity: K=1296, packed fingerprint verified. Full repo not run.
 * Preserve 013/015/017/019/023/025/027/028 rejection, 016 correction,
 * 024/026 conditional negatives and intermittent CI timeout lineage.
 * No new CI jobs, historical data, default, score or registry changes.
 */
function verifyParking029(){
 const encode=d=>d.reduce((s,x)=>10*s+x,0);
 const decode=n=>Array.from(String(n).padStart(5,"0"),Number);
 const direct=d=>[...d].sort((a,b)=>a-b).every((x,i)=>x<=i);
 const mask=new Uint8Array(12500),oracle=new Uint8Array(12500);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 let K=0,memberChecks=0,rotationChecks=0,reverseChecks=0;
 for(let n=0;n<100000;n++){
  const d=decode(n);
  // Independent constructive oracle: sequential first-free allocation.
  const used=new Uint8Array(5);let count=0;
  for(const x of d){let j=x;while(j<5&&used[j])j++;if(j===5||j>5)break;used[j]=1;count++}
  if(count===5)oracle[n>>3]|=1<<(n&7);
  const keep=direct(d);
  if(Number(keep)!==bit(oracle,n))throw Error("parking member mismatch");
  if(keep){mask[n>>3]|=1<<(n&7);K++}memberChecks++;
 }
 for(let n=0;n<100000;n++){
  const d=decode(n),v=bit(mask,n);
  if(v!==bit(mask,encode([...d.slice(1),d[0]])))throw Error("parking rotation");
  if(v!==bit(mask,encode([...d].reverse())))throw Error("parking reversal");
  rotationChecks++;reverseChecks++;
 }
 const controls=[["00000",true],["01234",true],["43210",true],["00144",false],["11111",false],["00004",true],["00005",false],["44440",false],["00900",false],["00123",true]];
 for(const [s,t] of controls)if(Boolean(bit(mask,Number(s)))!==t)throw Error("parking control "+s);
 if(K!==1296||memberChecks!==100000||rotationChecks!==100000||reverseChecks!==100000)throw Error("parking census");
 return {mask,K,memberChecks,rotationChecks,reverseChecks,controls:controls.length};
}
const parking029Verified=verifyParking029();
if(digest(parking029Verified.mask)!=="3411ec1ca8111e5e167ce6a4eda736c016d94c73a30efe3bfbcedc4ead50751c")throw Error("parking frozen digest");
if(research95.length!==95||new Set(research95.map(r=>r.id)).size!==95||research95.some(r=>r.id==="V410_029")||hardRules.length!==87)throw Error("parking scope");
const parking029Expanded=cycle23Audit(research95,parking029Verified);
const parking029Conditional=conditionalNovelty(research95,parking029Verified.mask,100000);
const parking029Replacement=boundedReplacement(research95,{id:"V410_029",mask:parking029Verified.mask},100000);
if(parking029Expanded.atoms!==99495||
 parking029Conditional.targetMinErrors!==parking029Expanded.minErrors||
 parking029Conditional.qualified!==parking029Expanded.nonemptyAtMost100.length||
 parking029Replacement.pairs!==4465||parking029Replacement.two.loss<parking029Expanded.minErrors||
 parking029Conditional.qualifying.some(r=>!parking029Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("parking cross-audit");
const parking029Capacity=parking029Expanded.pairs.map((p,i)=>{
 const r=capEnvelopeProfileV410.referenceCapacity[i],S=p.both+p.onlyReference;
 if(r.id!==p.id)throw Error("parking capacity order");
 const bound=conditionalEnvelopeV410(100000,S,parking029Verified.K,r.maxMinority,100);
 const observed=parking029Conditional.qualifying.find(q=>q.id===p.id);
 if(observed&&(!bound.feasible||observed.both<bound.lo||observed.both>bound.hi||observed.minErrors>bound.maxErrors))throw Error("parking capacity bound");
 return {id:p.id,S,H:r.maxMinority,...bound,qualified:Boolean(observed),observedErrors:observed?.minErrors??null};
});
const {mask:parking029Mask,...parking029Counts}=parking029Verified;
const parking029Gate=parking029Expanded.aliases.length===0&&parking029Expanded.complements.length===0&&parking029Conditional.strictNew>0;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_029",rule:"ordered first-free allocation feasibility",...parking029Counts,maskSha256:digest(parking029Mask),parking029Expanded,parking029Conditional:{...parking029Conditional,qualifying:parking029Conditional.qualifying.map(({witness,...row})=>row)},parking029Replacement,parking029Capacity,staticGate:parking029Gate,decision:"research-only pending frozen full-library and platform evidence"}));
/* STATE: R1/R2 partial; R5 unchanged; R3/R4 not measured.
 * Internal self-review: exact sorted/allocation equivalence, leading
 * zeros and overflow controls, separate Python and JS oracles,
 * prior family comparison and immutable acceptance conditions.
 * N1/V3 isolated/E1; no external review or full repository run.
 * Mission conforms; returned to rule discovery after capacity work.
 * Cross-project overlap not independently verified. Next sole task:
 * verify frozen 029 full-library output and all required CI, retain
 * rejection or package based on unchanged gate.
 */


/** V4.1 candidate 030: integer-valued cubic interpolation filter.
 * INTERNAL/AI_AUTHORED; 2026-12-05; MCAR 2.0 PL5-R1/R2; sole task.
 * Parent 97b6708b83f0406a492882d07fe1a66ad2e0d0ea, four parent PR CI successful:
 * 47515549725/47515549755/47515549701/47515549697.
 * Read protected charter, 2026-12-01 calibration and 029 rejection ledger.
 * A=current explicit authorization; B=2026-11-01, 11-23 and 11-30
 * dated summaries; earliest complete origin missing. Cross-discussion
 * retrieval found the same prior 026 and 027-029 work, but no verified
 * distinct integer interpolation implementation or semantic fingerprint.
 * No import or mathematical originality claim; cross-project overlap
 * not independently exhausted. PR #11/#13 remain draft, Issue #12 open,
 * associated PR CI 5/5 and 10/10 success; main c0e38040ec5f389d6444e64b90e7adc42adfca62.
 *
 * Frozen definition: the five ordered decimal digits are values at
 * consecutive integer arguments 0..4 of an integer-valued polynomial
 * of degree at most three. Include constants and lower degrees.
 * Equivalently fourth forward difference is zero. Newton's binomial
 * basis interpolates the first four integer values with integer
 * coefficients in that basis; its value at 4 is uniquely determined.
 * No fitted parameters, no historical input, no member-specific
 * exceptions. Classical finite-difference interpolation, N0.
 * Near-neighbor code checked: 007 constrains nonzero second differences
 * modulo 11; 010 treats digits as coefficients and factors over F5.
 * Here exact integer evaluations rather than residue conditions or
 * coefficient factorization. Different definitions do not prove
 * independent contribution. Frozen SHA and 95/87 scope below.
 * Acceptance: separate Newton-basis construction, direct integer
 * formula and isolated Python recursive differences agree on all
 * 100000 members; reversal/reflection invariants and controls.
 * Existing full-domain signature audit first: zero minErrors,
 * alias/complement or zero eligible intersections is a sufficient
 * rejection certificate, so do not run the costlier remaining audits.
 * Otherwise verify exact conditional novelty; if strictNew is zero,
 * reject without bounded replacement. Only survivors execute existing
 * 4465-pair replacement audit. This short-circuit cannot pass any rule
 * rejected by the frozen gate: gate is conjunction of no alias or
 * complement and at least one eligible reference with positive
 * conditional minimum Boolean difference. Conditional loss cannot
 * exceed full-domain loss; qualifying references are identical by
 * pair conservation. Preserve all executed negative evidence and
 * explicitly distinguish skipped checks from computed zeros.
 * Existing 029 negative is a control for early rejection; no timing
 * improvement claimed. No new workflow or budget, no registry change.
 * Isolated Node and Python full-domain parity K=1550, matching packed
 * SHA256, 100000 members/reversal and Node reflection checks; full
 * repository not locally executed. One original Node control list
 * repeated 00000; replaced duplicate with 00010 (direct false).
 * N0/V3 isolated member construction/E1, not full-library acceptance.
 * Preserve 013/015/017/019/023/025/027/028/029 rejection, 016 correction,
 * 024/026 conditional negatives and intermittent CI timeout lineage.
 */
function verifyCubic030(){
 const decode=n=>Array.from(String(n).padStart(5,"0"),Number),bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const keep=d=>d[0]-4*d[1]+6*d[2]-4*d[3]+d[4]===0;
 const mask=new Uint8Array(12500),oracle=new Uint8Array(12500);
 let K=0,memberChecks=0,reverseChecks=0,reflectionChecks=0;
 for(let n=0;n<10000;n++){
  let a=Array.from(String(n).padStart(4,"0"),Number);const coeff=[a[0]];
  while(a.length>1){a=a.slice(1).map((x,i)=>x-a[i]);coeff.push(a[0])}
  const e=coeff[0]+4*coeff[1]+6*coeff[2]+4*coeff[3];
  if(e>=0&&e<=9){const j=10*n+e;oracle[j>>3]|=1<<(j&7)}
 }
 for(let n=0;n<100000;n++){
  const d=decode(n),v=keep(d);
  if(Number(v)!==bit(oracle,n))throw Error("cubic oracle");
  if(v){mask[n>>3]|=1<<(n&7);K++}memberChecks++;
  if(v!==keep([...d].reverse()))throw Error("cubic reversal");reverseChecks++;
  if(v!==keep(d.map(x=>9-x)))throw Error("cubic reflection");reflectionChecks++;
 }
 const controls=[["00000",true],["01234",true],["43210",true],["01490",false],["99999",true],["01235",false],["00136",true],["00001",false],["98765",true],["00010",false]];
 for(const [s,t] of controls)if(Boolean(bit(mask,Number(s)))!==t||Boolean(bit(oracle,Number(s)))!==t)throw Error("cubic control "+s);
 if(K!==1550||memberChecks!==100000||reverseChecks!==100000||reflectionChecks!==100000)throw Error("cubic census");
 return {mask,K,memberChecks,reverseChecks,reflectionChecks,controls:controls.length};
}
function earlyReject030(expanded){
 if(expanded.aliases.length||expanded.complements.length)return "alias_or_complement";
 if(expanded.minErrors===0)return "zero_full_domain_difference";
 if(!expanded.nonemptyAtMost100.length)return "no_eligible_intersection";
 return null;
}
if(earlyReject030(parking029Expanded)!=="zero_full_domain_difference"||parking029Gate)throw Error("cubic prefilter negative control");
const cubic030Verified=verifyCubic030();
if(digest(cubic030Verified.mask)!=="673aae8e25f57ba493fd4143439d33e2ce430a52fae741dd1d9fb04610697a2d")throw Error("cubic frozen digest");
if(research95.length!==95||new Set(research95.map(r=>r.id)).size!==95||research95.some(r=>r.id==="V410_030")||hardRules.length!==87)throw Error("cubic frozen scope");
const cubic030Expanded=cycle23Audit(research95,cubic030Verified);
if(cubic030Expanded.atoms!==99495||cubic030Expanded.minErrors>capEnvelopeProfileV410.maxMinority)throw Error("cubic structural bound");
let cubic030Reject=earlyReject030(cubic030Expanded),cubic030Conditional=null,cubic030Replacement=null;
if(cubic030Reject===null){
 const c=conditionalNovelty(research95,cubic030Verified.mask,100000);
 if(c.targetMinErrors!==cubic030Expanded.minErrors||c.qualified!==cubic030Expanded.nonemptyAtMost100.length||
 c.qualifying.some(r=>!cubic030Expanded.nonemptyAtMost100.some(p=>p.id===r.id&&p.K===r.both&&p.targetMarginal===r.onlyReference&&p.referenceMarginal===r.onlyTarget)))throw Error("cubic cross-audit");
 for(const row of c.qualifying){
  const p=cubic030Expanded.pairs.find(x=>x.id===row.id),r=capEnvelopeProfileV410.referenceCapacity.find(x=>x.id===row.id);
  const b=conditionalEnvelopeV410(100000,p.both+p.onlyReference,cubic030Verified.K,r.maxMinority,100);
  if(!b.feasible||row.minErrors>b.maxErrors||row.both<b.lo||row.both>b.hi)throw Error("cubic capacity bound");
 }
 cubic030Conditional={...c,qualifying:c.qualifying.map(({witness,...row})=>row)};
 if(c.strictNew===0)cubic030Reject="zero_conditional_difference";
 else{
  cubic030Replacement=boundedReplacement(research95,{id:"V410_030",mask:cubic030Verified.mask},100000);
  if(cubic030Replacement.pairs!==4465||cubic030Replacement.two.loss<cubic030Expanded.minErrors)throw Error("cubic bounded replacement");
 }
}
const {mask:cubic030Mask,...cubic030Counts}=cubic030Verified;
console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:"V410_030",rule:"integer-valued cubic interpolation",...cubic030Counts,maskSha256:digest(cubic030Mask),cubic030Expanded,cubic030Conditional,cubic030Replacement,earlyReject:cubic030Reject,staticGate:cubic030Reject===null,decision:"research-only pending frozen full-library and platform evidence"}));
/* STATE: R1/R2 partial, R5 unchanged, R3/R4 not measured.
 * Internal self-review: exact fourth difference, Newton construction,
 * lower degree inclusion, leading-zero controls, symmetry, fixed gate,
 * explicit skipped vs zero distinction; no independent external review.
 * Mission alignment conforms: one frozen interpretable candidate,
 * rejection-first route after 029; not a new mathematical theorem.
 * Next sole task: inspect frozen 030 full-library and all required CI;
 * retain negative evidence or package only if frozen gate passes.
 */

// V410_031 uses the frozen 95-rule profile and the same eligibility test as 030.
{
 const id = 'V410_031', domain = 100000, cap = 100;
 const {mask, K, ...checks} = verifyCyclicLanding031();
 if (digest(mask) !== 'b663d762b7675a0bd8f95b9b9496c3ab424e4fcfbc6da64ab20edd8b68c49d87')
  throw Error('cyclic landing frozen fingerprint');
 if (K !== 3840 || research95.length !== 95 || research95.some(r => r.id === id) || hardRules.length !== 87)
  throw Error('cyclic landing frozen scope or count');
 const expanded = cycle23Audit(research95, {mask, K});
 // Rule 012 restricts the same landing permutation to cycle type (2,3).
 const cycle23Pair = expanded.pairs.find(p => p.id === 'V410_012');
 if (!cycle23Pair || cycle23Pair.both !== 640 || cycle23Pair.onlyReference !== 0)
  throw Error('cyclic landing must contain all 640 members of rule 012');
 if (expanded.atoms !== 99495 || expanded.minErrors > capEnvelopeProfileV410.maxMinority)
  throw Error('cyclic landing residual profile');
 let earlyReject = earlyReject030(expanded), conditional = null, replacement = null;
 if (earlyReject === null) {
  conditional = conditionalNovelty(research95, mask, domain, cap);
  if (conditional.targetMinErrors !== expanded.minErrors || conditional.qualified !== expanded.nonemptyAtMost100.length)
   throw Error('cyclic landing conditional census');
  for (const row of conditional.qualifying) {
   const pair = expanded.nonemptyAtMost100.find(p => p.id === row.id);
   if (!pair || pair.K !== row.both || pair.targetMarginal !== row.onlyReference || pair.referenceMarginal !== row.onlyTarget)
    throw Error('cyclic landing pair mismatch: ' + row.id);
   const capacity = capEnvelopeProfileV410.referenceCapacity.find(r => r.id === row.id);
   const bounds = conditionalEnvelopeV410(domain, row.both + row.onlyReference, K, capacity.maxMinority, cap);
   if (!bounds.feasible || row.minErrors > bounds.maxErrors || row.both < bounds.lo || row.both > bounds.hi)
    throw Error('cyclic landing conditional bound: ' + row.id);
  }
  if (conditional.strictNew === 0) earlyReject = 'zero_conditional_difference';
 }
 if (earlyReject === null) {
  replacement = boundedReplacement(research95, {id, mask}, domain);
  if (replacement.pairs !== 4465 || replacement.two.loss < expanded.minErrors)
   throw Error('cyclic landing bounded replacement');
 }
 // Frozen full-domain outcome, checked only after both audits compute their result.
 if (expanded.splitAtoms !== 29 || expanded.minErrors !== 29 || conditional?.qualified !== 7 ||
     earlyReject !== 'zero_conditional_difference' || replacement !== null)
  throw Error('cyclic landing frozen 95-rule screening result changed');
 console.log(JSON.stringify({classification: 'INTERNAL/AI_AUTHORED', candidate: id, rule: 'cyclic landing permutation',
  K, ...checks, maskSha256: digest(mask), expanded, conditional, replacement,
  strictNew: conditional?.strictNew ?? null, earlyReject, staticGate: earlyReject === null,
  decision: earlyReject === null ? 'passed static screen' : 'rejected by static screen'}));
}


/** V410_032: six-mark distinct-distance (Golomb ruler) filter.
 * INTERNAL/AI_AUTHORED; 2026-12-05; MCAR 2.0 R1/R2; one candidate.
 * Parent 545e05f555ac69310ee179b4280b9c76a4e83ac3, PR #34 draft.
 * Parent associated Actions 47527205353/47527205352/47527205456/
 * 47527205342/47527199185 all success; new SHA not yet verified.
 * Read charter, origin calibration, 026 asset STATE and 031 rejection.
 * A=current authorization; B=2026-11-01/11-23/11-30 summaries;
 * earliest full origin absent. Cross-discussion search recovered the
 * 2026-12-01 unified registry constraint and 026 index, no distinct
 * 032 implementation or fingerprint; search not exhaustive.
 * Main and specified branch heads unchanged; PR #11/#13 draft,
 * Issue #12 open. Do not repeat prior rejected 027-031 structures.
 * Frozen definition: digits are five strictly positive successive gaps
 * between six increasing integer marks starting at 0; all 15 distances
 * are distinct. Equivalently all nonempty contiguous interval sums
 * differ. No parameters or historical input. Classical Golomb ruler
 * definition: https://mathworld.wolfram.com/GolombRuler.html (N1).
 * Nearest 002 checks equal sums of distinct digit values, not distances
 * among cumulative ordered marks; 031 uses modular landing positions.
 * Different definitions alone do not establish independent contribution.
 * Hypothesis: at least one eligible 1..100 intersection has positive
 * conditional Boolean difference with strict two-sided marginal.
 * Gate identical to 030/031; reject aliases/complements or zero
 * full-domain/conditional difference. Only survivors run bounded
 * replacement; skip is not a measured zero. Frozen 95/87 scope.
 * Independently executed Python direct interval sums: K=2502,
 * packed SHA256 59ca4ca00a15be9f38bd6259bc539f412dc300fe4b97ee3e0dc1dbc3ff98382d.
 * Isolated JS direct vs constructive prefix extension executed for
 * 100000 members and 100000 reversals; all agree, K=2502.
 * Static compression 97.498%; not an admission criterion by itself.
 * V3 isolated/E1/N1, no external review or full-library result yet.
 * No registry, history, default, or budget modification.
 */
{
 const id='V410_032', domain=100000, cap=100;
 function keep(d){
  if(d.includes(0))return false;
  const used=new Set();
  for(let i=0;i<5;i++){
   let s=0;
   for(let j=i;j<5;j++){s+=d[j];if(used.has(s))return false;used.add(s)}
  }
  return true;
 }
 const mask=new Uint8Array(12500), oracle=new Uint8Array(12500);
 const bit=(m,n)=>Boolean((m[n>>3]>>(n&7))&1);
 function extend(marks,gaps,dist){
  if(gaps.length===5){const n=gaps.reduce((s,x)=>s*10+x,0);oracle[n>>3]|=1<<(n&7);return}
  for(let v=1;v<=9;v++){
   const x=marks[marks.length-1]+v, ds=marks.map(y=>x-y);
   if(ds.some(z=>dist.has(z)))continue;
   extend([...marks,x],[...gaps,v],new Set([...dist,...ds]));
  }
 }
 extend([0],[],new Set());
 let K=0,memberChecks=0,reverseChecks=0;
 for(let n=0;n<domain;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),v=keep(d);
  if(v!==bit(oracle,n))throw Error('Golomb construction mismatch');
  if(v!==keep(d.slice().reverse()))throw Error('Golomb reversal');
  if(v){mask[n>>3]|=1<<(n&7);K++}
  memberChecks++;reverseChecks++;
 }
 const controls=[['12458',true],['85421',true],['00000',false],['11234',false],['12345',false]];
 for(const [s,v] of controls)if(bit(mask,Number(s))!==v||bit(oracle,Number(s))!==v)throw Error('Golomb control '+s);
 if(K!==2502||memberChecks!==domain||reverseChecks!==domain||digest(mask)!=='59ca4ca00a15be9f38bd6259bc539f412dc300fe4b97ee3e0dc1dbc3ff98382d')throw Error('Golomb frozen census');
 if(research95.length!==95||research95.some(r=>r.id===id)||hardRules.length!==87)throw Error('Golomb frozen scope');
 const expanded=cycle23Audit(research95,{mask,K});
 if(expanded.atoms!==99495||expanded.minErrors>capEnvelopeProfileV410.maxMinority)throw Error('Golomb residual profile');
 let earlyReject=earlyReject030(expanded),conditional=null,replacement=null;
 if(earlyReject===null){
  conditional=conditionalNovelty(research95,mask,domain,cap);
  if(conditional.targetMinErrors!==expanded.minErrors||conditional.qualified!==expanded.nonemptyAtMost100.length)throw Error('Golomb conditional census');
  for(const row of conditional.qualifying){
   const pair=expanded.nonemptyAtMost100.find(p=>p.id===row.id);
   if(!pair||pair.K!==row.both||pair.targetMarginal!==row.onlyReference||pair.referenceMarginal!==row.onlyTarget)throw Error('Golomb pair mismatch');
   const capacity=capEnvelopeProfileV410.referenceCapacity.find(r=>r.id===row.id);
   const b=conditionalEnvelopeV410(domain,row.both+row.onlyReference,K,capacity.maxMinority,cap);
   if(!b.feasible||row.minErrors>b.maxErrors||row.both<b.lo||row.both>b.hi)throw Error('Golomb conditional bound');
  }
  if(conditional.strictNew===0)earlyReject='zero_conditional_difference';
 }
 if(earlyReject===null){
  replacement=boundedReplacement(research95,{id,mask},domain);
  if(replacement.pairs!==4465||replacement.two.loss<expanded.minErrors)throw Error('Golomb bounded replacement');
 }
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',candidate:id,rule:'six-mark distinct-distance',K,memberChecks,reverseChecks,controls:controls.length,maskSha256:digest(mask),expanded,conditional,replacement,earlyReject,staticGate:earlyReject===null,decision:'research-only pending cross-platform evidence'}));
}
/* STATE: mission conforms. R1/R2 partial (new frozen structural
 * candidate and independent member oracle); R5 unchanged; R3/R4 not
 * measured. Internal self-review: positive gaps, zero and collision
 * controls, distinct-distance construction, reversal, frozen gate and
 * explicit skipped checks. No mathematical originality or cross-project
 * contribution claimed. 013/015/017/019/023/025/027-031 negative
 * evidence preserved; 016 correction and 024/026 conditional negatives
 * preserved. Next sole task: inspect actual 032 full-library results and
 * new-SHA CI, preserve rejection or package only if gate and CI pass.
 */


/** V4.1 residual orbit witness audit, 2026-12-05. INTERNAL/AI_AUTHORED.
 * PL5-R1/R2, single task, no candidate tuning. Parent 680a1d97c7c65138ea455bf1b29caf867ab241d6:
 * PR CI 47537893149/47537893084/47537893208/47537893213 and push
 * 47537889174 successful. Read MCAR2_PL5_CHARTER_STATE_20261202.md,
 * PROJECT_ORIGIN_CALIBRATION_20261201.md, 026 and 032 evidence.
 * Current direct authorization A, dated 2026-11-01/23/30 summaries B;
 * earliest full origin missing. Reuse calibrated baseline. No new
 * cross-discussion implementation established, no external originality claim.
 * 027–032 rejection lineage retained. Prior cap-envelope is unrestricted;
 * this diagnostic adds a symmetry restriction, rather than redoing it.
 * Freeze four family restrictions: none, reversal, digit reflection,
 * joint reversal and reflection. For each old reference R and same-signature
 * pair u,v in R, ask whether ANY union of symmetry orbits can distinguish
 * the pair and yield 1..100 intersection with both strict marginals.
 * The target cardinality is not fixed; no union is actually constructed.
 * Necessity: if both lie in one orbit, impossible. Otherwise orient the
 * pair: include orbit A, exclude orbit B. The reference-only margin is
 * already witnessed by the excluded member. If A has an outside member,
 * it alone suffices provided its intersection is <= cap. Otherwise some
 * distinct orbit with an outside member must be included; selecting just
 * A and this one orbit suffices, if their intersection sum <= cap.
 * This proves exact pair-level feasibility for arbitrary invariant sets,
 * not simultaneous feasibility for all pairs or a rule's quality.
 * Primary uses explicit residual pairs and two smallest outside-orbit
 * intersection counts. Oracle uses orbit multiplicities and a cumulative
 * count of outside orbits, excluding B. Direct signature and successive
 * partition refinement agree on every domain member. Exhaustive oracle
 * independently enumerates invariant subsets on four-member toy domains.
 * Local toy checks 8192 passed; full-domain orbit counts 100000/50500/
 * 50000/25250 checked in isolation. Full 95-mask run/CI still pending.
 * Output aggregate counts only, no member IDs, witnesses, candidate masks
 * or parameters selected from individual residual members. Exact pair
 * counts are not simultaneous independent exclusions or minimum error.
 * Budget existing CI jobs only; R3/R4 not measured, R5 unchanged.
 * N0/V2 proof plus V1 isolated finite oracle/E1, no external review.
 */
function partitionForWitness(ref,N){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const by=new Map(),lab=new Uint32Array(N);
 for(let n=0;n<N;n++){const s=flatBooleanSignatureV410(ref,n);let g=by.get(s);if(!g){g=[];by.set(s,g)}g.push(n)}
 for(const r of ref){const next=new Map();for(let n=0;n<N;n++){const k=2*lab[n]+bit(r.mask,n);if(!next.has(k))next.set(k,next.size);lab[n]=next.get(k)}}
 const seen=new Set(),groups=[];let members=0,pairs=0,minority=0;
 for(const g of by.values()){const k=lab[g[0]];if(seen.has(k)||g.some(n=>lab[n]!==k))throw Error("independent partition mismatch");seen.add(k);if(g.length>1){groups.push(g);members+=g.length;pairs+=g.length*(g.length-1)/2;minority+=Math.floor(g.length/2)}}
 if(seen.size!==by.size||members-groups.length!==N-by.size)throw Error("partition conservation");
 return {atoms:by.size,groups,members,pairs,minority};
}
function witnessProfile(ref,N,orbit,cap,partition){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const all=new Uint32Array(N);let max=0,orbitCount=0;
 for(let n=0;n<N;n++){const o=orbit[n];if(!Number.isInteger(o)||o<0||o>=N||orbit[o]!==o)throw Error("orbit mapping");all[o]++}
 for(const a of all)if(a){max=Math.max(max,a);orbitCount++}
 const rows=[];
 for(const r of ref){
  const inside=new Uint32Array(N);let S=0;
  for(let n=0;n<N;n++)if(bit(r.mask,n)){inside[orbit[n]]++;S++}
  let first=-1,second=-1;const hist=new Uint32Array(max+1);
  for(let o=0;o<N;o++)if(all[o]>inside[o]){
   hist[inside[o]]++;
   if(first<0||inside[o]<inside[first]){second=first;first=o}
   else if(second<0||inside[o]<inside[second])second=o;
  }
  const pref=Array.from(hist);for(let i=1;i<pref.length;i++)pref[i]+=pref[i-1];
  const primary=(a,b)=>{
   if(a===b||inside[a]>cap)return false;
   if(all[a]>inside[a])return true;
   const o=first===b?second:first;
   return o>=0&&inside[a]+inside[o]<=cap;
  };
  const oracle=(a,b)=>{
   if(a===b||inside[a]>cap)return false;
   if(all[a]>inside[a])return true;
   const lim=Math.min(max,cap-inside[a]);
   return pref[lim]-Number(all[b]>inside[b]&&inside[b]<=lim)>0;
  };
  let pairs=0,separated=0,eligible=0,minority=0,altPairs=0,altSeparated=0,altEligible=0;
  for(const g of partition.groups){
   if(!bit(r.mask,g[0]))continue;
   if(g.some(n=>!bit(r.mask,n)))throw Error("reference not constant in atom");
   minority+=Math.floor(g.length/2);
   for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){
    const a=orbit[g[i]],b=orbit[g[j]];pairs++;
    if(a!==b){separated++;if(primary(a,b)||primary(b,a))eligible++}
   }
   const cnt=new Map();for(const n of g)cnt.set(orbit[n],(cnt.get(orbit[n])??0)+1);
   const cells=[...cnt];altPairs+=g.length*(g.length-1)/2;
   for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++){
    const [a,x]=cells[i],[b,y]=cells[j];altSeparated+=x*y;if(oracle(a,b)||oracle(b,a))altEligible+=x*y;
   }
  }
  if(pairs!==altPairs||separated!==altSeparated||eligible!==altEligible||eligible>separated||separated>pairs)throw Error("orbit witness oracle mismatch");
  rows.push({id:r.id,S,minority,pairs,separated,eligible});
 }
 return {orbitCount,maxOrbitSize:max,positiveReferences:rows.filter(x=>x.eligible>0).length,rows};
}
function testWitnessProfile(){
 let checks=0;const N=4;
 for(const orbit of [[0,1,2,3],[0,0,2,2],[0,0,0,0],[0,1,1,3]])for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const ref=[a,b].map((x,i)=>({id:String(i),mask:Uint8Array.of(x)}));const p=partitionForWitness(ref,N);
  const pop=x=>{let s=0;for(;x;x>>>=1)s+=x&1;return s};
  for(let cap=1;cap<=4;cap++){
   const q=witnessProfile(ref,N,orbit,cap,p);
   for(const [i,r] of [a,b].entries()){
    let eligible=0,pairs=0,separated=0;
    for(let u=0;u<N;u++)for(let v=u+1;v<N;v++){
     if(!((r>>u)&1)||!((r>>v)&1)||[a,b].some(m=>((m>>u)&1)!==((m>>v)&1)))continue;
     pairs++;if(orbit[u]!==orbit[v])separated++;
     let yes=false;
     for(let t=0;t<16;t++){
      if(orbit.some((o,j)=>((t>>o)&1)!==((t>>j)&1)))continue;
      const k=pop(r&t);if(k<1||k>cap||k>=pop(r)||k>=pop(t))continue;
      if(((t>>u)&1)!==((t>>v)&1)){yes=true;break}
     }
     if(yes)eligible++;
    }
    const x=q.rows[i];if(x.eligible!==eligible||x.pairs!==pairs||x.separated!==separated||x.S!==pop(r))throw Error("exhaustive orbit subset oracle");
    checks++;
   }
  }
 }
 return checks;
}
{
 const N=100000,cap=100, p=partitionForWitness(research95,N);
 if(research95.length!==95||hardRules.length!==87||p.atoms!==99495||p.minority!==capEnvelopeProfileV410.maxMinority||
 p.pairs!==capEnvelopeProfileV410.pairCount||p.members!==capEnvelopeProfileV410.residualMembers)throw Error("orbit audit frozen scope");
 const checks=testWitnessProfile();if(checks!==8192)throw Error("orbit toy census");
 const modes=["identity","reverse","reflect","reverse_reflect"];
 const profiles=modes.map((mode,i)=>{
  const o=Array.from({length:N},(_,n)=>{
   const rev=Number(String(n).padStart(5,"0").split("").reverse().join(""));
   return i===0?n:i===1?Math.min(n,rev):i===2?Math.min(n,99999-n):Math.min(n,rev,99999-n,99999-rev);
  });
  const q=witnessProfile(research95,N,o,cap,p);
  if(q.orbitCount!==[100000,50500,50000,25250][i]||q.rows.some((r,j)=>r.id!==capEnvelopeProfileV410.referenceCapacity[j].id||r.minority!==capEnvelopeProfileV410.referenceCapacity[j].maxMinority))throw Error("orbit census");
  return {mode,...q};
 });
 for(let i=0;i<95;i++){
  const [a,b,c,d]=profiles.map(x=>x.rows[i]);
  if([b,c,d].some(x=>x.pairs!==a.pairs||x.S!==a.S||x.eligible>a.eligible)||d.eligible>b.eligible||d.eligible>c.eligible)throw Error("symmetry monotonicity");
 }
 console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"residual orbit witness feasibility",N,cap,checks,atoms:p.atoms,residualMembers:p.members,residualPairs:p.pairs,profiles}));
}
/* STATE: mission conforms. R1/R2 partial, no new asset; R5 unchanged.
 * Internal review: cap, two strict margins, zero outside orbit, constant
 * masks, symmetry monotonicity, independent toy subsets, frozen scope.
 * No historical coverage, runtime improvement, or mathematical originality
 * claim. Next sole task: compare full 95-mask aggregate profiles and
 * actual cross-platform CI; reject unsupported family restrictions,
 * do not use individual residual identities for a new filter.
 */

/** V410_033: induced five-cycle in the prime-gap graph. INTERNAL/AI_AUTHORED.
 * PL5-R1/R2; single task; 2026-12-05 UTC; frozen parent 07a4602e2430b13ab5faadafed947d88dcaddb5b.
 * Read MCAR2_PL5_CHARTER_STATE_20261202.md, PROJECT_ORIGIN_CALIBRATION_20261201.md
 * and parent residual-orbit audit; current direct authorization A,
 * earlier dated summaries B, earliest complete origin still missing.
 * PR34 draft; PR11/13 open draft, Issue12 open; main and named branches
 * found. Parent four PR runs 47549551261/47549551174/47549551139/47549551230
 * and push 47549545971 succeeded. Main recent query returns c0e38040...
 * Keep 027-032 negative evidence. No new equivalent cross-discussion
 * implementation established by search; not exhaustive.
 * Fixed graph: five distinct digit values are vertices; an undirected
 * edge exists exactly for absolute difference in {2,3,5,7}. Retain
 * iff the induced graph is C5. All five degrees equal two iff C5:
 * each component of a finite simple 2-regular graph is a cycle of
 * length >=3, and 5 cannot split into such lengths. Repeated values
 * rejected explicitly. Digit reflection and all permutations preserve it.
 * Classical elementary graph facts, N0; no originality claim.
 * Nearest project rule 018 encodes ordered edges of K5; here digit
 * values are vertices, edges determined by arithmetic differences.
 * 012 uses position-to-residue permutation; different definition does
 * not establish independent contribution. No residual-member tuning.
 * Hypothesis: positive conditional Boolean difference on at least
 * one strict two-sided 1..100 intersection; same frozen gate as 032.
 * Independently executed Python degree test vs subset/cycle oracle
 * on all 100000 members; K=2160, 18 sets, SHA256 below. Isolated JS
 * member/reflection/rotation checks 100000 each; passed. No historical
 * records, parameters, default rule changes, or extra CI jobs.
 * V3 isolated/N0/E1 only; full-library and dual-platform pending.
 */
function verifyPrimeCycle033(){
 const N=100000,mask=new Uint8Array(N/8);
 const prime=x=>x===2||x===3||x===5||x===7;
 const keep=d=>new Set(d).size===5&&d.every(x=>d.reduce((s,y)=>s+Number(prime(Math.abs(x-y))),0)===2);
 // Independent oracle: enumerate increasing five-element sets, all cyclic
 // vertex arrangements with fixed first vertex, and test edges and chords.
 const accepted=new Set(),primeGaps=new Set([2,3,5,7]);
 const adjacent=(a,b)=>primeGaps.has(Math.abs(a-b));
 function cycle(p,left){
  if(!left.length)return p.every((x,i)=>adjacent(x,p[(i+1)%5])&&!adjacent(x,p[(i+2)%5]));
  return left.some(x=>cycle([...p,x],left.filter(y=>y!==x)));
 }
 function subsets(s,start){
  if(s.length===5){if(cycle([s[0]],s.slice(1)))accepted.add(s.join(""));return}
  for(let x=start;x<10;x++)subsets([...s,x],x+1);
 }
 subsets([],0);
 let K=0,memberChecks=0,reflectionChecks=0,rotationChecks=0;
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),v=keep(d);
  if(v!==accepted.has(d.slice().sort((a,b)=>a-b).join("")))throw Error("prime cycle oracle");
  if(v!==keep(d.map(x=>9-x)))throw Error("prime cycle reflection");
  if(v!==keep([...d.slice(1),d[0]]))throw Error("prime cycle rotation");
  if(v){mask[n>>3]|=1<<(n&7);K++}
  memberChecks++;reflectionChecks++;rotationChecks++;
 }
 if(accepted.size!==18||K!==2160||K!==120*accepted.size||memberChecks!==N||reflectionChecks!==N||rotationChecks!==N)throw Error("prime cycle census");
 return {mask,K,memberChecks,reflectionChecks,rotationChecks,acceptedSets:accepted.size};
}
{
 const id="V410_033",domain=100000,cap=100;
 const verified=verifyPrimeCycle033();
 if(digest(verified.mask)!=="608bc97da18cf94b7c75fa917aca719521c0140459f762a5ac1d28a0d25ac48f")throw Error("prime cycle frozen fingerprint");
 if(research95.length!==95||research95.some(r=>r.id===id)||hardRules.length!==87)throw Error("prime cycle scope");
 const expanded=cycle23Audit(research95,verified);
 if(expanded.atoms!==99495||expanded.minErrors>capEnvelopeProfileV410.maxMinority)throw Error("prime cycle structural bound");
 let earlyReject=earlyReject030(expanded),conditional=null,replacement=null;
 if(earlyReject===null){
  conditional=conditionalNovelty(research95,verified.mask,domain,cap);
  if(conditional.targetMinErrors!==expanded.minErrors||conditional.qualified!==expanded.nonemptyAtMost100.length)throw Error("prime cycle conditional census");
  for(const row of conditional.qualifying){
   const p=expanded.nonemptyAtMost100.find(x=>x.id===row.id);
   if(!p||p.K!==row.both||p.targetMarginal!==row.onlyReference||p.referenceMarginal!==row.onlyTarget)throw Error("prime cycle pair mismatch");
   const r=capEnvelopeProfileV410.referenceCapacity.find(x=>x.id===row.id);
   const b=conditionalEnvelopeV410(domain,row.both+row.onlyReference,verified.K,r.maxMinority,cap);
   if(!b.feasible||row.minErrors>b.maxErrors||row.both<b.lo||row.both>b.hi)throw Error("prime cycle bound");
  }
  if(conditional.strictNew===0)earlyReject="zero_conditional_difference";
 }
 if(earlyReject===null){
  replacement=boundedReplacement(research95,{id,mask:verified.mask},domain);
  if(replacement.pairs!==4465||replacement.two.loss<expanded.minErrors)throw Error("prime cycle bounded replacement");
 }
 const {mask,...checks}=verified;
 console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",candidate:id,rule:"induced prime-gap five-cycle",...checks,maskSha256:digest(mask),expanded,conditional,replacement,earlyReject,staticGate:earlyReject===null,decision:"research-only pending cross-platform evidence"}));
}
/* STATE: mission conforms; R1/R2 partial, R5 unchanged, R3/R4 not measured.
 * Internal five-function review: graph equivalence, zero/duplicate and
 * permutation handling, independent oracle, near-neighbor comparison,
 * frozen scope and exact conditional gate. No external review.
 * Static compression 97.84% is not independent contribution or
 * historical coverage. Next sole task: retrieve full 033 screening
 * and actual new-SHA CI; retain negative evidence or package only if
 * all frozen requirements pass. No change to main or default 87.
 */


/** V410_034: integer tridiagonal unimodularity filter, INTERNAL/AI_AUTHORED.
 * PL5-R1/R2; one candidate, frozen parent da451a7310343bc90c59587466a4fc6966528d0e.
 * Reused verified origin calibration and MCAR2 charter; read 026 asset
 * acceptance and 033 rejection evidence. Current authorization A,
 * earlier dated summaries B, earliest full original still missing.
 * Parent PR34 draft, PR11/13 draft, Issue12 open. Main recent-query
 * c0e38040ec5f389d6444e64b90e7adc42adfca62. Parent associated PR runs
 * 47560936527/47560936478/47560936724/47560936477 and push
 * 47560930418 all success. Preserve prior negative evidence.
 * Frozen definition: five ordered digits form the diagonal of an integer
 * symmetric tridiagonal matrix with adjacent off-diagonal entries 1,
 * all other entries 0. Retain iff |det|=1. No fitted parameters.
 * Cofactor recurrence D0=1,D1=d0,Dj=d[j-1]*D[j-1]-D[j-2].
 * Independent determinant expansion is the signed sum over path
 * matchings (only fixed points and adjacent transpositions can occur).
 * Integer unimodularity is equivalent to existence of an integer
 * inverse. Reversal preserves determinant by simultaneous row/column
 * permutation, whereas arbitrary position swaps need not preserve it.
 * Nearest 014 uses a product of SL2(F5) matrices with central-value
 * condition; here integer scalar determinant ±1, no mod-5 reduction.
 * 026 tests an integral Perron-root certificate, not unimodularity.
 * Classical determinant facts N0; no mathematical originality claim.
 * Cross-discussion search did not establish an equivalent implementation
 * or fingerprint, including shared 2026-12-05 index; not exhaustive.
 * No residual-member tuning. Hypothesis and failure rule: positive
 * conditional Boolean difference on at least one strict two-sided
 * 1..100 intersection under the unchanged 95-reference screen; reject
 * semantic equivalence or zero conditional difference.
 * Executed Python explicit expansion across 100000 members and reversal;
 * isolated JavaScript recurrence vs independent expansion on 100000
 * determinants and reversals. Both counts K=1144 (878 positive,266
 * negative), first-two-position swap changes membership on 1244 inputs.
 * Python packed SHA256 below. 98.856% static compression only.
 * V3 isolated/N0/E1; full-library and cross-platform results pending.
 * No historical window access, parameter fitting, default or data edits.
 */
function verifyTridiagonal034(){
 const N=100000,mask=new Uint8Array(N/8);
 function det(d){
  let p=1,q=d[0];
  for(let i=1;i<5;i++)[p,q]=[q,d[i]*q-p];
  return q;
 }
 function oracle(d){
  const [a,b,c,e,f]=d;
  return a*b*c*e*f-c*e*f-a*e*f-a*b*f-a*b*c+a+c+f;
 }
 let K=0,positive=0,negative=0,swapDiff=0,detChecks=0,reverseChecks=0;
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),v=det(d);
  if(v!==oracle(d))throw Error("tridiagonal determinant oracle");
  detChecks++;
  if(v!==det(d.slice().reverse()))throw Error("tridiagonal reversal");
  reverseChecks++;
  const k=Math.abs(v)===1;
  if(k){mask[n>>3]|=1<<(n&7);K++}
  positive+=Number(v===1);negative+=Number(v===-1);
  swapDiff+=Number(k!==(Math.abs(det([d[1],d[0],...d.slice(2)]))===1));
 }
 if(K!==1144||positive!==878||negative!==266||positive+negative!==K||
 swapDiff!==1244||detChecks!==N||reverseChecks!==N)throw Error("tridiagonal frozen census");
 return {mask,K,positive,negative,swapDiff,detChecks,reverseChecks};
}
// Shared by candidates assessed against this exact reference inventory.
function screenFrozenCandidate(id, rule, verified, frozenSha) {
 const {mask, ...checks} = verified, domain = 100000, cap = 100;
 const maskSha256 = digest(mask);
 if (maskSha256 !== frozenSha) throw Error(id + ' fingerprint');
 if (research95.length !== 95 || new Set(research95.map(r => r.id)).size !== 95 ||
     research95.some(r => r.id === id) || hardRules.length !== 87)
  throw Error(id + ' reference roster');

 const expanded = cycle23Audit(research95, verified);
 if (expanded.atoms !== 99495 || expanded.minErrors > capEnvelopeProfileV410.maxMinority)
  throw Error(id + ' structural bound');
 let earlyReject = earlyReject030(expanded), conditional = null, replacement = null;
 if (earlyReject === null) {
  conditional = conditionalNovelty(research95, mask, domain, cap);
  if (conditional.targetMinErrors !== expanded.minErrors ||
      conditional.qualified !== expanded.nonemptyAtMost100.length)
   throw Error(id + ' conditional census');
  for (const row of conditional.qualifying) {
   const pair = expanded.nonemptyAtMost100.find(p => p.id === row.id);
   if (!pair || pair.K !== row.both || pair.targetMarginal !== row.onlyReference ||
       pair.referenceMarginal !== row.onlyTarget)
    throw Error(id + ' pair mismatch: ' + row.id);
   const capacity = capEnvelopeProfileV410.referenceCapacity.find(r => r.id === row.id);
   const bounds = conditionalEnvelopeV410(domain, row.both + row.onlyReference,
                                          verified.K, capacity.maxMinority, cap);
   if (!bounds.feasible || row.minErrors > bounds.maxErrors || row.both < bounds.lo ||
       row.both > bounds.hi)
    throw Error(id + ' conditional bound: ' + row.id);
  }
  if (conditional.strictNew === 0) earlyReject = 'zero_conditional_difference';
 }
 if (earlyReject === null) {
  replacement = boundedReplacement(research95, {id, mask}, domain);
  if (replacement.pairs !== 4465 || replacement.two.loss < expanded.minErrors)
   throw Error(id + ' bounded replacement');
 }
 return {classification:'INTERNAL/AI_AUTHORED', candidate:id, rule, ...checks, maskSha256,
         expanded, conditional, replacement, earlyReject, staticGate:earlyReject === null,
         decision:'research-only pending cross-platform evidence'};
}

{
 const result = screenFrozenCandidate('V410_034', 'integer tridiagonal unimodularity',
                                      verifyTridiagonal034(),
                                      '4f3e75fb6556e0c6390e3cd345938345650f632ce583f0398b93eee5b591137a');
 // The archived 034 output omits witness keys. Preserve its exact record.
 if (result.conditional) result.conditional.qualifying = result.conditional.qualifying.map(({witness,...row}) => row);
 console.log(JSON.stringify(result));
}
/* STATE: mission conforms; R1/R2 partial, R5 unchanged, R3/R4 unmeasured.
 * Internal five-function self-review: integer arithmetic, determinant
 * expansion equivalence, reversal, position sensitivity, frozen scope,
 * conditional gate and explicit skipped replacement. No external review.
 * No new registered asset, no change to main or default 87.
 * Next sole task: compare actual full 034 95-reference records and
 * cross-platform CI; retain rejection or package only if gate passes.
 */

// V410_035. A centered hexagonal count is 1 modulo 6 since k(k+1) is even.
{
 const verified = verifyCenteredHexagon035();
 const result = screenFrozenCandidate('V410_035', 'centered hexagonal number',
                                      verified,
                                      '263e5f45c8a9e1ee6edbbfd659579df713057135f721aa4328d2eadf32418e76');
 for (const id of ['reference:mod2_zero','reference:mod3_zero']) {
  const pair = result.expanded.pairs.find(p => p.id === id);
  if (!pair || pair.both !== 0 || pair.onlyTarget !== result.K)
   throw Error('V410_035 divisibility control: ' + id);
 }
 // Replay the fixed 58-rule frontier's sole 100-member intersection as a
 // descriptive comparison, after the 95-reference gate has decided.
 const recurrenceIds = [
  'legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10',
  'legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10',
  'legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10',
 ];
 const recurrenceMasks = recurrenceIds.map(id => research95.find(r => r.id === id)?.mask);
 if (recurrenceMasks.some(mask => !mask)) throw Error('V410_035 missing recurrence mask');
 const [a,b,c] = recurrenceMasks;
 const legacyMask = Uint8Array.from(a, (byte, i) => byte & b[i] & c[i]);
 const maskSha256 = digest(legacyMask);
 let legacyK = 0, both = 0;
 for (let n = 0; n < 100000; n++) {
  const bit = 1 << (n & 7);
  if (legacyMask[n >> 3] & bit) {
   legacyK++;
   if (verified.mask[n >> 3] & bit) both++;
  }
 }
 if (legacyK !== 100 || maskSha256 !== '45fb4e6c4443a078465f1f1ffe2ac11d3e78e88ba76000268c785784840beb7a')
  throw Error('V410_035 legacy 100-member fingerprint');
 result.legacy100 = {referenceIds:recurrenceIds, maskSha256, legacyK, both,
                     onlyLegacy:legacyK - both, only035:verified.K - both,
                     neither:100000 - legacyK - verified.K + both};
 const exact100 = result.conditional.qualifying.filter(row => row.both === 100);
 if (exact100.length !== 1) throw Error('V410_035 exact-100 intersection count');
 const partner = research95.find(r => r.id === exact100[0].id);
 const exactMask = Uint8Array.from(verified.mask, (byte, i) => byte & partner.mask[i]);
 const exactSha = digest(exactMask);
 if (exactSha !== 'c5554dc96c45f2c55826bb698f940399fd2469ed0587e405cb08f05b79ea00f8' ||
     exactMask.some((byte,i) => (byte & legacyMask[i]) !== 0))
  throw Error('V410_035 compared 100-member sets');
 result.exact100Comparison = {partner:partner.id, K:100, maskSha256:exactSha, overlapWithLegacy100:0};
 // Diagnose the rejected result. Every strict intersection has size at most K.
 // Reusing the same conditional calculation across that full range gives the
 // smallest intersection that can still separate previously identical signatures.
 const allStrict = conditionalNovelty(research95, verified.mask, 100000, verified.K);
 const informative = allStrict.qualifying.filter(row => row.minErrors > 0);
 const minKept = Math.min(...informative.map(row => row.both));
 const atMinimum = informative.filter(row => row.both === minKept);
 if (result.earlyReject !== 'zero_conditional_difference' || result.expanded.splitAtoms !== 1 ||
     allStrict.targetMinErrors !== 1 || !atMinimum.length || minKept !== 106)
  throw Error('V410_035 frozen single-reference boundary');
 const {included, excluded} = atMinimum[0].witness;
 const bitAt = (mask, n) => (mask[n >> 3] >> (n & 7)) & 1;
 const signature = research95.map(r => bitAt(r.mask, included));
 if (!research95.every((r,i) => bitAt(r.mask, excluded) === signature[i]))
  throw Error('V410_035 witness signature');
 let cellSize = 0;
 for (let n = 0; n < 100000; n++) {
  if (research95.every((r,i) => bitAt(r.mask,n) === signature[i])) cellSize++;
 }
 const retaining = signature.reduce((s,b) => s+b,0);
 if (cellSize !== 2 || retaining !== 58 || result.conditional.qualified !== 24 || both !== 0)
  throw Error('V410_035 frozen witness and comparison');
 result.singleReferenceBoundary = {minKept, referenceIds:atMinimum.map(r => r.id),
  cellSize, referencesRetainingCell:retaining, referencesExcludingCell:research95.length-retaining,
  gateCap:100, capShortfall:minKept-100};
 console.log(JSON.stringify(result));
 const combination = auditCenteredHexagonCombinations(research95, verified.mask, result, {included, excluded});
 console.log(JSON.stringify(combination));
 console.log(JSON.stringify(auditCenteredHexagonOrder(research95, verified.mask, combination)));
}

/** V410_036: exactly two decimal digit-addition preimages. INTERNAL/AI_AUTHORED.
 * PL5-R1/R2; one fixed filter, parent 01517096bb046462269de47aae4649f8b69198b2.
 * Mission: explainable filter library, structural contribution, combination
 * optimization; origin calibration 2026-12-01 reread (11-01/11-23/11-30
 * evidence B, current authorization A; earliest complete original missing).
 * Cross-discussion index and 035 integration reviewed; no verified duplicate
 * implementation found, not exhaustive. Existing additiveCollision concerns
 * equality of sums of four distinct digits, not integer-map preimages.
 * Mathematical foundation: classical Kaprekar junction numbers, OEIS A230094;
 * Juan Gabriel Triana, Colombian numbers, Kaprekar’s test, and generator
 * sequences (2026-09-01), section 3,
 * https://pisrt.org/psrpress/journals/oms/01-vol-10-2026-issue-1/colombian-numbers-kaprekars-test-and-generator-sequences/
 * N1 literature comparison; no new number-theoretic claim.
 * Fixed rule before full reference evaluation: keep iff n has exactly two
 * positive integer preimages under x -> x + decimal digit sum(x). Zero is
 * not a generator. Since 1<=s(x)<=45 and s(x)=x mod 9, x lies in
 * [max(1,n-45),n-1] and x=5n mod 9; at most five inverse checks.
 * Independent forward construction covers every positive x<100000.
 * Acceptance: all-domain multiplicity and fingerprint parity, existing
 * frozen 95-reference gate (strict two-sided intersection 1..100 with
 * positive conditional Boolean difference, no exact alias or complement).
 * Existing bounded replacement on pass, retain negatives on failure.
 * Local isolated Node v22.16.0 and Python forward enumeration actually
 * run, K=9747, histogram [9785,80468,9747], same packed SHA256 below.
 * 499880 inverse checks; 90.253% standalone static compression.
 * No full local registry run; complete screening and new-SHA CI pending.
 * PR11/13 still draft, Issue12 open, main recent query c0e38040ec5f389d6444e64b90e7adc42adfca62.
 * Parent PR34 8 PR-event runs all success (47581292121/47581292093/
 * 47581292133/47581292114/47581292136/47581292191/47581292154/47581292081);
 * preserve negative 034/035 and prior timeout lineage. No new workflow,
 * no historical data access, fitted parameters, default or asset edits.
 */
function verifyDigitAddition036() {
 const N=100000, mask=new Uint8Array(N/8), oracle=new Uint8Array(N);
 const digitSum=x=>{let s=0;while(x){s+=x%10;x=Math.floor(x/10)}return s};
 // Forward enumeration uses decimal strings, independently of the inverse search.
 for(let x=1;x<N;x++){
  const y=x+Array.from(String(x),Number).reduce((a,b)=>a+b,0);
  if(y<N)oracle[y]++;
 }
 const histogram=[0,0,0];let K=0,memberChecks=0,inverseChecks=0;
 for(let n=0;n<N;n++){
  // x=n-s(x), 1<=s(x)<=45; n=2x mod 9 implies x=5n mod 9.
  const lo=Math.max(1,n-45),hi=n-1,r=(5*n)%9;
  let count=0;
  for(let x=lo+(r-lo%9+9)%9;x<=hi;x+=9){
   inverseChecks++;if(x+digitSum(x)===n)count++;
  }
  if(count!==oracle[n]||count>2)throw Error('036 preimage count '+n);
  histogram[count]++;memberChecks++;
  if(count===2){mask[n>>3]|=1<<(n&7);K++}
 }
 const controls=[[0,0],[1,0],[2,1],[99,1],[100,1],[101,2],[102,1],[103,2],[117,2],[118,1],[202,2],[99943,2],[99998,1],[99999,1]];
 for(const [n,c] of controls)if(oracle[n]!==c)throw Error('036 control '+n);
 if(K!==9747||JSON.stringify(histogram)!==JSON.stringify([9785,80468,9747])||memberChecks!==N)throw Error('036 frozen census');
 return {mask,K,histogram,memberChecks,inverseChecks,controls:controls.length};
}
{
 const result=screenFrozenCandidate('V410_036','exactly two decimal digit-addition preimages',
   verifyDigitAddition036(),'87499fa2ba9e065bd01faee306d24b09853021883a8b4a6380c978eec9813fd7');
 console.log(JSON.stringify(result));
}
/* STATE / 初心符合性审查: 符合。R1/R2 partial; R5 unchanged; R3/R4 unmeasured.
 * New engineering increment: inverse preimage filter with exact modular
 * search and independent forward enumeration; no mathematical originality
 * claim. Cross-project duplication not exhaustively excluded.
 * Internal five-function review only: proof of complete inverse range,
 * leading zero/zero/last-domain controls, independent construction,
 * unchanged gate and delivery scope. V3 isolated, N1, E1 static.
 * No new registered rule until gate and both platforms pass; 95/87 unchanged.
 * Next sole task: obtain full 036 static output and new-SHA platform CI;
 * retain negative result or package only on the unchanged gate.
 */

/** V410 residual-first discovery experiment, 2026-12-06. INTERNAL/AI_AUTHORED.
 * PL5-R1/R2; frozen parent b815589e7b3ff33242e1bd8cb9e01a0524ae60fe.
 * Mission calibration: current explicit authorization A; 2026-11-02 V3.7
 * user approval and 2026-12-01 filter-library confirmation are historical
 * context; earliest full original unavailable. Cross-discussion V3.8.1
 * Boolean atom theory and 2026-12-05 index reused, no verified duplicate
 * of this exact protocol found (not exhaustive). Existing capacity and
 * early-reject audits are not replaced. No new mathematical claim.
 * Hypothesis: residual-first discovery can eliminate reference/candidate
 * pairs before exact intersections without changing the frozen gate.
 * Freeze a single 11-member family before evaluating the reference masks:
 * E(d)=sum_{i=0..2}(d_i-2*d_{i+1}+d_{i+2})^2 mod 11; keep iff E=r.
 * All r=0..10, leading zero retained; no fitted weights or member IDs.
 * One shared partition for both methods, same family and exact gate.
 * Baseline: batched full-domain intersection census, exact for all pairs.
 * New route: only scan references that contain a split atom for a residue;
 * stop scanning a reference once every active residue exceeds the cap.
 * Full family outcomes, exact conditional loss and qualified positive pairs
 * must agree; record actual logical reference-bit reads separately from
 * common partition/feature setup; no wall-clock or memory claim.
 * Rejection is retained; no new rule promoted, no default or data changes.
 * Parent CI 8 PR + 1 push all success; PR11/13 draft, Issue12 open.
 * Prior negatives 034/035/036 retained. New CI pending on commit.
 */
function residualFamilyDiscovery(ref, values, m, cap) {
 const N=values.length, R=ref.length;
 const bit=(mask,n)=>(mask[n>>3]>>(n&7))&1;
 if(!N||!R||!Number.isInteger(m)||m<2||!Number.isInteger(cap)||cap<1||
    new Set(ref.map(x=>x.id)).size!==R||ref.some(x=>x.mask.length!==Math.ceil(N/8))||
    Array.from(values).some(v=>!Number.isInteger(v)||v<0||v>=m))throw Error('residual family input');
 const K=Array(m).fill(0), S=Array(R).fill(0), groups=new Map();
 for(let n=0;n<N;n++){
  K[values[n]]++;
  let sig='';
  for(let j=0;j<R;j++){const b=bit(ref[j].mask,n);S[j]+=b;sig+=b}
  let g=groups.get(sig);
  if(g===undefined){g=[];groups.set(sig,g)}
  g.push(n);
 }
 const zero=()=>Array.from({length:R},()=>Array(m).fill(0));
 const losses=zero(), global=Array(m).fill(0);
 let residualMembers=0, residualAtoms=0;
 for(const [sig,g] of groups){
  if(g.length===1)continue;
  residualAtoms++;residualMembers+=g.length;
  const h=Array(m).fill(0);for(const n of g)h[values[n]]++;
  for(let r=0;r<m;r++){
   const l=Math.min(h[r],g.length-h[r]);if(!l)continue;
   global[r]+=l;
   for(let j=0;j<R;j++)if(sig[j]==='1')losses[j][r]+=l;
  }
 }
 // Independent baseline conditional census includes singleton groups and
 // uses full-domain membership counts rather than sparse candidate masks.
 const base=zero(), baseLoss=zero(), baseGlobal=Array(m).fill(0);
 let baselineReads=0;
 for(let n=0;n<N;n++)for(let j=0;j<R;j++){
  baselineReads++;if(bit(ref[j].mask,n))base[j][values[n]]++;
 }
 for(const [sig,g] of groups)for(let r=0;r<m;r++){
  let a=0,b=0;for(const n of g){if(values[n]===r)a++;else b++}
  const e=Math.min(a,b);baseGlobal[r]+=e;
  for(let j=0;j<R;j++)if(sig[j]==='1')baseLoss[j][r]+=e;
 }
 const fast=zero(), tested=zero();
 let fastReads=0, positivePairs=0, activeReferences=0, cappedPairs=0;
 for(let j=0;j<R;j++){
  let active=0;
  for(let r=0;r<m;r++)if(losses[j][r]>0){tested[j][r]=1;active++;positivePairs++}
  if(!active)continue;activeReferences++;
  for(let n=0;n<N&&active;n++){
   fastReads++;
   if(!bit(ref[j].mask,n))continue;
   const r=values[n];
   if(tested[j][r]===1){
    fast[j][r]++;
    if(fast[j][r]>cap){tested[j][r]=2;active--;cappedPairs++}
   }
  }
 }
 const qualify=(j,r,both,l)=>l>0&&both>0&&both<=cap&&both<K[r]&&both<S[j];
 const baselinePass=[],fastPass=[], family=[];
 for(let r=0;r<m;r++){
  if(global[r]!==baseGlobal[r])throw Error('global residual mismatch');
  const row={residue:r,K:K[r],globalMinErrors:global[r],positiveReferences:0,qualifying:[]};
  for(let j=0;j<R;j++){
   if(losses[j][r]!==baseLoss[j][r])throw Error('conditional residual mismatch');
   if(losses[j][r]>0)row.positiveReferences++;
   if(tested[j][r]===1&&fast[j][r]!==base[j][r])throw Error('exact intersection mismatch');
   if(tested[j][r]===2&&(fast[j][r]!==cap+1||base[j][r]<=cap))throw Error('cap certificate mismatch');
   if(qualify(j,r,base[j][r],baseLoss[j][r]))baselinePass.push([r,ref[j].id,base[j][r],baseLoss[j][r]]);
   if(tested[j][r]===1&&qualify(j,r,fast[j][r],losses[j][r])){
    fastPass.push([r,ref[j].id,fast[j][r],losses[j][r]]);
    row.qualifying.push({id:ref[j].id,both:fast[j][r],onlyTarget:K[r]-fast[j][r],onlyReference:S[j]-fast[j][r],minErrors:losses[j][r]});
   }
  }
  family.push(row);
 }
 if(JSON.stringify(fastPass)!==JSON.stringify(baselinePass)||fastReads>baselineReads||
    K.reduce((a,b)=>a+b,0)!==N)throw Error('family gate mismatch');
 // A positive conditional loss precludes an exact alias or complement
 // of ANY old mask: both are Boolean functions of the frozen partition.
 return {domain:N,referenceCount:R,atoms:groups.size,residualAtoms,residualMembers,
  featureEvaluations:N,sharedPartitionBitReads:N*R,baselineReads,fastReads,
  positivePairs,zeroLossPairs:R*m-positivePairs,activeReferences,cappedPairs,
  qualifyingPairs:fastPass.length,qualifyingResidues:family.filter(x=>x.qualifying.length).length,family};
}
function testResidualFamilyDiscovery(){
 let cases=0,passes=0;
 // Complete 4-member, 2-reference, binary-family enumeration, cap 1..4.
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:'a',mask:Uint8Array.of(a)},{id:'b',mask:Uint8Array.of(b)}];
  const values=Uint8Array.from({length:4},(_,i)=>(t>>i)&1);
  for(let cap=1;cap<=4;cap++){
   const x=residualFamilyDiscovery(ref,values,2,cap);
   // Exhaustive arbitrary old Boolean functions, not just atom counting.
   for(let r=0;r<2;r++)for(let j=0;j<2;j++){
    const q=j===0?a:b, target=r===1?t:(15^t), intersection=q&target;
    let best=5;
    for(let f=0;f<16;f++){
     let error=0;
     for(let i=0;i<4;i++){
      const sig=((a>>i)&1)+2*((b>>i)&1);
      error+=Number(((f>>sig)&1)!==((intersection>>i)&1));
     }
     best=Math.min(best,error);
    }
    const count=Array.from({length:4},(_,i)=>(intersection>>i)&1).reduce((u,v)=>u+v,0);
    const eligible=best>0&&count>0&&count<=cap&&(target&~q)!==0&&(q&~target)!==0;
    const row=x.family[r].qualifying.find(y=>y.id===ref[j].id);
    if(Boolean(row)!==eligible||(row&&row.minErrors!==best))throw Error('truth table oracle');
    if(eligible)passes++;
   }
   cases++;
  }
 }
 return {cases,passes};
}

{
 const toy=testResidualFamilyDiscovery();
 if(toy.cases!==16384||toy.passes!==8640)throw Error('residual family frozen toy');
 const values=Uint8Array.from({length:100000},(_,n)=>{
  const d=Array.from(String(n).padStart(5,'0'),Number);
  return d.slice(0,3).reduce((s,x,i)=>s+(x-2*d[i+1]+d[i+2])**2,0)%11;
 });
 const result=residualFamilyDiscovery(research95,values,11,100);
 if(result.atoms!==99495||result.referenceCount!==95||hardRules.length!==87)throw Error('residual family frozen scope');
 // One independent full original audit, fixed residue 0, cross-checks
 // the same gate on the exact existing 95-rule inventory.
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++)if(values[n]===0)mask[n>>3]|=1<<(n&7);
 const old=conditionalNovelty(research95,mask,100000,100);
 const positive=old.qualifying.filter(x=>x.minErrors>0).map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
 if(old.targetMinErrors!==result.family[0].globalMinErrors||
    JSON.stringify(positive)!==JSON.stringify(result.family[0].qualifying))throw Error('original gate mismatch');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'residual-first frozen second-difference-energy family',toy,...result,
  oldGateControlResidue:0,decision:'research-only; no registration or historical coverage; pending platform CI'}));
}
/* STATE / 初心符合性审查: 符合。R1/R2 partial; R3/R4 not measured;
 * R5 unchanged. New method: exact residual-first paired qualification,
 * cap-stopping and batched equal-family comparator; not a new theorem.
 * Internal review only: conditional necessity, exact cap certificate,
 * strict marginals, brute Boolean oracle and frozen scope. Local isolated
 * 16384 toy cases actually passed; full 95-rule output and CI not yet
 * verified. No wall-clock, historical coverage, or originality claim.
 * Next sole task: compare full frozen family results and both platforms,
 * then retain negative evidence or audit one qualifying operator with
 * bounded replacement before any registration. No member-ID exceptions.
 */

/* V4.1 fused partition/census versus residual-first, 2026-12-06.
 * INTERNAL/AI_AUTHORED; PL5-R1/R2. Frozen parent 7c7a8e8e3717777e0d50e5ead9937f7850ed0e36.
 * Current mission authorization A; reuse prior calibration and cross-discussion index;
 * earliest full original remains unavailable. Single task: close the cost comparator
 * gap before returning to explainable filter discovery. No inventory or cap changes.
 * Hypothesis: residual-first may reduce marginal cost for a reusable partition,
 * but may not beat a fused first construction. Failure criterion: any disagreement
 * in conditional losses, exact eligible counts, cap certificates or gate results.
 * Same frozen references, labels and cap. Cold = partition construction included
 * (not fresh process); warm = partition reused, labels fixed, no result cache.
 * Three alternating repetitions per strategy; elapsed time is descriptive only.
 * Full warm census is a scan comparator, not an optimal bitmap or cached-answer baseline.
 * No timing gate, memory claim, historical coverage or new mathematical claim.
 * Previous head 8 PR + 1 push workflows successful. PR11/13 draft, Issue12 open.
 * Local isolated JS truth-table validation: 16384 cases / 8640 eligible pairs.
 * Full frozen domain and cross-platform CI pending.
 */
function residualFusedComparison(ref,values,m,cap,mode,cached=null){
 const N=values.length,R=ref.length,zero=()=>Array.from({length:R},()=>Array(m).fill(0));
 const bit=(j,n)=>(ref[j].mask[n>>3]>>(n&7))&1;
 const K=Array(m).fill(0);for(const v of values)K[v]++;
 let buildReads=0,scanReads=0,groups=cached?.groups,S=cached?.S;
 const counts=zero(),loss=zero(),global=Array(m).fill(0);
 if(!cached){
  groups=new Map();S=Array(R).fill(0);
  for(let n=0;n<N;n++){
   let sig='';const r=values[n];
   for(let j=0;j<R;j++){const b=bit(j,n);buildReads++;sig+=b;S[j]+=b;if(mode==='fused'&&b)counts[j][r]++}
   let g=groups.get(sig);if(g===undefined){g=[];groups.set(sig,g)}g.push(n);
  }
 }
 if(mode==='cache')return {groups,S,buildReads};
 let residualAtoms=0,residualMembers=0;
 for(const [sig,g] of groups){
  if(g.length===1)continue;
  residualAtoms++;residualMembers+=g.length;
  const h=Array(m).fill(0);for(const n of g)h[values[n]]++;
  for(let r=0;r<m;r++){const l=Math.min(h[r],g.length-h[r]);if(!l)continue;global[r]+=l;for(let j=0;j<R;j++)if(sig[j]==='1')loss[j][r]+=l}
 }
 if(mode==='full'){
  if(!cached)throw Error('full requires cache');
  for(let n=0;n<N;n++)for(let j=0;j<R;j++){scanReads++;if(bit(j,n))counts[j][values[n]]++}
 }else if(mode==='residual'){
  for(let j=0;j<R;j++){
   let active=loss[j].filter(x=>x>0).length;
   for(let n=0;n<N&&active;n++){
    scanReads++;if(!bit(j,n))continue;
    const r=values[n];if(loss[j][r]&&counts[j][r]<=cap){counts[j][r]++;if(counts[j][r]===cap+1)active--}
   }
  }
 }else if(mode!=='fused'||cached)throw Error('invalid comparison mode');
 const disposition=zero(),qualified=[];
 for(let j=0;j<R;j++)for(let r=0;r<m;r++){
  const l=loss[j][r],c=counts[j][r];
  disposition[j][r]=!l?'zero':c>cap?'cap':c;
  if(l&&c>0&&c<=cap&&c<K[r]&&c<S[j])qualified.push([j,r,c,l,K[r]-c,S[j]-c]);
 }
 return {domain:N,references:R,atoms:groups.size,residualAtoms,residualMembers,K,S,loss,global,disposition,qualified,buildReads,scanReads,exactCounts:mode==='residual'?null:counts};
}
function residualFusedToy(){
 let cases=0,eligible=0;
 const key=x=>JSON.stringify([x.K,x.S,x.loss,x.global,x.disposition,x.qualified,x.atoms,x.residualAtoms,x.residualMembers]);
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{mask:Uint8Array.of(a)},{mask:Uint8Array.of(b)}],v=Uint8Array.from({length:4},(_,i)=>(t>>i)&1);
  const cache=residualFusedComparison(ref,v,2,1,'cache');
  for(let cap=1;cap<=4;cap++){
   const f=residualFusedComparison(ref,v,2,cap,'fused'),c=residualFusedComparison(ref,v,2,cap,'residual'),w=residualFusedComparison(ref,v,2,cap,'full',cache),z=residualFusedComparison(ref,v,2,cap,'residual',cache);
   if([c,w,z].some(x=>key(x)!==key(f))||JSON.stringify(f.exactCounts)!==JSON.stringify(w.exactCounts))throw Error('toy comparison mismatch');
   for(let j=0;j<2;j++)for(let r=0;r<2;r++){
    const q=j?b:a,target=r?t:15^t,inter=q&target;
    let min=5,count=0;for(let i=0;i<4;i++)count+=(inter>>i)&1;
    for(let g=0;g<16;g++){let err=0;for(let i=0;i<4;i++){const sig=((a>>i)&1)+2*((b>>i)&1);err+=Number(((g>>sig)&1)!==((inter>>i)&1))}min=Math.min(min,err)}
    const pass=min>0&&count>0&&count<=cap&&(target&~q)!==0&&(q&~target)!==0;
    const got=f.qualified.find(x=>x[0]===j&&x[1]===r);
    if(f.loss[j][r]!==min||f.exactCounts[j][r]!==count||Boolean(got)!==pass)throw Error('toy independent truth table mismatch');
    if(pass)eligible++;
   }
   cases++;
  }
 }
 if(cases!==16384||eligible!==8640)throw Error('toy scope drift');
 return {cases,eligible};
}
{
 const toy=residualFusedToy();
 const values=Uint8Array.from({length:100000},(_,n)=>{
  const d=Array.from(String(n).padStart(5,'0'),Number);
  return d.slice(0,3).reduce((s,x,i)=>s+(x-2*d[i+1]+d[i+2])**2,0)%11;
 });
 const t0=performance.now(),cache=residualFusedComparison(research95,values,11,100,'cache'),cacheMs=performance.now()-t0;
 const modes=['coldFused','coldResidual','warmFull','warmResidual'];
 const samples=Object.fromEntries(modes.map(x=>[x,[]]));
 const readLedger={};let expected=null,exact=null,summary=null;
 for(let rep=0;rep<3;rep++){
  const order=modes.slice(rep).concat(modes.slice(0,rep));
  for(const label of order){
   const warm=label.startsWith('warm'),mode=label.endsWith('Residual')?'residual':warm?'full':'fused';
   const start=performance.now();
   const x=residualFusedComparison(research95,values,11,100,mode,warm?cache:null);
   samples[label].push(performance.now()-start);
   const semantic=JSON.stringify([x.K,x.S,x.loss,x.global,x.disposition,x.qualified,x.atoms,x.residualAtoms,x.residualMembers]);
   const digest=crypto.createHash('sha256').update(semantic).digest('hex');
   if(expected===null)expected=digest;else if(digest!==expected)throw Error('fused residual frozen semantic mismatch');
   if(x.exactCounts){const hash=crypto.createHash('sha256').update(JSON.stringify(x.exactCounts)).digest('hex');if(exact===null)exact=hash;else if(hash!==exact)throw Error('exact full census mismatch')}
   const reads=[x.buildReads,x.scanReads];
   if(readLedger[label]&&JSON.stringify(readLedger[label])!==JSON.stringify(reads))throw Error('read ledger drift');
   readLedger[label]=reads;
   summary={atoms:x.atoms,residualAtoms:x.residualAtoms,residualMembers:x.residualMembers,qualified:x.qualified.length,positive:x.loss.flat().filter(v=>v>0).length,capped:x.disposition.flat().filter(v=>v==='cap').length};
  }
 }
 if(summary.atoms!==99495||summary.residualAtoms!==422||summary.residualMembers!==927||summary.qualified!==0||summary.positive!==896||summary.capped!==896||research95.length!==95||hardRules.length!==87)throw Error('frozen comparator scope drift');
 const expectedReads={coldFused:[9500000,0],coldResidual:[9500000,346567],warmFull:[0,9500000],warmResidual:[0,346567]};
 for(const label of modes)if(JSON.stringify(readLedger[label])!==JSON.stringify(expectedReads[label]))throw Error('frozen comparator read drift');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'fused residual cold warm comparison',toy,summary,semanticSha256:expected,exactCensusSha256:exact,readLedger,cacheBuildReads:cache.buildReads,cacheMs,samples,scope:'static development; no timing gate; no registration'}));
}
/* STATE / 初心符合性审查: 符合（收敛辅助路线）。R1/R2 partial; R3/R4
 * not measured; R5 unchanged. Increment: fused exact count and equal-input
 * cold/warm cost comparator, independently checked on exhaustive small cases.
 * Internal self-review only; V3 toy, N0 comparison design, E1 toy;
 * frozen domain/platform result pending. No claims of elapsed-time advantage.
 * Next sole task: read the new CI comparison evidence and close this auxiliary
 * branch; resume novel mathematical filter discovery on unchanged gates.
 */

/* V4.1 degree-realization multiplicity filtering family (2026-12-06).
 * INTERNAL/AI_AUTHORED; PL5-R1/R2; frozen parent b443455a0932b06199cc6e6c8ece77e779a6ee02.
 * Mission: expand the explainable filtering library; reuse the authorized
 * mission baseline and 2026-12-05 cross-discussion index. Earliest complete
 * origin remains missing. Cross-discussion lookup found no verified duplicate
 * of this construction; not exhaustive. Prior 035/036 and residual family
 * negative results retained. Parent 8 PR + 1 push checks passed; PR11/13
 * draft with 5/5 and 10/10 PR checks; Issue12 open; main base unchanged.
 * Single frozen family: five digits are ordered degrees of five labeled
 * vertices in a simple undirected graph. All attainable strictly positive
 * realization counts define the family; zero class is a negative control,
 * excluded from candidate qualification. No member-specific fitting.
 * Classical counting, not a mathematical novelty claim. Near neighbor:
 * Kaygun, Enumerating Labeled Graphs that Realize a Fixed Degree Sequence
 * (2021), https://arxiv.org/abs/2101.02299, exact recurrence; our task
 * is static filtering and conditional Boolean contribution against frozen
 * 95 configurations, not a new graph counting theorem.
 * Predeclared gate: nonempty intersection at most 100, both strict
 * marginals, positive conditional minimum Boolean error. Reject or retain
 * negative results if none qualify. No new registration this round.
 * Two count implementations and graph complement check; all 100000
 * inputs verified in isolated JS; full reference gate and CI pending.
 */
function graphDegreeFamilyV410(){
 const N=100000, counts=new Uint16Array(N), edges=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
 for(let b=0;b<1024;b++){
  const d=[0,0,0,0,0];
  for(let k=0;k<10;k++)if((b>>k)&1){const [i,j]=edges[k];d[i]++;d[j]++}
  counts[d.reduce((a,v)=>10*a+v,0)]++;
 }
 // Independent vertex-removal recurrence: each possible neighborhood is
 // selected once, and the remaining labeled graph has the reduced degrees.
 function countByRemoval(d){
  const n=d.length;if(!n)return 1;
  if(d.some(v=>v<0||v>=n)||d.reduce((a,b)=>a+b,0)%2)return 0;
  let result=0;
  for(let b=0;b<(1<<(n-1));b++){
   let size=0;for(let k=0;k<n-1;k++)size+=(b>>k)&1;
   if(size!==d[0])continue;
   result+=countByRemoval(d.slice(1).map((v,k)=>v-((b>>k)&1)));
  }
  return result;
 }
 const multiplicities=[0,1,2,3,6,7,12],labels=new Uint8Array(N),K=Array(7).fill(0);
 let total=0,complementChecks=0;
 for(let i=0;i<N;i++){
  const d=Array.from(String(i).padStart(5,'0'),Number),c=counts[i],label=multiplicities.indexOf(c);
  if(label<0||c!==countByRemoval(d))throw Error('degree realization oracle mismatch');
  if(d.every(v=>v<=4)){
   if(c!==counts[d.reduce((a,v)=>10*a+4-v,0)])throw Error('graph complement mismatch');
   complementChecks++;
  }
  labels[i]=label;K[label]++;total+=c;
 }
 if(total!==1024||complementChecks!==3125||JSON.stringify(K)!==JSON.stringify([99467,332,90,60,30,20,1]))throw Error('degree realization frozen census');
 return {labels,multiplicities,K,total,complementChecks,checks:N};
}
{
 const x=graphDegreeFamilyV410();
 if(research95.length!==95||hardRules.length!==87)throw Error('degree family frozen scope');
 const gate=residualFamilyDiscovery(research95,x.labels,x.multiplicities.length,100);
 if(gate.atoms!==99495||gate.residualAtoms!==422||gate.residualMembers!==927)throw Error('degree family partition drift');
 // Independent original conditional audit for predeclared count 1.
 const mask=new Uint8Array(12500);
 for(let n=0;n<100000;n++)if(x.labels[n]===1)mask[n>>3]|=1<<(n&7);
 const old=conditionalNovelty(research95,mask,100000,100);
 const positive=old.qualifying.filter(y=>y.minErrors>0).map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
 if(old.targetMinErrors!==gate.family[1].globalMinErrors||JSON.stringify(positive)!==JSON.stringify(gate.family[1].qualifying))throw Error('degree family old gate mismatch');
 const family=gate.family.map(y=>({...y,realizations:x.multiplicities[y.residue],candidate:y.residue!==0}));
 const candidatePairs=family.slice(1).reduce((s,y)=>s+y.qualifying.length,0);
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'frozen graph degree realization multiplicity filtering family',checks:x.checks,totalGraphs:x.total,complementChecks:x.complementChecks,counts:x.K,atoms:gate.atoms,residualAtoms:gate.residualAtoms,residualMembers:gate.residualMembers,referenceCount:95,candidatePairs,oldGateControlMultiplicity:1,family,decision:'research-only; full gate evidence pending review; no registration'}));
}
/* STATE / 初心符合性审查: 符合。R1/R2 partial; R3/R4 not measured;
 * R5 unchanged. Increment: explainable graph realization count filtering
 * family and independent all-domain count checks. Internal review, V3
 * isolated membership, N1 classical comparator, E1 static domain only.
 * No external review, no complete cross-discussion census. Full 95-rule
 * gate and cross-platform CI pending. No historical coverage evidence.
 * Next sole task: inspect the frozen full gate and both platforms; if
 * any positive class passes, audit one fixed lowest passing multiplicity
 * under the unchanged remaining entry requirements, otherwise archive
 * all negative results and return to new mathematical structure discovery.
 */

/* V4.1 finite-field distinct-root filtering family, 2026-12-06.
 * INTERNAL/AI_AUTHORED; PL5-R1/R2; parent 432173c2a04a027939d9083e111efcb90416099e.
 * Mission baseline: explainable filtering library, independent Boolean
 * structure, combination optimization. Earliest complete origin unavailable;
 * reuse approved 2026-12-05 baseline. Cross-discussion lookup found no
 * verified F11 root-count duplicate, not exhaustive. Candidate 010 instead
 * tests a factorization into distinct irreducible quadratics over F5
 * (quartic_factorization_v4025.mjs); no mathematical novelty claimed.
 * Freeze F11 before inspecting residual members; all nonzero polynomials
 * classified by distinct field roots 0..4, zero polynomial is control 5.
 * Degree drops allowed; no member-specific fitting. A nonzero polynomial
 * over a field has at most its degree many distinct roots (factor theorem).
 * Gate unchanged: positive conditional minimum Boolean error, nonempty
 * intersection <=100, both strict marginals. Zero contributions archived.
 * First inspect residual cells; only if any candidate splits a cell invoke
 * the full gate. No registration or historical coverage claim in this run.
 * Isolated local JS Horner/direct expansion: 100000 checks, census below.
 * Parent 8 PR + 1 push checks success. main c0e38040, PR11 b5687f5e,
 * PR13 53425be6, both open drafts; Issue12 open. Prior graph and residual
 * family failures remain recorded. Full repository not rerun locally.
 */
function f11DistinctRootLabelV410(n, direct=false){
 const d=Array.from(String(n).padStart(5,'0'),Number);
 let count=0;
 for(let x=0;x<11;x++){
  const v=direct?(d[0]*x**4+d[1]*x**3+d[2]*x*x+d[3]*x+d[4])%11:
    d.reduce((a,c)=>(a*x+c)%11,0);
  count+=Number(v===0);
 }
 if(count===11&&n===0)return 5;
 if(count>4)throw Error('nonzero polynomial root bound');
 return count;
}
{
 const N=100000;
 if(research95.length!==95||hardRules.length!==87)throw Error('F11 frozen scope');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(research95,n);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99495||residual.length!==422||residual.reduce((s,g)=>s+g.length,0)!==927)
  throw Error('F11 residual partition drift');
 const splits=Array(6).fill(0), errors=Array(6).fill(0);
 let residualChecks=0;
 for(const g of residual){
  const h=Array(6).fill(0);
  for(const n of g){
   const a=f11DistinctRootLabelV410(n);
   if(a!==f11DistinctRootLabelV410(n,true))throw Error('F11 residual oracle');
   h[a]++;residualChecks++;
  }
  for(let r=0;r<6;r++){
   const e=Math.min(h[r],g.length-h[r]);
   errors[r]+=e;splits[r]+=Number(e>0);
  }
 }
 let full=null;
 if(errors.slice(0,5).some(e=>e>0)){
  const labels=new Uint8Array(N), census=Array(6).fill(0);
  for(let n=0;n<N;n++){
   const a=f11DistinctRootLabelV410(n);
   if(a!==f11DistinctRootLabelV410(n,true))throw Error('F11 full oracle');
   labels[n]=a;census[a]++;
  }
  if(JSON.stringify(census)!==JSON.stringify([34829,37840,21016,4233,2081,1]))
   throw Error('F11 frozen census');
  const gate=residualFamilyDiscovery(research95,labels,6,100);
  if(gate.atoms!==groups.size||gate.residualMembers!==residualChecks||
     gate.family.some((row,r)=>row.globalMinErrors!==errors[r]||row.K!==census[r]))
   throw Error('F11 residual/full discrepancy');
  full={checks:N,census,family:gate.family.map(row=>({...row,candidate:row.residue!==5})),
    candidatePairs:gate.family.slice(0,5).reduce((s,row)=>s+row.qualifying.length,0)};
 }
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'F11 distinct polynomial root filtering family',
  referenceCount:95,atoms:groups.size,residualAtoms:residual.length,residualChecks,splits,errors,full,
  decision:'research-only; cross-platform gate evidence pending; no registration'}));
}
/* STATE / 初心符合性审查: 符合。R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
 * Increment: frozen algebraic filtering family, two all-domain local
 * membership methods, explicit residual-first split gate. V3 isolated
 * membership; N1 local inventory and classical factor theorem; E1 static.
 * No external review; cross-discussion lookup not exhaustive. No new
 * historical coverage evidence. Cross-platform and full gate not yet
 * confirmed. Next single task: verify CI and adjudicate fixed family;
 * if any candidate passes, audit lowest passing root count on remaining
 * frozen gates; otherwise archive negative results. No main changes.
 */

/* V4.1 integer lattice quotient order filtering family, 2026-12-06.
 * INTERNAL/AI_AUTHORED; PL5-R1/R2; frozen parent 784d8c47bab59c2828823c4e75783d116bc9bfe4.
 * Mission: explainable filtering library, independent Boolean structure and
 * combination optimization. Reuse approved 2026-12-05 mission baseline;
 * earliest complete original still missing. Cross-discussion and index
 * lookup found no verified matching asset, not exhaustive. Nearest inventory
 * includes 026 integral Perron root and 027 interior lattice point count,
 * different certificates. Classical integer lattice order, no mathematical
 * originality claim. Freeze all nine positive order certificates, no
 * residual-member fitting. A=(a,b;c,d), e=last digit, det(A)!=0. Keep
 * iff e is the additive order of (1,1) in Z^2/A Z^2. By Cramer's rule,
 * k(1,1) lies in A Z^2 iff det divides both k(d-b), k(a-c), so the
 * least positive k is |det|/gcd(|det|,d-b,a-c). Singular matrices and
 * order outside 1..9 or mismatching e belong to control label zero.
 * Independent bounded integer witness enumeration: if k<=9, the unique
 * solution has |x|<=81 by Cramer and |det|>=1; solve y by a nonzero
 * second-column coefficient, then verify both integer equations directly.
 * Local isolated checks: 10000 matrices, 100000 memberships, two independent
 * implementations; census fixed below. Also 200000 row/column swap checks.
 * Gate unchanged: positive conditional Boolean minimum error, nonempty
 * intersection <=100, both strict marginals. First residual split test;
 * any positive global loss excludes exact aliases and complements of the
 * frozen reference masks. Then full gate for all fixed classes. No
 * registration or historical coverage evidence yet. Retain negatives.
 * Parent eight PR workflows and one push workflow succeeded; main
 * c0e38040, PR11 b5687f5e, PR13 53425be6, both open drafts; Issue12 open.
 * PR34 research branch only. No historical inputs changed.
 */
function latticeQuotientOrderV410(a,b,c,d){
 const gcd=(x,y)=>{x=Math.abs(x);y=Math.abs(y);while(y){[x,y]=[y,x%y]}return x};
 const D=Math.abs(a*d-b*c);
 if(!D)return 0;
 const k=D/gcd(gcd(D,d-b),a-c);
 return k<=9?k:0;
}
function latticeQuotientOrderOracleV410(a,b,c,d){
 if(a*d===b*c)return 0;
 for(let k=1;k<=9;k++)for(let x=-81;x<=81;x++){
  const p=b?k-a*x:k-c*x,q=b||d;
  if(p%q)continue;
  const y=p/q;
  if(a*x+b*y===k&&c*x+d*y===k)return k;
 }
 return 0;
}
{
 const N=100000,m=10,orders=new Uint8Array(10000),oracle=new Uint8Array(10000);
 const label=n=>{const e=n%10;return e===orders[Math.floor(n/10)]?e:0};
 const census=Array(m).fill(0);
 let matrixChecks=0,swapChecks=0,memberChecks=0;
 for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)for(let d=0;d<10;d++){
  const i=((a*10+b)*10+c)*10+d,o=latticeQuotientOrderV410(a,b,c,d);
  const p=latticeQuotientOrderOracleV410(a,b,c,d);
  if(o!==p)throw Error('lattice order matrix oracle');
  if(o!==latticeQuotientOrderV410(c,d,a,b)||o!==latticeQuotientOrderV410(b,a,d,c))
    throw Error('lattice order swap invariant');
  orders[i]=o;oracle[i]=p;matrixChecks++;swapChecks+=2;
 }
 for(let n=0;n<N;n++){
  const r=label(n),e=n%10,p=oracle[Math.floor(n/10)];
  if(r!==(e===p?e:0))throw Error('lattice order member oracle');
  census[r]++;memberChecks++;
 }
 if(JSON.stringify(census)!==JSON.stringify([95586,550,486,524,460,430,470,452,492,550])||
    matrixChecks!==10000||memberChecks!==N||swapChecks!==20000||
    research95.length!==95||hardRules.length!==87)throw Error('lattice order frozen scope');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(research95,n);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99495||residual.length!==422||residual.reduce((s,g)=>s+g.length,0)!==927)
  throw Error('lattice order residual partition drift');
 const splits=Array(m).fill(0),errors=Array(m).fill(0);
 for(const g of residual){
  const h=Array(m).fill(0);
  for(const n of g)h[label(n)]++;
  for(let r=0;r<m;r++){const z=Math.min(h[r],g.length-h[r]);errors[r]+=z;splits[r]+=Number(z>0)}
 }
 let full=null;
 if(errors.slice(1).some(x=>x>0)){
  const labels=Uint8Array.from({length:N},(_,n)=>label(n));
  const gate=residualFamilyDiscovery(research95,labels,m,100);
  if(gate.atoms!==groups.size||gate.residualMembers!==927||
     gate.family.some((row,r)=>row.globalMinErrors!==errors[r]||row.K!==census[r]))
   throw Error('lattice order residual/full discrepancy');
  full={family:gate.family.map(row=>({...row,candidate:row.residue!==0})),
    candidatePairs:gate.family.slice(1).reduce((s,row)=>s+row.qualifying.length,0)};
 }
 const maskSha256=Array.from({length:m},(_,r)=>{
  const mask=new Uint8Array(12500);
  for(let n=0;n<N;n++)if(label(n)===r)mask[n>>3]|=1<<(n&7);
  return crypto.createHash('sha256').update(mask).digest('hex');
 });
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
   task:'integer lattice quotient order filtering family',matrixChecks,memberChecks,swapChecks,
   census,maskSha256,referenceCount:95,atoms:groups.size,residualAtoms:residual.length,
   residualMembers:927,splits,errors,full,decision:'research-only; frozen gate and cross-platform evidence pending; no registration'}));
}
/* STATE / 初心符合性审查: 符合。R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
 * Increment: one explainable integer lattice filtering family with exact
 * all-domain membership and independent integer witness checks. V3 isolated
 * membership, N1 inventory/near-neighbor check, E1 static development.
 * No mathematical originality or external review claim. Cross-discussion
 * check not exhaustive. No new historical coverage evidence. Full gate
 * and cross-platform CI pending. Next sole task: read frozen gate and CI;
 * if positive classes qualify, audit lowest qualifying order on remaining
 * entry gates, otherwise retain all negative results. No main changes.
 */

/* 2026-12-06 / PL5-R1/R2 / INTERNAL/AI_AUTHORED
 * Sole task: remaining entry checks for the lowest qualifying positive
 * lattice order (1), frozen by audit 1b57fb52e272a45055f93abf59931d4fb8c1d723.
 * Prior 95 research / 87 default configurations stay frozen.
 * No new parameter, no selection by intersection size, no history input.
 * Reuse cycle23Audit, conditionalNovelty, conditionalEnvelopeV410 and
 * boundedReplacement (same checks as prior asset 026 and candidate 030).
 * Verify frozen pair evidence, semantic non-equivalence, capacity bounds,
 * bounded replacement lower bound, packed registry pair parity, copy
 * isolation, duplicate-ID refusal, and unchanged existing fingerprints.
 * Any failed assertion blocks entry; passing this block alone is not
 * registration. Required platform CI and explicit next entry decision remain.
 * Parent eight PR workflows successful. Main c0e38040, PR11 b5687f5e,
 * PR13 53425be6, open drafts; Issue12 open; PR34 isolated research draft.
 * Cross-discussion lookup 2026-12-06 found no verified matching order-one
 * asset in the shared index or adjacent discussion results; not exhaustive.
 * Earliest complete original wording still missing; latest approved
 * mission baseline reused. No mathematical originality claim.
 * Local independent Python exact integer solution verified 10000 matrices,
 * K=550 and the frozen SHA-256; full bridge not executed locally.
 */
{
 const id='lattice-order-1-audit', N=100000, K=550;
 const expectedSha='949aae477c9d6be96bd270a353e052f88d9c3ec3211e37dff9701ca642930ca8';
 const before=research95.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(before.length!==95||new Set(before.map(x=>x.id)).size!==95||
    before.some(x=>x.id===id||x.sha!==digest(assetRegistry.get(x.id)))||
    hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('lattice order one frozen baseline');
 const mask=compilePredicate(([a,b,c,d,e])=>e===1&&latticeQuotientOrderV410(a,b,c,d)===1);
 // Separate exact integer certificate, including singular and wrong-label rejection.
 const exact=compilePredicate(([a,b,c,d,e])=>{
  const D=a*d-b*c;
  if(e!==1||D===0||(d-b)%D!==0||(a-c)%D!==0)return false;
  const x=(d-b)/D,y=(a-c)/D;
  return a*x+b*y===1&&c*x+d*y===1;
 });
 if(!mask.every((v,i)=>v===exact[i])||digest(mask)!==expectedSha)
  throw Error('lattice order one certificate parity');
 const expanded=cycle23Audit(research95,{mask,K});
 const c=conditionalNovelty(research95,mask,N);
 const expected=[
  {id:'V410_003',both:94,onlyTarget:456,onlyReference:19446,minErrors:2},
  {id:'V410_005',both:84,onlyTarget:466,onlyReference:17196,minErrors:1},
  {id:'V410_008',both:83,onlyTarget:467,onlyReference:28717,minErrors:2}
 ];
 const positive=c.qualifying.filter(r=>r.minErrors>0)
   .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
 if(expanded.atoms!==99495||expanded.minErrors!==4||expanded.splitAtoms!==4||
    expanded.aliases.length||expanded.complements.length||
    c.targetMinErrors!==expanded.minErrors||c.strictNew!==3||
    c.qualified!==expanded.nonemptyAtMost100.length||
    JSON.stringify(positive)!==JSON.stringify(expected))
  throw Error('lattice order one frozen structural parity');
 for(const r of c.qualifying){
  const p=expanded.pairs.find(x=>x.id===r.id);
  const h=capEnvelopeProfileV410.referenceCapacity.find(x=>x.id===r.id);
  if(!p||!h||p.both!==r.both||p.onlyTarget!==r.onlyTarget||p.onlyReference!==r.onlyReference)
   throw Error('lattice order one qualifying count parity');
  const b=conditionalEnvelopeV410(N,p.both+p.onlyReference,K,h.maxMinority,100);
  if(!b.feasible||r.minErrors>b.maxErrors||r.both<b.lo||r.both>b.hi)
   throw Error('lattice order one capacity envelope');
 }
 const replacement=boundedReplacement(research95,{id,mask},N);
 if(replacement.K!==K||replacement.pairs!==4465||
    replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||
    replacement.zero.loss!==K)throw Error('lattice order one replacement bound');
 // Test only an isolated registry; the existing assetRegistry is read-only here.
 const scratch=createRegistry(N),row=scratch.register(id,mask);
 if(row.K!==K||row.degenerate||row.matches.length)throw Error('lattice order one isolated registry');
 const comparisons=expanded.pairs.map((p,i)=>{
  const x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
  if(p.id!==before[i].id||x.equal||x.complement||x.both!==p.both||
     x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
     x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error('lattice order one pair parity');
  const q=c.qualifying.find(r=>r.id===p.id);
  return {id:p.id,both:p.both,onlyTarget:p.onlyTarget,onlyReference:p.onlyReference,
   neither:p.neither,eligible:!!q,conditionalMinErrors:q?.minErrors??null,
   disposition:q?(q.minErrors>0?'structural_pass':'zero_conditional_difference'):
    (p.both===0?'empty_intersection':p.both>100?'over_cap':'non_strict_marginal')};
 });
 const copy=scratch.get(id);copy[0]^=255;
 let duplicateRejected=false;try{scratch.register(id,mask)}catch{duplicateRejected=true}
 if(!duplicateRejected||digest(scratch.get(id))!==expectedSha||
    before.some((x,i)=>x.id!==research95[i].id||x.sha!==digest(research95[i].mask)||
      x.sha!==digest(assetRegistry.get(x.id)))||
    research95.length!==95||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('lattice order one registry integrity');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
  task:'lattice order one remaining entry audit',K,maskSha256:expectedSha,
  referenceCount:95,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
  minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
  qualifying:c.qualifying.map(({witness,...r})=>r),strictNew:c.strictNew,
  replacement,comparisons,registryPairChecks:comparisons.length,duplicateRejected,
  priorFingerprintsUnchanged:true,decision:'research-only; entry audit CI pending; no registration'}));
}
/* STATE / mission alignment: conforms. R1/R2 partial; R3/R4 unmeasured,
 * R5 unchanged. One fixed candidate entry audit, not another rule family.
 * V3 isolated member verification; N1 inherited comparison; E1 local static.
 * Full bridge and cross-platform new-SHA checks pending; no historical
 * coverage evidence or external review. Preserve all pair dispositions.
 * Next sole task: inspect this exact commit's platform outputs and required
 * CI; only then package the candidate if all existing gates pass.
 */

/** Incremental research asset 037. Frozen 95-configuration audits above remain intact.
 * Source entry audit ec96b491274895cdcf087cb4af83d43412c0bb36: both platform records identical; all nine workflows successful.
 * New packaging CI is pending; no default execution or historical coverage change.
 */
{
 const N=100000,entry=assetManifest[8],id=latticeAsset.id;
 const tested=testLatticeAsset(latticeKeep,compileLatticeMask),mask=compileLatticeMask();
 const frozenMask=compilePredicate(([a,b,c,d,e])=>e===1&&latticeQuotientOrderV410(a,b,c,d)===1);
 if(!entry||Object.entries(latticeAsset).some(([k,v])=>entry[k]!==v)||
    entry.module!=="integer_lattice_order_one_asset_v410_037.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
    new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("lattice asset manifest drift");
 if(tested.K!==550||tested.checks!==N||tested.matrixChecks!==10000||tested.rejected!==9||
    tested.controls!==8||!tested.freshMask||digest(mask)!==latticeAsset.maskSha256||
    !mask.every((v,i)=>v===frozenMask[i]))
    throw Error("lattice asset frozen parity");
 const before=research95.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(before.some((x,i)=>x.id!==research95[i].id||x.sha!==digest(assetRegistry.get(x.id))))
    throw Error("lattice prior registry drift");
 const row=assetRegistry.register(id,mask);
 if(row.K!==550||row.degenerate||row.matches.length)throw Error("lattice registered identity");
 const expanded=cycle23Audit(research95,{mask,K:550});
 const pairs=research95.map(r=>assetRegistry.pair(id,r.id));
 for(let i=0;i<pairs.length;i++){
    const x=pairs[i],y=expanded.pairs[i];
    if(research95[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||
       x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error("lattice registered pair parity");
 }
 const research96=[...research95,{id,mask,family:latticeAsset.family}];
 if(research96.length!==96||new Set(research96.map(r=>r.id)).size!==96||pairs.length!==95||
    before.some((x,i)=>x.id!==research96[i].id||x.sha!==digest(research96[i].mask)||x.sha!==digest(assetRegistry.get(x.id)))||
    hardRules.length!==87||scoreActual.namedRules!==87)throw Error("lattice baseline changed");
 const copy=assetRegistry.get(id);copy[0]^=255;
 if(digest(assetRegistry.get(id))!==latticeAsset.maskSha256)throw Error("lattice registry aliasing");
 let duplicateRejected=false;try{assetRegistry.register(id,mask)}catch{duplicateRejected=true}
 if(!duplicateRejected)throw Error("lattice duplicate registration");
 console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:id,version:latticeAsset.version,
  latticeAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:95,
  registeredResearchConfigurations:96,deltaPairs:pairs.length,priorFingerprintsUnchanged:true,duplicateRejected,
  scope:"research-only; no default execution or scoring change"}));
}

/* 2026-12-06 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: frozen negative rational root multiplicity filtering family,
 * against the accepted 96-configuration inventory. No parameter tuning.
 * Digits are descending coefficients of a polynomial of degree <=4.
 * Zero polynomial and constants receive label 0; ignore roots at zero.
 * Label = maximum multiplicity of a strictly negative rational root,
 * or 0 if absent. Fixed positive candidates 2,3,4; labels 0,1 controls.
 * Rational root theorem: after removing leading/trailing zero coefficients,
 * a reduced root -p/q has p | constant and q | leading coefficient.
 * Thus 1<=p,q<=9, gcd(p,q)=1 exhaust all roots of interest. Exact
 * derivative vanishing gives multiplicity; independent primitive linear
 * factor division in Z[x] gives a certificate (Gauss lemma).
 * Classical algebra; not mathematical priority. Unlike F5 irreducible
 * factorization and F11 distinct roots this tests repeated Q-linear factors.
 * No verified duplicate from cross-area search; search not exhaustive.
 * Freeze classes before inspecting residual members; all labels retained.
 * Acceptance here: exact full-domain independent parity, census, positive
 * residual atom splitting for a candidate, no old fingerprint drift.
 * If none split, archive negative; otherwise next round apply frozen full
 * combination gate (strict marginals, cap 100, conditional difference).
 * No registration, history, default execution, scoring, or cost change.
 * Parent 45a6c8a: nine successful workflows; main c0e38040; PR11 b5687f5e,
 * PR13 53425be6, both drafts; PR34 isolated draft; Issue12 open.
 * Prior negative/timeout lineage preserved; no changes to workflow files.
 * Mission: latest explicit authorization and prior acceptance ledger;
 * cross-area task summary confirms growing explainable rule library;
 * earliest complete original wording still not independently recovered.
 */
{
 const N=100000;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const pairs=[];
 for(let p=1;p<=9;p++)for(let q=1;q<=9;q++)if(gcd(p,q)===1)pairs.push([p,q]);
 function label(d){
  let c=d.slice();while(c.length&&c[0]===0)c.shift();
  while(c.length&&c[c.length-1]===0)c.pop();
  if(c.length<2)return 0;
  let best=0;
  for(const [p,q] of pairs){
   if(c[0]%q||c.at(-1)%p)continue;
   let v=c.slice(),m=0;
   while(v.length>1){
    let z=0;for(let i=0;i<v.length;i++)z=z*(-p)+v[i]*q**i;
    if(z!==0)break;m++;
    v=v.slice(0,-1).map((x,i)=>x*(v.length-1-i));
   }
   best=Math.max(best,m);
  }
  return best;
 }
 function oracle(d){
  let c=d.slice();while(c.length&&c[0]===0)c.shift();
  if(c.length<2)return 0;
  let best=0;
  for(const [p,q] of pairs){
   let v=c.slice(),m=0;
   while(v.length>1){
    let out=[],prev=0,ok=true;
    for(let i=0;i<v.length-1;i++){
     let t=v[i]-p*prev;
     if(t%q){ok=false;break;}
     prev=t/q;out.push(prev);
    }
    if(!ok||v.at(-1)!==p*prev)break;
    m++;v=out;
   }
   best=Math.max(best,m);
  }
  return best;
 }
 const controls=[['00000',0],['00007',0],['10000',0],['00011',1],
  ['00121',2],['00144',2],['01331',3],['14641',4],['01210',2],['00100',0]];
 for(const [s,k] of controls){
  const d=Array.from(s,Number);
  if(label(d)!==k||oracle(d)!==k)throw Error('rational multiplicity controls');
 }
 const counts=Array(5).fill(0),values=new Uint8Array(N);
 const masks=Array.from({length:5},()=>new Uint8Array(12500));
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),x=label(d),y=oracle(d);
  if(x!==y)throw Error('rational multiplicity parity '+n);
  values[n]=x;counts[x]++;masks[x][n>>3]|=1<<(n&7);
 }
 if(pairs.length!==55||JSON.stringify(counts)!=='[93267,6502,222,8,1]')
  throw Error('rational multiplicity frozen census');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==96||new Set(before.map(x=>x.id)).size!==96||
    before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87)
  throw Error('rational multiplicity frozen scope');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const sig=flatBooleanSignatureV410(ref,n);
  if(!groups.has(sig))groups.set(sig,[]);groups.get(sig).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99499)throw Error('96 configuration partition drift');
 const splits=Array(5).fill(0),errors=Array(5).fill(0),check=Array(5).fill(0);
 for(const g of residual){
  const h=Array(5).fill(0);for(const n of g)h[values[n]]++;
  for(let r=0;r<5;r++){
   const e=Math.min(h[r],g.length-h[r]);errors[r]+=e;splits[r]+=Number(e>0);
  }
 }
 // Independently count membership by packed masks over the full partition.
 for(const g of groups.values())for(let r=0;r<5;r++){
  let a=0,b=0;for(const n of g){if((masks[r][n>>3]>>(n&7))&1)a++;else b++;}
  check[r]+=Math.min(a,b);
 }
 if(JSON.stringify(errors)!==JSON.stringify(check)||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('rational multiplicity residual parity or baseline drift');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
  task:'negative rational root multiplicity filtering family',
  fullMemberChecks:N,primitiveRationalPairs:pairs.length,controls:controls.length,
  referenceCount:96,defaultCount:87,atoms:groups.size,residualAtoms:residual.length,
  residualMembers:residual.reduce((s,g)=>s+g.length,0),
  family:counts.map((K,r)=>({multiplicity:r,candidate:r>=2,K,maskSha256:digest(masks[r]),
   splitAtoms:splits[r],globalMinErrors:errors[r]})),
  decision:'static discovery only; no registration; review required platform CI before frozen combination gate'}));

 /* 2026-12-06 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Single task: frozen structural combination gate for multiplicity 2.
  * Source cc4117827eaf9e590f7892b9975d99cde7ad5e52, 8 PR + 1 push
  * workflows successful. Static workflow 47662078242 jobs 146121658435
  * (Ubuntu) and 146121658741 (Windows) match field-for-field.
  * Residual partition 99499 atoms, 419 nonsingletons, 920 members.
  * Fixed candidates 2/3/4: split counts 1/0/0 and min errors 1/0/0.
  * Archive 3 and 4 as Boolean-expressible; no further combination search.
  * For 2 require nonempty intersection <=100, both strict marginals,
  * positive conditional min error. Reuse the existing comparator and
  * independently verify its positive pairs with conditionalNovelty.
  * Preserve all 96 pair outcomes, no parameter adjustment or registration.
  * Mission baseline: approved explainable filtering library; prior
  * 2026-11-30 user authorization and shared index confirmed by context
  * search. Earliest complete source wording still not independently verified.
  * Cross-area search no verified duplicate, not exhaustive. Classical
  * algebra, no mathematical originality claim. Main c0e38040 unchanged;
  * PR11/13 open drafts at b5687f5e/53425be6, 5/5 and 10/10 PR workflows;
  * Issue12 open; PR34 isolated draft. Prior timeout and negative lineage
  * retained in existing records. No historical input or default change.
  */
 if(residual.length!==419||residual.reduce((s,g)=>s+g.length,0)!==920||
    JSON.stringify(splits)!=='[18,17,1,0,0]'||JSON.stringify(errors)!=='[19,18,1,0,0]'||
    digest(masks[2])!=='432c6f5bcb47c8b898506938890ee78a2b844a9538a2425c652a73cf56fedfb4')
  throw Error('rational multiplicity source evidence drift');
 const binary=Uint8Array.from(values,v=>Number(v===2));
 const audit=residualFamilyDiscovery(ref,binary,2,100);
 const row=audit.family[1];
 const legacy=conditionalNovelty(ref,masks[2],N,100);
 const positive=legacy.qualifying.filter(y=>y.minErrors>0)
   .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
 if(audit.atoms!==99499||audit.residualAtoms!==419||audit.residualMembers!==920||
    row.K!==222||row.globalMinErrors!==1||legacy.targetMinErrors!==1||
    JSON.stringify(positive)!==JSON.stringify(row.qualifying))
  throw Error('rational multiplicity independent frozen gate mismatch');
 const bit=(mask,n)=>(mask[n>>3]>>(n&7))&1;
 const ledger=ref.map(r=>{
  let both=0,onlyTarget=0,onlyReference=0,loss=0;
  for(let n=0;n<N;n++){
   const a=binary[n],b=bit(r.mask,n);
   if(a&&b)both++;else if(a)onlyTarget++;else if(b)onlyReference++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   const k=g.reduce((s,n)=>s+binary[n],0);
   loss+=Math.min(k,g.length-k);
  }
  const pass=loss>0&&both>0&&both<=100&&onlyTarget>0&&onlyReference>0;
  return {id:r.id,both,onlyTarget,onlyReference,minErrors:loss,pass};
 });
 const actual=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
 if(ledger.length!==96||ledger.some(x=>x.both+x.onlyTarget!==222||x.minErrors>1)||
    ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
    JSON.stringify(actual)!==JSON.stringify(row.qualifying)||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('rational multiplicity exact pair ledger mismatch');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
   task:'negative rational root multiplicity frozen combination gate',
   source:'cc4117827eaf9e590f7892b9975d99cde7ad5e52',
   referenceCount:96,defaultCount:87,atoms:99499,residualAtoms:419,residualMembers:920,
   excludedMultiplicities:[{multiplicity:3,K:8,minErrors:0},{multiplicity:4,K:1,minErrors:0}],
   candidateMultiplicity:2,K:222,globalMinErrors:1,positiveReferences:row.positiveReferences,
   qualifying:row.qualifying,ledger,priorFingerprintsUnchanged:true,
   decision:row.qualifying.length?'remaining entry checks required; no registration':'archive negative combination result; no registration'}));
 /* STATE: alignment 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
  * V3 source membership and cross-platform partition; new exact pair
  * gate pending CI, N1 inventory comparison, E1 static development.
  * Next sole task: verify new gate on both platforms; if any pair
  * qualifies, remaining frozen entry checks for multiplicity 2;
  * otherwise archive negative and resume new filter discovery.
  */

 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: remaining frozen entry checks, negative rational root
  * multiplicity 2, against accepted 96 research / 87 default configurations.
  * Parent bc6e9ddf17da13700a0e1d8f7c6408482006ba4b: 8 PR + 1 push
  * workflows successful. Static run 47668076465, jobs 146140545549
  * and 146140545786: complete JSON (all 96 rows) equal on both platforms.
  * 60 positive conditional differences, 22 cap-and-strict-marginal rows,
  * 2 strict structural passes (K=53,28); 94 negative dispositions retained.
  * Gate is identical to the accepted lattice order-one audit: exact
  * Boolean pair counts, capacity envelope, bounded replacement,
  * scratch registry identity, isolation, duplicate refusal and prior hashes.
  * No parameter selection, history input, registration or default change.
  * Local independent Python homogeneous derivative enumeration verified
  * all 100000 members' label census and frozen target mask SHA-256.
  * Main c0e38040, PR11 b5687f5e and PR13 53425be6 unchanged open drafts;
  * both corresponding branches checked; Issue12 open; PR34 isolated draft.
  * Mission baseline unchanged. Cross-discussion lookup found no distinct
  * verified duplicate; earliest full origin wording remains unverified.
  * Classical algebra, no mathematical originality claim; prior negative
  * and timeout lineage retained. New full bridge and platform CI pending.
  */
 {
  const id='negative-rational-root-multiplicity-2-audit',K=222;
  const expectedSha='432c6f5bcb47c8b898506938890ee78a2b844a9538a2425c652a73cf56fedfb4';
  const target=masks[2];
  const expected=[
   {id:'reference:mod5_zero',both:53,onlyTarget:169,onlyReference:19947,minErrors:1},
   {id:'reference:mod13_zero',both:28,onlyTarget:194,onlyReference:7665,minErrors:1}
  ];
  const expanded=cycle23Audit(ref,{mask:target,K});
  const c=legacy;
  if(digest(target)!==expectedSha||expanded.referenceCount!==96||
     expanded.atoms!==99499||expanded.minErrors!==1||expanded.splitAtoms!==1||
     expanded.aliases.length||expanded.complements.length||
     c.targetMinErrors!==expanded.minErrors||c.qualified!==22||c.strictNew!==2||
     c.qualified!==expanded.nonemptyAtMost100.length||
     JSON.stringify(positive)!==JSON.stringify(expected)||
     JSON.stringify(actual)!==JSON.stringify(expected))
   throw Error('rational multiplicity two remaining entry scope');
  // Recompute capacity on the 96-mask partition, not the earlier 95-mask profile.
  const capacities=ref.map(r=>residual.reduce((sum,g)=>
   sum+(bit(r.mask,g[0])?Math.floor(g.length/2):0),0));
  const scratch=createRegistry(N),registered=scratch.register(id,target);
  if(registered.K!==K||registered.degenerate||registered.matches.length)
   throw Error('rational multiplicity two isolated identity');
  const comparisons=expanded.pairs.map((p,i)=>{
   const l=ledger[i],x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
   if(!l||p.id!==before[i].id||p.id!==l.id||x.equal||x.complement||
      x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||
      x.neither!==p.neither||x.both+x.onlyA+x.onlyB+x.neither!==N||
      l.both!==p.both||l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference)
    throw Error('rational multiplicity two pair parity');
   const q=c.qualifying.find(r=>r.id===p.id);
   const H=capacities[i],S=p.both+p.onlyReference;
   const envelope=conditionalEnvelopeV410(N,S,K,H,100);
   const eligible=p.both>0&&p.both<=100&&p.onlyTarget>0&&p.onlyReference>0;
   if(Boolean(q)!==eligible||l.minErrors>H||
      (q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
       q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||
      l.pass!==Boolean(q&&q.minErrors>0))
    throw Error('rational multiplicity two capacity and disposition');
   return {id:p.id,both:p.both,onlyTarget:p.onlyTarget,onlyReference:p.onlyReference,
    neither:p.neither,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
    disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
     (p.both===0?'empty_intersection':p.both>100?'over_cap':'non_strict_marginal')};
  });
  const replacement=boundedReplacement(ref,{id,mask:target},N);
  if(replacement.K!==K||replacement.referenceCount!==96||replacement.pairs!==4560||
     replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||
     replacement.zero.loss!==K)
   throw Error('rational multiplicity two bounded replacement');
  const copy=scratch.get(id);copy[0]^=255;
  let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
  if(!duplicateRejected||digest(scratch.get(id))!==expectedSha||
     before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||
      x.sha!==digest(assetRegistry.get(x.id)))||
     ref.length!==96||hardRules.length!==87||scoreActual.namedRules!==87)
   throw Error('rational multiplicity two registry isolation');
  console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
   task:'negative rational root multiplicity two remaining entry audit',K,
   maskSha256:expectedSha,referenceCount:96,defaultCount:87,atoms:expanded.atoms,
   splitAtoms:expanded.splitAtoms,minErrors:expanded.minErrors,aliases:expanded.aliases,
   complements:expanded.complements,qualifying:expected,strictNew:c.strictNew,
   replacement,comparisons,registryPairChecks:comparisons.length,duplicateRejected,
   priorFingerprintsUnchanged:true,decision:'research-only; entry audit CI pending; no registration'}));
 }

 /* 2026-12-07 / PL5-R5 / INTERNAL/AI_AUTHORED
  * Sole task: opt-in packaging, source 6404297aab36c406b83b34b151cadc848c037433.
  * Nine workflows passed; static run 47675035585, both raw job JSON
  * records equal including all 96 comparisons and 4560 replacement pairs.
  * Preserve all frozen audit results above. No parameter adjustment.
  * Independent direct derivative oracle checks the packaged division predicate.
  * No default execution, scoring, historical coverage or cost claim.
  */
 {
  const entry=assetManifest[9],id=rationalMultiplicityTwoAsset.id;
  const tested=testRationalMultiplicityTwoAsset(rationalMultiplicityTwoKeep,compileRationalMultiplicityTwoMask);
  const mask=compileRationalMultiplicityTwoMask();
  if(!entry||Object.entries(rationalMultiplicityTwoAsset).some(([k,v])=>entry[k]!==v)||
     entry.module!=="negative_rational_root_multiplicity_two_asset_v410_038.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
     new Set(assetManifest.map(x=>x.id)).size!==14)throw Error("rational asset manifest drift");
  if(tested.K!==222||tested.checks!==N||tested.primitivePairs!==55||tested.controls!==10||
     tested.rejected!==9||!tested.freshMask||JSON.stringify(tested.census)!=="[93267,6502,222,8,1]"||
     digest(mask)!==rationalMultiplicityTwoAsset.maskSha256||!mask.every((v,i)=>v===masks[2][i]))
    throw Error("rational asset frozen parity");
  if(before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
    throw Error("rational asset prior registry drift");
  const row=assetRegistry.register(id,mask);
  if(row.K!==222||row.degenerate||row.matches.length)throw Error("rational registered identity");
  const expanded=cycle23Audit(ref,{mask,K:222}),registeredPairs=ref.map(r=>assetRegistry.pair(id,r.id));
  for(let i=0;i<registeredPairs.length;i++){
   const x=registeredPairs[i],y=expanded.pairs[i],z=ledger[i];
   if(ref[i].id!==y.id||y.id!==z.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
      x.onlyB!==y.onlyReference||x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N||
      x.both!==z.both||x.onlyA!==z.onlyTarget||x.onlyB!==z.onlyReference)
     throw Error("rational registered pair parity");
  }
  const research97=[...ref,{id,mask,family:rationalMultiplicityTwoAsset.family}];
  if(research97.length!==97||new Set(research97.map(r=>r.id)).size!==97||registeredPairs.length!==96||
     expanded.atoms!==99499||expanded.minErrors!==1||expanded.splitAtoms!==1||
     before.some((x,i)=>x.id!==research97[i].id||x.sha!==digest(research97[i].mask)||x.sha!==digest(assetRegistry.get(x.id)))||
     hardRules.length!==87||scoreActual.namedRules!==87)throw Error("rational baseline changed");
  const copy=assetRegistry.get(id);copy[0]^=255;
  if(digest(assetRegistry.get(id))!==rationalMultiplicityTwoAsset.maskSha256)throw Error("rational registry aliasing");
  let duplicateRejected=false;try{assetRegistry.register(id,mask)}catch{duplicateRejected=true}
  if(!duplicateRejected)throw Error("rational duplicate registration");
  console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId:id,version:rationalMultiplicityTwoAsset.version,
   rationalAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:96,
   registeredResearchConfigurations:97,deltaPairs:registeredPairs.length,priorFingerprintsUnchanged:true,duplicateRejected,
   scope:"research-only; no default execution or scoring change"}));
 }
 /* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 increment pending packaging CI.
  * Next sole task: verify new packaging commit's all-nine workflows and exact
  * dual-platform incremental result before accepting configuration 97.
  */
 /* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
  * One fixed candidate remaining entry audit. Source V3 platform evidence;
  * new full entry audit pending, N1 inventory comparison, E1 static development.
  * Preserve all negative results. No new historical coverage or cost evidence.
  * Next sole task: verify this exact commit's platform outputs and required CI;
  * only package the fixed candidate if all gates pass. No main changes.
  */
}
/* STATE: alignment 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
 * Local isolated two-method enumeration passed 100000; full inventory
 * and both platform checks pending. N1 inventory comparison only;
 * no historical coverage, external originality review, or cost claim.
 * Next sole task: verify both platform residual rows and exact SHA CI;
 * apply the existing frozen combination gate only for positive splits.
 */


/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: F11 finite-sequence minimum linear recurrence order family.
 * Parent 8d356869e80b0fee349d4d0e24ee8268573268b4: nine workflows successful;
 * accepted research inventory 97, default 87. Main c0e38040; PR11 b5687f5e
 * and PR13 53425be6 still drafts, corresponding branches match; Issue12 open.
 * Prior timeout and negative ledgers preserved. No workflow changes.
 * Definition frozen before reading any residual class: field prime 11
 * (smallest prime greater than 9); five ordered digits s0,...,s4.
 * L is least 0<=L<=5 for which fixed field coefficients satisfy
 * s_i=sum_{j=1}^L c_j s_{i-j} for every L<=i<5. L=0 iff all zero;
 * L=5 is vacuously feasible, not a special rejection. All six labels
 * retained; L=0 control, L=1..5 fixed candidates, no fitting/tuning.
 * Hypothesis: at least one nonconstant class splits an old Boolean atom.
 * Fail if none split; archive all labels regardless. Membership parity
 * between Berlekamp-Massey and direct equation consistency; no claims
 * about extension beyond the five input digits.
 * Classical near-neighbor: Massey, IEEE TIT 15(1), 122-127 (1969),
 * doi:10.1109/TIT.1969.1054260, finite shortest shift-register synthesis.
 * Same minimum-order principle; engineering increment only, no math
 * priority claim. Distinct from existing Hankel rank-two and F11
 * polynomial-root labels; inventory and cross-area lookup found no
 * verified equivalent implementation, not exhaustive. Cross-area
 * index and task ledger support latest mission; earliest full original
 * wording remains unverified. Reuse calibrated baseline.
 * Independent local full-domain Python BM and Gaussian elimination
 * agreed on all 100000 labels and generated the six frozen mask hashes.
 * JS BM and multiplication-only elimination also agreed on 100000
 * labels and census, isolated execution; full bridge CI pending.
 * Acceptance: same six hashes, exact parity and residual split/minority
 * counts, all 97 prior fingerprints unchanged, default 87 unchanged.
 * No registration, historical inputs, scoring or cost advantage claim.
 */
{
 const N=100000;
 function lcBm(s){
 const mod=x=>(x%11+11)%11,inv=[0,1,6,4,3,9,2,8,7,5,10];
 let c=[1,0,0,0,0,0],b=c.slice(),L=0,m=1,last=1;
 for(let n=0;n<5;n++){
  let d=s[n];for(let j=1;j<=L;j++)d+=c[j]*s[n-j];
  d=mod(d);
  if(!d){m++;continue}
  const old=c.slice(),f=mod(d*inv[last]);
  for(let j=0;j+m<6;j++)c[j+m]=mod(c[j+m]-f*b[j]);
  if(2*L<=n){L=n+1-L;b=old;last=d;m=1}else m++;
 }
 return L;
}
 function lcGauss(s){
 const mod=x=>(x%11+11)%11;
 for(let L=0;L<=5;L++){
  const a=Array.from({length:5-L},(_,r)=>Array.from({length:L+1},(_,j)=>j===L?s[L+r]:s[L+r-j-1]));
  let k=0;
  for(let j=0;j<L;j++){
   let t=k;while(t<a.length&&a[t][j]===0)t++;
   if(t===a.length)continue;
   [a[k],a[t]]=[a[t],a[k]];
   // Multiplication-only elimination, independent of inverse table.
   const p=a[k][j];
   for(let i=k+1;i<a.length;i++){const q=a[i][j];if(q)a[i]=a[i].map((v,h)=>mod(p*v-q*a[k][h]));}
   k++;
  }
  if(a.every(row=>row.slice(0,L).some(Boolean)||row[L]===0))return L;
 }
 throw Error('linear recurrence solvability');
}
 const expected=[1,66,8238,90922,764,9];
 const hashes=[
  '886433078a62ca969d0da89a144720e16ddf6f642da67a8668e7c182f30e9429',
  '32f3d646885ec59814a629c3b859e9134ba307e54494ce99a8c60096f6da3fc4',
  '07f94706490509ade38d6ee8de7d9f17f2b136fe6c636ed9d574704b0ca996d4',
  'bd68e471119cf147530648d0afb9ccc3b2ef7e38f38e4a6dcb6b81a62b8c3fd4',
  '600cdce0f840e8911ee761bae9de66806cadf2348e0fc5c1f97f904c994c889a',
  '9088803974d19b963f2440eef79c34a6ae94c1a3b94d9b81a2f3a4f07897bd2c'
 ];
 const values=new Uint8Array(N),counts=Array(6).fill(0),masks=Array.from({length:6},()=>new Uint8Array(12500));
 for(let n=0;n<N;n++){
  const s=Array.from(String(n).padStart(5,'0'),Number),a=lcBm(s),b=lcGauss(s);
  if(a!==b)throw Error('F11 recurrence oracle disagreement '+n);
  values[n]=a;counts[a]++;masks[a][n>>3]|=1<<(n&7);
 }
 if(JSON.stringify(counts)!==JSON.stringify(expected)||masks.some((m,i)=>digest(m)!==hashes[i]))
  throw Error('F11 recurrence frozen fingerprint');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('F11 recurrence baseline drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const sig=flatBooleanSignatureV410(ref,n);
  if(!groups.has(sig))groups.set(sig,[]);groups.get(sig).push(n);
 }
 if(groups.size!==99500)throw Error('97 configuration partition drift');
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 const splits=Array(6).fill(0),loss=Array(6).fill(0),check=Array(6).fill(0),checkSplits=Array(6).fill(0);
 for(const g of residual){
  const h=Array(6).fill(0);for(const n of g)h[values[n]]++;
  for(let r=0;r<6;r++){const e=Math.min(h[r],g.length-h[r]);loss[r]+=e;splits[r]+=Number(e>0)}
 }
 for(const g of groups.values())for(let r=0;r<6;r++){
  let a=0,b=0;for(const n of g){if((masks[r][n>>3]>>(n&7))&1)a++;else b++}
  const e=Math.min(a,b);check[r]+=e;checkSplits[r]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('F11 recurrence residual parity or prior fingerprint drift');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
  task:'F11 finite-sequence linear complexity filtering family',field:11,
  fullMemberChecks:N,referenceCount:97,defaultCount:87,atoms:groups.size,
  residualAtoms:residual.length,residualMembers:residual.reduce((s,g)=>s+g.length,0),
  family:counts.map((K,L)=>({L,candidate:L>0,K,maskSha256:digest(masks[L]),splitAtoms:splits[L],globalMinErrors:loss[L]})),
  priorFingerprintsUnchanged:true,
  decision:splits.slice(1).some(Boolean)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Single task: frozen combination gate, exact pair ledger for F11.
  * Source a16cae7957932dabaf667daea7e4dfd7de6a7b27: all nine CI runs
  * successful; static run 47692848180 jobs 146219055256 and
  * 146219055465 match every field. 97 configurations, 99500 atoms,
  * 418 residual atoms, 918 members; split counts 0,0,68,72,4,0;
  * minority errors 0,0,71,75,4,0. Fixed labels 2/3/4 only;
  * archive 0/1/5, no further search on them. Cap 100, strict
  * marginals and positive conditional difference, unchanged.
  * All 291 pair outcomes recorded; fail on any mismatch with shared
  * residual family gate. No parameter fitting, no registration.
  * Exact ledger function checked separately on 32768 small-domain
  * pair/cap cases against exhaustive Boolean truth tables.
  * Full integrated run pending. No historical inputs, cost or
  * historical coverage advantage claimed.
  * Mission baseline: explainable filtering library, 2026-12-01
  * project ledger corroborates latest authorization; earliest original
  * source wording unverified. Cross-area lookup 2026-12-07 no verified
  * duplicate, not exhaustive; classical recurrence synthesis, no
  * mathematical originality claim. Main c0e38040, PR11 b5687f5e and
  * PR13 53425be6 still drafts, corresponding branches match;
  * Issue12 open. Prior negative and timeout ledgers untouched.
  */
 if(residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918||
    JSON.stringify(splits)!=='[0,0,68,72,4,0]'||
    JSON.stringify(loss)!=='[0,0,71,75,4,0]')
  throw Error('F11 source evidence drift');
 function exactGateLedger(ref, values, residual, selected, cap) {
 const bit=(mask,n)=>(mask[n>>3]>>(n&7))&1, N=values.length;
 const k=selected.map(L=>values.reduce((s,v)=>s+Number(v===L),0));
 const rows=selected.map(()=>[]);
 for(const r of ref){
  let size=0;
  const both=selected.map(()=>0), err=selected.map(()=>0);
  for(let n=0;n<N;n++)if(bit(r.mask,n)){
   size++;const i=selected.indexOf(values[n]);if(i>=0)both[i]++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   for(let i=0;i<selected.length;i++){
    const c=g.reduce((s,n)=>s+Number(values[n]===selected[i]),0);
    err[i]+=Math.min(c,g.length-c);
   }
  }
  for(let i=0;i<selected.length;i++){
   const a=both[i], b=k[i]-a, c=size-a, e=err[i];
   if(e>Math.min(a,c))throw Error('F11 ledger loss bound');
   rows[i].push({id:r.id,both:a,onlyTarget:b,onlyReference:c,minErrors:e,pass:e>0&&a>0&&a<=cap&&b>0&&c>0});
  }
 }
 return rows;
}
 const selected=[2,3,4],cap=100;
 const audit=residualFamilyDiscovery(ref,values,6,cap);
 const ledgers=exactGateLedger(ref,values,residual,selected,cap);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    [0,1,5].some(L=>audit.family[L].positiveReferences||audit.family[L].qualifying.length))
  throw Error('F11 frozen family gate drift');
 const family=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L];
  const qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
    ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
    JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('F11 frozen combination gate disagreement '+L);
  return {L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   qualifying,ledger};
 });
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('F11 prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
  task:'F11 frozen combination gate, exact pair ledger',
  source:'a16cae7957932dabaf667daea7e4dfd7de6a7b27',
  referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[0,1,5],pairChecks:291,family,priorFingerprintsUnchanged:true,
  decision:family.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));
 /* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
  * V3 source membership and partition, exact ledger small-domain verified;
  * integrated gate pending CI, N1 inventory, E1 static development.
  * Next sole task: compare exact dual-platform gate results; only positive
  * labels qualify for remaining frozen entry checks, else archive.
  */
}
/* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
 * Local full-domain parity, V3 isolated implementation; integrated
 * residual contribution and platform CI pending; N1 inventory and
 * classical source comparison, E1 static development. No external review.
 * No new historical coverage, no cost claim. Next sole task: verify
 * exact dual-platform results; apply frozen combination gate (strict
 * marginals, cap 100, positive conditional difference) only to positive
 * candidates, otherwise archive negative and resume discovery.
 */


/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Single task: RSK insertion-shape filtering family, full-domain discovery.
 * Source cf36b1f4f3a72ab8d478d4c3b27b61d6baf4511d: 9/9 workflows successful; prior F11
 * family closed under frozen pair gate, all 291 negative rows retained.
 * Main c0e38040, PR11/13 open drafts at b5687f5e/53425be6, matching
 * baseline branch heads; Issue12 open. PR34 isolated draft.
 * Mission: growing explainable filtering library, static novelty before
 * any combination gate. Prior calibrated baseline reused; earliest
 * complete original wording remains unverified. Cross-area index and
 * context lookup found no verified same implementation, not exhaustive.
 * Classical near-neighbor: C. Greene, An extension of Schensted's theorem,
 * Adv. Math. 14 (1974) 254-265:
 * https://scholarship.haverford.edu/mathematics_facpubs/172/
 * Same row insertion/chain-union invariants; no mathematical originality
 * claim. Engineering question is whether the seven fixed shapes split
 * existing Boolean atoms, not whether the classical theorem is new.
 * Fixed seven partitions of 5, all included, no fit to residual members.
 * Ties: weakly increasing chains, bump first strictly larger entry.
 * Accept discovery only if independent membership parity and at least
 * one positive residual split; archive every zero result. No registration.
 * Local full domain: Python bisect insertion and subset-chain oracle
 * agree; independent JS run of the function below agrees on all 100000
 * members, 541 weak order types and seven counts. Python packed-mask
 * SHA256 values fixed below. Full integrated run pending.
 */
{
 function rskFullDomainV410() {
 const N=100000,shapes=['5','4,1','3,2','3,1,1','2,2,1','2,1,1,1','1,1,1,1,1'];
 const counts=Array(7).fill(0),values=new Uint8Array(N),masks=Array.from({length:7},()=>new Uint8Array(12500)),cache=new Map();
 function insertion(w) {
  const rows=[];
  for(let x of w){
   let i=0;
   while(i<rows.length){
    const row=rows[i],j=row.findIndex(v=>v>x);
    if(j<0){row.push(x);break;}
    const y=row[j];row[j]=x;x=y;i++;
   }
   if(i===rows.length)rows.push([x]);
  }
  return rows.map(r=>r.length).join(',');
 }
 function chainCover(w) {
  const key=Array.from(w,x=>Array.from(new Set(w)).sort((a,b)=>a-b).indexOf(x)).join('');
  if(cache.has(key))return cache.get(key);
  const valid=[],sizes=Array.from({length:32},(_,m)=>{let c=0;while(m){m&=m-1;c++;}return c;});
  for(let m=1;m<32;m++){
   let last=-1,ok=true;
   for(let i=0;i<5;i++)if(m&(1<<i)){if(w[i]<last){ok=false;break;}last=w[i];}
   if(ok)valid.push(m);
  }
  let reach=new Set([0]),previous=0;const shape=[];
  for(let k=1;k<=5&&previous<5;k++){
   const next=new Set(reach);
   for(const m of reach)for(const v of valid)if(!(m&v))next.add(m|v);
   reach=next;
   const best=Math.max(...Array.from(reach,m=>sizes[m]));
   shape.push(best-previous);previous=best;
  }
  if(previous!==5)throw Error('chain cover not complete');
  const out=shape.join(',');cache.set(key,out);return out;
 }
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,'0'),Number),a=insertion(w),b=chainCover(w),j=shapes.indexOf(a);
  if(a!==b||j<0)throw Error('RSK chain cover disagreement '+n);
  values[n]=j;counts[j]++;masks[j][n>>3]|=1<<(n&7);
 }
 const expected=[2002,20592,24750,28512,16500,7392,252];
 if(JSON.stringify(counts)!==JSON.stringify(expected)||cache.size!==541)throw Error('RSK full domain census drift');
 return {shapes,counts,values,masks,orderTypes:cache.size};
}
 const N=100000,{shapes,counts,values,masks,orderTypes}=rskFullDomainV410();
 const hashes=[
 'f48fb27e9cea3776f37556d4cd289ffb836916bf98f31ceb0c8d61c055ae4b6d',
 '92f29dc0c0ec174b0f57926479ec57deb75733a6fb004df49e406b4975260e13',
 'ce7c518cb5074f34e3975fcfc954e72a3a4b9154f2cbc9f1223be1fe51281430',
 'ee30c813382b8f95b1963069f1c28cfc04973d866683fb0f50639bdff93bb5bf',
 '6f8d55b5bdc8363bb515cfea8c83c00ad83fdeda4c7db5caccdc2564f0c68115',
 '8e01f48ef57d5be27a9706532145978fc298781c827e63355dd39a9529f5d175',
 'f821dda9bded4475846ad2c472b757520dff494e502453a8a5c99aadaf3c6e25'];
 if(masks.some((m,i)=>digest(m)!==hashes[i]))throw Error('RSK frozen mask drift');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('RSK reference drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99500||residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918)
  throw Error('RSK residual baseline drift');
 const splits=Array(7).fill(0),loss=Array(7).fill(0),check=Array(7).fill(0),checkSplits=Array(7).fill(0);
 for(const g of residual){
  const h=Array(7).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<7;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<7;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('RSK independent residual count or fingerprint mismatch');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'RSK insertion shape filtering family',
  fullMemberChecks:N,orderTypes,referenceCount:97,defaultCount:87,atoms:groups.size,
  residualAtoms:residual.length,residualMembers:918,
  family:counts.map((K,j)=>({shape:shapes[j],K,maskSha256:digest(masks[j]),splitAtoms:splits[j],globalMinErrors:loss[j]})),
  priorFingerprintsUnchanged:true,decision:splits.some(Boolean)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));

 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Single task: RSK frozen combination gate, exact pair ledger.
  * Source 121f893d3ad57a695f5e4712afda57be8f9c5ab7: 8 PR + 1 push workflows successful.
  * Static run 47711636901, Ubuntu job 146278444926 and Windows
  * job 146278445189 match field-for-field, 100000 members, 97 rules,
  * 99500 atoms, 418 residual atoms, 918 members.
  * Fixed positive labels 1..5 only; archive 0 and 6 as Boolean-expressible.
  * Cap 100, nonempty intersection, strict marginals, positive conditional
  * difference, unchanged. Preserve all 485 pair outcomes; no registration.
  * Independent packed mask census and residual loss compared to shared
  * gate. Isolated exact ledger passed 65536 small-domain pair/cap
  * truth-table comparisons; integrated run pending.
  * Mission: explainable filtering library, 2026-12-01 ledger corroborates
  * current authorization; earliest primary wording remains unverified.
  * Cross-area context lookup found no verified duplicate RSK implementation;
  * nonexhaustive. Classical Greene structure, no mathematical originality
  * claim. Main c0e38040, PR11/13 draft heads b5687f5e/53425be6 and named
  * branches match; Issue12 open; PR34 isolated draft. Prior F11 291-row
  * negative and earlier timeout records retained. No historical input.
  */
 if(JSON.stringify(splits)!=='[0,106,141,147,96,44,0]'||
    JSON.stringify(loss)!=='[0,110,143,153,99,44,0]')
  throw Error('RSK source evidence drift');
 function exactRskGateLedger(ref,masks,counts,residual,selected,cap,N) {
 const pop=new Uint8Array(256);
 for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(mask,n)=>(mask[n>>3]>>(n&7))&1;
 const rows=selected.map(()=>[]);
 const bytes=Math.ceil(N/8);
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('RSK ledger mask length');
 const tail=N%8?(1<<(N%8))-1:255;
 for(const r of ref){
  let size=0;
  for(let b=0;b<bytes;b++)size+=pop[r.mask[b]&(b===bytes-1?tail:255)];
  for(let i=0;i<selected.length;i++){
   const L=selected[i], m=masks[L];
   let both=0, minErrors=0;
   for(let b=0;b<bytes;b++)both+=pop[r.mask[b]&m[b]&(b===bytes-1?tail:255)];
   for(const g of residual){
    if(!bit(r.mask,g[0]))continue;
    let k=0;
    for(const n of g)k+=bit(m,n);
    minErrors+=Math.min(k,g.length-k);
   }
   const onlyTarget=counts[L]-both,onlyReference=size-both;
   if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('RSK ledger bound');
   rows[i].push({id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0});
  }
 }
 return rows;
}
 const selected=[1,2,3,4,5],cap=100;
 const audit=residualFamilyDiscovery(ref,values,7,cap);
 const ledgers=exactRskGateLedger(ref,masks,counts,residual,selected,cap,N);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    [0,6].some(L=>audit.family[L].positiveReferences||audit.family[L].qualifying.length))
  throw Error('RSK frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L];
  const qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('RSK frozen pair ledger disagreement '+L);
  return {shape:shapes[L],L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('RSK prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'RSK frozen combination gate, exact pair ledger',
  source:'121f893d3ad57a695f5e4712afda57be8f9c5ab7',referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[0,6],pairChecks:485,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));
 /* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
  * V3 source membership and partition; isolated exact ledger tested,
  * integrated gate pending CI; N1 inventory, E1 static development.
  * No historical coverage or computational cost advantage evidence.
  * Next sole task: verify full 485-row gate across both platforms;
  * only qualifying shapes enter remaining frozen entry checks, otherwise
  * archive negative and resume discovery.
  */

}
/* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
 * V3 isolated full-domain membership; integrated residual audit and
 * platform CI pending. N1 classical source and inventory comparison,
 * E1 static development. No historical data or cost claim.
 * Next sole task: verify exact dual-platform residual results; apply
 * unchanged frozen pair gate only to labels with positive splits.
 */

/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Single task: full-domain stable-rank permutation cycle-type discovery.
 * Source c5effb6a0dc9c6d47dd035736ef145c4ff1d7f98: 8 PR and 1 push
 * workflow successes observed. Prior RSK 485-row and F11 291-row negative
 * ledgers retained. Current scope: 97 research configurations, 87 default.
 * Mission: growing explainable filtering library; original wording still
 * incomplete; 2026-12-05 cross-area index and current authorization align.
 * No verified duplicate stable-rank operator found in scoped lookup;
 * comparison not exhaustive. V410_012 uses i+d[i] mod 5 instead.
 * Classical standard permutation cycle structure: Gessel/Reutenauer,
 * JCTA 64 (1993), 189-215,
 * https://www.mat.univie.ac.at/~slc/s/s21reut.html
 * No mathematical originality claim. Seven partitions frozen before
 * registry comparison. Tie order is ascending original position.
 * Independent sort+orbit and pairwise rank+power fixed point checks;
 * independently enumerated Python masks and 120 permutation census:
 * for a sorted-index permutation q with d descents, choose(14-d,5)
 * digit assignments, since strict rises are forced at those descents.
 * Full-domain isolated JS and Python checks passed. No historical input.
 * Failure: any membership, count, digest, baseline or partition discrepancy.
 * No registration; no combination gate until cross-platform evidence.
 * Main c0e38040, PR11/13 draft b5687f5e/53425be6, Issue12 open;
 * PR34 isolated draft. Prior timeout lineage retained.
 */
{
function stableRankCycleDiscoveryV410(){
 const shapes=['5','4,1','3,2','3,1,1','2,2,1','2,1,1,1','1,1,1,1,1'];
 function bySort(w){const order=[0,1,2,3,4].sort((i,j)=>w[i]-w[j]||i-j),seen=Array(5).fill(false),lens=[];for(let i=0;i<5;i++){if(seen[i])continue;let t=i,l=0;do{seen[t]=true;t=order[t];l++}while(t!==i);lens.push(l)}return lens.sort((a,b)=>b-a).join(',')}
 function byPowers(w){const p=w.map((x,i)=>w.reduce((s,y,j)=>s+Number(y<x||(y===x&&j<i)),0));const mult=[0,0,0,0,0,0],lens=[];for(let k=1;k<=5;k++){let f=0;for(let i=0;i<5;i++){let t=i;for(let j=0;j<k;j++)t=p[t];f+=Number(t===i)}for(let d=1;d<k;d++)if(k%d===0)f-=d*mult[d];if(f<0||f%k)throw Error('stable rank power census');mult[k]=f/k;for(let j=0;j<mult[k];j++)lens.push(k)}return lens.reverse().join(',')}
 const counts=Array(7).fill(0),values=new Uint8Array(100000),masks=Array.from({length:7},()=>new Uint8Array(12500));
 for(let n=0;n<100000;n++){const w=Array.from(String(n).padStart(5,'0'),Number),a=bySort(w),b=byPowers(w),j=shapes.indexOf(a);if(a!==b||j<0)throw Error('stable rank cycle disagreement '+n);counts[j]++;values[n]=j;masks[j][n>>3]|=1<<(n&7)}
 if(JSON.stringify(counts)!=='[19998,24750,14850,18150,10350,9900,2002]')throw Error('stable rank counts');
 return {shapes,counts,values,masks};
}
 const {shapes,counts,values,masks}=stableRankCycleDiscoveryV410();
 const expected=[
 'b7197e73fece41fbcb38c9f246e7531ed9005ef8dc1e07572615f8471d963675',
 'b8e3e0b25b026b948e78a64d8142d2df3030dc2737f8a4ef708261e1ad9c05ff',
 '54e3955a04ed90349319f6c6f3f016fcd73bfff6a7a90403b2fde354d5f60ebe',
 'a13ef97db5c99ddd0fb9af58e915d962adc4bad53a97695998e5f0e3458153c2',
 'ef77772e4407a5d29cacb2ec3534468b248521073e26cea3368da4c9b017eacd',
 '8089beca2e6a4169ea32bf711cafb64329f3818534929a1e89eef28cb85c80eb',
 'f48fb27e9cea3776f37556d4cd289ffb836916bf98f31ceb0c8d61c055ae4b6d'];
 if(masks.some((m,j)=>digest(m)!==expected[j]))throw Error('stable rank independent Python digest disagreement');
 // The identity permutation is precisely weakly ascending digits, already
 // equal to the RSK single-row filter (same frozen mask). Preserve negative.
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('stable rank reference drift');
 const groups=new Map();
 for(let n=0;n<100000;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99500||residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918)
  throw Error('stable rank residual baseline drift');
 const splits=Array(7).fill(0),loss=Array(7).fill(0),check=Array(7).fill(0),checkSplits=Array(7).fill(0);
 for(const g of residual){
  const h=Array(7).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<7;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<7;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  splits[6]!==0||before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('stable rank residual/digest disagreement');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'stable rank permutation cycle-type filtering family',
  fullMemberChecks:100000,referenceCount:97,defaultCount:87,atoms:groups.size,
  residualAtoms:residual.length,residualMembers:918,
  family:counts.map((K,j)=>({shape:shapes[j],K,maskSha256:digest(masks[j]),splitAtoms:splits[j],globalMinErrors:loss[j]})),
  knownDuplicate:{label:6,source:'RSK single row'},priorFingerprintsUnchanged:true,
  decision:splits.some(Boolean)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: stable rank frozen combination gate, exact pair ledger.
  * Source e10c2f062818e79c270b50b948d558a45864ced7: 8 PR and 1 push workflows completed successfully.
  * Run 47731227575, Ubuntu 146340819652 and Windows 146340819657:
  * matching full-domain evidence, 97 references, 99500 atoms,
  * 418 residual atoms / 918 members, previous fingerprints unchanged.
  * Fixed labels 0..5; label 6 is duplicate RSK single row.
  * Preserve cap 100, nonempty intersection, strict marginals,
  * positive conditional loss. Retain all 582 outcomes. No registration.
  * Independent packed ledger passed 65536 small-domain pair/cap
  * comparisons against exhaustive arbitrary Boolean-function oracle.
  * Full integrated run pending. No historical input.
  * Mission: growing explainable filtering library; earliest wording
  * remains unverified; 2026-12-05 cross-area index and current mandate align.
  * Reuse source inventory and classical cycle classification; N1 scoped,
  * no mathematical originality claim; prior negative ledgers retained.
  * PR11/13 open draft heads b5687f5e/53425be6; Issue12 open;
  * PR34 isolated draft; main read only.
  */
 if(JSON.stringify(splits)!=='[133,150,98,129,66,67,0]'||
    JSON.stringify(loss)!=='[135,154,101,133,68,68,0]')
  throw Error('stable rank source evidence drift');
 function exactStableRankLedger(ref,masks,counts,residual,selected,cap,N){
 const pop=new Uint8Array(256);for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(mask,n)=>(mask[n>>3]>>(n&7))&1;
 const bytes=Math.ceil(N/8),tail=N%8?(1<<(N%8))-1:255;
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('stable rank gate mask length');
 return selected.map(L=>ref.map(r=>{
  let size=0,both=0,minErrors=0;
  for(let b=0;b<bytes;b++){const x=r.mask[b]&(b===bytes-1?tail:255);size+=pop[x];both+=pop[x&masks[L][b]]}
  for(const g of residual){if(!bit(r.mask,g[0]))continue;let k=0;for(const n of g)k+=bit(masks[L],n);minErrors+=Math.min(k,g.length-k)}
  const onlyTarget=counts[L]-both,onlyReference=size-both;
  if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('stable rank gate bounds');
  return {id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0};
 }));
}
 const selected=[0,1,2,3,4,5],cap=100;
 const audit=residualFamilyDiscovery(ref,values,7,cap);
 const ledgers=exactStableRankLedger(ref,masks,counts,residual,selected,cap,100000);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family[6].positiveReferences||audit.family[6].qualifying.length)
  throw Error('stable rank frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('stable rank frozen pair ledger disagreement '+L);
  return {shape:shapes[L],L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('stable rank prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'stable rank frozen combination gate, exact pair ledger',
  source:'e10c2f062818e79c270b50b948d558a45864ced7',referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[6],pairChecks:582,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));
 /* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
  * V3 isolated exact oracle and source dual-platform partition; integrated
  * gate pending CI. N1 scoped inventory, E1 static development.
  * No historical coverage or cost advantage evidence.
  * Next sole task: verify all 582 gate rows across both platforms;
  * only qualifying shapes enter remaining frozen entry checks, otherwise
  * archive negative and resume discovery.
  */

}
/* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
 * Classical cycle classification; no mathematical novelty claim; V3
 * isolated implementations, N1 scoped inventory/source comparison, E1 static.
 * No integrated local execution, historical coverage or cost evidence.
 * Next sole task: cross-platform residual audit; apply unchanged frozen
 * gate only to positive independent structural contributions.
 */


/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: contiguous minimum-palindromic-factorization filtering family.
 * Prior negative ledger: stable_rank_cycle_gate_negative_20261207.json;
 * source 27cc0675addb640d04918c82c36e12ba87d03aad: 8 PR + 1 push workflows successful.
 * Hypothesis: at least one fixed length class splits a remaining Boolean atom.
 * Freeze all five classes (length 1..5), no threshold tuning, no history.
 * Require full-domain independent agreement, counts, hashes, unchanged
 * 97-reference/87-default inventory, independent residual tally. Zero splits
 * means archive as Boolean redundant; positive splits are not entry approval.
 * Classical near neighbor: Fici, Gagie, Karkkainen, Kempa, JDA 28 (2014)
 * 41-48, doi:10.1016/j.jda.2014.08.001. Their minimum factorization algorithm
 * addresses string length, not the fixed Boolean reference partition.
 * Here only engineering application; no mathematical originality claim.
 * Cross-area retrieval (Nov 1/23/26, Dec 1) confirms filtering-library scope;
 * no verified equivalent implementation found; non-exhaustive, earliest
 * full original wording unavailable. Current mandate and Dec 5 index retained.
 * Local standalone Node 22 DP/recursive oracle and Python 16-cut enumeration
 * agreed in all 100000 members by disjoint-class SHA256, counts below.
 * No integrated local execution; no new historical coverage or cost evidence.
 */
function palindromeLengthDiscoveryV410(){
 const counts=Array(5).fill(0),values=new Uint8Array(100000),masks=Array.from({length:5},()=>new Uint8Array(12500));
 for(let n=0;n<100000;n++){
  const w=String(n).padStart(5,'0'),d=[0,6,6,6,6,6];
  for(let i=1;i<=5;i++)for(let j=0;j<i;j++){
   let ok=true;for(let l=j,r=i-1;l<r;l++,r--)if(w[l]!==w[r]){ok=false;break;}
   if(ok)d[i]=Math.min(d[i],d[j]+1);
  }
  function oracle(s){if(!s.length)return 0;let best=s.length;for(let k=1;k<=s.length;k++){
   const p=s.slice(0,k);if(p===Array.from(p).reverse().join(''))best=Math.min(best,1+oracle(s.slice(k)));
  }return best;}
  const L=d[5]-1;if(L<0||L>4||d[5]!==oracle(w))throw Error('palindrome length member disagreement '+n);
  counts[L]++;values[n]=L;masks[L][n>>3]|=1<<(n&7);
 }
 return {counts,values,masks};
}
{
 const {counts,values,masks}=palindromeLengthDiscoveryV410();
 const expected=[
  'b207f0bc4c27c8e5d80cf5d8d5b76b51601624f44bd53b00e1ff6a75c78a4e0e',
  '4fb5e15fa4793db0694fefc784991932b5b72c86ae0614968d206ddbc7b4ce38',
  '35e6e4b75a934b1f7d58fe3e6c23335f0f251dc5ed56a0134e6f96a64985ce48',
  '8ce1889048b3a745ed099c688cd3fcd76b1966d7971f5742b98c51d5541cca40',
  'abebf82d7dca350e5e94c71377cde66412b0879f5dd310c2c4394c9774267e6c'];
 if(JSON.stringify(counts)!=='[1000,3960,25920,23040,46080]'||masks.some((m,j)=>digest(m)!==expected[j]))
  throw Error('palindrome length independent enumeration mismatch');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
    before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('palindrome length reference drift');
 const groups=new Map();
 for(let n=0;n<100000;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99500||residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918)
  throw Error('palindrome length residual baseline drift');
 const splits=Array(5).fill(0),loss=Array(5).fill(0),check=Array(5).fill(0),checkSplits=Array(5).fill(0);
 for(const g of residual){
  const h=Array(5).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<5;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<5;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('palindrome length residual/digest disagreement');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'minimum contiguous palindromic factorization filtering family',
  source:'27cc0675addb640d04918c82c36e12ba87d03aad',fullMemberChecks:100000,referenceCount:97,defaultCount:87,atoms:groups.size,
  residualAtoms:residual.length,residualMembers:918,
  family:counts.map((K,j)=>({length:j+1,K,maskSha256:digest(masks[j]),splitAtoms:splits[j],globalMinErrors:loss[j],
   equalReferences:before.filter(x=>x.sha===expected[j]).map(x=>x.id)})),
  priorFingerprintsUnchanged:true,
  decision:splits.some(Boolean)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: minimum contiguous palindromic factorization filtering family,
  * exact frozen pair-gate ledger. No new filtering parameter or data input.
  * Source 6fc725b0195f512329868f5dfb829699581b4d64: 8 PR + 1 push workflows successful.
  * Static run 47750651094, Windows 146402451947, Ubuntu 146402452341:
  * equal full-domain output, 97 references / 87 default, 99500 atoms,
  * 418 residual atoms / 918 members; split counts [0,26,98,137,135].
  * Exclude length 1 for zero independent Boolean contribution; keep its
  * negative evidence above. Lengths 2..5 fixed, 388 exact pair outcomes.
  * Reuse frozen capacity 100, positive conditional loss, nonempty
  * intersection and strict marginal conditions without adjustment.
  * Independent packed ledger tested locally on 65536 complete
  * four-member/two-reference/binary-family/cap cases against arbitrary
  * Boolean-function enumeration. Integrated execution pending CI.
  * No historical input, registration, cost advantage or new mathematical
  * originality claim. Reuse previous source and cross-area calibration;
  * earliest full original wording still unavailable.
  */
 if(JSON.stringify(splits)!=='[0,26,98,137,135]'||
    JSON.stringify(loss)!=='[0,26,105,141,142]'||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('palindrome source evidence drift');
 function exactPalindromePairLedger(ref,masks,counts,residual,selected,cap,N){
 const pop=new Uint8Array(256);for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const bytes=Math.ceil(N/8),tail=N%8?(1<<(N%8))-1:255;
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('palindrome gate mask length');
 return selected.map(L=>ref.map(r=>{
  let size=0,both=0,minErrors=0;
  for(let b=0;b<bytes;b++){const x=r.mask[b]&(b===bytes-1?tail:255);size+=pop[x];both+=pop[x&masks[L][b]]}
  for(const g of residual){if(!bit(r.mask,g[0]))continue;let k=0;for(const n of g)k+=bit(masks[L],n);minErrors+=Math.min(k,g.length-k)}
  const onlyTarget=counts[L]-both,onlyReference=size-both;
  if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('palindrome gate bounds');
  return {id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0};
 }));
}
 function testExactPalindromePairLedger(){
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:'a',mask:Uint8Array.of(a)},{id:'b',mask:Uint8Array.of(b)}],masks=[Uint8Array.of(t),Uint8Array.of(15^t)];
  const pc=x=>Array.from({length:4},(_,i)=>(x>>i)&1).reduce((u,v)=>u+v,0);
  const counts=[pc(t),pc(15^t)],groups=Array.from({length:4},()=>[]);
  for(let i=0;i<4;i++)groups[((a>>i)&1)+2*((b>>i)&1)].push(i);
  const residual=groups.filter(g=>g.length>1);
  for(let cap=1;cap<=4;cap++){
   const ledger=exactPalindromePairLedger(ref,masks,counts,residual,[0,1],cap,4);
   for(let L=0;L<2;L++)for(let j=0;j<2;j++){
    const q=j?b:a,target=L?(15^t):t,both=pc(q&target),onlyTarget=pc(target&~q),onlyReference=pc(q&~target);
    let minErrors=5;
    for(let f=0;f<16;f++){
     let e=0;for(let i=0;i<4;i++){const sig=((a>>i)&1)+2*((b>>i)&1);e+=Number(((f>>sig)&1)!==(((q&target)>>i)&1))}
     minErrors=Math.min(minErrors,e);
    }
    const pass=minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
    const expected={id:ref[j].id,both,onlyTarget,onlyReference,minErrors,pass};
    if(JSON.stringify(ledger[L][j])!==JSON.stringify(expected))throw Error('palindrome oracle mismatch');
    checks++;
   }
  }
 }
 if(checks!==65536)throw Error('palindrome oracle case count');
 return checks;
}
 const oracleChecks=testExactPalindromePairLedger();
 const selected=[1,2,3,4],cap=100;
 const audit=residualFamilyDiscovery(ref,values,5,cap);
 const ledgers=exactPalindromePairLedger(ref,masks,counts,residual,selected,cap,100000);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family[0].positiveReferences||audit.family[0].qualifying.length)
  throw Error('palindrome frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
    throw Error('palindrome frozen pair ledger disagreement '+L);
  return {length:L+1,L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('palindrome prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'palindromic factorization frozen combination gate, exact pair ledger',
  source:'6fc725b0195f512329868f5dfb829699581b4d64',referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[0],pairChecks:388,oracleChecks,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

}
/* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
 * New contribution: fixed classical string-factorization filtering family
 * and independent membership verification; residual result pending CI.
 * V3 isolated membership, N1 scoped source and inventory check, E1 static.
 * PR11/13 open draft, Issue12 open; main c0e38040ec5f389d6444e64b90e7adc42adfca62 read only.
 * No production, history, gate, or workflow changes; previous negative ledgers retained.
 * Next sole task: verify exact dual-platform residual output and all CI,
 * then only positive distinct classes enter unchanged frozen combination gate;
 * if none, archive negative. No new registrations in this commit.
 */

/* 2026-12-07 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: four independently contributing fixed filtering classes
 * enter exact frozen combination audit; zero-contribution class retained
 * as negative. R3/R4 unmeasured; R5 unchanged. No duplicate registration.
 * V3 source dual-platform and isolated exact oracle; N1 inherited scoped
 * source/inventory; E1 static only. Integrated gate pending CI.
 * PR11/13 open draft; Issue12 open. main c0e38040ec5f389d6444e64b90e7adc42adfca62,
 * independent-prep b5687f5e848d1fab567fcd15d8b1eb51d9e3b651,
 * prequential audit 53425be6a80533c219f097e023209776b3330f24, read only.
 * No historical coverage or runtime advantage evidence; no changes to
 * default/research registry, data, frozen criteria or workflows.
 * Next sole task: verify all 388 exact rows across both platforms and
 * all CI; only qualifying classes enter remaining frozen entry checks,
 * otherwise archive negative results and resume discovery.
 */

/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: fixed nonincreasing Lyndon factor-count filtering family.
 * Prior negative ledger: palindromic_factorization_gate_negative_20261207.json.
 * Head 15a9bafcb529cf10fb3d813d5ffa5219436445d7: all 9 workflows successful.
 * Hypothesis: at least one of five fixed count classes splits a residual
 * Boolean atom of the 97-reference inventory. Freeze count 1..5 before
 * inspecting residual results; no tuning. Zero split = Boolean redundant.
 * Positive split is a necessary structural check, NOT entry approval.
 * Classical basis: J.-P. Duval, Factorizing Words over an Ordered Alphabet,
 * J. Algorithms 4 (1983), 363-381, doi:10.1016/0196-6774(83)90017-2.
 * Bibliographic record verified; mathematical originality not claimed.
 * The classical result is unique nonincreasing Lyndon factorization;
 * this engineering test concerns its fixed count classes versus the
 * frozen Boolean inventory, not a new word-factorization theorem.
 * Independent local Node 22: Duval scan vs all 16 cut partitions using
 * strict rotation comparisons, exactly one valid partition per member.
 * Independent local Python 3.13: successive smallest nonempty suffixes.
 * All 100000 members agree by five fixed mask hashes/counts.
 * Cross-area check: Nov 1 V1.1 accepted reversible constraint filtering;
 * Dec 1 calibration and Dec 5 index; no verified Lyndon count implementation
 * found in accessible records. Nonexhaustive, earliest full wording missing.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; draft PR11/13 heads
 * b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 / 53425be6a80533c219f097e023209776b3330f24;
 * Issue12 open; all read only. No historical inputs or registry changes.
 */
function duvalFactorCountV410(w){
 let i=0,count=0;
 while(i<w.length){
  let j=i+1,k=i;
  while(j<w.length&&w[k]<=w[j]){
   k=w[k]<w[j]?i:k+1;
   j++;
  }
  const step=j-k;
  while(i<=k){i+=step;count++;}
 }
 return count;
}
function exhaustiveLyndonFactorCountV410(w){
 let count=0,solutions=0;
 for(let cut=0;cut<(1<<(w.length-1));cut++){
  let start=0,previous=null,n=0,valid=true;
  for(let end=1;end<=w.length;end++)if(end===w.length||(cut&(1<<(end-1)))){
   const u=w.slice(start,end);
   if(previous!==null&&previous<u){valid=false;break;}
   for(let i=1;i<u.length;i++)if(u>=u.slice(i)+u.slice(0,i)){valid=false;break;}
   if(!valid)break;
   previous=u;start=end;n++;
  }
  if(valid){count=n;solutions++;}
 }
 if(solutions!==1)throw Error('Lyndon factorization uniqueness '+w);
 return count;
}
{
 const counts=Array(5).fill(0),values=new Uint8Array(100000),masks=Array.from({length:5},()=>new Uint8Array(12500));
 for(let n=0;n<100000;n++){
  const w=String(n).padStart(5,'0'),c=duvalFactorCountV410(w);
  if(c!==exhaustiveLyndonFactorCountV410(w)||c<1||c>5)throw Error('Lyndon member disagreement '+n);
  counts[c-1]++;values[n]=c-1;masks[c-1][n>>3]|=1<<(n&7);
 }
 const expected=[
  'b2d8db58e3797ef2a658d076fcfcb2f046305a966abca01278423f00d71958ca',
  'ae7043ad602f4e6bbffa4add3cdd7e931b3e86fd9c74ce6f12afe8dc72e5ee06',
  '725b6c4cc05d61e88a8cced778218d3b729fc69926c3e5e1014c29a8ac4ea6c3',
  '624c3868a8e8cb9ed9f250b7fb7c576e00167c2219df9135cd66263a012cbc1e',
  'e8c557d6781fcd15a681a58ba02533fda988103112fc034259c42a38f50256e3'];
 if(JSON.stringify(counts)!=='[19998,39600,28500,9900,2002]'||masks.some((m,j)=>digest(m)!==expected[j]))
  throw Error('Lyndon independent enumeration mismatch');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
    before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('Lyndon reference drift');
 const groups=new Map();
 for(let n=0;n<100000;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99500||residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918)
  throw Error('Lyndon residual baseline drift');
 const splits=Array(5).fill(0),loss=Array(5).fill(0),check=Array(5).fill(0),checkSplits=Array(5).fill(0);
 for(const g of residual){
  const h=Array(5).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<5;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<5;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('Lyndon residual/digest disagreement');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'nonincreasing Lyndon factor-count filtering family',
  source:'15a9bafcb529cf10fb3d813d5ffa5219436445d7',fullMemberChecks:100000,referenceCount:97,defaultCount:87,atoms:groups.size,
  residualAtoms:residual.length,residualMembers:918,
  family:counts.map((K,j)=>({factorCount:j+1,K,maskSha256:digest(masks[j]),splitAtoms:splits[j],globalMinErrors:loss[j],
   equalReferences:before.filter(x=>x.sha===expected[j]).map(x=>x.id)})),
  priorFingerprintsUnchanged:true,
  decision:splits.some(Boolean)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: fixed Lyndon factor-count filtering family, frozen pair gate.
  * Source d479294f269471c8e7a89be4b28844f257654edb, 9/9 CI success.
  * Run 47774591776, Ubuntu 146478728257, Windows 146478728586:
  * full output identical, split counts [110,170,184,76,0], no exact aliases.
  * Class 5 Boolean redundant (zero split); preserve as negative.
  * Four positive classes, 388 pair checks. Freeze cap 100, positive
  * conditional loss, nonempty intersection and strict marginals.
  * Packed exact audit vs existing independent full-domain gate.
  * Isolated packed audit actually tested on 65536 exhaustive arbitrary
  * Boolean-function comparisons, including nonzero padding bits.
  * Integrated execution pending CI; no new parameters or historical input.
  */
 if(JSON.stringify(splits)!=='[110,170,184,76,0]'||
    JSON.stringify(loss)!=='[114,177,191,76,0]'||
    before.some(x=>expected.includes(x.sha)))
  throw Error('Lyndon source evidence drift');
 function exactLyndonPairLedger(ref,masks,counts,residual,selected,cap,N){
 const pop=new Uint8Array(256);
 for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const bytes=Math.ceil(N/8),tail=N%8?(1<<(N%8))-1:255;
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('Lyndon mask length');
 return selected.map(L=>ref.map(r=>{
  let size=0,both=0,minErrors=0;
  for(let b=0;b<bytes;b++){const x=r.mask[b]&(b===bytes-1?tail:255);size+=pop[x];both+=pop[x&masks[L][b]]}
  for(const g of residual){if(!bit(r.mask,g[0]))continue;let k=0;for(const n of g)k+=bit(masks[L],n);minErrors+=Math.min(k,g.length-k)}
  const onlyTarget=counts[L]-both,onlyReference=size-both;
  if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('Lyndon gate bounds');
  return {id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0};
 }));
}
 function testExactLyndonPairLedger(){
 let checks=0;
 const pc=x=>Array.from({length:4},(_,i)=>(x>>i)&1).reduce((u,v)=>u+v,0);
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:'a',mask:Uint8Array.of(a|240)},{id:'b',mask:Uint8Array.of(b|240)}],masks=[Uint8Array.of(t|240),Uint8Array.of((15^t)|240)];
  const counts=[pc(t),pc(15^t)],groups=Array.from({length:4},()=>[]);
  for(let i=0;i<4;i++)groups[((a>>i)&1)+2*((b>>i)&1)].push(i);
  const residual=groups.filter(g=>g.length>1);
  for(let cap=1;cap<=4;cap++){
   const ledger=exactLyndonPairLedger(ref,masks,counts,residual,[0,1],cap,4);
   for(let L=0;L<2;L++)for(let j=0;j<2;j++){
    const q=j?b:a,target=L?(15^t):t,both=pc(q&target),onlyTarget=pc(target&~q),onlyReference=pc(q&~target);
    let minErrors=5;
    for(let f=0;f<16;f++){
     let e=0;for(let i=0;i<4;i++){const sig=((a>>i)&1)+2*((b>>i)&1);e+=Number(((f>>sig)&1)!==(((q&target)>>i)&1))}
     minErrors=Math.min(minErrors,e);
    }
    const pass=minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
    const expected={id:ref[j].id,both,onlyTarget,onlyReference,minErrors,pass};
    if(JSON.stringify(ledger[L][j])!==JSON.stringify(expected))throw Error('Lyndon oracle mismatch');
    checks++;
   }
  }
 }
 if(checks!==65536)throw Error('Lyndon oracle count');
 return checks;
}
 const oracleChecks=testExactLyndonPairLedger();
 const selected=[0,1,2,3],cap=100;
 const audit=residualFamilyDiscovery(ref,values,5,cap);
 const ledgers=exactLyndonPairLedger(ref,masks,counts,residual,selected,cap,100000);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family[4].positiveReferences||audit.family[4].qualifying.length)
  throw Error('Lyndon frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('Lyndon frozen pair ledger disagreement '+L);
  return {factorCount:L+1,L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('Lyndon prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'nonincreasing Lyndon factor-count frozen combination gate, exact pair ledger',
  source:'d479294f269471c8e7a89be4b28844f257654edb',referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[4],pairChecks:388,oracleChecks,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

}
/* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
 * New increment: fixed word-order filtering operator plus independent
 * full-domain agreement; scoped cross-area overlap check. V3 standalone
 * implementations, N1 bibliographic and scoped inventory check, E1 static.
 * Integrated execution pending CI, no historical coverage or cost evidence.
 * No mathematical originality claim and no registry or frozen data changes.
 * Next sole task: verify residual results on both platforms, preserve zero
 * contributions; only distinct positive classes enter frozen gate.
 */

/* 2026-12-07 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: four independent fixed filtering classes enter exact
 * frozen combination audit; class 5 retained as a zero-contribution
 * negative. R3/R4 unmeasured; R5 unchanged. No registration.
 * V3 source dual-platform and isolated oracle; N1 inherited classical
 * source/scoped inventory; E1 static. Integrated gate pending CI.
 * Reuse prior cross-area calibration; earliest full original wording
 * still missing. Mathematical originality not claimed.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62,
 * PR11/13 open draft, heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open; read only.
 * No historical coverage or runtime advantage evidence; no changes to
 * registries, frozen data, frozen criteria or workflow definitions.
 * Next sole task: verify all 388 rows across both platforms and all CI;
 * only qualifying classes enter remaining frozen entry checks,
 * otherwise retain negatives and return to discovery.
 */

/* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: maximum finite lifetime of connected components in the
 * lower-star filtration of the five-position digit path. Freeze labels
 * 0..9 before measuring any reference interaction; zero means no
 * positive finite component lifetime. No historical input.
 * Hypothesis: some fixed label splits a residual Boolean atom; if none,
 * preserve negative evidence. No rule registration before frozen gates.
 * Classical basis: Edelsbrunner, Letscher, Zomorodian (2002),
 * Topological Persistence and Simplification, DOI 10.1007/s00454-002-2885-2.
 * No mathematical originality claim. Scoped inventory at source and
 * cross-area lookup: no verified same implementation; not exhaustive.
 * Unlike prior graph degree or polynomial operators, the digit path
 * uses both connectivity and integer filtration heights.
 *
 * Oracle identity: maximum finite lifetime equals maximum over i<j
 * of max(d[i..j]) - max(d[i],d[j]), or zero. At the interval barrier
 * the two endpoint components first meet; the younger birth is no
 * higher than max(d[i],d[j]). Conversely, at each positive merge,
 * choose one oldest vertex per merging component. Their path has
 * maximum equal to the merge height, so their pair attains the death
 * minus younger birth. Equal-height merge order can only add zero
 * bars or exchange equal births, not change maximum lifetime.
 * Local JS: all 100000 members agree by union-find and interval
 * enumeration; reflection and uniform shift-to-minimum checked on
 * every member. Independent Python interval enumeration supplied the
 * ten packed SHA256 fingerprints below. Integrated CI pending.
 * Source 48f823cc78c760ee7e90f689c6516c10a27a1a8a: 9/9 workflows passed.
 * Previous Lyndon family closed: 388 complete negative gate outcomes.
 */
function pathPersistenceMaxV410(d){
 const parent=Array(5).fill(-1),birth=Array(5).fill(-1);
 function root(i){while(parent[i]!==i)i=parent[i];return i;}
 let best=0;
 for(let h=0;h<=9;h++){
  for(let i=0;i<5;i++)if(d[i]===h){parent[i]=i;birth[i]=h;}
  for(let i=0;i<4;i++){
   if(parent[i]<0||parent[i+1]<0)continue;
   let a=root(i),b=root(i+1);
   if(a===b)continue;
   if(birth[a]>birth[b]||(birth[a]===birth[b]&&a>b))[a,b]=[b,a];
   best=Math.max(best,h-birth[b]);parent[b]=a;
  }
 }
 return best;
}
function pathBarrierOracleV410(d){
 let best=0;
 for(let i=0;i<5;i++){
  let h=d[i];
  for(let j=i+1;j<5;j++){h=Math.max(h,d[j]);best=Math.max(best,h-Math.max(d[i],d[j]));}
 }
 return best;
}
{
 const N=100000,m=10,counts=Array(m).fill(0),values=new Uint8Array(N),masks=Array.from({length:m},()=>new Uint8Array(N/8));
 const expectedCounts=[18832,12216,13456,13636,12776,11000,8536,5716,2976,856];
 const expected=["38270fd125862ad4031e1d29ea9db2ac2f968282c428ff7781b3a3e6a59d282e","4fbb57f032e9215d97a20052d12a65739916969627b9d31cd156f64425a3ac1e","9b5f2a74b8e51b0ac35f6a3a4bab6ecf82469103690601fc2b88983978de5d62","6c137cdae928e8a4e6d2537775f1031825206d73200e375d3fa85cf422b1a005","6ba81a1cace365d2bdbdb8dbfb815556adad916e1ddc1a652d8373713b2717e9","7c8ae0101b08c95e41455494575e0d0918cbba760ecee37dd6008dd2ea0fef74","b4969d160de1f582d9f2fcbf53a06dc9d7e5dff577f89f793f8a0a30fa6555c6","87185adca85ecb5f35c413717b2ef1b7241c77b208aa5f740a502f43423b8301","459a7ea872b4a6415ae6421a1934560d3c413fe710ee73ddf8f67a31bb978278","58bcb256ab9ec95faa5910d43f8c6b9771491c4dae59f1ce16b53624afbb9d88"];
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),k=pathPersistenceMaxV410(d);
  if(k!==pathBarrierOracleV410(d)||k!==pathPersistenceMaxV410(d.slice().reverse())||
     k!==pathPersistenceMaxV410(d.map(x=>x-Math.min(...d)))||k<0||k>=m)
   throw Error('path persistence member/invariance mismatch '+n);
  counts[k]++;values[n]=k;masks[k][n>>3]|=1<<(n&7);
 }
 if(JSON.stringify(counts)!==JSON.stringify(expectedCounts)||masks.some((v,j)=>digest(v)!==expected[j]))
  throw Error('path persistence independent Python fingerprints disagree');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==97||new Set(before.map(x=>x.id)).size!==97||
    before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('path persistence reference drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99500||residual.length!==418||residual.reduce((s,g)=>s+g.length,0)!==918)
  throw Error('path persistence residual baseline drift');
 const splits=Array(m).fill(0),loss=Array(m).fill(0),check=Array(m).fill(0),checkSplits=Array(m).fill(0);
 for(const g of residual){
  const h=Array(m).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<m;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<m;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
    before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('path persistence residual/digest disagreement');
 const family=counts.map((K,j)=>({maxFiniteLifetime:j,K,maskSha256:digest(masks[j]),splitAtoms:splits[j],
  globalMinErrors:loss[j],equalReferences:before.filter(x=>x.sha===expected[j]).map(x=>x.id)}));
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'digit path maximum finite component lifetime filtering family',
  source:'48f823cc78c760ee7e90f689c6516c10a27a1a8a',fullMemberChecks:N,reflectionChecks:N,translationChecks:N,
  referenceCount:97,defaultCount:87,atoms:groups.size,residualAtoms:residual.length,residualMembers:918,
  family,priorFingerprintsUnchanged:true,
  decision:family.some(x=>x.splitAtoms>0&&!x.equalReferences.length)?'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: frozen combination gate for the nine independent fixed
  * lifetime labels. Source 73d9a16a7238e6112d0c902f7a4f814c4c5d5ba2: 9/9 workflows passed.
  * Static run 47803550641, Ubuntu 146575497827, Windows 146575498235:
  * identical full-domain output; split counts [81,87,78,111,120,80,52,19,9,0],
  * losses [82,87,81,115,124,80,53,19,9,0]. No exact mask aliases.
  * Label 9 has zero independent Boolean contribution; retain negative.
  * Labels 0..8, 873 exact pair rows; frozen cap=100 and positive
  * conditional loss, nonempty intersection, strict marginals unchanged.
  * Packed counter checked locally on 65536 complete four-member cases
  * against arbitrary Boolean functions, with nonzero unused tail bits.
  * Reuse prior frozen gate; independently compare every exact row's
  * intersection, reference size and conditional loss to scalar census.
  * No historical input, registration or cost advantage claim.
  */
 if(JSON.stringify(splits)!=='[81,87,78,111,120,80,52,19,9,0]'||
    JSON.stringify(loss)!=='[82,87,81,115,124,80,53,19,9,0]'||
    family.some(x=>x.equalReferences.length))throw Error('path source evidence drift');
 function exactPathPairLedger(ref,masks,counts,residual,selected,cap,N){
 const pop=new Uint8Array(256);for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const bytes=Math.ceil(N/8),tail=N%8?(1<<(N%8))-1:255;
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('path gate mask length');
 return selected.map(L=>ref.map(r=>{
  let size=0,both=0,minErrors=0;
  for(let b=0;b<bytes;b++){const x=r.mask[b]&(b===bytes-1?tail:255);size+=pop[x];both+=pop[x&masks[L][b]]}
  for(const g of residual){if(!bit(r.mask,g[0]))continue;let k=0;for(const n of g)k+=bit(masks[L],n);minErrors+=Math.min(k,g.length-k)}
  const onlyTarget=counts[L]-both,onlyReference=size-both;
  if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('path gate bounds');
  return {id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0};
 }));
}
 function testExactPathPairLedger(){
 let checks=0;
 const pc=x=>Array.from({length:4},(_,i)=>(x>>i)&1).reduce((u,v)=>u+v,0);
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:'a',mask:Uint8Array.of(a|240)},{id:'b',mask:Uint8Array.of(b|240)}],masks=[Uint8Array.of(t|240),Uint8Array.of((15^t)|240)];
  const counts=[pc(t),pc(15^t)],groups=Array.from({length:4},()=>[]);
  for(let i=0;i<4;i++)groups[((a>>i)&1)+2*((b>>i)&1)].push(i);
  const residual=groups.filter(g=>g.length>1);
  for(let cap=1;cap<=4;cap++){
   const ledger=exactPathPairLedger(ref,masks,counts,residual,[0,1],cap,4);
   for(let L=0;L<2;L++)for(let j=0;j<2;j++){
    const q=j?b:a,target=L?(15^t):t,both=pc(q&target),onlyTarget=pc(target&~q),onlyReference=pc(q&~target);
    let minErrors=5;
    for(let f=0;f<16;f++){
     let e=0;for(let i=0;i<4;i++){const sig=((a>>i)&1)+2*((b>>i)&1);e+=Number(((f>>sig)&1)!==(((q&target)>>i)&1))}
     minErrors=Math.min(minErrors,e);
    }
    const pass=minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
    const expected={id:ref[j].id,both,onlyTarget,onlyReference,minErrors,pass};
    if(JSON.stringify(ledger[L][j])!==JSON.stringify(expected))throw Error('path oracle mismatch');
    checks++;
   }
  }
 }
 if(checks!==65536)throw Error('path oracle count');
 return checks;
}
 const oracleChecks=testExactPathPairLedger(),selected=[0,1,2,3,4,5,6,7,8],cap=100;
 const audit=residualFamilyDiscovery(ref,values,m,cap);
 const ledgers=exactPathPairLedger(ref,masks,counts,residual,selected,cap,N);
 if(audit.atoms!==99500||audit.residualAtoms!==418||audit.residualMembers!==918||
    audit.referenceCount!==97||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family[9].positiveReferences||audit.family[9].qualifying.length)
  throw Error('path frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==97||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('path frozen pair ledger disagreement '+L);
  return {maxFiniteLifetime:L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 // Scalar counts share the frozen domain but use no packed popcount.
 for(let j=0;j<ref.length;j++){
  const rr=ref[j],hist=Array(m).fill(0),errors=Array(m).fill(0);
  let size=0;
  for(let n=0;n<N;n++)if((rr.mask[n>>3]>>(n&7))&1){size++;hist[values[n]]++;}
  for(const g of residual){
   if(!((rr.mask[g[0]>>3]>>(g[0]&7))&1))continue;
   const h=Array(m).fill(0);for(const n of g)h[values[n]]++;
   for(let L=0;L<m;L++)errors[L]+=Math.min(h[L],g.length-h[L]);
  }
  for(let i=0;i<selected.length;i++){
   const L=selected[i],a=ledgers[i][j];
   if(a.both!==hist[L]||a.onlyReference!==size-hist[L]||a.minErrors!==errors[L]||
      a.onlyTarget!==counts[L]-hist[L])throw Error('path exact scalar ledger disagreement');
  }
 }
 if(before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('path prior fingerprint changed');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'digit path lifetime frozen combination gate, exact pair ledger',
  source:'73d9a16a7238e6112d0c902f7a4f814c4c5d5ba2',referenceCount:97,defaultCount:87,atoms:99500,residualAtoms:418,residualMembers:918,
  cap,excludedLabels:[9],pairChecks:873,oracleChecks,scalarRowChecks:873,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

 /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: remaining frozen entry checks for fixed path lifetime 8.
  * Parent 904fdfbbb96c55cac802567a2a180c14aab773ae: nine workflows passed.
  * Frozen pair ledger source 9acb99c49c980d1d366e3b5ae98719838e0d1322,
  * run 47812246486; 873 equal dual-platform rows, one structural pass.
  * Reuse cycle23Audit, conditionalNovelty, conditionalEnvelopeV410,
  * boundedReplacement and isolated registry checks, as for assets 037/038.
  * No history input, no parameter change, no registration in this commit.
  * Independent local Python: interval enumeration versus level-set block
  * tracking, 100000 member checks, K=2976 and frozen SHA matched.
  * Negative implementation test: at simultaneous multi-component merges
  * use second smallest birth, not largest birth (first version disagreed);
  * corrected implementation passed all members. This is an oracle correction
  * only, not a change to the filtering predicate.
  * Source STATE and 2026-12-05 cross-area calibration reused. Earliest
  * complete original wording still unavailable. No mathematical originality
  * claim, no historical coverage or runtime advantage claim.
  */
 {
  const id='digit-path-lifetime-8-audit',K=2976,expectedSha=expected[8];
  const target=masks[8],row=gateFamily.find(r=>r.maxFiniteLifetime===8);
  const fixed=[{id:'nine.step_ge7',both:90,onlyTarget:2886,onlyReference:62858,minErrors:2}];
  if(!row||row.K!==K||row.globalMinErrors!==9||row.capacityAndMarginals!==11||
     row.positiveReferences!==71||JSON.stringify(row.qualifying)!==JSON.stringify(fixed)||
     gateFamily.reduce((s,r)=>s+r.qualifying.length,0)!==1||
     digest(target)!==expectedSha||expectedSha!=='459a7ea872b4a6415ae6421a1934560d3c413fe710ee73ddf8f67a31bb978278')
    throw Error('path lifetime 8 frozen entry scope');
  // Level-set blocks, independent of union-find and interval barriers.
  function levelBlockLifetime(d){
   let previous=[],best=0;
   for(let h=0;h<=9;h++){
    const next=[];
    for(let i=0;i<5;){
     if(d[i]>h){i++;continue;}
     let j=i+1;while(j<5&&d[j]<=h)j++;
     const births=previous.filter(b=>i<=b.lo&&b.hi<=j).map(b=>b.birth).sort((a,b)=>a-b);
     if(births.length>1)best=Math.max(best,h-births[1]);
     next.push({lo:i,hi:j,birth:Math.min(...d.slice(i,j))});i=j;
    }
    previous=next;
   }
   return best;
  }
  for(let n=0;n<N;n++){
   const d=Array.from(String(n).padStart(5,'0'),Number);
   if(levelBlockLifetime(d)!==values[n])throw Error('path level block oracle disagreement');
  }
  const expanded=cycle23Audit(ref,{mask:target,K});
  const c=conditionalNovelty(ref,target,N,cap);
  const positive=c.qualifying.filter(r=>r.minErrors>0)
   .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
  if(expanded.referenceCount!==97||expanded.atoms!==99500||expanded.minErrors!==9||
     expanded.splitAtoms!==9||expanded.aliases.length||expanded.complements.length||
     c.targetMinErrors!==9||c.qualified!==11||c.strictNew!==1||
     expanded.nonemptyAtMost100.length!==11||JSON.stringify(positive)!==JSON.stringify(fixed))
   throw Error('path lifetime 8 structural parity');
  const capacities=ref.map(r=>residual.reduce((s,g)=>s+
    (((r.mask[g[0]>>3]>>(g[0]&7))&1)?Math.floor(g.length/2):0),0));
  const scratch=createRegistry(N),registered=scratch.register(id,target);
  if(registered.K!==K||registered.degenerate||registered.matches.length)
    throw Error('path lifetime 8 isolated identity');
  const comparisons=expanded.pairs.map((p,i)=>{
   const l=row.ledger[i],x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
   if(!l||p.id!==before[i].id||p.id!==l.id||x.equal||x.complement||
      x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
      x.both+x.onlyA+x.onlyB+x.neither!==N||l.both!==p.both||
      l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference)
    throw Error('path lifetime 8 registry pair parity');
   const q=c.qualifying.find(r=>r.id===p.id),H=capacities[i],S=p.both+p.onlyReference;
   const envelope=conditionalEnvelopeV410(N,S,K,H,cap);
   const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
   if(Boolean(q)!==eligible||l.minErrors>H||
      (q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
      q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||
      l.pass!==Boolean(q&&q.minErrors>0))
    throw Error('path lifetime 8 capacity and disposition');
   return {id:p.id,both:p.both,onlyTarget:p.onlyTarget,onlyReference:p.onlyReference,
    neither:p.neither,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
    disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
      (p.both===0?'empty_intersection':p.both>cap?'over_cap':'non_strict_marginal')};
  });
  const replacement=boundedReplacement(ref,{id,mask:target},N);
  if(replacement.K!==K||replacement.referenceCount!==97||replacement.pairs!==4656||
     replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||
     replacement.zero.loss!==K)throw Error('path lifetime 8 bounded replacement');
  const copy=scratch.get(id);copy[0]^=255;
  let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
  if(!duplicateRejected||digest(scratch.get(id))!==expectedSha||
     before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||
      x.sha!==digest(assetRegistry.get(x.id)))||
     ref.length!==97||hardRules.length!==87||scoreActual.namedRules!==87)
    throw Error('path lifetime 8 registry isolation');
  console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
   task:'digit path lifetime 8 remaining entry audit',K,maskSha256:expectedSha,
   referenceCount:97,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
   minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
   qualifying:fixed,strictNew:c.strictNew,levelBlockChecks:N,replacement,comparisons,
   registryPairChecks:comparisons.length,duplicateRejected,priorFingerprintsUnchanged:true,
   decision:'research-only; entry audit CI pending; no registration'}));
  /* 2026-12-07 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
   * Sole task: opt-in packaging of fixed path lifetime eight.
   * Source 745b880b2664e89face886a89e0c829c68ffb8a0; nine workflows successful.
   * Static run 47833728003, Windows 146679035129, Ubuntu 146679035733:
   * complete entry output identical, 97 comparisons, 4656 replacement
   * pairs, no aliases or complements, nine split atoms, one strict pass.
   * Local isolated package test: 100000 member, reflection and translation
   * checks, independent level-set oracle, invalid-input and ownership tests.
   * No parameter change, historical input, runtime advantage or default change.
   * Earliest complete original wording remains unavailable; reuse calibrated
   * requirements and 2026-12-05 cross-area evidence. No math priority claim.
   */
  {
   const entry=assetManifest[10],assetId=pathLifetimeEightAsset.id;
   const tested=testPathLifetimeEightAsset(pathLifetimeEightKeep,compilePathLifetimeEightMask);
   const mask=compilePathLifetimeEightMask();
   if(!entry||Object.entries(pathLifetimeEightAsset).some(([k,v])=>entry[k]!==v)||
      entry.module!=="digit_path_lifetime_eight_asset_v410_039.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
      new Set(assetManifest.map(x=>x.id)).size!==14||tested.K!==K||tested.checks!==N||
      tested.rejected!==9||!tested.freshMask||digest(mask)!==expectedSha||
      !mask.every((v,i)=>v===target[i]))throw Error("path asset frozen parity");
   const registered=assetRegistry.register(assetId,mask);
   if(registered.K!==K||registered.degenerate||registered.matches.length)throw Error("path registered identity");
   const pairs=ref.map(r=>assetRegistry.pair(assetId,r.id));
   for(let i=0;i<pairs.length;i++){const x=pairs[i],y=comparisons[i];
    if(ref[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
       x.onlyB!==y.onlyReference||x.neither!==y.neither||
       x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error("path registered pair parity");}
   const research98=[...ref,{id:assetId,mask,family:pathLifetimeEightAsset.family}];
   if(research98.length!==98||new Set(research98.map(r=>r.id)).size!==98||pairs.length!==97||
      before.some((x,i)=>x.id!==research98[i].id||x.sha!==digest(research98[i].mask)||
       x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
    throw Error("path asset baseline drift");
   const fresh=assetRegistry.get(assetId);fresh[0]^=255;
   let duplicateRejected=false;try{assetRegistry.register(assetId,mask)}catch{duplicateRejected=true;}
   if(!duplicateRejected||digest(assetRegistry.get(assetId))!==expectedSha)throw Error("path asset ownership");
   console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId,version:pathLifetimeEightAsset.version,
    pathAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:97,
    registeredResearchConfigurations:98,deltaPairs:pairs.length,priorFingerprintsUnchanged:true,
    duplicateRejected,scope:"research-only; no default execution or scoring change"}));
  }

 }

}
/* STATE / 初心符合性审查: 符合. R1/R2 partial; R3/R4 unmeasured; R5 unchanged.
 * Current explicit authorization, 2026-12-05 cross-area calibration,
 * 2026-11-01 framework acceptance from retrieved summary, and prior
 * source STATE; earliest full original wording not independently
 * recovered. New increment: fixed filtration-height family plus
 * full-domain standalone checks; N1 scoped inventory/classical source,
 * V3 internal independent implementations, E1 static only.
 * Integrated CI pending. No historical coverage or cost advantage
 * evidence. No registry, frozen data, threshold, workflow or main changes.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62;
 * PR11/13 open draft, heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open; read only.
 * Next sole task: verify dual-platform residual results and CI;
 * only positive nonduplicate fixed labels enter frozen combination gate.
 */

/* 2026-12-07 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: nine distinct positive structural labels enter frozen
 * combination screening; label 9 retained as negative. R3/R4 unmeasured;
 * R5 unchanged. V3 source cross-platform and isolated oracle, N1 inherited
 * scoped inventory/classical source, E1 static only. No mathematical
 * originality or historical coverage or cost advantage claim. Integrated
 * gate and full scalar row comparison pending CI. Reuse prior cross-area
 * calibration; earliest complete original wording still unavailable.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 open draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open, read only.
 * No frozen data, registry, threshold, workflow or main changes.
 * Next sole task: verify all 873 rows across both platforms and all CI.
 * Preserve negative results; qualifying labels enter remaining frozen
 * entry checks only. No registration here.
 */

/* 2026-12-07 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: only fixed qualifying label enters unchanged remaining
 * entry checks; R3/R4 unmeasured; R5 unchanged. V3 isolated independent
 * verification and prior dual-platform evidence, N1 inherited, E1 static.
 * Full integrated audit not executed locally; new CI pending.
 * No registration, history data, main, default, workflow or threshold changes.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 open draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * Previous 872 negative pair rows and label 9 retained. Next sole task:
 * compare dual-platform complete remaining entry output and all new CI,
 * then decide research-only registration under the frozen standard.
 */

/* 2026-12-07 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial; R3/R4 unmeasured; R5 asset increment pending packaging CI.
 * V3 isolated package test plus source dual-platform full entry evidence;
 * N1 inherited inventory comparison, E1 static. No independent external review.
 * Source 9/9 successful; new packaging integrated run not executed locally.
 * No main, history, default, threshold or workflow changes. Preserve prior
 * 97 masks, all 873 pair outcomes and negative label 9.
 * Next sole task: verify exact dual-platform packaging result and all CI;
 * accept configuration 98 only if all checks pass, then return to discovery.
 */


/* 2026-12-07 UTC / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: fixed terminal occupation count for a dissipative
 * five-position path. Freeze all six labels 0..5 before any reference
 * comparison. Start with the five input weights; a site with at least
 * two units transfers one to each neighbor, boundary outflow discarded.
 * Hypothesis: at least one fixed label splits a residual Boolean atom
 * without exact/complement equivalence; otherwise archive negative.
 * Classical basis: Fey, Levine, Peres, Growth rates and explosions in
 * sandpiles, lemma 2.3, https://lionellevine.github.io/growthrates.pdf
 * (least action). No mathematical priority claim. Scoped source search
 * for sandpile/chip-firing found no match, not exhaustive cross-area.
 * This is a discrete stabilization operator, not filtration lifetime.
 * Termination: dot(a,[5,8,9,8,5]) drops by 2 for every legal toppling;
 * initial potential at most 315. Least action: for any nonnegative
 * integer u with stable d-Lu, a legal sequence cannot first exceed u
 * at a site, because its other toppling counts are <=u and that site
 * would then have <2 units. Thus the legal stabilizing count vector
 * is coordinatewise minimal, unique, and minimizes sum(u).
 * Independent oracle enumerates the 32 stable binary states, solves
 * L u=d-s by the boundary recurrence with u_0=u_6=0, and takes the
 * least total nonnegative integer solution. All member checks agree
 * in isolated JS; independent Python recurrence yielded frozen hashes.
 * No historical input, no change to accepted masks, defaults or gates.
 */
function pathStableV410(d, reverse=false){
 const a=d.slice(),u=[0,0,0,0,0];let total=0;
 for(;;){
  let i=reverse?4:0;while(i>=0&&i<5&&a[i]<2)i+=reverse?-1:1;
  if(i<0||i>=5)break;
  const q=Math.floor(a[i]/2);a[i]-=2*q;if(i>0)a[i-1]+=q;if(i<4)a[i+1]+=q;u[i]+=q;total+=q;
  if(total>157)throw Error('path stabilization potential bound');
 }
 if(a.some(x=>x!==0&&x!==1)||a.some((x,i)=>x!==d[i]-2*u[i]+(u[i-1]??0)+(u[i+1]??0)))throw Error('path stabilization conservation');
 return a.reduce((s,x,i)=>s+(x<<i),0);
}
function pathStableOracleV410(d){
 const w=d.reduce((s,x,i)=>s+(5-i)*x,0);let best=Infinity,answer=-1;
 for(let m=0;m<32;m++){
  let v=0;for(let i=0;i<5;i++)v+=(5-i)*((m>>i)&1);
  if((w-v)%6)continue;
  let a=0,b=(w-v)/6,total=0,valid=true;
  for(let i=0;i<5;i++){if(b<0){valid=false;break;}total+=b;[a,b]=[b,2*b-a-d[i]+((m>>i)&1)];}
  if(!valid||b!==0)continue;
  if(total<best){best=total;answer=m;}else if(total===best)throw Error('path least action tie');
 }
 if(answer<0)throw Error('path no stable state');return answer;
}
function pathStableCountV410(m){let c=0;for(;m;m>>=1)c+=m&1;return c;}
/* Shared exact packed pair counter; implementation unchanged from the terminal occupation gate. */

/* PL5-R1/R2 2026-12-13 INTERNAL/AI_AUTHORED. Frozen negative-case replay.
 * Exact interval from bb3467a6b6fa5d85992f666c194575a4f3c21055.
 * Observe existing pair ledgers only; never use this diagnostic to alter a gate.
 * Compare against positive conditional loss + cardinality-only interval.
 * All full-ledger passes must survive; actual intersections must lie in interval.
 * Residual prepass needs K as input; computing K may already require full scan.
 * Zero additional rejects means no demonstrated advantage on this replay panel.
 * No historical, execution-cost, or new filtering-rule quality claim.
 */
function residualCapacityInterval(N,S,M,Rm,a,b,K,loss,cap){
 const v=[N,S,M,Rm,a,b,K,loss,cap];
 if(!v.every(Number.isSafeInteger)||N<1||S<0||S>N||M<0||M>N||Rm<0||Rm>Math.min(S,M)||S-Rm>N-M||a<0||a>M||b<0||b>Math.min(a,Rm)||a-b>M-Rm||K<a||K-a>N-M||loss<0||loss>Math.min(b,Rm-b)||cap<1)throw Error("invalid residual capacity input");
 const inside=S-Rm,outside=N-M-inside,t=K-a;
 const lo=b+Math.max(0,t-outside),hi=b+Math.min(t,inside);
 return {lo,hi,possible:loss>0&&Math.max(1,lo)<=Math.min(hi,cap,S-1,K-1)};
}
function auditResidualCapacityReplayV410(ref,mask,K,residual,ledger,cap,N){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const M=residual.reduce((s,g)=>s+g.length,0);
 const positives=residual.map(g=>g.reduce((s,n)=>s+bit(mask,n),0));
 const a=positives.reduce((s,x)=>s+x,0);
 let priorPossible=0,newPossible=0,additionalRejects=0,actualPasses=0,falseRejects=0;
 const rows=ref.map((r,i)=>{
  const x=ledger[i],S=x.both+x.onlyReference;
  let Rm=0,b=0,loss=0;
  for(let j=0;j<residual.length;j++){
   const g=residual[j],v=bit(r.mask,g[0]);
   if(g.some(n=>bit(r.mask,n)!==v))throw Error('capacity residual signature mismatch');
   if(v){Rm+=g.length;b+=positives[j];loss+=Math.min(positives[j],g.length-positives[j]);}
  }
  if(x.id!==r.id||x.both+x.onlyTarget!==K||loss!==x.minErrors||
     x.pass!==(loss>0&&x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0))
   throw Error('capacity ledger mismatch');
  const z=residualCapacityInterval(N,S,M,Rm,a,b,K,loss,cap);
  const prior=loss>0&&Math.max(1,S+K-N)<=Math.min(cap,S-1,K-1);
  const rejected=prior&&!z.possible;
  if(x.both<z.lo||x.both>z.hi||(z.possible&&!prior)||(x.pass&&!z.possible))
   throw Error('capacity unsound rejection or interval');
  priorPossible+=Number(prior);newPossible+=Number(z.possible);
  additionalRejects+=Number(rejected);actualPasses+=Number(x.pass);
  falseRejects+=Number(x.pass&&!z.possible);
  return {id:r.id,S,Rm,b,loss,both:x.both,lo:z.lo,hi:z.hi,prior,possible:z.possible,actualPass:x.pass};
 });
 if(priorPossible-newPossible!==additionalRejects||falseRejects!==0)throw Error('capacity accounting');
 return {N,K,M,a,cap,referenceCount:ref.length,priorPossible,newPossible,additionalRejects,actualPasses,falseRejects,rows};
}
function exactStablePairLedger(ref,masks,counts,residual,selected,cap,N){
 const pop=new Uint8Array(256);for(let i=1;i<256;i++)pop[i]=pop[i>>1]+(i&1);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const bytes=Math.ceil(N/8),tail=N%8?(1<<(N%8))-1:255;
 if(ref.some(r=>r.mask.length!==bytes)||masks.some(m=>m.length!==bytes))throw Error('stable gate mask length');
 const ledgers=selected.map(L=>ref.map(r=>{
  let size=0,both=0,minErrors=0;
  for(let b=0;b<bytes;b++){const x=r.mask[b]&(b===bytes-1?tail:255);size+=pop[x];both+=pop[x&masks[L][b]]}
  for(const g of residual){if(!bit(r.mask,g[0]))continue;let k=0;for(const n of g)k+=bit(masks[L],n);minErrors+=Math.min(k,g.length-k)}
  const onlyTarget=counts[L]-both,onlyReference=size-both;
  if(onlyTarget<0||onlyReference<0||minErrors>Math.min(both,onlyReference))throw Error('stable gate bounds');
  return {id:r.id,both,onlyTarget,onlyReference,minErrors,pass:minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0};
 }));
 if(N===100000&&ref.length===101&&residual.length===362&&residual.reduce((s,g)=>s+g.length,0)===796&&cap===100&&ref.some(r=>r.id==='V410_042')){
  for(let i=0;i<selected.length;i++){
   const L=selected[i],report=auditResidualCapacityReplayV410(ref,masks[L],counts[L],residual,ledgers[i],cap,N);
   console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'frozen residual capacity interval replay',maskSha256:crypto.createHash('sha256').update(masks[L]).digest('hex'),...report}));
  }
 }
 return ledgers;
}

{
 const N=100000,labels=6,counts=Array(labels).fill(0),values=new Uint8Array(N),
  masks=Array.from({length:labels},()=>new Uint8Array(N/8));
 const expectedCounts=[1,7,32,128,83213,16619];
 const expected=["886433078a62ca969d0da89a144720e16ddf6f642da67a8668e7c182f30e9429","fe86ddf4e01abf052f6911ee2f39cd62274e26b16cdb31e961a4c59dc2dea1b2","e64f16088ebc22ef341576382aa8f030f210311130888f626e358a7bac53b06c","45e7db47ccbd3b527f2b367d60361588c912324647bbc7937021f2e046f59adc","9e95d41af800042b44da52bfb12939f573464fcd3ce06fe47482225f1329e1af","a19a93d7d0571677fdd33c943bfe07275232f32e4c8ef8d26f8a3c1a584bf765"];
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),m=pathStableV410(d),k=pathStableCountV410(m);
  if(m!==pathStableV410(d,true)||m!==pathStableOracleV410(d)||
   k!==pathStableCountV410(pathStableV410(d.slice().reverse())))throw Error('path stable membership '+n);
  counts[k]++;values[n]=k;masks[k][n>>3]|=1<<(n&7);
 }
 if(JSON.stringify(counts)!==JSON.stringify(expectedCounts)||masks.some((m,i)=>digest(m)!==expected[i]))
  throw Error('path stable Python fingerprint mismatch');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()},
  {id:pathLifetimeEightAsset.id,mask:compilePathLifetimeEightMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==98||new Set(before.map(x=>x.id)).size!==98||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('path stable reference drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99509)throw Error('path stable residual reference drift');
 const loss=Array(labels).fill(0),splits=Array(labels).fill(0),check=Array(labels).fill(0),checkSplits=Array(labels).fill(0);
 for(const g of residual){
  const h=Array(labels).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<labels;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<labels;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('path stable residual/fingerprint disagreement');
 const family=counts.map((K,j)=>({terminalOccupation:j,K,maskSha256:digest(masks[j]),
  splitAtoms:splits[j],globalMinErrors:loss[j],
  equalReferences:ref.filter(r=>masks[j].every((v,i)=>v===r.mask[i])).map(r=>r.id),
  complementReferences:ref.filter(r=>masks[j].every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id)}));
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'dissipative path terminal occupation filtering family',
  source:'f05deb7db7ac79e41ae11856aaf58d98cd9ef628',fullMemberChecks:N,orderChecks:N,reflectionChecks:N,oracleChecks:N,
  referenceCount:98,defaultCount:87,atoms:groups.size,residualAtoms:residual.length,
  residualMembers:residual.reduce((s,g)=>s+g.length,0),family,priorFingerprintsUnchanged:true,
  decision:family.some(x=>x.splitAtoms>0&&!x.equalReferences.length&&!x.complementReferences.length)?
   'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 UTC / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: frozen combination audit for the two independent fixed
  * terminal occupation labels. Source 6831e211695978ac197ff0bcc742143de8a22850: eight PR
  * workflow runs and one push workflow run completed successfully.
  * Static run 47870142065, Ubuntu 146807096943, Windows 146807097473:
  * identical full-domain outputs; splits [0,0,0,0,113,113],
  * losses [0,0,0,0,116,116]; no exact/complement mask alias.
  * Labels 0..3 are Boolean-redundant despite distinct fingerprints.
  * Labels 4,5 enter 196 exact pair rows under the unchanged cap=100,
  * nonempty intersection, strict marginals and positive conditional loss.
  * Isolated packed counter passed 65536 exhaustive oracle rows,
  * including nonzero unused tail bits. Reuse the existing frozen
  * family gate and independently compare all packed rows to scalar counts.
  * No historical input, registry change or cost advantage claim.
  */
 if(groups.size!==99509||residual.length!==409||residual.reduce((s,g)=>s+g.length,0)!==900||
    JSON.stringify(splits)!=='[0,0,0,0,113,113]'||JSON.stringify(loss)!=='[0,0,0,0,116,116]'||
    family.some(x=>x.equalReferences.length||x.complementReferences.length))
  throw Error('stable source evidence drift');
  function testExactStablePairLedger(){
 let checks=0;
 const pc=x=>Array.from({length:4},(_,i)=>(x>>i)&1).reduce((u,v)=>u+v,0);
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const ref=[{id:'a',mask:Uint8Array.of(a|240)},{id:'b',mask:Uint8Array.of(b|240)}],masks=[Uint8Array.of(t|240),Uint8Array.of((15^t)|240)];
  const counts=[pc(t),pc(15^t)],groups=Array.from({length:4},()=>[]);
  for(let i=0;i<4;i++)groups[((a>>i)&1)+2*((b>>i)&1)].push(i);
  const residual=groups.filter(g=>g.length>1);
  for(let cap=1;cap<=4;cap++){
   const ledger=exactStablePairLedger(ref,masks,counts,residual,[0,1],cap,4);
   for(let L=0;L<2;L++)for(let j=0;j<2;j++){
    const q=j?b:a,target=L?(15^t):t,both=pc(q&target),onlyTarget=pc(target&~q),onlyReference=pc(q&~target);
    let minErrors=5;
    for(let f=0;f<16;f++){
     let e=0;for(let i=0;i<4;i++){const sig=((a>>i)&1)+2*((b>>i)&1);e+=Number(((f>>sig)&1)!==(((q&target)>>i)&1))}
     minErrors=Math.min(minErrors,e);
    }
    const pass=minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
    if(JSON.stringify(ledger[L][j])!==JSON.stringify({id:ref[j].id,both,onlyTarget,onlyReference,minErrors,pass}))throw Error('stable oracle mismatch');
    checks++;
   }
  }
 }
 if(checks!==65536)throw Error('stable oracle count');
 return checks;
}
 const oracleChecks=testExactStablePairLedger(),selected=[4,5],cap=100;
 const audit=residualFamilyDiscovery(ref,values,labels,cap);
 const ledgers=exactStablePairLedger(ref,masks,counts,residual,selected,cap,N);
 if(audit.atoms!==99509||audit.residualAtoms!==409||audit.residualMembers!==900||
    audit.referenceCount!==98||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family.slice(0,4).some(r=>r.positiveReferences||r.qualifying.length))
  throw Error('stable frozen family gate drift');
 const gateFamily=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==98||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>loss[L])||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('stable frozen pair ledger disagreement '+L);
  return {terminalOccupation:L,K:counts[L],globalMinErrors:loss[L],positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 let scalarRowChecks=0;
 for(let j=0;j<ref.length;j++){
  const rr=ref[j],hist=Array(labels).fill(0),errors=Array(labels).fill(0);
  let size=0;
  for(let n=0;n<N;n++)if((rr.mask[n>>3]>>(n&7))&1){size++;hist[values[n]]++;}
  for(const g of residual){
   if(!((rr.mask[g[0]>>3]>>(g[0]&7))&1))continue;
   const h=Array(labels).fill(0);for(const n of g)h[values[n]]++;
   for(const L of selected)errors[L]+=Math.min(h[L],g.length-h[L]);
  }
  for(let i=0;i<selected.length;i++){
   const L=selected[i],a=ledgers[i][j];
   if(a.both!==hist[L]||a.onlyReference!==size-hist[L]||a.minErrors!==errors[L]||
      a.onlyTarget!==counts[L]-hist[L])throw Error('stable exact scalar ledger disagreement');
   scalarRowChecks++;
  }
 }
 if(scalarRowChecks!==196||before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('stable prior fingerprint changed or row count');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'dissipative path terminal occupation frozen combination gate, exact pair ledger',
  source:'6831e211695978ac197ff0bcc742143de8a22850',referenceCount:98,defaultCount:87,atoms:99509,residualAtoms:409,residualMembers:900,
  cap,excludedLabels:[0,1,2,3],pairChecks:196,oracleChecks,scalarRowChecks,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

}
/* STATE / 初心符合性审查: 符合.
 * Original goal: explainable filtering library, constrained combination
 * optimization, candidate compression, frozen reproducibility. Reuse
 * 2026-12-05 calibration and V410_039 acceptance; earliest complete
 * original wording unavailable. Source archival CI 9/9 successful,
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * R1/R2 partial: new fixed operator and independent full-domain checks;
 * R3/R4 unmeasured; R5 unchanged. V3 isolated implementations, N1
 * scoped inventory and classical literature, E1 static only.
 * No external review, historical coverage or cost advantage claim.
 * No registry, workflow, threshold, main, frozen data or default change.
 * Next sole task: read exact dual-platform residual outputs and CI,
 * only nonredundant fixed labels enter unchanged frozen combination gate.
 */

/* 2026-12-07 UTC / STATE / 初心符合性审查: 符合.
 * Goal baseline: explainable filtering library and constrained candidate
 * compression with frozen verification. Reuse 2026-12-05 calibration,
 * exact earliest original wording still unavailable.
 * R1/R2 partial: two independent fixed labels enter frozen pair gate;
 * four redundant labels retained as negatives. R3/R4 unmeasured.
 * R5 unchanged. V3 source dual-platform and isolated exhaustive counter
 * oracle; N1 prior scoped inventory/literature, E1 static only.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 open draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * Prior failure lineage retained; no changes to main, registry, workflows,
 * frozen criteria/data or defaults. No mathematical priority claim.
 * Full repo not run locally; integrated 196-row result pending CI.
 * Next sole task: verify exact dual-platform 196-row results and all CI;
 * only qualifying labels enter remaining frozen entry checks, otherwise
 * retain negatives and return to mathematical operator discovery.
 */

/* 2026-12-07 UTC / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: fixed quadratic uniform approximation error filtering family.
 * E(d)=min_{deg p<=2} max_{i=0..4}|d_i-p(i)|. Freeze labels ceil(E)=0..5
 * before comparison with existing rules. Constant p=4.5 gives E<=4.5.
 * Hypothesis: at least one fixed label splits a remaining Boolean atom
 * without exact/complement equivalence; otherwise retain the negative.
 * Classical mathematical basis: Chebyshev alternation, Encyclopedia of
 * Mathematics, https://encyclopediaofmath.org/wiki/Chebyshev_theorem .
 * No mathematical originality claim. Source and cross-area searches for
 * uniform approximation/minimax/third difference yielded no matching
 * verified implementation; related degree-three exact interpolation
 * negative retained, not the same operator. Search not exhaustive.
 * Let D be the two third-difference rows. Kernel(D) is exactly the
 * sampled quadratic space (rank 2). Feasibility iff Dd belongs to the
 * planar zonotope D[-E,E]^5. Its facet normals are perpendicular to
 * the five columns, up to sign: (1,0),(0,1),(1,3),(1,1),(3,1).
 * Support inequalities yield the exact integer expression for 72E.
 * Independent primal oracle enumerates four-node alternating residual
 * certificates, derives integer scaled error from signed Vandermonde
 * minors, reconstructs a quadratic by Lagrange interpolation, and
 * checks the fifth node. Every feasible certificate is optimal since
 * its signed weights annihilate quadratics and attain the dual bound.
 * E=0 is included. No floating rounding: all intermediates are small
 * exact integers and denominators divide 72 or 24 as appropriate.
 * Full-domain isolated JS exact equality and reflection, complement,
 * quadratic-shift invariance passed; Python vectorized difference
 * implementation computed frozen counts and packed mask SHA256.
 * Source archival CI: 8 PR + 1 push workflows all succeeded.
 * No historical input, registration, default, frozen data or gate changes.
 */
function verifyQuadraticPairRowsV410(ref,masks,counts,residual,values,selected,cap){
 const N=values.length,labels=counts.length;
 const audit=residualFamilyDiscovery(ref,values,labels,cap);
 const ledgers=exactStablePairLedger(ref,masks,counts,residual,selected,cap,N);
 const records=selected.map((L,i)=>{
  const ledger=ledgers[i],row=audit.family[L],qualifying=ledger.filter(x=>x.pass).map(({pass,...x})=>x);
  if(ledger.length!==ref.length||ledger.some(x=>x.both+x.onlyTarget!==counts[L]||x.minErrors>row.globalMinErrors)||
     ledger.filter(x=>x.minErrors>0).length!==row.positiveReferences||
     JSON.stringify(qualifying)!==JSON.stringify(row.qualifying))
   throw Error('quadratic frozen pair ledger disagreement '+L);
  return {uniformErrorCeiling:L,K:counts[L],globalMinErrors:row.globalMinErrors,positiveReferences:row.positiveReferences,
   capacityAndMarginals:ledger.filter(x=>x.both>0&&x.both<=cap&&x.onlyTarget>0&&x.onlyReference>0).length,
   qualifying,ledger};
 });
 let scalarRowChecks=0;
 for(let j=0;j<ref.length;j++){
  const rr=ref[j],hist=Array(labels).fill(0),errors=Array(labels).fill(0);
  let size=0;
  for(let n=0;n<N;n++)if((rr.mask[n>>3]>>(n&7))&1){size++;hist[values[n]]++;}
  for(const g of residual){
   if(!((rr.mask[g[0]>>3]>>(g[0]&7))&1))continue;
   const h=Array(labels).fill(0);for(const n of g)h[values[n]]++;
   for(const L of selected)errors[L]+=Math.min(h[L],g.length-h[L]);
  }
  for(let i=0;i<selected.length;i++){
   const L=selected[i],a=ledgers[i][j];
   const both=hist[L],onlyReference=size-both,onlyTarget=counts[L]-both,minErrors=errors[L];
   const pass=minErrors>0&&both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
   if(a.both!==both||a.onlyReference!==onlyReference||a.minErrors!==minErrors||
      a.onlyTarget!==onlyTarget||a.pass!==pass)throw Error('quadratic exact scalar ledger disagreement');
   scalarRowChecks++;
  }
 }
 if(scalarRowChecks!==selected.length*ref.length)throw Error('quadratic pair count');
 return {audit,records,scalarRowChecks};
}
function quadraticUniform72V410(d){
 const t=-d[0]+3*d[1]-3*d[2]+d[3],u=-d[1]+3*d[2]-3*d[3]+d[4];
 return Math.max(9*Math.abs(t),9*Math.abs(u),4*Math.abs(t+3*u),12*Math.abs(t+u),4*Math.abs(3*t+u));
}
function quadraticUniformPrimalV410(d){
 for(let omit=0;omit<5;omit++){
  const x=[0,1,2,3,4].filter(i=>i!==omit);
  const w=x.map((_,j)=>{const y=x.filter((_,k)=>k!==j);return (j%2?-1:1)*(y[1]-y[0])*(y[2]-y[0])*(y[2]-y[1]);});
  const den=w.reduce((s,a)=>s+Math.abs(a),0),e=w.reduce((s,a,j)=>s+72*a*d[x[j]],0)/den;
  if(!Number.isInteger(e))throw Error('quadratic uniform rational scale');
  const p=x.slice(0,3).map((i,j)=>72*d[i]-Math.sign(w[j])*e);
  const q=k=>p.reduce((s,a,j)=>{const y=x.slice(0,3).filter((_,l)=>l!==j);return s+a*(k-y[0])*(k-y[1])*(24/((x[j]-y[0])*(x[j]-y[1])));},0);
  if(q(x[3])!==24*(72*d[x[3]]-Math.sign(w[3])*e))throw Error('quadratic uniform interpolation');
  if(Math.abs(q(omit)-24*72*d[omit])<=24*Math.abs(e))return Math.abs(e);
 }
 throw Error('quadratic uniform no primal certificate');
}
{
 const N=100000,labels=6,counts=Array(labels).fill(0),values=new Uint8Array(N),
  masks=Array.from({length:labels},()=>new Uint8Array(N/8));
 const expectedCounts=[122,17040,35616,32290,13762,1170];
 const expected=["5e4f85034210d083fce2869fffc117da947f7c038609e2a6bca1790eacc3af1c","0d95806a626fd0c3ca0ce006d72547580cf8322cc82a9ab560cdc6ec3fe47c6d","5f1edd5baa2236977b670afb5a85044c22359561748be840934016900d3eea71","67533ccb53f297856c87f6179cc26f958388b538d147d82e6d82703accc7868a","fc1cf5c491347cc4d3b1bd0834c8c3c7aaaab4c42b45db5da2275643c16ddfa0","ec1e8249f63d3455a4a229edd903940f8fe7bdad0fcc07d149c3464ea34c603f"];
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),v=quadraticUniform72V410(d);
  if(v!==quadraticUniformPrimalV410(d)||v!==quadraticUniform72V410(d.slice().reverse())||
     v!==quadraticUniform72V410(d.map(x=>9-x))||v!==quadraticUniform72V410(d.map((x,i)=>x+1+i*i)))
   throw Error('quadratic uniform member disagreement '+n);
  const k=Math.ceil(v/72);counts[k]++;values[n]=k;masks[k][n>>3]|=1<<(n&7);
 }
 if(JSON.stringify(counts)!==JSON.stringify(expectedCounts)||masks.some((m,i)=>digest(m)!==expected[i]))
  throw Error('quadratic uniform independent Python fingerprint drift');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()},
  {id:pathLifetimeEightAsset.id,mask:compilePathLifetimeEightMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==98||new Set(before.map(x=>x.id)).size!==98||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('quadratic uniform reference drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99509||residual.length!==409||residual.reduce((s,g)=>s+g.length,0)!==900)
  throw Error('quadratic uniform frozen partition drift');
 const loss=Array(labels).fill(0),splits=Array(labels).fill(0),check=Array(labels).fill(0),checkSplits=Array(labels).fill(0);
 for(const g of residual){
  const h=Array(labels).fill(0);for(const n of g)h[values[n]]++;
  for(let j=0;j<labels;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=0;j<labels;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('quadratic uniform residual/fingerprint disagreement');
 const family=counts.map((K,j)=>({uniformErrorCeiling:j,K,maskSha256:digest(masks[j]),
  splitAtoms:splits[j],globalMinErrors:loss[j],
  equalReferences:ref.filter(r=>masks[j].every((v,i)=>v===r.mask[i])).map(r=>r.id),
  complementReferences:ref.filter(r=>masks[j].every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id)}));
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'quadratic uniform approximation error filtering family',
  source:'695d8bbef4047c59e2a910f754ad6c0fc5c74999',fullMemberChecks:N,primalCertificateChecks:N,
  reflectionChecks:N,complementChecks:N,quadraticShiftChecks:N,referenceCount:98,defaultCount:87,
  atoms:groups.size,residualAtoms:residual.length,residualMembers:900,family,priorFingerprintsUnchanged:true,
  decision:family.some(x=>x.splitAtoms>0&&!x.equalReferences.length&&!x.complementReferences.length)?
   'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
 /* 2026-12-07 UTC / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: frozen pair screening for nonredundant quadratic uniform error labels.
  * Source 581b040d8a76f3c3d6d35eb3dcdf8bc95b7b3812: eight PR and one push workflow runs passed.
  * Static run 47904347268, Windows 146925025267, Ubuntu 146925025986:
  * full JSON results equal; splits [0,61,152,118,23,2],
  * losses [0,65,161,123,25,2]; no exact/complement aliases.
  * Label 0 has no new Boolean structure despite a distinct fingerprint.
  * Freeze labels 1..5 against all 98 references, 490 rows, cap 100,
  * nonempty intersection, both strict marginals, positive conditional loss.
  * Reuse unchanged packed counter and compare every row to scalar census
  * and the existing family gate. No historical input or registration.
  */
 if(JSON.stringify(splits)!=='[0,61,152,118,23,2]'||
    JSON.stringify(loss)!=='[0,65,161,123,25,2]'||
    family.some(x=>x.equalReferences.length||x.complementReferences.length))
  throw Error('quadratic source evidence drift');
 const selected=[1,2,3,4,5],cap=100;
 const {audit,records:gateFamily,scalarRowChecks}=verifyQuadraticPairRowsV410(ref,masks,counts,residual,values,selected,cap);
 if(audit.atoms!==99509||audit.residualAtoms!==409||audit.residualMembers!==900||
    audit.referenceCount!==98||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family[0].positiveReferences||audit.family[0].qualifying.length||
    scalarRowChecks!==490||before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('quadratic frozen family gate drift');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'quadratic uniform approximation frozen combination gate, exact pair ledger',
  source:'581b040d8a76f3c3d6d35eb3dcdf8bc95b7b3812',referenceCount:98,defaultCount:87,atoms:99509,residualAtoms:409,residualMembers:900,
  cap,excludedLabels:[0],pairChecks:490,scalarRowChecks,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

}
/* STATE / 初心符合性审查: 符合.
 * R1/R2 partial: new explainable approximation-error operator with exact
 * primal and dual certificates; R3/R4 unmeasured; R5 unchanged.
 * Reuse 2026-12-05 calibration, earliest full original wording unavailable.
 * Scoped cross-area/source search found no verified equal implementation,
 * no mathematical priority claim. V3 isolated two implementations, N1,
 * E1 static only. No external review, historical coverage or cost advantage.
 * Source archive CI 9/9 completed; new integrated CI not verified.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 open draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * All 196 terminal occupation pair negatives retained; no frozen threshold,
 * registry, workflow, history, main or default configuration change.
 * Next sole task: compare dual-platform exact residual evidence and all CI,
 * then freeze pair screening only for nonredundant fixed labels.
 */

/* 2026-12-07 UTC / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: five nonredundant fixed labels enter frozen 490-row
 * combination gate, label zero retained as structural negative.
 * Source 581b040d8a76f3c3d6d35eb3dcdf8bc95b7b3812 CI 9/9; exact dual-platform results verified.
 * R3/R4 unmeasured; R5 unchanged. V3 source verification and isolated
 * counter/row tests, N1 inherited scoped inventory and classical basis,
 * E1 static only; no mathematical priority or historical coverage claim.
 * Reuse 2026-12-05 calibration, earliest original wording unavailable.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 open draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * Shared packed counter moved unchanged to module scope; prior tests and
 * 196 negative rows retained. No main, frozen data, workflow, gate,
 * registry or default changes. Full integrated run pending CI.
 * Next sole task: compare both platforms' complete 490-row ledger
 * and all CI; only qualifying fixed labels enter remaining entry checks.
 */

/* 2026-12-07 UTC / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
 * Sole task: optimal alphabetic full binary tree multiplicity filtering family.
 * Input d in the entire 00000..99999 domain; fixed positive weights w_i=d_i+1.
 * Let C(T)=sum_i w_i depth_T(i), with five leaves in original order.
 * Label M(w)=number of distinct ordered full binary trees attaining min C.
 * Freeze all labels 1..14 (Catalan C4=14), including empty labels.
 * Hypothesis: at least one nonconstant label splits an existing Boolean atom
 * without exact/complement equivalence. Otherwise retain the negative.
 * Counts alone are not quality, admission or historical coverage evidence.
 * Classical minimum weighted path length: Hu and Tucker, SIAM J. Appl.
 * Math. 21(4), 514-532 (1971), https://doi.org/10.1137/0121057 .
 * That work constructs a minimum-cost alphabetic tree; here the filtering
 * feature counts all minimizers on a fixed five-leaf input. No claim of
 * new mathematical theory or priority. Scoped source and cross-area
 * searches found no verified equivalent operator, not exhaustive.
 *
 * DP: every full ordered tree has a unique root split k; subtrees must
 * be optimal for their own consecutive interval, since lifting their
 * depths by one adds the same interval weight. Sum products of child
 * multiplicities over all tied optimal splits. Base cost 0, count 1.
 * Independent oracle: enumerate all 4^5 ordered depth vectors (1..4);
 * tile [0,16) in order by aligned dyadic intervals of length 2^(4-depth).
 * Such a tiling corresponds bijectively to a full ordered tree: disjoint
 * aligned intervals are leaves, complete coverage makes every internal
 * node have two children. No leaf depth exceeds 4 for five leaves.
 * Direct weighted dot products over the 14 legal vectors check cost and
 * multiplicity, including ties. Reflection and positive scaling preserve
 * minimizer count; scale doubles cost. All arithmetic exact integers.
 * Full isolated JS census and Python dyadic oracle executed; independent
 * Python packed masks frozen below (LSB-first, identity order).
 * No historical data, hidden inputs, new registry or workflow changes.
 */
function alphabeticTreeOptV410(w){
 const n=w.length,C=Array.from({length:n},()=>Array(n).fill(0)),M=Array.from({length:n},()=>Array(n).fill(0));
 const prefix=[0];for(const x of w)prefix.push(prefix[prefix.length-1]+x);
 for(let i=0;i<n;i++)M[i][i]=1;
 for(let len=2;len<=n;len++)for(let i=0;i+len<=n;i++){
  const j=i+len-1,total=prefix[j+1]-prefix[i];let best=Infinity,ways=0;
  for(let k=i;k<j;k++){
   const cost=total+C[i][k]+C[k+1][j],count=M[i][k]*M[k+1][j];
   if(cost<best){best=cost;ways=count;}else if(cost===best)ways+=count;
  }
  C[i][j]=best;M[i][j]=ways;
 }
 return [C[0][n-1],M[0][n-1]];
}
function alphabeticDepthOracleV410(){
 const out=[];
 for(let code=0;code<1024;code++){
  let x=code,p=0;const depth=[];
  for(let i=0;i<5;i++){const d=1+(x&3),size=1<<(4-d);x>>=2;if(p%size||p+size>16)break;depth.push(d);p+=size;}
  if(depth.length===5&&p===16)out.push(depth);
 }
 if(out.length!==14||new Set(out.map(x=>x.join(','))).size!==14)throw Error('alphabetic oracle shape census');
 return out;
}
function alphabeticTreeOracleV410(w,depths){
 let best=Infinity,ways=0;
 for(const d of depths){
  let c=0;for(let i=0;i<5;i++)c+=d[i]*w[i];
  if(c<best){best=c;ways=1;}else if(c===best)ways++;
 }
 return [best,ways];
}
function alphabeticTreeDomainV410(){
 const N=100000,labels=15,counts=Array(labels).fill(0),values=new Uint8Array(N),masks=Array.from({length:labels},()=>new Uint8Array(N/8)),depths=alphabeticDepthOracleV410();
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,'0'),x=>Number(x)+1),[c,m]=alphabeticTreeOptV410(w);
  const a=alphabeticTreeOracleV410(w,depths),b=alphabeticTreeOptV410(w.slice().reverse()),s=alphabeticTreeOptV410(w.map(x=>2*x));
  if(c!==a[0]||m!==a[1]||c!==b[0]||m!==b[1]||s[0]!==2*c||s[1]!==m||m<1||m>14)throw Error('alphabetic tree exact disagreement '+n);
  counts[m]++;values[n]=m;masks[m][n>>3]|=1<<(n&7);
 }
 if(JSON.stringify(counts)!=='[0,81500,15680,2240,480,80,20,0,0,0,0,0,0,0,0]')throw Error('alphabetic independent Python census drift');
 return {N,labels,counts,values,masks,shapeCount:depths.length};
}
{
 const {N,labels,counts,values,masks,shapeCount}=alphabeticTreeDomainV410();
 const empty='cbb9cbe95ae2de59b3651c6285d8e5c18a54cc806df29ddef5b5faecb0b15976';
 const expected=[empty,'ce70810f57a858379ecb452e476f8f596c59308cb2cee6d82ee0cd463c40190e',
  'ef6a1e86f606b3a9bfbd0257fbcf6af592cad80be323b0d1f9dbba08fc08f624',
  '2e7e38bcdfcc762989a651e68dd9d6b057f544a4edc19c92356f4ebda5ea0628',
  '0efdd25557132b16fe1be157379c72ec6a03b90174cbc39a748c9e70b40d2f63',
  'c051dc5c42915877b4ffab7b71225f4b7d99364ecb8fd1ad68a8d1e7a1991066',
  'e8af0ce91574a861b7810b2cde10da3ad897d0755022422bb252dac91df7b651',...Array(8).fill(empty)];
 if(masks.some((m,i)=>digest(m)!==expected[i]))throw Error('alphabetic independent Python mask drift');
 const ref=[...research95,{id:latticeAsset.id,mask:compileLatticeMask()},
  {id:rationalMultiplicityTwoAsset.id,mask:compileRationalMultiplicityTwoMask()},
  {id:pathLifetimeEightAsset.id,mask:compilePathLifetimeEightMask()}];
 const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
 if(ref.length!==98||new Set(before.map(x=>x.id)).size!==98||
  before.some(x=>x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('alphabetic reference drift');
 const groups=new Map();
 for(let n=0;n<N;n++){
  const key=flatBooleanSignatureV410(ref,n);
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(n);
 }
 const residual=Array.from(groups.values()).filter(g=>g.length>1);
 if(groups.size!==99509||residual.length!==409||residual.reduce((s,g)=>s+g.length,0)!==900)
  throw Error('alphabetic frozen partition drift');
 const loss=Array(labels).fill(0),splits=Array(labels).fill(0),check=Array(labels).fill(0),checkSplits=Array(labels).fill(0);
 for(const g of residual){
  const h=Array(labels).fill(0);for(const n of g)h[values[n]]++;
  for(let j=1;j<labels;j++){const e=Math.min(h[j],g.length-h[j]);loss[j]+=e;splits[j]+=Number(e>0);}
 }
 for(const g of groups.values())for(let j=1;j<labels;j++){
  let a=0;for(const n of g)a+=(masks[j][n>>3]>>(n&7))&1;
  const e=Math.min(a,g.length-a);check[j]+=e;checkSplits[j]+=Number(e>0);
 }
 if(JSON.stringify(loss)!==JSON.stringify(check)||JSON.stringify(splits)!==JSON.stringify(checkSplits)||
  before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('alphabetic residual/fingerprint disagreement');
 const family=counts.slice(1).map((K,i)=>{const j=i+1;return {optimalTreeCount:j,K,maskSha256:digest(masks[j]),
  splitAtoms:splits[j],globalMinErrors:loss[j],degenerate:K===0||K===N,
  equalReferences:ref.filter(r=>masks[j].every((v,i)=>v===r.mask[i])).map(r=>r.id),
  complementReferences:ref.filter(r=>masks[j].every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id)};});
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'optimal alphabetic binary tree multiplicity filtering family',
  source:'45baf2590b7483e131a85d16843630e6ed8fdf66',shapeCount,fullMemberChecks:N,reflectionChecks:N,scalingChecks:N,
  referenceCount:98,defaultCount:87,atoms:groups.size,residualAtoms:residual.length,residualMembers:900,family,priorFingerprintsUnchanged:true,
  decision:family.some(x=>!x.degenerate&&x.splitAtoms>0&&!x.equalReferences.length&&!x.complementReferences.length)?
   'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));

 /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: frozen pair gate for alphabetic tree multiplicity.
  * Source f6dcb6135a3df4f4106f5461be1fd50633fb047f: 8 PR + 1 push
  * workflows successful. Static run 47937742579, Windows job
  * 147042780116, Ubuntu job 147042780859: exact JSON equality.
  * Nonempty labels 1..6 split [87,80,6,1,0,0] atoms, with
  * global errors [89,82,6,1,0,0]; labels 7..14 are empty.
  * Labels 5,6 are Boolean redundant despite distinct fingerprints;
  * labels 7..14 are degenerate. Preserve all static negative rows.
  * Test hypothesis: at least one of labels 1..4 meets the unchanged
  * positive conditional loss, nonempty <=100 intersection, strict
  * two-sided marginal gate against 98 frozen references.
  * Reuse existing exact packed/scalar/family cross-check unchanged.
  * Independently ran retrieved helper on all 4-member two-reference
  * binary patterns, caps 1..4, with empty endpoint labels:
  * 16384 fixtures, 65536 scalar row checks, no disagreement.
  * No new historical inputs, registry/default/gate changes.
  */
 if(JSON.stringify(splits)!==JSON.stringify([0,87,80,6,1,0,0,...Array(8).fill(0)])||
    JSON.stringify(loss)!==JSON.stringify([0,89,82,6,1,0,0,...Array(8).fill(0)])||
    family.slice(0,6).some(x=>x.degenerate||x.equalReferences.length||x.complementReferences.length)||
    family.slice(6).some(x=>!x.degenerate))
  throw Error('alphabetic source evidence drift');
 const selected=[1,2,3,4],cap=100;
 const {audit,records,scalarRowChecks}=verifyQuadraticPairRowsV410(ref,masks,counts,residual,values,selected,cap);
 const gateFamily=records.map(({uniformErrorCeiling,...r})=>({optimalTreeCount:uniformErrorCeiling,...r}));
 if(audit.atoms!==99509||audit.residualAtoms!==409||audit.residualMembers!==900||
    audit.referenceCount!==98||audit.family.some((r,L)=>r.K!==counts[L]||r.globalMinErrors!==loss[L])||
    audit.family.some((r,L)=>!selected.includes(L)&&(r.positiveReferences||r.qualifying.length))||
    scalarRowChecks!==392||before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
  throw Error('alphabetic frozen family gate drift');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'optimal alphabetic tree multiplicity frozen combination gate, exact pair ledger',
  source:'f6dcb6135a3df4f4106f5461be1fd50633fb047f',referenceCount:98,defaultCount:87,atoms:99509,residualAtoms:409,residualMembers:900,
  cap,excludedLabels:[5,6,7,8,9,10,11,12,13,14],pairChecks:392,scalarRowChecks,family:gateFamily,priorFingerprintsUnchanged:true,
  decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));

 /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
  * Sole task: remaining frozen entry checks for multiplicity four.
  * Source cff9427d14e488565b5ea0d7e0b966f44ae62444: 8 PR + 1 push
  * workflows successful; static run 47947118211, Windows job
  * 147075373438, Ubuntu job 147075374538, exact equality of 392 rows.
  * All 391 negative rows preserved in the source-bound JSON ledger.
  * Independent arithmetic reconciliation of every row and summary.
  * Reuse unchanged entry helpers; no new historical input or registration.
  * Isolated recursive tree enumeration vs interval DP: 100000 exact
  * comparisons of cost and multiplicity, 14 legal shapes, same census.
  */
 {
  const id='alphabetic-tree-multiplicity-four-audit',K=480,expectedSha=expected[4];
  const target=masks[4],row=gateFamily.find(r=>r.optimalTreeCount===4);
  const fixed=[{id:'V410_002',both:44,onlyTarget:436,onlyReference:37396,minErrors:1}];
  if(!row||row.K!==K||row.globalMinErrors!==1||row.capacityAndMarginals!==25||
     row.positiveReferences!==63||JSON.stringify(row.qualifying)!==JSON.stringify(fixed)||
     gateFamily.reduce((s,r)=>s+r.qualifying.length,0)!==1||
     digest(target)!==expectedSha||expectedSha!=='0efdd25557132b16fe1be157379c72ec6a03b90174cbc39a748c9e70b40d2f63')
    throw Error('alphabetic multiplicity four frozen entry scope');
  // Independent recursive tree construction, not the dyadic tiling oracle.
  function depthShapes(n){
   if(n===1)return [[0]];
   const out=[];
   for(let k=1;k<n;k++)for(const a of depthShapes(k))for(const b of depthShapes(n-k))
    out.push([...a,...b].map(x=>x+1));
   return out;
  }
  const shapes=depthShapes(5);
  if(shapes.length!==14||new Set(shapes.map(x=>x.join(','))).size!==14)
   throw Error('alphabetic recursive shape count');
  for(let n=0;n<N;n++){
   const w=Array.from(String(n).padStart(5,'0'),x=>Number(x)+1);
   const costs=shapes.map(t=>t.reduce((s,d,i)=>s+d*w[i],0));
   const best=Math.min(...costs),m=costs.filter(x=>x===best).length;
   const q=alphabeticTreeOptV410(w);
   if(q[0]!==best||q[1]!==m||m!==values[n]||Boolean((target[n>>3]>>(n&7))&1)!==(m===4))
    throw Error('alphabetic recursive oracle disagreement');
  }
  const expanded=cycle23Audit(ref,{mask:target,K});
  const c=conditionalNovelty(ref,target,N,cap);
  const positive=c.qualifying.filter(r=>r.minErrors>0)
   .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
  if(expanded.referenceCount!==98||expanded.atoms!==99509||expanded.minErrors!==1||
     expanded.splitAtoms!==1||expanded.aliases.length||expanded.complements.length||
     c.targetMinErrors!==1||c.qualified!==25||c.strictNew!==1||
     expanded.nonemptyAtMost100.length!==25||JSON.stringify(positive)!==JSON.stringify(fixed))
   throw Error('alphabetic multiplicity four structural parity');
  const capacities=ref.map(r=>residual.reduce((s,g)=>s+
    (((r.mask[g[0]>>3]>>(g[0]&7))&1)?Math.floor(g.length/2):0),0));
  const scratch=createRegistry(N),registered=scratch.register(id,target);
  if(registered.K!==K||registered.degenerate||registered.matches.length)
    throw Error('alphabetic multiplicity four isolated identity');
  const comparisons=expanded.pairs.map((p,i)=>{
   const l=row.ledger[i],x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
   if(!l||p.id!==before[i].id||p.id!==l.id||x.equal||x.complement||
      x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
      x.both+x.onlyA+x.onlyB+x.neither!==N||l.both!==p.both||
      l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference)
    throw Error('alphabetic registry pair parity');
   const q=c.qualifying.find(r=>r.id===p.id),H=capacities[i],S=p.both+p.onlyReference;
   const envelope=conditionalEnvelopeV410(N,S,K,H,cap);
   const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
   if(Boolean(q)!==eligible||l.minErrors>H||
      (q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
      q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||
      l.pass!==Boolean(q&&q.minErrors>0))
    throw Error('alphabetic capacity and disposition');
   return {id:p.id,both:p.both,onlyTarget:p.onlyTarget,onlyReference:p.onlyReference,
    neither:p.neither,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
    disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
      (p.both===0?'empty_intersection':p.both>cap?'over_cap':'non_strict_marginal')};
  });
  const replacement=boundedReplacement(ref,{id,mask:target},N);
  if(replacement.K!==K||replacement.referenceCount!==98||replacement.pairs!==4753||
     replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||
     replacement.zero.loss!==K)throw Error('alphabetic bounded replacement');
  const copy=scratch.get(id);copy[0]^=255;
  let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
  if(!duplicateRejected||digest(scratch.get(id))!==expectedSha||
     before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||
      x.sha!==digest(assetRegistry.get(x.id)))||
     ref.length!==98||hardRules.length!==87||scoreActual.namedRules!==87)
    throw Error('alphabetic registry isolation');
  console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
   task:'optimal alphabetic tree multiplicity four remaining entry audit',K,maskSha256:expectedSha,
   referenceCount:98,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
   minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
   qualifying:fixed,strictNew:c.strictNew,recursiveTreeChecks:N,replacement,comparisons,
   registryPairChecks:comparisons.length,duplicateRejected,priorFingerprintsUnchanged:true,
   decision:'research-only; entry audit CI pending; no registration'}));

  /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
   * Sole task: opt-in package of frozen multiplicity four.
   * Source 35a398eb6b38236352ace70f5039a1e87c6719c0: 8 PR + 1 push workflows successful.
   * Run 47956430177, Ubuntu 147107453348, Windows 147107453898:
   * full remaining entry outputs identical, 98 comparisons, 4753
   * two-rule replacements, minimum replacement loss 380, one split atom.
   * Isolated package checks: 100000, 14 shapes, reflection, 9 invalid inputs.
   * No new historical inputs or default execution changes.
   */
  {
   const entry=assetManifest[11],assetId=alphabeticFourAsset.id;
   const tested=testAlphabeticFourAsset(alphabeticFourKeep,compileAlphabeticFourMask);
   const mask=compileAlphabeticFourMask();
   if(!entry||Object.entries(alphabeticFourAsset).some(([k,v])=>entry[k]!==v)||
      entry.module!=="alphabetic_tree_multiplicity_four_asset_v410_040.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
      new Set(assetManifest.map(x=>x.id)).size!==14||tested.K!==K||tested.checks!==N||
      tested.shapeCount!==14||tested.rejected!==9||!tested.freshMask||digest(mask)!==expectedSha||
      !mask.every((v,i)=>v===target[i]))throw Error("alphabetic asset frozen parity");
   const registered=assetRegistry.register(assetId,mask);
   if(registered.K!==K||registered.degenerate||registered.matches.length)throw Error("alphabetic registered identity");
   const pairs=ref.map(r=>assetRegistry.pair(assetId,r.id));
   for(let i=0;i<pairs.length;i++){const x=pairs[i],y=comparisons[i];
    if(ref[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
       x.onlyB!==y.onlyReference||x.neither!==y.neither||
       x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error("alphabetic registered pair parity");}
   const research99=[...ref,{id:assetId,mask,family:alphabeticFourAsset.family}];
   if(research99.length!==99||new Set(research99.map(r=>r.id)).size!==99||pairs.length!==98||
      before.some((x,i)=>x.id!==research99[i].id||x.sha!==digest(research99[i].mask)||
       x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
    throw Error("alphabetic asset baseline drift");
   const fresh=assetRegistry.get(assetId);fresh[0]^=255;
   let duplicateRejected=false;try{assetRegistry.register(assetId,mask)}catch{duplicateRejected=true;}
   if(!duplicateRejected||digest(assetRegistry.get(assetId))!==expectedSha)throw Error("alphabetic asset ownership");
   console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId,version:alphabeticFourAsset.version,
    alphabeticAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:98,
    registeredResearchConfigurations:99,deltaPairs:pairs.length,priorFingerprintsUnchanged:true,
    duplicateRejected,scope:"research-only; no default execution or scoring change"}));

   /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
    * Sole task: fixed 3-adic multinomial valuation filtering family.
    * Parent 67725e6cc675ca1c0e78d6a00750ce50e2559c72: 8 PR and 1 push
    * associated workflows completed successfully. PR34 remains draft.
    * Goal: at least one nondegenerate, nonduplicate label splits a
    * remaining Boolean equivalence class of the frozen 99-rule scope.
    * Freeze p=3 and every attainable valuation, no historical input or
    * threshold fitting. Classical Legendre factorial valuation:
    * https://www.nerini.org/infotheorylib/docs/Mathlib/NumberTheory/Padics/PadicVal/Basic.html
    * For S=sum(d), e=v3(S!)-sum_i v3(d_i!). Each ternary column
    * contributes the integer carry multiplicity, not merely a carry flag.
    * Telescoping digit-sum identity proves equivalence; 0! = 1.
    * Distinct from modular polynomial root/sequence families, but scoped
    * name/definition search does not prove Boolean novelty or priority.
    * Independent Python exact factorial quotient, divide by 3 repeatedly:
    * 100000 labels, 9 frozen packed-mask SHA256s. Isolated JS floor-sum
    * vs column carry and reversal: 100000 each, identical census.
    * No new rule registration. Failure: zero split or duplicate/complement
    * is negative. Positive split only permits unchanged later pair gate.
    * Mission baseline: 2026-12-05 calibration, prior 2026-11-01 trace;
    * earliest complete original wording remains missing. PR11/13 draft,
    * Issue12 open, main unchanged; prior timeout and negative ledgers
    * retained. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
    * V3 isolated member construction, N1 limited reference, E1 static.
    * No external review, new historical coverage, or cost advantage.
    */
   {
    const domain=100000, ref=research99, L=9;
    const before=ref.map(r=>({id:r.id,sha:digest(r.mask)}));
    if(ref.length!==99||new Set(ref.map(r=>r.id)).size!==99||hardRules.length!==87)throw Error('ternary valuation frozen scope');
    const expectedCounts=[2566,9548,26750,27071,21392,7132,4875,630,36];
    const expectedSha=[
     'be990964927d5b537dd9a0199497f5c2727d2fdac6c07bdd0421017544e1d0e0',
     'aa2bf088661f9edfd4b876a47c2363a631445af69c3851ff06a9cc3b841a610e',
     '224e25999feef0a91f4796e5ea2d0c4d90e16c7b7e5f2e8349d7419a2670452b',
     'a2472e33363224a6972edfdfe83b05da6e30a9cfdce194079101e1b77e10eb6c',
     'fbc10d5b2cdfa58029358ac62e2b69c0700604929ad5eee5c810934172457da7',
     '155dfc2ceaef7f7f31651e434d01f572f713473033c120103a3656f2b528df52',
     '4809540b874daa5a3c166fbe6921ef53f061130530c01b69be521b04e1969c0c',
     '58456fb80c77ac664471262e0566c8e69966642cbb830c8b870ef935117caec6',
     'af3cb60b4a9bdb5742ec9a884df5b08548f1e91346541386ead85078952d1dd8'];
    function valuation3(ds){const sum=ds.reduce((s,d)=>s+d,0);let e=0;for(let q=3;q<=sum;q*=3)e+=Math.floor(sum/q)-ds.reduce((s,d)=>s+Math.floor(d/q),0);return e}
    function carry3(ds){let x=ds.slice(),carry=0,total=0;while(carry||x.some(Boolean)){let s=carry;for(let i=0;i<x.length;i++){s+=x[i]%3;x[i]=Math.floor(x[i]/3)}carry=Math.floor(s/3);total+=carry}return total}
    const counts=Array(L).fill(0),values=new Uint8Array(domain),masks=Array.from({length:L},()=>new Uint8Array(domain/8));
    for(let n=0;n<domain;n++){
     const ds=Array.from(String(n).padStart(5,'0'),Number),v=valuation3(ds);
     if(v!==carry3(ds)||v!==valuation3(ds.slice().reverse())||!Number.isInteger(v)||v<0||v>=L)throw Error('ternary valuation member oracle');
     counts[v]++;values[n]=v;masks[v][n>>3]|=1<<(n&7);
    }
    if(JSON.stringify(counts)!==JSON.stringify(expectedCounts)||masks.some((m,i)=>digest(m)!==expectedSha[i]))throw Error('ternary valuation frozen census');
    // Existing two-implementation partition verifier; residual groups only.
    const p=partitionForWitness(ref,domain),split=Array(L).fill(0),loss=Array(L).fill(0);
    const split2=Array(L).fill(0),loss2=Array(L).fill(0);
    for(const g of p.groups){
     const hist=Array(L).fill(0);for(const n of g)hist[values[n]]++;
     for(let i=0;i<L;i++){
      const c=hist[i];if(c>0&&c<g.length)split[i]++;
      loss[i]+=Math.min(c,g.length-c);
      let b=0;for(const n of g)b+=(masks[i][n>>3]>>(n&7))&1;
      if(b>0&&b<g.length)split2[i]++;loss2[i]+=Math.min(b,g.length-b);
     }
    }
    if(JSON.stringify(split)!==JSON.stringify(split2)||JSON.stringify(loss)!==JSON.stringify(loss2)||before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))throw Error('ternary valuation structural parity');
    const family=counts.map((K,i)=>({valuation:i,K,maskSha256:digest(masks[i]),splitAtoms:split[i],globalMinErrors:loss[i],degenerate:K===0||K===domain,
     equalReferences:ref.filter(r=>masks[i].every((v,j)=>v===r.mask[j])).map(r=>r.id),
     complementReferences:ref.filter(r=>masks[i].every((v,j)=>(v^255)===r.mask[j])).map(r=>r.id)}));
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'3-adic multinomial valuation filtering family',
     source:'67725e6cc675ca1c0e78d6a00750ce50e2559c72',referenceCount:99,defaultCount:87,
     fullMemberChecks:domain,reversalChecks:domain,atoms:p.atoms,residualAtoms:p.groups.length,residualMembers:p.members,
     family,priorFingerprintsUnchanged:true,decision:family.some(x=>!x.degenerate&&x.splitAtoms>0&&!x.equalReferences.length&&!x.complementReferences.length)?
     'static discovery only; frozen combination gate required after CI':'archive negative; no registration'}));
    /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
     * Sole task: frozen 792-row combination gate for the 3-adic family.
     * Source ea7697a17b95bead1051a2e28cf9cc32c6ba1e78: 8 PR and 1 push
     * workflows successful after isolated retry; static run 47988789183,
     * Windows job 147215666589 and Ubuntu job 147215667035 identical family
     * JSON. Retry run 47988789207: both jobs successful.
     * Freeze labels 0..7 (positive independent split); label 8 remains
     * negative (zero split). Hypothesis: at least one of 792 intersections
     * satisfies the unchanged positive conditional loss, nonempty <=100,
     * and strict two-sided marginal conditions. Otherwise retain all negatives.
     * Exact existing packed/scalar/family verifier reused unmodified.
     * Independently ran that retrieved verifier on every 4-member binary
     * pattern of two references and a two-label partition, caps 1..4:
     * 16384 fixtures, 65536 rows, exhaustive Boolean-function oracle agreement.
     * No new historical inputs or changes to the registry, gate or defaults.
     */
    if(p.atoms!==99510||p.groups.length!==408||p.members!==898||
       JSON.stringify(split)!=='[3,38,93,167,129,52,38,6,0]'||
       JSON.stringify(loss)!=='[3,38,94,175,134,54,39,6,0]'||
       family.some(x=>x.degenerate||x.equalReferences.length||x.complementReferences.length))
     throw Error('ternary valuation frozen source evidence drift');
    const selected=[0,1,2,3,4,5,6,7],cap=100;
    const {audit,records,scalarRowChecks}=verifyQuadraticPairRowsV410(ref,masks,counts,p.groups,values,selected,cap);
    const gateFamily=records.map(({uniformErrorCeiling,...r})=>({valuation:uniformErrorCeiling,...r}));
    if(audit.domain!==domain||audit.atoms!==p.atoms||audit.residualAtoms!==p.groups.length||
       audit.residualMembers!==p.members||audit.referenceCount!==99||audit.family.length!==L||
       audit.family.some((r,i)=>r.K!==counts[i]||r.globalMinErrors!==loss[i])||
       audit.family.some((r,i)=>!selected.includes(i)&&(r.positiveReferences||r.qualifying.length))||
       gateFamily.length!==8||scalarRowChecks!==792||
       before.some((x,i)=>x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id))))
     throw Error('ternary valuation frozen combination gate drift');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
     task:'3-adic multinomial valuation frozen combination gate, exact pair ledger',
     source:'ea7697a17b95bead1051a2e28cf9cc32c6ba1e78',referenceCount:99,defaultCount:87,
     atoms:p.atoms,residualAtoms:p.groups.length,residualMembers:p.members,cap,
     excludedLabels:[8],excludedStaticRows:[family[8]],pairChecks:792,scalarRowChecks,
     family:gateFamily,priorFingerprintsUnchanged:true,
     decision:gateFamily.some(x=>x.qualifying.length)?'remaining entry checks required; no registration':'archive negative; no registration'}));
    /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
     * Sole task: remaining frozen entry checks for ternary valuation 7.
     * Source ledger 4bc6c5c03da0d71d9a501c6a2b07b8eb46baa0f9:
     * 8 PR + 1 push workflows completed successfully.
     * Independent exact factorial quotient vs floor-sum: 100000 checks,
     * nine census counts reproduced; 792 archived row dispositions checked.
     * Reuse unchanged entry audit helpers. No registration or historical input.
     */
    {
     const N=domain,id='ternary-valuation-seven-audit',K=630,expected=expectedSha[7];
     const target=masks[7],row=gateFamily.find(r=>r.valuation===7);
     const fixed=[
      {id:'legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10',both:38,onlyTarget:592,onlyReference:9962,minErrors:1},
      {id:'V410_001',both:90,onlyTarget:540,onlyReference:3960,minErrors:2}
     ];
     if(!row||row.K!==K||row.globalMinErrors!==6||row.capacityAndMarginals!==14||
        row.positiveReferences!==72||JSON.stringify(row.qualifying)!==JSON.stringify(fixed)||
        gateFamily.reduce((s,r)=>s+r.qualifying.length,0)!==2||
        digest(target)!==expected||expected!=='58456fb80c77ac664471262e0566c8e69966642cbb830c8b870ef935117caec6')
      throw Error('ternary seven frozen entry scope');
     const fact=[1n];for(let i=1;i<=45;i++)fact.push(fact[i-1]*BigInt(i));
     for(let n=0;n<N;n++){
      const ds=Array.from(String(n).padStart(5,'0'),Number),sum=ds.reduce((s,d)=>s+d,0);
      const denominator=ds.reduce((s,d)=>s*fact[d],1n);
      if(fact[sum]%denominator!==0n)throw Error('ternary factorial integrality');
      let q=fact[sum]/denominator,v=0;
      while(q%3n===0n){q/=3n;v++}
      if(v!==values[n]||Boolean((target[n>>3]>>(n&7))&1)!==(v===7))
       throw Error('ternary factorial oracle disagreement');
     }
     const expanded=cycle23Audit(ref,{mask:target,K}), c=conditionalNovelty(ref,target,N,cap);
     const positive=c.qualifying.filter(r=>r.minErrors>0)
      .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
     if(expanded.referenceCount!==99||expanded.atoms!==99510||expanded.minErrors!==6||
        expanded.splitAtoms!==6||expanded.aliases.length||expanded.complements.length||
        c.targetMinErrors!==6||c.qualified!==14||c.strictNew!==2||
        expanded.nonemptyAtMost100.length!==14||JSON.stringify(positive)!==JSON.stringify(fixed))
      throw Error('ternary seven structural parity');
     const capacities=ref.map(r=>p.groups.reduce((s,g)=>s+
      (((r.mask[g[0]>>3]>>(g[0]&7))&1)?Math.floor(g.length/2):0),0));
     const scratch=createRegistry(N),registered=scratch.register(id,target);
     if(registered.K!==K||registered.degenerate||registered.matches.length)
      throw Error('ternary seven isolated identity');
     const comparisons=expanded.pairs.map((pair,i)=>{
      const l=row.ledger[i],x=scratch.compare(scratch.get(id),assetRegistry.get(pair.id));
      if(!l||pair.id!==before[i].id||pair.id!==l.id||x.equal||x.complement||
         x.both!==pair.both||x.onlyA!==pair.onlyTarget||x.onlyB!==pair.onlyReference||x.neither!==pair.neither||
         x.both+x.onlyA+x.onlyB+x.neither!==N||l.both!==pair.both||
         l.onlyTarget!==pair.onlyTarget||l.onlyReference!==pair.onlyReference)
       throw Error('ternary seven registry pair parity');
      const q=c.qualifying.find(r=>r.id===pair.id),H=capacities[i],S=pair.both+pair.onlyReference;
      const envelope=conditionalEnvelopeV410(N,S,K,H,cap);
      const eligible=pair.both>0&&pair.both<=cap&&pair.onlyTarget>0&&pair.onlyReference>0;
      if(Boolean(q)!==eligible||l.minErrors>H||
         (q&&(!envelope.feasible||pair.both<envelope.lo||pair.both>envelope.hi||
         q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||
         l.pass!==Boolean(q&&q.minErrors>0))
       throw Error('ternary seven capacity and disposition');
      return {id:pair.id,both:pair.both,onlyTarget:pair.onlyTarget,onlyReference:pair.onlyReference,
       neither:pair.neither,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
       disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
        (pair.both===0?'empty_intersection':pair.both>cap?'over_cap':'non_strict_marginal')};
     });
     const replacement=boundedReplacement(ref,{id,mask:target},N);
     if(replacement.K!==K||replacement.referenceCount!==99||replacement.pairs!==4851||
        replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||
        replacement.zero.loss!==K)throw Error('ternary seven bounded replacement');
     const copy=scratch.get(id);copy[0]^=255;
     let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
     if(!duplicateRejected||digest(scratch.get(id))!==expected||
        before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||
         x.sha!==digest(assetRegistry.get(x.id)))||
        ref.length!==99||hardRules.length!==87||scoreActual.namedRules!==87)
      throw Error('ternary seven registry isolation');
     console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
      task:'3-adic multinomial valuation seven remaining entry audit',K,maskSha256:expected,
      referenceCount:99,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
      minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
      qualifying:fixed,strictNew:c.strictNew,factorialOracleChecks:N,replacement,comparisons,
      registryPairChecks:comparisons.length,duplicateRejected,priorFingerprintsUnchanged:true,
      decision:'research-only; entry audit CI pending; no registration'}));
     /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
      * Source 30861d44caf710cb504db55c0aef550974e990bf: 8 PR + 1 push workflows successful.
      * Dual-platform static run 48021588997: exact identical entry results,
      * 99 comparisons, 4851 two-rule replacements, 6 split atoms.
      * Isolated package checks: 100000 members, reflection, 9 invalid inputs.
      * Only frozen valuation seven; no historical input or default changes.
      */
     {
      const entry=assetManifest[12],assetId=ternarySevenAsset.id;
      const tested=testTernarySevenAsset(ternarySevenKeep,compileTernarySevenMask);
      const mask=compileTernarySevenMask();
      if(!entry||Object.entries(ternarySevenAsset).some(([k,v])=>entry[k]!==v)||
         entry.module!=="ternary_multinomial_valuation_seven_asset_v410_041.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
         new Set(assetManifest.map(x=>x.id)).size!==14||tested.K!==K||tested.checks!==N||
         tested.rejected!==9||!tested.freshMask||digest(mask)!==expected||
         !mask.every((v,i)=>v===target[i]))throw Error("ternary seven asset frozen parity");
      const registered=assetRegistry.register(assetId,mask);
      if(registered.K!==K||registered.degenerate||registered.matches.length)throw Error("ternary seven registered identity");
      const pairs=ref.map(r=>assetRegistry.pair(assetId,r.id));
      for(let i=0;i<pairs.length;i++){const x=pairs[i],y=comparisons[i];
       if(ref[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
          x.onlyB!==y.onlyReference||x.neither!==y.neither||
          x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error("ternary seven registered pair parity");}
      const research100=[...ref,{id:assetId,mask,family:ternarySevenAsset.family}];
      if(research100.length!==100||new Set(research100.map(r=>r.id)).size!==100||pairs.length!==99||
         before.some((x,i)=>x.id!==research100[i].id||x.sha!==digest(research100[i].mask)||
          x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
       throw Error("ternary seven baseline drift");
      const fresh=assetRegistry.get(assetId);fresh[0]^=255;
      let rejectedDuplicate=false;try{assetRegistry.register(assetId,mask)}catch{rejectedDuplicate=true;}
      if(!rejectedDuplicate||digest(assetRegistry.get(assetId))!==expected)throw Error("ternary seven asset ownership");
      console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId,version:ternarySevenAsset.version,
       ternaryAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:99,
       registeredResearchConfigurations:100,deltaPairs:pairs.length,priorFingerprintsUnchanged:true,
       duplicateRejected:rejectedDuplicate,scope:"research-only; no default execution or scoring change"}));
      /* 2026-12-08 / PL5-R1,R2 / INTERNAL/AI_AUTHORED
       * Single task: discover exact linear-extension count filtering family.
       * Freeze poset i<j and d[i]<=d[j] on five distinct positions.
       * All integer counts 1..120 considered; no parameter search.
       * Classical downset DP and independent inversion-permutation enumeration.
       * Kangas et al., IJCAI 2016, pp.603-608, https://ijcai.org/proceedings/2016/92
       * Existing RSK uses shape, not count of total orders; no priority claim.
       * Hypothesis: at least one nonconstant class splits a remaining atom of
       * the 100-rule partition without being equal/complement to any reference.
       * Zero split and empty labels retained; no combination gate in this round.
       * Source receipt 066d2eb342316fe13f03f0361773f1a863bcecc3, 9/9 CI success.
       */
      {
       function positionalOrderCensusV410(){
 const N=100000,edges=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
 // Independent exhaustive permutation oracle, using forbidden inversion masks.
 const inversions=[];
 function perm(a,rest){
  if(!rest.length){
   const loc=Array(5);a.forEach((v,k)=>loc[v]=k);
   let m=0;for(let e=0;e<10;e++){const [i,j]=edges[e];if(loc[i]>loc[j])m|=1<<e}
   inversions.push(m);return;
  }
  for(let i=0;i<rest.length;i++)perm([...a,rest[i]],rest.filter((_,j)=>j!==i));
 }
 perm([],[0,1,2,3,4]);
 if(inversions.length!==120||new Set(inversions).size!==120)throw Error("positional order permutation oracle");
 const lookup=Uint8Array.from({length:1024},(_,m)=>inversions.reduce((c,b)=>c+Number(!(b&m)),0));
 const values=new Uint8Array(N),counts=new Uint32Array(121);
 for(let n=0;n<N;n++){
  const ds=Array.from(String(n).padStart(5,"0"),Number),pred=new Uint8Array(5);
  for(let j=1;j<5;j++)for(let i=0;i<j;i++)if(ds[i]<=ds[j])pred[j]|=1<<i;
  const ways=new Uint8Array(32);ways[0]=1;
  for(let s=0;s<32;s++)for(let j=0;j<5;j++)if(!(s&(1<<j))&&(pred[j]&s)===pred[j])ways[s|(1<<j)]+=ways[s];
  let rel=0;for(let e=0;e<10;e++){const [i,j]=edges[e];if(ds[i]<=ds[j])rel|=1<<e}
  const k=ways[31];if(k<1||k>120||k!==lookup[rel])throw Error("positional order count disagreement");
  values[n]=k;counts[k]++;
 }
 for(let n=0;n<N;n++){
  const dual=99999-Number(String(n).padStart(5,"0").split("").reverse().join(""));
  if(values[n]!==values[dual])throw Error("positional order dual disagreement");
 }
 if(counts[1]!==2002||counts[120]!==252||values[0]!==1||values[1234]!==1||values[98765]!==120||values[10234]!==2||counts.reduce((a,b)=>a+b,0)!==N)throw Error("positional order control");
 const labels=Array.from({length:120},(_,i)=>i+1).filter(k=>counts[k]>0);
 return {values,counts:Array.from(counts),labels,checks:N,dualChecks:N,oraclePermutations:inversions.length};
}
       const z=positionalOrderCensusV410(),N=100000,refs=research100;
       const frozen=[[1,2002],[2,5148],[3,7722],[4,7524],[5,6732],[6,8118],[7,4158],[8,7920],[9,4158],[10,7326],[11,1584],[12,5676],[14,2508],[15,6336],[16,1584],[18,2508],[20,6468],[24,924],[25,2508],[30,4224],[40,2772],[60,1848],[120,252]];
       if(JSON.stringify(z.labels.map(k=>[k,z.counts[k]]))!==JSON.stringify(frozen)||
          refs.length!==100||hardRules.length!==87||scoreActual.namedRules!==87)
        throw Error("positional order frozen scope");
       const beforeNew=refs.map(r=>({id:r.id,sha:digest(r.mask)}));
       const part=partitionForWitness(refs,N);
       const family=z.labels.map(k=>{
        const m=new Uint8Array(N/8);
        for(let n=0;n<N;n++)if(z.values[n]===k)m[n>>3]|=1<<(n&7);
        let splitAtoms=0,globalMinErrors=0,split2=0,loss2=0;
        for(const g of part.groups){
         let c=0,b=0;for(const n of g){c+=Number(z.values[n]===k);b+=(m[n>>3]>>(n&7))&1}
         if(c>0&&c<g.length)splitAtoms++;
         if(b>0&&b<g.length)split2++;
         globalMinErrors+=Math.min(c,g.length-c);loss2+=Math.min(b,g.length-b);
        }
        if(splitAtoms!==split2||globalMinErrors!==loss2)throw Error("positional order split parity");
        const equalReferences=refs.filter(r=>m.every((v,j)=>v===r.mask[j])).map(r=>r.id);
        const complementReferences=refs.filter(r=>m.every((v,j)=>(v^255)===r.mask[j])).map(r=>r.id);
        return {extensionCount:k,K:z.counts[k],maskSha256:digest(m),splitAtoms,globalMinErrors,
         equalReferences,complementReferences,eligibleForPairGate:splitAtoms>0&&!equalReferences.length&&!complementReferences.length};
       });
       if(beforeNew.some((r,i)=>r.id!==refs[i].id||r.sha!==digest(refs[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))
        throw Error("positional order fingerprint drift");
       console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"positional partial-order linear-extension filtering family",
        source:"066d2eb342316fe13f03f0361773f1a863bcecc3",referenceCount:100,defaultCount:87,
        fullMemberChecks:z.checks,dualChecks:z.dualChecks,oraclePermutations:z.oraclePermutations,
        atoms:part.atoms,residualAtoms:part.groups.length,residualMembers:part.members,
        emptyLabels:Array.from({length:120},(_,i)=>i+1).filter(k=>!z.counts[k]),family,
        priorFingerprintsUnchanged:true,decision:family.some(r=>r.eligibleForPairGate)?
        "static discovery only; frozen combination gate required after CI":"archive negative; no registration"}));
       /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED
        * Sole task: frozen 2000-row positional-order combination gate.
        * Source 67c41caaeae4dab2118e272e419eefa68304a759: 9/9 workflows passed;
        * run 48052592221, jobs 147429841827/147429842487 identical.
        * Freeze 20 positive-split labels; retain 3 zero-split and 97 empty
        * labels. Hypothesis: at least one row satisfies the existing gate
        * (positive conditional loss, nonempty intersection <=100 and two
        * strict marginals). Otherwise archive every negative row.
        * Reuse unchanged packed/scalar/family verifier, compact label index
        * avoids scanning the 97 empty labels. Independent local permutation
        * oracle and compact bitmap checks on all 100000 members passed.
        */
       {
        const sourceFrozen=[[1,2002,"f48fb27e9cea3776f37556d4cd289ffb836916bf98f31ceb0c8d61c055ae4b6d",0,0,false],[2,5148,"ba91b22b11560916ab3d16789f232386aa641f8016536fbb70c8109d844a214b",30,30,true],[3,7722,"82450f9779f863a16337d138fdd3571c0bf5ef9e8c8ae5e4b064c911d07ff688",65,65,true],[4,7524,"0b02d088e22c80c4f7136db7f98986bac2ff84868c86f84052cb471d12298886",40,41,true],[5,6732,"fdc8a3dfa553b7385c57a6266d1496e065de1a8db6c7675a099e2f5be9b289cc",46,46,true],[6,8118,"85db720fd462facad98a8302321f5388ec1f6fbf157afec3688f924735bf2ad5",68,68,true],[7,4158,"c0aa50164f1e0610ce8ac00503ae35ff33e0d84140fe45a1f8238de3044769ae",45,45,true],[8,7920,"46ff07c772f089753a232ba89d27ce15c78bddfee51a60a568752b4939ddeb10",50,51,true],[9,4158,"494debd4b67b79bd9adb8716ae40997c4c8b1efec98a3f42d790e501174d842f",32,33,true],[10,7326,"3d1862972078ba48cfe524a2a22fb375f3ac8d47a27f78a5b2013dea7ccfdd41",54,55,true],[11,1584,"a769fbd59e0f4756bdaf0c1b5b948f76f1c73626ad04ae6e7eb448281b3c95fd",16,16,true],[12,5676,"81af6ef4dcaef8d8cdaabbb636f499f74f385698ea6bea0ae08064183cef6842",28,28,true],[14,2508,"c45e28201eaabb53b36f81fff93adfc4a273c87f45f6969f7e0aa38e2124f0d5",20,20,true],[15,6336,"a0e7d48fdac3f8014a48d6c30d5cfaeb847c3d36d661c91d3f77361f8d0d3c61",60,61,true],[16,1584,"c0f5bd45b6ab4152f00fc0d79269b06282284c81ad4149cfc2ce50de4c67d95c",11,12,true],[18,2508,"1303323bf8f3daad6ad42ad54e6f23ae4d4919ee66e5d46d86414bfa691550f5",12,13,true],[20,6468,"db54650086969f0be15f75c52f66b97e489d2bb0f20c5ccafa1ab09006adb270",56,57,true],[24,924,"7c45f5e84fe45d9e6e73ab05af7d474ddef9b319b76fe0387a6d54b2bb5134c5",0,0,false],[25,2508,"e28a32d75577e9d1608fd8cfefe8314a1ecf9558c5816117e0271f0503d1fa7f",17,17,true],[30,4224,"0a7ff28819dfa7ffec23548469a1315f18a87d94227ebe3962862d2898a23a73",35,35,true],[40,2772,"a36280b0a7e28d244fc9357a6de87a35a09d8b6635efcb8a34445cc2d16bef12",21,21,true],[60,1848,"4fe022a61ff3a447878a24c756c62b34006cafb6fc731f54d13a6e51b9369210",8,8,true],[120,252,"f821dda9bded4475846ad2c472b757520dff494e502453a8a5c99aadaf3c6e25",0,0,false]];
        const actual=family.map(x=>[x.extensionCount,x.K,x.maskSha256,x.splitAtoms,x.globalMinErrors,x.eligibleForPairGate]);
        if(JSON.stringify(actual)!==JSON.stringify(sourceFrozen)||part.atoms!==99516||
           part.groups.length!==402||part.members!==886||
           family.some(x=>x.equalReferences.length||x.complementReferences.length))
         throw Error("positional order frozen source drift");
        const labels=sourceFrozen.map(x=>x[0]),index=new Map(labels.map((k,i)=>[k,i]));
        const chosen=[2,3,4,5,6,7,8,9,10,11,12,14,15,16,18,20,25,30,40,60],selected=chosen.map(k=>index.get(k)),cap=100;
        const counts=labels.map(()=>0),values=new Uint8Array(N),
         masks=labels.map(()=>new Uint8Array(N/8));
        for(let n=0;n<N;n++){
         const i=index.get(z.values[n]);
         if(i===undefined)throw Error("positional order compact label");
         values[n]=i;counts[i]++;masks[i][n>>3]|=1<<(n&7);
        }
        if(counts.some((c,i)=>c!==sourceFrozen[i][1]||digest(masks[i])!==sourceFrozen[i][2]))
         throw Error("positional order compact census");
        const {audit,records,scalarRowChecks}=verifyQuadraticPairRowsV410(refs,masks,counts,part.groups,values,selected,cap);
        const gateFamily=records.map(({uniformErrorCeiling,...r})=>({extensionCount:labels[uniformErrorCeiling],...r}));
        if(audit.domain!==N||audit.referenceCount!==100||audit.atoms!==part.atoms||
           audit.residualAtoms!==part.groups.length||audit.residualMembers!==part.members||
           audit.family.length!==labels.length||audit.family.some((r,i)=>r.K!==counts[i]||r.globalMinErrors!==sourceFrozen[i][4])||
           audit.family.some((r,i)=>!selected.includes(i)&&(r.positiveReferences||r.qualifying.length))||
           gateFamily.length!==20||scalarRowChecks!==2000||
           beforeNew.some((r,i)=>r.id!==refs[i].id||r.sha!==digest(refs[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
           refs.length!==100||hardRules.length!==87||scoreActual.namedRules!==87)
         throw Error("positional order frozen gate drift");
        console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
         task:"positional partial-order linear-extension frozen combination gate, exact pair ledger",
         source:"67c41caaeae4dab2118e272e419eefa68304a759",referenceCount:100,defaultCount:87,
         atoms:part.atoms,residualAtoms:part.groups.length,residualMembers:part.members,cap,
         excludedLabels:family.filter(x=>!x.eligibleForPairGate).map(x=>x.extensionCount),
         excludedStaticRows:family.filter(x=>!x.eligibleForPairGate),
         emptyLabels:Array.from({length:120},(_,i)=>i+1).filter(k=>!z.counts[k]),
         pairChecks:2000,scalarRowChecks,family:gateFamily,priorFingerprintsUnchanged:true,
         decision:gateFamily.some(x=>x.qualifying.length)?"remaining entry checks required; no registration":"archive negative; no registration"}));

        /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED.
         * Sole task: remaining frozen entry checks for counts 4 and 8.
         * Source ee943048f2711ed65877158d1d368d69bf680cf0, 9/9 CI success.
         * Isolated insertion recursion versus downset DP, all 100000 members,
         * and independent exact factorial quotient intersections 60/40 passed.
         * Preserve 1998 negative rows. No registration or historical input.
         */
        {
         function insertionCount(d){
          let ways=0;
          function walk(order,j){
           if(j===5){ways++;return;}
           let start=0;
           for(let t=0;t<order.length;t++)if(d[order[t]]<=d[j])start=t+1;
           for(let k=start;k<=order.length;k++)walk([...order.slice(0,k),j,...order.slice(k)],j+1);
          }
          walk([],0);return ways;
         }
         const specs=[
          {label:4,K:7524,split:40,loss:41,eligible:14,positive:80,both:60,sha:"0b02d088e22c80c4f7136db7f98986bac2ff84868c86f84052cb471d12298886"},
          {label:8,K:7920,split:50,loss:51,eligible:11,positive:83,both:40,sha:"46ff07c772f089753a232ba89d27ce15c78bddfee51a60a568752b4939ddeb10"}
         ];
         const oracle=new Uint8Array(N);
         for(let n=0;n<N;n++){
          oracle[n]=insertionCount(Array.from(String(n).padStart(5,"0"),Number));
          if(oracle[n]!==z.values[n])throw Error("positional entry insertion disagreement");
         }
         const caps=refs.map(r=>part.groups.reduce((s,g)=>s+(((r.mask[g[0]>>3]>>(g[0]&7))&1)?Math.floor(g.length/2):0),0));
         const scratch=createRegistry(N),results=[];
         for(const f of specs){
          const id="positional-order-count-"+f.label+"-audit",target=masks[index.get(f.label)];
          const a=gateFamily.find(r=>r.extensionCount===f.label);
          const fixed=[{id:"V410_041",both:f.both,onlyTarget:f.K-f.both,onlyReference:630-f.both,minErrors:1}];
          if(!a||a.K!==f.K||a.globalMinErrors!==f.loss||a.capacityAndMarginals!==f.eligible||
             a.positiveReferences!==f.positive||JSON.stringify(a.qualifying)!==JSON.stringify(fixed)||
             digest(target)!==f.sha||gateFamily.reduce((s,r)=>s+r.qualifying.length,0)!==2)
           throw Error("positional entry frozen scope");
          let count=0;
          for(let n=0;n<N;n++){
           const b=(target[n>>3]>>(n&7))&1;
           if(b!==Number(oracle[n]===f.label))throw Error("positional entry bitmap oracle");
           count+=b;
          }
          const e=cycle23Audit(refs,{mask:target,K:f.K}),c=conditionalNovelty(refs,target,N,cap);
          const positive=c.qualifying.filter(r=>r.minErrors>0).map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
          if(count!==f.K||e.referenceCount!==100||e.atoms!==99516||e.splitAtoms!==f.split||
             e.minErrors!==f.loss||e.aliases.length||e.complements.length||c.targetMinErrors!==f.loss||
             c.qualified!==f.eligible||c.strictNew!==1||e.nonemptyAtMost100.length!==f.eligible||
             JSON.stringify(positive)!==JSON.stringify(fixed))throw Error("positional entry structural parity");
          const reg=scratch.register(id,target);
          if(reg.K!==f.K||reg.degenerate||reg.matches.length)throw Error("positional entry isolated identity");
          const comparisons=e.pairs.map((p,i)=>{
           const l=a.ledger[i],x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
           if(!l||p.id!==beforeNew[i].id||p.id!==l.id||x.equal||x.complement||
              x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
              p.both+p.onlyTarget+p.onlyReference+p.neither!==N||l.both!==p.both||
              l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference)throw Error("positional entry registry parity");
           const q=c.qualifying.find(r=>r.id===p.id),H=caps[i],S=p.both+p.onlyReference;
           const envelope=conditionalEnvelopeV410(N,S,f.K,H,cap);
           const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
           if(Boolean(q)!==eligible||l.minErrors>H||(q&&(!envelope.feasible||p.both<envelope.lo||
              p.both>envelope.hi||q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||
              l.pass!==Boolean(q&&q.minErrors>0))throw Error("positional entry envelope");
           return {...p,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
            disposition:eligible?(l.pass?"structural_pass":"zero_conditional_difference"):
             (p.both===0?"empty_intersection":p.both>cap?"over_cap":"non_strict_marginal")};
          });
          const replacement=boundedReplacement(refs,{id,mask:target},N);
          if(replacement.K!==f.K||replacement.referenceCount!==100||replacement.pairs!==4950||
             replacement.two.loss<e.minErrors||replacement.one.loss<replacement.two.loss||
             replacement.zero.loss!==f.K)throw Error("positional entry bounded replacement");
          const copy=scratch.get(id);copy[0]^=255;
          let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
          if(!duplicateRejected||digest(scratch.get(id))!==f.sha)throw Error("positional entry ownership");
          results.push({label:f.label,K:f.K,maskSha256:f.sha,atoms:e.atoms,splitAtoms:e.splitAtoms,
           minErrors:e.minErrors,aliases:e.aliases,complements:e.complements,qualifying:fixed,
           comparisons,replacement,duplicateRejected});
         }
         // Diagnostic only: exact residual loss after adding the other fixed class.
         const cross=specs.map(f=>{
          const other=specs.find(x=>x.label!==f.label),r=refs.find(x=>x.id==="V410_041");
          let minErrors=0,conditionalMinErrors=0;
          if(!r)throw Error("positional cross reference");
          for(const g of part.groups){
           const h=g.filter(n=>oracle[n]!==other.label);
           const k=h.reduce((s,n)=>s+Number(oracle[n]===f.label),0),loss=Math.min(k,h.length-k);
           minErrors+=loss;
           if((r.mask[g[0]>>3]>>(g[0]&7))&1)conditionalMinErrors+=loss;
          }
          if(minErrors>f.loss||conditionalMinErrors>1||conditionalMinErrors>minErrors)
           throw Error("positional cross monotonicity");
          return {label:f.label,conditionedOn:other.label,minErrors,conditionalMinErrors};
         });
         const pair=scratch.compare(scratch.get("positional-order-count-4-audit"),scratch.get("positional-order-count-8-audit"));
         if(pair.both!==0||pair.equal||pair.complement||pair.onlyA!==7524||pair.onlyB!==7920||
            pair.neither!==N-7524-7920||beforeNew.some((x,i)=>x.id!==refs[i].id||
             x.sha!==digest(refs[i].mask)||x.sha!==digest(assetRegistry.get(x.id)))||
            refs.length!==100||hardRules.length!==87||scoreActual.namedRules!==87)
          throw Error("positional entry cross isolation");
         console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
          task:"positional order counts four and eight remaining entry audit",referenceCount:100,
          defaultCount:87,insertionOracleChecks:N,bitmapChecks:2*N,registryPairChecks:200,
          boundedPairChecks:9900,negativeRowsPreserved:1998,results,cross,
          priorFingerprintsUnchanged:true,decision:"research-only; entry audit CI pending; no registration"}));
         /* 2026-12-08 / PL5-R1,R2,R5 / INTERNAL/AI_AUTHORED.
          * Source 505e17d85a414d5f8474b819aa4073a97f50eaf1: all nine workflows successful; static run 48085406145,
          * Ubuntu and Windows jobs 147544413457/147544414303 identical.
          * Both fixed labels pass separately but each loses its sole conditional
          * witness after the other enters. Choose eight by larger full-domain
          * Boolean residual loss (51 vs 41), not candidate count; no claim of
          * universal dominance. Four remains an alternative, not a second asset.
          * Frozen 1998 negative rows remain intact; no historical input.
          */
         {
          const expectedCross=[{label:4,conditionedOn:8,minErrors:35,conditionalMinErrors:0},
           {label:8,conditionedOn:4,minErrors:45,conditionalMinErrors:0}];
          if(JSON.stringify(cross)!==JSON.stringify(expectedCross)||
             results[1].minErrors<=results[0].minErrors)throw Error("positional selection evidence drift");
          const f=specs[1],auditResult=results[1],entry=assetManifest[13],assetId=positionalEightAsset.id;
          const tested=testPositionalEightAsset(positionalEightKeep,compilePositionalEightMask),mask=compilePositionalEightMask();
          if(!entry||Object.entries(positionalEightAsset).some(([k,v])=>entry[k]!==v)||
             entry.module!=="positional_order_count_eight_asset_v410_042.mjs"||entry.acceptance!=="REGISTERED_RESEARCH_CI_PENDING"||
             new Set(assetManifest.map(x=>x.id)).size!==14||tested.K!==f.K||tested.checks!==N||
             tested.dualChecks!==N||tested.rejected!==9||!tested.freshMask||digest(mask)!==f.sha||
             !mask.every((v,i)=>v===masks[index.get(8)][i]))throw Error("positional eight frozen asset parity");
          const registered=assetRegistry.register(assetId,mask);
          if(registered.K!==f.K||registered.degenerate||registered.matches.length)throw Error("positional eight registered identity");
          const pairs=refs.map(r=>assetRegistry.pair(assetId,r.id));
          for(let i=0;i<pairs.length;i++){const x=pairs[i],y=auditResult.comparisons[i];
           if(refs[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
              x.onlyB!==y.onlyReference||x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)
            throw Error("positional eight registered pair parity");}
          const research101=[...refs,{id:assetId,mask,family:positionalEightAsset.family}];
          if(research101.length!==101||new Set(research101.map(r=>r.id)).size!==101||pairs.length!==100||
             beforeNew.some((x,i)=>x.id!==research101[i].id||x.sha!==digest(research101[i].mask)||
              x.sha!==digest(assetRegistry.get(x.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
           throw Error("positional eight baseline drift");
          /* 2026-12-12 / PL5-R2/R5 / INTERNAL/AI_AUTHORED.
           * Sole task: full 101-rule frozen inventory redundancy certificate.
           * Gate: all 101 projected per-identity partitions agree with the
           * existing exact certificate in loss, split count, separated pairs,
           * and witness validity; every mask fingerprint remains unchanged.
           * Independent oracle uses compact byte strings, not BigInt neighbor
           * enumeration. 10.1M projected identity visits, at most 10.1M
           * neighbor checks, one projection map at a time; no runtime claim.
           * Isolated verification: 4096 exhaustive three-mask configurations,
           * actual frozen 12-mask reference agrees (1079 atoms), constructed
           * 101-mask full-domain agrees (32 atoms; one nonzero-loss rule).
           * Full actual 101-mask execution pending existing Ubuntu/Windows CI.
           * No history, default, registry, threshold or workflow changes.
           * Individual zero loss never licenses simultaneous removal.
           * Mission: 2026-12-01 calibration, earliest full wording missing.
           * 初心符合性审查: 符合; R2/R5 test integration, no new operator claim;
           * V3/N1/E1 isolated; full-library acceptance pending. No cross-project
           * novelty claim. Next sole task: compare complete dual-platform
           * output; keep all rules and negative evidence, no automatic pruning.
           */
          {
           const {auditRuleRedundancy}=await import('../../algorithms/single_rule_redundancy_certificate.mjs');
           function verifyFullInventory(rules,N,audit) {
            const bit=(m,n)=>(m[n>>3]>>(n&7))&1,m=rules.length;
            if(N<1||N>100000||m<1||m>101)throw Error("inventory scope");
            const got=audit(rules,N),keys=new Array(N),width=Math.ceil(m/8);
            for(let n=0;n<N;n++){
             const bytes=new Uint8Array(width);
             for(let j=0;j<m;j++)bytes[j>>3]|=bit(rules[j].mask,n)<<(j&7);
             keys[n]=String.fromCharCode(...bytes);
            }
            const rows=[];
            for(let j=0;j<m;j++){
             const cells=new Map(),b=j>>3,f=1<<(j&7);
             let K=0;
             for(let n=0;n<N;n++){
              const s=keys[n],v=Number(Boolean(s.charCodeAt(b)&f));
              const key=v?s.slice(0,b)+String.fromCharCode(s.charCodeAt(b)^f)+s.slice(b+1):s;
              const c=cells.get(key);
              if(c)c[v]++;else cells.set(key,v?[0,1]:[1,0]);
              K+=v;
             }
             let minErrors=0,splitAtoms=0,separatedPairs=0;
             for(const [x,y] of cells.values()){minErrors+=Math.min(x,y);splitAtoms+=Number(x>0&&y>0);separatedPairs+=x*y;}
             const row=got.rows[j];
             if(row.id!==rules[j].id||row.minErrors!==minErrors||row.splitAtoms!==splitAtoms||row.separatedPairs!==separatedPairs||Boolean(row.witness)!==Boolean(minErrors))throw Error("projection oracle mismatch "+row.id);
             if(row.witness){const [x,y]=row.witness;if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||x>=N||y<0||y>=N||bit(rules[j].mask,x)!==0||bit(rules[j].mask,y)!==1||rules.some((r,k)=>k!==j&&bit(r.mask,x)!==bit(r.mask,y)))throw Error("witness mismatch "+row.id);}
             rows.push({id:row.id,K,minErrors,splitAtoms,separatedPairs});
            }
            if(got.base!==N||got.atoms!==new Set(keys).size||got.readChecks!==N*m||got.neighborChecks>got.atoms*m)throw Error("scope mismatch");
            return {domain:N,ruleCount:m,atoms:got.atoms,readChecks:got.readChecks,neighborChecks:got.neighborChecks,oracleIdentityVisits:N*m,zeroLoss:rows.filter(x=>x.minErrors===0).map(x=>x.id),rows};
           }
           const fingerprints=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const redundancyReport=verifyFullInventory(research101,100000,auditRuleRedundancy);
           if(redundancyReport.ruleCount!==101||hardRules.length!==87||
             research101.some((r,i)=>r.id!==fingerprints[i].id||digest(r.mask)!==fingerprints[i].sha||
              digest(assetRegistry.get(r.id))!==fingerprints[i].sha))
             throw Error("full redundancy inventory isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"full frozen inventory single-rule redundancy",...redundancyReport,
            fingerprints,defaultCount:87,priorFingerprintsUnchanged:true,
            scope:"static certificate only; no rule removal"}));
          }
          /* 2026-12-12 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
           * Sole task: distinct subsequence cardinality prime filtering.
           * Fix the rule before evaluation: include the empty subsequence,
           * count distinct order-preserving words, keep iff the count is prime.
           * No label search, historical inputs, threshold tuning or registration.
           * Classical counting DP: Elzinga, Rahmann, Wang, TCS 409 (2008)
           * 394-404, https://doi.org/10.1016/j.tcs.2008.08.035.
           * Distinct from contiguous factorization or order-extension counts.
           * Scoped existing bridge search found no same subsequence predicate;
           * this is not exhaustive dedup or a mathematical priority claim.
           * Gate: full-domain two-method equality, no equal/complement mask,
           * positive loss relative to the frozen 101 rules; otherwise negative.
           * Isolated JS: 100000 DP vs subset enumeration, 100000 reversal,
           * 100000 relabel checks, 4096 exhaustive toy gate configurations.
           * Actual 101-rule gate is pending existing dual-platform CI.
           */
          {
           function distinctSubsequencePrimeDiscovery(){
 const primes=new Set([2,3,5,7,11,13,17,19,23,29,31]);
 function countDP(d){
  const dp=[1],last=Array(10).fill(-1);
  for(let i=0;i<d.length;i++){
   dp.push(2*dp[i]-(last[d[i]]<0?0:dp[last[d[i]]]));
   last[d[i]]=i;
  }
  return dp[d.length];
 }
 function countOracle(d){
  const seen=new Set();
  for(let m=0;m<(1<<d.length);m++){
   let word="";for(let j=0;j<d.length;j++)if(m&(1<<j))word+=String(d[j]);
   seen.add(word);
  }
  return seen.size;
 }
 function primeOracle(n){if(n<2)return false;for(let k=2;k*k<=n;k++)if(n%k===0)return false;return true}
 const N=100000,candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),hist=Array(33).fill(0);
 let K=0,checks=0,reverseChecks=0,relabelChecks=0;
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number),a=countDP(d),b=countOracle(d);
  if(a!==b||a<6||a>32)throw Error("subsequence count parity");
  if(countDP(d.slice().reverse())!==b)throw Error("subsequence reversal");
  if(countDP(d.map(x=>(x+1)%10))!==b)throw Error("subsequence relabel");
  const keep=primes.has(a),independent=primeOracle(b);
  if(keep!==independent)throw Error("subsequence prime parity");
  hist[a]++;oracleKeep[n]=Number(independent);
  if(keep){candidate[n>>3]|=1<<(n&7);K++}
  checks++;reverseChecks++;relabelChecks++;
 }
 if(countDP([0,0,0,0,0])!==6||countDP([0,1,2,3,4])!==32||hist.reduce((s,x)=>s+x,0)!==N)throw Error("subsequence boundary");
 return {candidate,oracleKeep,K,checks,reverseChecks,relabelChecks,hist};
}
           function distinctSubsequenceResidualGate(part,lastMask,refs,candidate,oracle,N){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const residual=[];let newSplits=0;
 for(const g of part.groups){
  const halves=[[],[]];for(const n of g)halves[bit(lastMask,n)].push(n);
  newSplits+=Number(halves[0].length>0&&halves[1].length>0);
  for(const h of halves)if(h.length>1)residual.push(h);
 }
 const atoms=part.atoms+newSplits,members=residual.reduce((s,g)=>s+g.length,0);
 if(members-residual.length!==N-atoms)throw Error("subsequence partition conservation");
 let K=0,splitAtoms=0,minErrors=0,separatedPairs=0;
 for(let n=0;n<N;n++){const b=bit(candidate,n);if(b!==oracle[n])throw Error("subsequence bitmap parity");K+=b;}
 const groupKeys=new Map();
 for(const g of residual){
  let k=0;for(const n of g){
   k+=bit(candidate,n);
   const key=refs.map(r=>bit(r.mask,n)).join("");
   const c=groupKeys.get(key)??[0,0];c[oracle[n]]++;groupKeys.set(key,c);
  }
  splitAtoms+=Number(k>0&&k<g.length);
  minErrors+=Math.min(k,g.length-k);separatedPairs+=k*(g.length-k);
 }
 let independentSplits=0,independentErrors=0,independentPairs=0;
 for(const [x,y] of groupKeys.values()){
  independentSplits+=Number(x>0&&y>0);independentErrors+=Math.min(x,y);independentPairs+=x*y;
 }
 if(groupKeys.size!==residual.length||splitAtoms!==independentSplits||minErrors!==independentErrors||separatedPairs!==independentPairs||minErrors>Math.min(K,N-K))throw Error("subsequence residual oracle");
 const equalReferences=refs.filter(r=>candidate.every((v,i)=>v===r.mask[i])).map(r=>r.id);
 const complementReferences=refs.filter(r=>candidate.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
 const eligible=K>0&&K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
 return {K,atoms,residualAtoms:residual.length,residualMembers:members,splitAtoms,minErrors,separatedPairs,equalReferences,complementReferences,eligibleForPairGate:eligible};
}

           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: bounded turnpike ambiguity filter, combined static and pair gate.
            * Fixed hypothesis: normalized six points with five gaps in 1..10,
            * identified under reflection; keep iff the distance multiset admits
            * more than one such orbit. No threshold search. Require positive
            * independent signature loss and at least one strict 1..100
            * frozen pair with positive conditional loss; retain every negative.
            * Classical turnpike reconstruction: Lemke, Skiena, Smith (1990),
            * https://archive.dimacs.rutgers.edu/TechnicalReports/abstracts/2002/2002-37.html
            * Bekir/Golomb 2007 DOI 10.1109/TIT.2007.899468 treats distinct distances;
            * this finite audit permits repeated distances and uses no classification theorem.
            * No mathematical priority claim. Scoped bridge source search found
            * no exact turnpike predicate; full cross-area dedup remains incomplete.
            * Reuse December 1/5 calibration; earliest full original charter missing.
            * Prior prefix-gap negative receipt retained; no history, registry,
            * default, cap, workflow or main changes. R3/R4 unmeasured.
            */
           {
function turnpikeProbeV410(){
 const N=100000, candidate=new Uint8Array(N/8), oracleKeep=new Uint8Array(N);
 const groups=new Map(), keys=new Array(N);
 const reverseId=n=>Number(String(n).padStart(5,'0').split('').reverse().join(''));
 const orbitId=n=>Math.min(n,reverseId(n));
 function gaps(n){return Array.from(String(n).padStart(5,'0'),x=>Number(x)+1);}
 function key(w){const ds=[];for(let i=0;i<5;i++){let s=0;for(let j=i;j<5;j++){s+=w[j];ds.push(s);}}return ds.sort((a,b)=>a-b).join(',');}
 function reconstruct(ds){
  const L=ds[ds.length-1],counts=new Int16Array(L+1),placed=[0,L],out=new Set();
  for(const d of ds)counts[d]++;counts[L]--;
  function visit(){
   if(placed.length===6){
    if(counts.some(Boolean))throw Error('distance conservation');
    const p=placed.slice().sort((a,b)=>a-b),w=p.slice(1).map((x,i)=>x-p[i]);
    if(w.some(x=>x<1||x>10))return;
    out.add(Number(w.map(x=>x-1).join('')));return;
   }
   let m=L;while(m>0&&counts[m]===0)m--;
   if(m===0)return;
   for(const x of new Set([m,L-m])){
    if(x<=0||x>=L||placed.includes(x))continue;
    const delta=placed.map(y=>Math.abs(x-y));let valid=true;
    for(const d of delta){counts[d]--;if(counts[d]<0)valid=false;}
    if(valid){placed.push(x);visit();placed.pop();}
    for(const d of delta)counts[d]++;
   }
  }
  visit();return out;
 }
 for(let n=0;n<N;n++){
  const k=key(gaps(n));keys[n]=k;
  const g=groups.get(k)??[];g.push(n);groups.set(k,g);
 }
 let K=0,groupsChecked=0,ambiguousClasses=0,memberChecks=0,reverseChecks=0,maxOrbits=0;
 for(const [k,g] of groups){
  const actual=new Set(g.map(orbitId));
  const oracle=reconstruct(k.split(',').map(Number));
  if(oracle.size!==g.length||g.some(n=>!oracle.has(n)))throw Error('reconstruction disagreement');
  const oracleOrbits=new Set([...oracle].map(orbitId));
  if(actual.size!==oracleOrbits.size)throw Error('orbit census');
  const keep=actual.size>1,independent=oracleOrbits.size>1;
  maxOrbits=Math.max(maxOrbits,actual.size);
  if(keep)ambiguousClasses++;
  for(const n of g){
   if(keys[reverseId(n)]!==k)throw Error('reflection disagreement');
   if(keep){candidate[n>>3]|=1<<(n&7);K++;}
   oracleKeep[n]=Number(independent);memberChecks++;reverseChecks++;
  }
  groupsChecked++;
 }
 if(memberChecks!==N||reverseChecks!==N||K===0||K===N)throw Error('domain census');
 return {candidate,oracleKeep,K,groupsChecked,ambiguousClasses,memberChecks,reverseChecks,maxOrbits};
}
const probe=turnpikeProbeV410(),{candidate:c,oracleKeep:o,...stats}=probe;
const expected={K:48,groupsChecked:50488,ambiguousClasses:12,memberChecks:100000,reverseChecks:100000,maxOrbits:2};
const expectedSha="c882819577b8131d4767c0def7b8d948feba7c5278058825385fae49db4412d4";
if(JSON.stringify(stats)!==JSON.stringify(expected)||digest(c)!==expectedSha||N!==100000||cap!==100)throw Error('turnpike frozen probe');
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('turnpike roster');
const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
if(gate.K!==stats.K||gate.atoms!==99566||gate.residualAtoms!==362||gate.residualMembers!==796)throw Error('turnpike signature scope');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 for(const h of halves)if(h.length>1)residual.push(h);
}
if(residual.length!==362||residual.reduce((s,g)=>s+g.length,0)!==796)throw Error('turnpike atom scope');
const ledger=exactStablePairLedger(research101,[c],[gate.K],residual,[0],cap,N)[0];
const rows=research101.map((r,i)=>{
 let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0;
 for(let n=0;n<N;n++){
  const b=bit(r.mask,n),t=o[n];
  if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
 }
 for(const g of residual){
  const b=bit(r.mask,g[0]);
  if(g.some(n=>bit(r.mask,n)!==b))throw Error('turnpike atom');
  if(!b)continue;
  let yes=0;for(const n of g)yes+=o[n];
  loss+=Math.min(yes,g.length-yes);
 }
 const strict=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
 const x=ledger[i],pass=strict&&loss>0;
 if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
    x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==gate.K||
    both+onlyTarget+onlyReference+neither!==N||loss>Math.min(both,onlyReference,gate.minErrors))
  throw Error('turnpike pair oracle '+r.id);
 return {...x,neither,disposition:pass?'structural_pass':both===0?'empty_intersection':
  both>cap?'over_cap':!strict?'non_strict_marginal':'zero_conditional_difference'};
});
if(rows.length!==101||ledger.length!==101||before.some((r,i)=>r.id!==research101[i].id||
 r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('turnpike isolation');
const qualifying=rows.filter(r=>r.pass);
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'bounded turnpike ambiguity static and frozen combination gate',
 ...stats,...gate,maskSha256:expectedSha,referenceCount:101,defaultCount:87,cap,pairChecks:rows.length,scalarRowChecks:rows.length,
 qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,priorFingerprintsUnchanged:true,
 decision:gate.eligibleForPairGate&&qualifying.length?'research-only; remaining entry checks after CI':'archive negative; no registration'}));
/* STATE / 初心符合性审查: 符合. R1/R2 partial, R5 unchanged.
 * Standalone Node full-domain geometric reconstruction and reflection
 * checks passed; frozen integrated result pending CI. V3 isolated/N1/E1.
 * Original goal: explainable rule library and reproducible combination
 * optimization, not mere candidate count. No history or cost evidence.
 * Earliest original wording unavailable; no cross-area completeness claim.
 * Next sole task: compare dual-platform combined static/pair ledger and CI;
 * preserve negative rows; no registration before all unchanged entry checks.
 */
           }
           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: residual-first unit-cost isotonic repair ambiguity filter.
            * Fixed predicate: integer nondecreasing repair, L1 minimum exactly one
            * and exactly two optimal repairs. No threshold or label search.
            * Classical basis: Rote 2019, Isotonic Regression by Dynamic Programming,
            * DOI 10.4230/OASIcs.SOSA.2019.1. The finite unit-edit membership
            * predicate is not a new general isotonic regression theorem.
            * Nearby bounded monotone square-count rule counts dominated sequences,
            * not nearest repairs. Scoped source check; no exhaustive dedup claim.
            * Hypothesis: split at least one frozen residual signature atom and
            * admit at least one strict 1..100 frozen intersection with positive
            * conditional error. Zero split is an exact early rejection.
            * Standalone 100000 unit-edit/DP checks and 100000 reverse-complement
            * checks passed, K=1980. Integrated full roster gate pending CI.
            */
           {
function isotonicUnitAmbiguity(n){
 const d=Array.from(String(n).padStart(5,'0'),Number);
 const sorted=a=>a.every((x,i)=>i===0||a[i-1]<=x);
 if(sorted(d))return false;
 let count=0;
 for(let i=0;i<5;i++)for(const z of [-1,1]){
  const e=d.slice();e[i]+=z;
  if(e[i]>=0&&e[i]<=9&&sorted(e))count++;
 }
 return count===2;
}
function isotonicUnitOracle(n){
 const d=Array.from(String(n).padStart(5,'0'),Number);
 let cost=Array.from({length:10},(_,v)=>Math.abs(d[0]-v)), ways=Array(10).fill(1);
 for(let i=1;i<5;i++){
  let best=Infinity,count=0,next=[],nw=[];
  for(let v=0;v<10;v++){
   if(cost[v]<best){best=cost[v];count=ways[v];}
   else if(cost[v]===best)count+=ways[v];
   next[v]=best+Math.abs(d[i]-v);nw[v]=count;
  }
  cost=next;ways=nw;
 }
 const min=Math.min(...cost), count=ways.reduce((s,w,v)=>s+(cost[v]===min?w:0),0);
 return min===1&&count===2;
}
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(N!==100000||cap!==100||research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('isotonic roster');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];let refined=0;
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 refined+=Number(halves.every(h=>h.length>0));
 for(const h of halves)if(h.length>1)residual.push(h);
}
const atoms=part.atoms+refined, members=residual.reduce((s,g)=>s+g.length,0);
if(atoms!==99566||residual.length!==362||members!==796||members-residual.length!==N-atoms)throw Error('isotonic residual scope');
const keys=new Set(),seen=new Set();
let splitAtoms=0,minErrors=0,separatedPairs=0,residualChecks=0;
for(const g of residual){
 const key=research101.map(r=>bit(r.mask,g[0])).join('');
 if(keys.has(key))throw Error('isotonic duplicate atom');
 keys.add(key);
 let yes=0;
 for(const n of g){
  if(seen.has(n)||research101.map(r=>bit(r.mask,n)).join('')!==key)throw Error('isotonic atom membership');
  seen.add(n);
  const a=isotonicUnitAmbiguity(n),b=isotonicUnitOracle(n);
  if(a!==b)throw Error('isotonic residual oracle');
  yes+=Number(a);residualChecks++;
 }
 splitAtoms+=Number(yes>0&&yes<g.length);
 minErrors+=Math.min(yes,g.length-yes);separatedPairs+=yes*(g.length-yes);
}
if(residualChecks!==members||Boolean(splitAtoms)!==Boolean(minErrors)||Boolean(minErrors)!==Boolean(separatedPairs))throw Error('isotonic residual counts');
const early={atoms,residualAtoms:residual.length,residualMembers:members,residualChecks,splitAtoms,minErrors,separatedPairs};
let result={...early,K:null,pairChecks:0,decision:'archive negative; zero residual contribution; full integrated scan skipped'};
if(minErrors>0){
 const c=new Uint8Array(N/8),o=new Uint8Array(N);let K=0,memberChecks=0,dualChecks=0;
 for(let n=0;n<N;n++){
  const a=isotonicUnitAmbiguity(n),b=isotonicUnitOracle(n);
  if(a!==b)throw Error('isotonic full oracle');
  const dual=Number(Array.from(String(n).padStart(5,'0'),x=>String(9-Number(x))).reverse().join(''));
  if(a!==isotonicUnitAmbiguity(dual))throw Error('isotonic dual parity');
  if(a){c[n>>3]|=1<<(n&7);K++;}
  o[n]=Number(b);memberChecks++;dualChecks++;
 }
 if(K!==1980||memberChecks!==N||dualChecks!==N)throw Error('isotonic frozen census');
 const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
 if(gate.K!==K||gate.atoms!==atoms||gate.residualMembers!==members||gate.residualAtoms!==residual.length||
  gate.splitAtoms!==splitAtoms||gate.minErrors!==minErrors||gate.separatedPairs!==separatedPairs||!gate.eligibleForPairGate)
  throw Error('isotonic early/full parity');
 const ledger=exactStablePairLedger(research101,[c],[K],residual,[0],cap,N)[0];
 const rows=research101.map((r,i)=>{
  let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0;
  for(let n=0;n<N;n++){
   const b=bit(r.mask,n),t=o[n];
   if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   let yes=0;for(const n of g)yes+=o[n];
   loss+=Math.min(yes,g.length-yes);
  }
  const strict=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
  const x=ledger[i],pass=strict&&loss>0;
  if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
   x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==K||
   both+onlyTarget+onlyReference+neither!==N||loss>Math.min(both,onlyReference,minErrors))
   throw Error('isotonic frozen pair oracle '+r.id);
  return {...x,neither,disposition:pass?'structural_pass':both===0?'empty_intersection':
   both>cap?'over_cap':!strict?'non_strict_marginal':'zero_conditional_difference'};
 });
 if(rows.length!==101||ledger.length!==101)throw Error('isotonic pair census');
 const qualifying=rows.filter(r=>r.pass);
 result={...early,...gate,maskSha256:digest(c),memberChecks,dualChecks,pairChecks:rows.length,scalarRowChecks:rows.length,
  qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,
  decision:qualifying.length?'research-only; remaining entry checks after CI':'archive negative; no registration'};
}
if(before.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('isotonic fingerprint isolation');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'unit-cost isotonic repair ambiguity residual-first gate',
 referenceCount:101,defaultCount:87,cap,isolatedK:1980,...result,priorFingerprintsUnchanged:true}));
/* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, R3/R4 unmeasured,
 * R5 unchanged. Reuse 12-01/05 mission calibration and 11-01 trace.
 * Earliest full wording still missing. Scoped source dedup incomplete.
 * Prior distance reconstruction negative retained; source 8/8 CI.
 * V3 isolated exact two-method membership, N1 scoped classical basis,
 * E1 static only. No priority, historical coverage or cost claim.
 * No main, frozen data, registry, defaults, threshold or workflow changes.
 * Full integrated test not run locally. Next sole task: inspect both
 * platforms and all CI, archive negative or advance unchanged entry gate.
 */
           }
           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: positive-weight three equal contiguous blocks filter.
            * Fixed w=digit+1; require two strict cuts dividing the total weight
            * into three equal nonempty contiguous sums. Prefix thresholds versus
            * exhaustive six cut pairs. Strict positivity ensures unique cuts.
            * No label/parameter search. Elementary additive partition identity,
            * no mathematical priority claim. Scoped source search for contiguous
            * equal-sum partitions found no exact predicate; full dedup incomplete.
            * Hypothesis: positive frozen residual contribution and at least one
            * unchanged strict 1..100 pair with positive conditional loss.
            * Isolated full-domain prefix/cut oracle and reversal: 100000 each,
            * K=1215. Zero residual contribution rejects before integrated scan.
            */
           {
function equalTripleBlocksKeep(n){
 const w=Array.from(String(n).padStart(5,'0'),x=>1+Number(x));
 const S=w.reduce((a,b)=>a+b,0);if(S%3)return false;
 let sum=0,a=false,b=false;
 for(let i=0;i<4;i++){sum+=w[i];a||=sum===S/3;b||=sum===2*S/3;}
 return a&&b;
}
function equalTripleBlocksOracle(n){
 const w=Array.from(String(n).padStart(5,'0'),x=>1+Number(x));let k=0;
 for(let i=1;i<4;i++)for(let j=i+1;j<5;j++){
  let a=0,b=0,c=0;
  for(let p=0;p<5;p++){if(p<i)a+=w[p];else if(p<j)b+=w[p];else c+=w[p];}
  if(a===b&&b===c)k++;
 }
 if(k>1)throw Error('nonunique positive block cuts');return k===1;
}
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(N!==100000||cap!==100||research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('equal triple blocks roster');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];let refined=0;
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 refined+=Number(halves.every(h=>h.length>0));
 for(const h of halves)if(h.length>1)residual.push(h);
}
const atoms=part.atoms+refined, members=residual.reduce((s,g)=>s+g.length,0);
if(atoms!==99566||residual.length!==362||members!==796||members-residual.length!==N-atoms)throw Error('equal triple blocks residual scope');
const keys=new Set(),seen=new Set();
let splitAtoms=0,minErrors=0,separatedPairs=0,residualChecks=0;
for(const g of residual){
 const key=research101.map(r=>bit(r.mask,g[0])).join('');
 if(keys.has(key))throw Error('equal triple blocks duplicate atom');
 keys.add(key);
 let yes=0;
 for(const n of g){
  if(seen.has(n)||research101.map(r=>bit(r.mask,n)).join('')!==key)throw Error('equal triple blocks atom membership');
  seen.add(n);
  const a=equalTripleBlocksKeep(n),b=equalTripleBlocksOracle(n);
  if(a!==b)throw Error('equal triple blocks residual oracle');
  yes+=Number(a);residualChecks++;
 }
 splitAtoms+=Number(yes>0&&yes<g.length);
 minErrors+=Math.min(yes,g.length-yes);separatedPairs+=yes*(g.length-yes);
}
if(residualChecks!==members||Boolean(splitAtoms)!==Boolean(minErrors)||Boolean(minErrors)!==Boolean(separatedPairs))throw Error('equal triple blocks residual counts');
const early={atoms,residualAtoms:residual.length,residualMembers:members,residualChecks,splitAtoms,minErrors,separatedPairs};
let result={...early,K:null,pairChecks:0,decision:'archive negative; zero residual contribution; full integrated scan skipped'};
if(minErrors>0){
 const c=new Uint8Array(N/8),o=new Uint8Array(N);let K=0,memberChecks=0,dualChecks=0;
 for(let n=0;n<N;n++){
  const a=equalTripleBlocksKeep(n),b=equalTripleBlocksOracle(n);
  if(a!==b)throw Error('equal triple blocks full oracle');
  const dual=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  if(a!==equalTripleBlocksKeep(dual))throw Error('equal triple blocks dual parity');
  if(a){c[n>>3]|=1<<(n&7);K++;}
  o[n]=Number(b);memberChecks++;dualChecks++;
 }
 if(K!==1215||memberChecks!==N||dualChecks!==N)throw Error('equal triple blocks frozen census');
 const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
 if(gate.K!==K||gate.atoms!==atoms||gate.residualMembers!==members||gate.residualAtoms!==residual.length||
  gate.splitAtoms!==splitAtoms||gate.minErrors!==minErrors||gate.separatedPairs!==separatedPairs||!gate.eligibleForPairGate)
  throw Error('equal triple blocks early/full parity');
 const ledger=exactStablePairLedger(research101,[c],[K],residual,[0],cap,N)[0];
 const rows=research101.map((r,i)=>{
  let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0;
  for(let n=0;n<N;n++){
   const b=bit(r.mask,n),t=o[n];
   if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   let yes=0;for(const n of g)yes+=o[n];
   loss+=Math.min(yes,g.length-yes);
  }
  const strict=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
  const x=ledger[i],pass=strict&&loss>0;
  if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
   x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==K||
   both+onlyTarget+onlyReference+neither!==N||loss>Math.min(both,onlyReference,minErrors))
   throw Error('equal triple blocks frozen pair oracle '+r.id);
  return {...x,neither,disposition:pass?'structural_pass':both===0?'empty_intersection':
   both>cap?'over_cap':!strict?'non_strict_marginal':'zero_conditional_difference'};
 });
 if(rows.length!==101||ledger.length!==101)throw Error('equal triple blocks pair census');
 const qualifying=rows.filter(r=>r.pass);
 result={...early,...gate,maskSha256:digest(c),memberChecks,dualChecks,pairChecks:rows.length,scalarRowChecks:rows.length,
  qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,
  decision:qualifying.length?'research-only; remaining entry checks after CI':'archive negative; no registration'};
}
if(before.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('equal triple blocks fingerprint isolation');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'positive-weight three equal contiguous blocks residual-first gate',
 referenceCount:101,defaultCount:87,cap,isolatedK:1215,...result,priorFingerprintsUnchanged:true}));
/* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; R3/R4 unmeasured;
 * R5 unchanged. Prior capacity interval auxiliary route closed; return to
 * interpretable filtering discovery. Reuse 12-01/05 mission calibration
 * and 11-01 trace; earliest full wording and exhaustive cross-area dedup
 * unavailable. V3 isolated membership/N0/E1; integrated CI pending.
 * No full local repository run; no historical coverage or cost evidence.
 * No main, frozen data, registry, defaults, thresholds or workflow changes.
 * Next sole task: compare exact dual-platform output and all CI, retain
 * all negative rows; no registration before unchanged entry checks.
 */
           }
           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Maximal directional carry asymmetry, non-geometric filter.
            * Four adjacent sums: generate >=10, propagate =9, kill <=8.
            * With zero initial carry, count carried positions in either direction.
            * Retain iff absolute difference is the maximum possible 3.
            * Proof: any generated carry occurs in both directions; to differ
            * by 3 one direction must have four carries and the other one.
            * Thus the first direction starts with a generator followed by
            * three propagators (or reverse); sufficient by direct recurrence.
            * Fixed hypothesis: positive residual loss and a strict 1..100
            * intersection with positive conditional loss. No parameter sweep.
            */
           {
function maximalCarryKeep(n){
 const d=Array.from(String(n).padStart(5,'0'),Number);
 const s=d.slice(1).map((v,i)=>v+d[i]);
 return (s[0]>=10&&s.slice(1).every(x=>x===9))||
        (s[3]>=10&&s.slice(0,3).every(x=>x===9));
}
function maximalCarryOracle(n){
 const d=Array.from(String(n).padStart(5,'0'),Number);
 function count(a){let c=0,t=0;for(let i=0;i<4;i++){c=Math.floor((a[i]+a[i+1]+c)/10);t+=c;}return t;}
 return Math.abs(count(d)-count([...d].reverse()))===3;
}
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(N!==100000||cap!==100||research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('maximal carry asymmetry roster');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];let refined=0;
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 refined+=Number(halves.every(h=>h.length>0));
 for(const h of halves)if(h.length>1)residual.push(h);
}
const atoms=part.atoms+refined, members=residual.reduce((s,g)=>s+g.length,0);
if(atoms!==99566||residual.length!==362||members!==796||members-residual.length!==N-atoms)throw Error('maximal carry asymmetry residual scope');
const keys=new Set(),seen=new Set();
let splitAtoms=0,minErrors=0,separatedPairs=0,residualChecks=0;
for(const g of residual){
 const key=research101.map(r=>bit(r.mask,g[0])).join('');
 if(keys.has(key))throw Error('maximal carry asymmetry duplicate atom');
 keys.add(key);
 let yes=0;
 for(const n of g){
  if(seen.has(n)||research101.map(r=>bit(r.mask,n)).join('')!==key)throw Error('maximal carry asymmetry atom membership');
  seen.add(n);
  const a=maximalCarryKeep(n),b=maximalCarryOracle(n);
  if(a!==b)throw Error('maximal carry asymmetry residual oracle');
  yes+=Number(a);residualChecks++;
 }
 splitAtoms+=Number(yes>0&&yes<g.length);
 minErrors+=Math.min(yes,g.length-yes);separatedPairs+=yes*(g.length-yes);
}
if(residualChecks!==members||Boolean(splitAtoms)!==Boolean(minErrors)||Boolean(minErrors)!==Boolean(separatedPairs))throw Error('maximal carry asymmetry residual counts');
const early={atoms,residualAtoms:residual.length,residualMembers:members,residualChecks,splitAtoms,minErrors,separatedPairs};
let result={...early,K:null,pairChecks:0,decision:'archive negative; zero residual contribution; full integrated scan skipped'};
if(minErrors>0){
 const c=new Uint8Array(N/8),o=new Uint8Array(N);let K=0,memberChecks=0,dualChecks=0;
 for(let n=0;n<N;n++){
  const a=maximalCarryKeep(n),b=maximalCarryOracle(n);
  if(a!==b)throw Error('maximal carry asymmetry full oracle');
  const dual=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  if(a!==maximalCarryKeep(dual))throw Error('maximal carry asymmetry dual parity');
  if(a){c[n>>3]|=1<<(n&7);K++;}
  o[n]=Number(b);memberChecks++;dualChecks++;
 }
 if(K!==90||memberChecks!==N||dualChecks!==N)throw Error('maximal carry asymmetry frozen census');
 const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
 if(gate.K!==K||gate.atoms!==atoms||gate.residualMembers!==members||gate.residualAtoms!==residual.length||
  gate.splitAtoms!==splitAtoms||gate.minErrors!==minErrors||gate.separatedPairs!==separatedPairs||!gate.eligibleForPairGate)
  throw Error('maximal carry asymmetry early/full parity');
 const ledger=exactStablePairLedger(research101,[c],[K],residual,[0],cap,N)[0];
 const rows=research101.map((r,i)=>{
  let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0;
  for(let n=0;n<N;n++){
   const b=bit(r.mask,n),t=o[n];
   if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   let yes=0;for(const n of g)yes+=o[n];
   loss+=Math.min(yes,g.length-yes);
  }
  const strict=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
  const x=ledger[i],pass=strict&&loss>0;
  if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
   x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==K||
   both+onlyTarget+onlyReference+neither!==N||loss>Math.min(both,onlyReference,minErrors))
   throw Error('maximal carry asymmetry frozen pair oracle '+r.id);
  return {...x,neither,disposition:pass?'structural_pass':both===0?'empty_intersection':
   both>cap?'over_cap':!strict?'non_strict_marginal':'zero_conditional_difference'};
 });
 if(rows.length!==101||ledger.length!==101)throw Error('maximal carry asymmetry pair census');
 const qualifying=rows.filter(r=>r.pass);
 result={...early,...gate,maskSha256:digest(c),memberChecks,dualChecks,pairChecks:rows.length,scalarRowChecks:rows.length,
  qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,
  decision:qualifying.length?'research-only; remaining entry checks after CI':'archive negative; no registration'};
}
if(before.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('maximal carry asymmetry fingerprint isolation');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'maximal bidirectional adjacent-sum carry asymmetry residual-first gate',
 referenceCount:101,defaultCount:87,cap,isolatedK:90,...result,priorFingerprintsUnchanged:true}));
/* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, R3/R4 unmeasured,
 * R5 unchanged. Reuse 12-01/05 calibration. Cross-area trace: 2026-11-01
 * user wording "每一刀下去就是一个过滤算法"; 11-01 11:52 UTC candidate-space
 * compression; 11-30 independent contribution and minimal sufficient constraints.
 * Earliest complete charter still missing; scoped cross-area search and bridge
 * scan find no verified identical carry-direction predicate; not exhaustive.
 * Existing ternary column carry multiplicity is a different definition.
 * Classical carry recurrence, Weinberger and Smith 1958, A Logic for High-Speed
 * Addition, NBS Circ. 591, pp. 3-12 (binary carry functions; this predicate is
 * a decimal adjacent-pair directional composition). No mathematical priority.
 * Fixed maximum difference of 3, not selected by observed coverage or label sweep.
 * All 100000 isolated JS member and reversal checks passed; K=90.
 * No historical target inputs read. Residual-first test is the actual
 * independence gate; no claim that the candidate was derived from observed
 * residual member identities. V3 isolated implementation/N1/E1.
 * Main and both specified branches, draft PR11/13/34 and Issue12 checked;
 * parent eight CI successful. Historical failures retained, not re-audited.
 * Full integrated run pending. No main, frozen data, registry, defaults,
 * workflows or thresholds changed. No registration, historical coverage,
 * or cost advantage claim. Next sole task: inspect complete dual-platform
 * report and all CI; preserve zero contribution/negative rows if applicable.
 */
           }

           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Fixed bounded discovery experiment: adjacent binary polynomial
            * product degree-3 coefficient pattern, all 16 labels, no tuning.
            * Each decimal digit encodes four binary coefficients. Four adjacent
            * products in F2[x] yield four bits from their x^3 coefficients.
            * A label retains exactly its class. Use only static domain and
            * frozen residual groups; this is discovery, not historical validation.
            * Hypothesis: at least one label has positive conditional loss and
            * a strict nonempty intersection of at most cap with a reference.
            * If none, preserve all rows and reject. If several, choose at most
            * one by max passing conditional loss, total residual loss, smaller
            * K, then ascending label. No other search or threshold changes.
            * Classical carry-less polynomial product, Intel 2010 white paper,
            * https://cdrdv2-public.intel.com/724272/carry-less-multiplication-instruction.pdf
            * No mathematical priority claim. Existing F2 circuit predicate
            * concerns rank/XOR of all five digits; not this adjacent product.
            */
           {
function labelA(n){
 const d=Array.from(String(n).padStart(5,'0'),Number);let label=0;
 for(let j=0;j<4;j++){let p=0;for(let i=0;i<4;i++)if((d[j]>>i)&1)p^=d[j+1]<<i;label|=((p>>3)&1)<<j;}
 return label;
}
function labelB(n){
 const d=[];for(let i=0;i<5;i++){d.unshift(n%10);n=Math.floor(n/10);}
 let label=0;for(let j=0;j<4;j++){let c=0;for(let i=0;i<4;i++)c+=Math.floor(d[j]/2**i)%2*(Math.floor(d[j+1]/2**(3-i))%2);label+=c%2*2**j;}return label;
}
function familyScreen(labels,refs,groups,L,cap){
 const N=labels.length,counts=Array(L).fill(0),split=Array(L).fill(0),loss=Array(L).fill(0),pairs=Array(L).fill(0);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const conditional=refs.map(()=>Array(L).fill(0));
 for(const x of labels){if(!Number.isInteger(x)||x<0||x>=L)throw Error('label range');counts[x]++;}
 for(const g of groups){
  const h=Array(L).fill(0);for(const n of g)h[labels[n]]++;
  const err=h.map(c=>Math.min(c,g.length-c));
  for(let l=0;l<L;l++){loss[l]+=err[l];split[l]+=Number(err[l]>0);pairs[l]+=h[l]*(g.length-h[l]);}
  for(let j=0;j<refs.length;j++)if(bit(refs[j].mask,g[0]))for(let l=0;l<L;l++)conditional[j][l]+=err[l];
 }
 const rows=refs.map((r,j)=>{
  const hist=Array(L).fill(0);let size=0;
  for(let n=0;n<N;n++)if(bit(r.mask,n)){hist[labels[n]]++;size++;}
  return hist.map((both,l)=>{
   const K=counts[l],onlyTarget=K-both,onlyReference=size-both,neither=N-K-size+both,minErrors=conditional[j][l];
   if(Math.min(both,onlyTarget,onlyReference,neither,minErrors)<0||minErrors>Math.min(both,onlyReference,loss[l]))throw Error('family contingency bounds');
   const pass=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0&&minErrors>0;
   return {id:r.id,label:l,both,onlyTarget,onlyReference,neither,minErrors,pass};
  });
 });
 const summaries=counts.map((K,label)=>{
  const rr=rows.map(r=>r[label]),passing=rr.filter(r=>r.pass);
  return {label,K,splitAtoms:split[label],minErrors:loss[label],separatedPairs:pairs[label],qualifying:passing.length,maxConditionalLoss:Math.max(0,...passing.map(r=>r.minErrors))};
 });
 const eligible=summaries.filter(s=>s.qualifying>0).sort((a,b)=>b.maxConditionalLoss-a.maxConditionalLoss||b.minErrors-a.minErrors||a.K-b.K||a.label-b.label);
 return {summaries,rows,selected:eligible.length?eligible[0].label:null};
}
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(N!==100000||cap!==100||research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('binary polynomial family roster');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];let refined=0;
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 refined+=Number(halves.every(h=>h.length>0));
 for(const h of halves)if(h.length>1)residual.push(h);
}
const atoms=part.atoms+refined,members=residual.reduce((s,g)=>s+g.length,0);
if(atoms!==99566||residual.length!==362||members!==796||members-residual.length!==N-atoms)throw Error('binary polynomial family residual scope');
const keys=new Set(),seen=new Set();
for(const g of residual){
 const key=research101.map(r=>bit(r.mask,g[0])).join('');
 if(keys.has(key))throw Error('duplicate residual signature');keys.add(key);
 for(const n of g){if(seen.has(n)||research101.map(r=>bit(r.mask,n)).join('')!==key)throw Error('residual membership');seen.add(n);}
}
const labels=new Uint8Array(N),oracle=new Uint8Array(N),hist=Array(16).fill(0);
for(let n=0;n<N;n++){
 const a=labelA(n),b=labelB(n);if(a!==b)throw Error('binary polynomial label oracle');
 labels[n]=a;oracle[n]=b;hist[a]++;
 const rev=Number(String(n).padStart(5,'0').split('').reverse().join(''));
 const r=((a&1)<<3)|((a&2)<<1)|((a&4)>>1)|((a&8)>>3);if(labelA(rev)!==r)throw Error('binary polynomial reversal');
}
const expected=[14530,8610,6930,6930,6930,3570,5250,5250,8610,5250,3570,3570,6930,3570,5250,5250];
if(hist.some((v,i)=>v!==expected[i]))throw Error('binary polynomial frozen census');
let toy=0;
for(let z=0;z<256;z++){
 const l=Array.from({length:4},(_,i)=>(z>>(2*i))&3);
 for(let m=0;m<16;m++){
  const ref=[{id:'r',mask:Uint8Array.of(m)}],groups=[[],[]];
  for(let n=0;n<4;n++)groups[(m>>n)&1].push(n);
  const out=familyScreen(l,ref,groups.filter(g=>g.length>1),4,2);
  for(let k=0;k<4;k++){
   let b=0,t=0,r=0,e=0;
   for(let n=0;n<4;n++){const x=l[n]===k,y=(m>>n)&1;b+=Number(x&&y);t+=Number(x&&!y);r+=Number(!x&&y);e+=Number(!x&&!y);}
   const err=Math.min(b,r),q=out.rows[0][k];
   if(q.both!==b||q.onlyTarget!==t||q.onlyReference!==r||q.neither!==e||q.minErrors!==err||q.pass!==(b>0&&b<=2&&t>0&&r>0&&err>0))throw Error('binary polynomial toy');
   toy++;
  }
 }
}
if(toy!==16384)throw Error('binary polynomial toy census');
const result=familyScreen(labels,research101,residual,16,cap);
if(result.rows.length!==101||result.rows.some(r=>r.length!==16)||result.summaries.some((r,i)=>r.K!==hist[i]))throw Error('binary polynomial row census');
let selectedEvidence=null;
if(result.selected!==null){
 const l=result.selected,c=new Uint8Array(N/8),o=new Uint8Array(N),K=hist[l];
 for(let n=0;n<N;n++){o[n]=Number(oracle[n]===l);if(labels[n]===l)c[n>>3]|=1<<(n&7);}
 const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
 const sum=result.summaries[l];
 if(gate.K!==K||gate.atoms!==atoms||gate.splitAtoms!==sum.splitAtoms||gate.minErrors!==sum.minErrors||gate.separatedPairs!==sum.separatedPairs||!gate.eligibleForPairGate)throw Error('binary polynomial selected gate parity');
 const ledger=exactStablePairLedger(research101,[c],[K],residual,[0],cap,N)[0];
 for(let i=0;i<ledger.length;i++){
  const x=ledger[i],y=result.rows[i][l];
  for(const k of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[k]!==y[k])throw Error('binary polynomial independent ledger '+i+' '+k);
 }
 if(ledger.length!==101||ledger.filter(r=>r.pass).length!==sum.qualifying)throw Error('binary polynomial selected ledger census');
 selectedEvidence={label:l,maskSha256:digest(c),gate,independentPairChecks:ledger.length};
}
if(before.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('binary polynomial fingerprint isolation');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'binary polynomial adjacent product degree-three bounded family discovery',referenceCount:101,defaultCount:87,cap,atoms,residualAtoms:residual.length,residualMembers:members,fullMemberChecks:N,reversalChecks:N,toyChecks:toy,pairChecks:1616,...result,selectedEvidence,priorFingerprintsUnchanged:true,decision:result.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
/* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
 * Sole remaining entry audit of the fixed source label 15.
 * Source f83122266d1c0eafeb962eb343168af45b70e790: eight workflows
 * successful; preserve the 1615 negative rows. No reselection.
 * Reuse the same entry audit as the earlier opt-in filtering assets:
 * independent membership, full signatures, registry pair parity,
 * conditional capacity, bounded replacement, scratch isolation.
 * Full integrated CI pending; no registration or historical inputs.
 */
{
 const id='binary-polynomial-label15-audit',K=5250,expectedMask='59958f42ffce4114d02c0382f36baeba2a43a6ddbd9b4c061d60804880070d21';
 const fixed=[{id:'V410_039',both:42,onlyTarget:5208,onlyReference:2934,minErrors:1}];
 if(result.selected!==15||result.summaries.reduce((s,r)=>s+r.qualifying,0)!==1||
    selectedEvidence?.maskSha256!==expectedMask||hist[15]!==K)
  throw Error('binary polynomial frozen entry selection');
 // Independent digit-pair table from reversed textual binary digits.
 const truth=Array.from({length:10},(_,a)=>Array.from({length:10},(_,b)=>{
  const x=a.toString(2).padStart(4,'0'),y=b.toString(2).padStart(4,'0').split('').reverse().join('');
  return Array.from(x).filter((v,i)=>v==='1'&&y[i]==='1').length%2===1;
 }));
 const target=new Uint8Array(N/8);let count=0;
 for(let n=0;n<N;n++){
  const ds=Array.from(String(n).padStart(5,'0'),Number);
  const keep=ds.slice(0,4).every((d,i)=>truth[d][ds[i+1]]);
  if(keep!==(labels[n]===15)||keep!==(oracle[n]===15))throw Error('binary polynomial entry member oracle');
  if(keep){target[n>>3]|=1<<(n&7);count++;}
 }
 if(count!==K||digest(target)!==expectedMask)throw Error('binary polynomial entry fingerprint');
 const ref=research101,expanded=cycle23Audit(ref,{mask:target,K}),c=conditionalNovelty(ref,target,N,cap);
 const positive=c.qualifying.filter(r=>r.minErrors>0)
  .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
 if(expanded.referenceCount!==101||expanded.atoms!==99566||expanded.splitAtoms!==47||
    expanded.minErrors!==48||expanded.aliases.length||expanded.complements.length||
    c.targetMinErrors!==48||c.strictNew!==1||c.qualified!==expanded.nonemptyAtMost100.length||
    JSON.stringify(positive)!==JSON.stringify(fixed))
  throw Error('binary polynomial entry structural parity');
 const scratch=createRegistry(N),registered=scratch.register(id,target);
 if(registered.K!==K||registered.degenerate||registered.matches.length)
  throw Error('binary polynomial entry isolated identity');
 const comparisons=expanded.pairs.map((p,i)=>{
  const l=result.rows[i][15],x=scratch.compare(scratch.get(id),assetRegistry.get(p.id));
  if(!l||p.id!==before[i].id||p.id!==l.id||x.equal||x.complement||
     x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
     p.both+p.onlyTarget+p.onlyReference+p.neither!==N||
     l.both!==p.both||l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference||l.neither!==p.neither)
   throw Error('binary polynomial entry registry parity');
  const q=c.qualifying.find(r=>r.id===p.id),H=residual.reduce((s,g)=>s+(bit(ref[i].mask,g[0])?Math.floor(g.length/2):0),0);
  const envelope=conditionalEnvelopeV410(N,p.both+p.onlyReference,K,H,cap);
  const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
  if(Boolean(q)!==eligible||l.minErrors>H||(q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
     q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||l.pass!==Boolean(q&&q.minErrors>0))
   throw Error('binary polynomial entry envelope');
  return {...p,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
   disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
    (p.both===0?'empty_intersection':p.both>cap?'over_cap':'non_strict_marginal')};
 });
 const replacement=boundedReplacement(ref,{id,mask:target},N);
 if(replacement.K!==K||replacement.referenceCount!==101||replacement.pairs!==5050||
    replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||replacement.zero.loss!==K)
  throw Error('binary polynomial entry bounded replacement');
 const copy=scratch.get(id);copy[0]^=255;
 let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
 if(!duplicateRejected||digest(scratch.get(id))!==expectedMask||
    before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||x.sha!==digest(assetRegistry.get(x.id)))||
    ref.length!==101||hardRules.length!==87||scoreActual.namedRules!==87)
  throw Error('binary polynomial entry isolation');
 console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',
  task:'binary polynomial adjacent product label 15 remaining entry audit',K,maskSha256:expectedMask,
  referenceCount:101,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
  minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
  qualifying:fixed,strictNew:c.strictNew,independentMemberChecks:N,truthTableEntries:100,
  replacement,comparisons,registryPairChecks:comparisons.length,duplicateRejected,
  priorFingerprintsUnchanged:true,decision:'research-only; entry audit CI pending; no registration'}));
 // Package only the single statically admitted label; use a separate opt-in registry.
 {
  const entry=currentAssetManifest[14],tested=testBinaryProductAsset(binaryProductKeep,compileBinaryProductMask);
  const packaged=compileBinaryProductMask(),assetId=binaryProductAsset.id;
  if(!entry||Object.entries(binaryProductAsset).some(([k,v])=>entry[k]!==v)||
     entry.module!=='binary_polynomial_adjacent_product_asset_v410_043.mjs'||entry.acceptance!=='REGISTERED_RESEARCH_CI_PENDING'||
     tested.K!==K||tested.checks!==N||tested.reversalChecks!==N||tested.rejected!==9||!tested.freshMask||
     digest(packaged)!==expectedMask||!packaged.every((v,i)=>v===target[i])||
     result.summaries.reduce((s,r)=>s+r.qualifying,0)!==1)
   throw Error('binary product packaged asset parity');
  const optIn=createRegistry(N);
  for(const r of ref)optIn.register(r.id,r.mask);
  const row=optIn.register(assetId,packaged);
  if(row.K!==K||row.degenerate||row.matches.length)throw Error('binary product opt-in registry identity');
  const pairs=ref.map(r=>optIn.pair(assetId,r.id));
  for(let i=0;i<pairs.length;i++){
   const x=pairs[i],y=comparisons[i];
   if(ref[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||
      x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)throw Error('binary product packaged pair parity');
  }
  const optIn102=[...ref,{id:assetId,mask:packaged,family:binaryProductAsset.family}];
  const detached=optIn.get(assetId);detached[0]^=255;
  let duplicate=false;try{optIn.register(assetId,packaged)}catch{duplicate=true}
  if(!duplicate||digest(optIn.get(assetId))!==expectedMask||
     optIn102.length!==102||new Set(optIn102.map(r=>r.id)).size!==102||
     before.some((x,i)=>x.id!==ref[i].id||x.sha!==digest(ref[i].mask)||x.sha!==digest(optIn.get(x.id))||
       x.sha!==digest(assetRegistry.get(x.id)))||ref.length!==101||hardRules.length!==87||scoreActual.namedRules!==87)
   throw Error('binary product packaged isolation');
  console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'binary polynomial fixed label research asset packaging',
   asset:binaryProductAsset,tested,defaultCount:87,frozenReferenceCount:101,optInCount:102,
   registryPairChecks:pairs.length,qualifying:fixed,negativeDiscoveryRows:1615,
   priorFingerprintsUnchanged:true,duplicateRejected:duplicate,decision:'research-only; package CI pending'}));
  /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
   * Bounded quadratic-map fixed-point filtering family. Use the smallest
   * prime above the digit alphabet, 11, and f_d(x)=(x+d)^2 mod 11.
   * Freeze all 12 count labels before looking at the current 102-mask
   * residual signatures. No historical inputs or threshold tuning.
   * Fixed points of AB and BA correspond via B and A, including
   * non-bijective maps; hence one cyclic rotation preserves cardinality.
   * Classical finite map composition; no mathematical priority claim.
   */
  {
   function quadraticFixedLabelFamily(N){
 const p=11,L=p+1,labels=new Uint8Array(N),counts=Array(L).fill(0);
 const predecessors=Array.from({length:10},(_,d)=>{
  const rows=new Uint16Array(p);
  for(let x=0;x<p;x++){
   let a=(x+d)%p,b=0;
   for(let i=0;i<a;i++)b=(b+a)%p;
   rows[b]|=1<<x;
  }
  return rows;
 });
 let checks=0,rotationChecks=0;
 for(let n=0;n<N;n++){
  const ds=Array.from(String(n).padStart(5,'0'),Number);
  let count=0,oracle=0;
  for(let x=0;x<p;x++){
   let y=x;
   for(const d of ds)y=((y+d)*(y+d))%p;
   count+=Number(y===x);
   let reach=1<<x;
   for(let i=ds.length-1;i>=0;i--){
    let next=0;
    for(let t=0;t<p;t++)if((reach>>t)&1)next|=predecessors[ds[i]][t];
    reach=next;
   }
   oracle+=(reach>>x)&1;
  }
  if(count!==oracle)throw Error('quadratic fixed point inverse relation disagreement '+n);
  labels[n]=count;counts[count]++;checks++;
 }
 for(let n=0;n<N;n++){
  const rotated=(n%10000)*10+Math.floor(n/10000);
  if(labels[n]!==labels[rotated])throw Error('quadratic cyclic rotation disagreement '+n);
  rotationChecks++;
 }
 return {labels,counts,checks,rotationChecks};
}
   const z=quadraticFixedLabelFamily(N),L=12,newRef=optIn102;
   const frozen=newRef.map(r=>({id:r.id,sha:digest(r.mask)}));
   if(N!==100000||cap!==100||newRef.length!==102||new Set(frozen.map(r=>r.id)).size!==102||
      hardRules.length!==87||scoreActual.namedRules!==87||JSON.stringify(z.counts)!=='[27529,47956,21619,2780,115,1,0,0,0,0,0,0]'||
      z.checks!==N||z.rotationChecks!==N)throw Error('quadratic fixed family scope');
   const groups=[];let splits=0;
   for(const g of residual){
    const halves=[[],[]];for(const n of g)halves[bit(packaged,n)].push(n);
    splits+=Number(halves.every(h=>h.length>0));
    for(const h of halves)if(h.length>1)groups.push(h);
   }
   const members=groups.reduce((s,g)=>s+g.length,0),newAtoms=atoms+splits;
   if(splits!==47||newAtoms!==99613||members-groups.length!==N-newAtoms)throw Error('quadratic residual refinement');
   const keys=new Set(),seen=new Set();
   for(const g of groups){
    const key=newRef.map(r=>bit(r.mask,g[0])).join('');
    if(keys.has(key))throw Error('quadratic residual duplicate signature');keys.add(key);
    for(const n of g){if(seen.has(n)||newRef.map(r=>bit(r.mask,n)).join('')!==key)throw Error('quadratic residual member');seen.add(n);}
   }
   const out=familyScreen(z.labels,newRef,groups,L,cap);
   const masks=Array.from({length:L},()=>new Uint8Array(N/8));
   for(let n=0;n<N;n++)masks[z.labels[n]][n>>3]|=1<<(n&7);
   const independent=exactStablePairLedger(newRef,masks,z.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
   const summaries=out.summaries.map((r,k)=>{
    let loss=0,splitAtoms=0,separatedPairs=0;
    for(const g of groups){
     let c=0;for(const n of g)c+=bit(masks[k],n);
     loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);
    }
    if(r.K!==z.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       independent[k].filter(x=>x.pass).length!==r.qualifying)throw Error('quadratic label structural parity');
    for(let j=0;j<newRef.length;j++){
     const x=independent[k][j],y=out.rows[j][k];
     for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[f]!==y[f])throw Error('quadratic pair parity');
    }
    return {...r,maskSha256:digest(masks[k]),
      equalReferences:out.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
      complementReferences:out.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
   });
   if(out.rows.length!==102||out.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (out.selected!==null&&(summaries[out.selected].equalReferences.length||summaries[out.selected].complementReferences.length)))
    throw Error('quadratic frozen roster or selection');
   console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'quadratic finite-map fixed-point bounded filtering family',
    referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
    fullMemberChecks:z.checks,rotationChecks:z.rotationChecks,pairChecks:1224,independentPairChecks:1224,
    ...out,summaries,priorFingerprintsUnchanged:true,decision:out.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));

   /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
    * Bounded five-cycle weighted independent-set support cardinality.
    * Fix positive weights d_i+1; use all 12 labels 0..11, including empty
    * classes, before examining frozen residual signatures. Hypothesis:
    * at least one label has independent conditional loss and a nonempty
    * strict two-rule intersection of capacity at most 100.
    * Classical multivariate independent-set polynomial: Scott and Sokal,
    * https://arxiv.org/abs/cond-mat/0309352 , equation (1.3).
    * Substitute vertex monomials z^(d_i+1), take Boolean support rather
    * than count optimal configurations. Distinct from earlier path
    * maximum-weight independent-set optimum multiplicity. This is an
    * engineering application, no mathematical priority claim.
    * Cycle deletion at vertex 0 gives P[1,4] union shifted P[2,3].
    * Path recurrence separates including/excluding the last vertex.
    * Oracle enumerates all 32 subsets, checks the 5 cycle edges directly.
    * At most 11 independent sets, weight at most 20; bit shifts exact.
    * Rotations and reversal permute feasible subsets, preserve support.
    * No historical input, threshold changes or parameter tuning.
    */
   {
function cycleWeightSupportFamily(N){
 const L=12,labels=new Uint8Array(N),counts=Array(L).fill(0);
 const pop=m=>{let k=0;for(;m;m>>>=1)k+=m&1;return k;};
 // Boolean polynomial supports: path recurrence by last vertex.
 function pathSupport(w,l,r){
  let prev2=1,prev=1;
  for(let j=l;j<=r;j++){const next=prev|(prev2<<w[j]);prev2=prev;prev=next;}
  return prev;
 }
 let checks=0,rotationChecks=0,reversalChecks=0;
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,'0'),x=>Number(x)+1);
  const m=pathSupport(w,1,4)|(pathSupport(w,2,3)<<w[0]);
  const oracle=new Set();let independentSets=0;
  for(let subset=0;subset<32;subset++){
   let valid=true,total=0;
   for(let i=0;i<5;i++)if((subset>>i)&1){
    if((subset>>((i+1)%5))&1){valid=false;break;}
    total+=w[i];
   }
   if(valid){oracle.add(total);independentSets++;}
  }
  let oracleMask=0;for(const k of oracle)oracleMask|=1<<k;
  const c=pop(m);
  if(independentSets!==11||m!==oracleMask||c!==oracle.size||c<3||c>=L)throw Error('cycle weight support member disagreement '+n);
  labels[n]=c;counts[c]++;checks++;
 }
 for(let n=0;n<N;n++){
  const r=(n%10000)*10+Math.floor(n/10000);
  const v=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  if(labels[n]!==labels[r]||labels[n]!==labels[v])throw Error('cycle weight support dihedral disagreement '+n);
  rotationChecks++;reversalChecks++;
 }
 return {labels,counts,checks,rotationChecks,reversalChecks};
}
    const w=cycleWeightSupportFamily(N),L=12;
    if(N!==100000||cap!==100||newRef.length!==102||hardRules.length!==87||
      newAtoms!==99613||groups.length!==329||members!==716||
      w.checks!==N||w.rotationChecks!==N||w.reversalChecks!==N||
      JSON.stringify(w.counts)!=='[0,0,0,10,50,960,2790,11550,19480,36590,23670,4900]')throw Error('cycle weight support frozen scope');
    const o=familyScreen(w.labels,newRef,groups,L,cap);
    const mm=Array.from({length:L},()=>new Uint8Array(N/8));
    for(let n=0;n<N;n++)mm[w.labels[n]][n>>3]|=1<<(n&7);
    const exact=exactStablePairLedger(newRef,mm,w.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
    const summaries=o.summaries.map((r,k)=>{
     let loss=0,splitAtoms=0,separatedPairs=0;
     for(const g of groups){
      let c=0;for(const n of g)c+=bit(mm[k],n);
      loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);
     }
     if(r.K!==w.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('cycle weight support structural parity');
     for(let j=0;j<newRef.length;j++){
      const x=exact[k][j],y=o.rows[j][k];
      for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[f]!==y[f])throw Error('cycle weight support pair parity');
     }
     return {...r,maskSha256:digest(mm[k]),
       equalReferences:o.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
       complementReferences:o.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
    });
    if(o.rows.length!==102||o.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (o.selected!==null&&(summaries[o.selected].equalReferences.length||summaries[o.selected].complementReferences.length)))
     throw Error('cycle weight support frozen roster or selection');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'five-cycle weighted independent-set support filtering family',
     referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
     fullMemberChecks:w.checks,rotationChecks:w.rotationChecks,reversalChecks:w.reversalChecks,
     pairChecks:1224,independentPairChecks:1224,...o,summaries,priorFingerprintsUnchanged:true,
     decision:o.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
    /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, bounded new operator
     * family with full isolated support oracle, V3/N1/E1. Reuse November 1
     * trace and December 1/5 calibration; earliest full charter missing,
     * comprehensive cross-area dedup and failure census incomplete.
     * Existing path maximum-weight optimum multiplicity differs; no new
     * mathematical priority claim. R3/R4 unmeasured, R5 unchanged.
     * Parent eight PR workflows successful. Main and two specified branch
     * refs checked, PR11/13/34 drafts, Issue12 open. Full repository
     * execution and frozen combination gate pending CI. No changes to
     * main, frozen data, registry, defaults, gates or workflows.
     * Next sole task: check all CI and dual-platform 1224-row evidence;
     * only selected passing label enters remaining gate; preserve negatives.
     */
   }
   /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
    * Sole task: bounded matrix-chain parenthesization cost-support filtering.
    * Fix five positive dimensions d_i+1, four compatible matrices.
    * Freeze all six labels 0..5, including empty class, before residual evaluation.
    * Hypothesis: a label has positive conditional reconstruction loss and
    * strict nonempty intersection of capacity <=100 with a frozen rule.
    * Classical chain ordering: Hu and Shing, SIAM J. Comput. 11 (1982),
    * 362-373, https://doi.org/10.1137/0211028 (abstract-level N1).
    * Unlike prior alphabetic tree optimum multiplicity and cycle independent
    * set support, collect distinct scalar multiplication costs of all five
    * parenthesizations; this is an engineering application, no priority claim.
    * Equivalent pentagon triangulations explain cyclic/reversal invariance.
    * Independent explicit formulas verify the entire cost support, not just
    * its size; all integer costs lie in [3,3000]. No historical inputs.
    * Existing frozen gate, reference roster and defaults unchanged.
    */
   {
function matrixChainCostSupportFamily(N){
 const L=6,labels=new Uint8Array(N),counts=Array(L).fill(0);
 function support(w){
  const dp=Array.from({length:5},()=>Array(5));
  for(let i=0;i<4;i++)dp[i][i+1]=new Set([0]);
  for(let len=2;len<=4;len++)for(let i=0;i+len<=4;i++){
   const j=i+len,s=new Set();
   for(let k=i+1;k<j;k++)for(const a of dp[i][k])for(const b of dp[k][j])s.add(a+b+w[i]*w[k]*w[j]);
   dp[i][j]=s;
  }
  return [...dp[0][4]].sort((a,b)=>a-b);
 }
 let checks=0,rotationChecks=0,reversalChecks=0;
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,'0'),x=>Number(x)+1);
  const [a,b,c,d,e]=Array.from({length:5},(_,i)=>1+Math.floor(n/10**(4-i))%10);
  // Independent enumeration of all five parenthesizations of four matrices.
  const oracle=[...new Set([a*b*c+a*c*d+a*d*e,b*c*d+a*b*d+a*d*e,a*b*c+c*d*e+a*c*e,b*c*d+b*d*e+a*b*e,c*d*e+b*c*e+a*b*e])].sort((x,y)=>x-y);
  const s=support(w);
  if(s.length<1||s.length>=L||s.some(x=>!Number.isSafeInteger(x)||x<3||x>3000)||s.join(',')!==oracle.join(','))throw Error('matrix chain cost support oracle '+n);
  labels[n]=s.length;counts[s.length]++;checks++;
 }
 for(let n=0;n<N;n++){
  const rot=(n%10000)*10+Math.floor(n/10000),rev=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  if(labels[n]!==labels[rot]||labels[n]!==labels[rev])throw Error('matrix chain cost support dihedral parity '+n);
  rotationChecks++;reversalChecks++;
 }
 return {labels,counts,checks,rotationChecks,reversalChecks};
}
    const w=matrixChainCostSupportFamily(N),L=6;
    if(N!==100000||cap!==100||newRef.length!==102||hardRules.length!==87||
      newAtoms!==99613||groups.length!==329||members!==716||
      w.checks!==N||w.rotationChecks!==N||w.reversalChecks!==N||
      JSON.stringify(w.counts)!=='[0,10,475,4525,5680,89310]')throw Error('matrix chain cost support frozen scope');
    const o=familyScreen(w.labels,newRef,groups,L,cap);
    const mm=Array.from({length:L},()=>new Uint8Array(N/8));
    for(let n=0;n<N;n++)mm[w.labels[n]][n>>3]|=1<<(n&7);
    const exact=exactStablePairLedger(newRef,mm,w.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
    const summaries=o.summaries.map((r,k)=>{
     let loss=0,splitAtoms=0,separatedPairs=0;
     for(const g of groups){
      let c=0;for(const n of g)c+=bit(mm[k],n);
      loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);
     }
     if(r.K!==w.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('matrix chain cost support structural parity');
     for(let j=0;j<newRef.length;j++){
      const x=exact[k][j],y=o.rows[j][k];
      for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[f]!==y[f])throw Error('matrix chain cost support pair parity');
     }
     return {...r,maskSha256:digest(mm[k]),
       equalReferences:o.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
       complementReferences:o.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
    });
    if(o.rows.length!==102||o.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (o.selected!==null&&(summaries[o.selected].equalReferences.length||summaries[o.selected].complementReferences.length)))
     throw Error('matrix chain cost support frozen roster or selection');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'matrix-chain parenthesization cost-support filtering family',
     referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
     fullMemberChecks:w.checks,rotationChecks:w.rotationChecks,reversalChecks:w.reversalChecks,
     pairChecks:612,independentPairChecks:612,...o,summaries,priorFingerprintsUnchanged:true,
     decision:o.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
    /* STATE / 初心符合性审查: 符合. PL5-R1/R2 new bounded cost-support
     * family; isolated exact support and dihedral checks V3/N1/E1.
     * Reuse Nov 1 trace and Dec 1/5 calibration; earliest full charter
     * still unavailable. Scoped bridge and cross-area scan found no
     * verified identical operator; complete semantic dedup remains open.
     * R3/R4 historical replay coverage and cost unmeasured, R5 unchanged.
     * Parent eight PR workflows successful. Main and specified branch
     * refs checked; PR11/13/34 open drafts, Issue12 open.
     * Prior failure lineage retained; no main, frozen data, registry,
     * defaults, threshold or workflow changes. Full integrated run pending.
     * Next sole task: compare dual-platform 612-row reports and all CI,
     * retain negatives; only a selected unchanged gate pass proceeds.
     */
   }
   /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
    * Sole task: directional stack iteration depth filtering family.
    * Fixed 0..4 labels before residual screening; strict pop on larger
    * incoming digit, equal digits stay on stack. Oracle splits at leftmost
    * maximum; stop at nondecreasing digits (not tagged permutations).
    * Classical distinct-permutation depth: Defant, arXiv:2003.05935.
    * Repeated digits convention is explicit; no mathematical priority claim.
    * Falsification: no positive split and strict 1..100 intersection with
    * positive conditional loss under unchanged frozen gate -> archive.
    * No parameter tuning; no historical inputs.
    */
   {
function stackDepthFamilyV410(N){
 const labels=new Uint8Array(N),counts=Array(5).fill(0);
 function stackPass(a){
  const st=[],out=[];
  for(const x of a){while(st.length&&st[st.length-1]<x)out.push(st.pop());st.push(x);}
  while(st.length)out.push(st.pop());
  return out;
 }
 function recursivePass(a){
  if(a.length<=1)return a.slice();
  let p=0;for(let i=1;i<a.length;i++)if(a[i]>a[p])p=i;
  return recursivePass(a.slice(0,p)).concat(recursivePass(a.slice(p+1)),a[p]);
 }
 const sorted=a=>a.every((x,i)=>!i||a[i-1]<=x);
 let checks=0,passChecks=0,directionChecks=0,reversalDifferent=0;
 for(let n=0;n<N;n++){
  let a=Array.from(String(n).padStart(5,'0'),Number);
  let b=Array.from({length:5},(_,i)=>Math.floor(n/10**(4-i))%10),k=0;
  while(!sorted(a)||!sorted(b)){
   if(sorted(a)!==sorted(b)||k>=4)throw Error('stack depth bound '+n);
   a=stackPass(a);b=recursivePass(b);
   if(a.join()!==b.join())throw Error('stack pass oracle '+n);
   k++;passChecks++;
  }
  labels[n]=k;counts[k]++;checks++;
 }
 for(let n=0;n<N;n++){
  const rev=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  reversalDifferent+=Number(labels[n]!==labels[rev]);directionChecks++;
 }
 return {labels,counts,checks,passChecks,directionChecks,reversalDifferent};
}
    const w=stackDepthFamilyV410(N),L=5;
    if(N!==100000||cap!==100||newRef.length!==102||hardRules.length!==87||
      newAtoms!==99613||groups.length!==329||members!==716||
      w.checks!==N||w.directionChecks!==N||w.passChecks!==165564||w.reversalDifferent!==64344||
      JSON.stringify(w.counts)!=='[2002,45342,39258,11886,1512]')throw Error('stack iteration depth frozen scope');
    const o=familyScreen(w.labels,newRef,groups,L,cap);
    const mm=Array.from({length:L},()=>new Uint8Array(N/8));
    for(let n=0;n<N;n++)mm[w.labels[n]][n>>3]|=1<<(n&7);
    const exact=exactStablePairLedger(newRef,mm,w.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
    const summaries=o.summaries.map((r,k)=>{
     let loss=0,splitAtoms=0,separatedPairs=0;
     for(const g of groups){
      let c=0;for(const n of g)c+=bit(mm[k],n);
      loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);
     }
     if(r.K!==w.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('stack iteration depth structural parity');
     for(let j=0;j<newRef.length;j++){
      const x=exact[k][j],y=o.rows[j][k];
      for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[f]!==y[f])throw Error('stack iteration depth pair parity');
     }
     return {...r,maskSha256:digest(mm[k]),
       equalReferences:o.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
       complementReferences:o.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
    });
    if(o.rows.length!==102||o.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (o.selected!==null&&(summaries[o.selected].equalReferences.length||summaries[o.selected].complementReferences.length)))
     throw Error('stack iteration depth frozen roster or selection');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'directional stack iteration depth filtering family',
     referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
     fullMemberChecks:w.checks,passChecks:w.passChecks,directionChecks:w.directionChecks,reversalDifferent:w.reversalDifferent,
     pairChecks:510,independentPairChecks:510,...o,summaries,priorFingerprintsUnchanged:true,
     decision:o.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
    /* STATE / 初心符合性审查: 符合. PL5-R1/R2 explainable directional
     * filtering, fixed labels and independent implementations; V3/N1/E1
     * isolated. Reuse Dec 1/5 calibration and Nov 1 trace; earliest complete
     * charter still missing. Scoped bridge scan found no identical stack
     * depth predicate; full cross-area dedup and failure census incomplete.
     * Classical depth extended by explicit tie convention, no priority claim.
     * Prior matrix-chain negative evidence retained, parent eight PR CI success.
     * PR11/13/34 open drafts, Issue12 checked via repository metadata.
     * R3/R4 historical replay coverage and execution cost unmeasured.
     * No main, frozen data, registry, defaults, thresholds or workflows changed.
     * Full integrated run pending; next sole task compare dual-platform
     * 510-row reports and CI; retain all negatives, only selected gate pass proceeds.
     */
   }
   /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
    * Sole task: shortest prefix-reversal sorting-distance filtering family.
    * Fixed labels 0..7 before screening: arbitrary repeated digits allowed,
    * minimum number of length 2..5 prefix reversals to nondecreasing order.
    * Classical source: Hurkens et al., SIAM J. Discrete Math. 21 (2007),
    * DOI 10.1137/060664252; no mathematical priority claim.
    * Independent full-domain BFS and rank-normalized synchronous relaxation.
    * Apply existing residual capacity interval before full pair census.
    * Reject if no nonduplicate label meets the unchanged static gate.
    * No historical inputs or parameter tuning.
    */
   {
function prefixReversalFamilyV410(N){
 if(N!==100000)throw Error('prefix reversal scope');
 const labels=new Uint8Array(N).fill(255),q=new Uint32Array(N);
 let tail=0,head=0,edges=0;
 const dig=n=>Array.from(String(n).padStart(5,'0'),Number);
 for(let n=0;n<N;n++){const a=dig(n);if(a.every((x,i)=>i===0||a[i-1]<=x)){labels[n]=0;q[tail++]=n;}}
 const seeds=tail;
 const flip=(n,k)=>{const p=10**(5-k),r=n%p;let a=Math.floor(n/p),b=0;for(let i=0;i<k;i++){b=10*b+a%10;a=Math.floor(a/10);}return b*p+r;};
 while(head<tail){const n=q[head++];for(let k=2;k<=5;k++){const v=flip(n,k);edges++;if(labels[v]===255){labels[v]=labels[n]+1;q[tail++]=v;}}}
 if(tail!==N||seeds!==2002||edges!==400000)throw Error('prefix reversal BFS coverage');
 const words=Array.from({length:3125},(_,i)=>i.toString(5).padStart(5,'0'));
 let dist=Uint8Array.from(words,w=>w===w.split('').sort().join('')?0:255);
 for(let t=1;t<=7;t++){const next=dist.slice();for(let i=0;i<words.length;i++)for(let k=2;k<=5;k++){
  const w=words[i],j=parseInt(w.slice(0,k).split('').reverse().join('')+w.slice(k),5);
  if(dist[j]<254)next[i]=Math.min(next[i],dist[j]+1);
 }dist=next;}
 const counts=Array(8).fill(0);let checks=0,reversalDifferent=0;
 for(let n=0;n<N;n++){const a=dig(n),u=[...new Set(a)].sort((x,y)=>x-y);const rank=a.reduce((s,x)=>s*5+u.indexOf(x),0);
  const k=labels[n];if(k>7||k!==dist[rank])throw Error('prefix reversal independent distance '+n);
  counts[k]++;checks++;reversalDifferent+=Number(k!==labels[flip(n,5)]);
 }
 if(dist.some(x=>x>7))throw Error('prefix reversal oracle coverage');
 return {labels,counts,seeds,edges,checks,oracleStates:words.length,oracleRounds:7,reversalDifferent};
}
function prefixCapacityV410(w,refs,groups,cap){
 const N=w.labels.length,L=w.counts.length,M=groups.reduce((s,g)=>s+g.length,0);
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const hist=groups.map(g=>{const h=Array(L).fill(0);for(const n of g)h[w.labels[n]]++;return h;});
 const a=Array.from({length:L},(_,l)=>hist.reduce((s,h)=>s+h[l],0));
 const pop=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length);
 return refs.map(r=>{
  const S=r.mask.reduce((s,x)=>s+pop[x],0);
  const b=Array(L).fill(0),loss=Array(L).fill(0);let Rm=0;
  for(let i=0;i<groups.length;i++){const g=groups[i],v=bit(r.mask,g[0]);if(g.some(n=>bit(r.mask,n)!==v))throw Error('prefix residual atom mismatch');if(!v)continue;
   Rm+=g.length;for(let l=0;l<L;l++){b[l]+=hist[i][l];loss[l]+=Math.min(hist[i][l],g.length-hist[i][l]);}
  }
  return b.map((x,l)=>({id:r.id,label:l,loss:loss[l],...residualCapacityInterval(N,S,M,Rm,a[l],x,w.counts[l],loss[l],cap)}));
 });
}
    const w=prefixReversalFamilyV410(N),L=8;
    if(N!==100000||cap!==100||newRef.length!==102||hardRules.length!==87||
      newAtoms!==99613||groups.length!==329||members!==716||
      w.checks!==N||w.reversalDifferent!==68724||
      w.counts.join()!=='2002,7008,16464,37125,30261,7140,0,0')throw Error('prefix reversal frozen scope');
    const pre=prefixCapacityV410(w,newRef,groups,cap);
    const o=familyScreen(w.labels,newRef,groups,L,cap);
    const mm=Array.from({length:L},()=>new Uint8Array(N/8));
    for(let n=0;n<N;n++)mm[w.labels[n]][n>>3]|=1<<(n&7);
    const exact=exactStablePairLedger(newRef,mm,w.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
    let possible=0,actualPasses=0,falseRejects=0;
    const summaries=o.summaries.map((r,k)=>{
     let loss=0,splitAtoms=0,separatedPairs=0;
     for(const g of groups){let c=0;for(const n of g)c+=bit(mm[k],n);loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);}
     if(r.K!==w.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('prefix reversal structural parity');
     for(let j=0;j<newRef.length;j++){
      const x=exact[k][j],y=o.rows[j][k],z=pre[j][k];
      for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])if(x[f]!==y[f])throw Error('prefix reversal pair parity');
      if(z.id!==y.id||z.loss!==y.minErrors||y.both<z.lo||y.both>z.hi)throw Error('prefix capacity interval parity');
      possible+=Number(z.possible);actualPasses+=Number(y.pass);falseRejects+=Number(y.pass&&!z.possible);
     }
     return {...r,maskSha256:digest(mm[k]),equalReferences:o.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
       complementReferences:o.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
    });
    if(falseRejects||o.rows.length!==102||o.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (o.selected!==null&&(summaries[o.selected].equalReferences.length||summaries[o.selected].complementReferences.length)))
     throw Error('prefix reversal frozen roster or selection');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'minimum prefix reversal distance filtering family',
      referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
      fullMemberChecks:w.checks,graphEdges:w.edges,seeds:w.seeds,oracleStates:w.oracleStates,oracleRounds:w.oracleRounds,reversalDifferent:w.reversalDifferent,
      pairChecks:816,independentPairChecks:816,capacityPrecheck:{possible,rejected:816-possible,actualPasses,falseRejects,rows:pre},
      ...o,summaries,priorFingerprintsUnchanged:true,
      decision:o.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
    /* STATE / 初心符合性审查: 符合. PL5-R1/R2 fixed directional distance,
     * residual capacity precheck and full independent pair cross-check.
     * V3/N1/E1 isolated; integrated CI pending. Reuse December 1/5 calibration
     * and November 1 trace, earliest complete charter still missing.
     * Scoped bridge scan only; complete cross-area dedup and failure census incomplete.
     * PR11/13/34 and Issue12 checked, parent eight PR workflows successful.
     * Prior negative rows retained, no main, frozen data, default, registry,
     * workflow or gate changes. Historical replay coverage and cost unmeasured.
     * Next sole task: compare dual-platform 816-row outputs and CI;
     * retain all negatives; only unchanged qualifying label proceeds.
     */
   }
   /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
    * Sole task: local harmonic cross-ratio filtering family.
    * Fixed four labels before screening: each of the two contiguous
    * four-position windows contributes one bit if four distinct digits
    * form harmonic position, cross ratio -1. No fitted thresholds.
    * Classical basis: https://encyclopediaofmath.org/wiki/Harmonic_quadruple
    * No mathematical priority claim. Reject if unchanged static gate fails.
    */
   {
    function harmonicWindowFamilyV410(N){
     if(N!==100000)throw Error('harmonic scope');
     const h=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&2*(a*b+c*d)===(a+b)*(c+d);
     // Independent constructive oracle: solve the equation for d, excluding
     // the zero denominator and all repeated coordinates.
     const oracle=new Uint8Array(10000);let tuples=0,triples=0;
     for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++){
      if(new Set([a,b,c]).size!==3)continue;triples++;
      const den=2*c-a-b,num=(a+b)*c-2*a*b;
      if(den&&num%den===0){const d=num/den;
       if(d>=0&&d<=9&&d!==a&&d!==b&&d!==c){oracle[1000*a+100*b+10*c+d]=1;tuples++;}
      }
     }
     const labels=new Uint8Array(N),counts=Array(4).fill(0);
     let checks=0,reversalDifferent=0;
     for(let n=0;n<N;n++){
      const [a,b,c,d,e]=Array.from(String(n).padStart(5,'0'),Number);
      const l=Number(h(a,b,c,d))+2*Number(h(b,c,d,e));
      const j=oracle[Math.floor(n/10)]+2*oracle[n%10000];
      if(l!==j)throw Error('harmonic independent membership '+n);
      const rr=Number(h(e,d,c,b))+2*Number(h(d,c,b,a));
      if(rr!==((l&1)*2+(l>>1)))throw Error('harmonic reversal bit exchange');
      labels[n]=l;counts[l]++;checks++;reversalDifferent+=Number(l!==rr);
     }
     if(tuples!==64||triples!==720||counts.join()!=='98728,632,632,8'||reversalDifferent!==1264)
      throw Error('harmonic frozen census');
     return {labels,counts,checks,tuples,triples,reversalDifferent};
    }
    const w=harmonicWindowFamilyV410(N),L=4;
    if(N!==100000||cap!==100||newRef.length!==102||hardRules.length!==87||
      newAtoms!==99613||groups.length!==329||members!==716||w.checks!==N)
     throw Error('harmonic frozen scope');
    const mm=Array.from({length:L},()=>new Uint8Array(N/8));
    for(let n=0;n<N;n++)mm[w.labels[n]][n>>3]|=1<<(n&7);
    // Capacity precheck on frozen residual atoms before exact census.
    const hist=groups.map(g=>{const h=Array(L).fill(0);for(const n of g)h[w.labels[n]]++;return h;});
    const a=Array.from({length:L},(_,l)=>hist.reduce((s,h)=>s+h[l],0));
    const pop=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length);
    const pre=newRef.map(r=>{
     const S=r.mask.reduce((s,x)=>s+pop[x],0);
     const b=Array(L).fill(0),loss=Array(L).fill(0);let Rm=0;
     for(let i=0;i<groups.length;i++){
      const g=groups[i],v=bit(r.mask,g[0]);
      if(g.some(n=>bit(r.mask,n)!==v))throw Error('harmonic residual atom mismatch');
      if(!v)continue;Rm+=g.length;
      for(let l=0;l<L;l++){b[l]+=hist[i][l];loss[l]+=Math.min(hist[i][l],g.length-hist[i][l]);}
     }
     return b.map((x,l)=>({id:r.id,label:l,loss:loss[l],...residualCapacityInterval(N,S,members,Rm,a[l],x,w.counts[l],loss[l],cap)}));
    });
    const o=familyScreen(w.labels,newRef,groups,L,cap);
    const exact=exactStablePairLedger(newRef,mm,w.counts,groups,Array.from({length:L},(_,i)=>i),cap,N);
    let possible=0,actualPasses=0,falseRejects=0;
    const summaries=o.summaries.map((r,k)=>{
     let loss=0,splitAtoms=0,separatedPairs=0;
     for(const g of groups){let c=0;for(const n of g)c+=bit(mm[k],n);loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);}
     if(r.K!==w.counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
       exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('harmonic residual parity');
     for(let j=0;j<newRef.length;j++){
      const x=exact[k][j],y=o.rows[j][k],z=pre[j][k];
      for(const f of ['id','both','onlyTarget','onlyReference','minErrors','pass'])
       if(x[f]!==y[f])throw Error('harmonic pair parity');
      if(z.id!==y.id||z.loss!==y.minErrors||y.both<z.lo||y.both>z.hi)
       throw Error('harmonic capacity parity');
      possible+=Number(z.possible);actualPasses+=Number(y.pass);falseRejects+=Number(y.pass&&!z.possible);
     }
     return {...r,maskSha256:digest(mm[k]),equalReferences:o.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
       complementReferences:o.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
    });
    if(falseRejects||o.rows.length!==102||o.rows.some(r=>r.length!==L)||
      frozen.some((r,i)=>r.id!==newRef[i].id||r.sha!==digest(newRef[i].mask)||r.sha!==digest(optIn.get(r.id)))||
      (o.selected!==null&&(summaries[o.selected].equalReferences.length||summaries[o.selected].complementReferences.length)))
     throw Error('harmonic frozen roster or selection');
    console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'local harmonic cross-ratio filtering family',
     referenceCount:102,defaultCount:87,cap,atoms:newAtoms,residualAtoms:groups.length,residualMembers:members,
     fullMemberChecks:w.checks,windowChecks:2*w.checks,oracleTriples:w.triples,oracleTuples:w.tuples,reversalDifferent:w.reversalDifferent,
     pairChecks:408,independentPairChecks:408,capacityPrecheck:{possible,rejected:408-possible,actualPasses,falseRejects,rows:pre},
     ...o,summaries,priorFingerprintsUnchanged:true,
     decision:o.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));

    /* PL5-R1/R2, 2026-12-14, INTERNAL/AI_AUTHORED.
     * Remaining entry audit for fixed label 2 only. Parent edd50e4c:
     * eight workflows / 15 jobs successful, two 408-row reports identical.
     * 407 negative rows retained; no tuning, reselection or registration.
     */
    {
     const id='harmonic-window-label2-entry-audit',K=632,expected='9f22238bb0ecaff54a05cd3d97c0dea1e197fce27046e9940d5b729cb775da93';
     const fixed=[{id:'legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10',both:64,onlyTarget:568,onlyReference:9936,minErrors:1}];
     if(o.selected!==2||summaries.reduce((s,r)=>s+r.qualifying,0)!==1||
        summaries[2].maskSha256!==expected||falseRejects||actualPasses!==1)throw Error('harmonic entry frozen selection');
     // Independent cross-product form of the harmonic relation.
     const h=(a,b,c,d)=>new Set([a,b,c,d]).size===4&&(a-c)*(b-d)===-(a-d)*(b-c);
     const target=new Uint8Array(N/8);let count=0;
     for(let n=0;n<N;n++){
      const [a,b,c,d,e]=Array.from(String(n).padStart(5,'0'),Number);
      const keep=h(b,c,d,e)&&!h(a,b,c,d);
      if(keep!==(w.labels[n]===2)||Number(keep)!==bit(mm[2],n))throw Error('harmonic entry member parity');
      if(keep){target[n>>3]|=1<<(n&7);count++;}
     }
     if(count!==K||digest(target)!==expected)throw Error('harmonic entry fingerprint');
     const expanded=cycle23Audit(newRef,{mask:target,K}),c=conditionalNovelty(newRef,target,N,cap);
     const positive=c.qualifying.filter(r=>r.minErrors>0)
       .map(({id,both,onlyTarget,onlyReference,minErrors})=>({id,both,onlyTarget,onlyReference,minErrors}));
     if(expanded.referenceCount!==102||expanded.atoms!==99613||expanded.splitAtoms!==6||
        expanded.minErrors!==6||expanded.aliases.length||expanded.complements.length||
        c.targetMinErrors!==6||c.strictNew!==1||c.qualified!==expanded.nonemptyAtMost100.length||
        JSON.stringify(positive)!==JSON.stringify(fixed))throw Error('harmonic entry structural parity');
     const scratch=createRegistry(N),registered=scratch.register(id,target);
     if(registered.K!==K||registered.degenerate||registered.matches.length)throw Error('harmonic entry identity');
     const comparisons=expanded.pairs.map((p,i)=>{
      const l=o.rows[i][2],x=scratch.compare(scratch.get(id),optIn.get(p.id));
      if(!l||p.id!==frozen[i].id||p.id!==l.id||x.equal||x.complement||
        x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
        p.both+p.onlyTarget+p.onlyReference+p.neither!==N||
        l.both!==p.both||l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference||l.neither!==p.neither)
        throw Error('harmonic entry registry parity');
      const q=c.qualifying.find(r=>r.id===p.id),H=groups.reduce((s,g)=>s+(bit(newRef[i].mask,g[0])?Math.floor(g.length/2):0),0);
      const envelope=conditionalEnvelopeV410(N,p.both+p.onlyReference,K,H,cap);
      const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
      if(Boolean(q)!==eligible||l.minErrors>H||(q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
        q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||l.pass!==Boolean(q&&q.minErrors>0))
        throw Error('harmonic entry envelope');
      return {...p,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
       disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
        (p.both===0?'empty_intersection':p.both>cap?'over_cap':'non_strict_marginal')};
     });
     const replacement=boundedReplacement(newRef,{id,mask:target},N);
     if(replacement.K!==K||replacement.referenceCount!==102||replacement.pairs!==5151||
       replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||replacement.zero.loss!==K)
       throw Error('harmonic entry bounded replacement');
     const detached=scratch.get(id);detached[0]^=255;
     let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
     if(!duplicateRejected||digest(scratch.get(id))!==expected||
       frozen.some((x,i)=>x.id!==newRef[i].id||x.sha!==digest(newRef[i].mask)||x.sha!==digest(optIn.get(x.id)))||
       newRef.length!==102||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('harmonic entry isolation');
     console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'local harmonic cross-ratio label 2 remaining entry audit',
       K,maskSha256:expected,referenceCount:102,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
       minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
       qualifying:fixed,strictNew:c.strictNew,independentMemberChecks:N,replacement,comparisons,
       registryPairChecks:comparisons.length,duplicateRejected,priorFingerprintsUnchanged:true,
       decision:'research-only; entry audit CI pending; no registration'}));

     // V410_044: package only the fixed, accepted label in a separate opt-in registry.
     {
      const entry=currentAssetManifest[15],tested=testHarmonicWindowAsset(harmonicWindowKeep,compileHarmonicWindowMask);
      const packaged=compileHarmonicWindowMask(),assetId=harmonicWindowAsset.id;
      if(!entry||Object.entries(harmonicWindowAsset).some(([k,v])=>entry[k]!==v)||
         entry.module!=='local_harmonic_window_label_two_asset_v410_044.mjs'||entry.acceptance!=='REGISTERED_RESEARCH_CI_PENDING'||
         tested.K!==K||tested.checks!==N||tested.reversalChecks!==N||tested.reverseK!==K||tested.tuples!==64||
         tested.fixedIntersection!==64||tested.rejected!==9||tested.byteChecks!==N/8||!tested.freshMask||
         digest(packaged)!==expected||!packaged.every((v,i)=>v===target[i])||
         o.selected!==2||summaries.reduce((s,r)=>s+r.qualifying,0)!==1)
        throw Error('harmonic packaged asset parity');
      const optInRegistry=createRegistry(N);
      for(const r of newRef)optInRegistry.register(r.id,r.mask);
      const row=optInRegistry.register(assetId,packaged);
      if(row.K!==K||row.degenerate||row.matches.length)throw Error('harmonic opt-in identity');
      const pairs=newRef.map(r=>optInRegistry.pair(assetId,r.id));
      for(let i=0;i<pairs.length;i++){
       const x=pairs[i],y=comparisons[i];
       if(newRef[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||
          x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)
        throw Error('harmonic packaged pair parity');
      }
      const optIn103=[...newRef,{id:assetId,mask:packaged,family:harmonicWindowAsset.family}];
      const copy=optInRegistry.get(assetId);copy[0]^=255;
      let duplicate=false;try{optInRegistry.register(assetId,packaged)}catch{duplicate=true}
      if(!duplicate||digest(optInRegistry.get(assetId))!==expected||
         optIn103.length!==103||new Set(optIn103.map(r=>r.id)).size!==103||
         frozen.some((x,i)=>x.id!==newRef[i].id||x.sha!==digest(newRef[i].mask)||
          x.sha!==digest(optInRegistry.get(x.id))||x.sha!==digest(optIn.get(x.id)))||
         newRef.length!==102||hardRules.length!==87||scoreActual.namedRules!==87)
        throw Error('harmonic packaged isolation');
      console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'local harmonic cross-ratio label 2 research asset packaging',
       asset:harmonicWindowAsset,tested,defaultCount:87,frozenReferenceCount:102,optInCount:103,
       registryPairChecks:pairs.length,qualifying:fixed,negativeDiscoveryRows:407,
       priorFingerprintsUnchanged:true,duplicateRejected:duplicate,decision:'research-only; package CI pending'}));
      /* PL5-R1/R2, 2026-12-14, INTERNAL/AI_AUTHORED.
       * Sole task: local three-increment Pythagorean filtering family.
       * Fixed four labels: two contiguous windows; nonzero absolute
       * increments satisfy a^2+b^2=c^2 in any order. Euclid I.47,
       * classical theorem, no priority claim. No fitted parameters.
       * Parent 87f711b1 eight CI workflows successful. Unchanged gate.
       */
      {
       const refs=optIn103,L=4,prior=refs.map(r=>({id:r.id,sha:digest(r.mask)}));
       const rg=[];let refined=0;
       for(const g of groups){
        const halves=[[],[]];for(const n of g)halves[bit(packaged,n)].push(n);
        refined+=Number(halves.every(h=>h.length>0));
        for(const h of halves)if(h.length>1)rg.push(h);
       }
       const atoms=newAtoms+refined,M=rg.reduce((s,g)=>s+g.length,0);
       if(N!==100000||cap!==100||refs.length!==103||hardRules.length!==87||
          refined!==6||atoms!==99619||M-rg.length!==N-atoms||
          new Set(prior.map(r=>r.id)).size!==103)throw Error('increment frozen scope');
       const signatures=new Set(),seen=new Set();
       for(const g of rg){
        const key=refs.map(r=>bit(r.mask,g[0])).join('');
        if(signatures.has(key))throw Error('increment duplicate signature');signatures.add(key);
        for(const n of g){
         if(seen.has(n)||refs.map(r=>bit(r.mask,n)).join('')!==key)throw Error('increment residual membership');seen.add(n);
        }
       }
       const h=(a,b,c,d)=>{
        const x=b-a,y=c-b,z=d-c;if(!x||!y||!z)return false;
        const u=x*x,v=y*y,w=z*z;return u+v===w||u+w===v||v+w===u;
       };
       // Construct signed walks independently from the only bounded triple.
       const triples=[];
       for(let a=1;a<=9;a++)for(let b=a;b<=9;b++)for(let c=b;c<=9;c++)
        if(a*a+b*b===c*c)triples.push([a,b,c]);
       if(JSON.stringify(triples)!=='[[3,4,5]]')throw Error('increment bounded triples');
       const oracle=new Uint8Array(10000);let tuples=0;
       for(const [x,y,z] of [[3,4,5],[3,5,4],[4,3,5],[4,5,3],[5,3,4],[5,4,3]])
        for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])for(let a=0;a<10;a++){
         const b=a+i*x,c=b+j*y,d=c+k*z;if([b,c,d].some(t=>t<0||t>9))continue;
         const n=1000*a+100*b+10*c+d;if(oracle[n])throw Error('increment duplicate walk');oracle[n]=1;tuples++;
        }
       const labels=new Uint8Array(N),counts=Array(L).fill(0);
       const masks=Array.from({length:L},()=>new Uint8Array(N/8));let reverseDifferent=0;
       for(let n=0;n<N;n++){
        const [a,b,c,d,e]=Array.from(String(n).padStart(5,'0'),Number);
        const l=Number(h(a,b,c,d))+2*Number(h(b,c,d,e));
        if(l!==oracle[Math.floor(n/10)]+2*oracle[n%10000])throw Error('increment independent membership');
        const rr=Number(h(e,d,c,b))+2*Number(h(d,c,b,a));
        if(rr!==((l&1)*2+(l>>1)))throw Error('increment reversal');
        labels[n]=l;counts[l]++;masks[l][n>>3]|=1<<(n&7);reverseDifferent+=Number(l!==rr);
       }
       if(tuples!==104||counts.join()!=='98048,912,912,128'||reverseDifferent!==1824)
        throw Error('increment frozen census');
       const hist=rg.map(g=>{const a=Array(L).fill(0);for(const n of g)a[labels[n]]++;return a;});
       const a=Array.from({length:L},(_,l)=>hist.reduce((s,h)=>s+h[l],0));
       const pop=Uint8Array.from({length:256},(_,i)=>i.toString(2).replace(/0/g,'').length);
       const pre=refs.map(r=>{
        const S=r.mask.reduce((s,x)=>s+pop[x],0);
        const b=Array(L).fill(0),loss=Array(L).fill(0);let Rm=0;
        for(let i=0;i<rg.length;i++){
         const g=rg[i],v=bit(r.mask,g[0]);
         if(g.some(n=>bit(r.mask,n)!==v))throw Error('increment atom mismatch');
         if(!v)continue;Rm+=g.length;
         for(let l=0;l<L;l++){b[l]+=hist[i][l];loss[l]+=Math.min(hist[i][l],g.length-hist[i][l]);}
        }
        return b.map((x,l)=>({id:r.id,label:l,loss:loss[l],...residualCapacityInterval(N,S,M,Rm,a[l],x,counts[l],loss[l],cap)}));
       });
       const result=familyScreen(labels,refs,rg,L,cap),exact=exactStablePairLedger(refs,masks,counts,rg,[0,1,2,3],cap,N);
       let possible=0,actualPasses=0,falseRejects=0;
       const summaries=result.summaries.map((r,k)=>{
        let loss=0,splitAtoms=0,separatedPairs=0;
        for(const g of rg){let c=0;for(const n of g)c+=bit(masks[k],n);loss+=Math.min(c,g.length-c);splitAtoms+=Number(c>0&&c<g.length);separatedPairs+=c*(g.length-c);}
        if(r.K!==counts[k]||r.minErrors!==loss||r.splitAtoms!==splitAtoms||r.separatedPairs!==separatedPairs||
           exact[k].filter(x=>x.pass).length!==r.qualifying)throw Error('increment residual parity');
        for(let j=0;j<refs.length;j++){
         const x=exact[k][j],y=result.rows[j][k],z=pre[j][k];
         for(const key of ['id','both','onlyTarget','onlyReference','minErrors','pass'])
          if(x[key]!==y[key])throw Error('increment pair parity');
         if(z.id!==y.id||z.loss!==y.minErrors||y.both<z.lo||y.both>z.hi)throw Error('increment capacity parity');
         possible+=Number(z.possible);actualPasses+=Number(y.pass);falseRejects+=Number(y.pass&&!z.possible);
        }
        return {...r,maskSha256:digest(masks[k]),
         equalReferences:result.rows.map(q=>q[k]).filter(q=>q.onlyTarget===0&&q.onlyReference===0).map(q=>q.id),
         complementReferences:result.rows.map(q=>q[k]).filter(q=>q.both===0&&q.neither===0).map(q=>q.id)};
       });
       if(falseRejects||result.rows.length!==103||result.rows.some(r=>r.length!==L)||
          prior.some((r,i)=>r.id!==refs[i].id||r.sha!==digest(refs[i].mask)||r.sha!==digest(optInRegistry.get(r.id)))||
          (result.selected!==null&&(summaries[result.selected].equalReferences.length||summaries[result.selected].complementReferences.length)))
        throw Error('increment frozen gate isolation');
       console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'adjacent three-increment Pythagorean filtering family',
        referenceCount:103,defaultCount:87,cap,atoms,residualAtoms:rg.length,residualMembers:M,
        fullMemberChecks:N,windowChecks:2*N,oracleTuples:tuples,reverseDifferent,
        pairChecks:412,independentPairChecks:412,capacityPrecheck:{possible,rejected:412-possible,actualPasses,falseRejects,rows:pre},
        ...result,summaries,priorFingerprintsUnchanged:true,
        decision:result.selected===null?'archive negative; no registration':'research-only; remaining entry checks after CI'}));
       /* 2026-12-14 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
        * Fixed label 2 remaining entry audit, not a new search.
        * Source d003fa997302547d7ad1a01d00f4f79b32b23b35:
        * eight successful CI runs, 13 passes / 399 negatives.
        * Freeze exactly the three previously qualifying reference pairs.
        */
       {
        const id='increment-label2-entry-audit',K=912,expected='f87147e0f5e0824d36b1b63b1b83340d2ee8e34e32fa096e4dfda7632e3d0506';
        const fixed=[
         {id:'legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10',both:93,minErrors:2},
         {id:'legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10',both:75,minErrors:2},
         {id:'V410_010',both:64,minErrors:1}];
        const ordered=rows=>rows.slice().sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
        if(result.selected!==2||actualPasses!==13||falseRejects||summaries[2].K!==K||
           summaries[2].qualifying!==3||summaries[2].maskSha256!==expected)
         throw Error('increment entry frozen selection');
        // Independent fixed bounded triple test, no fitted threshold.
        const is345=(a,b,c,d)=>[Math.abs(b-a),Math.abs(c-b),Math.abs(d-c)].sort((x,y)=>x-y).join(',')==='3,4,5';
        const target=new Uint8Array(N/8);let count=0,memberChecks=0;
        for(let n=0;n<N;n++){
         const [a,b,c,d,e]=Array.from(String(n).padStart(5,'0'),Number);
         const keep=is345(b,c,d,e)&&!is345(a,b,c,d);
         if(keep!==(labels[n]===2)||Number(keep)!==bit(masks[2],n))throw Error('increment entry member parity');
         if(keep){target[n>>3]|=1<<(n&7);count++;}memberChecks++;
        }
        if(count!==K||digest(target)!==expected||memberChecks!==N)throw Error('increment entry fingerprint');
        const expanded=cycle23Audit(refs,{mask:target,K}),c=conditionalNovelty(refs,target,N,cap);
        const positive=c.qualifying.filter(r=>r.minErrors>0).map(({id,both,minErrors})=>({id,both,minErrors}));
        if(expanded.referenceCount!==103||expanded.atoms!==99619||expanded.splitAtoms!==6||
           expanded.minErrors!==6||expanded.aliases.length||expanded.complements.length||
           c.targetMinErrors!==6||c.strictNew!==3||c.qualified!==expanded.nonemptyAtMost100.length||
           JSON.stringify(ordered(positive))!==JSON.stringify(ordered(fixed)))throw Error('increment entry structural parity');
        const scratch=createRegistry(N),registered=scratch.register(id,target);
        if(registered.K!==K||registered.degenerate||registered.matches.length)throw Error('increment entry identity');
        const comparisons=expanded.pairs.map((p,i)=>{
         const l=result.rows[i][2],x=scratch.compare(scratch.get(id),optInRegistry.get(p.id));
         if(!l||p.id!==prior[i].id||p.id!==l.id||x.equal||x.complement||
            x.both!==p.both||x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
            p.both+p.onlyTarget+p.onlyReference+p.neither!==N||
            l.both!==p.both||l.onlyTarget!==p.onlyTarget||l.onlyReference!==p.onlyReference||l.neither!==p.neither)
          throw Error('increment entry registry parity');
         const q=c.qualifying.find(r=>r.id===p.id),H=rg.reduce((s,g)=>s+(bit(refs[i].mask,g[0])?Math.floor(g.length/2):0),0);
         const envelope=conditionalEnvelopeV410(N,p.both+p.onlyReference,K,H,cap);
         const eligible=p.both>0&&p.both<=cap&&p.onlyTarget>0&&p.onlyReference>0;
         if(Boolean(q)!==eligible||l.minErrors>H||(q&&(!envelope.feasible||p.both<envelope.lo||p.both>envelope.hi||
            q.minErrors!==l.minErrors||q.minErrors>envelope.maxErrors))||l.pass!==Boolean(q&&q.minErrors>0))
          throw Error('increment entry envelope');
         return {...p,eligible,conditionalMinErrors:l.minErrors,capacity:H,envelope,
          disposition:eligible?(l.pass?'structural_pass':'zero_conditional_difference'):
           (p.both===0?'empty_intersection':p.both>cap?'over_cap':'non_strict_marginal')};
        });
        const replacement=boundedReplacement(refs,{id,mask:target},N);
        if(replacement.K!==K||replacement.referenceCount!==103||replacement.pairs!==5253||
           replacement.two.loss<expanded.minErrors||replacement.one.loss<replacement.two.loss||replacement.zero.loss!==K)
         throw Error('increment entry bounded replacement');
        const detached=scratch.get(id);detached[0]^=255;
        let duplicateRejected=false;try{scratch.register(id,target)}catch{duplicateRejected=true}
        if(!duplicateRejected||digest(scratch.get(id))!==expected||
           prior.some((r,i)=>r.id!==refs[i].id||r.sha!==digest(refs[i].mask)||r.sha!==digest(optInRegistry.get(r.id)))||
           comparisons.length!==103||refs.length!==103||hardRules.length!==87||scoreActual.namedRules!==87)
         throw Error('increment entry isolation');
        console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'adjacent three-increment label 2 remaining entry audit',
         K,maskSha256:expected,referenceCount:103,defaultCount:87,atoms:expanded.atoms,splitAtoms:expanded.splitAtoms,
         minErrors:expanded.minErrors,aliases:expanded.aliases,complements:expanded.complements,
         qualifying:fixed,strictNew:c.strictNew,independentMemberChecks:memberChecks,replacement,comparisons,
         registryPairChecks:comparisons.length,duplicateRejected,priorFingerprintsUnchanged:true,
         negativeDiscoveryRows:399,decision:'research-only; entry audit CI pending; no registration'}));
        // V410_045: only the frozen label is packaged in a separate opt-in registry.
        {
         const entry=currentAssetManifest[16],tested=testIncrementWindowAsset(incrementWindowKeep,compileIncrementWindowMask);
         const compiled=compileIncrementWindowMask(),assetId=incrementWindowAsset.id;
         if(!entry||Object.entries(incrementWindowAsset).some(([k,v])=>entry[k]!==v)||
            entry.module!=='local_increment_label_two_asset_v410_045.mjs'||entry.acceptance!=='REGISTERED_RESEARCH_CI_PENDING'||
            tested.K!==K||tested.checks!==N||tested.reversalChecks!==N||tested.reverseK!==K||tested.tuples!==104||
            tested.fixedIntersections.join()!=='93,75'||tested.rejected!==9||tested.byteChecks!==N/8||!tested.freshMask||
            digest(compiled)!==expected||!compiled.every((v,i)=>v===target[i])||
            result.selected!==2||actualPasses!==13||c.strictNew!==3)
          throw Error('increment packaged asset parity');
         const registry104=createRegistry(N);
         for(const r of refs)registry104.register(r.id,r.mask);
         const row=registry104.register(assetId,compiled);
         if(row.K!==K||row.degenerate||row.matches.length)throw Error('increment packaged identity');
         const pairs=refs.map(r=>registry104.pair(assetId,r.id));
         for(let i=0;i<pairs.length;i++){
          const x=pairs[i],y=comparisons[i];
          if(refs[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||x.onlyB!==y.onlyReference||
             x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)
           throw Error('increment packaged pair parity');
         }
         for(const f of fixed){
          const i=refs.findIndex(r=>r.id===f.id);
          if(i<0||pairs[i].both!==f.both)throw Error('increment packaged fixed pair');
         }
         const optIn104=[...refs,{id:assetId,mask:compiled,family:incrementWindowAsset.family}];
         const copy=registry104.get(assetId);copy[0]^=255;
         let duplicate=false;try{registry104.register(assetId,compiled)}catch{duplicate=true}
         if(!duplicate||digest(registry104.get(assetId))!==expected||
            optIn104.length!==104||new Set(optIn104.map(r=>r.id)).size!==104||
            prior.some((x,i)=>x.id!==refs[i].id||x.sha!==digest(refs[i].mask)||
             x.sha!==digest(registry104.get(x.id))||x.sha!==digest(optInRegistry.get(x.id)))||
            refs.length!==103||hardRules.length!==87||scoreActual.namedRules!==87)
          throw Error('increment packaged isolation');
         // Shared exact conditional evaluator; unchanged from prior fixed gate.
           function circularConditionalBounded(ref,target,N,cap){
            const read=(m,n)=>(m[n>>3]>>(n&7))&1;
            const audit=conditionalNovelty(ref,target,N,cap);
            const rows=[];
            for(const [j,r] of ref.entries()){
             const selected=[];let both=0,total=0;
             for(let n=0;n<N;n++){
              const t=read(target,n);total+=t;
              if(read(r.mask,n)){selected.push(n);both+=t;}
             }
             const S=selected.length,onlyTarget=total-both,onlyReference=S-both;
             const eligible=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
             const q=audit.qualifying.find(p=>p.id===r.id);
             if(eligible!==Boolean(q))throw Error('circular conditional eligibility parity');
             if(!eligible){
              rows.push({id:r.id,both,onlyTarget,onlyReference,disposition:both===0?'empty_intersection':both>cap?'over_cap':'non_strict_marginal'});
              continue;
             }
             if(q.both!==both||q.onlyTarget!==onlyTarget||q.onlyReference!==onlyReference)throw Error('circular conditional pair parity');
             // Restrict to reference support; retain all old masks as Boolean inputs.
             const bytes=Math.ceil(S/8),tmask=new Uint8Array(bytes),base=ref.map(a=>({id:a.id,mask:new Uint8Array(bytes)})),groups=new Map();
             for(let i=0;i<S;i++){
              const n=selected[i],t=read(target,n);let sig=0n;
              if(t)tmask[i>>3]|=1<<(i&7);
              for(let k=0;k<ref.length;k++){
               const v=read(ref[k].mask,n);sig=(sig<<1n)|BigInt(v);
               if(v)base[k].mask[i>>3]|=1<<(i&7);
              }
              let g=groups.get(sig);if(!g){g=[0,0];groups.set(sig,g);}g[t]++;
             }
             let loss=0,split=0,H=0;
             for(const g of groups.values()){loss+=Math.min(...g);split+=Number(g[0]>0&&g[1]>0);H+=Math.floor((g[0]+g[1])/2);}
             if(loss!==q.minErrors||split!==q.splitAtoms||loss>H)throw Error('circular independent conditional loss');
             let id='circular:conditional:target';while(base.some(a=>a.id===id))id+=':';
             const bounded=boundedReplacement(base,{id,mask:tmask},S);
             if(bounded.K!==both||bounded.referenceCount!==ref.length||bounded.pairs!==ref.length*(ref.length-1)/2||
                bounded.zero.loss!==Math.min(both,onlyReference)||bounded.two.loss<loss||
                bounded.one.loss<bounded.two.loss||bounded.zero.loss<bounded.one.loss)
              throw Error('circular conditional bounded parity');
             rows.push({id:r.id,both,onlyTarget,onlyReference,minErrors:loss,splitAtoms:split,capacity:H,bounded,
               disposition:loss>0?'structural_pass':'zero_conditional_difference'});
            }
            if(rows.filter(r=>r.disposition==='structural_pass').length!==audit.strictNew||
               rows.filter(r=>r.bounded).length!==audit.qualified)throw Error('circular conditional census');
            return {targetMinErrors:audit.targetMinErrors,qualified:audit.qualified,strictNew:audit.strictNew,rows};
           }
           function testCircularConditionalBounded(){
            let cases=0,eligible=0,truthTables=0;
            for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
             const refs=[{id:'a',mask:Uint8Array.of(a)},{id:'b',mask:Uint8Array.of(b)}];
             const out=circularConditionalBounded(refs,Uint8Array.of(t),4,4);
             for(let j=0;j<2;j++){
              const r=j===0?a:b,q=out.rows[j];if(!q.bounded)continue;eligible++;
              let best=5;
              for(let f=0;f<16;f++){
               let e=0;for(let n=0;n<4;n++)if((r>>n)&1){
                const sig=((a>>n)&1)+2*((b>>n)&1);
                e+=Number(((f>>sig)&1)!==((t>>n)&1));
               }best=Math.min(best,e);truthTables++;
              }
              if(q.minErrors!==best||q.bounded.two.loss!==best)throw Error('circular conditional truth table oracle');
             }cases++;
            }
            return {cases,eligible,truthTables};
           }
           
         /* 2026-12-15 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
          * Sole task: unique three-color partition filtering operator.
          * Frozen definition: on five labeled positions join i<j iff
          * |d_i-d_j|+j-i is prime; retain iff chromatic number is three
          * and exactly one unlabeled proper three-partition exists.
          * Classical definition: Harary, Graph Theory (1969), pp.137-140;
          * https://mathworld.wolfram.com/UniquelyColorableGraph.html
          * Distinct mapping from earlier degree, visibility and cycle
          * structures; scoped comparison only, no priority claim.
          * Reject constant masks, equal/complement masks or zero minimum
          * reconstruction loss. Positive loss is necessary, not sufficient.
          * No parameter search, historical inputs, registration or new gate.
          * Parent a950164266464981886642a255567905b0ed7c86.
          */
         {
function verifyUniqueThreeColorFilter(N=100000){
 if(N!==100000)throw Error("unique three-color domain");
 const edges=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
 // Method A: restricted-growth partitions, each unlabeled partition once.
 function partitionCount(g,k){
  let total=0;const c=[0,0,0,0,0];
  function rec(i,used){
   if(i===5){if(used===k)total++;return;}
   for(let v=0;v<Math.min(k,used+1);v++){
    let ok=true;
    for(let e=0;e<10;e++){const [a,b]=edges[e];if(b===i&&(g&(1<<e))&&c[a]===v){ok=false;break;}}
    if(ok){c[i]=v;rec(i+1,Math.max(used,v+1));}
   }
  }rec(0,0);return total;
 }
 // Method B: exhaustive labeled assignments, no partition normalization.
 function labelledCount(g,k){
  let total=0;
  for(let a=0;a<k**5;a++){
   let m=a;const c=[];for(let i=0;i<5;i++){c.push(m%k);m=Math.floor(m/k);}
   if(edges.every(([i,j],e)=>!(g&(1<<e))||c[i]!==c[j]))total++;
  }return total;
 }
 const primary=new Uint8Array(1024),oracle=new Uint8Array(1024);
 let acceptedGraphs=0;
 for(let g=0;g<1024;g++){
  const p1=partitionCount(g,1),p2=partitionCount(g,2),p3=partitionCount(g,3);
  const q2=labelledCount(g,2),q3=labelledCount(g,3);
  if(q2!==2*p1+2*p2||q3!==3*p1+6*p2+6*p3)throw Error("color partition count parity");
  primary[g]=Number(p1===0&&p2===0&&p3===1);
  oracle[g]=Number(q2===0&&q3===6);
  if(primary[g]!==oracle[g])throw Error("unique color graph parity");
  acceptedGraphs+=primary[g];
 }
 function graphA(d){let g=0;for(let e=0;e<10;e++){const [i,j]=edges[e];if([2,3,5,7,11,13].includes(Math.abs(d[i]-d[j])+j-i))g|=1<<e;}return g;}
 function graphB(d){let g=0,e=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++,e++){const v=Math.max(d[i],d[j])-Math.min(d[i],d[j])+j-i;let p=v>=2;for(let z=2;z*z<=v;z++)if(v%z===0)p=false;if(p)g+=2**e;}return g;}
 const mask=new Uint8Array(N/8),seen=new Uint8Array(1024);
 let K=0;
 for(let n=0;n<N;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),g=graphA(d),h=graphB(d);
  const t=primary[g];seen[g]=1;
  if(g!==h||t!==oracle[h]||t!==primary[graphA([...d].reverse())]||t!==primary[graphA(d.map(v=>9-v))])throw Error("unique color member parity");
  if(t){mask[n>>3]|=1<<(n&7);K++;}
 }
 return {mask,K,graphChecks:1024,acceptedGraphs,realizedGraphs:seen.reduce((a,b)=>a+b,0),memberChecks:N,reversalChecks:N,complementChecks:N};
}
          const u=verifyUniqueThreeColorFilter(N);
          if(u.K!==5138||u.graphChecks!==1024||u.acceptedGraphs!==85||
             u.realizedGraphs!==936||u.memberChecks!==N||
             u.reversalChecks!==N||u.complementChecks!==N)throw Error("unique color frozen census");
          const before=optIn104.map(r=>({id:r.id,sha:digest(r.mask)}));
          const ev=cycle23Audit(optIn104,u);
          const groups=new Map();
          for(let n=0;n<N;n++){
           let sig=0n;
           for(const r of optIn104)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
           let g=groups.get(sig);if(!g){g=[0,0];groups.set(sig,g);}
           g[(u.mask[n>>3]>>(n&7))&1]++;
          }
          let loss=0,split=0;for(const g of groups.values()){loss+=Math.min(...g);split+=Number(g[0]>0&&g[1]>0);}
          if(ev.atoms!==99625||ev.referenceCount!==104||loss!==ev.minErrors||split!==ev.splitAtoms||
             groups.size!==ev.atoms||hardRules.length!==87||
             before.some((r,i)=>r.id!==optIn104[i].id||r.sha!==digest(optIn104[i].mask)||r.sha!==digest(registry104.get(r.id))))
            throw Error("unique color frozen scope or signature parity");
          const {mask:uniqueColorMask,...counts}=u;
          console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"unique three-color partition residual gate",
            ...counts,defaultCount:87,maskSha256:digest(uniqueColorMask),independentSignatureChecks:N,...ev,
            priorFingerprintsUnchanged:true,decision:ev.minErrors===0||ev.aliases.length||ev.complements.length?
            "reject redundant":"research-only; conditional gate pending"}));
          /* 2026-12-15 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
           * Conditional contribution only. Frozen source 67cf9dada and
           * dual-platform run 49421314050, 17 strict nonempty pairs.
           * Reuse the previously tested exact conditional/bounded evaluator;
           * no new parameter search or registration. All negative rows retained.
           */
          {
           const fixed=[["V410_007",70],["V410_011",96],["V410_012",2],
            ["V410_014",23],["V410_016",10],["V410_020",25],["V410_021",11],
            ["V410_022",3],["V410_024",1],["V410_026",45],["V410_037",44],
            ["V410_038",17],["V410_039",4],["V410_040",41],["V410_041",42],
            ["V410_044",24],["V410_045",28]];
           const sortPairs=a=>a.slice().sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
           const expectedPairs=JSON.stringify(sortPairs(fixed));
           const sha="83e88fd48c3ecc255d977cd66003ba44b6b4146976f35fbfbff15116d59a4782";
           if(N!==100000||u.K!==5138||digest(u.mask)!==sha||
              ev.referenceCount!==104||ev.atoms!==99625||ev.minErrors!==28||
              ev.splitAtoms!==28||ev.aliases.length||ev.complements.length||
              JSON.stringify(sortPairs(ev.nonemptyAtMost100.map(r=>[r.id,r.K])))!==expectedPairs)
             throw Error("unique color conditional frozen input");
           const out=circularConditionalBounded(optIn104,u.mask,N,100);
           const qualified=out.rows.filter(r=>r.bounded);
           if(out.targetMinErrors!==28||out.qualified!==17||out.rows.length!==104||
              JSON.stringify(sortPairs(qualified.map(r=>[r.id,r.both])))!==expectedPairs)
             throw Error("unique color conditional frozen pairs");
           for(const [i,r] of out.rows.entries()){
            const p=ev.pairs[i],S=r.both+r.onlyReference;
            if(r.id!==p.id||r.both!==p.both||r.onlyTarget!==p.onlyTarget||r.onlyReference!==p.onlyReference||
               r.both+r.onlyTarget+r.onlyReference+p.neither!==N)
             throw Error("unique color conditional four-cell parity");
            if(r.bounded){
             const envelope=conditionalEnvelopeV410(N,S,u.K,r.capacity,100);
             if(!envelope.feasible||r.both<envelope.lo||r.both>envelope.hi||
                r.minErrors>envelope.maxErrors||r.bounded.pairs!==5356)
              throw Error("unique color conditional capacity parity");
            }
           }
           const globalReplacement=boundedReplacement(optIn104,{id:"unique-color:entry",mask:u.mask},N);
           if(globalReplacement.K!==u.K||globalReplacement.referenceCount!==104||
              globalReplacement.pairs!==5356||globalReplacement.two.loss<28||
              globalReplacement.one.loss<globalReplacement.two.loss||
              globalReplacement.zero.loss!==u.K||hardRules.length!==87||scoreActual.namedRules!==87||
              before.some((r,i)=>r.id!==optIn104[i].id||r.sha!==digest(optIn104[i].mask)||
                r.sha!==digest(registry104.get(r.id))))
             throw Error("unique color conditional isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"unique three-color partition conditional contribution gate",
            source:"67cf9dada0072e2e8561456390176db74c90f2e2",K:u.K,maskSha256:sha,
            referenceCount:104,defaultCount:87,globalReplacement,
            conditionalBoundedPairChecks:qualified.reduce((s,r)=>s+r.bounded.pairs,0),
            ...out,negativeRows:104-out.strictNew,priorFingerprintsUnchanged:true,
            decision:out.strictNew===0?"archive negative after CI":"research-only; remaining entry CI pending; no registration"}));
          }

          /* 2026-12-15 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
           * Localized optimum multiplicity filter. Classical weighted matching:
           * Edmonds, Maximum Matching and a Polyhedron With 0,1-Vertices (1965).
           * Unlike cyclic coprime-gap matching: complete graph, squared
           * positional/digit distances, optimality ties and unmatched support.
           * Fixed definition, no threshold sweep; no mathematical priority claim.
           * Joint initial screen: exact global and conditional loss, strict
           * nonempty intersection <=100, no equal/complement masks.
           * Zero eligible conditional loss archives negative; no registration.
           */
          {
function verifyLocalizedMatchingFilter(N=100000){
 if(N!==100000)throw Error("matching domain");
 // Minimum total squared distance; two disjoint edges; exactly one unmatched vertex.
 // Retain if more than one optimum exists but all optima leave the same vertex unmatched.
 const edges=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j,(1<<i)|(1<<j)]);
 const pairs=[];for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)if(!(edges[i][2]&edges[j][2]))pairs.push([i,j,31^(edges[i][2]|edges[j][2])]);
 if(pairs.length!==15)throw Error("matching census");
 function primary(d){
  const w=edges.map(([i,j])=>(d[i]-d[j])**2+(i-j)**2);
  let best=Infinity,count=0,free=0;
  for(const [i,j,m] of pairs){const x=w[i]+w[j];if(x<best){best=x;count=1;free=m;}else if(x===best){count++;free|=m;}}
  return [best,count,free];
 }
 function oracle(d){
  const dist=(a,b)=>{const dx=Math.abs(a-b),dy=Math.abs(d[a]-d[b]);return dx*dx+dy*dy;};
  let best=Infinity,count=0,free=0;
  for(let i=0;i<5;i++){
   const [a,b,c,e]=[0,1,2,3,4].filter(x=>x!==i);
   for(const v of [dist(a,b)+dist(c,e),dist(a,c)+dist(b,e),dist(a,e)+dist(b,c)]){
    if(v<best){best=v;count=1;free=2**i;}else if(v===best){count++;free|=2**i;}
   }
  }
  return [best,count,free];
 }
 const keep=([_,count,free])=>count>1&&(free&(free-1))===0;
 const reverseBits=x=>{let y=0;for(let i=0;i<5;i++)if(x&(1<<i))y|=1<<(4-i);return y;};
 const same=(a,b)=>a.every((v,i)=>v===b[i]);
 const mask=new Uint8Array(N/8),hist={};let K=0;
 for(let n=0;n<N;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),a=primary(d),b=oracle(d),r=primary([...d].reverse()),c=primary(d.map(x=>9-x));
  if(!same(a,b)||!same(a,c)||a[0]!==r[0]||a[1]!==r[1]||reverseBits(a[2])!==r[2])throw Error("matching parity "+n);
  const k=String(a[1])+":"+String(a[2].toString(2).replace(/0/g,"").length);hist[k]=(hist[k]||0)+1;
  if(keep(a)){mask[n>>3]|=1<<(n&7);K++;}
 }
 return {mask,K,matchingCount:pairs.length,memberChecks:N,reversalChecks:N,complementChecks:N,hist};
}
           const v=verifyLocalizedMatchingFilter(N);
           const {mask:vm,...vc}=v;
           const expected={"K":2284,"matchingCount":15,"memberChecks":100000,"reversalChecks":100000,"complementChecks":100000,"hist":{"3:3":1096,"1:1":84070,"2:2":12112,"4:3":176,"2:1":2284,"3:2":224,"4:2":26,"8:4":12}};
           if(JSON.stringify(vc)!==JSON.stringify(expected))throw Error("localized matching census drift");
           const snapshot=optIn104.map(r=>({id:r.id,sha:digest(r.mask)}));
           const global=cycle23Audit(optIn104,v),joint=conditionalNovelty(optIn104,vm,N,100);
           // Independently sum minority counts on each anchor support via compact signature.
           const groups=new Map();
           for(let n=0;n<N;n++){
            let sig=0n;
            for(const r of optIn104)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
            let g=groups.get(sig);if(!g){g=[0,0];groups.set(sig,g);}
            g[(vm[n>>3]>>(n&7))&1]++;
           }
           let loss=0,split=0;
           const conditional=Array(optIn104.length).fill(0),conditionalSplits=Array(optIn104.length).fill(0);
           for(const [sig,g] of groups){
            const m=Math.min(...g);if(!m)continue;loss+=m;split++;
            for(let i=0;i<optIn104.length;i++)if((sig>>BigInt(optIn104.length-1-i))&1n){conditional[i]+=m;conditionalSplits[i]++;}
           }
           const rows=global.pairs.map((p,i)=>{
            const q=joint.qualifying.find(a=>a.id===p.id);
            const eligible=p.both>0&&p.both<=100&&p.onlyTarget>0&&p.onlyReference>0;
            if(eligible!==Boolean(q)||q&&(q.both!==p.both||q.onlyTarget!==p.onlyTarget||q.onlyReference!==p.onlyReference||q.minErrors!==conditional[i]||q.splitAtoms!==conditionalSplits[i]))throw Error("localized matching conditional parity");
            if(conditional[i]>Math.min(p.both,p.onlyReference)||conditional[i]>loss)throw Error("localized matching bound");
            return {...p,eligible,minErrors:conditional[i],splitAtoms:conditionalSplits[i],disposition:!eligible?(p.both===0?"empty_intersection":p.both>100?"over_cap":"non_strict_marginal"):conditional[i]>0?"structural_pass":"zero_conditional_difference"};
           });
           const passed=rows.filter(r=>r.disposition==="structural_pass").length;
           if(N!==100000||optIn104.length!==104||hardRules.length!==87||groups.size!==99625||global.atoms!==groups.size||global.minErrors!==loss||global.splitAtoms!==split||joint.targetMinErrors!==loss||joint.strictNew!==passed||joint.qualified!==rows.filter(r=>r.eligible).length||snapshot.some((r,i)=>r.id!==optIn104[i].id||r.sha!==digest(optIn104[i].mask)||r.sha!==digest(registry104.get(r.id))))throw Error("localized matching scope or joint parity");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"localized matching joint structural gate",...vc,maskSha256:digest(vm),referenceCount:104,defaultCount:87,atoms:groups.size,minErrors:loss,splitAtoms:split,aliases:global.aliases,complements:global.complements,qualified:joint.qualified,strictNew:passed,rows,priorFingerprintsUnchanged:true,decision:v.K===0||v.K===N||global.aliases.length||global.complements.length||loss===0||passed===0?"archive negative after CI":"research-only; bounded and remaining entry checks pending"}));

           /* 2026-12-15 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Fixed positive anchor only, from 40ba3655 and dual-platform run 49457596748.
            * No threshold search. Bounded Boolean replacement and remaining static entry
            * checks; all other 103 dispositions retained, no registration.
            */
           {

            const fixedId="V410_039",targetId="localized-matching:entry";
            const expectedSha="a7b8acf88e6cd2255f046eb66fcfdcfb318018a5e0a589132e7968a8f7e28ea2";
            const fixed=rows.filter(r=>r.disposition==="structural_pass"),anchor=optIn104.find(r=>r.id===fixedId);
            if(N!==100000||v.K!==2284||digest(vm)!==expectedSha||global.minErrors!==13||
               global.splitAtoms!==13||global.aliases.length||global.complements.length||
               joint.qualified!==13||passed!==1||fixed.length!==1||fixed[0].id!==fixedId||
               fixed[0].both!==50||fixed[0].onlyTarget!==2234||fixed[0].onlyReference!==2926||
               fixed[0].neither!==94790||fixed[0].minErrors!==1||fixed[0].splitAtoms!==1||
               !anchor||digest(anchor.mask)!=="459a7ea872b4a6415ae6421a1934560d3c413fe710ee73ddf8f67a31bb978278")
             throw Error("matching frozen entry scope");
            const toy=testMatchingRestricted(),target={id:targetId,mask:vm};
            if(toy.cases!==3840||toy.truthTables!==61440)throw Error("matching restricted toy census");
            const restricted=auditMatchingRestricted(optIn104,target,fixedId,N);
            const envelope=conditionalEnvelopeV410(N,restricted.S,v.K,restricted.capacity,100);
            if(restricted.S!==2976||restricted.K!==50||restricted.loss!==1||restricted.split!==1||
               restricted.independentPairs!==5356||!envelope.feasible||restricted.K<envelope.lo||
               restricted.K>envelope.hi||restricted.loss>envelope.maxErrors)
             throw Error("matching conditional entry parity");
            const replacement=boundedReplacement(optIn104,target,N);
            if(replacement.K!==2284||replacement.referenceCount!==104||replacement.pairs!==5356||
               replacement.zero.loss!==2284||replacement.two.loss<13||
               replacement.one.loss<replacement.two.loss||replacement.zero.loss<replacement.one.loss)
             throw Error("matching global entry parity");
            const scratch=createRegistry(N),registered=scratch.register(targetId,vm);
            if(registered.K!==2284||registered.degenerate||registered.matches.length)
             throw Error("matching scratch registry identity");
            const comparisons=rows.map((p,i)=>{
             const x=scratch.compare(scratch.get(targetId),registry104.get(p.id));
             if(p.id!==optIn104[i].id||x.equal||x.complement||x.both!==p.both||
                x.onlyA!==p.onlyTarget||x.onlyB!==p.onlyReference||x.neither!==p.neither||
                p.both+p.onlyTarget+p.onlyReference+p.neither!==N)
              throw Error("matching scratch registry comparison");
             return p;
            });
            const detached=scratch.get(targetId);detached[0]^=255;
            let duplicateRejected=false;try{scratch.register(targetId,vm)}catch{duplicateRejected=true}
            if(!duplicateRejected||digest(scratch.get(targetId))!==expectedSha||comparisons.length!==104||
               optIn104.length!==104||hardRules.length!==87||scoreActual.namedRules!==87||
               snapshot.some((r,i)=>r.id!==optIn104[i].id||r.sha!==digest(optIn104[i].mask)||
                 r.sha!==digest(registry104.get(r.id))))
             throw Error("matching entry isolation");
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"localized matching fixed positive anchor remaining entry audit",
             source:"40ba3655c68c764ec55ddce98f01641d5f748aa1",K:v.K,maskSha256:expectedSha,
             referenceCount:104,defaultCount:87,globalMinErrors:13,fixed:fixed[0],toy,restricted,envelope,
             replacement,registryPairChecks:comparisons.length,negativeRows:103,comparisons,
             duplicateRejected,priorFingerprintsUnchanged:true,
             decision:"research-only; remaining entry audit CI pending; no registration"}));
            // V410_046: only the fixed matching operator, separate opt-in registry.
            {
             const entry=currentAssetManifest[17],tested=testLocalizedMatchingAsset(localizedMatchingKeep,compileLocalizedMatchingMask);
             const compiled=compileLocalizedMatchingMask(),assetId=localizedMatchingAsset.id;
             if(!entry||Object.entries(localizedMatchingAsset).some(([k,v])=>entry[k]!==v)||
                entry.module!=='localized_matching_asset_v410_046.mjs'||entry.acceptance!=='REGISTERED_RESEARCH_CI_PENDING'||
                tested.K!==2284||tested.checks!==N||tested.reversalChecks!==N||tested.complementChecks!==N||
                tested.rejected!==9||tested.byteChecks!==N/8||!tested.freshMask||
                digest(compiled)!==expectedSha||!compiled.every((v,i)=>v===vm[i])||
                restricted.loss!==1||restricted.bounded.two.loss!==49||replacement.two.loss!==2283)
              throw Error('matching packaged asset parity');
             const registry105=createRegistry(N);
             for(const r of optIn104)registry105.register(r.id,r.mask);
             const row=registry105.register(assetId,compiled);
             if(row.K!==2284||row.degenerate||row.matches.length)throw Error('matching packaged identity');
             const pairs=optIn104.map(r=>registry105.pair(assetId,r.id));
             for(let i=0;i<pairs.length;i++){
              const x=pairs[i],y=comparisons[i];
              if(optIn104[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
                 x.onlyB!==y.onlyReference||x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)
               throw Error('matching packaged pair parity');
             }
             const ai=optIn104.findIndex(r=>r.id===fixedId);
             if(ai<0||pairs[ai].both!==50)throw Error('matching packaged fixed pair');
             const optIn105=[...optIn104,{id:assetId,mask:compiled,family:localizedMatchingAsset.family}];
             const copy=registry105.get(assetId);copy[0]^=255;
             let duplicate=false;try{registry105.register(assetId,compiled)}catch{duplicate=true}
             if(!duplicate||digest(registry105.get(assetId))!==expectedSha||
                optIn105.length!==105||new Set(optIn105.map(r=>r.id)).size!==105||
                snapshot.some((x,i)=>x.id!==optIn104[i].id||x.sha!==digest(optIn104[i].mask)||
                 x.sha!==digest(registry105.get(x.id))||x.sha!==digest(registry104.get(x.id)))||
                optIn104.length!==104||hardRules.length!==87||scoreActual.namedRules!==87)
              throw Error('matching packaged isolation');
             console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'V410_046 localized matching research asset package',
              decisionCommit:localizedMatchingAsset.decisionCommit,assetId,...tested,maskSha256:expectedSha,
              referenceCount:104,optInCount:105,defaultCount:87,registryPairChecks:pairs.length,
              fixedPair:{id:fixedId,K:50,conditionalLoss:1},negativeRows:103,duplicateRejected:duplicate,
              priorFingerprintsUnchanged:true,decision:'research-only package; integrated CI pending'}));
             /* PL5-R1/R2, 2026-12-15: one fixed edit-sort structural filter.
              * Freeze 105 opt-in masks and the existing <=100 strict gate.
              * Reject exact aliases, complements, zero global residual or
              * no positive eligible conditional residual. Preserve all rows.
              */
             {
              const edit=editSortAudit(),{mask:em,...ec}=edit;
              if(edit.K!==36264||ec.memberChecks!==N||ec.dualChecks!==N||
                 ec.alignmentCount!==252||ec.hist.join()!=="63736,30804,4956,504,0,0"||
                 digest(em)!=="800dde1be7c69b466246105bcd1d73ca0216b7d8142f46d4e46dfacec9aa2d24")
                throw Error("edit-sort frozen census drift");
              const before=optIn105.map(r=>({id:r.id,sha:digest(r.mask)}));
              const glob=cycle23Audit(optIn105,edit),cond=conditionalNovelty(optIn105,em,N,100);
              // Independently compute quotient atoms via a BigInt signature.
              const groups=new Map();
              for(let n=0;n<N;n++){
               let sig=0n;for(const r of optIn105)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
               let a=groups.get(sig);if(!a){a=[0,0];groups.set(sig,a);}a[(em[n>>3]>>(n&7))&1]++;
              }
              let loss=0,split=0;
              const residual=Array(105).fill(0),splits=Array(105).fill(0);
              for(const [sig,a] of groups){
               const m=Math.min(...a);if(!m)continue;loss+=m;split++;
               for(let i=0;i<105;i++)if((sig>>BigInt(104-i))&1n){residual[i]+=m;splits[i]++;}
              }
              const rows=glob.pairs.map((x,i)=>{
               const eligible=x.both>0&&x.both<=100&&x.onlyTarget>0&&x.onlyReference>0;
               const q=cond.qualifying.find(y=>y.id===x.id);
               const z=registry105.compare(em,optIn105[i].mask);
               if(z.both!==x.both||z.onlyA!==x.onlyTarget||z.onlyB!==x.onlyReference||z.neither!==x.neither||
                  eligible!==Boolean(q)||q&&(q.both!==x.both||q.onlyTarget!==x.onlyTarget||q.onlyReference!==x.onlyReference||q.minErrors!==residual[i]||q.splitAtoms!==splits[i])||
                  residual[i]>Math.min(x.both,x.onlyReference)||residual[i]>loss)
                 throw Error("edit-sort conditional parity");
               return {...x,eligible,minErrors:residual[i],splitAtoms:splits[i],
                disposition:!eligible?(x.both===0?"empty_intersection":x.both>100?"over_cap":"non_strict_marginal"):residual[i]>0?"structural_pass":"zero_conditional_difference"};
              });
              const strictNew=rows.filter(x=>x.disposition==="structural_pass").length;
              if(N!==100000||optIn105.length!==105||hardRules.length!==87||rows.length!==105||
                 glob.atoms!==groups.size||glob.minErrors!==loss||glob.splitAtoms!==split||
                 cond.targetMinErrors!==loss||cond.strictNew!==strictNew||
                 cond.qualified!==rows.filter(x=>x.eligible).length||
                 before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||x.sha!==digest(registry105.get(x.id))))
                throw Error("edit-sort gate isolation");
              const pass=glob.aliases.length===0&&glob.complements.length===0&&loss>0&&strictNew>0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"fixed edit-sort alignment filtering screen",sourceHead:"0fb0eecf1c1cdd88b879ead59ca0c3b1da362cfd",
               ...ec,maskSha256:digest(em),referenceCount:105,defaultCount:87,atoms:groups.size,minErrors:loss,splitAtoms:split,
               aliases:glob.aliases,complements:glob.complements,strictNew,negativeRows:105-strictNew,rows,priorFingerprintsUnchanged:true,
               decision:pass?"research-only; remaining entry tests required":"archive negative after CI"}));
             }

             /* PL5-R1/R2 | 2026-12-15 | INTERNAL/AI_AUTHORED.
              * Fixed horizontal visibility: i<j adjacent iff each intervening
              * digit is strictly less than both endpoints. Retain iff minimum
              * vertex cover exceeds maximum matching. Adjacent positions form
              * a path, hence matching=2; equivalently no independent triple.
              * Luque et al., PRE 80 (2009), 046103,
              * https://doi.org/10.1103/PhysRevE.80.046103; classical cover
              * and matching inequalities, not a mathematical priority claim.
              * Distinct from archived natural-visibility induced four-cycle
              * filter (all labels degenerate). No threshold or parameter sweep.
              * Frozen gate: no alias/complement, positive global loss and
              * nonempty <=100 strict pair with positive conditional loss.
              */
             {
              function hvgCoverAudit(){
               const N=100000,mask=new Uint8Array(N/8),hist=[0,0,0,0,0,0];
               const pop=Array.from({length:32},(_,n)=>n.toString(2).replace(/0/g,'').length);
               function primary(d){
                const adj=Array(5).fill(0);for(let i=0;i<5;i++){let high=-1;for(let j=i+1;j<5;j++){if(high<Math.min(d[i],d[j])){adj[i]|=1<<j;adj[j]|=1<<i;}high=Math.max(high,d[j]);}}
                const I=[0],M=[0];for(let S=1;S<32;S++){const b=S&-S,i=31-Math.clz32(b),T=S^b;I[S]=Math.max(I[T],1+I[T&~adj[i]]);M[S]=M[T];for(let q=T&adj[i];q;q&=q-1)M[S]=Math.max(M[S],1+M[T^(q&-q)]);}
                return [5-I[31],M[31]];
               }
               function oracle(d){
                const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let ok=true;for(let k=i+1;k<j;k++)if(d[k]>=d[i]||d[k]>=d[j])ok=false;if(ok)E.push((1<<i)|(1<<j));}
                let tau=5,nu=0;for(let s=0;s<32;s++)if(pop[s]<tau&&E.every(e=>(s&e)!==0))tau=pop[s];for(let i=0;i<E.length;i++){nu=Math.max(nu,1);for(let j=i+1;j<E.length;j++)if(!(E[i]&E[j]))nu=2;}return [tau,nu];
               }
               let K=0,checks=0;for(let n=0;n<N;n++){
                const d=Array.from(String(n).padStart(5,'0'),Number),p=primary(d),q=oracle(d),r=primary(d.slice().reverse());
                if(p[0]!==q[0]||p[1]!==q[1]||p[0]!==r[0]||p[1]!==r[1]||p[1]!==2||p[0]<p[1])throw Error('HVG parity '+n);
                hist[p[0]-p[1]]++;if(p[0]>p[1]){K++;mask[n>>3]|=1<<(n&7);}checks++;
               }
               for(const [d,tau] of [[[0,0,0,0,0],2],[[9,1,8,1,9],3]])if(primary(d).join()!==[tau,2].join()||oracle(d).join()!==[tau,2].join())throw Error('HVG control');
               if(K<=0||K>=N||K!==N-hist[0])throw Error('HVG degenerate');
               return {mask,K,hist,memberChecks:checks,reversalChecks:checks};
              }
              const hvg=hvgCoverAudit(),{mask:hm,...hc}=hvg;
              if(hvg.K!==50016||hc.memberChecks!==N||hc.reversalChecks!==N||
                 hc.hist.join()!=="49984,50016,0,0,0,0"||
                 digest(hm)!=="096c6d1e2466522bcdc2d8b07c80eabe4d11f3004b5676a27f248a2825866d41")
               throw Error("HVG frozen census drift");
              const before=optIn105.map(r=>({id:r.id,sha:digest(r.mask)}));
              const glob=cycle23Audit(optIn105,hvg),cond=conditionalNovelty(optIn105,hm,N,100);
              // Independently compute quotient atoms via a BigInt signature.
              const groups=new Map();
              for(let n=0;n<N;n++){
               let sig=0n;for(const r of optIn105)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
               let a=groups.get(sig);if(!a){a=[0,0];groups.set(sig,a);}a[(hm[n>>3]>>(n&7))&1]++;
              }
              let loss=0,split=0;
              const residual=Array(105).fill(0),splits=Array(105).fill(0);
              for(const [sig,a] of groups){
               const m=Math.min(...a);if(!m)continue;loss+=m;split++;
               for(let i=0;i<105;i++)if((sig>>BigInt(104-i))&1n){residual[i]+=m;splits[i]++;}
              }
              const rows=glob.pairs.map((x,i)=>{
               const eligible=x.both>0&&x.both<=100&&x.onlyTarget>0&&x.onlyReference>0;
               const q=cond.qualifying.find(y=>y.id===x.id);
               const z=registry105.compare(hm,optIn105[i].mask);
               if(z.both!==x.both||z.onlyA!==x.onlyTarget||z.onlyB!==x.onlyReference||z.neither!==x.neither||
                  eligible!==Boolean(q)||q&&(q.both!==x.both||q.onlyTarget!==x.onlyTarget||q.onlyReference!==x.onlyReference||q.minErrors!==residual[i]||q.splitAtoms!==splits[i])||
                  residual[i]>Math.min(x.both,x.onlyReference)||residual[i]>loss)
                 throw Error("HVG conditional parity");
               return {...x,eligible,minErrors:residual[i],splitAtoms:splits[i],
                disposition:!eligible?(x.both===0?"empty_intersection":x.both>100?"over_cap":"non_strict_marginal"):residual[i]>0?"structural_pass":"zero_conditional_difference"};
              });
              const strictNew=rows.filter(x=>x.disposition==="structural_pass").length;
              if(N!==100000||optIn105.length!==105||hardRules.length!==87||rows.length!==105||
                 glob.atoms!==groups.size||glob.minErrors!==loss||glob.splitAtoms!==split||
                 cond.targetMinErrors!==loss||cond.strictNew!==strictNew||
                 cond.qualified!==rows.filter(x=>x.eligible).length||
                 before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||x.sha!==digest(registry105.get(x.id))))
                throw Error("HVG gate isolation");
              const pass=glob.aliases.length===0&&glob.complements.length===0&&loss>0&&strictNew>0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"fixed horizontal visibility cover matching gap filtering screen",sourceHead:"d641cfd24d0489cd85adcfe164bc05eacaa86b9b",
               ...hc,maskSha256:digest(hm),referenceCount:105,defaultCount:87,atoms:groups.size,minErrors:loss,splitAtoms:split,
               aliases:glob.aliases,complements:glob.complements,strictNew,negativeRows:105-strictNew,rows,priorFingerprintsUnchanged:true,
               decision:pass?"research-only; remaining entry tests required":"archive negative after CI"}));
             }

             /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
              * Sole task: exact single-feature-fiber feasibility, rather than another
              * arbitrary fixed predicate. Predeclared feature is the sorted multiset
              * of five cyclic adjacent absolute gaps, including the closing gap.
              * A fiber is all identities with the same multiset. No labels or unions
              * selected. For any pair in one residual Boolean atom inside R, a single
              * fiber F can separate the pair iff exactly one member belongs to F;
              * strict 1..100 intersection and F outside R require
              * 1 <= |F intersect R| <= 100 and |F intersect R| < |F|.
              * The excluded same-atom member automatically witnesses R outside F.
              * Thus aggregate feasibility is exact for single-fiber equality rules,
              * not for unions, and does not imply admission or historical coverage.
              * Earlier orbit-witness audit (12-05) considered arbitrary orbit unions
              * for reversal/reflection at 95 masks; this restricts to one fixed feature
              * fiber at 105 masks and does not construct any new filter.
              * Existing neighbor-gap and cyclic coprime-gap rules are different
              * scoped predicates; full cross-area dedup remains incomplete. No
              * mathematical priority claim, no threshold search, no label/member
              * identities emitted. Prior 8/8 CI verified. No additional CI jobs.
              */
             {

function gapFeaturePartition(N){
 if(N!==100000)throw Error("gap feature domain");
 const labels=new Uint32Array(N),by=new Map(),inverse=new Map(),sizes=[];
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const g=d.map((x,i)=>Math.abs(x-d[(i+1)%5])).sort((a,b)=>a-b);
  const k=g.join("");
  // Independent digit extraction and base-6 histogram encoding, no sorting.
  let v=n;const e=[];for(let i=0;i<5;i++){e.push(v%10);v=Math.floor(v/10);}
  const h=Array(10).fill(0);
  for(let i=0;i<5;i++)h[Math.abs(e[i]-e[(i+4)%5])]++;
  const z=h.reduce((s,x)=>6*s+x,0);
  if(!by.has(k)){if(inverse.has(z))throw Error("gap feature inverse");by.set(k,{id:by.size,z});inverse.set(z,k);sizes.push(0);}
  const t=by.get(k);
  if(t.z!==z||inverse.get(z)!==k)throw Error("gap feature oracle");
  labels[n]=t.id;sizes[t.id]++;
 }
 if(sizes.reduce((s,x)=>s+x,0)!==N||inverse.size!==by.size)throw Error("gap feature conservation");
 return {labels,sizes,featureChecks:N};
}
function gapFiberAudit(ref,N,labels,sizes,groups,cap){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 if(labels.length!==N||sizes.reduce((a,b)=>a+b,0)!==N||!Number.isInteger(cap)||cap<1)throw Error("fiber scope");
 const members=Array.from(sizes,()=>[]),active=new Set(),packed=[];
 for(let n=0;n<N;n++){if(!members[labels[n]])throw Error("fiber label");members[labels[n]].push(n);}
 if(members.some((g,i)=>g.length!==sizes[i]))throw Error("fiber sizes");
 const seen=new Set();
 for(const g of groups){
  if(g.length<2||g.some(n=>n<0||n>=N||seen.has(n)))throw Error("fiber groups");
  const h=new Map();for(const n of g){seen.add(n);h.set(labels[n],(h.get(labels[n])??0)+1);}
  if(h.size>1){for(const k of h.keys())active.add(k);packed.push({g,cells:[...h]});}
 }
 const rows=[];
 for(const r of ref){
  if(r.mask.length!==Math.ceil(N/8))throw Error("fiber reference");
  const primary=new Map();
  for(const k of active){let n=0;for(const x of members[k])n+=bit(r.mask,x);primary.set(k,n);}
  const oracle=new Uint32Array(sizes.length);let S=0;
  for(let n=0;n<N;n++)if(bit(r.mask,n)){oracle[labels[n]]++;S++;}
  for(const [k,n] of primary)if(n!==oracle[k])throw Error("fiber reference count oracle");
  const ok=k=>{const x=primary.get(k);return x>0&&x<=cap&&x<sizes[k];};
  const eligibleFibers=new Set(),oracleFibers=new Set();
  let atoms=0,splitAtoms=0,separatedPairs=0,eligibleAtoms=0,eligiblePairs=0,oa=0,op=0,os=0;
  for(const g of groups){const b=bit(r.mask,g[0]);if(g.some(n=>bit(r.mask,n)!==b))throw Error("fiber reference varies");atoms+=b;}
  for(const {g,cells} of packed){
   if(!bit(r.mask,g[0]))continue;
   splitAtoms++;let a=false,b=false;
   for(const [k,x] of cells)if(ok(k)){a=true;eligibleFibers.add(k);}
   for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++){
    const [k,x]=cells[i],[l,y]=cells[j];separatedPairs+=x*y;
    if(ok(k)||ok(l))eligiblePairs+=x*y;
   }
   // Direct member-pair oracle, with both strict margins checked explicitly.
   for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){
    const k=labels[g[i]],l=labels[g[j]];if(k===l)continue;os++;
    const pass=t=>oracle[t]>0&&oracle[t]<=cap&&oracle[t]<S&&oracle[t]<sizes[t];
    const p=pass(k),q=pass(l);if(p)oracleFibers.add(k);if(q)oracleFibers.add(l);
    if(p||q){op++;b=true;}
   }
   eligibleAtoms+=Number(a);oa+=Number(b);
  }
  if(oa!==eligibleAtoms||op!==eligiblePairs||os!==separatedPairs||
   eligibleFibers.size!==oracleFibers.size||[...eligibleFibers].some(k=>!oracleFibers.has(k))||
   eligibleAtoms>splitAtoms||splitAtoms>atoms||eligiblePairs>separatedPairs)throw Error("fiber pair oracle");
  rows.push({id:r.id,S,atoms,splitAtoms,separatedPairs,eligibleAtoms,eligiblePairs,eligibleFibers:eligibleFibers.size});
 }
 return {featureClasses:sizes.length,activeFibers:active.size,featureSplitAtoms:packed.length,
  positiveReferences:rows.filter(r=>r.eligibleFibers>0).length,rows};
}
function gapFiberToy(){
 let checks=0,configs=0;
 const partitions=[];
 function make(a){if(a.length===4){partitions.push(a);return;}for(let k=0;k<=1+Math.max(-1,...a);k++)make([...a,k]);}
 make([]);
 const pop=x=>{let s=0;for(;x;x>>>=1)s+=x&1;return s;};
 for(const labels of partitions)for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const sizes=Array(1+Math.max(...labels)).fill(0),fibers=sizes.map(()=>0);for(let n=0;n<4;n++){sizes[labels[n]]++;fibers[labels[n]]|=1<<n;}
  const by=new Map();for(let n=0;n<4;n++){const s=((a>>n)&1)+2*((b>>n)&1);if(!by.has(s))by.set(s,[]);by.get(s).push(n);}
  const groups=[...by.values()].filter(g=>g.length>1),ref=[a,b].map((m,i)=>({id:String(i),mask:Uint8Array.of(m)}));
  configs++;
  for(let cap=1;cap<=4;cap++){
   const q=gapFiberAudit(ref,4,labels,sizes,groups,cap);
   for(const [i,m] of [a,b].entries()){
    let atoms=0,pairs=0;const eligible=new Set();
    for(const g of groups){
     if(!((m>>g[0])&1))continue;let any=false;
     for(let x=0;x<g.length;x++)for(let y=x+1;y<g.length;y++){
      if(labels[g[x]]===labels[g[y]])continue;let good=false;
      for(let k=0;k<fibers.length;k++){
       const t=fibers[k],j=pop(t&m);if(j<1||j>cap||j===pop(m)||j===pop(t))continue;
       if(((t>>g[x])&1)!==((t>>g[y])&1)){eligible.add(k);good=true;}
      }
      if(good){pairs++;any=true;}
     }
     atoms+=Number(any);
    }
    const z=q.rows[i];if(z.eligiblePairs!==pairs||z.eligibleAtoms!==atoms||z.eligibleFibers!==eligible.size)throw Error("fiber exhaustive subset oracle");
    checks++;
   }
  }
 }
 return {partitions:partitions.length,configs,checks};
}

              const t=gapFiberToy(),p=gapFeaturePartition(100000);
              if(t.partitions!==15||t.configs!==3840||t.checks!==30720||
               p.sizes.length!==494||Math.max(...p.sizes)!==1280||
               Math.min(...p.sizes)!==10||p.featureChecks!==100000)
               throw Error("gap fiber isolated census");
              const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
              const before=optIn105.map(r=>({id:r.id,sha:digest(r.mask)}));
              if(N!==100000||before.length!==105||hardRules.length!==87||
               beforeNew.length!==100||beforeNew.some(r=>!before.some(x=>x.id===r.id&&x.sha===r.sha)))
               throw Error("gap fiber frozen roster");
              const groups=[],seen=new Set(),sigSeen=new Set();let atoms=part.atoms;
              for(const g of part.groups){
               const q=new Map();for(const n of g){
                if(seen.has(n))throw Error("gap fiber repeated member");seen.add(n);
                const s=optIn105.map(r=>bit(r.mask,n)).join("");
                if(!q.has(s))q.set(s,[]);q.get(s).push(n);
               }
               atoms+=q.size-1;
               for(const [s,h] of q){if(sigSeen.has(s))throw Error("gap fiber refinement collision");sigSeen.add(s);if(h.length>1)groups.push(h);}
              }
              const residualMembers=groups.reduce((s,g)=>s+g.length,0);
              if(atoms!==99638||groups.length!==306||residualMembers!==668||seen.size!==part.members||
               residualMembers-groups.length!==N-atoms)throw Error("gap fiber residual accounting");
              const q=gapFiberAudit(optIn105,N,p.labels,p.sizes,groups,100);
              if(before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                x.sha!==digest(registry105.get(x.id))))throw Error("gap fiber fingerprint isolation");
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
               task:"fixed cyclic absolute-gap multiset single-fiber conditional feasibility",
               sourceHead:"e8f84d3a3ca9fd38b666d6366b967ffb026bff82",referenceCount:105,defaultCount:87,cap:100,
               atoms,residualMembers,residualAtoms:groups.length,toy:t,featureChecks:p.featureChecks,
               maxClass:Math.max(...p.sizes),minClass:Math.min(...p.sizes),...q,
               priorFingerprintsUnchanged:true,decision:q.positiveReferences?
                "feature family feasible; freeze a separately justified predicate before further tests":
                "negative single-fiber family; archive after CI"}));

              /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
               * Single fixed fiber, not chosen from residual labels: a closed walk
               * on integer digits has even total absolute variation. Five strictly
               * positive gaps have sum at least five, hence at least six. Keep
               * exactly the minimum feasible total six; equivalently [1,1,1,1,2].
               * No label sweep or historical input. Independent signed-walk
               * construction and exhaustive Boolean toy oracle; classical integer
               * arithmetic only, no mathematical priority claim. Use the already
               * verified partition and unchanged pair gate; no new workflow.
               */
function buildMinimumPositiveGapCycle(){
 const N=100000,mask=new Uint8Array(N/8),oracle=new Uint8Array(N/8),members=[];
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const add=(m,n)=>{m[n>>3]|=1<<(n&7);};
 for(let n=0;n<N;n++){
  let v=n;const d=Array(5);for(let i=4;i>=0;i--){d[i]=v%10;v=Math.floor(v/10);}
  let s=0,nonzero=true;
  for(let i=0;i<5;i++){const g=Math.abs(d[i]-d[(i+1)%5]);s+=g;nonzero=nonzero&&g>0;}
  if(nonzero&&s===6){add(mask,n);members.push(n);}
 }
 // Independent signed-walk construction: one step has magnitude two;
 // exactly one of the four unit steps has its sign, the others oppose it.
 let sequences=0,constructed=0;
 for(let p=0;p<5;p++)for(const sign of [-1,1])for(let q=0;q<5;q++){
  if(q===p)continue;sequences++;
  const steps=Array.from({length:5},(_,i)=>i===p?2*sign:i===q?sign:-sign);
  for(let x=0;x<10;x++){
   let v=x,n=x,valid=true;
   for(let i=0;i<4;i++){v+=steps[i];if(v<0||v>9){valid=false;break;}n=10*n+v;}
   if(!valid)continue;
   if(v+steps[4]!==x||bit(oracle,n))throw Error("minimum gap walk construction");
   add(oracle,n);constructed++;
  }
 }
 for(let n=0;n<N;n++)if(bit(mask,n)!==bit(oracle,n))throw Error("minimum gap full-domain oracle");
 if(sequences!==40||constructed!==300||members.length!==300)throw Error("minimum gap census");
 return {mask,members,sequences,constructed,memberChecks:N};
}
function minimumGapResidualStats(ref,mask,members,N,groups,cap){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 if(mask.length!==Math.ceil(N/8)||members.length!==new Set(members).size||members.some(n=>!bit(mask,n)))throw Error("minimum gap mask");
 let loss=0,split=0;const errors=ref.map(()=>0),splits=ref.map(()=>0);
 for(const g of groups){
  const yes=g.reduce((s,n)=>s+bit(mask,n),0),m=Math.min(yes,g.length-yes);
  if(!m)continue;loss+=m;split++;
  for(let i=0;i<ref.length;i++){
   const b=bit(ref[i].mask,g[0]);
   if(g.some(n=>bit(ref[i].mask,n)!==b))throw Error("minimum gap non-atom");
   if(b){errors[i]+=m;splits[i]++;}
  }
 }
 const rows=ref.map((r,i)=>{
  if(!Number.isInteger(r.S)||r.S<0||r.S>N)throw Error("minimum gap reference count");
  const both=members.reduce((s,n)=>s+bit(r.mask,n),0),onlyTarget=members.length-both,onlyReference=r.S-both,neither=N-members.length-onlyReference;
  if(Math.min(both,onlyTarget,onlyReference,neither)<0||errors[i]>Math.min(both,onlyReference))throw Error("minimum gap pair accounting");
  const eligible=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
  return {id:r.id,both,onlyTarget,onlyReference,neither,eligible,minErrors:errors[i],splitAtoms:splits[i],
   disposition:!eligible?(both===0?"empty_intersection":both>cap?"over_cap":"non_strict_marginal"):errors[i]>0?"structural_pass":"zero_conditional_difference"};
 });
 return {minErrors:loss,splitAtoms:split,strictNew:rows.filter(r=>r.disposition==="structural_pass").length,
  aliases:rows.filter(r=>r.onlyTarget+r.onlyReference===0).map(r=>r.id),complements:rows.filter(r=>r.both+r.neither===0).map(r=>r.id),rows};
}
function minimumGapToy(){
 let checks=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let t=0;t<16;t++){
  const bit=(m,n)=>(m>>n)&1,pop=m=>[0,1,2,3].reduce((s,n)=>s+bit(m,n),0);
  const ref=[a,b].map((m,i)=>({id:String(i),mask:Uint8Array.of(m),S:pop(m)}));
  const by=new Map();for(let n=0;n<4;n++){const s=bit(a,n)+2*bit(b,n);if(!by.has(s))by.set(s,[]);by.get(s).push(n);}
  const groups=[...by.values()].filter(g=>g.length>1),members=[0,1,2,3].filter(n=>bit(t,n));
  const z=minimumGapResidualStats(ref,Uint8Array.of(t),members,4,groups,2);
  for(let i=0;i<2;i++){
   const r=[a,b][i],row=z.rows[i],both=pop(r&t);
   // Brute-force reconstruction by all Boolean functions of two reference bits.
   let loss=4;
   for(let f=0;f<16;f++){
    let e=0;
    for(let n=0;n<4;n++)if(bit(r,n))e+=Number(bit(t,n)!==bit(f,bit(a,n)+2*bit(b,n)));
    loss=Math.min(loss,e);
   }
   const eligible=both>0&&both<=2&&both<pop(r)&&both<pop(t);
   if(row.both!==both||row.onlyTarget!==pop(t&(~r))||row.onlyReference!==pop(r&(~t))||
      row.neither!==4-pop(r|t)||row.minErrors!==loss||row.eligible!==eligible||
      (row.disposition==="structural_pass")!==(eligible&&loss>0))throw Error("minimum gap toy oracle");
   checks++;
  }
 }
 return checks;
}
              const mg=buildMinimumPositiveGapCycle(),mgToy=minimumGapToy();
              const mgSha=digest(mg.mask);
              if(mgToy!==8192||mgSha!=="c1644d15409ef2c66ac6603a64f93dd1d335e063a0371550eb471a79b726f4b9")
               throw Error("minimum gap frozen census");
              // Confirm the fixed rule is one whole fiber, without selecting
              // a fiber from the residual feasibility report.
              const label=p.labels[mg.members[0]];
              if(p.sizes[label]!==mg.members.length||mg.members.some(n=>p.labels[n]!==label))
               throw Error("minimum gap fiber equivalence");
              const mgRef=optIn105.map((r,i)=>{
               if(q.rows[i].id!==r.id)throw Error("minimum gap roster");
               return {id:r.id,mask:r.mask,S:q.rows[i].S};
              });
              const mgAudit=minimumGapResidualStats(mgRef,mg.mask,mg.members,N,groups,100);
              for(let i=0;i<mgAudit.rows.length;i++){
               const r=mgAudit.rows[i],z=registry105.compare(mg.mask,optIn105[i].mask);
               if(r.both!==z.both||r.onlyTarget!==z.onlyA||r.onlyReference!==z.onlyB||r.neither!==z.neither)
                throw Error("minimum gap registry comparison");
              }
              if(mgAudit.strictNew>0){
               const c=conditionalNovelty(optIn105,mg.mask,N,100);
               if(c.targetMinErrors!==mgAudit.minErrors||c.strictNew!==mgAudit.strictNew||
                c.qualified!==mgAudit.rows.filter(r=>r.eligible).length||
                c.qualifying.some(x=>!mgAudit.rows.some(r=>r.id===x.id&&r.eligible&&
                 r.both===x.both&&r.onlyTarget===x.onlyTarget&&r.onlyReference===x.onlyReference&&
                 r.minErrors===x.minErrors&&r.splitAtoms===x.splitAtoms)))
                throw Error("minimum gap unchanged conditional gate");
              }
              if(before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                x.sha!==digest(registry105.get(x.id))))throw Error("minimum gap fingerprint isolation");
              const mgPass=mgAudit.minErrors>0&&mgAudit.strictNew>0&&
                mgAudit.aliases.length===0&&mgAudit.complements.length===0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
               task:"fixed minimum positive cyclic absolute-gap perimeter filter",sourceHead:"5ea46349fa5198eb89fc3535af0e0a286b516c4c",
               referenceCount:105,defaultCount:87,cap:100,K:mg.members.length,maskSha256:mgSha,
               memberChecks:mg.memberChecks,constructiveSequences:mg.sequences,constructed:mg.constructed,
               toyChecks:mgToy,atoms,residualMembers,residualAtoms:groups.length,
               ...mgAudit,negativeRows:105-mgAudit.strictNew,priorFingerprintsUnchanged:true,
               decision:mgPass?"research-only; remaining entry checks after CI":"archive negative after CI"}));

              /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
               * Sole task: preflight a complete finite feature subfamily, not
               * select a new filter. The seven integer partitions of five are
               * precisely the possible multiplicity shapes of five cyclic gaps.
               * Values and order are forgotten, but frequency structure remains.
               * Freeze all seven shapes before consulting residual counts.
               * For shape H, sum min(|A intersect H|, |A minus H|) over
               * nonsingleton Boolean atoms A: singleton loss is zero.
               * For reference R restrict to atoms inside R. Positive conditional
               * loss is necessary and sufficient for a conditional split.
               * Only those pairs need intersection counting, stopping at cap+1.
               * A shape is feasible only with positive loss, 1..100 intersection
               * and both strict margins. No selection, threshold scan, registry
               * insertion or full gate execution here. All seven dispositions
               * retained. Prior complete multiset census is not evidence for
               * any particular coarsening. Elementary partition arithmetic.
               */
function gapShapePartition(N,baseLabels){
 const shapes=["5","41","32","311","221","2111","11111"], labels=new Uint8Array(N),sizes=shapes.map(()=>0),base=new Map();
 for(let n=0;n<N;n++){
  let v=n;const d=[];for(let i=0;i<5;i++){d.push(v%10);v=Math.floor(v/10);}
  const f=Array(10).fill(0);for(let i=0;i<5;i++)f[Math.abs(d[i]-d[(i+1)%5])]++;
  const key=f.filter(x=>x).sort((a,b)=>b-a).join("");
  const e=Array.from(String(n).padStart(5,"0"),Number);
  const g=e.map((x,i)=>Math.abs(x-e[(i+1)%5])).sort((a,b)=>a-b),runs=[];
  for(let i=0;i<g.length;){let j=i+1;while(j<g.length&&g[j]===g[i])j++;runs.push(j-i);i=j;}
  const k=shapes.indexOf(key);
  if(k<0||runs.sort((a,b)=>b-a).join("")!==key)throw Error("gap shape independent feature check");
  if(baseLabels){const b=baseLabels[n];if(base.has(b)&&base.get(b)!==k)throw Error("gap shape coarsening");base.set(b,k);}
  labels[n]=k;sizes[k]++;
 }
 return {shapes,labels,sizes,featureChecks:N,baseClasses:base.size};
}
function gapShapePreflight(ref,N,labels,sizes,groups,cap){
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 if(labels.length!==N||sizes.reduce((a,b)=>a+b,0)!==N||!Number.isInteger(cap)||cap<1)throw Error("shape scope");
 const members=sizes.map(()=>[]),seen=new Set(),packed=[],globalLoss=sizes.map(()=>0),globalSplit=sizes.map(()=>0);
 for(let n=0;n<N;n++){if(!members[labels[n]])throw Error("shape label");members[labels[n]].push(n);}
 if(members.some((g,k)=>g.length!==sizes[k]))throw Error("shape sizes");
 for(const g of groups){
  if(g.length<2||g.some(n=>n<0||n>=N||seen.has(n)))throw Error("shape groups");
  const count=sizes.map(()=>0);for(const n of g){seen.add(n);count[labels[n]]++;}
  const split=count.map(x=>Math.min(x,g.length-x));
  if(split.some(x=>x)){packed.push({g,split});for(let k=0;k<sizes.length;k++)if(split[k]){globalLoss[k]+=split[k];globalSplit[k]++;}}
 }
 let checks=0;const eligible=sizes.map(()=>0), conditional=sizes.map(()=>0),overCap=sizes.map(()=>0),marginFail=sizes.map(()=>0),rows=[];
 for(const r of ref){
  if(r.mask.length!==Math.ceil(N/8)||!Number.isInteger(r.S)||r.S<0||r.S>N)throw Error("shape reference");
  const loss=sizes.map(()=>0);
  for(const {g,split} of packed){const b=bit(r.mask,g[0]);if(g.some(n=>bit(r.mask,n)!==b))throw Error("shape atom");if(b)for(let k=0;k<sizes.length;k++)loss[k]+=split[k];}
  for(let k=0;k<sizes.length;k++){
   if(!loss[k])continue;conditional[k]++;
   let both=0;
   for(const n of members[k]){checks++;both+=bit(r.mask,n);if(both>cap)break;}
   if(both>cap){overCap[k]++;continue;}
   if(both<1||both>=r.S||both>=sizes[k]){marginFail[k]++;continue;}
   if(loss[k]>Math.min(both,r.S-both))throw Error("shape conditional loss bounds");
   eligible[k]++;rows.push({id:r.id,k,both,minErrors:loss[k]});
  }
 }
 if(conditional.some((x,k)=>x!==eligible[k]+overCap[k]+marginFail[k]))throw Error("shape dispositions");
 return {globalLoss,globalSplit,conditional,eligible,overCap,marginFail,checks,rows};
}
function gapShapeToy(){
 let checks=0;const parts=[];function make(a){if(a.length===4){parts.push(a);return;}for(let k=0;k<=1+Math.max(-1,...a);k++)make([...a,k]);}make([]);
 const bit=(m,n)=>(m>>n)&1,pop=m=>[0,1,2,3].reduce((s,n)=>s+bit(m,n),0);
 for(const labels of parts)for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const sizes=Array(1+Math.max(...labels)).fill(0);for(const k of labels)sizes[k]++;
  const by=new Map();for(let n=0;n<4;n++){const s=bit(a,n)+2*bit(b,n);if(!by.has(s))by.set(s,[]);by.get(s).push(n);}
  const groups=[...by.values()].filter(g=>g.length>1),ref=[a,b].map((m,i)=>({id:String(i),mask:Uint8Array.of(m),S:pop(m)}));
  for(let cap=1;cap<=4;cap++){
   const z=gapShapePreflight(ref,4,labels,sizes,groups,cap);
   for(let k=0;k<sizes.length;k++){
    const t=labels.reduce((m,x,n)=>x===k?m|(1<<n):m,0);
    let global=4;for(let f=0;f<16;f++){let e=0;for(let n=0;n<4;n++)e+=Number(bit(t,n)!==bit(f,bit(a,n)+2*bit(b,n)));global=Math.min(global,e);}
    if(z.globalLoss[k]!==global)throw Error("shape global oracle");
    for(const [i,m] of [a,b].entries()){
     let loss=4;for(let f=0;f<16;f++){let e=0;for(let n=0;n<4;n++)if(bit(m,n))e+=Number(bit(t,n)!==bit(f,bit(a,n)+2*bit(b,n)));loss=Math.min(loss,e);}
     const both=pop(m&t),pass=loss>0&&both>0&&both<=cap&&both<pop(m)&&both<sizes[k],row=z.rows.find(r=>r.id===String(i)&&r.k===k);
     if(Boolean(row)!==pass||row&&(row.both!==both||row.minErrors!==loss))throw Error("shape conditional oracle");checks++;
    }
   }
  }
 }
 return checks;
}
              const shapeP=gapShapePartition(N,p.labels),shapeToy=gapShapeToy();
              if(shapeP.sizes.join()!=="10,1570,1700,11520,17440,46240,21520"||
                 shapeP.baseClasses!==494||shapeToy!==75776||shapeP.featureChecks!==N)
               throw Error("gap multiplicity frozen census");
              const shapeAudit=gapShapePreflight(mgRef,N,shapeP.labels,shapeP.sizes,groups,100);
              if(shapeAudit.checks>N*mgRef.length||
                 before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                   x.sha!==digest(registry105.get(x.id))))throw Error("gap multiplicity isolation");
              const shapeRows=shapeP.shapes.map((shape,k)=>({shape,K:shapeP.sizes[k],
               minErrors:shapeAudit.globalLoss[k],splitAtoms:shapeAudit.globalSplit[k],
               conditionalReferences:shapeAudit.conditional[k],overCap:shapeAudit.overCap[k],
               strictMarginFailure:shapeAudit.marginFail[k],feasibleReferences:shapeAudit.eligible[k]}));
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
               task:"cyclic gap multiplicity shape preflight",sourceHead:"0f584fae58e922bfe7698562921dc3349ad30027",
               referenceCount:105,defaultCount:87,cap:100,atoms,residualMembers,residualAtoms:groups.length,
               featureChecks:shapeP.featureChecks,baseClasses:shapeP.baseClasses,toyChecks:shapeToy,
               intersectionBitChecks:shapeAudit.checks,shapeRows,feasiblePairs:shapeAudit.rows,
               priorFingerprintsUnchanged:true,decision:"preflight only; retain every shape result; no registration"}));

              /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
               * Fixed fine-grained filter, not selected from residual labels.
               * Five distinct positive integer gaps have sum >=15. Closed
               * integer walks have even total variation, so the lower bound
               * is 16, uniquely realized in magnitudes by [1,2,3,4,6].
               * Closure is attainable (2+6=1+3+4). Freeze the equality
               * case, no threshold search, no use of historical input.
               * Reject if the frozen full-domain oracle, fingerprint,
               * nonredundancy, or unchanged 1..100 pair gate fails.
               * Classical arithmetic, no mathematical priority claim.
               */
function buildMinimumDistinctPositiveGapCycle(){
 const N=100000,mask=new Uint8Array(N/8),oracle=new Uint8Array(N/8),members=[];
 const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
 const add=(m,n)=>{m[n>>3]|=1<<(n&7);};
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const g=d.map((x,i)=>Math.abs(x-d[(i+1)%5]));
  if(g.every(x=>x>0)&&new Set(g).size===5&&g.reduce((a,b)=>a+b,0)===16){add(mask,n);members.push(n);}
 }
 // Independently enumerate all permutations of the unique feasible
 // magnitude multiset and all sign assignments satisfying closure.
 const mags=[1,2,3,4,6];let sequences=0,constructed=0,signChecks=0;
 function visit(p,left){
  if(left.length){for(let i=0;i<left.length;i++)visit([...p,left[i]],left.filter((_,j)=>j!==i));return;}
  for(let b=0;b<32;b++){
   signChecks++;
   const steps=p.map((x,i)=>(b&(1<<i))?x:-x);
   if(steps.reduce((a,b)=>a+b,0)!==0)continue;
   sequences++;
   for(let x=0;x<10;x++){
    let v=x,n=x,valid=true;
    for(let i=0;i<4;i++){v+=steps[i];if(v<0||v>9){valid=false;break;}n=10*n+v;}
    if(!valid)continue;
    if(v+steps[4]!==x||bit(oracle,n))throw Error("distinct gap closure construction");
    add(oracle,n);constructed++;
   }
  }
 }
 visit([],mags);
 for(let n=0;n<N;n++)if(bit(mask,n)!==bit(oracle,n))throw Error("distinct gap full-domain oracle");
 if(sequences!==240||signChecks!==3840||constructed!==680||members.length!==680)throw Error("distinct gap census");
 return {mask,members,sequences,constructed,signChecks,memberChecks:N};
}
              const dg=buildMinimumDistinctPositiveGapCycle(),dgSha=digest(dg.mask);
              if(dgSha!=="a0eff4dbb2f37da15cbfba0bac1be02fcbb510f807982c5feb158705f3ec9ffa")
               throw Error("distinct gap frozen fingerprint");
              const dgLabel=p.labels[dg.members[0]];
              if(p.sizes[dgLabel]!==dg.members.length||dg.members.some(n=>p.labels[n]!==dgLabel))
               throw Error("distinct gap fiber equivalence");
              const dgAudit=minimumGapResidualStats(mgRef,dg.mask,dg.members,N,groups,100);
              for(let i=0;i<dgAudit.rows.length;i++){
               const r=dgAudit.rows[i],z=registry105.compare(dg.mask,optIn105[i].mask);
               if(r.both!==z.both||r.onlyTarget!==z.onlyA||r.onlyReference!==z.onlyB||r.neither!==z.neither)
                throw Error("distinct gap registry comparison");
              }
              if(dgAudit.strictNew>0){
               const c=conditionalNovelty(optIn105,dg.mask,N,100);
               if(c.targetMinErrors!==dgAudit.minErrors||c.strictNew!==dgAudit.strictNew||
                c.qualified!==dgAudit.rows.filter(r=>r.eligible).length||
                c.qualifying.some(x=>!dgAudit.rows.some(r=>r.id===x.id&&r.eligible&&
                 r.both===x.both&&r.onlyTarget===x.onlyTarget&&r.onlyReference===x.onlyReference&&
                 r.minErrors===x.minErrors&&r.splitAtoms===x.splitAtoms)))
                throw Error("distinct gap unchanged conditional gate");
              }
              if(before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                x.sha!==digest(registry105.get(x.id))))throw Error("distinct gap fingerprint isolation");
              const dgPass=dgAudit.minErrors>0&&dgAudit.strictNew>0&&
                dgAudit.aliases.length===0&&dgAudit.complements.length===0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
               task:"minimum distinct positive cyclic absolute-gap perimeter filter",sourceHead:"75c85a57fea5edf63a9bf95b5ebb9f57f3677a52",
               referenceCount:105,defaultCount:87,cap:100,K:dg.members.length,maskSha256:dgSha,
               memberChecks:dg.memberChecks,constructiveSequences:dg.sequences,constructed:dg.constructed,
               signChecks:dg.signChecks,reusedGateToyChecks:mgToy,atoms,residualMembers,residualAtoms:groups.length,
               ...dgAudit,negativeRows:105-dgAudit.strictNew,priorFingerprintsUnchanged:true,
               decision:dgPass?"research-only; remaining entry checks after CI":"archive negative after CI"}));
              /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
               * Remaining static entry audit, fixed anchor from a01648c5.
               * Reuse the previously tested restricted Boolean replacement
               * helper; no new thresholds, no label selection, no registration.
               */
              {
               const fixedId="legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10";
               const targetId="minimum-distinct-gap:entry";
               const fixed=dgAudit.rows.filter(r=>r.disposition==="structural_pass");
               if(!dgPass||N!==100000||dg.members.length!==680||dgAudit.minErrors!==2||
                  dgAudit.splitAtoms!==2||dgAudit.strictNew!==1||fixed.length!==1||
                  fixed[0].id!==fixedId||fixed[0].both!==70||fixed[0].onlyTarget!==610||
                  fixed[0].onlyReference!==9930||fixed[0].neither!==89390||
                  fixed[0].minErrors!==1||fixed[0].splitAtoms!==1)
                throw Error("distinct gap frozen positive anchor");
               const target={id:targetId,mask:dg.mask};
               const restricted=auditMatchingRestricted(optIn105,target,fixedId,N);
               const envelope=conditionalEnvelopeV410(N,restricted.S,dg.members.length,restricted.capacity,100);
               if(restricted.S!==10000||restricted.K!==70||restricted.loss!==1||restricted.split!==1||
                  restricted.independentPairs!==5460||!envelope.feasible||restricted.K<envelope.lo||
                  restricted.K>envelope.hi||restricted.loss>envelope.maxErrors||
                  restricted.bounded.two.loss<restricted.loss)
                throw Error("distinct gap remaining restricted entry");
               const replacement=boundedReplacement(optIn105,target,N);
               if(replacement.K!==680||replacement.referenceCount!==105||replacement.pairs!==5460||
                  replacement.zero.loss!==680||replacement.two.loss<dgAudit.minErrors||
                  replacement.one.loss<replacement.two.loss||replacement.zero.loss<replacement.one.loss)
                throw Error("distinct gap remaining global entry");
               const scratch=createRegistry(N);
               for(const r of optIn105)scratch.register(r.id,r.mask);
               const row=scratch.register(targetId,dg.mask);
               if(row.K!==680||row.degenerate||row.matches.length)throw Error("distinct gap scratch identity");
               const comparisons=optIn105.map((r,i)=>{
                const x=scratch.pair(targetId,r.id),y=dgAudit.rows[i];
                if(r.id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
                   x.onlyB!==y.onlyReference||x.neither!==y.neither||
                   x.both+x.onlyA+x.onlyB+x.neither!==N)
                 throw Error("distinct gap scratch pair parity");
                return y;
               });
               const copy=scratch.get(targetId);copy[0]^=255;
               let duplicate=false;try{scratch.register(targetId,dg.mask)}catch{duplicate=true;}
               if(!duplicate||digest(scratch.get(targetId))!==dgSha||
                  before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                   x.sha!==digest(scratch.get(x.id))||x.sha!==digest(registry105.get(x.id)))||
                  optIn105.length!==105||hardRules.length!==87||scoreActual.namedRules!==87)
                throw Error("distinct gap remaining entry isolation");
               console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
                task:"minimum distinct positive cyclic absolute-gap perimeter remaining entry audit",
                source:"a01648c5d738072bb4987ee8810e95378d9d7c1c",K:dg.members.length,maskSha256:dgSha,
                referenceCount:105,defaultCount:87,globalMinErrors:dgAudit.minErrors,fixed:fixed[0],
                restricted,envelope,replacement,registryPairChecks:comparisons.length,negativeRows:104,
                comparisons,duplicateRejected:duplicate,priorFingerprintsUnchanged:true,
                decision:"research-only; remaining entry audit CI pending; no registration"}));
               // V410_047: separate opt-in asset, based on accepted frozen entry evidence.
               {
                const entry=currentAssetManifest[18],tested=testDistinctGapAsset(distinctGapKeep,compileDistinctGapMask);
                const compiled=compileDistinctGapMask(),assetId=distinctGapAsset.id;
                if(!entry||Object.entries(distinctGapAsset).some(([k,v])=>entry[k]!==v)||
                   entry.module!=='minimum_distinct_gap_asset_v410_047.mjs'||entry.acceptance!=='REGISTERED_RESEARCH_CI_PENDING'||
                   tested.K!==680||tested.checks!==N||tested.rotationChecks!==N||tested.reversalChecks!==N||
                   tested.complementChecks!==N||tested.sequences!==240||tested.signChecks!==3840||
                   tested.rejected!==9||tested.byteChecks!==N/8||!tested.freshMask||
                   digest(compiled)!==dgSha||!compiled.every((v,i)=>v===dg.mask[i])||
                   restricted.loss!==1||restricted.bounded.two.loss!==66||replacement.two.loss!==680)
                 throw Error("distinct gap packaged asset parity");
                const registry106=createRegistry(N);
                for(const r of optIn105)registry106.register(r.id,r.mask);
                const registered=registry106.register(assetId,compiled);
                if(registered.K!==680||registered.degenerate||registered.matches.length)throw Error("distinct gap packaged identity");
                const pairs=optIn105.map(r=>registry106.pair(assetId,r.id));
                for(let i=0;i<pairs.length;i++){
                 const x=pairs[i],y=comparisons[i];
                 if(optIn105[i].id!==y.id||x.both!==y.both||x.onlyA!==y.onlyTarget||
                    x.onlyB!==y.onlyReference||x.neither!==y.neither||x.both+x.onlyA+x.onlyB+x.neither!==N)
                  throw Error("distinct gap packaged pair parity");
                }
                const ai=optIn105.findIndex(r=>r.id===fixedId);
                if(ai<0||pairs[ai].both!==70)throw Error("distinct gap packaged fixed pair");
                const optIn106=[...optIn105,{id:assetId,mask:compiled,family:distinctGapAsset.family}];
                const detached=registry106.get(assetId);detached[0]^=255;
                let duplicateRejected=false;try{registry106.register(assetId,compiled)}catch{duplicateRejected=true;}
                if(!duplicateRejected||digest(registry106.get(assetId))!==dgSha||
                   optIn106.length!==106||new Set(optIn106.map(r=>r.id)).size!==106||
                   before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||
                    x.sha!==digest(registry106.get(x.id))||x.sha!==digest(registry105.get(x.id)))||
                   optIn105.length!==105||hardRules.length!==87||scoreActual.namedRules!==87)
                 throw Error("distinct gap packaged isolation");
                console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"V410_047 distinct gap research asset package",
                 decisionCommit:distinctGapAsset.decisionCommit,assetId,...tested,maskSha256:dgSha,
                 referenceCount:105,optInCount:106,defaultCount:87,registryPairChecks:pairs.length,
                 fixedPair:{id:fixedId,K:70,conditionalLoss:1},negativeRows:104,duplicateRejected,
                 priorFingerprintsUnchanged:true,decision:"research-only package; integrated CI pending"}));
                /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
                 * One fixed tree-shape operator: map the five decimal digits
                 * modulo seven to a Pruefer word on seven labeled vertices.
                 * Keep iff the decoded tree is the subdivision of the
                 * three-edge star, with three arms of length two.
                 * No selection from residual labels, no threshold tuning.
                 * Classical Pruefer bijection; no mathematical priority claim.
                 * Reference: https://math.mit.edu/~apost/courses/18.212_2021/lectures/18212_lecture19.pdf
                 * Reject if independent full-domain oracles or frozen 106-rule
                 * structural gate fail. No registration or historical input.
                 */
                {
function verifySubdividedClawPrufer(){
 const N=100000,mask=new Uint8Array(N/8),members=[],valid=new Set();
 // Direct decoding, then fixed unlabeled tree test.
 function keep(w){
  const degree=Array(7).fill(1),adj=Array.from({length:7},()=>[]);
  for(const x of w)degree[x]++;
  const link=(a,b)=>{adj[a].push(b);adj[b].push(a);};
  for(const x of w){
   const leaf=degree.indexOf(1);
   if(leaf<0||leaf===x)throw Error("Pruefer decoder invariant");
   link(leaf,x);degree[leaf]=0;degree[x]--;
  }
  const left=degree.map((v,i)=>v===1?i:-1).filter(i=>i>=0);
  if(left.length!==2)throw Error("Pruefer final edge");
  link(...left);
  const center=adj.findIndex(a=>a.length===3);
  return center>=0&&adj.filter(a=>a.length===3).length===1&&
   adj[center].every(j=>adj[j].length===2)&&
   adj.filter(a=>a.length===1).length===3;
 }
 // Independent labeled tree construction and leaf deletion encoding.
 function encode(center,middle,leaf){
  const a=Array.from({length:7},()=>new Set());
  for(let i=0;i<3;i++)for(const [u,v] of [[center,middle[i]],[middle[i],leaf[i]]]){
   a[u].add(v);a[v].add(u);
  }
  const code=[];
  for(let j=0;j<5;j++){
   const u=a.findIndex(s=>s.size===1),v=a[u].values().next().value;
   code.push(v);a[u].delete(v);a[v].delete(u);
  }
  return code.join("");
 }
 for(let center=0;center<7;center++){
  const rest=Array.from({length:7},(_,i)=>i).filter(i=>i!==center);
  function perm(p,r){
   if(r.length){for(let i=0;i<r.length;i++)perm([...p,r[i]],r.filter((_,j)=>j!==i));return;}
   if(!(p[0]<p[1]&&p[1]<p[2]))return;
   const code=encode(center,p.slice(0,3),p.slice(3));
   if(valid.has(code))throw Error("Pruefer oracle duplicate");
   valid.add(code);
  }
  perm([],rest);
 }
 let residueChecks=0;
 for(let i=0;i<7**5;i++){
  let v=i;const w=Array(5);
  for(let j=4;j>=0;j--){w[j]=v%7;v=Math.floor(v/7);}
  if(keep(w)!==valid.has(w.join("")))throw Error("Pruefer residue oracle");
  residueChecks++;
 }
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,"0"),x=>Number(x)%7);
  const k=keep(w);
  if(k!==valid.has(w.join("")))throw Error("Pruefer full-domain oracle");
  if(k){mask[n>>3]|=1<<(n&7);members.push(n);}
 }
 if(valid.size!==840||residueChecks!==16807||members.length!==4680)throw Error("Pruefer frozen census");
 return {mask,members,labeledTrees:valid.size,residueChecks,memberChecks:N,K:members.length};
}
                 const pf=verifySubdividedClawPrufer(),pfSha=digest(pf.mask);
                 if(pfSha!=="f19f7f77331d51fc6133c08779dff54e3b94a179797e94a180f1688ef6039d24"||
                    optIn106.length!==106||hardRules.length!==87||scoreActual.namedRules!==87||
                    new Set(optIn106.map(r=>r.id)).size!==106)
                  throw Error("Pruefer frozen scope");
                 const pfBefore=optIn106.map(r=>({id:r.id,sha:digest(r.mask)}));
                 // Refine the exact 105-reference residual classes by the
                 // newly accepted mask, not by the candidate being assessed.
                 const pfGroups=[];let pfAtoms=atoms;
                 for(const g of groups){
                  const zero=[],one=[];
                  for(const n of g)(((compiled[n>>3]>>(n&7))&1)?one:zero).push(n);
                  if(zero.length&&one.length)pfAtoms++;
                  for(const h of [zero,one])if(h.length>1)pfGroups.push(h);
                 }
                 const pfResidualMembers=pfGroups.reduce((s,g)=>s+g.length,0);
                 if(pfAtoms!==atoms+dgAudit.splitAtoms||
                    pfResidualMembers-pfGroups.length!==N-pfAtoms)
                  throw Error("Pruefer residual refinement");
                 const pfRef=optIn106.map((r,i)=>({id:r.id,mask:r.mask,S:i<105?mgRef[i].S:680}));
                 const pfAudit=minimumGapResidualStats(pfRef,pf.mask,pf.members,N,pfGroups,100);
                 for(let i=0;i<pfAudit.rows.length;i++){
                  const x=pfAudit.rows[i],y=registry106.compare(pf.mask,optIn106[i].mask);
                  if(x.both!==y.both||x.onlyTarget!==y.onlyA||x.onlyReference!==y.onlyB||x.neither!==y.neither)
                   throw Error("Pruefer pair oracle");
                 }
                 if(pfAudit.strictNew>0){
                  const c=conditionalNovelty(optIn106,pf.mask,N,100);
                  if(c.targetMinErrors!==pfAudit.minErrors||c.strictNew!==pfAudit.strictNew||
                     c.qualified!==pfAudit.rows.filter(r=>r.eligible).length||
                     c.qualifying.some(x=>!pfAudit.rows.some(r=>r.id===x.id&&r.eligible&&
                      r.both===x.both&&r.onlyTarget===x.onlyTarget&&r.onlyReference===x.onlyReference&&
                      r.minErrors===x.minErrors&&r.splitAtoms===x.splitAtoms)))
                   throw Error("Pruefer unchanged conditional gate");
                 }
                 if(pfBefore.some((x,i)=>x.id!==optIn106[i].id||x.sha!==digest(optIn106[i].mask)||
                    x.sha!==digest(registry106.get(x.id))))throw Error("Pruefer registry isolation");
                 const pfPass=pfAudit.minErrors>0&&pfAudit.strictNew>0&&
                    pfAudit.aliases.length===0&&pfAudit.complements.length===0;
                 console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
                  task:"fixed Pruefer subdivided-claw tree filtering operator",
                  sourceHead:"fa44594a7e211f564464cd8dd4a25c7fb4416aed",
                  referenceCount:106,defaultCount:87,cap:100,K:pf.K,maskSha256:pfSha,
                  memberChecks:pf.memberChecks,residueChecks:pf.residueChecks,labeledTrees:pf.labeledTrees,
                  atoms:pfAtoms,residualAtoms:pfGroups.length,residualMembers:pfResidualMembers,
                  ...pfAudit,negativeRows:106-pfAudit.strictNew,priorFingerprintsUnchanged:true,
                  decision:pfPass?"research-only; remaining entry checks after CI":"archive negative after CI"}));
                 /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
                  * Fixed minimal zero-sum sequence in C10: sum is zero
                  * modulo ten, but no nonempty proper subsequence sums
                  * to zero. The five digits are the five group elements.
                  * Classical definition: Gao and Geroldinger (2005),
                  * https://doi.org/10.1112/S0024609305004315
                  * No mathematical priority, threshold search or selection
                  * using residual labels. Fixed 106-reference gate, cap 100,
                  * strict bidirectional marginal and positive conditional loss.
                  * No registration unless the unchanged entry gate passes.
                  */
                 {
function verifyMinimalZeroSumC10(){
 const N=100000,mask=new Uint8Array(N/8),members=[];
 let memberChecks=0,properSubsetChecks=0;
 // Complement symmetry: under total sum 0 mod 10, a proper zero-sum
 // subsequence of five terms has a zero-sum complement. It suffices
 // to test subsequences of length one or two.
 function keep(d){
  if(d.reduce((s,v)=>s+v,0)%10!==0||d.includes(0))return false;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if((d[i]+d[j])%10===0)return false;
  return true;
 }
 // Exhaustive independent subset oracle, with no complement reduction.
 function oracle(d){
  if(d.reduce((s,v)=>s+v,0)%10!==0)return false;
  let ok=true;
  for(let m=1;m<31;m++){
   let sum=0;
   for(let j=0;j<5;j++)if((m>>j)&1)sum+=d[j];
   properSubsetChecks++;
   if(sum%10===0)ok=false;
  }
  return ok;
 }
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,"0"),Number);
  const k=keep(d);
  if(k!==oracle(d))throw Error("minimal zero-sum subset oracle");
  if(k){mask[n>>3]|=1<<(n&7);members.push(n);}
  memberChecks++;
 }
 if(members.length!==1344||memberChecks!==N||properSubsetChecks!==300000)
  throw Error("minimal zero-sum frozen census");
 return {mask,members,K:members.length,memberChecks,properSubsetChecks};
}
                  const zs=verifyMinimalZeroSumC10(),zsSha=digest(zs.mask);
                  if(zsSha!=="2990418b19d6a4581a758b13c73222621a55156154f588fc51e67c6d9f3f246f"||
                     optIn106.length!==106||hardRules.length!==87||scoreActual.namedRules!==87||
                     new Set(optIn106.map(r=>r.id)).size!==106)
                   throw Error("minimal zero-sum frozen scope");
                  const zsBefore=optIn106.map(r=>({id:r.id,sha:digest(r.mask)}));
                  // Reuse the exact residual classes of the unchanged
                  // 106 references. The previously rejected tree is not
                  // included in the reference inventory.
                  const zsAudit=minimumGapResidualStats(pfRef,zs.mask,zs.members,N,pfGroups,100);
                  for(let i=0;i<zsAudit.rows.length;i++){
                   const x=zsAudit.rows[i],y=registry106.compare(zs.mask,optIn106[i].mask);
                   if(x.id!==optIn106[i].id||x.both!==y.both||x.onlyTarget!==y.onlyA||
                      x.onlyReference!==y.onlyB||x.neither!==y.neither)
                    throw Error("minimal zero-sum pair oracle");
                  }
                  if(zsAudit.strictNew>0){
                   const c=conditionalNovelty(optIn106,zs.mask,N,100);
                   if(c.targetMinErrors!==zsAudit.minErrors||c.strictNew!==zsAudit.strictNew||
                      c.qualified!==zsAudit.rows.filter(r=>r.eligible).length||
                      c.qualifying.some(x=>!zsAudit.rows.some(r=>r.id===x.id&&r.eligible&&
                       r.both===x.both&&r.onlyTarget===x.onlyTarget&&r.onlyReference===x.onlyReference&&
                       r.minErrors===x.minErrors&&r.splitAtoms===x.splitAtoms)))
                    throw Error("minimal zero-sum unchanged conditional gate");
                  }
                  if(zsBefore.some((x,i)=>x.id!==optIn106[i].id||x.sha!==digest(optIn106[i].mask)||
                     x.sha!==digest(registry106.get(x.id))))throw Error("minimal zero-sum registry isolation");
                  const zsPass=zsAudit.minErrors>0&&zsAudit.strictNew>0&&
                     zsAudit.aliases.length===0&&zsAudit.complements.length===0;
                  console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
                   task:"fixed C10 minimal zero-sum sequence filtering operator",
                   sourceHead:"ef1fa07019d32a8c68b18365bfd25a198bf51b47",
                   referenceCount:106,defaultCount:87,cap:100,K:zs.K,maskSha256:zsSha,
                   memberChecks:zs.memberChecks,properSubsetChecks:zs.properSubsetChecks,
                   atoms:pfAtoms,residualAtoms:pfGroups.length,residualMembers:pfResidualMembers,
                   ...zsAudit,negativeRows:106-zsAudit.strictNew,priorFingerprintsUnchanged:true,
                   decision:zsPass?"research-only; remaining entry checks after CI":"archive negative after CI"}));
                 }

                 /* PL5-R1/R2 | 2026-12-16 | INTERNAL/AI_AUTHORED.
                  * Fixed induced pentagon N5 on five distinct digit masks.
                  * The order is binary subset inclusion, restricted to the
                  * selected five elements. This is not an ambient Boolean
                  * sublattice assertion. N5 has a least and greatest element,
                  * and exactly one comparable pair among its three middle
                  * elements. Classical poset shape, no priority claim;
                  * nearby definition/implementation: Sage lattices.py,
                  * https://sources.debian.org/src/sagemath/10.10-3/src/sage/combinat/posets/lattices.py
                  * Definition frozen without residual labels or parameter tuning.
                  * Unchanged 106-reference gate: nonzero unconditional and
                  * conditional reconstruction loss, strict bidirectional
                  * marginals, 1..100 retained, no alias/complement.
                  */
                 {
function verifyInducedPentagonN5(){
 const N=100000, mask=new Uint8Array(N/8),members=[];
 const lt=(a,b)=>a!==b&&(a&b)===a;
 const inc=(a,b)=>a!==b&&!lt(a,b)&&!lt(b,a);
 const key=d=>d.slice().sort((a,b)=>a-b).join('');
 // Construct the bottom, chain pair, incomparable middle, top roles.
 const patterns=new Set();let roleChecks=0, embeddings=0;
 for(let l=0;l<10;l++)for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)for(let h=0;h<10;h++){
  roleChecks++;
  if(lt(l,a)&&lt(a,b)&&lt(b,h)&&lt(l,c)&&lt(c,h)&&inc(a,c)&&inc(b,c)){
   embeddings++;patterns.add(key([l,a,b,c,h]));
  }
 }
 // Degree pair characterization on the induced order; no role search.
 // Digits represent subsets of four bit positions; use explicit inclusion.
 const bits=Array.from({length:10},(_,d)=>Array.from({length:4},(_,i)=>i).filter(i=>Math.floor(d/2**i)%2===1));
 const proper=(a,b)=>a.length<b.length&&a.every(x=>b.includes(x));
 function oracle(d){
  if(new Set(d).size!==5)return false;
  const s=d.map(x=>bits[x]);
  const degrees=s.map(x=>10*s.filter(y=>proper(y,x)).length+s.filter(y=>proper(x,y)).length).sort((a,b)=>a-b);
  return degrees.join(',')==='4,11,12,21,40';
 }
 let memberChecks=0;
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number), k=patterns.has(key(d));
  if(k!==oracle(d))throw Error('N5 induced order oracle');
  if(k){mask[n>>3]|=1<<(n&7);members.push(n);}
  memberChecks++;
 }
 if(patterns.size!==12||embeddings!==12||members.length!==1440||memberChecks!==N||roleChecks!==N)throw Error('N5 frozen census');
 return {mask,members,K:members.length,memberChecks,roleChecks,embeddings,patterns:patterns.size};
}
                  const n5=verifyInducedPentagonN5(),n5Sha=digest(n5.mask);
                  if(n5Sha!=="2f1e1ba64771ffa8fee0f17d17bf19d5d7dc0abe03f5b1564dc0408ac3ddbe7c"||
                     optIn106.length!==106||hardRules.length!==87||scoreActual.namedRules!==87||
                     new Set(optIn106.map(r=>r.id)).size!==106)
                   throw Error("N5 frozen scope");
                  const n5Before=optIn106.map(r=>({id:r.id,sha:digest(r.mask)}));
                  const n5Audit=minimumGapResidualStats(pfRef,n5.mask,n5.members,N,pfGroups,100);
                  for(let i=0;i<n5Audit.rows.length;i++){
                   const x=n5Audit.rows[i],y=registry106.compare(n5.mask,optIn106[i].mask);
                   if(x.id!==optIn106[i].id||x.both!==y.both||x.onlyTarget!==y.onlyA||
                      x.onlyReference!==y.onlyB||x.neither!==y.neither)
                    throw Error("N5 pair oracle");
                  }
                  if(n5Audit.strictNew>0){
                   const q=conditionalNovelty(optIn106,n5.mask,N,100);
                   if(q.targetMinErrors!==n5Audit.minErrors||q.strictNew!==n5Audit.strictNew||
                      q.qualified!==n5Audit.rows.filter(r=>r.eligible).length||
                      q.qualifying.some(x=>!n5Audit.rows.some(r=>r.id===x.id&&r.eligible&&
                       r.both===x.both&&r.onlyTarget===x.onlyTarget&&r.onlyReference===x.onlyReference&&
                       r.minErrors===x.minErrors&&r.splitAtoms===x.splitAtoms)))
                    throw Error("N5 unchanged conditional gate");
                  }
                  if(n5Before.some((x,i)=>x.id!==optIn106[i].id||x.sha!==digest(optIn106[i].mask)||
                     x.sha!==digest(registry106.get(x.id))))throw Error("N5 registry isolation");
                  const n5Pass=n5Audit.minErrors>0&&n5Audit.strictNew>0&&
                     n5Audit.aliases.length===0&&n5Audit.complements.length===0;
                  console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
                   task:"fixed induced N5 pentagon order filtering operator",
                   sourceHead:"037d36e15aa768f71410363814ff2ecc91e78449",
                   referenceCount:106,defaultCount:87,cap:100,K:n5.K,maskSha256:n5Sha,
                   memberChecks:n5.memberChecks,roleChecks:n5.roleChecks,embeddings:n5.embeddings,
                   patterns:n5.patterns,atoms:pfAtoms,residualAtoms:pfGroups.length,
                   residualMembers:pfResidualMembers,...n5Audit,
                   negativeRows:106-n5Audit.strictNew,priorFingerprintsUnchanged:true,
                   decision:n5Pass?"research-only; remaining entry checks after CI":"archive negative after CI"}));
                 }
                 /* STATE / mission alignment: conforms. R1/R2 fixed induced
                  * order operator; independent JS and Python full-domain
                  * verification V3/N1/E1; classical poset, no priority claim.
                  * Reuse calibrated November 2/23/26/30 and December 5 sources;
                  * earliest complete charter missing, cross-area dedup partial.
                  * R3/R4 historical coverage and cost unmeasured; R5 new
                  * integrated CI and full local repository run pending.
                  * Preserve all negative rows; no main, frozen data, registry,
                  * defaults, threshold, budget or workflow change.
                  * Next sole task: compare actual dual-platform reports and CI;
                  * proceed to remaining entry gate only if frozen criteria pass.
                  */
                 /* STATE / mission alignment: conforms. R1/R2 fixed group
                  * structure, isolated V3/N1/E1; no new mathematical theorem.
                  * Earliest full charter and cross-area exhaustive dedup missing.
                  * R3/R4 historical coverage and cost unmeasured; R5 current
                  * integrated CI and full local repository run pending.
                  * No main, frozen data, default, registry, budget, threshold
                  * or workflow change. Preserve all negative rows.
                  * Next sole task: compare exact dual-platform reports and all CI.
                  */

                }
                /* STATE / mission alignment: conforms. R1/R2 new fixed tree
                 * structure, prior CI E3, new isolated V3/N1/E1. Earliest
                 * full charter and exhaustive cross-area dedup incomplete.
                 * R3/R4 historical coverage and cost unmeasured; R5 full
                 * local repository run unavailable. No default, registry,
                 * workflow, main, budget or threshold change.
                 * Next sole task: compare both actual integrated CI reports
                 * and retain all negative rows; no registration before entry.
                 */

               }
              }
              /* STATE / 初心符合性审查: 符合. PL5-R1/R2: remaining entry audit
               * for a fixed rule with prior cross-platform structural evidence.
               * Dec 1/5 calibration reused; earliest full charter and exhaustive
               * cross-area dedup missing. Classical Boolean reconstruction,
               * no mathematical priority claim. Historical coverage, deletion
               * and controlled cost unmeasured. No main, frozen data, registry,
               * defaults, workflow, budget or admission threshold change.
               * Next: verify the remaining entry report and all CI before
               * separately packaging the fixed rule; retain negative evidence.
               */

              /* STATE / 初心符合性审查: 符合. PL5-R1/R2: fixed fine-grained
               * equality-case filter after seven coarse negative classes.
               * November 1 partial charter and December 1/5 calibration reused;
               * earliest full charter and cross-area exhaustive dedup missing.
               * Scoped bridge check found no identical fixed perimeter case;
               * V3 isolated constructive JS and independent Python checks,
               * N0 elementary arithmetic, E1 static; no priority claim.
               * Parent 9 PR workflows and push check successful; main and named
               * branches unchanged, PR11/13/34 drafts, Issue12 open.
               * R3/R4 historical coverage, deletion and comparative cost
               * unmeasured; R5 unchanged. Full repo and current CI pending.
               * No main, frozen data, registry, defaults, workflow, budget,
               * or admission gate changes. Next sole task: compare full
               * dual-platform 105-row report and all current CI; package
               * only after unchanged admission tests, otherwise keep negative.
               */
              /* STATE / 初心符合性审查: 符合。 R1/R2: seven predeclared mathematical
               * feature classes and exact residual-first screening, no fitted rule.
               * Nov 1 partial charter and Dec 1/5 calibration reused; earliest
               * complete wording and cross-area exhaustive dedup remain missing.
               * Scoped bridge search found no identical gap multiplicity-shape
               * family. V3 isolated oracle; N0 classical partitions; E1 static.
               * Full actual 105-reference results, integrated CLI and CI pending.
               * R3/R4 historical coverage, deletion and controlled cost unmeasured.
               * Parent nine PR CI successful, named branch heads unchanged,
               * PR11/13/34 drafts, Issue12 open. No main, frozen data, defaults,
               * registry, workflow, budget or cap changes. Next sole task:
               * inspect both platform reports and all CI, archive negative
               * subfamilies; no new rule without separately justified full gate.
               */
              /* STATE / 初心符合性审查: 符合. R1/R2 fixed mathematically
               * motivated filter, not selected by residual membership. Previous
               * calibration Dec 1/5 and Nov 1 dated trace reused; earliest full
               * original wording still missing. Scoped cross-area search did not
               * identify an equivalent verified rule; nonexhaustive. N0 (elementary
               * arithmetic, no mathematical priority), V3 isolated exact oracle
               * and Python independent full-domain mask hash, E1 static.
               * Source 9/9 PR CI success; main and named PR11/13 refs unchanged,
               * Issue12 open, earlier failure lineage retained. R3/R4 historical
               * coverage, deletion and comparative cost unmeasured; no default,
               * registry, frozen data, cap, main or workflow changes. No local
               * full-repository run. Next sole task: compare both platform reports
               * and all head-specific CI, archive negatives or continue only on
               * an unchanged structural gate pass.
               */

             }
             /* STATE / 初心符合性审查: 符合. R1/R2: exact conditional feasibility
              * before additional filter discovery, unchanged gate. Recovered dated
              * user statements 2026-11-01 11:48 UTC "每一刀下去就是一个过滤算法"
              * and 11:52 UTC "基于多约束迭代雕塑的候选空间压缩算法", 11-30
              * independent contribution/minimal sufficient constraints; current
              * authorization and 12-01/05 calibration reused. Earliest complete
              * charter still not obtained; two charter paths returned 404.
              * Cross-area scoped gap-multiset search found no verified identical
              * feature audit; nonexhaustive. V2 elementary proof, V1 isolated
              * exhaustive oracle and full feature label checks, N0, E1 static.
              * Main, both named refs, PR11/13/34 and Issue12 checked; previous
              * eight CI passed. Earlier negative receipts and failure lineage
              * retained. No changes to main, history, registry, defaults, cap
              * or workflows. No local full-repository test, cross-platform CI
              * pending. R3/R4 historical coverage, deletion and cost unmeasured.
              * Next sole task: compare the two full aggregate reports and all CI;
              * only after a feasible family is verified, freeze a separately
              * interpretable predicate without selecting residual member IDs.
              */

             /* PL5-R1/R2 | 2026-12-15 | INTERNAL/AI_AUTHORED.
              * Fixed cyclic pair-sum majorization incomparability filter:
              * A_i=d_i+d_(i+1), B_i=d_i+d_(i+2) (indices mod 5).
              * Equal totals; keep iff descending prefix differences have
              * both signs. Independent convex hinge-sum criterion at integer
              * breakpoints 0..18. Classical majorization, no priority claim:
              * https://academic.oup.com/jrsssb/article/87/5/1422/8151400
              * Standalone JS 100000 primary/oracle, rotation, cycle-step-swap,
              * complement comparisons; Python independent full-domain SHA.
              * No parameter sweep. Use the earlier exact 100-mask partition
              * and refine nonsingletons only; a zero conditional loss cannot
              * pass any frozen strict pair gate. Keep every disposition.
              */
             {
              function cyclicPairMajorizationKeep(d){
               const a=d.map((v,i)=>v+d[(i+1)%5]).sort((x,y)=>y-x);
               const b=d.map((v,i)=>v+d[(i+2)%5]).sort((x,y)=>y-x);
               let s=0,lo=0,hi=0;
               for(let i=0;i<4;i++){s+=a[i]-b[i];lo=Math.min(lo,s);hi=Math.max(hi,s);}
               return lo<0&&hi>0;
              }
              function cyclicPairMajorizationOracle(d){
               let lo=0,hi=0;
               for(let t=0;t<=18;t++){
                let h=0;
                for(let i=0;i<5;i++)h+=Math.max(0,d[i]+d[(i+1)%5]-t)-Math.max(0,d[i]+d[(i+2)%5]-t);
                lo=Math.min(lo,h);hi=Math.max(hi,h);
               }
               return lo<0&&hi>0;
              }
              const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
              const digits=n=>Array.from(String(n).padStart(5,"0"),Number);
              const frozenK=23240,expected="304414cfb4b9ab728cfdf62f7df7a2226b7ff947110acfcaae09b83368106f83";
              const before=optIn105.map(r=>({id:r.id,sha:digest(r.mask)}));
              // Prove the base partition is a coarsening of the current one:
              // all original 100 masks must still exist byte-identically.
              if(N!==100000||optIn105.length!==105||hardRules.length!==87||
                 research101.length!==101||beforeNew.length!==100||
                 beforeNew.some(r=>!before.some(x=>x.id===r.id&&x.sha===r.sha))||
                 part.members-part.groups.length!==N-part.atoms)
               throw Error("majorization base partition scope");
              let atoms=part.atoms,residualAtoms=0,residualMembers=0,loss=0,split=0,checks=0;
              const minErrors=Array(105).fill(0),splitCounts=Array(105).fill(0);
              const seen=new Set(),sigSeen=new Set();
              for(const g of part.groups){
               const refine=new Map();
               for(const n of g){
                if(seen.has(n))throw Error("majorization duplicate base member");
                seen.add(n);
                const sig=optIn105.map(r=>bit(r.mask,n)).join("");
                if(!refine.has(sig))refine.set(sig,[]);
                refine.get(sig).push(n);
               }
               atoms+=refine.size-1;
               for(const [sig,h] of refine){
                if(sigSeen.has(sig))throw Error("majorization refinement collision");
                sigSeen.add(sig);
                if(h.length<2)continue;
                residualAtoms++;residualMembers+=h.length;
                let yes=0;
                for(const n of h){
                 const d=digits(n),t=cyclicPairMajorizationKeep(d);
                 if(t!==cyclicPairMajorizationOracle(d))throw Error("majorization residual oracle");
                 yes+=Number(t);checks++;
                }
                const m=Math.min(yes,h.length-yes);
                if(!m)continue;
                loss+=m;split++;
                for(let i=0;i<105;i++)if(sig[i]==="1"){minErrors[i]+=m;splitCounts[i]++;}
               }
              }
              if(seen.size!==part.members||atoms!==99638||residualMembers-residualAtoms!==N-atoms||
                 checks!==residualMembers||minErrors.some(m=>m>loss))
               throw Error("majorization residual accounting");
              // If no current reference contains a split atom, no candidate
              // can satisfy the existing conditional novelty gate. Do not
              // repeat a costly whole-inventory scan solely to reject it.
              let rows=optIn105.map((r,i)=>({id:r.id,minErrors:minErrors[i],splitAtoms:splitCounts[i],
               disposition:"zero_conditional_difference",both:null,onlyTarget:null,onlyReference:null,neither:null}));
              let integratedK=null,memberChecks=0,strictNew=0,aliases=null,complements=null;
              if(minErrors.some(m=>m>0)){
               const candidate=new Uint8Array(N/8);
               let K=0;
               for(let n=0;n<N;n++){
                const d=digits(n),t=cyclicPairMajorizationKeep(d);
                if(t!==cyclicPairMajorizationOracle(d))throw Error("majorization full oracle");
                if(t){candidate[n>>3]|=1<<(n&7);K++;}
                memberChecks++;
               }
               if(K!==frozenK||digest(candidate)!==expected)throw Error("majorization frozen census");
               integratedK=K;
               rows=optIn105.map((r,i)=>{
                const p=registry105.compare(candidate,r.mask);
                const both=p.both,onlyTarget=p.onlyA,onlyReference=p.onlyB,neither=p.neither;
                const eligible=both>0&&both<=100&&onlyTarget>0&&onlyReference>0;
                if(both+onlyTarget!==K||both+onlyTarget+onlyReference+neither!==N||
                   minErrors[i]>Math.min(both,onlyReference))
                 throw Error("majorization pair accounting");
                return {id:r.id,both,onlyTarget,onlyReference,neither,eligible,
                 minErrors:minErrors[i],splitAtoms:splitCounts[i],
                 disposition:!eligible?(both===0?"empty_intersection":both>100?"over_cap":"non_strict_marginal"):
                  minErrors[i]>0?"structural_pass":"zero_conditional_difference"};
               });
               strictNew=rows.filter(r=>r.disposition==="structural_pass").length;
               aliases=rows.filter(r=>r.onlyTarget+r.onlyReference===0).map(r=>r.id);
               complements=rows.filter(r=>r.both+r.neither===0).map(r=>r.id);
               // A promising prescreen is not sufficient: repeat the unchanged
               // full conditional oracle before considering further entry tests.
               if(strictNew>0){
                const full=conditionalNovelty(optIn105,candidate,N,100);
                if(full.targetMinErrors!==loss||full.strictNew!==strictNew||
                   full.qualified!==rows.filter(r=>r.eligible).length||
                   full.qualifying.some(q=>!rows.some(r=>r.id===q.id&&r.eligible&&r.both===q.both&&
                    r.onlyTarget===q.onlyTarget&&r.onlyReference===q.onlyReference&&
                    r.minErrors===q.minErrors&&r.splitAtoms===q.splitAtoms)))
                 throw Error("majorization full gate disagreement");
               }
              }
              if(rows.length!==105||before.some((x,i)=>x.id!==optIn105[i].id||
                 x.sha!==digest(optIn105[i].mask)||x.sha!==digest(registry105.get(x.id))))
               throw Error("majorization fingerprint isolation");
              const pass=strictNew>0&&aliases.length===0&&complements.length===0&&loss>0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
               task:"fixed cyclic pair-sum majorization incomparability residual-first filter",
               sourceHead:"256c7b5dd210aa79b917b5bc4ee0c40c1932c9d9",referenceCount:105,defaultCount:87,cap:100,
               isolatedK:frozenK,isolatedMaskSha256:expected,integratedK,memberChecks,atoms,residualAtoms,residualMembers,
               residualChecks:checks,minErrors:loss,splitAtoms:split,aliases,complements,strictNew,
               negativeRows:105-strictNew,rows,priorFingerprintsUnchanged:true,
               decision:pass?"research-only; remaining entry checks after CI":"archive negative after CI"}));
             }
             /* STATE / 初心符合性审查: 符合. PL5-R1/R2 new fixed mathematical
              * filter plus loss-first screening on existing partition; not a
              * change to the frozen gate. Scoped bridge and cross-discussion
              * check found no verified identical predicate; exhaustive dedup
              * and earliest full original wording remain incomplete. Reuse
              * 11-01 trace, 12-01/05 calibration and current charter. V3/N1/E1
              * isolated static only. R3/R4 unmeasured, R5 unchanged. Source
              * eight CI successes; main, specified refs, PR11/13/34 and
              * Issue12 checked. No main, frozen data, registry, default,
              * threshold or workflow changes. No local full checkout test.
              * Integrated CI pending; next sole task: verify complete
              * dual-platform reports and CI, retain negative or apply
              * unchanged remaining entry checks. Remain draft.
              */

             /* PL5-R1/R2 | 2026-12-15 | INTERNAL/AI_AUTHORED.
              * Fixed alternating endpoint elimination: D(i,j)=max(
              * d[i]-D(i+1,j),d[j]-D(i,j-1)); empty D=0. Keep iff D=0.
              * Exact interval DP vs exhaustive signed alternating tree.
              * Classical recurrence: https://oeis.org/A276163 (2016);
              * no new mathematical priority claim, no threshold sweep.
              * Frozen gate identical to preceding 105-rule screening.
              */
             {
              function endpointBalanceAudit(){
               const N=100000,mask=new Uint8Array(N/8),hist=Array(46).fill(0);
               function primary(d){let a=d.slice();for(let k=2;k<=5;k++){let b=[];for(let i=0;i+k<=5;i++)b.push(Math.max(d[i]-a[i+1],d[i+k-1]-a[i]));a=b;}return a[0];}
               function oracle(d,t=0,s=0){if(!d.length)return s;const q=t?-1:1;const l=oracle(d.slice(1),1-t,s+q*d[0]),r=oracle(d.slice(0,-1),1-t,s+q*d[d.length-1]);return t?Math.min(l,r):Math.max(l,r);}
               let K=0,checks=0;for(let n=0;n<N;n++){
                const d=Array.from(String(n).padStart(5,"0"),Number),v=primary(d);
                if(v!==oracle(d)||v!==primary(d.slice().reverse())||(d.reduce((a,b)=>a+b,0)-v)%2!==0||v< -18||v>27)throw Error("endpoint balance member "+n);
                hist[v+18]++;if(v===0){K++;mask[n>>3]|=1<<(n&7);}checks++;
               }
               if(primary([0,0,0,0,0])!==0||primary([9,9,9,9,9])!==9||primary([0,9,0,9,0])!==-18||hist[18]!==K||hist.reduce((a,b)=>a+b,0)!==N)throw Error("endpoint balance controls");
               return {mask,K,hist,memberChecks:checks,reversalChecks:checks,parityChecks:checks};
              }
              const ep=endpointBalanceAudit(),{mask:em,...ec}=ep;
              if(ep.K!==7921||ec.memberChecks!==N||ec.reversalChecks!==N||ec.parityChecks!==N||
                digest(em)!=="0ccaa5a49c5e2d14eca416da99542e58efa79d4be3728520a4093874c4918e87")
                throw Error("endpoint balance frozen census drift");
              const before=optIn105.map(r=>({id:r.id,sha:digest(r.mask)}));
              const glob=cycle23Audit(optIn105,ep),cond=conditionalNovelty(optIn105,em,N,100);
              // Independently compute quotient atoms via a BigInt signature.
              const groups=new Map();
              for(let n=0;n<N;n++){
               let sig=0n;for(const r of optIn105)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
               let a=groups.get(sig);if(!a){a=[0,0];groups.set(sig,a);}a[(em[n>>3]>>(n&7))&1]++;
              }
              let loss=0,split=0;
              const residual=Array(105).fill(0),splits=Array(105).fill(0);
              for(const [sig,a] of groups){
               const m=Math.min(...a);if(!m)continue;loss+=m;split++;
               for(let i=0;i<105;i++)if((sig>>BigInt(104-i))&1n){residual[i]+=m;splits[i]++;}
              }
              const rows=glob.pairs.map((x,i)=>{
               const eligible=x.both>0&&x.both<=100&&x.onlyTarget>0&&x.onlyReference>0;
               const q=cond.qualifying.find(y=>y.id===x.id);
               const z=registry105.compare(em,optIn105[i].mask);
               if(z.both!==x.both||z.onlyA!==x.onlyTarget||z.onlyB!==x.onlyReference||z.neither!==x.neither||
                  eligible!==Boolean(q)||q&&(q.both!==x.both||q.onlyTarget!==x.onlyTarget||q.onlyReference!==x.onlyReference||q.minErrors!==residual[i]||q.splitAtoms!==splits[i])||
                  residual[i]>Math.min(x.both,x.onlyReference)||residual[i]>loss)
                 throw Error("endpoint balance conditional parity");
               return {...x,eligible,minErrors:residual[i],splitAtoms:splits[i],
                disposition:!eligible?(x.both===0?"empty_intersection":x.both>100?"over_cap":"non_strict_marginal"):residual[i]>0?"structural_pass":"zero_conditional_difference"};
              });
              const strictNew=rows.filter(x=>x.disposition==="structural_pass").length;
              if(N!==100000||optIn105.length!==105||hardRules.length!==87||rows.length!==105||
                 glob.atoms!==groups.size||glob.minErrors!==loss||glob.splitAtoms!==split||
                 cond.targetMinErrors!==loss||cond.strictNew!==strictNew||
                 cond.qualified!==rows.filter(x=>x.eligible).length||
                 before.some((x,i)=>x.id!==optIn105[i].id||x.sha!==digest(optIn105[i].mask)||x.sha!==digest(registry105.get(x.id))))
                throw Error("endpoint balance gate isolation");
              const pass=glob.aliases.length===0&&glob.complements.length===0&&loss>0&&strictNew>0;
              console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"fixed alternating endpoint elimination balance filtering screen",sourceHead:"ebb3f6d5756dc05cb615ad390d583b08fb640bda",
               ...ec,maskSha256:digest(em),referenceCount:105,defaultCount:87,atoms:groups.size,minErrors:loss,splitAtoms:split,
               aliases:glob.aliases,complements:glob.complements,strictNew,negativeRows:105-strictNew,rows,priorFingerprintsUnchanged:true,
               decision:pass?"research-only; remaining entry tests required":"archive negative after CI"}));
             }
             /* STATE / 初心符合性审查: 符合. PL5-R1/R2.
              * Reuse Dec 1/5 calibration and Nov 1 partial original trace;
              * earliest full charter remains unresolved. Scoped bridge and
              * PR34 discussion scan plus cross-area retrieval: no verified
              * identical predicate; exhaustive dedup not established.
              * Isolated JS 100000 exact tree and reversal comparisons;
              * Python memoized independent recurrence agrees K and SHA.
              * V3/N1/E1 static only; eight parent CI successes verified.
              * Prior negative receipts and failure lineage retained;
              * PR11/13 drafts, Issue12 open, main latest c0e38040 checked.
              * R3/R4 unmeasured, R5 unchanged. No main, frozen data,
              * default, registry, threshold or workflow changes.
              * Integrated CI pending. Next sole task: compare both full
              * 105-row gate reports and head-specific CI; archive negative
              * or apply unchanged remaining entry tests. Remain draft.
              */
             /* STATE / 初心符合性审查: 符合. PL5-R1/R2 fixed new filter.
              * 2026-11-01 11:48 UTC partial user wording recovered:
              * 每一刀下去就是一个过滤算法; 11:52 UTC ESSE compression
              * and independent rule checks; 11-30/12-01/05 calibration and
              * current explicit charter control. Earliest complete original
              * statement missing; cross-area dedup nonexhaustive.
              * Scoped prior natural-visibility negative checked; no identical
              * predicate located. Classical graph definitions; V3/N1/E1.
              * Isolated JS: 100000 oracle and 100000 reversal checks.
              * Python independent-triple full enumeration agrees K and hash.
              * Source 8/8 CI success; prior edit-sort negative preserved.
              * Main and specified refs, draft PR11/13/34 and Issue12 checked;
              * runs 45358260089/45386515677/45416765482 failed application
              * test step; 47980785928 Ubuntu registry reconciliation failed.
              * R3/R4 unmeasured; R5 unchanged. No main, default, registry,
              * frozen data, workflow or gate changes. Full local repository
              * execution unavailable; integrated CI pending. Next sole task:
              * compare complete dual-platform 105-row gate and all CI;
              * retain negative or apply unchanged remaining entry tests.
              */
             /* STATE / 初心符合性审查: 符合. Original candidate-space sculpting
              * preference traced to 2026-11-01; 11-23/26/30 authorization
              * summaries and 12-01/05 calibration align with current explicit
              * instruction. Earliest full wording and exhaustive cross-area
              * dedup remain incomplete. R1/R2: one fixed edit alignment
              * screen with standalone local 100000-member and dual symmetry
              * checks; full 105-mask evidence pending CI. R3/R4 unmeasured,
              * R5 unchanged. V3 isolated, N1 scoped text and original abstract,
              * E1 static; no mathematical priority or external review claim.
              * Main, specified branches, draft PR11/13/34 and Issue12 rechecked;
              * prior head 9/9 CI and failure runs 45358260089/45386515677/
              * 45416765482/47980785928 checked. No changes to main, frozen
              * data, default scope, gate, workflow or registry. Local full
              * repo checkout unavailable; no full-suite or cost claim.
              * Next sole task: inspect exact dual-platform 105-row evidence
              * and all CI, archive negative or run unchanged entry tests.
              */

            }
           }
           /* 初心符合性审查: 符合. PL5-R1/R2 fixed anchor entry audit, no new
            * operator or fitted parameters. Existing calibration reused; original
            * complete charter wording, exhaustive failure lineage and cross-area
            * dedup incomplete. R3/R4 unmeasured. V3/N1/E1 isolated validation,
            * actual 104-mask bounded report pending. No main, frozen data,
            * defaults, registry, workflow or threshold changes.
            * Next sole task: inspect both complete head-specific CI reports.
            */

          }
          /* 初心符合性审查: 符合. PL5-R1/R2 joint discovery; R3/R4 unmeasured.
           * 2026-11-01/23/26/30 historical confirmations (summary-level)
           * and 12-01/05 calibration reused; earliest complete wording missing.
           * Scoped inventory check only; previous cyclic matching distinct.
           * Isolated exhaustive 100000 identity/cost/multiplicity and symmetry
           * checks executed; full integrated run pending. Preserve negatives.
           * No registry, default, threshold, workflow, main or data changes.
           * Next sole task: verify both joint gate reports and CI; archive zero
           * contribution or proceed to existing bounded/remaining checks.
           */
          /* STATE / mission alignment: conforms. PL5-R1/R2 fixed conditional
           * contribution gate; R3/R4 unmeasured, R5 unchanged. Reuse previous
           * calibration and 12-05 index; earliest full wording and exhaustive
           * cross-area dedup unresolved. No new mathematical priority claim.
           * Existing evaluator independently retested on 4096 toy configurations.
           * Source E3, new integrated gate pending; no local full repository run.
           * No main, frozen data, defaults, registry, cap or workflow changes.
           * Next sole task: verify complete dual-platform conditional reports and
           * all CI, reject zero conditional contribution under unchanged gate.
           */
         }
         /* STATE / 初心符合性审查: 符合.
          * R1/R2 static discovery, R3/R4 unmeasured, R5 unchanged.
          * Origin calibration 2026-12-01, earliest full wording missing.
          * Isolated full-domain and abstract graph tests completed; integrated
          * 104-mask comparison and full CI pending. V3/N1/E1 only.
          * No main, frozen data, default, threshold or workflow change.
          * Next: compare dual-platform complete report; reject zero residual,
          * otherwise apply unchanged conditional gate to eligible combinations.
          */
         /* 2026-12-15 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
          * Fixed circular L1 balance prime predicate, source 5531b72ab0cd47a82a38c854530215cf54f7aca3.
          * Sole gate: unrestricted Boolean reconstruction on 104 frozen masks.
          * Reject if zero loss; positive loss is necessary, not sufficient.
          * No historical inputs or parameter search; no registration.
          */
         {
          function auditCircularPrimeResidual(ref,N){
           if(N!==100000||!ref.length||new Set(ref.map(r=>r.id)).size!==ref.length||ref.some(r=>r.mask.length!==12500))throw Error("circular residual inputs");
            const sum=a=>a.reduce((x,y)=>x+y,0);
            function medianCost(d){
              const s=sum(d); let p=0;
              const a=d.map(x=>(p+=5*x-s)).sort((x,y)=>x-y);
              return a.reduce((v,x)=>v+Math.abs(x-a[2]),0);
            }
            function cutCost(d){
              const s=sum(d);let best=Infinity;
              for(let k=0;k<5;k++){
                let total=0, load=0;
                for(let j=0;j<4;j++){load+=5*d[(k+j)%5]-s; total+=Math.abs(load);}
                best=Math.min(best,total);
              }
              return best;
            }
            function prime(x){if(x<2)return false;for(let k=2;k*k<=x;k++)if(x%k===0)return false;return true;}
          
           const mask=new Uint8Array(N/8);let K=0;
           for(let n=0;n<N;n++){
            const d=Array.from(String(n).padStart(5,'0'),Number),x=medianCost(d);
            if(x!==cutCost(d))throw Error("circular residual cost parity");
            if(prime(x)){mask[n>>3]|=1<<(n&7);K++;}
           }
           if(K!==18160)throw Error("circular frozen K");
           const evidence=cycle23Audit(ref,{mask,K});
           // Independent exact reconstruction loss: sort indices by packed membership signatures.
           const groups=new Map();
           for(let n=0;n<N;n++){
            let sig=0n;for(const r of ref)sig=(sig<<1n)|BigInt((r.mask[n>>3]>>(n&7))&1);
            let g=groups.get(sig);if(!g){g=[0,0];groups.set(sig,g);}
            g[(mask[n>>3]>>(n&7))&1]++;
           }
           let loss=0,split=0;for(const g of groups.values()){loss+=Math.min(...g);split+=Number(g[0]>0&&g[1]>0);}
           if(loss!==evidence.minErrors||split!==evidence.splitAtoms||groups.size!==evidence.atoms)throw Error("circular residual reconstruction parity");
           return {K,mask,memberCostChecks:N,evidence,independentSignatureChecks:N};
          }
          const x=auditCircularPrimeResidual(optIn104,N);
          if(x.evidence.referenceCount!==104||x.evidence.minErrors>Math.min(x.K,N-x.K)||
             refs.length!==103||hardRules.length!==87||
             prior.some((r,i)=>r.id!==refs[i].id||r.sha!==digest(refs[i].mask)||r.sha!==digest(registry104.get(r.id)))||
             digest(registry104.get(assetId))!==expected)throw Error('circular residual baseline isolation');
          console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'circular L1 balance prime residual gate',
           sourceCommit:'5531b72ab0cd47a82a38c854530215cf54f7aca3',defaultCount:87,K:x.K,maskSha256:digest(x.mask),
           memberCostChecks:x.memberCostChecks,independentSignatureChecks:x.independentSignatureChecks,
           ...x.evidence,priorFingerprintsUnchanged:true,
           decision:x.evidence.minErrors===0?'reject exact Boolean redundancy':'research-only; residual nonzero, conditional gate pending'}));
          /* PL5-R1/R2, 2026-12-15, INTERNAL/AI_AUTHORED.
           * Sole task: conditional contribution and bounded Boolean substitution.
           * Parent 5c13e24a: dual-platform reports, eight successful workflows.
           * Freeze all 11 eligible pairs, no new search or threshold changes.
           * The bounded condition is agreement inside the fixed reference support.
           * Zero unrestricted loss means reject that pair, even if bounded loss is positive.
           * Origin PROJECT_ORIGIN_CALIBRATION_20261201.md; no registration in this change.
           */
          {
           
           const roster=optIn104.map(r=>({id:r.id,sha:digest(r.mask)}));
           const frozenPairs=[['V410_007',80],['V410_012',20],['V410_018',20],['V410_020',29],
            ['V410_021',14],['V410_022',10],['V410_024',18],['V410_037',70],['V410_038',42],
            ['V410_040',24],['V410_041',90]];
           const sortPairs=a=>a.slice().sort((u,v)=>u[0]<v[0]?-1:u[0]>v[0]?1:0);
           const toy=testCircularConditionalBounded();
           const observed=circularConditionalBounded(optIn104,x.mask,N,100);
           const qualified=observed.rows.filter(r=>r.bounded);
           const expectedPairs=sortPairs(frozenPairs);
           if(N!==100000||x.K!==18160||digest(x.mask)!=='ec7e6b39b46dbbc6d26790a29bb83bde4e22aa10d0aa4f18e30b159b9083a86b'||
              x.evidence.atoms!==99625||x.evidence.splitAtoms!==96||x.evidence.minErrors!==97||
              x.evidence.aliases.length||x.evidence.complements.length||
              observed.targetMinErrors!==97||observed.qualified!==11||observed.rows.length!==104||
              JSON.stringify(sortPairs(qualified.map(r=>[r.id,r.both])))!==JSON.stringify(expectedPairs)||
              JSON.stringify(sortPairs(x.evidence.nonemptyAtMost100.map(r=>[r.id,r.K])))!==JSON.stringify(expectedPairs)||
              toy.cases!==4096||toy.eligible!==1920||toy.truthTables!==30720)
            throw Error('circular conditional frozen scope');
           for(const [i,r] of observed.rows.entries()){
            const p=x.evidence.pairs[i],S=r.both+r.onlyReference;
            if(r.id!==p.id||r.both!==p.both||r.onlyTarget!==p.onlyTarget||r.onlyReference!==p.onlyReference||
               r.both+r.onlyTarget+r.onlyReference+p.neither!==N)
             throw Error('circular conditional four-cell parity');
            if(r.bounded){
             const envelope=conditionalEnvelopeV410(N,S,x.K,r.capacity,100);
             if(!envelope.feasible||r.both<envelope.lo||r.both>envelope.hi||
                r.minErrors>envelope.maxErrors||r.bounded.pairs!==5356)
              throw Error('circular conditional capacity parity');
            }
           }
           const replacement=boundedReplacement(optIn104,{id:'circular:prime:entry',mask:x.mask},N);
           if(replacement.K!==x.K||replacement.pairs!==5356||replacement.two.loss<97||
              replacement.one.loss<replacement.two.loss||replacement.zero.loss!==x.K||
              hardRules.length!==87||scoreActual.namedRules!==87||
              roster.some((r,i)=>r.id!==optIn104[i].id||r.sha!==digest(optIn104[i].mask)||
               r.sha!==digest(registry104.get(r.id))))throw Error('circular conditional isolation');
           console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'circular L1 balance prime conditional contribution gate',
            parent:'5c13e24a56ade7f55cb22a65e46bb414c6f5d3f0',K:x.K,maskSha256:digest(x.mask),referenceCount:104,defaultCount:87,
            toy,globalReplacement:replacement,conditionalBoundedPairChecks:qualified.reduce((s,r)=>s+r.bounded.pairs,0),
            ...observed,negativeRows:104-observed.strictNew,priorFingerprintsUnchanged:true,
            decision:observed.strictNew===0?'archive negative after CI':'research-only; remaining entry CI pending; no registration'}));
          }

         }
         console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'adjacent three-increment label 2 research asset packaging',
          asset:incrementWindowAsset,tested,defaultCount:87,frozenReferenceCount:103,optInCount:104,
          registryPairChecks:pairs.length,qualifying:fixed,negativeDiscoveryRows:399,
          priorFingerprintsUnchanged:true,duplicateRejected:duplicate,decision:'research-only; package CI pending'}));
        }
        /* STATE / 初心符合性审查: 符合. PL5-R1/R2 static entry passed at
         * c732ea306ec512eafab833cb3588b012a2fee2e8; R5 package CI pending.
         * 103 frozen references, 87 defaults, 399 negatives preserved.
         * Dec 1/5 calibration reused; earliest charter, exhaustive dedup
         * and complete failure census incomplete. R3/R4 unmeasured.
         * N1 inherited; classical relation, no mathematical priority.
         * Next sole task: verify all new CI and full dual-platform package reports.
         */
        /* STATE / 初心符合性审查: 符合. PL5-R1/R2 fixed remaining entry only.
         * Dec 1/5 calibration reused; earliest charter, exhaustive dedup and
         * complete failure census incomplete. N1 inherited; source E3,
         * independent isolated member check E1. Integrated entry CI pending.
         * No historical coverage or cost evidence, no mathematical priority.
         * No main, frozen data, registry, defaults, cap or workflow changes.
         * Next sole task: verify full dual-platform entry reports and all CI;
         * package only on complete pass, otherwise preserve failure.
         */
       }
       /* STATE / 初心符合性审查: 符合. R1/R2 new local increment structure,
        * isolated independent census verified; integrated gate pending.
        * Reuse Dec 1/5 calibration; earliest charter and complete cross-area
        * dedup/failure census incomplete. Scoped bridge scan found no
        * Pythagorean filter. Classical theorem, N1 scoped, no priority claim.
        * R3/R4 unmeasured, R5 unchanged. No main, frozen data, registries,
        * defaults, workflows or cap changes. Next sole task: compare
        * both complete 412-row reports and all CI; retain all negatives.
        */
      }
     }
     /* STATE / 初心符合性审查: 符合. PL5-R1/R2 static entry passed at
      * 06b41232bccb20b1ed569c88f7740da2747eb4da; R5 package CI pending.
      * Existing 102 references and 87 defaults remain frozen. R3/R4 unmeasured.
      * Reuse Dec 1/5 calibration; earliest charter, full failure census and
      * cross-area dedup incomplete. Classical relation, no priority claim.
      * Next sole task: verify both complete package reports and all new CI.
      */
    }
    /* STATE / 初心符合性审查: 符合. R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
     * Parent dual-platform static evidence; fixed single label entry checks.
     * Reuse calibrated mission; earliest charter, exhaustive cross-area dedup
     * and full failure census remain incomplete. No mathematical priority claim.
     * Cross-product membership and fixed pair checked independently on full
     * domain; integrated entry audit pending. No main, registry, defaults,
     * frozen data, gate or workflow changes. Next sole task: compare complete
     * new CI entry outputs, then package only if unchanged checks pass.
     */
    /* STATE / 初心符合性审查: 符合. PL5-R1/R2: local projective relation
     * instead of sorting distance, isolated independent 100000 member checks.
     * V3/N1/E1 isolated; integrated CI pending. Reuse Dec 1/5 mission
     * calibration and Nov 1 trace; earliest full charter still unavailable.
     * Scoped bridge scan found no harmonic/cross-ratio rule; wider cross-area
     * dedup incomplete. Personal context search did not yield new records.
     * Main, both specified branches, PR11/13/34 and Issue12 rechecked.
     * Parent 8 PR CI successful. Historical failure census incomplete.
     * No main, registry, defaults, data, workflows, cap or gates changed.
     * Historical replay coverage and actual cost unmeasured.
     * Next sole task: verify integrated CI and exact dual-platform 408-row
     * outputs; retain all negatives, only unchanged qualifying label proceeds.
     */
   }
   /* STATE / 初心符合性审查: 符合. PL5-R1/R2: bounded new structural family,
    * frozen 102-rule reference after V410_043; old 101-rule receipt retained.
    * Reuse November 1 trace and December 1/5 calibration. Earliest full
    * charter and complete cross-area dedup not recovered. Scoped bridge
    * scan found no identical quadratic finite-map fixed-point family.
    * V3 isolated direct/inverse verification, N0 for new family, E1 static.
    * R3/R4 unmeasured, R5 unchanged. No main, default, registry, frozen
    * data, gate or workflow changes. Full repository execution and actual
    * frozen contribution pending CI. Next sole task: dual-platform report
    * and all CI; only selected qualifying label proceeds, retain negatives.
    */
  }

 }
}
/* STATE / 初心符合性审查: 符合. Fixed remaining entry tests, no new label.
 * R1/R2 partial; R3/R4 unmeasured, R5 unchanged. Reuse December 1/5
 * calibration and November 1 trace; earliest full charter and exhaustive
 * cross-area semantic dedup still missing. No mathematical priority claim.
 * Independent text-bit table checked over 100000 members in isolation.
 * Source CI 8/8; integrated new audit pending. Main, two named branches,
 * PR11/13/34 and Issue12 rechecked; full failure census not repeated.
 * No main, frozen inputs, registry, defaults, gate or workflows changed.
 * Next sole task: verify complete new dual-platform entry reports and all
 * CI; package only if unchanged entry checks pass; preserve negatives.
 */
/* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, R3/R4 unmeasured, R5 unchanged.
 * Reuse December 1/5 calibration and November 1 trace; earliest complete
 * original wording missing. Scoped bridge scan: no carryless or bitwise
 * product family; full cross-area dedup and historical failure re-audit
 * incomplete. Main and both specified branch refs, PR11/13/34, Issue12
 * checked; parent eight workflows successful. Internal self-review:
 * degree-three convolution in F2[x], reversal reverses label bits;
 * all 16 classes accounted for; no field reduction or priority claim.
 * Isolated 100000 independent label and reversal checks, 16384 toy
 * comparisons; V3 isolated/N1/E1. Frozen registry results pending CI.
 * Full repo not executed locally; no historical inputs, historical coverage,
 * cost advantage, registration or threshold/configuration change.
 * Next sole task: compare full dual-platform 1616-row report and all CI;
 * apply unchanged remaining checks only to the single selected label.
 */
           }
           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: five-point hull singleton interior lattice filter.
            * Fixed points (i,d_i), i=0..4; retain iff nondegenerate convex hull
            * has exactly one strict interior lattice point. No threshold sweep.
            * Pick 1899, Lotos 19, 311-319 (bibliography inherited from 027).
            * Distinct definition from 006 strict sample hull, 017 lower primitive
            * chain and 027 encoded triangle with fifth-digit count certificate.
            * No mathematical priority claim; scoped source comparison only.
            * Independent supporting-half-plane oracle, exact integer arithmetic.
            * Isolated full-domain 100000 membership, horizontal and vertical
            * reflection checks each; K=568. Original gate unchanged: positive
            * residual loss and at least one strict 1..100 intersection with
            * positive conditional loss. Zero residual loss archives early.
            */
           {
function hullInteriorKeep(n){
 const p=Array.from(String(n).padStart(5,'0'),(y,x)=>[x,Number(y)]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const chain=q=>{const h=[];for(const v of q){while(h.length>=2&&cross(h[h.length-2],h[h.length-1],v)<=0)h.pop();h.push(v);}return h;};
 const h=chain(p).slice(0,-1).concat(chain([...p].reverse()).slice(0,-1));
 if(h.length<3)return false;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b];}return a;};
 let area2=0,B=0;for(let j=0;j<h.length;j++){const a=h[j],b=h[(j+1)%h.length];area2+=a[0]*b[1]-a[1]*b[0];B+=gcd(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]));}
 return Math.abs(area2)-B+2===2;
}
function hullInteriorOracle(n){
 const y=Array.from(String(n).padStart(5,'0'),Number);
 const side=(i,j,x,v)=>(j-i)*(v-y[i])-(y[j]-y[i])*(x-i);
 const lines=[];let noncollinear=false;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  let pos=false,neg=false;for(let k=0;k<5;k++){const s=side(i,j,k,y[k]);pos||=s>0;neg||=s<0;}
  noncollinear||=pos||neg;if(pos!==neg)lines.push([i,j,pos?1:-1]);
 }
 if(!noncollinear)return false;
 let count=0;
 for(let x=1;x<=3;x++)for(let v=1;v<=8;v++){
  if(lines.every(([i,j,d])=>d*side(i,j,x,v)>0))count++;
  if(count>1)return false;
 }
 return count===1;
}
const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
if(N!==100000||cap!==100||research101.length!==101||new Set(before.map(r=>r.id)).size!==101||hardRules.length!==87||scoreActual.namedRules!==87)throw Error('hull interior roster');
const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
const residual=[];let refined=0;
for(const g of part.groups){
 const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
 refined+=Number(halves.every(h=>h.length>0));
 for(const h of halves)if(h.length>1)residual.push(h);
}
const atoms=part.atoms+refined, members=residual.reduce((s,g)=>s+g.length,0);
if(atoms!==99566||residual.length!==362||members!==796||members-residual.length!==N-atoms)throw Error('hull interior residual scope');
const keys=new Set(),seen=new Set();
let splitAtoms=0,minErrors=0,separatedPairs=0,residualChecks=0;
for(const g of residual){
 const key=research101.map(r=>bit(r.mask,g[0])).join('');
 if(keys.has(key))throw Error('hull interior duplicate atom');
 keys.add(key);
 let yes=0;
 for(const n of g){
  if(seen.has(n)||research101.map(r=>bit(r.mask,n)).join('')!==key)throw Error('hull interior atom membership');
  seen.add(n);
  const a=hullInteriorKeep(n),b=hullInteriorOracle(n);
  if(a!==b)throw Error('hull interior residual oracle');
  yes+=Number(a);residualChecks++;
 }
 splitAtoms+=Number(yes>0&&yes<g.length);
 minErrors+=Math.min(yes,g.length-yes);separatedPairs+=yes*(g.length-yes);
}
if(residualChecks!==members||Boolean(splitAtoms)!==Boolean(minErrors)||Boolean(minErrors)!==Boolean(separatedPairs))throw Error('hull interior residual counts');
const early={atoms,residualAtoms:residual.length,residualMembers:members,residualChecks,splitAtoms,minErrors,separatedPairs};
let result={...early,K:null,pairChecks:0,decision:'archive negative; zero residual contribution; full integrated scan skipped'};
if(minErrors>0){
 const c=new Uint8Array(N/8),o=new Uint8Array(N);let K=0,memberChecks=0,dualChecks=0,complementChecks=0;
 for(let n=0;n<N;n++){
  const a=hullInteriorKeep(n),b=hullInteriorOracle(n);
  if(a!==b)throw Error('hull interior full oracle');
  const dual=Number(String(n).padStart(5,'0').split('').reverse().join(''));
  if(a!==hullInteriorKeep(dual))throw Error('hull interior dual parity');
  const reflected=Number(Array.from(String(n).padStart(5,'0'),x=>9-Number(x)).join(''));
  if(a!==hullInteriorKeep(reflected))throw Error('hull interior vertical reflection');
  complementChecks++;
  if(a){c[n>>3]|=1<<(n&7);K++;}
  o[n]=Number(b);memberChecks++;dualChecks++;
 }
 if(K!==568||memberChecks!==N||dualChecks!==N||complementChecks!==N)throw Error('hull interior frozen census');
 const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
 if(gate.K!==K||gate.atoms!==atoms||gate.residualMembers!==members||gate.residualAtoms!==residual.length||
  gate.splitAtoms!==splitAtoms||gate.minErrors!==minErrors||gate.separatedPairs!==separatedPairs||!gate.eligibleForPairGate)
  throw Error('hull interior early/full parity');
 const ledger=exactStablePairLedger(research101,[c],[K],residual,[0],cap,N)[0];
 const rows=research101.map((r,i)=>{
  let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0;
  for(let n=0;n<N;n++){
   const b=bit(r.mask,n),t=o[n];
   if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
  }
  for(const g of residual){
   if(!bit(r.mask,g[0]))continue;
   let yes=0;for(const n of g)yes+=o[n];
   loss+=Math.min(yes,g.length-yes);
  }
  const strict=both>0&&both<=cap&&onlyTarget>0&&onlyReference>0;
  const x=ledger[i],pass=strict&&loss>0;
  if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
   x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==K||
   both+onlyTarget+onlyReference+neither!==N||loss>Math.min(both,onlyReference,minErrors))
   throw Error('hull interior frozen pair oracle '+r.id);
  return {...x,neither,disposition:pass?'structural_pass':both===0?'empty_intersection':
   both>cap?'over_cap':!strict?'non_strict_marginal':'zero_conditional_difference'};
 });
 if(rows.length!==101||ledger.length!==101)throw Error('hull interior pair census');
 const qualifying=rows.filter(r=>r.pass);
 result={...early,...gate,maskSha256:digest(c),memberChecks,dualChecks,complementChecks,pairChecks:rows.length,scalarRowChecks:rows.length,
  qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,
  decision:qualifying.length?'research-only; remaining entry checks after CI':'archive negative; no registration'};
}
if(before.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id))))throw Error('hull interior fingerprint isolation');
console.log(JSON.stringify({classification:'INTERNAL/AI_AUTHORED',task:'five-point hull singleton interior lattice residual-first gate',
 referenceCount:101,defaultCount:87,cap,isolatedK:568,...result,priorFingerprintsUnchanged:true}));
/* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; R3/R4 unmeasured;
 * R5 unchanged. Reuse 12-01/05 calibration and 11-01 trace, source PR34
 * preceding negative record and 8/8 parent CI. Earliest full original
 * wording missing; cross-area dedup and failure lineage not exhaustively
 * rechecked. Classical geometry N1 inherited, isolated V3/E1.
 * Full integrated run pending CI; no historical coverage or cost claim.
 * No main, frozen data, registry, defaults, thresholds or workflow change.
 * Next sole task: compare target report across both platforms and all CI,
 * preserve negatives, advance only unchanged gate passes.
 */
           }
           /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: fixed minimum positive alphabetic prefix-code cost-gap filter.
            * Weights d[i]+1; retain iff ordered optimum minus unrestricted optimum is exactly one.
            * Hypothesis: a positive joint-signature residual loss, no equal/complement mask.
            * No threshold search; failure is degenerate or zero structural contribution.
            * Huffman 1952, DOI 10.1109/JRPROC.1952.273898; ordered interval DP vs unrestricted greedy.
            * Independent oracle: enumerate all five depth tuples 1..4 satisfying Kraft equality;
            * ordered tuples additionally require left-aligned dyadic intervals. Full binary tree
            * with five leaves has depth at most four. Classical coding result, no priority claim.
            * Existing alphabetic multiplicity family counts optimal shapes, not the cost gap.
            * Scoped bridge check only; full cross-area dedup remains incomplete.
            * Reuse December 1/5 calibration; earliest original charter wording still missing.
            * Prior path optimum pair negative receipt retained; no history, defaults, registry,
            * cap, workflow or main changes. R3/R4 unmeasured. V3/N1/E1 isolated static only.
            */
           {
function prefixGapDiscoveryV410(){
 const N=100000,candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),hist={};
 function ordered(w){
  const c=Array.from({length:5},()=>Array(5).fill(0));
  for(let len=2;len<=5;len++)for(let i=0;i+len<=5;i++){
   const j=i+len-1;let total=0,best=Infinity;
   for(let k=i;k<=j;k++)total+=w[k];
   for(let k=i;k<j;k++)best=Math.min(best,c[i][k]+c[k+1][j]);
   c[i][j]=total+best;
  }
  return c[0][4];
 }
 function unrestricted(w){
  const q=w.slice();let c=0;
  while(q.length>1){q.sort((a,b)=>a-b);const t=q.shift()+q.shift();q.push(t);c+=t;}
  return c;
 }
 const all=[],aligned=[];
 for(let code=0;code<1024;code++){
  let x=code,p=0,ok=true;const d=[];
  for(let i=0;i<5;i++){
   const v=1+(x&3),size=1<<(4-v);x>>=2;d.push(v);
   if(p%size!==0)ok=false;p+=size;
  }
  if(p===16){all.push(d);if(ok)aligned.push(d);}
 }
 if(aligned.length!==14||all.length===0)throw Error("prefix gap oracle shapes");
 function optimum(w,shapes){
  let best=Infinity;
  for(const d of shapes){let cost=0;for(let i=0;i<5;i++)cost+=w[i]*d[i];if(cost<best)best=cost;}
  return best;
 }
 if(ordered([1,1,1,1,1])!==12||unrestricted([1,1,1,1,1])!==12)throw Error("prefix gap boundary");
 let K=0,checks=0,reverseChecks=0,scaleChecks=0;
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,"0"),x=>Number(x)+1);
  const a=ordered(w),b=unrestricted(w),c=optimum(w,aligned),e=optimum(w,all);
  if(a!==c||b!==e||a<b)throw Error("prefix gap oracle "+n);
  const g=a-b,rev=w.slice().reverse(),scaled=w.map(x=>2*x);
  if(ordered(rev)!==a||unrestricted(rev)!==b||ordered(scaled)!==2*a||unrestricted(scaled)!==2*b)throw Error("prefix gap invariance "+n);
  hist[g]=(hist[g]??0)+1;
  const keep=g===1,independent=c===e+1;
  if(keep!==independent)throw Error("prefix gap decision");
  oracleKeep[n]=Number(independent);
  if(keep){candidate[n>>3]|=1<<(n&7);K++;}
  checks++;reverseChecks++;scaleChecks++;
 }
 if(K!==hist[1]||Object.values(hist).reduce((s,x)=>s+x,0)!==N)throw Error("prefix gap census");
 return {candidate,oracleKeep,K,checks,reverseChecks,scaleChecks,hist,orderedShapeCount:aligned.length,unrestrictedDepthCount:all.length};
}
            const x=prefixGapDiscoveryV410(),{candidate:c,oracleKeep:o,...stats}=x;
            const frozen={"K":14935,"checks":100000,"reverseChecks":100000,"scaleChecks":100000,"hist":{"0":41109,"1":14935,"2":13528,"3":11167,"4":8183,"5":5465,"6":3012,"7":1606,"8":431,"9":233,"10":145,"11":89,"12":52,"13":27,"14":12,"15":5,"16":1},"orderedShapeCount":14,"unrestrictedDepthCount":75};
            if(JSON.stringify(stats)!==JSON.stringify(frozen))throw Error("prefix gap frozen census");
            const before=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
            const gate=distinctSubsequenceResidualGate(part,mask,research101,c,o,N);
            if(gate.K!==stats.K||gate.atoms!==99566||gate.residualAtoms!==362||gate.residualMembers!==796||
               research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87||
               before.some((v,i)=>v.id!==research101[i].id||v.sha!==digest(research101[i].mask)||
                  v.sha!==digest(assetRegistry.get(v.id))))throw Error("prefix gap frozen scope");
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"minimum positive alphabetic prefix-code cost-gap filtering operator",
              ...stats,...gate,maskSha256:digest(c),referenceCount:101,defaultCount:87,priorFingerprintsUnchanged:true,
              decision:gate.eligibleForPairGate?"static discovery only; frozen pair gate required after CI":"archive negative; no registration"}));
            /* 2026-12-13 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
             * Sole task: frozen 101-reference prefix-code cost-gap combination gate.
             * Source static receipt: b6f05d2abfe0cb1798cef4446430498a13165126,
             * run 49005156309; eight workflows passed per PR34 receipt.
             * Hypothesis: at least one strict nonempty intersection <=100
             * has positive conditional Boolean loss. Otherwise retain all
             * negative rows; no threshold changes or registration.
             * Existing packed helper rechecked against exhaustive four-member
             * Boolean-function oracle: 8192 rows in isolation. Full new CI pending.
             */
            {
             const fixedCap=100,expected="3218e3835f7f7e454ebc69d90939ffe755f4596c1405a4dca410ef8bf1ebe88a";
             if(!gate.eligibleForPairGate||cap!==fixedCap||gate.K!==14935||
                digest(c)!==expected||gate.splitAtoms!==104||gate.minErrors!==106||
                gate.separatedPairs!==142||research101.length!==101)
              throw Error("prefix-code cost-gap pair scope");
             const getBit=(m,n)=>(m[n>>3]>>(n&7))&1;
             const residual=[];
             for(const g of part.groups){
              const halves=[[],[]];
              for(const n of g)halves[getBit(mask,n)].push(n);
              for(const h of halves)if(h.length>1)residual.push(h);
             }
             if(residual.length!==362||residual.reduce((s,g)=>s+g.length,0)!==796)
              throw Error("prefix-code cost-gap residual scope");
             const ledger=exactStablePairLedger(research101,[c],[gate.K],residual,[0],fixedCap,N)[0];
             const rows=research101.map((r,i)=>{
              let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0,H=0;
              for(let n=0;n<N;n++){
               const b=getBit(r.mask,n),t=o[n];
               if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
              }
              for(const g of residual){
               const b=getBit(r.mask,g[0]);
               if(g.some(n=>getBit(r.mask,n)!==b))throw Error("prefix-code cost-gap reference atom");
               if(!b)continue;
               let yes=0;for(const n of g)yes+=o[n];
               H+=Math.floor(g.length/2);loss+=Math.min(yes,g.length-yes);
              }
              const size=both+onlyReference,strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
              const pass=strict&&loss>0,envelope=conditionalEnvelopeV410(N,size,gate.K,H,fixedCap);
              const x=ledger[i];
              if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
                 x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==gate.K||
                 both+onlyTarget+onlyReference+neither!==N||
                 loss>Math.min(both,onlyReference,H,gate.minErrors)||
                 (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
               throw Error("prefix-code cost-gap pair oracle disagreement "+r.id);
              return {...x,neither,capacity:H,envelope,disposition:pass?"structural_pass":
               both===0?"empty_intersection":both>fixedCap?"over_cap":
               !strict?"non_strict_marginal":"zero_conditional_difference"};
             });
             if(rows.length!==101||ledger.length!==101||hardRules.length!==87||scoreActual.namedRules!==87||
                before.some((x,i)=>x.id!==research101[i].id||x.sha!==digest(research101[i].mask)||
                 x.sha!==digest(assetRegistry.get(x.id))))throw Error("prefix-code cost-gap pair isolation");
             const qualifying=rows.filter(r=>r.pass);
             console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"prefix-code cost-gap frozen combination gate",
              source:"b6f05d2abfe0cb1798cef4446430498a13165126",K:gate.K,maskSha256:expected,
              referenceCount:101,defaultCount:87,cap:fixedCap,atoms:gate.atoms,splitAtoms:gate.splitAtoms,
              minErrors:gate.minErrors,pairChecks:rows.length,scalarRowChecks:rows.length,
              qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,priorFingerprintsUnchanged:true,
              decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
            }
            /* STATE / 初心符合性审查: PL5-R1/R2 符合. Fixed cost-gap rule combination gate;
             * reuse Dec 1/5 calibration; earliest charter and full cross-area dedup incomplete.
             * V1/N1/E1 isolated helper check; prior static E3; R3/R4 unmeasured.
             * No registry, defaults, frozen data, workflow, cap or main changes.
             * Next sole task: compare both complete 101-row platform reports and head CI. */
            /* STATE / 初心符合性审查: 符合. PL5-R1/R2 explainable filtering, nonredundant
             * structural contribution; no mathematical priority claim. Isolated full-domain
             * oracle and invariance checks passed; actual frozen gate and integrated CI pending.
             * R3/R4 unmeasured, R5 unchanged. Next sole task: compare full dual-platform
             * frozen static gate and all CI; retain negatives if no structural gain.
             * No main, default, frozen history, registry, gate or workflow changes. */
           }
           const t=distinctSubsequencePrimeDiscovery(),{candidate,oracleKeep,...census}=t;
           const expected=[0,0,0,0,0,0,10,0,0,0,180,0,180,180,90,90,2340,180,2340,0,2970,1440,2880,1440,22320,0,1440,720,15840,0,10080,5040,30240];
           if(census.K!==6840||census.checks!==N||census.reverseChecks!==N||census.relabelChecks!==N||
              JSON.stringify(census.hist)!==JSON.stringify(expected))
             throw Error("subsequence frozen census");
           const fingerprints=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const gate=distinctSubsequenceResidualGate(part,mask,research101,candidate,oracleKeep,N);
           if(gate.K!==census.K||gate.atoms!==99566||gate.residualAtoms!==362||gate.residualMembers!==796||
              research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87||
              fingerprints.some((x,i)=>x.id!==research101[i].id||x.sha!==digest(research101[i].mask)||
                x.sha!==digest(assetRegistry.get(x.id))))
             throw Error("subsequence frozen gate scope");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"distinct subsequence cardinality prime filtering operator",...census,...gate,
             maskSha256:digest(candidate),referenceCount:101,defaultCount:87,
             priorFingerprintsUnchanged:true,decision:gate.eligibleForPairGate?
             "static discovery only; frozen pair gate required after CI":"archive negative; no registration"}));
           /* 2026-12-12 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
            * Sole task: fixed path maximum-weight independent-set optimum multiplicity filter.
            * Weight d_i+1; retain iff number of distinct optimal nonadjacent-position subsets is prime.
            * No threshold search; classical value recurrence and disjoint take/skip cases:
            * https://www.cs.middlebury.edu/~skimmel/Courses/302/site/MWIS.html .
            * On equal values add counts, since take/skip families are disjoint.
            * Scoped current bridge inventory found no independent-set predicate;
            * not exhaustive cross-area dedup or a mathematical priority claim.
            * Isolated full-domain DP vs subset enumeration, reversal and positive scale checks passed.
            * First hand-written boundary expected four optima for [1,2,1,2,2] in error;
            * explicit enumeration gives three, corrected assertion only; predicate unchanged.
            * Reuse exact prior residual gate and frozen 101-reference fingerprint isolation.
            * Fail/retain negative if degenerate, equal/complement or zero residual loss.
            * Original charter trace missing; reuse December 1/5 calibration.
            * No historical inputs, default, registry, threshold or workflow changes.
            */
           {
            function pathOptimalMultiplicityDiscovery(){
 const N=100000,candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),hist=Array(14).fill(0);
 const primeSet=new Set([2,3,5,7,11,13]);
 function dp(w){
  let a=[0,1],b=[w[0],1];
  for(let i=1;i<w.length;i++){
   const take=a[0]+w[i],skip=b[0];
   const next=take>skip?[take,a[1]]:take<skip?[skip,b[1]]:[take,a[1]+b[1]];
   a=b;b=next;
  }
  return b;
 }
 function oracle(w){
  let best=-1,count=0;
  for(let m=0;m<32;m++){
   let valid=true,total=0;
   for(let i=0;i<5;i++)if(m&(1<<i)){
    if(i>0&&(m&(1<<(i-1)))){valid=false;break;}
    total+=w[i];
   }
   if(!valid)continue;
   if(total>best){best=total;count=1;}else if(total===best)count++;
  }
  return [best,count];
 }
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 let K=0,checks=0,reversalChecks=0,scaleChecks=0;
 for(let n=0;n<N;n++){
  const w=Array.from(String(n).padStart(5,"0"),x=>Number(x)+1),[v,k]=dp(w),[z,j]=oracle(w);
  if(v!==z||k!==j||k<1||k>13)throw Error("path optimum multiplicity parity");
  const rev=dp(w.slice().reverse()),scaled=dp(w.map(x=>2*x));
  if(rev[0]!==v||rev[1]!==k||scaled[0]!==2*v||scaled[1]!==k)throw Error("path optimum invariance");
  const keep=primeSet.has(k),other=prime(j);
  if(keep!==other)throw Error("path prime parity");
  hist[k]++;oracleKeep[n]=Number(other);if(keep){candidate[n>>3]|=1<<(n&7);K++}
  checks++;reversalChecks++;scaleChecks++;
 }
 for(const [w,expected] of [[[1,1,1,1,1],[3,1]],[[1,2,1,2,1],[4,1]],[[1,2,1,2,2],[4,3]]]){
  if(JSON.stringify(dp(w))!==JSON.stringify(expected)||JSON.stringify(oracle(w))!==JSON.stringify(expected))throw Error("path optimum boundaries");
 }
 if(hist.reduce((s,x)=>s+x,0)!==N)throw Error("path optimum census");
 return {candidate,oracleKeep,K,checks,reversalChecks,scaleChecks,hist};
}
            const mw=pathOptimalMultiplicityDiscovery(),{candidate:mwMask,oracleKeep:mwOracle,...mwCensus}=mw;
            if(JSON.stringify(mwCensus)!==JSON.stringify({"K":9045,"checks":100000,"reversalChecks":100000,"scaleChecks":100000,"hist":[0,90955,8145,900,0,0,0,0,0,0,0,0,0,0]}))throw Error("path optimum frozen census");
            const mwGate=distinctSubsequenceResidualGate(part,mask,research101,mwMask,mwOracle,N);
            if(mwGate.K!==mwCensus.K||mwGate.atoms!==99566||mwGate.residualAtoms!==362||mwGate.residualMembers!==796||
               research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87||
               fingerprints.some((x,i)=>x.id!==research101[i].id||x.sha!==digest(research101[i].mask)||
                 x.sha!==digest(assetRegistry.get(x.id))))throw Error("path optimum frozen gate scope");
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"path optimum multiplicity prime filtering operator",...mwCensus,...mwGate,
             maskSha256:digest(mwMask),referenceCount:101,defaultCount:87,priorFingerprintsUnchanged:true,
             decision:mwGate.eligibleForPairGate?"static discovery only; frozen pair gate required after CI":"archive negative; no registration"}));
            /* 2026-12-12 / PL5-R1/R2 / INTERNAL/AI_AUTHORED.
             * Sole task: frozen 101-reference path optimum combination gate.
             * Source static receipt: 67fb8e8f897e15b6536f44a8a07a94c5a9567064,
             * run 48981386553; eight workflows passed per PR34 receipt.
             * Hypothesis: at least one strict nonempty intersection <=100
             * has positive conditional Boolean loss. Otherwise retain all
             * negative rows; no threshold changes or registration.
             * Existing packed helper checked against exhaustive four-member
             * Boolean-function oracle: 8192 rows in isolation. Full new CI pending.
             */
            {
             const fixedCap=100,expected="786dbc75ed1a45736c4230281cd561e5f4fe5d901c4acc7a2d87ab8709a9f929";
             if(!mwGate.eligibleForPairGate||cap!==fixedCap||mwGate.K!==9045||
                digest(mwMask)!==expected||mwGate.splitAtoms!==66||mwGate.minErrors!==67||
                mwGate.separatedPairs!==92||research101.length!==101)
              throw Error("path optimum pair scope");
             const getBit=(m,n)=>(m[n>>3]>>(n&7))&1;
             const residual=[];
             for(const g of part.groups){
              const halves=[[],[]];
              for(const n of g)halves[getBit(mask,n)].push(n);
              for(const h of halves)if(h.length>1)residual.push(h);
             }
             if(residual.length!==362||residual.reduce((s,g)=>s+g.length,0)!==796)
              throw Error("path optimum residual scope");
             const ledger=exactStablePairLedger(research101,[mwMask],[mwGate.K],residual,[0],fixedCap,N)[0];
             const rows=research101.map((r,i)=>{
              let both=0,onlyTarget=0,onlyReference=0,neither=0,loss=0,H=0;
              for(let n=0;n<N;n++){
               const b=getBit(r.mask,n),t=mwOracle[n];
               if(b&&t)both++;else if(t)onlyTarget++;else if(b)onlyReference++;else neither++;
              }
              for(const g of residual){
               const b=getBit(r.mask,g[0]);
               if(g.some(n=>getBit(r.mask,n)!==b))throw Error("path optimum reference atom");
               if(!b)continue;
               let yes=0;for(const n of g)yes+=mwOracle[n];
               H+=Math.floor(g.length/2);loss+=Math.min(yes,g.length-yes);
              }
              const size=both+onlyReference,strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
              const pass=strict&&loss>0,envelope=conditionalEnvelopeV410(N,size,mwGate.K,H,fixedCap);
              const x=ledger[i];
              if(x.id!==r.id||x.both!==both||x.onlyTarget!==onlyTarget||x.onlyReference!==onlyReference||
                 x.minErrors!==loss||x.pass!==pass||both+onlyTarget!==mwGate.K||
                 both+onlyTarget+onlyReference+neither!==N||
                 loss>Math.min(both,onlyReference,H,mwGate.minErrors)||
                 (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
               throw Error("path optimum pair oracle disagreement "+r.id);
              return {...x,neither,capacity:H,envelope,disposition:pass?"structural_pass":
               both===0?"empty_intersection":both>fixedCap?"over_cap":
               !strict?"non_strict_marginal":"zero_conditional_difference"};
             });
             if(rows.length!==101||ledger.length!==101||hardRules.length!==87||scoreActual.namedRules!==87||
                fingerprints.some((x,i)=>x.id!==research101[i].id||x.sha!==digest(research101[i].mask)||
                 x.sha!==digest(assetRegistry.get(x.id))))throw Error("path optimum pair isolation");
             const qualifying=rows.filter(r=>r.pass);
             console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"path optimum multiplicity frozen combination gate",
              source:"67fb8e8f897e15b6536f44a8a07a94c5a9567064",K:mwGate.K,maskSha256:expected,
              referenceCount:101,defaultCount:87,cap:fixedCap,atoms:mwGate.atoms,splitAtoms:mwGate.splitAtoms,
              minErrors:mwGate.minErrors,pairChecks:rows.length,scalarRowChecks:rows.length,
              qualifying,negativeRows:rows.length-qualifying.length,ledger:rows,priorFingerprintsUnchanged:true,
              decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
            }
            /* STATE / 初心符合性审查: 符合. PL5-R1/R2 fixed operator combination
             * verification; prior Dec 1/5 calibration reused, earliest original
             * wording and full cross-area dedup incomplete. No mathematical
             * priority claim. V1 isolated helper oracle, N1 inherited, E1 toy;
             * source static E3. R3/R4 unmeasured, R5 unchanged. Integrated
             * full run pending. No main, frozen data, registry, defaults,
             * workflow or threshold change. Next sole task: compare both
             * complete 101-row platform reports and all head-specific CI.
             */
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 new fixed static filter, V3/N1/E1
            * isolated; no new mathematical priority claim, R3/R4 unmeasured.
            * Main and specified branches and PR11/13, Issue12 checked;
            * previous failure lineage retained in bridge and PR ledger.
            * Full integrated run and CI pending. Next sole task: compare head-specific
            * dual-platform gate outputs and CI, archive negative if failed.
            */

          }
          /* STATE / 初心符合性审查: 符合. R1/R2 new fixed explainable rule,
           * V3/N1/E1 isolated static evidence. R3/R4 unmeasured; R5 unchanged.
           * Reuse 2026-12-01 calibration and 2026-12-05 index; earliest full
           * original wording remains missing. Cross-area dedup nonexhaustive.
           * No new math priority, historical coverage, or cost claim.
           * No main, frozen data, registry, defaults, thresholds or workflow
           * changes. Full Node bridge not executed locally; CI pending.
           * Next sole task: compare full dual-platform discovery reports and
           * all CI; only a positive independent gate can enter pair screening.
           */
          const fresh=assetRegistry.get(assetId);fresh[0]^=255;
          let duplicateRejected=false;try{assetRegistry.register(assetId,mask)}catch{duplicateRejected=true;}
          if(!duplicateRejected||digest(assetRegistry.get(assetId))!==f.sha)throw Error("positional eight ownership");
          console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",assetId,version:positionalEightAsset.version,
           positionalAssetTest:tested,maskSha256:digest(mask),baselineConfigurations:87,priorResearchConfigurations:100,
           registeredResearchConfigurations:101,deltaPairs:pairs.length,priorFingerprintsUnchanged:true,duplicateRejected,
           selection:{label:8,alternative:4,criterion:"larger unconditional Boolean residual loss",cross},
           scope:"research-only; no default execution or scoring change"}));
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Sole task: F11 reciprocal polynomial common-factor filtering.
           * Fix prime 11 (smallest prime above decimal alphabet); coefficients
           * are the five digits in ascending polynomial degree. Both endpoints
           * nonzero; keep iff monic gcd(f,x^4 f(1/x)) is irreducible of degree 2.
           * Predeclared gate: nondegenerate, positive residual Boolean loss,
           * no equal/complement reference. No threshold or label search.
           * Classical reciprocal polynomial definition: Meyn and Goetz (1989),
           * https://www.mat.univie.ac.at/~slc/opapers/s21meyn.html .
           * Their study of irreducible reciprocal polynomials is not this
           * common-factor membership predicate. V4.1_010 quartic factorization
           * over F5 differs in field and criterion; exact mask comparison
           * required. Scoped inventory and cross-area search nonexhaustive.
           * Proof of oracle: monic gcd is self-reciprocal up to scaling; an
           * irreducible quadratic must have constant 1, since constant -1
           * would force middle coefficient 0 and yield x^2-1. Thus q=x^2+a*x+1.
           * f=q*h, f*=q*h*, so exact gcd=q iff h,h* are coprime.
           * Two quadratics have common factor iff proportional or share a
           * field root. Discriminant nonsquare independently identifies q.
           * Prior archive CI: eight PR and one push successful. 
           */
          {
           function reciprocalAudit(){
            const P=11,M=100000,mod=x=>((x%P)+P)%P;
            const inv=[0,1,6,4,3,9,2,8,7,5,10];
            const trim=a=>{while(a.length&&a[a.length-1]===0)a.pop();return a;};
            function rem(a,b){
             a=a.slice(); while(a.length>=b.length&&a.length){
              const t=mod(a[a.length-1]*inv[b[b.length-1]]),k=a.length-b.length;
              for(let j=0;j<b.length;j++)a[j+k]=mod(a[j+k]-t*b[j]);
              trim(a);
             } return a;
            }
            function gcd(a,b){
             while(b.length){const r=rem(a,b);a=b;b=r;}
             return a.map(v=>mod(v*inv[a[a.length-1]]));
            }
            const roots=a=>Array.from({length:P},(_,x)=>x).filter(x=>a.reduceRight((s,v)=>mod(s*x+v),0)===0);
            const mask=new Uint8Array(M/8),oracle=new Uint8Array(M),hist=Array(6).fill(0),qs=[];
            const squares=new Set(Array.from({length:P},(_,x)=>mod(x*x)));
            // Independent oracle: enumerate monic irreducible reciprocal q, multiply
            // by h with nonzero endpoints and gcd(h,h*)=1, using root and proportionality tests.
            let synthChecks=0,K=0,memberChecks=0,symmetryChecks=0;
            for(let a=0;a<P;a++)if(!squares.has(mod(a*a-4))){
             qs.push(a);
             for(let u=1;u<P;u++)for(let v=0;v<P;v++)for(let w=1;w<P;w++){
              synthChecks++;
              if(mod(u*u-w*w)===0&&mod(v*(u-w))===0)continue;
              let common=false;for(let x=0;x<P;x++)if(mod(u+v*x+w*x*x)===0&&mod(w+v*x+u*x*x)===0){common=true;break;}
              if(common)continue;
              const d=[u,mod(v+a*u),mod(w+a*v+u),mod(a*w+v),w];
              if(d.some(x=>x===10))continue;
              const n=Number(d.join(""));
              if(oracle[n])throw Error("reciprocal duplicate synthesis");
              oracle[n]=1;
             }
            }
            for(let n=0;n<M;n++){
             const d=Array.from(String(n).padStart(5,"0"),Number);
             let yes=false;
             if(d[0]&&d[4]){
              const g=gcd(d,d.slice().reverse());
              hist[g.length]++;
              yes=g.length===3&&roots(g).length===0;
             }else hist[0]++;
             if(Number(yes)!==oracle[n])throw Error("reciprocal member parity "+n);
             if(yes){K++;mask[n>>3]|=1<<(n&7);}
             memberChecks++;
            }
            for(let n=0;n<M;n++){
             if(oracle[n]!==oracle[Number(String(n).padStart(5,"0").split("").reverse().join(""))])throw Error("reciprocal reversal "+n);
             symmetryChecks++;
            }
            return {mask,oracle,hist,qs,K,synthChecks,memberChecks,symmetryChecks};
           }
           const {mask:candidate,oracle,hist,qs,K,synthChecks,memberChecks,symmetryChecks}=reciprocalAudit();
           const M=100000,expectedSha="677da0974e7d5a5f2140a36ff95b31518228d016016bb1c644132799d387a21f";
           if(K!==2452||JSON.stringify(hist)!=="[19000,61788,11294,5888,1058,972]"||
              JSON.stringify(qs)!=="[0,1,5,6,10]"||synthChecks!==5500||
              memberChecks!==M||symmetryChecks!==M||digest(candidate)!==expectedSha)
            throw Error("reciprocal frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)})),bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualAtoms=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualAtoms++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(candidate,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const atoms=part.atoms+newSplits;
           if(newSplits!==50||atoms!==99566||residualAtoms!==362||residualMembers!==796||
              residualMembers-residualAtoms!==M-atoms||splitAtoms!==splitOracle||minErrors!==lossOracle||
              minErrors>Math.min(K,M-K))throw Error("reciprocal residual parity");
           const equalReferences=research101.filter(r=>candidate.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>candidate.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=K>0&&K<M&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
              research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("reciprocal fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"F11 reciprocal polynomial common-factor filtering operator",
            K,hist,qs,synthChecks,memberChecks,symmetryChecks,maskSha256:expectedSha,referenceCount:101,defaultCount:87,
            atoms,residualAtoms,residualMembers,splitAtoms,minErrors,equalReferences,complementReferences,
            priorFingerprintsUnchanged:true,eligibleForPairGate:eligible,
            decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
          }
          /* STATE / 初心符合性审查: 符合. PL5-R1/R2 fixed new operator,
           * full-domain isolated JS gcd vs constructive oracle and independent
           * Python constructive SHA; N1 classical reference; V3/E1 isolated.
           * R3/R4 unmeasured, R5 unchanged. Reuse 2026-12-01 calibration
           * f31fd262f5f47b989a49c40ec4225f1e8c31dba5 and 12-05 index.
           * Earliest full original wording unavailable; scoped cross-area
           * check no verified equivalent, nonexhaustive; no priority claim.
           * main c0e38040ec5f389d6444e64b90e7adc42adfca62, named branch heads
           * b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 and
           * 53425be6a80533c219f097e023209776b3330f24; PR11/13/34 drafts,
           * Issue12 open. Failed runs 48264101682,47980785928,46452788745,
           * 45924172136,45899235175 steps reviewed, roots not rediagnosed.
           * Full repository not run locally; integrated CI pending.
           * No main, frozen data, registry, default, gate or workflow change.
           * Next sole task: compare full dual-platform static output and all
           * CI; proceed to frozen pair gate only with independent contribution.
           */
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Single task: fixed F11 circulant rank-two/DC filtering operator.
           * Fix modulus 11 (smallest prime admitting five distinct fifth roots).
           * Keep iff exactly two of the five spectral coefficients are nonzero,
           * one of them the DC coefficient. No fitted parameters or label search.
           * Hypothesis: nondegenerate, positive residual Boolean loss, neither
           * equal nor complementary to a reference; otherwise retain negative.
           * Classical diagonalization: C=a(P), P^5=I, Vandermonde eigenbasis
           * over F11 since roots 1,3,9,5,4 are distinct. Closest scoped reference:
           * Choi & Hur, Arithmetic Conditions for the Invertibility of Circulant
           * Matrices over Finite Fields, https://arxiv.org/abs/2610.30830 .
           * Their invertibility criterion is not this fixed rank-two membership
           * rule; V4.1_009 Hankel rank and _011 cyclic energy are nearby inventory
           * structures, not assumed distinct without exact mask comparison.
           * Scoped cross-area lookup found no verified equivalent implementation;
           * no mathematical priority claim. Prior archive 8 PR + 1 push CI pass.
           */
          {
           const M=100000,mod=x=>((x%11)+11)%11,roots=[1,3,9,5,4];
           const hist=Array(6).fill(0),candidate=new Uint8Array(M/8),oracle=new Uint8Array(M),synth=new Set();
           let K=0,memberChecks=0,rankChecks=0,synthChecks=0,symmetryChecks=0;
           if(new Set(roots).size!==5||roots.some(r=>mod(r**5)!==1))throw Error("circulant root basis");
           // Independent direct inverse-spectrum construction: a+b*r^i.
           for(const r of roots.slice(1))for(let a=1;a<11;a++)for(let b=1;b<11;b++){
            let p=1,ds=[];for(let i=0;i<5;i++){ds.push(mod(a+b*p));p=mod(p*r);}
            if(ds.every(x=>x<10)){const n=Number(ds.join(""));if(synth.has(n))throw Error("circulant synthesis duplicate");synth.add(n);}
           }
           // Independent rank oracle: fraction-free row elimination in F11.
           function rank(d){
            const A=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>d[(j-i+5)%5]));let k=0;
            for(let j=0;j<5;j++){
             let p=k;while(p<5&&!A[p][j])p++;if(p===5)continue;[A[p],A[k]]=[A[k],A[p]];
             for(let i=k+1;i<5;i++){const a=A[k][j],b=A[i][j];if(b)for(let l=j;l<5;l++)A[i][l]=mod(a*A[i][l]-b*A[k][l]);}k++;
            }return k;
           }
           for(let n=0;n<M;n++){
            const d=Array.from(String(n).padStart(5,"0"),Number);
            const v=roots.map(r=>d.reduceRight((s,x)=>mod(s*r+x),0)),k=v.filter(Boolean).length,yes=k===2&&v[0]!==0;
            const q=rank(d);if(k!==q)throw Error("circulant rank parity "+n);rankChecks++;
            oracle[n]=Number(q===2&&d.reduce((a,b)=>a+b,0)%11!==0);
            if(oracle[n]!==Number(yes)||oracle[n]!==Number(synth.has(n)))throw Error("circulant member parity "+n);
            memberChecks++;synthChecks++;hist[k]++;
            if(yes){K++;candidate[n>>3]|=1<<(n&7);}
           }
           for(let n=0;n<M;n++){
            const s=String(n).padStart(5,"0");
            if(oracle[n]!==oracle[Number(s.slice(1)+s[0])]||oracle[n]!==oracle[Number(s.split("").reverse().join(""))])
             throw Error("circulant symmetry "+n);
            symmetryChecks+=2;
           }
           const expectedSha="9a6bcf440de483ccde3314591edef03d7c6d5fa53277814bf1ec698569e15d7d";
           if(K!==220||synth.size!==220||JSON.stringify(hist)!=="[1,29,610,6270,30960,62130]"||
              digest(candidate)!==expectedSha)throw Error("circulant frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)})),bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualAtoms=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualAtoms++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(candidate,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const atoms=part.atoms+newSplits;
           if(newSplits!==50||atoms!==99566||residualAtoms!==362||residualMembers!==796||
              residualMembers-residualAtoms!==M-atoms||splitAtoms!==splitOracle||minErrors!==lossOracle||
              minErrors>Math.min(K,M-K))throw Error("circulant residual parity");
           const equalReferences=research101.filter(r=>candidate.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>candidate.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=K>0&&K<M&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
              research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("circulant fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",task:"F11 circulant rank-two DC filtering operator",
            K,hist,memberChecks,rankChecks,synthChecks,symmetryChecks,maskSha256:expectedSha,
            referenceCount:101,defaultCount:87,atoms,residualAtoms,residualMembers,splitAtoms,minErrors,
            equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: fixed F11 circulant rank-two DC 101-pair gate.
            * Source 0509fcc498ad22130a68cd380afe7842ee4fee06: eight PR + one push workflows, all 16 jobs passed.
            * Static run 48304754951, jobs 148306089652/148306089920: identical target
            * record; 114 parsed records per platform, only timing fields differed.
            * K=220, splitAtoms=1, minErrors=1, no equal/complement reference.
            * Gate unchanged: nonempty intersection <=100, positive marginals,
            * positive conditional Boolean loss. Unique split witness cross-check.
            * Exact existing helpers: 4096 mask triples, 32768 row/cap
            * checks, 524288 Boolean-function evaluations, 16576
            * single-witness checks passed in isolated JS; adapter syntax checked.
            * Full 101-row integration awaits CI. No historical input or tuning.
            */
           {
            const residual=[];
            for(const g of part.groups){
             const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
             for(const h of halves)if(h.length>1)residual.push(h);
            }
            if(residual.length!==residualAtoms||residual.reduce((s,g)=>s+g.length,0)!==residualMembers)
             throw Error("F11 circulant rank-two DC residual reconstruction");
            const oracleKeep=oracle;
            const fixedCap=100,expected="9a6bcf440de483ccde3314591edef03d7c6d5fa53277814bf1ec698569e15d7d";
            if(!eligible||cap!==fixedCap||K!==220||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==1||minErrors!==1||research101.length!==101)
             throw Error("F11 circulant rank-two DC frozen pair scope");
            const mixed=residual.filter(g=>g.some(n=>oracleKeep[n])&&g.some(n=>!oracleKeep[n]));
            if(mixed.length!==1)throw Error("circulant unique split witness");
            const witness=mixed[0],witnessKept=witness.filter(n=>oracleKeep[n]).length;
            const witnessLoss=Math.min(witnessKept,witness.length-witnessKept);
            if(witnessLoss!==minErrors)throw Error("circulant witness loss");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,M)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<M;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("F11 circulant rank-two DC reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(M,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==M||
                loss!==bit(r.mask,witness[0])*witnessLoss||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("F11 circulant rank-two DC frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("F11 circulant rank-two DC pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"F11 circulant rank-two DC frozen combination gate",
             source:"0509fcc498ad22130a68cd380afe7842ee4fee06",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             witnessSize:witness.length,witnessKept,witnessLoss,witnessReferenceCount:capacityRows.filter(r=>r.minErrors>0).length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; fixed candidate
            * tested by unchanged frozen gate, unique split witness diagnostic.
            * Source V3/N1/E3 static, helper fixtures V1/E1, integration pending.
            * Reused Dec 1 calibration f31fd262f5f47b989a49c40ec4225f1e8c31dba5
            * and Dec 5 index; earliest full wording missing, cross-area dedup
            * nonexhaustive; no new originality claim. Main, named branches,
            * draft PR11/13/34 and Issue12 checked; failed runs 48264101682,
            * 47980785928, 46452788745, 45924172136, 45899235175 reviewed by
            * failed-step metadata, no new root-cause claim.
            * No main, registry, defaults, thresholds, frozen data or workflow
            * changes; no historical coverage or cost evidence; no local full
            * repository run. Next sole task: check complete 101 rows and both
            * platforms, preserve negatives, further entry checks only for passes.
            */

          }
          /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial: new fixed
           * finite-field cyclic operator; isolated JS full-domain rank/member/
           * inverse-synthesis checks and Python synthesis digest agree. V3/E1
           * isolated, N1 scoped classical reference; R3/R4 unmeasured, R5 unchanged.
           * Reuse 2026-12-01 calibration and 2026-12-05 index; earliest full
           * original wording missing; cross-area dedup nonexhaustive.
           * Main, specified branches, drafts PR11/13/34, Issue12 and five
           * prior failed runs checked (failed-step metadata, not new diagnosis).
           * No main, history, registry, default, workflow or threshold changes.
           * Integrated CI pending; no local full repository run, historical
           * coverage or cost claim. Next sole task: compare all dual-platform
           * static records and all CI, only run frozen pair gate if eligible;
           * otherwise retain negatives and return to operator discovery.
           */
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Single task: fixed emergent transposition filtering operator.
           * Digits label the ten lexicographic transpositions of S5.
           * Keep iff the ordered product is a single transposition absent
           * from the input word. No fitted labels or threshold tuning.
           * Hypothesis: nondegenerate, no equal/complement reference,
           * positive residual Boolean loss. Otherwise preserve negative.
           * Classical basis: DLMF 26.13 permutation cycle notation and
           * parity https://dlmf.nist.gov/26.13 ; Denes (1959) minimal
           * transposition factorizations https://real.mtak.hu/200901/ .
           * The latter counts minimal factorizations; this is a fixed
           * nonminimal word membership filter, not a new group theorem.
           * Nearest V410_012 uses landing cycle type (2,3), not absent
           * transposition; exact mask comparison required nonetheless.
           * Scoped source and cross-area lookup not exhaustive.
           * Prior archive 8 PR + 1 push CI passed.
           */
          {
function emergentTranspositionDiscovery(){
 const N=100000, edges=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
 const literal=["01","02","03","04","12","13","14","23","24","34"];
 const maps=literal.map(s=>Array.from({length:5},(_,q)=>q===+s[0]?+s[1]:q===+s[1]?+s[0]:q));
 const candidate=new Uint8Array(N/8),oracle=new Uint8Array(N),hist=[0,0,0];
 let K=0,memberChecks=0,inverseChecks=0,symmetryChecks=0;
 for(let n=0;n<N;n++){
  const ds=Array.from(String(n).padStart(5,"0"),Number),p=[0,1,2,3,4];
  for(const d of ds){const [i,j]=edges[d];[p[i],p[j]]=[p[j],p[i]];}
  const q=Array.from({length:5},(_,x)=>{for(let k=0;k<5;k++)x=maps[Math.floor(n/10**(4-k))%10][x];return x;});
  if(p.some((x,i)=>q[x]!==i))throw Error("emergent transposition inverse parity "+n);
  inverseChecks++;
  const moved=p.map((x,i)=>x!==i?i:-1).filter(x=>x>=0);
  const single=moved.length===2, edge=single?edges.findIndex(([i,j])=>i===moved[0]&&j===moved[1]):-1;
  const keep=single&&!ds.includes(edge);
  // Independent membership oracle: forward action equals one of the unused literal maps.
  oracle[n]=Number(maps.some((m,d)=>!ds.includes(d)&&q.every((v,i)=>v===m[i])));
  if(Number(keep)!==oracle[n])throw Error("emergent transposition member parity "+n);
  memberChecks++;hist[single?(keep?2:1):0]++;
  if(keep){K++;candidate[n>>3]|=1<<(n&7);}
 }
 const rot=edges.map(([a,b])=>{let i=(a+1)%5,j=(b+1)%5;return edges.findIndex(([u,v])=>u===Math.min(i,j)&&v===Math.max(i,j));});
 for(let n=0;n<N;n++){
  const s=String(n).padStart(5,"0"),r=Number(s.split("").reverse().join("")),t=Array.from(s,d=>rot[+d]).reduce((v,d)=>10*v+d,0);
  if(oracle[n]!==oracle[r]||oracle[n]!==oracle[t])throw Error("emergent transposition symmetry "+n);
  symmetryChecks+=2;
 }
 if(hist.reduce((s,v)=>s+v,0)!==N||hist[2]!==K)throw Error("emergent transposition census");
 return {candidate,oracle,K,hist,memberChecks,inverseChecks,symmetryChecks};
}
           const {candidate:c,oracle,...actual}=emergentTranspositionDiscovery();
           const expected={"K":6300,"hist":[79140,14560,6300],"memberChecks":100000,"inverseChecks":100000,"symmetryChecks":200000};
           if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("emergent transposition frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualAtoms=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualAtoms++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(c,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const N=100000,atoms=part.atoms+newSplits;
           if(newSplits!==50||atoms!==99566||residualAtoms!==362||residualMembers!==796||
              residualMembers-residualAtoms!==N-atoms||splitAtoms!==splitOracle||
              minErrors!==lossOracle||minErrors>Math.min(actual.K,N-actual.K))
            throw Error("emergent transposition residual parity");
           const equalReferences=research101.filter(r=>c.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>c.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=actual.K>0&&actual.K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||r.sha!==digest(assetRegistry.get(r.id)))||
              research101.length!==101||hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("emergent transposition fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"emergent transposition filtering operator",...actual,maskSha256:digest(c),
            referenceCount:101,defaultCount:87,atoms,residualAtoms,residualMembers,
            splitAtoms,minErrors,equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the emergent transposition filter.
            * Source 37abc5c9cc84819bd4042c0411c5c89d3ee5bf85: 8 PR + 1 push workflows, 16 jobs, all successful.
            * Static run 48272960008, jobs 148195270972/148195271436: identical target record.
            * Fixed K=6300, splitAtoms=40, minErrors=42, no alias or complement.
            * Gate unchanged: nonempty intersection <=100, both positive marginals,
            * positive conditional Boolean loss. Reuse prior residual partition.
            * Isolated copied gate/envelope tested against exhaustive Boolean functions:
            * 4096 mask triples, 32768 row/cap checks, 524288 function evaluations passed.
            * Single environment; integrated source and full 101 rows still CI pending.
            * No historical input, fitted label, threshold adjustment, or registration.
            */
           {
            const residual=[];
            for(const g of part.groups){
             const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
             for(const h of halves)if(h.length>1)residual.push(h);
            }
            if(residual.length!==residualAtoms||residual.reduce((s,g)=>s+g.length,0)!==residualMembers)
             throw Error("emergent transposition residual reconstruction");
            const K=actual.K,candidate=c,oracleKeep=oracle;
            const fixedCap=100,expected="25c51340286cf27b978a37a0e461196605f348f7cfce4f7f519150a4f370187d";
            if(!eligible||cap!==fixedCap||K!==6300||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==40||minErrors!==42||research101.length!==101)
             throw Error("emergent transposition frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("emergent transposition reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("emergent transposition frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("emergent transposition pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"emergent transposition frozen combination gate",
             source:"37abc5c9cc84819bd4042c0411c5c89d3ee5bf85",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; one fixed candidate
            * screened by existing gate; all positive and negative rows emitted by test.
            * Source V3/N1/E3 static; fixture V1/E1; integration pending.
            * Reused Dec 1 calibration f31fd262f5f47b989a49c40ec4225f1e8c31dba5
            * and Dec 5 index; earliest complete wording missing, cross-area
            * dedup nonexhaustive. No new originality or historical coverage claim.
            * Main, named branches, draft PR11/13/34, Issue12 rechecked.
            * Failed runs 48264101682/47980785928/46452788745/45924172136/45899235175
            * retained; no new historical failure diagnosis.
            * No registry, defaults, gate, main, frozen data or workflow changes.
            * No local full-repo run. Next sole task: verify all 101 rows and
            * dual-platform CI; preserve negatives; further entry tests only for passes.
            */
          }
          /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial. New fixed
           * permutation operator; exhaustive isolated dual implementation and
           * symmetry tests V3/E1; N1 scoped classical comparison, no priority claim.
           * R3/R4 unmeasured; R5 unchanged. Reuse Dec 1 calibration and
           * Dec 5 index; earliest complete original wording unavailable.
           * Cross-area lookup found no verified equivalent, not exhaustive.
           * Main, named branches, draft PR11/13/34 and Issue12 rechecked;
           * failure runs 45358260089/45386515677/45416765482/47980785928 retained.
           * No main, frozen data, registry, defaults, gate or workflow changes.
           * Integrated CI pending, full repository not run locally.
           * Next sole task: verify full dual-platform discovery and all CI;
           * apply unchanged pair gate only if eligible, otherwise preserve negative.
           */
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Single task: fixed adjacent-state reset filtering operator.
           * Five cycle states; each digit is one of ten directed adjacent
           * state-merging maps. Keep iff the five-letter composition has
           * singleton image. No label search, threshold tuning or historical input.
           * Classical basis: M. V. Volkov, Synchronization of finite automata,
           * Russian Math. Surveys 77:5 (2022), Definition 1.1, https://www.mathnet.ru/eng/rm10005
           * (reset word); here the fixed ten-letter alphabet is an engineering
           * construction, not a claim about shortest reset words or mathematical priority.
           * Hypothesis fixed before enumeration: nondegenerate, positive residual
           * Boolean loss, no equal/complement reference. Failure retained.
           * Scoped replay and cross-discussion lookup found no verified same
           * implementation; not exhaustive. Previous archive: nine CI runs success.
           */
          {
function adjacentResetDiscovery(){
 const N=100000, candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),ranks=new Uint8Array(N),hist=Array(6).fill(0);
 // Alphabet d=2*s+b: move s to s-1 if b=0, s+1 if b=1, modulo 5; other states fixed.
 const maps=[[4,1,2,3,4],[1,1,2,3,4],[0,0,2,3,4],[0,2,2,3,4],[0,1,1,3,4],[0,1,3,3,4],[0,1,2,2,4],[0,1,2,4,4],[0,1,2,3,3],[0,1,2,3,0]];
 let K=0,rankChecks=0,prefixChecks=0,earlyStopChecks=0;
 for(let n=0;n<N;n++){
  const digits=Array.from(String(n).padStart(5,"0"),Number);
  let mask=31; const trajectories=[0,1,2,3,4]; let prior=5;
  for(let i=0;i<5;i++){
   const d=digits[i],s=d>>1,t=(s+(d&1?1:4))%5;
   if(mask&(1<<s))mask=(mask&~(1<<s))|(1<<t);
   const e=Math.floor(n/10**(4-i))%10;
   for(let j=0;j<5;j++)trajectories[j]=maps[e][trajectories[j]];
   const k=new Set(trajectories).size;
   const image=Array.from(new Set(trajectories)).reduce((m,q)=>m|(1<<q),0);
   if(mask!==image||k>prior||k<prior-1)throw Error("adjacent reset prefix parity "+n);
   prior=k;prefixChecks++;
  }
  const rank=mask.toString(2).replace(/0/g,"").length;
  if(rank!==new Set(trajectories).size||rank<1||rank>4)throw Error("adjacent reset rank "+n);
  ranks[n]=rank;hist[rank]++;rankChecks++;
  const keep=rank===1;oracleKeep[n]=Number(trajectories.every(q=>q===trajectories[0]));
  if(keep!==Boolean(oracleKeep[n]))throw Error("adjacent reset membership "+n);
  if(keep){candidate[n>>3]|=1<<(n&7);K++;}
  let m=31,k=5,short=false;
  for(let i=0;i<5;i++){
   const d=digits[i],s=d>>1,t=(s+(d&1?1:4))%5;
   if(m&(1<<s)){if(m&(1<<t))k--;m=(m&~(1<<s))|(1<<t);}
   if(k===1){short=true;break;}
   if(k-1>4-i)break;
  }
  if(short!==keep)throw Error("adjacent reset early-stop parity "+n);
  earlyStopChecks++;
 }
 for(let n=0;n<N;n++){
  const ds=Array.from(String(n).padStart(5,"0"),Number);
  const rot=ds.reduce((a,d)=>a*10+(d+2)%10,0);
  const ref=ds.reduce((a,d)=>a*10+2*((5-(d>>1))%5)+1-(d&1),0);
  if(ranks[n]!==ranks[rot]||ranks[n]!==ranks[ref])throw Error("adjacent reset state relabel symmetry "+n);
 }
 if(hist.reduce((a,b)=>a+b,0)!==N||hist[1]!==K)throw Error("adjacent reset census");
 return {candidate,oracleKeep,K,rankChecks,prefixChecks,earlyStopChecks,symmetryChecks:2*N,hist};
}
           const {candidate:c,oracleKeep:oracle,...actual}=adjacentResetDiscovery();
           const expected={"K":2720,"rankChecks":100000,"prefixChecks":500000,"earlyStopChecks":100000,"symmetryChecks":200000,"hist":[0,2720,47840,46880,2560,0]};
           if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("adjacent reset frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualCount=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualCount++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(c,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const atoms=part.atoms+newSplits,N=100000;
           if(newSplits!==50||atoms!==99566||residualCount!==362||residualMembers!==796||
              residualMembers-residualCount!==N-atoms||splitAtoms!==splitOracle||
              minErrors!==lossOracle||minErrors>Math.min(actual.K,N-actual.K))
            throw Error("adjacent reset residual parity");
           const equalReferences=research101.filter(r=>c.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>c.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=actual.K>0&&actual.K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
             r.sha!==digest(assetRegistry.get(r.id)))||research101.length!==101||
             hardRules.length!==87||scoreActual.namedRules!==87)throw Error("adjacent reset fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"adjacent-state reset filtering operator",...actual,maskSha256:digest(c),
            referenceCount:101,defaultCount:87,atoms,residualAtoms:residualCount,residualMembers,
            splitAtoms,minErrors,equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the adjacent-state reset filter.
            * Source d855f640fb544a249e0c774808686e67e4c17754; 9 successful workflows, 16 successful jobs.
            * Run 48238640817: Windows/Ubuntu full target records identical.
            * Fixed K=2720, 20 split atoms, minimum Boolean loss 20; no equal/complement.
            * Unchanged gate: nonempty intersection <=100, both positive marginals,
            * positive conditional Boolean loss. Reuse existing partition and tested
            * gate implementation; no new threshold, label search or historical input.
            * Isolated gate oracle: 4096 four-element mask triples, 32768 row/cap checks,
            * 524288 Boolean-function evaluations, all passed (single environment).
            * Full new integration pending.
            */
           {
            const residual=[];
            for(const g of part.groups){
             const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
             for(const h of halves)if(h.length>1)residual.push(h);
            }
            if(residual.length!==residualCount||residual.reduce((s,g)=>s+g.length,0)!==residualMembers)
             throw Error("adjacent reset residual reconstruction");
            const K=actual.K,candidate=c,oracleKeep=oracle;
            const fixedCap=100,expected="784aa5fa903abe06fcec2837c3e4cf81da4d586ad2aac36265ccafac84e063a6";
            if(!eligible||cap!==fixedCap||K!==2720||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==20||minErrors!==20||research101.length!==101)
             throw Error("adjacent reset frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("adjacent reset reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("adjacent reset frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("adjacent reset pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"adjacent-state reset frozen combination gate",
             source:"d855f640fb544a249e0c774808686e67e4c17754",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; fixed gate applied
            * to one new filter, no threshold change; all 101 rows and negative
            * outcomes emitted. Source V3/N1/E3 static; new integration pending.
            * Reuse Dec 1 baseline f31fd262f5f47b989a49c40ec4225f1e8c31dba5
            * and Dec 5 index; earliest complete wording missing, cross-area
            * dedup nonexhaustive; no mathematical priority claim. R3/R4 unmeasured.
            * Main, specified branches, draft PR11/13/34 and Issue12 rechecked.
            * Four failed runs 45358260089/45386515677/45416765482/47980785928
            * retained; no new root-cause claim. No registry, defaults, gate,
            * main, frozen data or workflow changes. No local full-repo run.
            * Next sole task: verify all 101 rows and dual-platform CI;
            * preserve negatives; remaining entry checks only for gate passes.
            */
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, R3/R4 unmeasured,
            * R5 unchanged. Reuse Dec 1 calibration and Dec 5 index; earliest
            * complete original wording missing. V3 isolated implementations,
            * N1 scoped classical reference, E1 static only. No external review.
            * Source 45a14dc23b3c8a57d202db8f6c0d22b848eb02a7: 8 PR+1 push success.
            * Main, named branches, PR11/13/34, Issue12 checked, failure lineage retained.
            * No main, frozen data, registry, defaults, gates or workflow changes.
            * No local full-repository run, no new historical coverage or cost claim.
            * Next sole task: verify exact dual-platform output and all CI;
            * only positive residual loss and no alias/complement enters frozen gate.
            */
          }
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Single task: fixed cyclic bipartite board permanent prime-count filter.
           * Each digit indexes the lexicographic 2-subsets of {0,1,2,3,4}.
           * Row i forbids the two indexed columns shifted by i modulo 5.
           * Keep iff the exact count of perfect matchings is prime. No label
           * search or candidate-count tuning; no historical inputs.
           * Classical background: H. J. Ryser, Combinatorial Mathematics
           * (1963), chapter 5 systems of distinct representatives; standard
           * permanent definition. https://mathworld.wolfram.com/Permanent.html
           * Compare V410_008: two disjoint edges on a five-cycle of digit
           * gaps, not perfect matchings on a 5x5 position-indexed board.
           * Hypothesis: nondegenerate, positive residual Boolean loss, no
           * equal/complement reference. Any failure is retained, no entry.
           * Scoped inventory and cross-area lookup yielded no verifiable
           * same-rule implementation; not exhaustive; no priority claim.
           * Previous archive ea78af15942ee6672e35d0c2469f99043abe4def: 8 PR and 1 push runs successful.
           */
          {
function cyclicBoardPermanentDiscovery(){
 const N=100000, candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),counts=new Uint8Array(N),hist=Array(121).fill(0);
 // Digit indexes lexicographic omitted pair. Row i shifts both omitted columns by i modulo 5.
 const pairs=[];for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)pairs.push([a,b]);
 const rowMasks=Array.from({length:5},(_,i)=>pairs.map(([a,b])=>31^((1<<((a+i)%5))|(1<<((b+i)%5)))));
 const pop=Array.from({length:32},(_,m)=>m.toString(2).replace(/0/g,"").length);
 function dp(d){const v=new Uint16Array(32);v[0]=1;
  for(let m=0;m<31;m++){const row=pop[m],allowed=rowMasks[row][d[row]]&~m;for(let j=0;j<5;j++)if(allowed&(1<<j))v[m|(1<<j)]+=v[m];}return v[31];}
 // Independent oracle: explicit omitted pairs and direct enumeration of all 120 permutations.
 const omitted=["01","02","03","04","12","13","14","23","24","34"],perms=[];
 function build(p){if(p.length===5){perms.push(p);return;}for(let j=0;j<5;j++)if(!p.includes(j))build([...p,j]);}build([]);
 if(perms.length!==120||new Set(perms.map(p=>p.join(""))).size!==120||pairs.length!==10||rowMasks.some(row=>new Set(row).size!==10||row.some(m=>pop[m]!==3)))throw Error("cyclic board census");
 function oracle(d){let k=0;for(const p of perms){let ok=true;for(let i=0;i<5;i++)if(omitted[d[i]].includes(String((p[i]-i+5)%5))){ok=false;break;}if(ok)k++;}return k;}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;}
 const primes=new Set([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113]);
 let K=0;
 for(let n=0;n<N;n++){const d=Array.from(String(n).padStart(5,"0"),Number),e=Array.from({length:5},(_,i)=>Math.floor(n/10**(4-i))%10);
  const a=dp(d),b=oracle(e);if(a!==b||a<0||a>120||prime(a)!==primes.has(b))throw Error("cyclic board count/member parity "+n);
  counts[n]=a;hist[a]++;oracleKeep[n]=Number(primes.has(b));if(prime(a)){candidate[n>>3]|=1<<(n&7);K++;}
 }
 for(let n=0;n<N;n++){const rot=(n%10000)*10+Math.floor(n/10000);if(counts[n]!==counts[rot]||((candidate[n>>3]>>(n&7))&1)!==oracleKeep[n])throw Error("cyclic board rotation/member parity");}
 if(hist.reduce((a,b)=>a+b,0)!==N||hist.reduce((a,b,i)=>a+(primes.has(i)?b:0),0)!==K)throw Error("cyclic board histogram");
 return {candidate,oracleKeep,K,memberChecks:N,rotationChecks:N,permutationCount:perms.length,observedCounts:hist.map((k,i)=>[i,k]).filter(x=>x[1]>0),emptyCounts:hist.map((k,i)=>[i,k]).filter(x=>x[1]===0).map(x=>x[0])};
}
           const t=cyclicBoardPermanentDiscovery(),{candidate:c,oracleKeep:oracle,...actual}=t;
           const expected={"K":15840,"memberChecks":100000,"rotationChecks":100000,"permutationCount":120,"observedCounts":[[0,5260],[6,5400],[8,27000],[9,3600],[10,19800],[11,14400],[12,23100],[13,1440]],"emptyCounts":[1,2,3,4,5,7,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120]};
           if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("cyclic board frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualCount=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualCount++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(c,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const atoms=part.atoms+newSplits;
           if(newSplits!==50||atoms!==99566||residualCount!==362||residualMembers!==796||
              residualMembers-residualCount!==N-atoms||N!==100000||
              splitAtoms!==splitOracle||minErrors!==lossOracle||minErrors>Math.min(t.K,N-t.K))
            throw Error("cyclic board residual parity");
           const equalReferences=research101.filter(r=>c.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>c.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=t.K>0&&t.K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
             r.sha!==digest(assetRegistry.get(r.id)))||research101.length!==101||
             hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("cyclic board fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"cyclic bipartite board permanent prime-count filtering operator",...actual,maskSha256:digest(c),
            referenceCount:101,defaultCount:87,atoms,residualAtoms:residualCount,residualMembers,
            splitAtoms,minErrors,equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the cyclic bipartite board permanent prime-count filter.
            * Source 32a56f5d35601b21130a05036bb53ab031ab2f37; 9 successful workflows, 16 successful jobs.
            * Run 48214879873: Windows/Ubuntu full target records identical.
            * Fixed K=15840, 92 split atoms, minimum Boolean loss 95; no equal/complement.
            * Unchanged gate: nonempty intersection <=100, both positive marginals,
            * positive conditional Boolean loss. Reuse existing partition and tested
            * gate implementation; no new threshold, label search or historical input.
            * Full new integration pending.
            */
           {
            const residual=[];
            for(const g of part.groups){
             const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
             for(const h of halves)if(h.length>1)residual.push(h);
            }
            if(residual.length!==residualCount||residual.reduce((s,g)=>s+g.length,0)!==residualMembers)
             throw Error("cyclic board permanent residual reconstruction");
            const K=t.K,candidate=c,oracleKeep=oracle;
            const fixedCap=100,expected="016513a7a29e69ac908d8f57c3e415dabbad3d40021a14f68f9f66e558310678";
            if(!eligible||cap!==fixedCap||K!==15840||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==92||minErrors!==95||research101.length!==101)
             throw Error("cyclic board permanent frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("cyclic board permanent reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("cyclic board permanent frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("cyclic board permanent pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"cyclic bipartite board permanent prime-count frozen combination gate",
             source:"32a56f5d35601b21130a05036bb53ab031ab2f37",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; fixed gate applied
            * to one new filter, no threshold change; all 101 rows and negative
            * outcomes emitted. Source V3/N1/E3 static; new integration pending.
            * Reuse Dec 1 baseline f31fd262f5f47b989a49c40ec4225f1e8c31dba5
            * and Dec 5 index; earliest complete wording missing, cross-area
            * dedup nonexhaustive; no mathematical priority claim. R3/R4 unmeasured.
            * Main, specified branches, draft PR11/13/34 and Issue12 rechecked.
            * Four failed runs 45358260089/45386515677/45416765482/47980785928
            * retained; no new root-cause claim. No registry, defaults, gate,
            * main, frozen data or workflow changes. No local full-repo run.
            * Next sole task: verify all 101 rows and dual-platform CI;
            * preserve negatives; remaining entry checks only for gate passes.
            */
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial, R3/R4 unmeasured,
            * R5 unchanged. Reuse Dec 1 calibration and Dec 5 index, earliest
            * complete original wording missing. V3 isolated independent DP and
            * permutation enumeration, N1 scoped classical reference, E1 static.
            * Cross-area dedup nonexhaustive; no mathematical priority claim.
            * No registry, defaults, gate, workflows, main or frozen data change.
            * No local full-repository execution; integration CI pending.
            * Next sole task: verify exact dual-platform records and all CI;
            * apply unchanged frozen pair gate only if eligible.
            */
          }
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Sole task: fixed Euler continuant square filtering operator.
           * For a_i=d_i+1, C_0=1,C_1=a_1,C_j=a_j C_(j-1)+C_(j-2).
           * Keep iff C_5 is a positive perfect square. Fixed transform and
           * predicate before domain execution; no threshold or label search.
           * Classical identity: Euler continuants, Fairon and Fernandez,
           * section 1.1, recurrence (1.1), original Euler work cited there:
           * https://publications.uni.lu/bitstream/10993/53993/1/euler-continuants-in-noncommutative-quasi-poisson-geometry%20%281%29.pdf
           * Independent oracle enumerates all eight matchings on a five-path.
           * Hypothesis: nondegenerate, no equal/complement reference,
           * positive residual Boolean loss. Any failure preserved; no entry.
           * Prior head 4ee80b2a22b2f0ebfaa4dabf31ea710fa970ee3f: 9/9 CI.
           * Scoped inventory text check: no continuant/continued fraction
           * rule found; not exhaustive, no mathematical priority claim.
           */
          {
           function continuantSquareDiscovery(){
 const N=100000,candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N);
 const max=104030,squares=new Set(),hist=new Map();
 for(let i=1;i*i<=max;i++)squares.add(i*i);
 function recurrence(a){let p=0,q=1;for(const x of a){const r=x*q+p;p=q;q=r;}return q;}
 const matchings=[];
 for(let m=0;m<16;m++)if((m&(m<<1))===0){let covered=0;for(let j=0;j<4;j++)if(m&(1<<j))covered|=3<<j;matchings.push(covered);}
 if(matchings.length!==8||new Set(matchings).size!==8)throw Error("continuant matching census");
 function oracle(a){let s=0;for(const m of matchings){let p=1;for(let j=0;j<5;j++)if(!(m&(1<<j)))p*=a[j];s+=p;}return s;}
 if(recurrence([1,1,1,1,1])!==8||oracle([10,10,10,10,10])!==max)throw Error("continuant boundary");
 let K=0,min=max,upper=0;
 for(let n=0;n<N;n++){
  const a=Array.from(String(n).padStart(5,"0"),x=>Number(x)+1);
  const b=Array.from({length:5},(_,i)=>1+Math.floor(n/10**(4-i))%10);
  const v=recurrence(a),w=oracle(b);
  if(v!==w||v<1||v>max||!Number.isSafeInteger(v))throw Error("continuant count parity");
  min=Math.min(min,v);upper=Math.max(upper,v);
  const root=Math.floor(Math.sqrt(v)),keep=root*root===v,other=squares.has(w);
  if(keep!==other)throw Error("continuant square parity");
  oracleKeep[n]=Number(other);
  if(keep){candidate[n>>3]|=1<<(n&7);K++;hist.set(v,(hist.get(v)||0)+1);}
 }
 for(let n=0;n<N;n++){
  const r=Number(String(n).padStart(5,"0").split("").reverse().join(""));
  const bit=k=>(candidate[k>>3]>>(k&7))&1;
  if(bit(n)!==oracleKeep[n]||bit(n)!==bit(r))throw Error("continuant member/reversal parity");
 }
 const observed=[...hist].sort((a,b)=>a[0]-b[0]);
 if(observed.reduce((s,x)=>s+x[1],0)!==K||min!==8||upper!==max)throw Error("continuant census");
 return {candidate,oracleKeep,K,min,upper,memberChecks:N,reversalChecks:N,matchingCount:matchings.length,observedSquareCounts:observed,emptySquareLabels:[...squares].filter(v=>!hist.has(v))};
}
           const t=continuantSquareDiscovery(),{candidate:c,oracleKeep:oracle,...actual}=t;
           const expected={"K":1422,"min":8,"upper":104030,"memberChecks":100000,"reversalChecks":100000,"matchingCount":8,"observedSquareCounts":[[16,1],[25,6],[36,5],[49,16],[64,10],[81,24],[100,16],[121,34],[144,11],[169,48],[196,20],[225,25],[256,22],[289,46],[324,24],[361,54],[400,17],[441,35],[484,30],[529,38],[576,18],[625,40],[676,18],[729,28],[784,18],[841,46],[900,12],[961,36],[1024,18],[1089,24],[1156,18],[1225,20],[1296,16],[1369,30],[1444,18],[1521,14],[1600,14],[1681,30],[1764,8],[1849,36],[1936,16],[2025,11],[2116,30],[2209,20],[2304,4],[2401,22],[2500,12],[2601,16],[2704,8],[2809,14],[2916,8],[3025,20],[3136,2],[3249,16],[3364,12],[3481,6],[3600,4],[3721,8],[3844,4],[3969,2],[4096,18],[4225,8],[4356,4],[4489,4],[4624,10],[4761,2],[4900,6],[5041,8],[5184,8],[5329,14],[5476,6],[5625,4],[5776,4],[5929,2],[6084,2],[6241,4],[6400,3],[6561,4],[6724,4],[6889,6],[7056,2],[7225,12],[7569,2],[7744,14],[7921,4],[8281,8],[8464,2],[8836,4],[9025,4],[9216,2],[9409,2],[10000,2],[10201,2],[10404,2],[10609,4],[11449,4],[11664,2],[11881,2],[12321,2],[12544,6],[12769,2],[13225,4],[13456,2],[16384,2],[16900,4],[17161,2],[17424,2],[20736,2],[21025,2],[21904,2],[22201,2],[24025,2],[24649,2],[25600,2],[27556,2],[27889,2],[33856,2],[38416,2]],"emptySquareLabels":[1,4,9,7396,8100,8649,9604,9801,10816,11025,11236,12100,12996,13689,13924,14161,14400,14641,14884,15129,15376,15625,15876,16129,16641,17689,17956,18225,18496,18769,19044,19321,19600,19881,20164,20449,21316,21609,22500,22801,23104,23409,23716,24336,24964,25281,25921,26244,26569,26896,27225,28224,28561,28900,29241,29584,29929,30276,30625,30976,31329,31684,32041,32400,32761,33124,33489,34225,34596,34969,35344,35721,36100,36481,36864,37249,37636,38025,38809,39204,39601,40000,40401,40804,41209,41616,42025,42436,42849,43264,43681,44100,44521,44944,45369,45796,46225,46656,47089,47524,47961,48400,48841,49284,49729,50176,50625,51076,51529,51984,52441,52900,53361,53824,54289,54756,55225,55696,56169,56644,57121,57600,58081,58564,59049,59536,60025,60516,61009,61504,62001,62500,63001,63504,64009,64516,65025,65536,66049,66564,67081,67600,68121,68644,69169,69696,70225,70756,71289,71824,72361,72900,73441,73984,74529,75076,75625,76176,76729,77284,77841,78400,78961,79524,80089,80656,81225,81796,82369,82944,83521,84100,84681,85264,85849,86436,87025,87616,88209,88804,89401,90000,90601,91204,91809,92416,93025,93636,94249,94864,95481,96100,96721,97344,97969,98596,99225,99856,100489,101124,101761,102400,103041,103684]};
           if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("continuant frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           let newSplits=0,residualCount=0,residualMembers=0,splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1){
             residualCount++;residualMembers+=h.length;
             let yes=0,other=0;for(const n of h){yes+=bit(c,n);other+=oracle[n];}
             splitAtoms+=Number(yes>0&&yes<h.length);minErrors+=Math.min(yes,h.length-yes);
             splitOracle+=Number(other>0&&other<h.length);lossOracle+=Math.min(other,h.length-other);
            }
           }
           const atoms=part.atoms+newSplits;
           if(newSplits!==50||atoms!==99566||residualCount!==362||residualMembers!==796||
              residualMembers-residualCount!==N-atoms||N!==100000||
              splitAtoms!==splitOracle||minErrors!==lossOracle||minErrors>Math.min(t.K,N-t.K))
            throw Error("continuant residual parity");
           const equalReferences=research101.filter(r=>c.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>c.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=t.K>0&&t.K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
             r.sha!==digest(assetRegistry.get(r.id)))||research101.length!==101||
             hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("continuant fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"Euler continuant square filtering operator",...actual,maskSha256:digest(c),
            referenceCount:101,defaultCount:87,atoms,residualAtoms:residualCount,residualMembers,
            splitAtoms,minErrors,equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the Euler continuant square filter.
            * Source f01530041ac7c0f421e741a95f8680f37c0bd4cf; 9 successful workflows, 16 successful jobs.
            * Run 48189526784: Windows/Ubuntu full target records identical.
            * Fixed K=1422, 8 split atoms, minimum Boolean loss 8; no equal/complement.
            * Unchanged gate: nonempty intersection <=100, both positive marginals,
            * positive conditional Boolean loss. Reuse existing partition and tested
            * gate implementation; no new threshold, label search or historical input.
            * Full new integration pending.
            */
           {
            const residual=[];
            for(const g of part.groups){
             const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
             for(const h of halves)if(h.length>1)residual.push(h);
            }
            if(residual.length!==residualCount||residual.reduce((s,g)=>s+g.length,0)!==residualMembers)
             throw Error("continuant square residual reconstruction");
            const K=t.K,candidate=c,oracleKeep=oracle;
            const fixedCap=100,expected="e94d92b9f5efdfddf8950f2b35885f761d65a96c81c68c32a8bef848d7f8bdb4";
            if(!eligible||cap!==fixedCap||K!==1422||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==8||minErrors!==8||research101.length!==101)
             throw Error("continuant square frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("continuant square reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("continuant square frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("continuant square pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"continuant square count frozen combination gate",
             source:"f01530041ac7c0f421e741a95f8680f37c0bd4cf",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial: apply existing
            * frozen combination gate to one fixed new operator; all 101 rows
            * emitted including negatives; independent scalar and capacity checks.
            * Source V3/N1/E3 static, new full integration pending; no new math priority claim.
            * Reuse December 1 calibration f31fd262f5f47b989a49c40ec4225f1e8c31dba5
            * and December 5 index; earliest complete original wording remains missing,
            * cross-area dedup nonexhaustive. R3/R4 unmeasured, R5 unchanged.
            * Main, specified branches, draft PR11/13/34 and Issue12 rechecked;
            * four prior failed runs 45358260089/45386515677/45416765482/47980785928 retained.
            * No main, historical data, registry, defaults, thresholds or workflow changes.
            * No local full-repo run or newly measured cost/historical coverage.
            * Next sole task: verify all 101 rows and dual-platform CI, retain
            * negative rows, apply remaining entry checks only for frozen gate passes.
            */
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial: new fixed
            * mathematical operator, isolated recurrence/matching parity
            * on all 100000 members, exact reversal check; integrated CI
            * pending. V3 isolated, N1 scoped classical basis, E1 static.
            * R3/R4 unmeasured, R5 unchanged. Reuse December 1 calibration
            * f31fd262f5f47b989a49c40ec4225f1e8c31dba5 and December 5 index;
            * earliest complete original wording remains unavailable.
            * Main and named branches, PR11/13/34 drafts, Issue12 and four
            * prior failure runs rechecked. No main, frozen data, registry,
            * defaults, gates or workflow changes; no local full-repo run.
            * No historical coverage, cost advantage or priority claim.
            * Next sole task: compare dual-platform static output and all
            * CI; only if eligible apply frozen pair gate, else retain negative.
            */
          }
          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Sole task: fixed prime spanning-tree count filtering operator.
           * Graph on five positions, edge iff |di-dj| <= |i-j|. Keep iff
           * the number of spanning trees is prime. No label/size tuning.
           * Classical theorem: Kirchhoff matrix-tree, 1847; proof in
           * https://people.orie.cornell.edu/dpw/orie6334/lecture8.pdf
           * and independent Pruefer enumeration. Not mathematical priority.
           * Hypothesis: nonconstant mask, no equal/complement reference,
           * positive residual Boolean loss. Failure retained, no registration.
           * Even a pass requires frozen combination gate and remaining tests.
           * Source: 5bb47f881c8c3e2a2078046cab82c4333273be69; eight PR and one push CI successful.
           * Scope: static domain only; 101 reference and 87 default configurations.
           * Scoped bridge/history search: degree-sequence realization counts
           * differ from spanning-tree counts of this fixed positional graph;
           * no verified same semantic rule found. Not exhaustive.
           * Original basis: 2026-11-01 V2.4 intersection/overlap record,
           * 2026-11-26 graph-structure authorization, 2026-11-30 filtering
           * boundary, 2026-12-01 calibration and 2026-12-05 index.
           * Earliest complete original wording remains unavailable.
           */
          {
           function graphTreePrimeDiscovery(){
            const edges=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push([i,j]);
            const edgeBit=(a,b)=>1<<edges.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b));
            // Determinants of exact integer Laplacian cofactors; all intermediates small.
            function det(A){
             if(!A.length)return 1;
             let v=0;for(let j=0;j<A.length;j++)v+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));
             return v;
            }
            function countDet(g){
             const L=Array.from({length:5},()=>Array(5).fill(0));
             edges.forEach(([i,j],k)=>{if(g&(1<<k)){L[i][i]++;L[j][j]++;L[i][j]--;L[j][i]--;}});
             return det(L.slice(0,4).map(r=>r.slice(0,4)));
            }
            // Independent oracle: all labeled trees from the 125 length-three Pruefer words.
            const trees=[];
            for(let w=0;w<125;w++){
             const seq=[Math.floor(w/25),Math.floor(w/5)%5,w%5],degree=Array(5).fill(1);
             for(const p of seq)degree[p]++;
             let g=0;
             for(const p of seq){const leaf=degree.indexOf(1);g|=edgeBit(leaf,p);degree[leaf]--;degree[p]--;}
             const last=degree.map((d,i)=>d===1?i:-1).filter(i=>i>=0);
             if(last.length!==2)throw Error("tree decode");
             g|=edgeBit(last[0],last[1]);trees.push(g);
            }
            if(new Set(trees).size!==125)throw Error("tree oracle uniqueness");
            const countOracle=g=>trees.reduce((s,t)=>s+Number((g&t)===t),0);
            const aTable=[],bTable=[];
            for(let g=0;g<1024;g++){
             const a=countDet(g),b=countOracle(g);
             if(a!==b||!Number.isInteger(a)||a<0||a>125)throw Error("tree graph parity");
             aTable.push(a);bTable.push(b);
            }
            const path=edgeBit(0,1)|edgeBit(1,2)|edgeBit(2,3)|edgeBit(3,4);
            if(aTable[0]!==0||aTable[1023]!==125||aTable[path]!==1||aTable[path|edgeBit(0,4)]!==5)throw Error("tree boundary");
            const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};
            const sieve=Array(126).fill(true);sieve[0]=sieve[1]=false;
            for(let p=2;p<=125;p++)if(sieve[p])for(let j=p+p;j<=125;j+=p)sieve[j]=false;
            const N=100000,candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N),hist=Array(126).fill(0),graphs=new Set();
            let K=0;
            for(let n=0;n<N;n++){
             const d=Array.from(String(n).padStart(5,"0"),Number);
             let a=0,b=0;
             edges.forEach(([i,j],k)=>{
              if(Math.abs(d[i]-d[j])<=j-i)a|=1<<k;
              if(d[j]-j<=d[i]-i&&d[j]+j>=d[i]+i)b|=1<<k;
             });
             if(a!==b||aTable[a]!==bTable[b])throw Error("tree member count parity");
             graphs.add(a);hist[aTable[a]]++;
             const keep=prime(aTable[a]),other=sieve[bTable[b]];
             if(keep!==other)throw Error("tree prime parity");
             oracleKeep[n]=Number(other);
             if(keep){candidate[n>>3]|=1<<(n&7);K++;}
            }
            for(let n=0;n<N;n++){
             const rev=Number(String(n).padStart(5,"0").split("").reverse().join(""));
             const bit=k=>(candidate[k>>3]>>(k&7))&1;
             if(bit(n)!==oracleKeep[n]||bit(n)!==bit(99999-n)||bit(n)!==bit(rev))throw Error("tree member symmetry");
            }
            if(hist.reduce((s,x)=>s+x,0)!==N)throw Error("tree count census");
            return {candidate,oracleKeep,K,graphPatterns:graphs.size,graphChecks:1024,memberChecks:N,symmetryChecks:2*N,treeCountHistogram:hist.map((v,i)=>[i,v]).filter(x=>x[1]),emptyLabels:hist.map((v,i)=>v?null:i).filter(x=>x!==null)};
           }
           const t=graphTreePrimeDiscovery(),c=t.candidate,oracle=t.oracleKeep;
           const expected={"K":9900,"graphPatterns":353,"graphChecks":1024,"memberChecks":100000,"symmetryChecks":200000,"treeCountHistogram":[[0,69492],[1,5680],[3,9044],[4,780],[8,4800],[9,812],[11,856],[16,2032],[20,144],[21,1580],[24,368],[40,2122],[45,370],[75,1256],[125,664]],"emptyLabels":[2,5,6,7,10,12,13,14,15,17,18,19,22,23,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,41,42,43,44,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124]};
           const {candidate:_c,oracleKeep:_o,...actual}=t;
           if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("tree static frozen census");
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           const residual=[];let newSplits=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1)residual.push(h);
           }
           const atoms=part.atoms+newSplits,residualMembers=residual.reduce((s,g)=>s+g.length,0);
           if(newSplits!==50||residualMembers-residual.length!==N-atoms||N!==100000)
            throw Error("tree reference refinement");
           let splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of residual){
            let a=0,b=0;for(const n of g){a+=bit(c,n);b+=oracle[n];}
            splitAtoms+=Number(a>0&&a<g.length);minErrors+=Math.min(a,g.length-a);
            splitOracle+=Number(b>0&&b<g.length);lossOracle+=Math.min(b,g.length-b);
           }
           if(splitAtoms!==splitOracle||minErrors!==lossOracle||minErrors>Math.min(t.K,N-t.K))
            throw Error("tree residual parity");
           const equalReferences=research101.filter(r=>c.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>c.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=t.K>0&&t.K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
             r.sha!==digest(assetRegistry.get(r.id)))||research101.length!==101||
             hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("tree fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"prime spanning-tree count filtering operator",...actual,maskSha256:digest(c),
            referenceCount:101,defaultCount:87,atoms,residualAtoms:residual.length,residualMembers,
            splitAtoms,minErrors,equalReferences,complementReferences,priorFingerprintsUnchanged:true,
            eligibleForPairGate:eligible,decision:eligible?"static discovery only; frozen pair gate after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the fixed prime spanning-tree filter.
            * Source 8a25a9e72763105fe2a507940742450a9dd12a28, nine successful workflows,
            * 16 successful jobs; run 48157750630 dual-platform static records identical.
            * Fixed K=9900, 90 split atoms, minimum Boolean loss 94; no equal/complement reference.
            * Frozen gate unchanged: strict nonempty intersection <=100, both positive marginals,
            * positive conditional Boolean loss. Reuse residual partition, no new signature map.
            * Internal exhaustive toy oracle: 4096 configurations, 32768 rows, 4320 passes;
            * independent enumeration of all 16 Boolean functions per reference.
            * Full integration pending. No registration or historical input.
            */
           {
            const K=t.K,candidate=c,oracleKeep=oracle;
            const fixedCap=100,expected="0d416186731df74a188e32be870d113fc2a83235bb2d73d13e8950224fc7c4d8";
            if(!eligible||cap!==fixedCap||K!==9900||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==90||minErrors!==94||research101.length!==101)
             throw Error("prime spanning-tree frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("prime spanning-tree reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("prime spanning-tree frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("prime spanning-tree pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"prime spanning-tree count frozen combination gate",
             source:"8a25a9e72763105fe2a507940742450a9dd12a28",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial.
            * Reuse calibration f31fd262f5f47b989a49c40ec4225f1e8c31dba5 and 12-05 index.
            * Earliest complete original wording missing; cross-area dedup not exhaustive.
            * N1 inherited classical basis, source V3/E3 static, new toy V1/E1 only.
            * R3/R4 unmeasured, R5 unchanged; no new cost or historical coverage evidence.
            * Main, specified branches, draft PR11/13/34 and Issue12 checked;
            * failure runs 45358260089/45386515677/45416765482/47980785928 rechecked.
            * No main, historical data, registry, defaults, thresholds or workflow changes.
            * Full repository not run locally; new integration CI pending.
            * Next sole task: compare all 101 rows and CI on both platforms; retain all
            * negatives; apply remaining entry checks only to a frozen gate pass.
            */
           /* STATE / 初心符合性审查: 符合.
            * R1/R2 partial: exact new fixed positional graph operator, all
            * 1024 graph masks and 100000 members checked by two methods.
            * R3/R4 unmeasured; R5 unchanged. V3 isolated, N1 scoped, E1 static.
            * Three prior timeout/failure runs 45358260089/45386515677/45416765482
            * rechecked as failed; previous 101 negative rows retained.
            * Main and specified branch heads unchanged, PR11/13/34 draft,
            * Issue12 open. No main, history, registry, default, gate or workflow
            * changes. No full local repository run or cost/coverage claim.
            * Next sole task: verify exact dual-platform output and all CI;
            * frozen pair gate only if eligible, otherwise retain negatives.
            */
          }

          /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
           * Sole task: fixed bounded monotone integer-sequence count square filter.
           * For d, count 0<=x0<=...<=x4<=9 with xi<=di. Keep iff count is a
           * positive square, including 1. No label/size tuning or historical input.
           * Classical bounded partition/lattice path counting: NIST DLMF 26.9;
           * https://www2.math.upenn.edu/~pemantle/papers/incr.pdf (Kreweras
           * bounded sequence enumeration, p.2); no mathematical novelty claim.
           * Hypothesis: nondegenerate mask, no equal/complement reference and
           * positive residual loss against all 101 existing masks. Otherwise
           * archive negative; no registration. Even if passed, frozen pair gate
           * and remaining checks are necessary.
           * Source acceptance 08862e72b12dab219c7dc92008cf9b657fdc6724,
           * 9/9 workflows passed. Scoped repository/history inventory finds
           * no verified same rule, not an exhaustive novelty search.
           */
          {
           const snapshot=research101.map(r=>({id:r.id,sha:digest(r.mask)}));
           const countDP=d=>{
            let a=Array(10).fill(0);a[0]=1;
            for(const cap of d){let s=0;a=a.map((v,i)=>{s+=v;return i<=cap?s:0;});}
            return a.reduce((s,v)=>s+v,0);
           };
           // Any nondecreasing sequence bounded by d is bounded by its suffix
           // minima and conversely. Cache exact recursive enumeration by shape.
           const memo=new Map();
           const countOracle=d=>{
            const b=d.slice();for(let i=3;i>=0;i--)b[i]=Math.min(b[i],b[i+1]);
            const key=b.join("");
            if(!memo.has(key)){
             let count=0;
             function visit(i,lo){if(i===5){count++;return;}
              for(let x=lo;x<=b[i];x++)visit(i+1,x);}
             visit(0,0);memo.set(key,count);
            }
            return memo.get(key);
           };
           const hist=Array(2003).fill(0),squares=Array.from({length:44},(_,i)=>(i+1)**2),
            squareSet=new Set(squares),candidate=new Uint8Array(N/8),oracleKeep=new Uint8Array(N);
           let K=0,checks=0;
           for(let n=0;n<N;n++){
            const d=Array.from(String(n).padStart(5,"0"),Number),a=countDP(d),b=countOracle(d);
            if(a!==b||!Number.isInteger(a)||a<1||a>2002)throw Error("bounded monotone count parity");
            hist[a]++;
            const keep=squareSet.has(a),independent=Number.isInteger(Math.sqrt(b));
            if(keep!==independent)throw Error("bounded monotone square parity");
            oracleKeep[n]=Number(independent);
            if(keep){candidate[n>>3]|=1<<(n&7);K++;}
            checks++;
           }
           const squareCounts=squares.map(k=>[k,hist[k]]);
           const frozenSquareCounts=[[1,10000],[4,1810],[9,1361],[16,969],[25,395],[36,1591],[49,140],[64,80],[81,956],[100,63],[121,341],[144,0],[169,0],[196,895],[225,94],[256,73],[289,0],[324,8],[361,24],[400,14],[441,103],[484,0],[529,0],[576,0],[625,1],[676,10],[729,0],[784,38],[841,14],[900,2],[961,22],[1024,0],[1089,7],[1156,4],[1225,0],[1296,0],[1369,0],[1444,0],[1521,0],[1600,0],[1681,3],[1764,10],[1849,0],[1936,0]];
           if(N!==100000||checks!==N||K!==19028||memo.size!==2002||
            hist.filter(Boolean).length!==968||hist.reduce((s,v)=>s+v,0)!==N||
            JSON.stringify(squareCounts)!==JSON.stringify(frozenSquareCounts)||
            countDP([0,0,0,0,0])!==1||countDP([9,9,9,9,9])!==2002||
            countDP([9,9,9,9,0])!==1||countDP([0,0,0,0,9])!==10)
            throw Error("bounded monotone frozen census");
           const bit=(m,n)=>(m[n>>3]>>(n&7))&1;
           for(let n=0;n<N;n++)if(bit(candidate,n)!==oracleKeep[n])
            throw Error("bounded monotone member parity");
           // Refine only nonsingleton atoms of the independently checked 100-mask
           // partition by V410_042. Singleton atoms can never contribute loss.
           // No full-domain signature map retained, avoiding prior heap failure.
           const residual=[];let newSplits=0;
           for(const g of part.groups){
            const halves=[[],[]];for(const n of g)halves[bit(mask,n)].push(n);
            newSplits+=Number(halves[0].length>0&&halves[1].length>0);
            for(const h of halves)if(h.length>1)residual.push(h);
           }
           const atoms=part.atoms+newSplits,residualMembers=residual.reduce((s,g)=>s+g.length,0);
           if(newSplits!==50||residualMembers-residual.length!==N-atoms)
            throw Error("bounded monotone reference refinement");
           let splitAtoms=0,minErrors=0,splitOracle=0,lossOracle=0;
           for(const g of residual){
            let c=0,b=0;
            for(const n of g){c+=bit(candidate,n);b+=oracleKeep[n];}
            splitAtoms+=Number(c>0&&c<g.length);minErrors+=Math.min(c,g.length-c);
            splitOracle+=Number(b>0&&b<g.length);lossOracle+=Math.min(b,g.length-b);
           }
           if(splitAtoms!==splitOracle||minErrors!==lossOracle||minErrors>Math.min(K,N-K))
            throw Error("bounded monotone residual parity");
           const equalReferences=research101.filter(r=>candidate.every((v,i)=>v===r.mask[i])).map(r=>r.id);
           const complementReferences=research101.filter(r=>candidate.every((v,i)=>(v^255)===r.mask[i])).map(r=>r.id);
           const eligible=K>0&&K<N&&minErrors>0&&!equalReferences.length&&!complementReferences.length;
           if(snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
             r.sha!==digest(assetRegistry.get(r.id)))||research101.length!==101||
             hardRules.length!==87||scoreActual.namedRules!==87)
            throw Error("bounded monotone fingerprint isolation");
           console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
            task:"bounded monotone sequence square-count filtering operator",K,
            maskSha256:digest(candidate),fullMemberChecks:checks,oracleBarrierCount:memo.size,
            distinctCounts:hist.filter(Boolean).length,squareCounts,referenceCount:101,defaultCount:87,
            atoms,residualAtoms:residual.length,residualMembers,splitAtoms,minErrors,
            equalReferences,complementReferences,priorFingerprintsUnchanged:true,eligibleForPairGate:eligible,
            decision:eligible?"static discovery only; frozen pair gate required after CI":"archive negative; no registration"}));
           /* 2026-12-09 / PL5-R1,R2 / INTERNAL/AI_AUTHORED.
            * Sole task: frozen 101-pair gate for the fixed square-count operator.
            * Source 907fabbc51aff772c97291f69b274c5726ac3989, 9/9 CI.
            * Dual-platform run 48122505261: identical full static output,
            * 74 split atoms, 75 minimum errors; no equal/complement references.
            * Predeclared gate unchanged: positive strict intersection <=100,
            * both nonempty marginals, positive conditional Boolean loss.
            * Independent four-member exhaustive truth-table oracle: 4096
            * configurations, 32768 gate rows checked in isolation.
            * Reuse established residual partition to avoid prior heap failures.
            */
           {
            const fixedCap=100,expected="b9cd582e2186841d2018fb8b8915e19c212f6a322d511bcff78ddd49ff85aa11";
            if(!eligible||cap!==fixedCap||K!==19028||digest(candidate)!==expected||
               atoms!==99566||residual.length!==362||residualMembers!==796||
               splitAtoms!==74||minErrors!==75||research101.length!==101)
             throw Error("bounded monotone frozen pair scope");
            const ledger=exactStablePairLedger(research101,[candidate],[K],residual,[0],fixedCap,N)[0];
            let scalarRowChecks=0;
            const capacityRows=research101.map((r,i)=>{
             let size=0,both=0,onlyReference=0,onlyTarget=0,neither=0,loss=0,H=0;
             for(let n=0;n<N;n++){
              const b=bit(r.mask,n),t=oracleKeep[n];
              size+=b;
              if(b&&t)both++;else if(b)onlyReference++;else if(t)onlyTarget++;else neither++;
             }
             for(const g of residual){
              const b=bit(r.mask,g[0]);
              if(g.some(n=>bit(r.mask,n)!==b))throw Error("bounded monotone reference atom disagreement");
              if(!b)continue;
              let yes=0,no=0;for(const n of g){if(oracleKeep[n])yes++;else no++;}
              H+=Math.floor(g.length/2);loss+=Math.min(yes,no);
             }
             const row=ledger[i],strict=both>0&&both<=fixedCap&&onlyTarget>0&&onlyReference>0;
             const envelope=conditionalEnvelopeV410(N,size,K,H,fixedCap);
             const pass=strict&&loss>0;
             if(row.id!==r.id||row.both!==both||row.onlyTarget!==onlyTarget||
                row.onlyReference!==onlyReference||row.minErrors!==loss||row.pass!==pass||
                both+onlyTarget!==K||both+onlyReference!==size||
                both+onlyReference+onlyTarget+neither!==N||
                loss>Math.min(both,onlyReference,H,minErrors)||
                (strict&&(!envelope.feasible||both<envelope.lo||both>envelope.hi||loss>envelope.maxErrors)))
              throw Error("bounded monotone frozen pair disagreement "+r.id);
             scalarRowChecks++;
             return {...row,neither,capacity:H,envelope,disposition:pass?"structural_pass":
              both===0?"empty_intersection":both>fixedCap?"over_cap":
              !strict?"non_strict_marginal":"zero_conditional_difference"};
            });
            if(ledger.length!==101||scalarRowChecks!==101||
               snapshot.some((r,i)=>r.id!==research101[i].id||r.sha!==digest(research101[i].mask)||
                 r.sha!==digest(assetRegistry.get(r.id)))||hardRules.length!==87||scoreActual.namedRules!==87)
             throw Error("bounded monotone pair gate isolation");
            const qualifying=capacityRows.filter(r=>r.pass);
            console.log(JSON.stringify({classification:"INTERNAL/AI_AUTHORED",
             task:"bounded monotone sequence square-count frozen combination gate",
             source:"907fabbc51aff772c97291f69b274c5726ac3989",K,maskSha256:expected,
             referenceCount:101,defaultCount:87,cap:fixedCap,atoms,splitAtoms,minErrors,
             pairChecks:ledger.length,scalarRowChecks,qualifying,negativeRows:ledger.length-qualifying.length,
             ledger:capacityRows,priorFingerprintsUnchanged:true,
             decision:qualifying.length?"remaining entry checks required; no registration":"archive negative; no registration"}));
           }
           /* STATE / 初心符合性审查: 符合. PL5-R1/R2: fixed operator source
            * dual-platform static output E3, new gate V1 isolated oracle/E1,
            * N1 inherited classical basis. R3/R4 unmeasured; R5 unchanged.
            * Reuse 2026-12-01 calibration and 12-05 index; earliest full original
            * wording unavailable; cross-area dedup not exhaustive.
            * Main, specified branches, draft PR11/13/34, Issue12 and four
            * historical failure runs rechecked. No new mathematical priority
            * claim. No main, frozen data, registry, defaults, thresholds or
            * workflow changes. Full repository not run locally; gate CI pending.
            * Next sole task: compare all 101 rows across both platforms and all
            * CI; only a passing fixed operator enters remaining checks;
            * otherwise preserve negatives and return to new operator discovery.
            */
          }
          /* STATE / 初心符合性审查: 符合. PL5-R1/R2: new fixed operator,
           * independently enumerated all 100000 members; R3/R4 unmeasured,
           * R5 unchanged. Reuse 2026-12-01 calibration, 12-05 index and current
           * explicit authorization; earliest full original wording unavailable.
           * Cross-discussion scoped search no verified same semantics; not
           * exhaustive. Classical mathematics N1, isolated verification V3/E1.
           * Prior acceptance receipt 9/9 CI; main, specified branches, draft
           * PR11/13/34, Issue12 and four prior failure runs rechecked.
           * No main, frozen data, registry, defaults, thresholds or workflow
           * changes. Full repository not run locally; new integrated CI pending.
           * No historical coverage or cost advantage claim. Next sole task:
           * verify both platforms and all CI, run frozen 101-pair gate only
           * if eligible; otherwise retain negative result and return to discovery.
           */

         }
        }
        /* STATE / 初心符合性审查: 符合. PL5-R1/R2/R5: remaining frozen
         * checks for two labels only; no new registration, default or gate change.
         * Reuse 2026-12-01 calibration and 2026-12-05 index; earliest full
         * original statement unavailable. Cross-area dedup not exhaustive.
         * Classical count, N1 inherited; V3 isolated insertion/DP and exact
         * quotient intersection oracle; E1 static. Source archive CI E3.
         * Main, named branches, PR11/13/34, Issue12 and four prior failures
         * rechecked. R3/R4 unmeasured; no historical coverage or cost claim.
         * No main, frozen history, registry, thresholds or workflow changes.
         * Full repository not run locally; new integrated CI pending.
         * Next sole task: compare full dual-platform entry and cross diagnostics
         * plus all CI; register only a validated nonredundant fixed operator.
         */

       }
       /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; R3/R4 unmeasured;
        * R5 unchanged. Mission/portfolio review: December 1 calibration
        * f31fd262f5f47b989a49c40ec4225f1e8c31dba5 and December 5 index align
        * with current authorization: explainable filtering library, Boolean
        * structure, combination optimization, frozen historical coverage.
        * Earliest full original statement still missing. Scoped cross-area
        * lookup reconfirmed earlier V3.8 combination and execution-order
        * records, not a verified duplicate of this positional-order family.
        * No exhaustive cross-area or priority claim. Classical math, N1
        * inherited, V3/E3 source static; isolated compact mapping V1/E1.
        * New integrated gate pending. Main and named branches unchanged,
        * PR11/13/34 drafts, Issue12 open; four earlier failure runs checked.
        * No registry/default/gate/workflow/main or frozen data changes.
        * No local full repository run or historical coverage/cost evidence.
        * Next sole task: compare all 2000 rows and all CI across platforms;
        * preserve negatives, admit only qualifying labels to remaining tests.
        */

      }
      /* STATE / 初心符合性审查: 符合. PL5-R1/R2 partial; R3/R4 unmeasured;
       * R5 unchanged. Reuse December 5 baseline and November 1 trace.
       * Earliest full original statement remains missing. Cross-discussion
       * scoped lookup yielded no verified matching rule; not exhaustive.
       * Internal self-review: ties retained by position, strict decreasing
       * gives 120 orders, weak increasing gives 1, reverse complement dual.
       * Isolated exact count and dual checks each 100000; 23 observed classes,
       * 97 empty classes retained. V3 isolated oracle, N1 scoped classical
       * reference, E1 static only. No external review or priority claim.
       * Main and both specified branch heads unchanged; PR11/13/34 drafts,
       * Issue12 open. Historical failed runs 45358260089/45386515677/
       * 45416765482/47980785928 checked. No historical input, default,
       * registry, gate, workflow or main change. No local full-repo run.
       * New integrated CI pending. Next sole task: compare exact dual-platform
       * static family records and all CI, then apply frozen pair gate only
       * to nonduplicate positive-split classes; retain negative results.
       */

     }
    }
    /* STATE / 初心符合性审查: 符合.
     * Reuse 2026-12-05 calibration and prior 2026-11-01 trace; earliest
     * full original wording remains missing. PL5-R1/R2: frozen remaining
     * entry tests for one fixed operator; 790 negative rows preserved.
     * R3/R4 unmeasured; R5 unchanged. N1 inherited, V3 independent
     * member oracle, E1 isolated; source ledger E3 only. No new priority claim.
     * Rechecked main, both specified branches, draft PR11/13/34, Issue12,
     * and failure runs 45358260089/45386515677/45416765482/47980785928.
     * No main, registry, defaults, threshold, historical data or workflow
     * changes. Full local repository run not performed; integrated CI pending.
     * Next sole task: compare complete dual-platform remaining entry
     * outputs and all CI, package only if the frozen gate passes.
     */
    /* STATE / 初心符合性审查: 符合.
     * Reuse 2026-12-05 mission calibration and 2026-11-01 trace;
     * earliest full original wording unavailable. R1/R2 partial: static
     * source 9/9 CI and eight fixed labels enter the frozen combination
     * gate. R3/R4 unmeasured, R5 unchanged. V3 source cross-platform
     * evidence and isolated exact verifier oracle; N1 inherited scoped
     * mathematical basis, E1 for new gate tests, E3 for source static only.
     * main c0e38040ec5f389d6444e64b90e7adc42adfca62 unchanged;
     * PR11/13 remain drafts, heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651
     * and 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
     * Historical failures 45358260089/45386515677/45416765482 and
     * 47980785928 rechecked. New integrated CI pending; no local full
     * repository run, no new historical coverage or cost evidence,
     * no mathematical priority claim. Next sole task: compare full 792-row
     * ledgers on both platforms and all CI; retain every negative row and
     * apply remaining entry checks only to unchanged gate passes.
     */

   }
   /* STATE / 初心符合性审查: 符合. Single new fixed structural operator,
    * independent label checks completed in isolation; full-library CI
    * pending. No registry, threshold, workflow, main, historical data or
    * default changes. No mathematical priority claimed. Next sole task:
    * compare both platform outputs and all CI; apply frozen combination
    * gate only to nondegenerate, nonduplicate positive-split labels.
    */

  }
 }


}
/* STATE / 初心符合性审查: 符合.
 * Original authorized goal: explainable filtering library, constrained
 * candidate compression, combination optimization and frozen reproducibility.
 * Reuse 2026-12-05 calibration. Cross-area trace: 2026-11-01 11:48 UTC
 * user candidate-space sculpting/combination preference; earliest full
 * original charter remains unavailable, not inferred from later work.
 * R1/R2 partial: new fixed tree multiplicity operator, independent exact
 * verification; R3/R4 unmeasured; R5 unchanged. V3 isolated checks,
 * N1 scoped search and Hu-Tucker original abstract, E1 static only.
 * Source archival CI 8 PR + 1 push success. PR11/13 remain drafts with
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; main unchanged at
 * c0e38040ec5f389d6444e64b90e7adc42adfca62; Issue12 open.
 * PR33 timeout lineage 45358260089/45386515677/45416765482 retained.
 * All 490 quadratic negative rows preserved; no main, registry, workflow,
 * threshold, frozen data, or defaults changed. Integrated CI pending.
 * No external review, mathematical priority, historical coverage or cost
 * claim. Next sole task: compare exact dual-platform static output and CI;
 * apply unchanged pair gate only to nondegenerate independent fixed labels.
 */

/* 2026-12-08 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: four nonredundant fixed labels enter the 392-row
 * frozen pair gate; two nonempty redundant and eight degenerate
 * labels retained as negative evidence. R3/R4 unmeasured; R5 unchanged.
 * V3 source dual-platform exact output and isolated 65536 row checks,
 * N1 inherited scoped inventory/classical basis, E1 static only.
 * Reuse 2026-12-05 calibration and prior 2026-11-01 trace; earliest
 * original wording unavailable. No new mathematical priority claim.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 draft open,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * PR33 timeout lineage 45358260089/45386515677/45416765482 retained.
 * Source CI 9/9; new integrated run pending. No local full-repo run.
 * Unchanged gate helper reused with renamed output field only.
 * No new historical coverage or cost advantage evidence; no changes
 * to main, frozen data, registry, defaults, thresholds or workflows.
 * Next sole task: compare complete 392-row output on both platforms
 * and all CI; only qualifying fixed labels enter remaining checks.
 */

/* 2026-12-08 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: frozen 392-row gate, exactly one structural pass;
 * all negative rows retained; remaining entry tests submitted, not accepted.
 * R3/R4 unmeasured; R5 unchanged. V3 source exact dual-platform evidence
 * and isolated recursive oracle; N1 inherited scoped comparison; E1 static.
 * Reuse 2026-12-05 calibration and 2026-11-01 trace; earliest full original
 * wording remains unavailable. No mathematical priority claim.
 * main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11/13 remain draft,
 * heads b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 /
 * 53425be6a80533c219f097e023209776b3330f24; Issue12 open.
 * Historical failed runs 45358260089/45386515677/45416765482 rechecked.
 * No main, frozen data, registry, defaults, thresholds or workflows changed.
 * No historical coverage or execution cost advantage evidence.
 * Full repository run not performed locally; new CI pending.
 * Next sole task: compare complete dual-platform remaining entry audit and
 * all CI, then package only if the unchanged entry standard is satisfied.
 */

/* 2026-12-08 / STATE / 初心符合性审查: 符合.
 * R1/R2 partial: frozen source entry gate completed; R5 package increment
 * pending CI. R3/R4 unmeasured. V3 source dual-platform + isolated package
 * test, N1 inherited scoped comparison, E1 static; no mathematical priority claim.
 * Reuse 2026-12-05 calibration and 2026-11-01 trace; earliest complete
 * original wording remains unavailable. Preserve 391 negative rows.
 * No main, frozen history, default, threshold or workflow changes.
 * Source 9/9 successful; new package CI pending, full repository not run locally.
 * Next sole task: verify exact dual-platform package output and all CI
 * before accepting research configuration 99, then return to discovery.
 */

/* 2026-12-08 / STATE / 初心符合性审查: 符合.
 * R1/R2 frozen entry gate passed; R5 opt-in package submitted, CI pending.
 * R3/R4 unmeasured. V3 isolated checks and source dual-platform evidence,
 * N1 inherited scoped comparison, E1 new package, E3 source static only.
 * Earliest full original wording remains unavailable; cross-area dedup nonexhaustive.
 * Preserve 790 negative combination rows. main, specified branches, draft
 * PR11/13/34, Issue12 and four failure runs rechecked. No default, history,
 * main, threshold or workflow changes. No mathematical priority claim.
 * Full repository not run locally. Next sole task: compare dual-platform
 * package output and all CI before accepting research configuration 100.
 */

/* 2026-12-08 / STATE / 初心符合性审查: 符合.
 * PL5-R1/R2/R5: one opt-in asset package after frozen dual-platform checks.
 * Source 9/9 workflows successful, 200 comparisons, 9900 bounded pairs;
 * conditional losses both become zero under the other label. Choose eight
 * by larger unconditional residual loss (51 vs 41), retain four as an
 * alternative, not a second registered rule. Preserve 1998 negative rows.
 * Reuse 2026-12-01 mission calibration and 2026-12-05 index; earliest full
 * original wording remains unavailable; cross-area dedup nonexhaustive.
 * V3 isolated insertion/DP and source cross-platform parity, N1 inherited,
 * E1 new package, E3 source static. No mathematical priority claim.
 * R3/R4 unmeasured. Main and specified branches unchanged, PR11/13/34
 * drafts, Issue12 open; four prior failed runs rechecked.
 * No main, frozen history, defaults, threshold or workflow changes.
 * Full repository not run locally; package CI pending. Next sole task:
 * verify complete dual-platform package results and all CI before
 * accepting configuration 101; then return to new filtering discovery.
 */
