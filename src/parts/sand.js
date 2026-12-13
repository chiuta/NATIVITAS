/* NATIVITAS: modul Nisip. Licență: Apache-2.0 */
(function(){'use strict';
const NAT=window.NAT,$=s=>document.querySelector('#tab-nisip '+s),el=NAT.el;
const W=800,H=520,CX=400,CY=260,KEY='nat.sand';
const cv=$('#sd-cv'),ctx=cv.getContext('2d');
const sand=document.createElement('canvas');sand.width=W;sand.height=H;const sx=sand.getContext('2d');
const base=document.createElement('canvas');base.width=W;base.height=H;
(function(){const b=base.getContext('2d');b.fillStyle='#d8bf8a';b.fillRect(0,0,W,H);
 for(let i=0;i<16000;i++){b.fillStyle=Math.random()<.5?'rgba(244,228,185,'+(.25+Math.random()*.4)+')':'rgba(150,118,66,'+(.2+Math.random()*.35)+')';b.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*1.2,1+Math.random()*1.2)}})();
sx.drawImage(base,0,0);
const MODES={sandwork:'Sandwork',sandplay:'Sandplay',sandart:'Sand art'};
const VN=['star','crescent','lantern','crib','pine','serpent'],VNAME={star:'Steaua cu ochi',crescent:'Semiluna',lantern:'Felinarul',crib:'Ieslea',pine:'Bradul',serpent:'Șarpele'};
const VEC=NAT.SEF.map((_,i)=>'v:orb'+i).concat(VN.map(n=>'v:'+n));
function gname(g){if(g.slice(0,2)!=='v:')return g;const k=g.slice(2);if(k.startsWith('orb'))return NAT.SEF[+k.slice(3)].n;return VNAME[k]||k}
const CATS=[['Desenate',VEC],['Crăciun',['⭐','🎄','🎅','🐑','👶','🕯️','🎁','🔔','⛪','🏔️','🌲','❄️','🪔','🏺','🪙']],
 ['Sefirot',NAT.SEF.map(s=>s.em).concat(['🐍','🔥','☤','👁️'])],
 ['Natură',['🌳','🪨','🐚','💧','🌸','🦋','🐦','🐟','🏠','🌉','🚪','🗝️','🌙','☀️']],
 ['Oameni și simboluri',['🧍','🧒','👵','👴','🧑‍🤝‍🧑','🐺','🐉','🕊️','⚓','🪞','🧭','🔱']]];
const QS=['Ce vezi mai întâi în această scenă?','Ce piesă ai pus prima și ce loc ocupă ea în tavă?','Unde este centrul scenei?','Ce este blocat, înconjurat sau singur?','Ce piesă ai muta și unde?','Dă scenei un titlu de trei cuvinte.','Ce simți în corp acum?'];
const DIRS=[['↑',-90],['↗',-45],['→',0],['↘',45],['↓',90],['↙',135],['←',180],['↖',-135]];
const S={used:false,sound:false,mode:'sandwork',tool:'rake',teeth:3,sym:1,mirror:false,size:48,cat:0,glyph:'🎄',items:[],links:[],sel:-1,cells:['','','','','',''],constel:false,vision:false,title:'',t0:0,qi:-1,ans:[],uid:1};
let stroke=false,hov=null,ang=0,linkMode=false,drag=null,last=null,dirty=false,saveT=0,mand=null,clr=0;
function inv(){if(dirty)return;dirty=true;requestAnimationFrame(()=>{dirty=false;draw(ctx,true)})}
/* vector miniatures (unit box -50..50) */
const V={
 orb(c,i){const col=NAT.SEF[i].c,g=c.createRadialGradient(-14,-16,3,0,0,44);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,'rgba(0,0,0,.65)');c.fillStyle=g;c.beginPath();c.arc(0,0,40,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-14,-18,9,5,-.6,0,7);c.fill()},
 star(c){const p=()=>{c.beginPath();for(let k=0;k<10;k++){const r=k%2?18:46,a=-Math.PI/2+k*Math.PI/5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()};p();c.fillStyle='#ffd23a';c.fill();c.strokeStyle='#a56b00';c.lineWidth=2.5;c.stroke();
  c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,13,7,0,0,7);c.fill();c.stroke();c.fillStyle='#2f6bff';c.beginPath();c.arc(0,0,5,0,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(0,0,2.2,0,7);c.fill()},
 crescent(c){c.fillStyle='#f4e7b0';c.strokeStyle='#b89a3c';c.lineWidth=2.5;c.beginPath();c.arc(0,0,40,Math.PI*.2,Math.PI*1.8,false);c.arc(14,-2,32,Math.PI*1.75,Math.PI*.25,true);c.closePath();c.fill();c.stroke()},
 lantern(c){c.strokeStyle='#3a2a10';c.lineWidth=4;c.beginPath();c.arc(0,-36,10,Math.PI,0);c.stroke();c.fillStyle='#3a2a10';c.fillRect(-18,-30,36,7);c.fillRect(-22,30,44,7);
  const g=c.createRadialGradient(0,2,2,0,2,30);g.addColorStop(0,'#fff6c0');g.addColorStop(1,'#ff9a1f');c.fillStyle=g;c.beginPath();c.moveTo(-17,-23);c.lineTo(17,-23);c.lineTo(22,30);c.lineTo(-22,30);c.closePath();c.fill();c.strokeStyle='#3a2a10';c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(0,-23);c.lineTo(0,30);c.stroke();
  c.fillStyle='#ff6a00';c.beginPath();c.ellipse(0,8,5,10,0,0,7);c.fill()},
 crib(c){c.fillStyle='#e6c25a';c.beginPath();c.ellipse(0,0,34,12,0,Math.PI,0);c.fill();c.fillStyle='#fff3c8';c.beginPath();c.ellipse(0,-6,15,8,0,0,7);c.fill();c.fillStyle='#f1c9a0';c.beginPath();c.arc(8,-10,6,0,7);c.fill();
  c.strokeStyle='#6b4a1e';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-36,26);c.lineTo(-24,-4);c.moveTo(36,26);c.lineTo(24,-4);c.moveTo(-30,12);c.lineTo(30,12);c.stroke();c.fillStyle='#8a5e2a';c.beginPath();c.moveTo(-40,-4);c.lineTo(40,-4);c.lineTo(32,14);c.lineTo(-32,14);c.closePath();c.globalCompositeOperation='destination-over';c.fill();c.globalCompositeOperation='source-over'},
 pine(c){c.fillStyle='#5a3a18';c.fillRect(-6,30,12,16);for(let k=0;k<3;k++){const y=-44+k*24,w=20+k*10;c.fillStyle=k%2?'#1f7a4d':'#2a8f5a';c.beginPath();c.moveTo(0,y);c.lineTo(w,y+34);c.lineTo(-w,y+34);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(0,y);c.lineTo(w*.45,y+15);c.lineTo(-w*.45,y+15);c.closePath();c.fill()}},
 serpent(c){c.lineCap='round';c.lineJoin='round';const pts=[];for(let t=0;t<=1;t+=.04)pts.push([-42+t*80,Math.sin(t*Math.PI*3)*18+14-t*30]);
  for(const [w,col] of [[13,'#13573a'],[8,'#2fb36b']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
  const h=pts[pts.length-1];c.fillStyle='#13573a';c.beginPath();c.ellipse(h[0]+4,h[1]-2,11,8,-.5,0,7);c.fill();c.fillStyle='#ffd23a';c.beginPath();c.arc(h[0]+6,h[1]-5,2.6,0,7);c.fill();c.strokeStyle='#d0242c';c.lineWidth=2;c.beginPath();c.moveTo(h[0]+14,h[1]);c.lineTo(h[0]+22,h[1]+3);c.stroke()}};
const okC={};let tofu=null;
function px(g){const t=document.createElement('canvas');t.width=t.height=40;const c=t.getContext('2d');c.font='28px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(g,20,22);return c.getImageData(0,0,40,40).data}
function same(a,b){for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}
function emojiOK(g){if(g in okC)return okC[g];let ok=true;try{const d=px(g);let any=false;for(let i=3;i<d.length;i+=4)if(d[i]){any=true;break}
  if(!tofu)tofu=[px('\u{10FFFF}'),px('\uFFFF'),px('\u{E0FFF}')];ok=any&&!tofu.some(t=>same(t,d))}catch(e){}return okC[g]=ok}
function piece(c,g,x,y,s){if(g.slice(0,2)==='v:'){const k=g.slice(2);c.save();c.translate(x,y);c.scale(s/100,s/100);c.textAlign='left';try{k.startsWith('orb')?V.orb(c,+k.slice(3)):V[k]&&V[k](c)}catch(e){}c.restore();ubtn();return}
 c.textAlign='center';c.textBaseline='middle';
 if(emojiOK(g)){c.font=s+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",serif';c.fillStyle='#000';c.fillText(g,x,y)}
 else{c.save();c.translate(x,y);c.scale(s/100,s/100);c.fillStyle='#e8c15a';c.strokeStyle='#5a3e18';c.lineWidth=3;c.beginPath();c.arc(0,0,38,0,7);c.fill();c.stroke();c.fillStyle='#5a3e18';c.beginPath();c.moveTo(0,-22);c.lineTo(18,0);c.lineTo(0,22);c.lineTo(-18,0);c.closePath();c.fill();c.restore()}}
/* undo / redo: snapshot stack, max 20 */
const U=[],R=[],MAXU=20;
function snap(withSand){return{img:withSand?sx.getImageData(0,0,W,H):null,items:JSON.stringify(S.items),links:JSON.stringify(S.links),used:S.used}}
function pushUndo(withSand){U.push(snap(withSand!==false));if(U.length>MAXU)U.shift();R.length=0;ubtn()}
function applySnap(z){if(z.img)sx.putImageData(z.img,0,0);S.items=JSON.parse(z.items);S.links=JSON.parse(z.links);S.used=z.used;S.sel=-1;$('#sd-selinfo').textContent='Nicio piesă selectată';inv();persist()}
function undo(){stopMandala();if(!U.length)return;const z=U.pop();R.push(snap(!!z.img));applySnap(z);ubtn()}
function redo(){stopMandala();if(!R.length)return;const z=R.pop();U.push(snap(!!z.img));applySnap(z);ubtn()}
function ubtn(){$('#sd-undo').disabled=!U.length;$('#sd-redo').disabled=!R.length}
/* sound */
let ac=null,lastSnd=0;
function burst(len){if(!S.sound||!ac)return;const n=performance.now();if(n-lastSnd<45)return;lastSnd=n;try{const N=Math.floor(ac.sampleRate*.07),b=ac.createBuffer(1,N,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i]=(Math.random()*2-1)*(1-i/N);
 const s=ac.createBufferSource();s.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1400+Math.random()*900;f.Q.value=.7;const g=ac.createGain();g.gain.value=Math.min(.07,.012+len*.002);s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}catch(e){}}
/* symmetry */
function applySym(fn){const n=S.sym,c=sx;for(let k=0;k<n;k++)for(let m=0;m<(S.mirror?2:1);m++){c.save();c.translate(CX,CY);c.rotate(2*Math.PI*k/n);if(m)c.scale(-1,1);c.translate(-CX,-CY);fn(c);c.restore()}}
function rakeSeg(a,b,q){const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);if(L<.5)return;if(!q)burst(L);const nx=-dy/L,ny=dx/L,T=S.teeth;
 applySym(c=>{c.lineCap='round';
  c.strokeStyle='rgba(90,62,24,.62)';c.lineWidth=2.6;c.beginPath();for(let t=0;t<T;t++){const o=(t-(T-1)/2)*8;c.moveTo(a.x+nx*o,a.y+ny*o);c.lineTo(b.x+nx*o,b.y+ny*o)}c.stroke();
  c.strokeStyle='rgba(255,244,210,.55)';c.lineWidth=1.6;c.beginPath();for(let t=0;t<T;t++){const o=(t-(T-1)/2)*8+3;c.moveTo(a.x+nx*o,a.y+ny*o);c.lineTo(b.x+nx*o,b.y+ny*o)}c.stroke()})}
function stamp(kind,p){applySym(c=>{if(kind==='dig'){const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,30);g.addColorStop(0,'rgba(38,100,142,1)');g.addColorStop(.55,'rgba(62,140,182,.85)');g.addColorStop(1,'rgba(62,140,182,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,30,0,7);c.fill()}
 else{c.beginPath();c.arc(p.x,p.y,28,0,7);c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0)}})}
function strokeTo(a,b){if(S.tool==='rake')rakeSeg(a,b);else{const L=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(L/8));for(let i=1;i<=n;i++)stamp(S.tool,{x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n})}}
/* drawing scene */
function draw(c,showSel){c.clearRect(0,0,W,H);c.drawImage(sand,0,0);
 c.strokeStyle='rgba(60,40,10,.55)';c.lineWidth=1.2;c.setLineDash([]);
 for(const [a,b] of S.links){const A=byId(a),B=byId(b);if(A&&B){c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke()}}
 S.items.forEach((it,i)=>{c.fillStyle='rgba(40,25,5,.3)';c.beginPath();c.ellipse(it.x,it.y+it.s*.42,it.s*.38,it.s*.12,0,0,7);c.fill();
  
  piece(c,it.g,it.x,it.y,it.s);
  if(it.dir!=null){const r=it.dir*Math.PI/180,d0=it.s*.62,d1=d0+16,ax=it.x+Math.cos(r)*d0,ay=it.y+Math.sin(r)*d0,bx=it.x+Math.cos(r)*d1,by=it.y+Math.sin(r)*d1;
   c.strokeStyle='#7a1d1d';c.fillStyle='#7a1d1d';c.lineWidth=2;c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
   c.beginPath();c.moveTo(bx+Math.cos(r)*6,by+Math.sin(r)*6);c.lineTo(bx+Math.cos(r+2.5)*6,by+Math.sin(r+2.5)*6);c.lineTo(bx+Math.cos(r-2.5)*6,by+Math.sin(r-2.5)*6);c.fill()}
  if(showSel&&i===S.sel){c.strokeStyle='#e8c15a';c.lineWidth=2.5;c.setLineDash([6,4]);c.beginPath();c.arc(it.x,it.y,it.s*.62,0,7);c.stroke();c.setLineDash([])}});
 if(showSel&&hov)ring(c)}
function ring(c){const T=S.teeth;c.save();c.setLineDash([]);c.lineWidth=1.6;const hl=(r)=>{c.strokeStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(hov.x,hov.y,r,0,7);c.stroke();c.strokeStyle='rgba(60,40,10,.8)';c.beginPath();c.arc(hov.x,hov.y,r+1.6,0,7);c.stroke()};
 if(S.tool==='rake'){const r=(T-1)*4+8;hl(r);c.fillStyle='rgba(60,40,10,.85)';const nx=Math.cos(ang+Math.PI/2),ny=Math.sin(ang+Math.PI/2);for(let t=0;t<T;t++){const o=(t-(T-1)/2)*8;c.beginPath();c.arc(hov.x+nx*o,hov.y+ny*o,2,0,7);c.fill()}}
 else if(S.tool==='smooth'||S.tool==='dig')hl(28);
 else if(S.tool==='mini'){c.globalAlpha=.4;piece(c,S.glyph,hov.x,hov.y,S.size);c.globalAlpha=1}
 c.restore()}
function byId(id){return S.items.find(i=>i.id===id)}
function hit(p){for(let i=S.items.length-1;i>=0;i--){const it=S.items[i];if(Math.hypot(p.x-it.x,p.y-it.y)<=Math.max(it.s*.55,16))return i}return -1}
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function addItem(g,x,y,s){const it={id:S.uid++,g,x,y,s:s||S.size,dir:null};S.items.push(it);return S.items.length-1}
function select(i){S.sel=i;if(i>=0){S.size=S.items[i].s;$('#sd-size').value=S.size;$('#sd-size-v').textContent=S.size}
 $('#sd-selinfo').textContent=i>=0?'Piesa aleasă: '+gname(S.items[i].g):'Nicio piesă selectată';inv()}
function removeItem(i){const it=S.items[i];if(!it)return;S.items.splice(i,1);S.links=S.links.filter(l=>l[0]!==it.id&&l[1]!==it.id);select(-1);persist()}
function startClock(){if(!S.t0&&S.mode==='sandplay'){S.t0=Date.now();tick()}}
/* pointer: one pointer draws; a second finger cancels the stroke and pans the page */
const P=new Map();let pid=null,multi=false,pan=null;
function cen(){let x=0,y=0;P.forEach(p=>{x+=p.x;y+=p.y});return{x:x/P.size,y:y/P.size}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P.size>1){if(pid!==null&&last){cancelStroke()}multi=true;pan=cen();return}
 if(multi)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(ac&&ac.state==='suspended')ac.resume();
 pid=e.pointerId;const p=pt(e);startClock();last=p;drag=null;stroke=false;const i=hit(p);
 if(linkMode){linkMode=false;$('#sd-link').classList.remove('on');if(i>=0&&S.sel>=0&&i!==S.sel){pushUndo(false);const a=S.items[S.sel].id,b=S.items[i].id;if(!S.links.some(l=>(l[0]===a&&l[1]===b)||(l[0]===b&&l[1]===a)))S.links.push([a,b]);NAT.toast('Legătură trasată');inv();persist()}last=null;pid=null;return}
 if(S.tool==='mini'){pushUndo(false);if(i>=0){select(i);drag={dx:S.items[i].x-p.x,dy:S.items[i].y-p.y}}else{select(addItem(S.glyph,p.x,p.y));drag={dx:0,dy:0}}hov=p}
 else if(S.tool==='erase'){if(i>=0){pushUndo(false);removeItem(i)}}
 else{pushUndo(true);stroke=true;S.used=true;if(S.tool!=='rake')stamp(S.tool,p);hov=p;inv()}});
