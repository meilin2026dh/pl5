// Independent static metric audit, not a new search algorithm.
// Frozen V3.7.33 fixture source blob 49aa7ecc028dd22842beb582ce3ab1cc0bdf5d5c.
// Frozen V3.7.15 objective source blob 35f8f9ef3c9a7516a6af9d9b91d9cea0bf461743.
// All tied optima have identical survivor and active-rule counts.
// JS Math.log reproduces the structural ties; this is not a Python replay.
function audit(){
  const domain=4096,full=(1n<<4096n)-1n;
  function mask(f){let a=0n;for(let i=0;i<domain;i++)if(f(i))a|=1n<<BigInt(i);return a;}
  function pc(b){let n=0;for(;b;b&=b-1n)n++;return n;}
  const a=mask(i=>i%2===0),b=mask(i=>i%3===0),c=mask(i=>i%5===0),d=mask(i=>i%7===0),h=mask(i=>i<2048);
  const families={nested:[3000,2200,1600,1100,750,450,250,100].map(n=>(1n<<BigInt(n))-1n),orthogonal:Array.from({length:8},(_,j)=>mask(i=>Math.floor(i/(2**j))%2===0)),redundant:[a,b,a,b,c,c,d,full],conflicting:[h,full^h,c,d,h,full^h,full,full]};
  const expected={nested:[128,100,1,1,128],orthogonal:[63,64,6,28,93],redundant:[81,59,3,4,114],conflicting:[13,59,3,4,28]};
  const results={};
  for(const [family,masks] of Object.entries(families)){
    const rows=[];
    for(let g=0;g<256;g++){
      let bits=full;for(let j=0;j<8;j++)if(g&(1<<j))bits&=masks[j];
      const n=pc(bits),k=pc(BigInt(g)),feasible=k>=1&&n>=1&&n<=128;
      const boundary=n<1?1:n>128?128:64;
      const fitness=Math.round((feasible?-Math.abs(Math.log((n+1)/65))-.014*k:-10-Math.abs(Math.log((n+1)/(boundary+1)))-.014*k-Math.max(0,1-k))*1e12)/1e12;
      rows.push({g,n,k,feasible,fitness});
    }
    rows.sort((x,y)=>Number(y.feasible)-Number(x.feasible)||y.fitness-x.fitness||x.g-y.g);
    const top=rows[0],ties=rows.filter(x=>x.feasible===top.feasible&&x.fitness===top.fitness);
    const feasible=rows.filter(x=>x.feasible).length;
    if(JSON.stringify([top.g,top.n,top.k,ties.length,feasible])!==JSON.stringify(expected[family]))throw Error("fixture drift: "+family);
    if(ties.some(x=>x.n!==top.n||x.k!==top.k))throw Error("nonstructural tie");
    results[family]={canonical:top.g,survivors:top.n,active:top.k,fitness:top.fitness,scalarTies:ties.map(x=>x.g),feasible};
  }
  return {classification:"INTERNAL/AI_AUTHORED",enumerations:1024,results};
}
console.log(JSON.stringify(audit()));
