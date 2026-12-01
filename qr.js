// Generador de códigos QR sin dependencias (modo byte, corrección de errores M, versiones 1–40).
// Sigue el estándar ISO/IEC 18004; basado en el algoritmo de referencia de Project Nayuki (MIT).
// Uso: QR.svg('https://…', {dark:'#000', light:'#fff'}) → texto SVG.  QR.matrix('…') → filas de true/false.
(function(root){
'use strict';
// Por versión (índice 0 sin usar): códigos de corrección por bloque y número de bloques, nivel M.
const ECC_PER_BLOCK=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
const NUM_BLOCKS=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
const ECL_BITS=0; // M

function rawModules(v){
 let r=(16*v+128)*v+64;
 if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}
 return r;
}
const dataCodewords=v=>Math.floor(rawModules(v)/8)-ECC_PER_BLOCK[v]*NUM_BLOCKS[v];

// Aritmética en GF(256) con el polinomio 0x11D
function gfMul(x,y){let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&0xFF}
function rsDivisor(deg){
 const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;
 for(let i=0;i<deg;i++){for(let j=0;j<r.length;j++){r[j]=gfMul(r[j],root);if(j+1<r.length)r[j]^=r[j+1]}root=gfMul(root,2)}
 return r;
}
function rsRemainder(data,div){
 const r=div.map(()=>0);
 for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=gfMul(c,f))}
 return r;
}

function encode(text){
 const bytes=Array.from(new TextEncoder().encode(text));
 let ver=1;
 for(;ver<=40;ver++){const ccBits=ver<10?8:16;if(4+ccBits+bytes.length*8<=dataCodewords(ver)*8)break}
 if(ver>40)throw new Error('Texto demasiado largo para un QR');
 // Bits de datos: modo byte (0100), longitud, bytes, terminador y relleno
 const bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
 put(4,4);put(bytes.length,ver<10?8:16);bytes.forEach(b=>put(b,8));
 const cap=dataCodewords(ver)*8;
 put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
 for(let pad=0xEC;bits.length<cap;pad^=0xEC^0x11)put(pad,8);
 const data=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=b<<1|bits[i+j];data.push(b)}

 // Bloques con su corrección de errores, intercalados
 const nb=NUM_BLOCKS[ver],ecLen=ECC_PER_BLOCK[ver],raw=Math.floor(rawModules(ver)/8);
 const nShort=nb-raw%nb,shortLen=Math.floor(raw/nb),div=rsDivisor(ecLen);
 const blocks=[];
 for(let i=0,k=0;i<nb;i++){
  const dat=data.slice(k,k+shortLen-ecLen+(i<nShort?0:1));k+=dat.length;
  const ecc=rsRemainder(dat,div);if(i<nShort)dat.push(0);blocks.push(dat.concat(ecc));
 }
 const cw=[];
 for(let i=0;i<blocks[0].length;i++)for(let j=0;j<blocks.length;j++)if(i!==shortLen-ecLen||j>=nShort)cw.push(blocks[j][i]);

 // Matriz
 const size=ver*4+17;
 const mod=[...Array(size)].map(()=>new Array(size).fill(false));
 const fn=[...Array(size)].map(()=>new Array(size).fill(false));
 const set=(x,y,d)=>{mod[y][x]=d;fn[y][x]=true};
 for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<size&&yy>=0&&yy<size)set(xx,yy,d!==2&&d!==4)}};
 finder(3,3);finder(size-4,3);finder(3,size-4);
 const align=[];
 if(ver>1){const n=Math.floor(ver/7)+2,step=ver===32?26:Math.ceil((ver*4+4)/(n*2-2))*2;align.push(6);for(let p=size-7;align.length<n;p-=step)align.splice(1,0,p)}
 const na=align.length;
 for(let i=0;i<na;i++)for(let j=0;j<na;j++){
  if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))continue;
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(align[i]+dx,align[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
 }
 const bit=(v,i)=>((v>>>i)&1)!==0;
 const drawFormat=mask=>{
  const d=ECL_BITS<<3|mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);
  const b=(d<<10|r)^0x5412;
  for(let i=0;i<=5;i++)set(8,i,bit(b,i));
  set(8,7,bit(b,6));set(8,8,bit(b,7));set(7,8,bit(b,8));
  for(let i=9;i<15;i++)set(14-i,8,bit(b,i));
  for(let i=0;i<8;i++)set(size-1-i,8,bit(b,i));
  for(let i=8;i<15;i++)set(8,size-15+i,bit(b,i));
  set(8,size-8,true);
 };
 drawFormat(0);
 if(ver>=7){
  let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);
  const b=ver<<12|r;
  for(let i=0;i<18;i++){const d=bit(b,i),a=size-11+i%3,c=Math.floor(i/3);set(a,c,d);set(c,a,d)}
 }
 // Datos en zigzag
 let i=0;
 for(let right=size-1;right>=1;right-=2){
  if(right===6)right=5;
  for(let vert=0;vert<size;vert++)for(let j=0;j<2;j++){
   const x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;
   if(!fn[y][x]&&i<cw.length*8){mod[y][x]=bit(cw[i>>>3],7-(i&7));i++}
  }
 }
 // Máscara: se prueban las 8 y se queda la de menor penalización
 const masks=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,
  (x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
 const applyMask=m=>{for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(!fn[y][x]&&masks[m](x,y))mod[y][x]=!mod[y][x]};
 const penalty=()=>{
  let p=0,dark=0;
  for(let a=0;a<size;a++){
   for(const line of [mod[a],mod.map(r=>r[a])]){
    let run=1;
    for(let k=1;k<=size;k++){
     if(k<size&&line[k]===line[k-1])run++;
     else{if(run>=5)p+=run-2;run=1}
    }
    const s=line.map(d=>d?1:0).join('');
    for(const pat of ['10111010000','00001011101'])for(let k=s.indexOf(pat);k>=0;k=s.indexOf(pat,k+1))p+=40;
   }
  }
  for(let y=0;y<size-1;y++)for(let x=0;x<size-1;x++){const c=mod[y][x];if(c===mod[y][x+1]&&c===mod[y+1][x]&&c===mod[y+1][x+1])p+=3}
  mod.forEach(r=>r.forEach(d=>{if(d)dark++}));
  p+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;
  return p;
 };
 let best=0,bestP=Infinity;
 for(let m=0;m<8;m++){applyMask(m);drawFormat(m);const p=penalty();if(p<bestP){bestP=p;best=m}applyMask(m)}
 applyMask(best);drawFormat(best);
 return mod;
}

function svg(text,o={}){
 const m=encode(text),n=m.length,q=o.margin??4,s=n+q*2;
 let d='';
 m.forEach((r,y)=>r.forEach((on,x)=>{if(on)d+=`M${x+q} ${y+q}h1v1h-1z`}));
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges"${o.label?` role="img" aria-label="${o.label}"`:''}>`+
  `<rect width="${s}" height="${s}" fill="${o.light||'#fff'}"/><path d="${d}" fill="${o.dark||'#000'}"/></svg>`;
}

const QR={matrix:encode,svg};
if(typeof module!=='undefined'&&module.exports)module.exports=QR;else root.QR=QR;
})(this);