function cancelStroke(){if(stroke&&U.length){const z=U.pop();applySnap(z)}else if(drag&&U.length){applySnap(U.pop())}last=null;drag=null;pid=null;stroke=false;hov=null;ubtn();inv()}
cv.addEventListener('pointermove',e=>{if(P.has(e.pointerId))P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(multi){e.preventDefault();if(P.size>1&&pan){const c=cen();window.scrollBy(pan.x-c.x,pan.y-c.y);pan=c}return}
 if(e.pointerType==='mouse'&&pid===null){hov=pt(e);cv.style.cursor=(S.tool==='rake'||S.tool==='smooth'||S.tool==='dig'||S.tool==='mini')?'none':'crosshair';inv();return}
 if(e.pointerId!==pid||!last)return;e.preventDefault();
 const evs=(e.getCoalescedEvents&&e.getCoalescedEvents())||[];const list=evs.length?evs:[e];
 for(const ev of list){const p=pt(ev);hov=p;
  if(drag&&S.sel>=0){const it=S.items[S.sel];it.x=Math.max(0,Math.min(W,p.x+drag.dx));it.y=Math.max(0,Math.min(H,p.y+drag.dy))}
  else if(S.tool==='rake'||S.tool==='smooth'||S.tool==='dig'){if(Math.hypot(p.x-last.x,p.y-last.y)>1)ang=Math.atan2(p.y-last.y,p.x-last.x);strokeTo(last,p)}
  last=p}inv()});
