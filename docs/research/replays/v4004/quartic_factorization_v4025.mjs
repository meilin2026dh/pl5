/** V4.1 candidate 010; INTERNAL/AI_AUTHORED. Static finite-field polynomial factorization. */
export function quarticDistinctQuadratics(d){
 const m=x=>((x%5)+5)%5;
 const leading=m(d[0]);if(!leading)return false;
 const inv=[0,1,3,2,4][leading];
 const [,a,b,c,e]=d.map(x=>m(x*inv));
 // x^4+a*x^3+b*x^2+c*x+e = (x^2+p*x+q)(x^2+u*x+v).
 const irreducible=(p,q)=>[2,3].includes(m(p*p-4*q));
 for(let p=0;p<5;p++)for(let q=1;q<5;q++){
  if(!irreducible(p,q))continue;
  const u=m(a-p),v=m(b-q-p*u);
  if(p===u&&q===v||!irreducible(u,v))continue;
  if(m(p*v+q*u)===c&&m(q*v)===e)return true;
 }
 return false;
}
export function auditQuartic(reference,compilePredicate,createRegistry,boundedReplacement){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 // Independent oracle: degree 4, no field root, divides x^25-x (squarefree).
 function oracle(d){
  const m=x=>((x%5)+5)%5,lead=d[0]%5;
  if(!lead)return false;
  for(let x=0;x<5;x++)if(d.reduce((v,c)=>m(v*x+c),0)===0)return false;
  const f=d.slice(1).reverse().map(x=>m(x*[0,1,3,2,4][lead]));
  let v=[1,0,0,0];
  for(let i=0;i<25;i++){
   const t=v[3];v=[0,v[0],v[1],v[2]].map((x,j)=>m(x-t*f[j]));
  }
  return v[0]===0&&v[1]===1&&v[2]===0&&v[3]===0;
 }
 const index=d=>d.reduce((k,x)=>5*k+x%5,0),table=new Uint8Array(3125);
 let residueChecks=0,positiveResidues=0;
 for(let n=0;n<table.length;n++){
  const d=Array(5);let x=n;
  for(let i=4;i>=0;i--){d[i]=x%5;x=Math.floor(x/5)}
  const f=oracle(d);check(f===quarticDistinctQuadratics(d),"Frobenius oracle");
  table[n]=Number(f);positiveResidues+=Number(f);residueChecks++;
 }
 const mask=compilePredicate(quarticDistinctQuadratics),registry=createRegistry(100000);
 for(const x of reference)registry.register(x.id,x.mask);
 const row=registry.register("V410_010",mask),groups=new Map();
 let memberChecks=0,reverseChecks=0,liftChecks=0,scaleChecks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),f=Boolean(mask[n>>3]&(1<<(n&7)));
  check(f===Boolean(table[index(d)]),"residue lift");memberChecks++;
  check(f===quarticDistinctQuadratics([...d].reverse()),"reversal");reverseChecks++;
  check(f===quarticDistinctQuadratics(d.map(x=>(x+5)%10)),"residue relabeling");liftChecks++;
  check(f===quarticDistinctQuadratics(d.map(x=>2*x%5)),"nonzero coefficient scaling");scaleChecks++;
  const s=reference.map(x=>(x.mask[n>>3]>>(n&7))&1).join("");
  if(!groups.has(s))groups.set(s,[0,0]);groups.get(s)[Number(f)]++;
 }
 check(positiveResidues===4*45&&row.K===positiveResidues*32,"unique factorization count");
 let splitAtoms=0,minErrors=0;
 for(const [a,b] of groups.values()){splitAtoms+=Number(a>0&&b>0);minErrors+=Math.min(a,b)}
 const bounded=boundedReplacement(reference,{id:"V410_010",mask},100000);
 check(bounded.two.loss>=minErrors&&bounded.one.loss>=bounded.two.loss&&bounded.zero.loss>=bounded.one.loss,"loss ordering");
 return {classification:"INTERNAL/AI_AUTHORED",rule:"quartic splits into two distinct irreducible quadratics over F5",K:row.K,residueChecks,positiveResidues,memberChecks,reverseChecks,liftChecks,scaleChecks,referenceCount:reference.length,atoms:groups.size,splitAtoms,minErrors,matches:row.matches,conflicts:reference.filter(x=>registry.pair(x.id,"V410_010").disjoint).map(x=>x.id),bounded};
}
export const frozenQuartic={"classification":"INTERNAL/AI_AUTHORED","rule":"quartic splits into two distinct irreducible quadratics over F5","K":5760,"residueChecks":3125,"positiveResidues":180,"memberChecks":100000,"reverseChecks":100000,"liftChecks":100000,"scaleChecks":100000,"referenceCount":21,"atoms":18514,"splitAtoms":2289,"minErrors":5305,"matches":[],"conflicts":["mod5_zero"],"bounded":{"domain":100000,"referenceCount":21,"targetId":"V410_010","K":5760,"pairs":210,"zero":{"loss":5760,"table":0},"one":{"ids":["mod2_zero"],"loss":5760,"table":0},"two":{"ids":["mod2_zero","mod3_zero"],"loss":5760,"table":0}}};
