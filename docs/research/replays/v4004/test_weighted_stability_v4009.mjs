/** V4.0.09 exact weighted filter plan stability. INTERNAL/AI_AUTHORED. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=fs.readFileSync(new URL('./static_replay.mjs',import.meta.url),'utf8').replace(/\r\n/g,'\n');
const bytes=Buffer.from(source,'utf8');
if(crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')!=='2cd85ab88478a73181034d1dea733ffc85110653')throw Error('pinned source changed');
function audit(source){
 const check=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const start=source.indexOf("function frozenRules()"),end=source.indexOf("function replay(raw)");
 check(start>=0&&end>start,"source boundary");
 const R=new Function(source.slice(start,end)+";return frozenRules();")();
 const m=R.names.length,S=1<<m,c=Array.from(R.counts);
 for(let j=0;j<m;j++)for(let i=0;i<S;i++)if(!(i&(1<<j)))c[i]+=c[i|(1<<j)];
 const cap=100,goal=Math.max(...c.filter(x=>x<=cap));check(goal===100&&m===12,"goal");
 const masks=c.map((x,i)=>x===goal?i:-1).filter(i=>i>=0);
 const vec=order=>{let mask=0,v=Array(m).fill(0);for(const j of order){v[j]=c[mask];mask|=1<<j;}return v};
 const original=[5,4,3],v0=vec(original),sum=x=>x.reduce((a,b)=>a+b,0);
 check(sum(v0)===108393&&masks.length===7,"unit reference");
 let numerator=1,denominator=1,witness=null,checked=0,unitTies=0;
 for(const mask of masks){
  function dfs(remaining,order){
   if(remaining){for(let j=0;j<m;j++)if(remaining&(1<<j))dfs(remaining^(1<<j),[...order,j]);return}
   if(eq(order,original))return;
   const d=vec(order).map((x,j)=>x-v0[j]),gap=sum(d),l1=sum(d.map(Math.abs));
   check(gap>0&&l1>0,"unit uniqueness");checked++;
   const left=gap*denominator,right=numerator*l1;
   if(left<right){numerator=gap;denominator=l1;witness={mask,order,d};unitTies=1}
   else if(left===right){unitTies++;if(!witness)witness={mask,order,d}}
  }
  dfs(mask,[]);
 }
 check(witness&&numerator>0&&numerator<denominator,"nontrivial radius");
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 const g=gcd(numerator,denominator);numerator/=g;denominator/=g;
 // Independent weighted Bellman check over every subset, using integer-scaled cost.
 function dp(weights){
  const costs=Array(S).fill(0);
  for(let i=1;i<S;i++){let best=Infinity;for(let j=0;j<m;j++)if(i&(1<<j)){const p=i^(1<<j);best=Math.min(best,costs[p]+c[p]*weights[j]);}costs[i]=best}
  const min=Math.min(...masks.map(k=>costs[k]));
  const orig=sum(v0.map((x,j)=>x*weights[j]));
  return {min,orig};
 }
 const corner=(n,d)=>witness.d.map(x=>d-Math.sign(x)*n);
 const lower=dp(corner(numerator,2*denominator)),boundary=dp(corner(numerator,denominator)),upper=dp(corner(numerator+denominator,2*denominator));
 check(lower.min===lower.orig&&boundary.min===boundary.orig&&upper.min<upper.orig,"weighted DP witness");
 const wv=vec(witness.order),dot=(x,y)=>sum(x.map((v,j)=>v*y[j]));
 const bw=corner(numerator,denominator),uw=corner(numerator+denominator,2*denominator);
 check(dot(wv,bw)===dot(v0,bw)&&dot(wv,uw)<dot(v0,uw),"explicit witness");
 // Verify the L1 extremum identity against all sign corners on small signed vectors.
 let cornerChecks=0;
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let d=-2;d<=2;d++){
  const v=[a,b,d];let min=Infinity;
  for(let k=0;k<8;k++){min=Math.min(min,dot(v,v.map((_,j)=>5+((k>>j)&1?2:-2))));cornerChecks++}
  check(min===5*sum(v)-2*sum(v.map(Math.abs)),"corner identity");
 }
 return {classification:"INTERNAL/AI_AUTHORED",domain:R.N,ruleCount:m,goal,exactCapMasks:masks,competitorOrders:checked,baseline:original,baselineCounts:v0,radiusNumerator:numerator,radiusDenominator:denominator,boundaryCompetitors:unitTies,witness,lower,boundary,upper,cornerChecks};
}
const result=audit(source);
if(JSON.stringify(result)!==JSON.stringify({"classification":"INTERNAL/AI_AUTHORED","domain":100000,"ruleCount":12,"goal":100,"exactCapMasks":[56,793,857,921,985,1576,1704],"competitorOrders":6749,"baseline":[5,4,3],"baselineCounts":[0,0,0,700,7693,100000,0,0,0,0,0,0],"radiusNumerator":233,"radiusDenominator":30536,"boundaryCompetitors":1,"witness":{"mask":56,"order":[4,5,3],"d":[0,0,0,0,92307,-90909,0,0,0,0,0,0]},"lower":{"min":6641284827,"orig":6641284827},"boundary":{"min":3331396179,"orig":3331396179},"upper":{"min":3704807011,"orig":9459971379},"cornerChecks":1000}))throw Error('frozen evidence mismatch');
console.log(JSON.stringify(result));