function up(e){P.delete(e.pointerId);if(multi){if(!P.size){multi=false;pan=null}return}
 if(e.pointerId!==pid)return;if(last){last=null;drag=null;persist()}pid=null;stroke=false;if(e.pointerType!=='mouse'){hov=null;inv()}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{if(e.pointerId===pid&&!multi)cancelStroke();up(e)});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&pid===null){hov=null;inv()}});
cv.addEventListener('touchmove',e=>{if(!cv.classList.contains('scroll'))e.preventDefault()},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
/* UI sync */
function sync(){
 NAT.$$('#tab-nisip [data-mode]').forEach(b=>b.setAttribute('aria-selected',b.dataset.mode===S.mode));
 NAT.$$('#tab-nisip #sd-modes .btn').forEach(b=>b.classList.toggle('on',b.dataset.mode===S.mode));
 NAT.$$('#tab-nisip [data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===S.tool));
 NAT.$$('#tab-nisip [data-m]').forEach(b=>b.hidden=!b.dataset.m.split(' ').includes(S.mode));
 $('#sd-seal').hidden=S.mode==='sandplay';
 $('#sd-timer').hidden=S.mode!=='sandplay';
 $('#sd-q').hidden=!(S.mode==='sandwork'&&S.qi>=0);
 $('#sd-teeth').value=S.teeth;$('#sd-teeth-v').textContent=S.teeth;$('#sd-size').value=S.size;$('#sd-size-v').textContent=S.size;
 $('#sd-sym').value=String(S.sym);$('#sd-mirror').checked=S.mirror;$('#sd-title').value=S.title;
 $('#sd-cpanel').hidden=!S.constel;$('#sd-vpanel').hidden=!S.vision;
 $('#sd-constel').setAttribute('aria-pressed',S.constel);$('#sd-constel').classList.toggle('on',S.constel);
 $('#sd-vision').setAttribute('aria-pressed',S.vision);$('#sd-vision').classList.toggle('on',S.vision);
 $('#sd-glyph').textContent='Piesa aleasă: '+gname(S.glyph);$('#sd-sound').checked=S.sound;
 $('#sd-note').textContent=S.mode==='sandplay'?'Sandplay: joc în tăcere, fără interpretare acum. Scena sigilată se revede după 7 zile.':S.mode==='sandart'?'Sand art: simetria implicită este 8; încearcă și mandala automată.':'Sandwork: construiește scena, apoi apasă butonul pentru cele șapte întrebări.';
 palette();inv()}
function setMode(m){stopMandala();S.mode=m;if(m==='sandart')S.sym=8;else if(S.sym===8)S.sym=1;S.qi=-1;if(m==='sandplay'&&S.items.length&&!S.t0){}sync();if(m==='sandplay')tick();persist()}
function thumb(g){const c=document.createElement('canvas');c.width=c.height=72;piece(c.getContext('2d'),g,36,38,g.slice(0,2)==='v:'?68:50);return c}
function palette(){const cats=$('#sd-cats');cats.replaceChildren(...CATS.map((c,i)=>el('button',{class:'btn'+(i===S.cat?' on':''),role:'tab','aria-selected':i===S.cat,text:c[0],onclick:()=>{S.cat=i;palette();persist()}})));
 $('#sd-pal').replaceChildren(...CATS[S.cat][1].map(g=>el('button',{type:'button','aria-label':'Miniatura '+gname(g),title:gname(g),'aria-pressed':g===S.glyph,onclick:()=>{S.glyph=g;S.tool='mini';sync();persist()}},thumb(g))))}
/* timer */
function tick(){clearInterval(tick.i);if(S.mode!=='sandplay')return;const f=()=>{const s=S.t0?Math.floor((Date.now()-S.t0)/1000):0;$('#sd-timer').textContent='⏳ '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};f();tick.i=setInterval(f,1000)}
/* mandala */
function stopMandala(){if(mand){cancelAnimationFrame(mand.raf);mand=null}$('#sd-mandala').textContent='Mandală automată'}
function startMandala(){if(mand){stopMandala();persist();return}
 pushUndo(true);S.used=true;const n=[3,5,7,9][Math.floor(Math.random()*4)],d=Math.random()<.5?1:2,k=n/d,R=210,ph=Math.random()*6;mand={th:0,prev:null,raf:0};$('#sd-mandala').textContent='Oprește mandala';
 const step=()=>{if(!mand)return;for(let i=0;i<5;i++){mand.th+=.03;const r=R*Math.cos(k*mand.th),a=mand.th+ph,p={x:CX+r*Math.cos(a),y:CY+r*Math.sin(a)};if(mand.prev)rakeSeg(mand.prev,p,true);mand.prev=p}
  inv();if(mand.th>=Math.PI*2*d){stopMandala();persist()}else mand.raf=requestAnimationFrame(step)};mand.raf=requestAnimationFrame(step)}
/* export */
function wrap(c,text,maxW){const out=[];let line='';for(const w of text.split(/\s+/)){const t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t}if(line)out.push(line);return out}
function words(){return S.cells.map(s=>s.trim()).filter(Boolean)}
function render(){const ws=words();let lines=[],sh=0;const t=document.createElement('canvas');const tc=t.getContext('2d');
 if(ws.length){tc.font='italic 26px Georgia,serif';lines=wrap(tc,ws.join('  ·  '),W-40);sh=lines.length*34+24}
 const B=30,TOP=62,BOT=46,OW=W+2*B,OH=TOP+H+sh+BOT+B*.5|0;const o=document.createElement('canvas');o.width=OW;o.height=OH;const c=o.getContext('2d');
 const g=c.createLinearGradient(0,0,OW,OH);g.addColorStop(0,'#8a6236');g.addColorStop(.5,'#5e3f1e');g.addColorStop(1,'#7a5530');c.fillStyle=g;c.fillRect(0,0,OW,OH);
 let r=7;const rnd=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<90;i++){c.strokeStyle='rgba('+(rnd()<.5?'35,20,5':'200,160,100')+','+(.08+rnd()*.12)+')';c.lineWidth=.6+rnd()*1.4;const y=rnd()*OH;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(OW*.3,y+rnd()*8-4,OW*.7,y+rnd()*8-4,OW,y+rnd()*6-3);c.stroke()}
 c.strokeStyle='rgba(255,230,170,.5)';c.lineWidth=2;c.strokeRect(5,5,OW-10,OH-10);c.strokeStyle='rgba(0,0,0,.5)';c.strokeRect(B-3,TOP-3,W+6,H+sh+6);
 const title=S.title.trim()||'Scenă de nisip';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f6e4b0';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=4;c.font='italic 28px Georgia,serif';let ft=28;while(c.measureText(title).width>OW-60&&ft>14){ft-=2;c.font='italic '+ft+'px Georgia,serif'}c.fillText(title,OW/2,TOP/2+4);
 const d=new Date().toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'});c.font='15px Georgia,serif';c.fillText(MODES[S.mode]+'  ·  '+d+'  ·  NATIVITAS',OW/2,TOP+H+sh+BOT/2);c.shadowBlur=0;
 const inner=document.createElement('canvas');inner.width=W;inner.height=H;draw(inner.getContext('2d'),false);c.drawImage(inner,B,TOP);
 if(sh){c.fillStyle='#10163a';c.fillRect(B,TOP+H,W,sh);c.fillStyle='#e8c15a';c.font='italic 26px Georgia,serif';lines.forEach((l,i)=>c.fillText(l,OW/2,TOP+H+12+17+i*34))}
 return o}
function png(){try{render().toBlob(b=>{if(b)NAT.saveBlob('nisip-'+new Date().toISOString().slice(0,10)+'.png',b);else photo()},'image/png')}catch(e){photo()}}
function photo(){try{NAT.showImage('Scena ta de nisip',render().toDataURL('image/png'))}catch(e){NAT.toast('Nu am putut crea imaginea')}}
function ansText(){if(!S.ans.some(Boolean))return '';return QS.map((q,i)=>S.ans[i]?q+'\n  '+S.ans[i]:'').filter(Boolean).join('\n')}
function seal(){let img;try{const o=render(),w=360,h=Math.round(o.height*w/o.width),t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').drawImage(o,0,0,w,h);img=t.toDataURL('image/jpeg',.7)}catch(e){}
 const title=S.title.trim()||(S.ans[5]||'').trim()||'Scenă de nisip';let meta,tx='Mod: '+MODES[S.mode]+'\nTitlu: '+title+'\nPiese: '+(S.items.map(i=>gname(i.g)).join(', ')||'(niciuna)');
 if(S.mode==='sandwork'&&ansText())tx+='\n\n'+ansText();
 if(S.mode==='sandplay'){const d=new Date(Date.now()+7*864e5).toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'});tx+='\n\nde revăzut după 7 zile ('+d+')';meta={revisit:new Date(Date.now()+7*864e5).toISOString().slice(0,10)};NAT.toast('Scenă sigilată. De revăzut după 7 zile: '+d)}
 const ws=words();if(ws.length)tx+='\nVision Board: '+ws.join(' · ');
 const en={type:'scenă',title,text:tx,img};if(meta)en.meta=meta;NAT.journalAdd(en)}
/* persist */
function save(){clearTimeout(saveT);saveT=0;try{const d={mode:S.mode,tool:S.tool,teeth:S.teeth,sym:S.sym,mirror:S.mirror,size:S.size,cat:S.cat,glyph:S.glyph,items:S.items,links:S.links,uid:S.uid,cells:S.cells,constel:S.constel,vision:S.vision,title:S.title,t0:S.t0,ans:S.ans,used:S.used,sound:S.sound};
 let ok=false;try{d.sand=sand.toDataURL('image/jpeg',.8);ok=NAT.Store.set(KEY,d)}catch(e){}if(!ok){try{d.sand=sand.toDataURL('image/jpeg',.5);ok=NAT.Store.set(KEY,d)}catch(e){}}if(!ok){delete d.sand;NAT.Store.set(KEY,d)}}catch(e){}}
function persist(){clearTimeout(saveT);saveT=setTimeout(save,500)}
addEventListener('pagehide',()=>{if(saveT)save()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveT)save()});
function restore(){try{const d=NAT.Store.get(KEY,null);if(!d)return;
 for(const k of ['mode','tool','teeth','sym','mirror','size','cat','glyph','links','uid','cells','constel','vision','title','t0','ans','used','sound'])if(d[k]!==undefined)S[k]=d[k];
 if(Array.isArray(d.items))S.items=d.items;if(!Array.isArray(S.links))S.links=[];if(!MODES[S.mode])S.mode='sandwork';if(!CATS[S.cat])S.cat=0;S.sound=false;
 S.uid=Math.max(S.uid||1,...S.items.map(i=>(i.id||0)+1));
 if(d.sand){const im=new Image();im.onload=()=>{sx.drawImage(im,0,0,W,H);inv()};im.src=d.sand}}catch(e){}}
/* themes */
const TREE=[[0,1],[0,2],[1,2],[1,3],[2,4],[1,5],[2,5],[3,4],[3,5],[4,5],[3,6],[4,7],[5,6],[5,7],[6,7],[6,8],[7,8],[5,8],[6,9],[7,9],[8,9]];
function circ(cx,cy,r){S.sym=1;S.mirror=false;let p=null;for(let k=0;k<=72;k++){const a=k/72*Math.PI*2,q={x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r};if(p)rakeSeg(p,q,true);p=q}}
const THEMES={
 'Iesle'(){const P=[['v:crib',400,360,120],['v:star',400,90,90],['v:lantern',250,330,70],['v:pine',130,290,100],['v:pine',670,300,110],['v:pine',560,380,70],['🐑',300,420,48],['👶',400,330,30],['v:crescent',690,90,60]];P.forEach(p=>addItem(p[0],p[1],p[2],p[3]));
  S.teeth=3;for(let k=-3;k<=3;k++){if(!k)continue;rakeSeg({x:400,y:130},{x:400+k*90,y:H-40},true)}},
 'Arborele Vieții'(){S.sym=1;NAT.SEF.forEach((q,i)=>addItem('v:orb'+i,CX+(q.x-300)*1.45,40+(q.y-150)*.69,i===0||i===9?58:52));const id=i=>S.items[i].id;TREE.forEach(l=>S.links.push([id(l[0]),id(l[1])]))},
 'Cercurile de aur'(){S.teeth=2;circ(335,CY,150);circ(465,CY,150);addItem('v:orb5',335,CY,40);addItem('v:orb5',465,CY,40);addItem('v:orb0',CX,CY,36)},
 'Constelație'(){const P=[[120,380],[210,250],[330,300],[430,170],[560,230],[650,120],[700,300],[560,400],[330,430]];P.forEach((p,i)=>addItem('v:star',p[0],p[1],i===3?64:40));for(let i=0;i<P.length-1;i++)S.links.push([S.items[i].id,S.items[i+1].id]);addItem('v:crescent',90,90,60)}};
let thArm='',thT=0;
function theme(n,b){const busy=S.items.length||S.used;if(busy&&thArm!==n){thArm=n;clearTimeout(thT);NAT.$$('#sd-themes .btn').forEach(x=>x.textContent=x.dataset.t);b.textContent='Sigur? Atinge din nou';thT=setTimeout(()=>{thArm='';b.textContent=n},3000);return}
 thArm='';clearTimeout(thT);b.textContent=n;stopMandala();pushUndo(true);sx.drawImage(base,0,0);S.items=[];S.links=[];S.sel=-1;S.used=true;THEMES[n]();sync();persist();NAT.toast('Tema „'+n+'” a fost așezată')}
$('#sd-themes').replaceChildren(...Object.keys(THEMES).map(n=>el('button',{class:'btn','data-t':n,text:n,onclick:e=>theme(n,e.currentTarget)})));
/* wiring */
NAT.$$('#tab-nisip #sd-modes .btn').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
NAT.$$('#tab-nisip [data-tool]').forEach(b=>b.addEventListener('click',()=>{S.tool=b.dataset.tool;linkMode=false;sync();persist()}));
$('#sd-teeth').addEventListener('input',e=>{S.teeth=+e.target.value;$('#sd-teeth-v').textContent=S.teeth;persist()});
$('#sd-size').addEventListener('input',e=>{S.size=+e.target.value;$('#sd-size-v').textContent=S.size;if(S.sel>=0)S.items[S.sel].s=S.size;inv();persist()});
$('#sd-sym').addEventListener('change',e=>{S.sym=+e.target.value;persist()});
$('#sd-mirror').addEventListener('change',e=>{S.mirror=e.target.checked;persist()});
$('#sd-title').addEventListener('input',e=>{S.title=e.target.value;persist()});
$('#sd-clear').addEventListener('click',e=>{const b=e.currentTarget;if(clr){clearTimeout(clr);clr=0;stopMandala();pushUndo(true);S.used=false;sx.drawImage(base,0,0);S.items=[];S.links=[];S.sel=-1;S.t0=0;S.qi=-1;S.ans=[];S.title='';b.textContent='Șterge tot';sync();tick();persist();NAT.toast('Tava a fost golită')}
 else{b.textContent='Sigur? Atinge din nou';clr=setTimeout(()=>{clr=0;b.textContent='Șterge tot'},3000)}});
$('#sd-constel').addEventListener('click',()=>{S.constel=!S.constel;if(S.constel)S.cat=3;sync();persist()});
$('#sd-vision').addEventListener('click',()=>{S.vision=!S.vision;sync();persist()});
$('#sd-mandala').addEventListener('click',startMandala);
$('#sd-undo').addEventListener('click',undo);$('#sd-redo').addEventListener('click',redo);$('#sd-png').addEventListener('click',png);
$('#sd-sound').addEventListener('change',e=>{S.sound=e.target.checked;if(S.sound&&!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(_){S.sound=false;e.target.checked=false;NAT.toast('Sunetul nu este disponibil')}}if(ac&&ac.state==='suspended')ac.resume();if(S.sound)burst(20);persist()});
$('#sd-center').addEventListener('click',()=>NAT.addToTray(S.glyph));
$('#sd-photo').addEventListener('click',photo);$('#sd-seal').addEventListener('click',seal);$('#sd-seal2').addEventListener('click',seal);
$('#sd-dirs').replaceChildren(...DIRS.map(d=>el('button',{class:'btn','aria-label':'Privește spre '+d[0],text:d[0],onclick:()=>{if(S.sel>=0){S.items[S.sel].dir=d[1];inv();persist()}else NAT.toast('Alege mai întâi o piesă')}})),el('button',{class:'btn',text:'Fără privire',onclick:()=>{if(S.sel>=0){S.items[S.sel].dir=null;inv();persist()}}}));
$('#sd-link').addEventListener('click',e=>{if(S.sel<0){NAT.toast('Alege mai întâi o piesă');return}linkMode=true;e.currentTarget.classList.add('on');NAT.toast('Atinge piesa cu care o legi')});
$('#sd-unlink').addEventListener('click',()=>{if(S.sel<0)return;const id=S.items[S.sel].id;S.links=S.links.filter(l=>l[0]!==id&&l[1]!==id);inv();persist()});
$('#sd-vgrid').replaceChildren(...S.cells.map((_,i)=>el('input',{type:'text',maxlength:40,'aria-label':'Cuvânt sau intenție '+(i+1),placeholder:'Intenția '+(i+1),oninput:e=>{S.cells[i]=e.target.value;persist()}})));
/* questions */
function showQ(){const i=S.qi;if(i<0||i>=QS.length){S.qi=-1;sync();return}
 $('#sd-q').hidden=false;$('#sd-qn').textContent='Întrebarea '+(i+1)+' din '+QS.length;
 let q=QS[i];if(i===1&&S.items[0])q+=' (Prima piesă din listă: '+gname(S.items[0].g)+')';$('#sd-qt').textContent=q;$('#sd-qa').value=S.ans[i]||'';
 $('#sd-qnext').textContent=i===QS.length-1?'Încheie':'Următoarea';$('#sd-qprev').hidden=i===0;$('#sd-q').scrollIntoView({block:'nearest'});}
function saveA(){S.ans[S.qi]=$('#sd-qa').value;if(S.qi===5&&!S.title.trim()&&S.ans[5].trim()){S.title=S.ans[5].trim().slice(0,80);$('#sd-title').value=S.title}}
$('#sd-finish').addEventListener('click',()=>{S.qi=0;sync();showQ()});
$('#sd-qnext').addEventListener('click',()=>{saveA();if(S.qi>=QS.length-1){S.qi=-1;sync();NAT.toast('Reflecția s-a încheiat. Poți sigila scena în jurnal.')}else{S.qi++;showQ()}persist()});
$('#sd-qprev').addEventListener('click',()=>{saveA();S.qi=Math.max(0,S.qi-1);showQ()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){if($('#sd-cv').closest('section').hidden)return;const t=document.activeElement;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)&&t.type!=='range'&&t.type!=='checkbox')return;e.preventDefault();(e.key.toLowerCase()==='y'||e.shiftKey)?redo():undo();return}
 if(e.key!=='Delete'&&e.key!=='Backspace')return;if($('#sd-cv').closest('section').hidden)return;const t=document.activeElement;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;if(S.sel>=0){e.preventDefault();removeItem(S.sel)}});
/* public */
NAT.addToTray=function(g){pushUndo(false);const had=S.items.length>0,j=()=>(Math.random()-.5)*120;const i=addItem(g,CX+j(),CY+j(),S.size);select(i);persist();if(had)NAT.toast('Piesa '+gname(g)+' a fost adăugată în tavă')};
NAT.onTab('nisip',()=>{inv();if(S.mode==='sandplay')tick()});
restore();if(S.sym===8&&S.mode!=='sandart'){}sync();if(S.mode==='sandplay')tick();
})();

(function(){const b=document.getElementById('sd-lock'),cv=document.getElementById('sd-cv'),n=document.getElementById('sd-lockn');if(!b)return;
 function set(blocked){cv.classList.toggle('scroll',!blocked);b.dataset.blocked=String(blocked);b.textContent=blocked?'Permite derularea':'Blochează derularea';n.textContent=blocked?'Desenezi cu degetul; marginile laterale permit derularea paginii.':'Derularea este permisă: atingerea pe tavă derulează pagina; apasă „Blochează derularea” ca să desenezi.'}
 b.addEventListener('click',()=>set(b.dataset.blocked!=='true'));set(true)})();
