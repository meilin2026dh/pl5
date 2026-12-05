/** V4.1 reusable candidate asset 010; INTERNAL/AI_AUTHORED. */
export function buildQuarticAsset(){
 const q=[],m=x=>x%5;
 for(let p=0;p<5;p++)for(let c=0;c<5;c++){
  if(Array.from({length:5},(_,x)=>m(x*x+p*x+c)).every(v=>v!==0))q.push([p,c]);
 }
 const bytes=new Uint8Array(391);let count=0;
 for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++){
  const [p,c]=q[i],[u,v]=q[j];
  for(let s=1;s<5;s++){
   const idx=[1,p+u,c+v+p*u,p*v+c*u,c*v].reduce((k,x)=>5*k+m(x*s),0);
   const bit=1<<(idx&7);
   if(bytes[idx>>3]&bit)throw Error("duplicate factor product");
   bytes[idx>>3]|=bit;count++;
  }
 }
 if(q.length!==10||count!==180)throw Error("factor census");
 return Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
}
export function openQuarticAsset(asset){
 if(!asset||asset.id!=="V410_010"||asset.version!==1||asset.encoding!=="F5x5-LSB0-HEX"||asset.hex!==buildQuarticAsset())throw Error("invalid or noncanonical asset");
 const bytes=Uint8Array.from({length:391},(_,i)=>parseInt(asset.hex.slice(2*i,2*i+2),16));
 function contains(n){
  if(!Number.isInteger(n)||n<0||n>=100000)throw RangeError("candidate index");
  let k=0;
  for(let p=10000;p>=1;p/=10)k=5*k+(Math.floor(n/p)%5);
  return Boolean(bytes[k>>3]&(1<<(k&7)));
 }
 function mask(exclude=false){
  if(typeof exclude!=="boolean")throw TypeError("exclude");
  const out=new Uint8Array(12500);
  for(let n=0;n<100000;n++)if(contains(n)!==exclude)out[n>>3]|=1<<(n&7);
  return out;
 }
 return Object.freeze({contains,mask});
}
export function auditAsset(original){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 const asset={id:"V410_010",version:1,encoding:"F5x5-LSB0-HEX",hex:buildQuarticAsset()};
 const reader=openQuarticAsset(JSON.parse(JSON.stringify(asset)));
 const positive=reader.mask(),negative=reader.mask(true),lifts=new Uint8Array(3125);
 let K=0,checks=0;
 for(let n=0;n<100000;n++){
  const d=String(n).padStart(5,"0").split("").map(Number),expected=original(d),k=d.reduce((s,x)=>s*5+x%5,0);
  const bit=1<<(n&7),p=Boolean(positive[n>>3]&bit),q=Boolean(negative[n>>3]&bit);
  check(reader.contains(n)===expected&&p===expected&&q!==expected,"full domain parity");
  lifts[k]++;K+=Number(p);checks++;
 }
 check(lifts.every(x=>x===32)&&K===5760,"lift count");
 check(positive.every((x,i)=>(x^negative[i])===255),"complement");
 positive.fill(0);check(reader.mask().some(x=>x!==0),"fresh mask ownership");
 let rejects=0;
 for(const bad of [-1,100000,1.5,NaN,Infinity,"00000"]){try{reader.contains(bad)}catch{rejects++;continue}throw Error("invalid candidate accepted")}
 for(const bad of [{...asset,version:2},{...asset,id:"other"},{...asset,encoding:"other"},{...asset,hex:asset.hex.slice(2)},{...asset,hex:(asset.hex[0]==="0"?"1":"0")+asset.hex.slice(1)},{...asset,hex:asset.hex.slice(0,-2)+"80"}]){try{openQuarticAsset(bad)}catch{rejects++;continue}throw Error("invalid asset accepted")}
 try{reader.mask("false");throw Error("bad exclusion accepted")}catch(e){if(!(e instanceof TypeError))throw e;rejects++}
 return {classification:"INTERNAL/AI_AUTHORED",id:asset.id,version:asset.version,residueCells:3125,positiveResidues:180,payloadBytes:391,fullMaskBytes:12500,hexChars:asset.hex.length,checks,K,complementK:100000-K,rejects};
}
export const quarticAsset=Object.freeze({"id":"V410_010","version":1,"encoding":"F5x5-LSB0-HEX","hex":"00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000004000008000080040002012140000000004000400000000080802010200011000000812000081020200008000000014000001002000228000100200000010000010000001080000000402210401010000040100048000080000000021002000800400000041008000000040041020800002002200010002100400000010000800008080200402010000200010000800000001002200100040000021140000040801000010000020000220010002000002002010080800012002000002000000000020801200008000041400000000200020009001000200010001100000200090280000040402000000008010000020080000801810040100000000010102008001009000000042000000000400000020010000002501001000110000000020000400010102042001000400008200200201004040000000008"});
