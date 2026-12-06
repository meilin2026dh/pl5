/** V4.1 exploration: crossing equality partition. INTERNAL/AI_AUTHORED. Static only. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=fs.readFileSync(new URL('./static_replay.mjs',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source,'utf8');
if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!=='2cd85ab88478a73181034d1dea733ffc85110653')throw Error('pinned source changed');
function crossing(d){
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)for(let l=k+1;l<5;l++)
  if(d[i]===d[k]&&d[j]===d[l]&&d[i]!==d[j])return true;
 return false;
}
function audit(source,crossing){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const start=source.indexOf("function frozenRules()"),end=source.indexOf("function plan(R)");
 check(start>=0&&end>start,"source boundary");
 const R=new Function(source.slice(start,end)+";return frozenRules();")();
 const partitions=new Map();
 // Independent oracle: construct block endpoint chords on a circle; check chord interleaving.
 function chordCross(d){
  const blocks=new Map();
  d.forEach((v,i)=>{if(!blocks.has(v))blocks.set(v,[]);blocks.get(v).push(i)});
  const b=[...blocks.values()];
  for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++)
   for(let u=0;u<b[i].length;u++)for(let v=u+1;v<b[i].length;v++){
    const a=b[i][u],z=b[i][v],inside=b[j].filter(p=>a<p&&p<z).length;
    if(inside>0&&inside<b[j].length)return true;
   }
  return false;
 }
 const key=d=>{const m=new Map();return d.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join("")};
 function enumerate(d,max){
  if(d.length===5){const b=max+1,weight=Array.from({length:b},(_,i)=>10-i).reduce((x,y)=>x*y,1);partitions.set(d.join(""),{weight,b,hit:chordCross(d),actual:0});return;}
  for(let j=0;j<=max+1;j++)enumerate([...d,j],Math.max(j,max));
 }
 enumerate([0],0);
 let total=0,partitionHits=0,formulaCount=0;
 for(const p of partitions.values()){total+=p.weight;if(p.hit){partitionHits++;formulaCount+=p.weight}}
 check(total===100000&&partitions.size===52,"partition completeness");
 const n=new Uint32Array(4096),h=new Uint32Array(4096),overlap=Array(12).fill(0),counts=Array(12).fill(0);
 let K=0,rotationChecks=0,reflectionChecks=0;
 for(let i=0;i<R.N;i++){
  const d=String(i).padStart(5,"0").split("").map(Number),f=crossing(d),p=partitions.get(key(d));
  check(p&&f===p.hit,"independent member mismatch");p.actual++;
  check(f===crossing([...d.slice(1),d[0]]),"rotation");rotationChecks++;
  check(f===crossing([...d].reverse()),"reflection");reflectionChecks++;
  const sig=R.signatures[i];n[sig]++;if(f){h[sig]++;K++}
  for(let j=0;j<12;j++)if(sig&(1<<j)){counts[j]++;if(f)overlap[j]++}
 }
 for(const p of partitions.values())check(p.actual===p.weight,"partition weights");
 check(K===formulaCount,"formula");
 let atoms=0,splitAtoms=0,splitMass=0,minErrors=0;
 for(let i=0;i<n.length;i++)if(n[i]){atoms++;minErrors+=Math.min(h[i],n[i]-h[i]);if(h[i]>0&&h[i]<n[i]){splitAtoms++;splitMass+=n[i]}}
 check(splitAtoms>0&&minErrors>0,"no structural contribution");
 const pairs=R.names.map((name,j)=>({name,existingCount:counts[j],intersection:overlap[j],symmetricDifference:counts[j]+K-2*overlap[j]}));
 check(pairs.every(x=>x.symmetricDifference>0&&x.symmetricDifference<R.N),"duplicate/complement");
 return {classification:"INTERNAL/AI_AUTHORED",domain:R.N,rule:"crossing equality partition",partitions:partitions.size,crossingPartitions:partitionHits,K,memberChecks:R.N,rotationChecks,reflectionChecks,existingAtoms:atoms,splitAtoms,splitMass,minBooleanApproximationErrors:minErrors,pairs};
}
const result=audit(source,crossing);
if(JSON.stringify(result)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","domain":100000,"rule":"crossing equality partition","partitions":52,"crossingPartitions":10,"K":4050,"memberChecks":100000,"rotationChecks":100000,"reflectionChecks":100000,"existingAtoms":1079,"splitAtoms":265,"splitMass":48332,"minBooleanApproximationErrors":3960,"pairs":[{"name":"mod2_zero","existingCount":50000,"intersection":2025,"symmetricDifference":50000},{"name":"mod3_zero","existingCount":33334,"intersection":1320,"symmetricDifference":34744},{"name":"mod5_zero","existingCount":20000,"intersection":810,"symmetricDifference":22430},{"name":"mod7_zero","existingCount":14286,"intersection":612,"symmetricDifference":17112},{"name":"mod11_zero","existingCount":9091,"intersection":372,"symmetricDifference":12397},{"name":"mod13_zero","existingCount":7693,"intersection":318,"symmetricDifference":11107},{"name":"omega_ge3","existingCount":56540,"intersection":2271,"symmetricDifference":56048},{"name":"bigomega_ge3","existingCount":67028,"intersection":2703,"symmetricDifference":65672},{"name":"squarefree_one","existingCount":60794,"intersection":2467,"symmetricDifference":59910},{"name":"spectral_C1_gt_C2","existingCount":49330,"intersection":0,"symmetricDifference":53380},{"name":"det_H_gt_0","existingCount":15053,"intersection":480,"symmetricDifference":18143},{"name":"F3_squarefactor","existingCount":34488,"intersection":1140,"symmetricDifference":36258}]}))throw Error('frozen evidence mismatch');
console.log(JSON.stringify(result));
