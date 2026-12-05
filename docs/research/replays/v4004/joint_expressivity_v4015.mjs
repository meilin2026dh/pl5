/** V4.1 joint rule expressivity audit; INTERNAL/AI_AUTHORED. No portfolio selection. */
export function auditJoint(base,candidates,domain){
 if(!Number.isInteger(domain)||domain<1||candidates.length!==3)throw Error("invalid domain or candidate arity");
 const all=[...base,...candidates];
 if(new Set(all.map(x=>x.id)).size!==all.length||all.some(x=>typeof x.id!=="string"||!x.id||!(x.mask instanceof Uint8Array)||x.mask.length!==Math.ceil(domain/8)))throw Error("invalid masks or duplicate ids");
 const groups=new Map(),bit=(x,n)=>(x.mask[n>>3]>>(n&7))&1;
 for(let n=0;n<domain;n++){
  const k=base.map(x=>bit(x,n)).join("");
  const t=candidates.reduce((v,x,i)=>v|(bit(x,n)<<i),0);
  if(!groups.has(k))groups.set(k,new Uint32Array(8));
  groups.get(k)[t]++;
 }
 let jointAtoms=0,jointMinErrors=0,mixedBaseAtoms=0,mass=0;
 const individual=candidates.map(x=>({id:x.id,baseMinErrors:0,conditionalMinErrors:0,conditionalSplitAtoms:0,uniqueAtomGain:0}));
 for(const h of groups.values()){
  const n=h.reduce((s,x)=>s+x,0),occupied=h.reduce((s,x)=>s+Number(x>0),0);
  mass+=n;jointAtoms+=occupied;jointMinErrors+=n-Math.max(...h);mixedBaseAtoms+=Number(occupied>1);
  for(let j=0;j<3;j++){
   let positives=0,uniqueGain=0;
   for(let t=0;t<8;t++)if(!(t&(1<<j))){
    const x=h[t],y=h[t|(1<<j)];
    positives+=y;
    individual[j].conditionalMinErrors+=Math.min(x,y);
    uniqueGain+=Number(x>0&&y>0);
   }
   individual[j].baseMinErrors+=Math.min(positives,n-positives);
   individual[j].conditionalSplitAtoms+=uniqueGain;
   individual[j].uniqueAtomGain+=uniqueGain;
  }
 }
 if(mass!==domain||individual.some(x=>x.conditionalMinErrors>x.baseMinErrors))throw Error("conservation");
 return {domain,baseCount:base.length,baseAtoms:groups.size,jointAtoms,jointAtomGain:jointAtoms-groups.size,mixedBaseAtoms,jointMinErrors,individual};
}
export function toyAudit(auditJoint){
 const item=(id,m)=>({id,mask:Uint8Array.of(m)});
 const bit=(x,n)=>(x.mask[0]>>n)&1;
 let cases=0;
 for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const base=[item("base",3)],cand=[item("A",a),item("B",b),item("C",c)];
  const got=auditJoint(base,cand,4);
  function oracle(predictors,targets){
   // Independently enumerate every deterministic mapping on the distinct predictor signatures.
   const cells=[];
   for(let n=0;n<4;n++){
    let cell=cells.find(z=>predictors.every(x=>bit(x,z[0])===bit(x,n)));
    if(!cell){cell=[];cells.push(cell)}cell.push(n);
   }
   const outputs=1<<targets.length,labels=n=>targets.reduce((z,x,i)=>z+(bit(x,n)<<i),0);
   let best=Infinity;
   for(let f=0;f<outputs**cells.length;f++){
    let loss=0,q=f;
    for(const cell of cells){const guess=q%outputs;q=Math.floor(q/outputs);for(const n of cell)loss+=Number(labels(n)!==guess)}
    best=Math.min(best,loss);
   }
   return {atoms:cells.length,best};
  }
  const both=oracle(base,cand),joint=oracle([...base,...cand],[]);
  if(both.best!==got.jointMinErrors||joint.atoms!==got.jointAtoms||both.atoms!==got.baseAtoms)throw Error("joint oracle");
  for(let j=0;j<3;j++){
   const rest=[...base,...cand.filter((_,k)=>k!==j)],p=oracle(base,[cand[j]]),q=oracle(rest,[cand[j]]);
   if(p.best!==got.individual[j].baseMinErrors||q.best!==got.individual[j].conditionalMinErrors||joint.atoms-q.atoms!==got.individual[j].uniqueAtomGain)throw Error("conditional oracle");
  }
  cases++;
 }
 return cases;
}
export const frozenLocal={"domain":100000,"baseCount":12,"baseAtoms":1079,"jointAtoms":3618,"jointAtomGain":2539,"mixedBaseAtoms":908,"jointMinErrors":51426,"individual":[{"id":"V410_001","baseMinErrors":3960,"conditionalMinErrors":3936,"conditionalSplitAtoms":373,"uniqueAtomGain":373},{"id":"V410_002","baseMinErrors":36974,"conditionalMinErrors":35991,"conditionalSplitAtoms":1354,"uniqueAtomGain":1354},{"id":"V410_003","baseMinErrors":19486,"conditionalMinErrors":19374,"conditionalSplitAtoms":1416,"uniqueAtomGain":1416}]};
