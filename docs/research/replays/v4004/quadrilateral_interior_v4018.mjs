/** V4.1 candidate 006; INTERNAL/AI_AUTHORED. Static geometry only. */
export function quadrilateralInterior(d){
 const turn=(a,b,c)=>(b-a)*(d[c]-d[a])-(c-a)*(d[b]-d[a]);
 const hull=order=>{const h=[];for(const i of order){while(h.length>=2&&turn(h[h.length-2],h[h.length-1],i)<=0)h.pop();h.push(i)}return h.slice(0,-1)};
 const h=[...hull([0,1,2,3,4]),...hull([4,3,2,1,0])];
 if(h.length!==4||new Set(h).size!==4)return false;
 const i=[0,1,2,3,4].find(i=>!h.includes(i));
 return h.every((a,j)=>turn(a,h[(j+1)%4],i)>0);
}
export function auditQuadrilateral(reference,compilePredicate,createRegistry){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 function oracle(d){
  const interior=[];
  for(let i=1;i<=3;i++){
   let above=false,below=false;
   for(let a=0;a<i;a++)for(let b=i+1;b<5;b++){
    const z=(b-a)*d[i]-(b-i)*d[a]-(i-a)*d[b];
    above||=z>0;below||=z<0;
   }
   if(above&&below)interior.push(i);
  }
  if(interior.length!==1)return false;
  const v=[0,1,2,3,4].filter(i=>i!==interior[0]);
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++){
   const i=v[a],j=v[b],k=v[c];
   if((j-i)*(d[k]-d[i])===(k-i)*(d[j]-d[i]))return false;
  }
  return true;
 }
 const mask=compilePredicate(quadrilateralInterior),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_006",mask),groups=new Map();
 let memberChecks=0,reverseChecks=0,reflectionChecks=0,oracleCount=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7))),o=oracle(d);
  check(f===o,"strict envelope oracle");memberChecks++;oracleCount+=Number(o);
  check(f===quadrilateralInterior([...d].reverse()),"reversal");reverseChecks++;
  check(f===quadrilateralInterior(d.map(x=>9-x)),"value reflection");reflectionChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(row.K===oracleCount,"count");
 let splitAtoms=0,minErrors=0,unresolvedMass=0,unresolvedAtoms=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b);if(a+b>1){unresolvedMass+=a+b;unresolvedAtoms++}}
 const residual=100000-groups.size;
 check(splitAtoms<=residual,"residual atom bound");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"strict quadrilateral with one interior point",K:row.K,memberChecks,reverseChecks,reflectionChecks,referenceCount:reference.length,atoms:groups.size,residual,unresolvedAtoms,unresolvedMass,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_006").disjoint).map(x=>x.id)};
}
export const frozenQuadrilateral={"classification":"INTERNAL/AI_AUTHORED","rule":"strict quadrilateral with one interior point","K":45272,"memberChecks":100000,"reverseChecks":100000,"reflectionChecks":100000,"referenceCount":17,"atoms":6072,"residual":93928,"unresolvedAtoms":4166,"unresolvedMass":98094,"splitAtoms":3253,"minErrors":37381,"matches":[],"conflicts":[]};
