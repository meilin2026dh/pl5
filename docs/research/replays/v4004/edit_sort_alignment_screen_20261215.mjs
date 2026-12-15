/** PL5-R1/R2 | 2026-12-15 | INTERNAL/AI_AUTHORED.
 * Frozen filter: retain iff unit edit distance to ascending sorted digits is
 * strictly smaller than positionwise substitution count. No parameter sweep.
 * Classical minimum edit trace: Wagner & Fischer, JACM 21(1), 1974,
 * https://doi.org/10.1145/321796.321811 (original abstract inspected).
 * Novelty is a proposed filtering application, not a new distance theorem.
 * Oracle enumerates all 252 order-preserving partial alignments, charging
 * 2(5-k) for unmatched positions and one for each unequal matched pair.
 * Any alignment is realizable by edits; any edit trace admits such an
 * alignment with no larger cost (unnecessary edits can be removed).
 */
export function editSortAudit(){
 const N=100000,mask=new Uint8Array(N/8),hist=Array(6).fill(0),grid=Array.from({length:6},()=>Array(6).fill(0));
 const indices=Array.from({length:6},()=>[]);
 for(let b=0;b<32;b++){const a=[0,1,2,3,4].filter(i=>b&(1<<i));indices[a.length].push(a);}
 function primary(a,b){
  let p=[0,1,2,3,4,5];
  for(let i=1;i<=5;i++){const q=[i];for(let j=1;j<=5;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+Number(a[i-1]!==b[j-1]));p=q;}
  return p[5];
 }
 function oracle(a,b){
  let best=10;
  for(let k=0;k<=5;k++)for(const x of indices[k])for(const y of indices[k]){
   let cost=2*(5-k);for(let i=0;i<k;i++)cost+=Number(a[x[i]]!==b[y[i]]);
   if(cost<best)best=cost;
  }return best;
 }
 function metrics(d){const s=d.slice().sort((a,b)=>a-b),h=d.reduce((z,x,i)=>z+Number(x!==s[i]),0);return [primary(d,s),h,s];}
 let K=0,checks=0;
 for(let n=0;n<N;n++){
  const d=Array.from(String(n).padStart(5,'0'),Number),[e,h,s]=metrics(d),o=oracle(d,s),[re,rh]=metrics(d.slice().reverse().map(x=>9-x));
  if(e!==o||e>h||e!==re||h!==rh)throw Error('edit alignment parity '+n);
  grid[e][h]++;hist[h-e]++;if(e<h){K++;mask[n>>3]|=1<<(n&7);}checks++;
 }
 for(const [d,e,h] of [[[0,1,2,3,4],0,0],[[1,2,3,4,0],2,5],[[1,0,2,3,4],2,2],[[0,0,0,0,0],0,0]]){const [a,b]=metrics(d);if(a!==e||b!==h||oracle(d,d.slice().sort((x,y)=>x-y))!==e)throw Error('control');}
 if(K<=0||K>=N||K!==N-hist[0]||checks!==N)throw Error('degenerate candidate');
 return {mask,K,memberChecks:checks,dualChecks:checks,alignmentCount:indices.reduce((z,a)=>z+a.length**2,0),hist,grid};
}
