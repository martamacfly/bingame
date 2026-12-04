// Imagen para compartir en redes: dibuja el cartón en un canvas de 1080×1350 (formato vertical de Instagram)
// con los colores, letras, iconos y sello del juego que está en pantalla.
// Uso: BingoImg.make({...}) → Promise<Blob> PNG. Nunca lleva el nombre del jugador.
(function(root){
'use strict';
const W=1080,H=1350;

const imgs=new Map();
function loadImg(src){
 if(!imgs.has(src)){
  const p=new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src});
  p.catch(()=>imgs.delete(src));imgs.set(src,p);
 }
 return imgs.get(src);
}
// Los iconos son <symbol> del index.html: se copian a un SVG suelto con su color.
function iconSrc(id,color){
 const s=document.getElementById('i-'+id);if(!s)return null;
 const at=[...s.attributes].filter(a=>a.name!=='id'&&a.name!=='viewBox').map(a=>` ${a.name}="${a.value}"`).join('');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${s.getAttribute('viewBox')||'0 0 24 24'}" width="96" height="96" color="${color}" fill="none"><g${at}>${s.innerHTML}</g></svg>`;
 return'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const icon=(id,color)=>{const s=iconSrc(id,color);return s?loadImg(s).catch(()=>null):Promise.resolve(null)};

// Colores y letras: se leen de styles.css con unos elementos de prueba invisibles,
// así cada juego sale con su estilo sin repetirlo aquí.
function theme(){
 const box=document.createElement('div');
 box.style.cssText='position:absolute;left:-9999px;top:0;width:200px;visibility:hidden';
 box.innerHTML='<div class="grid g4"><div class="cell"></div><div class="cell free"><svg></svg><span class="t">x</span></div><div class="cell on"><i class="stamp"></i></div></div>';
 document.body.append(box);
 const[cell,free,on]=box.querySelectorAll('.cell'),stamp=on.querySelector('.stamp'),freeT=free.querySelector('.t');
 const b=getComputedStyle(document.body),v=n=>b.getPropertyValue(n).trim();
 const c=getComputedStyle(cell),f=getComputedStyle(free),ft=getComputedStyle(freeT),s=getComputedStyle(stamp),tt=getComputedStyle(document.getElementById('toast'));
 const mask=(s.webkitMaskImage&&s.webkitMaskImage!=='none'?s.webkitMaskImage:s.maskImage)||'none';
 const m=mask.match(/^url\(\s*(["']?)(.*)\1\s*\)$/s);
 const t={
  bg:v('--bg'),bg2:v('--bg2'),paper:v('--paper'),cell:v('--cell'),ink:v('--ink'),on:v('--on'),hi:v('--hi'),hiInk:v('--hiInk'),
  accent:v('--accent'),stamp:v('--stamp'),line:v('--line'),muted:v('--muted'),win:v('--win'),winB:v('--winB'),
  r:parseFloat(v('--r'))||14,rc:parseFloat(v('--rc'))||10,
  freeBg:f.backgroundColor,freeB:f.borderTopColor,freeInk:f.color,freeStar:getComputedStyle(free.querySelector('svg')).color,
  freeFont:[ft.fontStyle,ft.fontWeight,ft.fontFamily],
  disp:[tt.fontStyle,tt.fontWeight,tt.fontFamily],upper:tt.textTransform==='uppercase',
  body:[c.fontStyle,c.fontWeight,c.fontFamily],
  stampMask:m?m[2]:null
 };
 box.remove();
 return t;
}
const font=(f,px)=>`${f[0]} ${f[1]} ${px}px ${f[2]}`;

function rr(x,X,Y,w,h,r){
 r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();
}
// Parte el texto en líneas que quepan; baja el tamaño hasta que entre en el hueco.
function fit(x,text,f,maxW,maxH,start,min){
 for(let px=start;px>=min;px--){
  x.font=font(f,px);
  const lines=wrap(x,text,maxW,px===min);
  if(lines&&lines.length*px*1.15<=maxH)return{px,lines};
 }
 x.font=font(f,min);return{px:min,lines:wrap(x,text,maxW,true)};
}
function wrap(x,text,maxW,force){
 const out=[];let cur='';
 for(let w of text.split(/\s+/).filter(Boolean)){
  if(x.measureText(w).width>maxW){
   if(!force)return null;
   // Palabra demasiado larga incluso al mínimo: se corta con guion
   if(cur){out.push(cur);cur=''}
   while(x.measureText(w).width>maxW){let k=w.length-1;while(k>1&&x.measureText(w.slice(0,k)+'-').width>maxW)k--;out.push(w.slice(0,k)+'-');w=w.slice(k)}
  }
  const t=cur?cur+' '+w:w;
  if(x.measureText(t).width<=maxW)cur=t;else{out.push(cur);cur=w}
 }
 if(cur)out.push(cur);
 return out;
}
function oneLine(x,text,f,maxW,start){let px=start;x.font=font(f,px);while(px>20&&x.measureText(text).width>maxW){px-=2;x.font=font(f,px)}return px}

// o: {name, state:'bingo'|'linea'|'juego', size, cells:[{t,free,ic,col}], marks, win:Set, code, time, marked, total, lines, url, site, fxColors}
async function make(o){
 const t=theme();
 const up=s=>t.upper?s.toUpperCase():s;
 try{await Promise.all([document.fonts.load(font(t.disp,60),'BINGO¡Á'),document.fonts.load(font(t.body,30),'Aá'),document.fonts.load(font(t.freeFont,30),'Aá')])}catch(_){}
 const n=o.size;
 const icSize=n===3?62:n===4?48:36;
 const icons=await Promise.all(o.cells.map(c=>c.free?icon('star',t.freeStar):icon(c.ic,c.col)));
 const stampImg=t.stampMask?await loadImg(t.stampMask).catch(()=>null):null;

 const cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const x=cv.getContext('2d');
 x.textBaseline='alphabetic';

 // Fondo y franja inferior
 x.fillStyle=t.bg;x.fillRect(0,0,W,H);
 x.fillStyle=t.bg2;x.fillRect(0,H-220,W,220);

 // Confeti en la cabecera cuando hay bingo
 if(o.state==='bingo'&&o.fxColors&&o.fxColors.length){
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<46;i++){x.save();x.translate(r()*W,r()*215);x.rotate(r()*6.3);x.fillStyle=o.fxColors[i%o.fxColors.length];x.globalAlpha=.55+r()*.4;x.fillRect(-9,-5,18,10);x.restore()}
 }

 // Cabecera: marca y nombre del juego
 x.fillStyle=t.on;x.globalAlpha=.7;x.font=font(t.disp,30);x.fillText(up('Bingame'),64,86);x.globalAlpha=1;
 const tpx=oneLine(x,up(o.name),t.disp,W-128,74);x.fillText(up(o.name),64,96+tpx);

 // El cartón
 const cx=52,cy=236,cw=W-104,ch=866;
 x.save();x.shadowColor='rgba(0,0,0,.32)';x.shadowBlur=40;x.shadowOffsetY=18;
 rr(x,cx,cy,cw,ch,t.r*2.2);x.fillStyle=t.paper;x.fill();x.restore();
 x.fillStyle=t.muted;x.font=font(t.body,30);
 x.fillText('Partida ',cx+34,cy+62);
 const pw=x.measureText('Partida ').width;
 x.fillStyle=t.ink;x.font=font(t.disp,32);x.fillText(o.code,cx+34+pw,cy+62);
 const kw=x.measureText(o.code).width;
 x.fillStyle=t.muted;x.font=font(t.body,30);x.fillText('  ·  '+o.time,cx+34+pw+kw,cy+62);
 x.fillStyle=t.line;x.fillRect(cx+30,cy+88,cw-60,3);

 const gap=n===5?12:16,gx=cx+30,gy=cy+112,gw=cw-60,gh=ch-112-30;
 const w=(gw-gap*(n-1))/n,h=(gh-gap*(n-1))/n,pad=n===5?8:12;
 const base=n===3?40:n===4?32:25;
 o.cells.forEach((c,i)=>{
  const X=gx+(i%n)*(w+gap),Y=gy+Math.floor(i/n)*(h+gap),on=o.marks[i],won=o.win.has(i);
  rr(x,X,Y,w,h,t.rc*2);
  x.fillStyle=c.free?t.freeBg:won?t.win:t.cell;x.fill();
  x.lineWidth=n===5?3:4;x.strokeStyle=c.free?t.freeB:won?t.winB:on?`rgb(${t.stamp})`:t.line;x.stroke();
  // Texto e icono, centrados en bloque
  const f=c.free?t.freeFont:t.body,txt=c.free?up(c.t):c.t;
  const ic=icons[i]?icSize:0,ig=ic?8:0;
  const{px,lines}=fit(x,txt,f,w-pad*2,h-pad*2-ic-ig,base,13);
  const lh=px*1.15,bh=ic+ig+lines.length*lh;let y=Y+(h-bh)/2;
  if(icons[i]){x.drawImage(icons[i],X+(w-ic)/2,y,ic,ic);y+=ic+ig}
  x.fillStyle=c.free?t.freeInk:t.ink;x.textAlign='center';x.font=font(f,px);
  lines.forEach((l,k)=>x.fillText(l,X+w/2,y+lh*k+px*.9));
  x.textAlign='left';
  // Sello encima de lo tachado, como en el juego
  if(on&&!c.free){
   const sz=Math.min(w*.84,h*.94),sx=X+(w-sz)/2,sy=Y+(h-sz)/2;
   const o2=document.createElement('canvas');o2.width=o2.height=Math.ceil(sz);const y2=o2.getContext('2d');
   if(stampImg)y2.drawImage(stampImg,0,0,sz,sz);else{y2.beginPath();y2.arc(sz/2,sz/2,sz/2,0,7);y2.fill()}
   y2.globalCompositeOperation='source-in';
   const g=y2.createRadialGradient(sz*.36,sz*.32,0,sz*.36,sz*.32,sz*.7);
   g.addColorStop(0,`rgba(${t.stamp},.5)`);g.addColorStop(1,`rgba(${t.stamp},.78)`);
   y2.fillStyle=g;y2.fillRect(0,0,sz,sz);
   x.save();x.globalCompositeOperation='multiply';x.drawImage(o2,sx,sy);x.restore();
  }
 });

 // Sello grande: ¡BINGO!, ¡LÍNEA! o que la partida sigue
 const label=up(o.state==='bingo'?'¡BINGO!':o.state==='linea'?'¡Línea!':'¡Jugando!');
 const bpx=o.state==='juego'?60:86;x.font=font(t.disp,bpx);
 const bw=x.measureText(label).width+bpx*.9,bh=bpx*1.45;
 x.save();x.translate(W-60-bw/2,cy+4);x.rotate(-.07);
 x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=24;x.shadowOffsetY=10;
 rr(x,-bw/2,-bh/2,bw,bh,Math.min(t.r*2,bh/2));x.fillStyle=t.hi;x.fill();x.shadowColor='transparent';
 x.lineWidth=5;x.strokeStyle=t.hiInk;x.globalAlpha=.18;rr(x,-bw/2+9,-bh/2+9,bw-18,bh-18,Math.min(t.r*1.6,bh/2));x.stroke();x.globalAlpha=1;
 x.fillStyle=t.hiInk;x.textAlign='center';x.textBaseline='middle';x.fillText(label,0,bpx*.04);
 x.restore();

 // Pie: resumen, invitación y QR para jugar
 const fy=H-220,qs=172,qx=W-64-qs,qy=fy+(220-qs)/2;
 x.fillStyle=t.on;x.font=font(t.body,36);
 const sum=o.state==='bingo'?`Cartón completo en ${o.time}`:`${o.marked} de ${o.total} tachadas · ${o.lines} ${o.lines===1?'línea':'líneas'}`;
 const tw=qx-64-30;
 oneLine(x,sum,t.body,tw,36);x.fillText(sum,64,fy+72);
 x.globalAlpha=.8;oneLine(x,'¿Jugamos? Escanea el QR o entra en',t.body,tw,27);x.fillText('¿Jugamos? Escanea el QR o entra en',64,fy+120);x.globalAlpha=1;
 x.fillStyle=t.hi;oneLine(x,up(o.site),t.disp,tw,36);x.fillText(up(o.site),64,fy+170);
 if(root.QR&&o.url){
  try{
   const m=root.QR.matrix(o.url),q=m.length,ms=qs/(q+6),pd=ms*3; // margen blanco de 3 módulos
   rr(x,qx,qy,qs,qs,12);x.fillStyle='#fff';x.fill();x.fillStyle='#111';
   m.forEach((row,yy)=>row.forEach((v,xx)=>{if(v)x.fillRect(qx+pd+xx*ms,qy+pd+yy*ms,ms+.4,ms+.4)}));
  }catch(_){}
 }

 return new Promise((ok,ko)=>cv.toBlob(b=>b?ok(b):ko(new Error('Sin imagen')),'image/png'));
}

root.BingoImg={make};
})(this);
