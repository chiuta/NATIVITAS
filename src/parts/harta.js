(function(){'use strict';
const N=window.NAT,el=N.el,S=N.Store,R=document.getElementById('tab-harta');
if(!R)return;
const $=(s)=>R.querySelector(s);
const NS='http://www.w3.org/2000/svg';
function sv(tag,a,txt){const e=document.createElementNS(NS,tag);for(const k in a||{})e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
const arr=(k,d)=>{const v=S.get(k,d);return Array.isArray(v)?v:d};
function scrollTo(id){const e=document.getElementById(id);if(e){e.scrollIntoView({behavior:'smooth',block:'start'});const h=e.querySelector('h2');if(h){h.tabIndex=-1;try{h.focus({preventScroll:true})}catch(x){}}}}

/* ===== 1. HARTA ===== */
const TREE=[
{n:'Intuiție',c:'#f2a93b',s:'R',k:[{n:'Relația cu corpul'},{n:'Sonia Choquette'},{n:'Respirație',k:[{n:'Michelle Pacheco'},{n:'Dan Bule'},{n:'Andrew Weil'}]}]},
{n:'Cine/Cum sunt eu?',c:'#4fc3f7',s:'R',k:[{n:'Cheile Genelor'},{n:'Arta biografică'},{n:'Nodul Nord (Rodica Purniche)'},{n:'Shadow Work'}]},
{n:'Credință',c:'#b388ff',s:'R',k:[{n:'Florence Scovel Shinn'},{n:'Biblia'},{n:'Fizica Cuantică'},{n:'What the bleep do we know'},{n:'Experimentează'},{n:'Kybalion'}]},
{n:'Eliberare de trecut',c:'#ef6f6c',s:'L',k:[{n:'Phyllis Krystal'},{n:'Metoda Youen'},{n:'Constelații de familie'},{n:'Cele 4 legăminte (Don Miguel Ruiz)'},{n:'Secretul umbrei (Debbie Ford)'}]},
{n:'Mesaje Vizuale/Auditive/Postura corporală',c:'#66d9a0',s:'L',k:[{n:'Feldenkrais'},{n:'Bonnie Bainbridge Cohen'},{n:'Tehnica Alexander'},{n:'Vision Board'},{n:'Înregistrare audio mesaje'}]},
{n:'Prezența',c:'#f06292',s:'L',k:[{n:'Mindfulness'},{n:'Meditație/Vizualizare/Agenda zilnică',k:[{n:'Notează și Acționează'},{n:'Cheile Secretului'}]},{n:'Wu Wei',k:[{n:'Calea Luptătorului Pașnic'}]}]}];
const CENTER={n:'Vizualizare Creativă',c:'#e8c15a'};
const KYB=['Mentalismul','Corespondența','Vibrația','Polaritatea','Ritmul','Cauza și efectul','Generarea'];
const WUWEI=['Alege un singur lucru mic de făcut.','Observă unde forțezi și relaxează cu 10%.','Fă primul pas în ritmul corpului.','La rezistență: trei respirații, apoi cel mai simplu pas următor.'];
const to=(id)=>()=>scrollTo(id);
const AP={
 resp:['Respirație (tab Călătorie)',()=>{N.goTab('calatorie');setTimeout(()=>{try{const t=document.getElementById('jr-breath');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},150)}],
 leg:['Călătoria „Legături”',()=>{N.startJourney?N.startJourney('legaturi'):N.goTab('calatorie')}],
 nisip:['Tava de nisip',()=>N.goTab('nisip')],
 vb:['Vision Board',to('h-vision')],nn:['Calculatorul Nodului Nord',to('nn')],
 sh:['Shadow Work',()=>{shI=0;shRender();scrollTo('h-shadow')}],
 ms:['Mesaje și afirmații',to('h-mesaje')],ag:['Agenda zilnică',to('h-agenda')],
 pz:['Cronometru de prezență',to('h-prezenta')],po:['Pauză de postură',to('h-postura')]};
const INFO={
'Vizualizare Creativă':{d:'Centrul hărții tale: ideea că imaginile, intențiile și atenția pot orienta ce alegi și ce faci. Ramurile sunt direcții de lectură și practică.'},
'Intuiție':{d:'Cunoaștere imediată, fără raționament explicit. Pe hartă este legată de corp și de respirație.',a:'resp'},
'Relația cu corpul':{d:'Atenția la senzațiile corpului ca sursă de informație: tensiune, căldură, ușurare.',a:'po'},
'Sonia Choquette':{d:'Autoare americană de cărți despre intuiție și dezvoltare personală, între care „Trust Your Vibes”.'},
'Respirație':{d:'Respirația lentă și conștientă este una dintre cele mai simple practici de reglare a atenției și a stării de calm.',a:'resp'},
'Michelle Pacheco':{d:'De explorat.'},'Dan Bule':{d:'De explorat.'},
'Andrew Weil':{d:'Medic american, cunoscut ca promotor al medicinei integrative. Popularizează exercițiul de respirație 4-7-8.',a:'resp'},
'Cine/Cum sunt eu?':{d:'Întrebarea de autocunoaștere: ramura de lecturi și exerciții despre identitate, poveste personală și umbră.',a:'sh'},
'Cheile Genelor':{d:'Probabil „Gene Keys”, sistem simbolic de 64 de „chei” propus de Richard Rudd, folosit pentru reflecție personală. De explorat.'},
'Arta biografică':{d:'Lucrul cu propria poveste de viață prin scris, desen sau alte forme artistice. De explorat.'},
'Nodul Nord (Rodica Purniche)':{d:'În astrologia tradițională, Nodul Nord indică o direcție de creștere. Autoarea: de explorat.',a:'nn'},
'Shadow Work':{d:'Idee pornită de la Jung: aspectele din noi pe care le negăm sau le proiectăm asupra altora pot fi recunoscute și integrate.',a:'sh'},
'Credință':{d:'Încrederea că imaginile și convingerile noastre influențează ce vedem și ce încercăm. Ramură de lecturi de la spiritualitate la fizică.'},
'Florence Scovel Shinn':{d:'Autoare americană (1871–1940), cunoscută pentru „The Game of Life and How to Play It” (1925), despre cuvânt și credință.'},
'Biblia':{d:'Colecția de texte sacre a creștinismului, citită aici ca sursă de credință și simbol.'},
'Fizica Cuantică':{d:'Teoria fizică a lumii atomice. Interpretările spirituale ale ei sunt separate de fizica propriu-zisă și sunt discutate.'},
'What the bleep do we know':{d:'Film din 2004 care îmbină ficțiune și interviuri despre conștiință și fizică cuantică; mulți fizicieni îl critică pentru interpretările sale.'},
'Experimentează':{d:'Invitația de a verifica personal: încearcă o practică câteva zile și notează ce observi.',a:'ag'},
'Kybalion':{d:'Carte din 1908, atribuită „Trei Inițiați”, care rezumă principii ale hermetismului. Cele șapte principii:',x:'kyb'},
'Eliberare de trecut':{d:'Ramura practicilor de a lăsa în urmă legături, tipare și poveri care nu mai sunt ale tale.',a:'leg'},
'Phyllis Krystal':{d:'Autoare și terapeută care a descris exerciții de vizualizare pentru „tăierea legăturilor” (de exemplu în „Cutting the Ties That Bind”).',a:'leg'},
'Metoda Youen':{d:'De explorat.'},
'Constelații de familie':{d:'Metodă de grup creată de Bert Hellinger, care reprezintă relațiile familiei prin figuri sau persoane. Aici poți face o variantă simbolică în nisip.',a:'nisip'},
'Cele 4 legăminte (Don Miguel Ruiz)':{d:'Carte de Don Miguel Ruiz: fii impecabil cu cuvântul, nu lua nimic personal, nu face presupuneri, fă mereu tot ce poți mai bine.'},
'Secretul umbrei (Debbie Ford)':{d:'Carte de Debbie Ford (2002) despre recunoașterea și acceptarea părților negate ale sinelui.',a:'sh'},
'Mesaje Vizuale/Auditive/Postura corporală':{d:'Trei canale prin care ne transmitem mesaje: imagini, sunete și poziția corpului.',a:'po'},
'Feldenkrais':{d:'Moshé Feldenkrais a creat o metodă de învățare prin mișcare lentă și conștientă, pentru a descoperi obiceiuri de mișcare.',a:'po'},
'Bonnie Bainbridge Cohen':{d:'Fondatoarea abordării Body-Mind Centering, despre relația dintre corp, mișcare și minte.',a:'po'},
'Tehnica Alexander':{d:'Tehnica Alexander, creată de F. M. Alexander, se ocupă de obiceiurile de postură și coordonare în mișcările zilnice.',a:'po'},
'Vision Board':{d:'Panou cu imagini și cuvinte care îți reamintesc ce vrei să cultivi.',a:'vb'},
'Înregistrare audio mesaje':{d:'Mesaje scurte, scrise de tine, ascultate zilnic. Aici sinteza vocală le citește cu glas tare.',a:'ms'},
'Prezența':{d:'Capacitatea de a rămâne atent la momentul de față, cu blândețe.',a:'pz'},
'Mindfulness':{d:'Atenție deschisă și fără judecată la prezent; popularizată în Occident prin programele lui Jon Kabat-Zinn.',a:'pz'},
'Meditație/Vizualizare/Agenda zilnică':{d:'Rutina zilnică: o clipă de liniște, câteva imagini ale intenției și pași concreți notați.',a:'ag'},
'Notează și Acționează':{d:'Ideea de a nota intenția și de a o transforma în pași mici, făcuți în aceeași zi.',a:'ag'},
'Cheile Secretului':{d:'De explorat.'},
'Wu Wei':{d:'Concept taoist: acțiune fără forțare, potrivită momentului, fără încordare inutilă. Micro-practică „Cum procedez fără efort”:',x:'ww',a:'pz'},
'Calea Luptătorului Pașnic':{d:'Roman de Dan Millman (1980) despre un gimnast și un mentor, pe tema prezenței și a disciplinei interioare.'}};
/* ===== 1. HARTA ===== */
let selEl=null;
const parentOf=new Map(),ALL=[];
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function leavesOf(n){return n.k&&n.k.length?n.k.flatMap(leavesOf):[n]}
let EX=new Set(arr('nat.explored',[]).filter(x=>typeof x==='string'));
const exSave=()=>S.set('nat.explored',[...EX]);
function shelfAdd(t){const l=arr('nat.shelf',[]).filter(x=>typeof x==='string');if(l.includes(t)){N.toast('Este deja în Bibliotecă');return}l.push(t);S.set('nat.shelf',l);N.toast('Adăugat în Bibliotecă')}
function closeDetail(){$('#h-detail').hidden=true;if(selEl){selEl.classList.remove('sel');selEl=null}}
function isDone(n){const l=leavesOf(n);return l.length>0&&l.every(x=>EX.has(x.n))}
function select(node,g){
 if(selEl)selEl.classList.remove('sel');selEl=g||null;if(g)g.classList.add('sel');
 const inf=INFO[node.n]||{d:'De explorat.'},ap=inf.a&&AP[inf.a],box=$('#h-detail');
 const br=parentOf.get(node);
 const kids=[el('div',{class:'row',style:'justify-content:space-between'},el('h3',{text:node.n,style:'color:'+(node.c||'var(--gold)')}),el('button',{class:'btn',type:'button',text:'Închide',onclick:closeDetail})),
  br?el('span',{class:'chip',text:'Ramura: '+br}):null,el('p',{text:inf.d,style:'margin:6px 0'})];
 if(inf.x==='kyb')kids.push(el('ul',null,KYB.map(x=>el('li',{text:x}))));
 if(inf.x==='ww')kids.push(el('ol',null,WUWEI.map(x=>el('li',{text:x}))));
 const row=el('div',{class:'row'});
 if(ap){kids.push(el('div',null,el('span',{class:'chip',text:'Aplicația'}),el('span',{class:'small mut',text:ap[0]})));
  row.append(el('button',{class:'btn pri',type:'button',text:'Deschide: '+ap[0],onclick:()=>{closeDetail();ap[1]()}}))}
 if(node!==CENTER)row.append(el('button',{class:ap?'btn':'btn pri',type:'button',text:'Adaugă în Bibliotecă',onclick:()=>shelfAdd(node.n)}));
 if(node!==CENTER){
  if(!node.k){const cb=el('input',{type:'checkbox',id:'h-ex','aria-label':'Am explorat: '+node.n});cb.checked=EX.has(node.n);
   cb.addEventListener('change',()=>{cb.checked?EX.add(node.n):EX.delete(node.n);exSave();paint()});
   kids.push(el('label',{for:'h-ex',class:'exl'},cb,' Am explorat'))}
  else{const l=leavesOf(node);kids.push(el('span',{class:'chip',text:'Explorate: '+l.filter(x=>EX.has(x.n)).length+' din '+l.length})) }}
 kids.push(row);box.replaceChildren(...kids);box.hidden=false;
}
/* layout */
const P=46,COL={R:{b:790,l2:945,l3:1115},L:{b:410,l2:255,l3:85}},CAP={b:140,l2:160,l3:150},VW=1200;
function wrap(s,max){const t=s.match(/[^\s\/]+\/?/g)||[s],L=[];let cur='';for(const w of t){const j=cur.endsWith('/')?'':' ';if(cur&&(cur+j+w).length>max){L.push(cur);cur=w}else cur=cur?cur+j+w:w}if(cur)L.push(cur);return L}
const GAP=7;let VH=760;
function layout(side){
 const bs=TREE.filter(b=>b.s===side);let y=0;
 bs.forEach(b=>{const top=y;
  b.k.forEach(c=>{const kids=c.k||[],kh=kids.reduce((s,g)=>s+g.h+GAP,-GAP),bh=Math.max(c.h,kids.length?kh:0);
   if(kids.length){let yy=y+(bh-kh)/2;kids.forEach(g=>{g.y=yy+g.h/2;yy+=g.h+GAP})}
   c.y=y+bh/2;y+=bh+GAP});
  const end=y-GAP,bh=b.h;if(end-top<bh){const pad=(bh-(end-top))/2;b.k.forEach(c=>{c.y+=pad;(c.k||[]).forEach(g=>g.y+=pad)});y+=pad*2}
  b.y=(top+(y-GAP))/2;y+=GAP*2.2});
 return y-GAP*2.2}
function place(side){const used=layout(side);return used}
TREE.forEach(b=>{b.lv='b';b.k.forEach(c=>{c.lv='l2';(c.k||[]).forEach(g=>{g.lv='l3'})})});
TREE.forEach(b=>{box(b);b.k.forEach(c=>{box(c);(c.k||[]).forEach(box)})});
{const uR=layout('R'),uL=layout('L');VH=Math.max(760,Math.ceil(Math.max(uR,uL)+50));
 const sh=(side,u)=>{TREE.filter(b=>b.s===side).forEach(b=>{const o=VH/2-u/2;b.y+=o;b.x=COL[side].b;b.lv='b';b.k.forEach(c=>{c.y+=o;c.x=COL[side].l2;c.lv='l2';(c.k||[]).forEach(g=>{g.y+=o;g.x=COL[side].l3;g.lv='l3'})})})};sh('R',uR);sh('L',uL)}
function box(node){const m=node.lv==='b'?15:node.lv==='l2'?22:21,lines=wrap(node.n,m);const mx=Math.max(...lines.map(l=>l.length));node.lines=lines;node.w=Math.min(CAP[node.lv],mx*6.9+22);node.h=Math.max(38,lines.length*14+14)}
CENTER.x=600;CENTER.y=VH/2;CENTER.w=170;CENTER.h=84;
const view={s:1,cx:600,cy:VH/2};let svgEl=null,hits=[],RING=null,CPCT=null,CELL=[];
const wrapEl=()=>$('#h-svgwrap');
function size(){const r=wrapEl().getBoundingClientRect();return{W:r.width||360,H:r.height||420}}
function fitS(){const z=size();return Math.min(z.W/VW,z.H/VH)}
function applyView(){
 if(!svgEl)return;const z=size(),fs=fitS();view.s=clamp(view.s,fs,4);
 const w=z.W/view.s,h=z.H/view.s;
 view.cx=w>=VW?VW/2:clamp(view.cx,w/2,VW-w/2);view.cy=h>=VH?VH/2:clamp(view.cy,h/2,VH-h/2);
 svgEl.setAttribute('viewBox',(view.cx-w/2)+' '+(view.cy-h/2)+' '+w+' '+h);
 hits.forEach(o=>{const hw=Math.max(o.n.w,44/view.s),hh=Math.min(o.n.h+GAP+10,Math.max(o.n.h,44/view.s));o.r.setAttribute('x',o.n.x-hw/2);o.r.setAttribute('width',hw);o.r.setAttribute('y',o.n.y-hh/2);o.r.setAttribute('height',hh)});
 $('#h-z0').textContent=Math.round(view.s/fs*100)+'%';
}
function initView(){fitAll();if(size().W<700){centerOn(CENTER,1.25);view.s=Math.max(view.s,1.2);applyView()}}
function fitAll(){view.s=0;view.cx=600;view.cy=VH/2;applyView()}
function zoomAt(f,px,py){const z=size(),s0=view.s,wx=view.cx+(px-z.W/2)/s0,wy=view.cy+(py-z.H/2)/s0;view.s=s0*f;applyView();const s=view.s;view.cx=wx-(px-z.W/2)/s;view.cy=wy-(py-z.H/2)/s;applyView()}
function centerOn(nodes,maxS){nodes=[].concat(nodes);if(!nodes.length||wrapEl().hidden)return;const z=size();
 const x0=Math.min(...nodes.map(n=>n.x-n.w/2))-20,x1=Math.max(...nodes.map(n=>n.x+n.w/2))+20,y0=Math.min(...nodes.map(n=>n.y-n.h/2))-20,y1=Math.max(...nodes.map(n=>n.y+n.h/2))+20;
 view.s=Math.min(z.W/(x1-x0),z.H/(y1-y0),maxS||2.2);view.cx=(x0+x1)/2;view.cy=(y0+y1)/2;applyView()}
function ensureVisible(n){const z=size(),w=z.W/view.s,h=z.H/view.s;if(Math.abs(n.x-view.cx)+n.w/2>w/2-8||Math.abs(n.y-view.cy)+n.h/2>h/2-8){view.cx=n.x;view.cy=n.y;applyView()}}
const REG=[];/* {n,g,rect,badge} */
function paint(){
 let tot=0,done=0;TREE.forEach(b=>leavesOf(b).forEach(l=>{tot++;if(EX.has(l.n))done++}));
 const pct=tot?Math.round(done/tot*100):0;
 REG.forEach(o=>{const d=o.n===CENTER?false:isDone(o.n),part=o.n!==CENTER&&!o.n.k&&EX.has(o.n.n);o.g.classList.toggle('ex',d||part);
  if(o.rect&&o.n!==CENTER){o.rect.setAttribute('fill',o.n.c+(d||part?'aa':(o.n.lv==='b'?'55':'26')))}
  if(o.badge)o.badge.setAttribute('visibility',d||part?'visible':'hidden');
  if(o.n!==CENTER){const nm=o.n.n+(d?' (explorat)':'');o.g.setAttribute('aria-label',nm)}});
 if(RING)RING.setAttribute('stroke-dasharray',pct+' '+(100-pct));
 if(CPCT)CPCT.textContent=pct+'% explorat';
 $('#h-prog').textContent='Explorat: '+done+' din '+tot+' ('+pct+'%)';
 R.querySelectorAll('#h-list button[data-n]').forEach(b=>{const n=ALL.find(x=>x.n===b.dataset.n);if(n)b.classList.toggle('ex',isDone(n))});
}
function drawMap(){
 const svg=sv('svg',{id:'h-svg',viewBox:'0 0 1200 '+VH,role:'group','aria-label':'Harta Vizualizării Creative'});svgEl=svg;
 const eg=sv('g',{fill:'none','stroke-width':2,opacity:.75}),ng=sv('g');svg.append(eg,ng);
 const edge=(a,b,c)=>{const dir=b.x>a.x?1:-1,x1=a===CENTER?a.x+dir*95:a.x+dir*a.w/2,x2=b.x-dir*b.w/2,mx=(x1+x2)/2;eg.append(sv('path',{d:`M${x1},${a.y} C${mx},${a.y} ${mx},${b.y} ${x2},${b.y}`,stroke:c}))};
 let gestured=false;svg._g=()=>gestured;
 function node(n,color){const g=sv('g',{class:'hn',tabindex:0,role:'button','aria-label':n.n}),big=n.lv==='b';
  const hit=sv('rect',{class:'hit',fill:'transparent'});g.append(hit);hits.push({n,r:hit});
  const rect=sv('rect',{x:n.x-n.w/2,y:n.y-n.h/2,width:n.w,height:n.h,rx:n.h/2>19?14:19,fill:color+(big?'55':'26'),stroke:color});g.append(rect);
  const t=sv('text',{x:n.x,'text-anchor':'middle',fill:'#f3ecd8','font-size':big?13:12,'font-weight':big?700:400});
  n.lines.forEach((l,i)=>t.append(sv('tspan',{x:n.x,y:n.y-(n.lines.length-1)*7+i*14+4},l)));g.append(t);
  const badge=sv('g',{visibility:'hidden',class:'bdg'});badge.append(sv('circle',{cx:n.x+n.w/2-2,cy:n.y-n.h/2+2,r:8,fill:'#1f9d5a',stroke:'#fff','stroke-width':1}),sv('text',{x:n.x+n.w/2-2,y:n.y-n.h/2+6,'text-anchor':'middle','font-size':11,fill:'#fff','font-weight':700},'✓'));g.append(badge);
  g.addEventListener('click',()=>{if(svg._moved())return;select(n,g)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(n,g)}});
  g.addEventListener('focus',()=>ensureVisible(n));
  REG.push({n,g,rect,badge});ng.append(g)}
 TREE.forEach(b=>{box(b);ALL.push(b);b.k.forEach(c=>{box(c);ALL.push(c);(c.k||[]).forEach(g=>{box(g);ALL.push(g)})})});
 TREE.forEach(b=>{edge(CENTER,b,b.c);b.k.forEach(c=>{edge(b,c,b.c);(c.k||[]).forEach(g=>edge(c,g,b.c))})});
 TREE.forEach(b=>{node(b,b.c);b.k.forEach(c=>{c.c=b.c;node(c,b.c);(c.k||[]).forEach(g=>{g.c=b.c;node(g,b.c)})})});
 const cg=sv('g',{class:'hn',tabindex:0,role:'button','aria-label':CENTER.n});
 cg.append(sv('ellipse',{cx:600,cy:VH/2,rx:85,ry:42,fill:'#e8c15a33',stroke:'#e8c15a'}));
 cg.append(sv('ellipse',{cx:600,cy:VH/2,rx:92,ry:49,fill:'none',stroke:'rgba(255,255,255,.15)','stroke-width':5}));
 RING=sv('ellipse',{cx:600,cy:VH/2,rx:92,ry:49,fill:'none',stroke:'#3ddc84','stroke-width':5,pathLength:100,'stroke-dasharray':'0 100','stroke-linecap':'butt',class:'ring'});cg.append(RING);
 const ct=sv('text',{x:600,'text-anchor':'middle',fill:'#ffe9a8','font-size':16,'font-weight':700});ct.append(sv('tspan',{x:600,y:VH/2-4},'Vizualizare'),sv('tspan',{x:600,y:VH/2+14},'Creativă'));cg.append(ct);
 CPCT=sv('text',{x:600,y:VH/2+31,'text-anchor':'middle',fill:'#bfeccf','font-size':11},'0% explorat');cg.append(CPCT);
 cg.addEventListener('click',()=>{if(svg._moved())return;select(CENTER,cg)});cg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(CENTER,cg)}});
 REG.push({n:CENTER,g:cg});ng.append(cg);
 /* pointer: drag-pan + pinch-zoom */
 const w=wrapEl(),ptrs=new Map();let drag=null,pin=null,mv=false,mvT=0;
 svg._moved=()=>mv||Date.now()-mvT<250;
 const rel=e=>{const r=w.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 w.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;ptrs.set(e.pointerId,rel(e));mv=false;
  if(ptrs.size===1)drag={p:rel(e),cx:view.cx,cy:view.cy,on:false};
  else if(ptrs.size===2){const [a,b]=[...ptrs.values()],z=size(),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;pin={d:Math.hypot(a.x-b.x,a.y-b.y)||1,s:view.s,wx:view.cx+(mx-z.W/2)/view.s,wy:view.cy+(my-z.H/2)/view.s};drag=null;mv=true}});
 w.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,rel(e));const z=size();
  if(pin&&ptrs.size>=2){const [a,b]=[...ptrs.values()],mx=(a.x+b.x)/2,my=(a.y+b.y)/2,d=Math.hypot(a.x-b.x,a.y-b.y)||1;view.s=pin.s*d/pin.d;applyView();view.cx=pin.wx-(mx-z.W/2)/view.s;view.cy=pin.wy-(my-z.H/2)/view.s;applyView();e.preventDefault();return}
  if(drag){const p=rel(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y;if(!drag.on&&Math.hypot(dx,dy)>6){drag.on=true;mv=true;try{w.setPointerCapture(e.pointerId)}catch(x){}w.classList.add('pan')}
   if(drag.on){view.cx=drag.cx-dx/view.s;view.cy=drag.cy-dy/view.s;applyView()}}});
 const up=e=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(ptrs.size<2)pin=null;if(ptrs.size===0){drag=null;w.classList.remove('pan');mvT=Date.now();mv=false}else if(ptrs.size===1){const [p]=[...ptrs.values()];drag={p,cx:view.cx,cy:view.cy,on:true}}};
 w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
 w.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();const p=rel(e);zoomAt(e.deltaY<0?1.2:1/1.2,p.x,p.y)}},{passive:false});
 w.addEventListener('keydown',e=>{if(e.target!==w)return;const st=60/view.s,z=size();
  const m={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];
  if(m){e.preventDefault();view.cx+=m[0];view.cy+=m[1];applyView()}else if(e.key==='+'||e.key==='='){zoomAt(1.25,z.W/2,z.H/2)}else if(e.key==='-'||e.key==='_'){zoomAt(.8,z.W/2,z.H/2)}else if(e.key==='0'){e.preventDefault();fitAll()}});
 w.replaceChildren(svg);
}
function drawList(){
 TREE.forEach(b=>{parentOf.set(b,CENTER.n);b.k.forEach(c=>{parentOf.set(c,b.n);(c.k||[]).forEach(g=>parentOf.set(g,b.n+' › '+c.n))})});
 const mk=(n,c)=>{const li=el('li',null,el('button',{type:'button','data-n':n.n,style:'border-left-color:'+(c||'#e8c15a'),text:n.n,onclick:()=>select(n,null)}));if(n.k)li.append(el('ul',null,n.k.map(k=>mk(k,c))));return li};
 $('#h-list').replaceChildren(el('ul',null,el('li',null,el('button',{type:'button',style:'border-left-color:#e8c15a',text:CENTER.n,onclick:()=>select(CENTER,null)}),el('ul',null,TREE.map(b=>mk(b,b.c))))));
}
let viewMode='map';
function setView(m){viewMode=m;const map=m==='map';$('#h-svgwrap').hidden=!map;$('#h-zoom').hidden=!map;$('#h-list').hidden=map;$('#h-v-map').setAttribute('aria-pressed',map);$('#h-v-list').setAttribute('aria-pressed',!map);
 if(map)requestAnimationFrame(()=>{applyView()})}
drawList();drawMap();paint();
$('#h-v-map').onclick=()=>{setView('map');if(!R.hidden)setTimeout(initView,30)};$('#h-v-list').onclick=()=>setView('list');
const zc=()=>{const z=size();return[z.W/2,z.H/2]};
$('#h-zp').onclick=()=>zoomAt(1.3,...zc());$('#h-zm').onclick=()=>zoomAt(1/1.3,...zc());$('#h-z0').onclick=fitAll;
const phone=matchMedia('(max-width:699px)').matches;
setView(phone?'list':'map');
addEventListener('resize',()=>{if(!R.hidden&&viewMode==='map')applyView()});
let firstShow=true;
N.onTab('harta',()=>{if(viewMode==='map'){requestAnimationFrame(()=>{if(firstShow){firstShow=false;initView()}else applyView()})}});
/* search */
function search(){
 const q=norm($('#h-q').value.trim()),qn=$('#h-qn');let hit=[];
 if(q){hit=ALL.filter(n=>norm(n.n).includes(q)||norm((INFO[n.n]||{}).d).includes(q));if(norm(CENTER.n).includes(q))hit.push(CENTER)}
 const set=new Set(hit);
 REG.forEach(o=>{o.g.classList.toggle('hit',!!q&&set.has(o.n));o.g.classList.toggle('dim',!!q&&!set.has(o.n))});
 R.querySelectorAll('#h-list button[data-n]').forEach(b=>{const n=ALL.find(x=>x.n===b.dataset.n);b.classList.toggle('hit',!!q&&!!n&&set.has(n));b.classList.toggle('dim',!!q&&!(n&&set.has(n)))});
 qn.textContent=!q?'':hit.length?hit.length+(hit.length===1?' potrivire':' potriviri'):'Nicio potrivire';
 return hit}
$('#h-q').addEventListener('input',()=>{const h=search();if(h.length&&h.length<=6&&viewMode==='map')centerOn(h,1.5)});
$('#h-q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const h=search();if(h.length)(viewMode==='map'?centerOn(h.length===1?h:h,1.6):0)}else if(e.key==='Escape'){$('#h-q').value='';search()}});
/* tour */
const TOUR=[['Cine/Cum sunt eu?','Începe cu tine: întrebarea „cine sunt?” dă direcția celorlalte ramuri.'],['Intuiție','Apoi exersează ascultarea corpului și a respirației, prima ta sursă de informație fină.'],['Prezența','Aduce atenția în clipa de acum: o bază calmă pentru tot ce urmează.'],['Mesaje Vizuale/Auditive/Postura corporală','Dă formă intențiilor prin imagini, cuvinte rostite și postura corpului.'],['Eliberare de trecut','Lasă ce nu mai este al tău, ca să rămână loc pentru ce vrei să cultivi.'],['Credință','La final, privește convingerile care te susțin și verifică-le prin propriul experiment.']];
let tI=-1;
function tourShow(){
 const [nm,txt]=TOUR[tI],b=TREE.find(x=>x.n===nm);
 $('#h-tourbox').hidden=false;$('#h-map').classList.add('touring');$('#h-tour-n').textContent='Pasul '+(tI+1)+' din '+TOUR.length+': '+nm;$('#h-tour-t').textContent=txt;
 $('#h-tour-p').disabled=tI===0;$('#h-tour-x').textContent=tI===TOUR.length-1?'Încheie ✓':'Următorul ›';
 if(selEl)selEl.classList.remove('sel');const o=REG.find(r=>r.n===b);if(o){o.g.classList.add('sel');selEl=o.g}
 if(viewMode==='map'){applyView();centerOn([b,...b.k,...b.k.flatMap(c=>c.k||[])],2)}
 else{const bt=R.querySelector('#h-list button[data-n="'+nm.replace(/"/g,'\\"')+'"]');if(bt)bt.scrollIntoView({behavior:'smooth',block:'center'})}
}
function tourStop(){tI=-1;$('#h-tourbox').hidden=true;$('#h-map').classList.remove('touring');requestAnimationFrame(applyView);if(selEl){selEl.classList.remove('sel');selEl=null}}
$('#h-tour').onclick=()=>{closeDetail();tI=0;tourShow();requestAnimationFrame(()=>{tourShow();$('#h-map').scrollIntoView({block:'start',behavior:'smooth'})})};
$('#h-tour-p').onclick=()=>{if(tI>0){tI--;tourShow()}};
$('#h-tour-x').onclick=()=>{if(tI>=TOUR.length-1){tourStop();N.toast('Parcurs încheiat. Alege ce vrei să explorezi.');return}tI++;tourShow()};
$('#h-tour-s').onclick=tourStop;
$('#h-tour-d').onclick=()=>{const b=TREE.find(x=>x.n===TOUR[tI][0]);const o=REG.find(r=>r.n===b);select(b,o&&o.g)};

/* ===== 2. NODUL NORD ===== */
const SIGNS=['Berbec','Taur','Gemeni','Rac','Leu','Fecioară','Balanță','Scorpion','Săgetător','Capricorn','Vărsător','Pești'];
const NNTXT=['Curajul de a începe și de a alege pentru tine, fără a aștepta mereu acordul celorlalți. Întrebare de reflecție: ce aș porni azi dacă nu aș cere nicio aprobare?',
'Răbdarea, stabilitatea și bucuria lucrurilor simple, a corpului și a pământului. Întrebare: ce merită să cultiv încet, fără grabă?',
'Curiozitatea, dialogul și învățatul de la oricine; a pune întrebări în loc de a avea răspunsuri gata. Întrebare: ce aș vrea să aflu fără să știu dinainte concluzia?',
'Grija, apartenența și ascultarea nevoilor emoționale, ale tale și ale celor apropiați. Întrebare: unde pot lăsa garda jos?',
'Expresia creativă, bucuria și curajul de a te arăta cu inima deschisă. Întrebare: ce aș crea doar pentru plăcerea de a o face?',
'Ordinea, discernământul și serviciul concret, prin rutine mici și sănătoase. Întrebare: ce gest zilnic, simplu, mi-ar face viața mai limpede?',
'Cooperarea, ascultarea celuilalt și căutarea unei măsuri între ce vrei tu și ce vor ceilalți. Întrebare: unde pot construi ceva împreună?',
'Profunzimea, sinceritatea și transformarea; a rămâne prezent și în ceea ce e incomod. Întrebare: ce adevăr evit și ce s-ar schimba dacă l-aș privi?',
'Căutarea sensului, orizontul larg și încrederea; a ridica privirea dincolo de detalii. Întrebare: ce m-ar duce mai departe, spre ceva ce nu cunosc?',
'Responsabilitatea, structura și perseverența pe termen lung; asumarea unei direcții. Întrebare: ce obiectiv aș susține pas cu pas, luni la rând?',
'Perspectiva de ansamblu, prietenia, ideile noi și apartenența la ceva mai mare decât tine. Întrebare: cui sau cărei cauze aș putea aduce ceva al meu?',
'Compasiunea, imaginația și încrederea; a lăsa loc intuiției și liniștii, fără control permanent. Întrebare: ce pot lăsa să se întâmple de la sine?'];
/* Tabelul tipărit al utilizatorului: [semn, an, lună, zi, aproximativ?] */
const PT=[['Berbec',1949,1,21],['Berbec',1967,8,20],['Berbec',1986,4,27],['Berbec',2004,12,1],['Taur',1947,7,5],['Taur',1966,2,20],['Taur',1984,9,12],['Taur',2003,5,15,1],['Gemeni',1945,12,16],['Gemeni',1964,8,26],['Gemeni',1983,3,17],['Gemeni',2001,10,25],['Rac',1944,6,3],['Rac',1962,12,24],['Rac',1981,9,21],['Rac',2000,4,6],['Leu',1942,11,4],['Leu',1961,6,11],['Leu',1980,1,6],['Fecioară',1941,1,16,2],['Fecioară',1959,12,16],['Fecioară',1978,7,6],['Fecioară',1997,1,26],['Balanță',1939,10,9],['Balanță',1958,6,17],['Balanță',1977,1,8],['Balanță',1995,8,5],['Scorpion',1938,3,22],['Scorpion',1956,10,5],['Scorpion',1975,7,11],['Scorpion',1994,2,7],['Săgetător',1936,9,2],['Săgetător',1955,4,4],['Săgetător',1973,10,28],['Săgetător',1992,8,15,1],['Capricorn',1953,10,9],['Capricorn',1972,4,28],['Capricorn',1990,11,19],['Vărsător',1952,3,28],['Vărsător',1970,11,3],['Vărsător',1989,5,23],['Vărsător',2008,1,18],['Pești',1950,7,27],['Pești',1969,4,20],['Pești',1987,12,3],['Pești',2006,6,15,1]];
const r2d=Math.PI/180,n360=x=>((x%360)+360)%360;
function jd(y,m,d,h){if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5+h/24}
/* Meeus, Astronomical Algorithms, cap. 47: nodul mediu + corecții periodice pentru nodul adevărat */
function omegaMean(J){const T=(J-2451545)/36525;return n360(125.0445479-1934.1362891*T+0.0020754*T*T+T*T*T/467441-T*T*T*T/60616000)}
function omegaTrue(J){const T=(J-2451545)/36525,D=297.8501921+445267.1114034*T-0.0018819*T*T,M=357.5291092+35999.0502909*T,F=93.272095+483202.0175233*T-0.0036539*T*T,Lp=218.3164477+481267.88123421*T-0.0015786*T*T;
 return n360(omegaMean(J)-1.4979*Math.sin(2*(D-F)*r2d)-0.15*Math.sin(M*r2d)-0.1226*Math.sin(2*D*r2d)+0.1176*Math.sin(2*F*r2d)-0.0801*Math.sin(2*(Lp-F)*r2d))}
const omegaOf=mode=>mode==='mean'?omegaMean:omegaTrue;
/* fusuri orare: reguli aproximative de oră de vară */
function lastSun(y,m){const dim=new Date(Date.UTC(y,m,0)).getUTCDate();let d=dim;while(new Date(Date.UTC(y,m-1,d)).getUTCDay()!==0)d--;return d}
function nthSun(y,m,n){let d=1,c=0;for(;;d++){if(new Date(Date.UTC(y,m-1,d)).getUTCDay()===0&&++c===n)return d}}
const ZONES={ro:{std:2,t:'eu',from:1979},eu0:{std:0,t:'eu',from:1980},eu1:{std:1,t:'eu',from:1980},eu2:{std:2,t:'eu',from:1980},ny:{std:-5,t:'us'},utc:{std:0,t:'none'}};
function dstOn(z,y,m,d,hUTC){const Z=ZONES[z]||ZONES.ro,J=jd(y,m,d,hUTC);
 if(Z.t==='eu'){if(y<Z.from)return false;const endM=y>=1996?10:9;return J>=jd(y,3,lastSun(y,3),1)&&J<jd(y,endM,lastSun(y,endM),1)}
 if(Z.t==='us'){if(y<1967)return false;const a=y>=2007?[3,nthSun(y,3,2)]:y>=1987?[4,nthSun(y,4,1)]:[4,lastSun(y,4)],b=y>=2007?[11,nthSun(y,11,1)]:[10,lastSun(y,10)];return J>=jd(y,a[0],a[1],7)&&J<jd(y,b[0],b[1],6)}
 return false}
function toUTC(z,y,m,d,hL){const Z=ZONES[z]||ZONES.ro;let h=hL-Z.std;if(dstOn(z,y,m,d,h))h-=1;return jd(y,m,d,h)}
function validDate(v){const mt=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!mt)return null;const y=+mt[1],m=+mt[2],d=+mt[3],t=new Date(Date.UTC(y,m-1,d));if(t.getUTCFullYear()!==y||t.getUTCMonth()!==m-1||t.getUTCDate()!==d)return null;if(y<1800||y>2200)return null;return[y,m,d]}
function validTime(v){const mt=/^(\d{1,2}):(\d{2})/.exec(v||'');if(!mt)return null;const a=+mt[1],b=+mt[2];return a<24&&b<60?a+b/60:null}
const MON=['ian','feb','mar','apr','mai','iun','iul','aug','sep','oct','nov','dec'];
const fmtJ=J=>{const t=new Date(Math.round((J-2440587.5)*864e5));return t.getUTCDate()+' '+MON[t.getUTCMonth()]+' '+t.getUTCFullYear()};
const sgn=(f,J)=>Math.floor(f(J)/30);
function findChange(f,J0,dir){const s0=sgn(f,J0);let a=J0,b=J0;for(let i=0;i<9000;i++){b=a+dir;if(sgn(f,b)!==s0){let lo=a,hi=b;for(let k=0;k<30;k++){const mid=(lo+hi)/2;if(sgn(f,mid)===s0)lo=mid;else hi=mid}return{J:(lo+hi)/2,to:sgn(f,hi)}}a=b}return null}
function nodeAt(y,m,d,hLocal,mode,zone){const J=toUTC(zone||'ro',y,m,d,hLocal==null?12:hLocal),o=omegaOf(mode||'true')(J),i=Math.floor(o/30);return{deg:o,sign:i,inDeg:o-30*i,J}}
N.hartaNod=(y,m,d,h,mode)=>nodeAt(y,m,d,h,mode||'true','ro');
const dm=x=>{const d=Math.floor(x),m=Math.min(59,Math.floor((x-d)*60));return d+'°'+String(m).padStart(2,'0')+'′'};
/* validare față de tabel */
let VAL=null;
function validate(){if(VAL)return VAL;const out={rows:[],mean:{s:0,n:0},tru:{s:0,n:0}};
 for(const mode of ['mean','true']){const f=omegaOf(mode),ch=[];let p=sgn(f,jd(1936,1,1,0));for(let t=jd(1936,1,1,0)+1;t<jd(2010,1,1,0);t++){const s=sgn(f,t);if(s!==p){ch.push([t,s]);p=s}}
  PT.forEach((r,i)=>{const si=SIGNS.indexOf(r[0]),J=jd(r[1],r[2],r[3],0);let best=null;for(const [t,s] of ch)if(s===si&&(best==null||Math.abs(t-J)<Math.abs(best-J)))best=t;const e=best==null?null:best-J;
   out.rows[i]=out.rows[i]||{r};out.rows[i][mode]=e;
   const used=!r[4]&&e!=null&&Math.abs(e)<120;const k=mode==='mean'?out.mean:out.tru;if(used){k.s+=Math.abs(e);k.n++}})}
 out.maeMean=out.mean.s/out.mean.n;out.maeTrue=out.tru.s/out.tru.n;return VAL=out}
let nnMode=S.get('nat.nodmode','true')==='mean'?'mean':'true',nnZone=S.get('nat.nodzone','ro');if(!ZONES[nnZone])nnZone='ro';
let nnRes=null;
function setMode(m){nnMode=m;S.set('nat.nodmode',m);$('#nn-m-t').setAttribute('aria-pressed',m==='true');$('#nn-m-m').setAttribute('aria-pressed',m==='mean');nnCalc()}
function nnCalc(){
 const v=$('#nn-d').value,out=$('#nn-out'),ch=$('#nn-ch');nnRes=null;ch.replaceChildren();
 if(!v){out.replaceChildren(el('p',{class:'mut',text:'Alege o dată pentru a vedea rezultatul.'}));return}
 const dt=validDate(v);if(!dt){out.replaceChildren(el('p',{class:'warn',role:'alert',text:'Data nu este validă. Alege o dată între anii 1800 și 2200.'}));return}
 const tv=$('#nn-h').value;let h=null;if(tv){h=validTime(tv);if(h==null){out.replaceChildren(el('p',{class:'warn',role:'alert',text:'Ora nu este validă. Folosește formatul ȘȘ:MM sau las-o goală.'}));return}}
 nnZone=$('#nn-z').value;if(!ZONES[nnZone])nnZone='ro';S.set('nat.nodzone',nnZone);
 const [y,m,d]=dt,r=nodeAt(y,m,d,h,nnMode,nnZone),other=nodeAt(y,m,d,h,nnMode==='true'?'mean':'true',nnZone);
 const s=SIGNS[r.sign],so=SIGNS[(r.sign+6)%12],south=(r.deg+180)%360,modeName=nnMode==='true'?'adevărat':'mediu';
 const f=omegaOf(nnMode),prev=findChange(f,r.J,-1),next=findChange(f,r.J,1);
 nnRes={date:v,time:tv,n:s,nd:dm(r.inDeg),s:so,sd:dm(south%30),txt:NNTXT[r.sign],mode:modeName};
 const kids=[el('div',{class:'big'},'☊ Nodul Nord '+modeName+': '+s+' '+nnRes.nd),el('div',{class:'mut'},'☋ Nodul Sud: '+so+' '+nnRes.sd),
  el('p',{text:NNTXT[r.sign]}),el('p',{class:'small mut',text:'Direcția de creștere în tradiția astrologică: un prompt de reflecție, nu o predicție.'})];
 if(other.sign!==r.sign)kids.push(el('p',{class:'warn small',text:'Atenție: nodul '+(nnMode==='true'?'mediu':'adevărat')+' cade în '+SIGNS[other.sign]+'. Tabelul tău tipărit poate urma oricare dintre cele două; verifică și acolo.'}));
 out.replaceChildren(...kids);
 const rows=[];
 if(prev)rows.push(el('tr',null,el('td',{text:'Schimbarea anterioară'}),el('td',{text:fmtJ(prev.J)+' (intrare în '+s+', din '+SIGNS[prev.to]+')'})));
 if(next)rows.push(el('tr',null,el('td',{text:'Schimbarea următoare'}),el('td',{text:fmtJ(next.J)+' (trece în '+SIGNS[next.to]+')'})));
 if(rows.length){ch.append(el('table',{class:'nntb','aria-label':'Schimbări de semn în jurul datei nașterii'},el('caption',{class:'small mut',text:'Schimbări de semn (nod '+modeName+', date UTC, aproximativ)'}),el('tbody',null,rows)));
  const near=[prev,next].filter(Boolean).some(x=>Math.abs(x.J-r.J)<30);if(near)ch.append(el('p',{class:'warn small',text:'Data ta este la mai puțin de o lună de o schimbare de semn: rezultatul depinde de convenție (adevărat sau mediu) și de ora exactă.'}))}
}
const nnNote=()=>{const v=validate();$('#nn-note').textContent='Validare față de tabelul tău ('+v.tru.n+' date): eroare medie absolută '+v.maeTrue.toFixed(1).replace('.',',')+' zile pentru nodul adevărat și '+v.maeMean.toFixed(1).replace('.',',')+' zile pentru nodul mediu. De aceea nodul adevărat este implicit. Poți comuta oricând. Detalii mai jos.'};
function nnTable(){const v=validate(),fe=e=>e==null?'—':(e>0?'+':'')+Math.round(e);
 const body=v.rows.map(o=>{const r=o.r,ex=r[4]?' *':'';return el('tr',{class:Math.abs(o.true)>10&&Math.abs(o.mean)<=10?'mn':''},el('td',{text:r[0]}),el('td',{text:r[3]+' '+MON[r[2]-1]+' '+r[1]+ex}),el('td',{text:fe(o.mean)}),el('td',{text:fe(o.true)}))});
 $('#nn-table').replaceChildren(
  el('p',{class:'small',text:'Diferența (în zile) dintre data din tabelul tău și cea calculată, la cea mai apropiată trecere în semn. Plus înseamnă că tabelul e mai târziu decât calculul.'}),
  el('table',{class:'nntb'},el('thead',null,el('tr',null,['Semn','Intrare în tabel','Mediu','Adevărat'].map(t=>el('th',{text:t,scope:'col'})))),el('tbody',null,body)),
  el('p',{class:'small mut',text:'* Data exactă nu se vedea clar în tabel (aproximată la mijlocul lunii): nu intră în medii. „Fecioară 1941” (16 ian) este în afara oricărei potriviri, cu peste trei luni diferență, și a fost exclusă ca eroare probabilă de tipar sau de citire. Medii pe '+v.tru.n+' date: adevărat '+v.maeTrue.toFixed(2).replace('.',',')+' zile, mediu '+v.maeMean.toFixed(2).replace('.',',')+' zile.'}),
  el('p',{class:'small',text:'Cum se citește: rândurile din jurul anilor 1956–1990 se potrivesc cu nodul adevărat, de obicei în 0–3 zile. Multe rânduri din 1936–1950 și din 2000–2004 se potrivesc mai bine cu nodul mediu (rândurile marcate). Tabelul tău pare deci un amestec de convenții, probabil din surse diferite. Nodul adevărat oscilează până la aproximativ 1,5° (aproape o lună) în jurul celui mediu, așa că în apropierea schimbării de semn nicio convenție nu este „singura corectă”.'}))}
$('#nn-d').addEventListener('input',nnCalc);$('#nn-h').addEventListener('input',nnCalc);$('#nn-z').addEventListener('change',nnCalc);$('#nn-go').onclick=nnCalc;
$('#nn-z').value=nnZone;$('#nn-m-t').setAttribute('aria-pressed',nnMode==='true');$('#nn-m-m').setAttribute('aria-pressed',nnMode==='mean');
$('#nn-m-t').onclick=()=>setMode('true');$('#nn-m-m').onclick=()=>setMode('mean');
$('#nn-sv').onclick=()=>{nnCalc();if(!nnRes)return N.toast('Alege mai întâi o dată validă');N.journalAdd({type:'notă',title:'Nodul Nord: '+nnRes.n,text:'Data: '+nnRes.date+(nnRes.time?' '+nnRes.time:'')+'\nNodul Nord ('+nnRes.mode+'): '+nnRes.n+' '+nnRes.nd+'\nNodul Sud: '+nnRes.s+' '+nnRes.sd+'\n\n'+nnRes.txt})};
nnNote();$('#nn-tab').addEventListener('toggle',()=>{if($('#nn-tab').open)nnTable()});

/* ===== 3. SHADOW WORK ===== */
const SHQ=['Ce critici cel mai tare la alții?','Ce persoană te irită fără să știi bine de ce?','Ce calități admiri la alții și crezi că tu nu le ai?','Ce nu ți-ai permis niciodată să faci sau să fii?','Ce ți s-a spus în copilărie că „nu e frumos” să fii?','Ce parte din tine ascunzi când ești în grup?','Ce emoție îți este cel mai greu să arăți?','Pentru ce anume ți-e rușine, deși nu ai făcut rău nimănui?','Despre ce persoană vorbești des, cu intensitate, în bine sau în rău?'];
let shI=0,shD=S.get('nat.shadow',{});if(!shD||typeof shD!=='object'||Array.isArray(shD))shD={};
function shRender(){$('#sh-n').textContent='Promptul '+(shI+1)+' din '+SHQ.length;$('#sh-q').textContent=SHQ[shI];const d=shD[shI]||{};$('#sh-a').value=d.a||'';$('#sh-b').value=d.b||''}
function shKeep(){shD[shI]={a:$('#sh-a').value,b:$('#sh-b').value};S.set('nat.shadow',shD)}
$('#sh-a').addEventListener('input',shKeep);$('#sh-b').addEventListener('input',shKeep);
$('#sh-p').onclick=()=>{shKeep();shI=(shI+SHQ.length-1)%SHQ.length;shRender()};
$('#sh-x').onclick=()=>{shKeep();shI=(shI+1)%SHQ.length;shRender()};
$('#sh-sv').onclick=()=>{const a=$('#sh-a').value.trim(),b=$('#sh-b').value.trim();if(!a&&!b)return N.toast('Scrie ceva mai întâi');N.journalAdd({type:'notă',title:'Shadow Work',text:SHQ[shI]+'\n\n'+a+'\n\nProiecție → dar:\n'+b})};
shRender();

/* ===== 4. VISION BOARD ===== */
const VC=['#ffd166','#9ad1ff','#b8f2c9','#ffb3c1','#d6b8ff','#ffc58a'];
let VB=S.get('nat.vision',null);if(!Array.isArray(VB)||VB.length!==6||!VB.every(c=>c&&typeof c==='object'))VB=Array.from({length:6},(_,i)=>({e:'',c:'',k:i%6}));
function vbDraw(){const g=$('#vb-grid');g.replaceChildren(...VB.map((c,i)=>{const box=el('div',{class:'vbc',style:'background:'+VC[c.k%6]});
 const e=el('input',{type:'text',class:'big','aria-label':'Cuvânt sau emoji, caseta '+(i+1),maxlength:14,value:c.e,placeholder:'✨'}),cap=el('input',{type:'text','aria-label':'Legendă, caseta '+(i+1),maxlength:60,value:c.c,placeholder:'Legendă scurtă'});
 e.addEventListener('input',()=>{c.e=e.value;S.set('nat.vision',VB)});cap.addEventListener('input',()=>{c.c=cap.value;S.set('nat.vision',VB)});
 box.append(e,cap,el('button',{type:'button',class:'sw','aria-label':'Schimbă culoarea',text:'🎨',onclick:()=>{c.k=(c.k+1)%6;S.set('nat.vision',VB);box.style.background=VC[c.k]}}));return box}))}
const vbText=()=>'Vision Board\n'+VB.map((c,i)=>(i+1)+'. '+(c.e||'—')+(c.c?' · '+c.c:'')).join('\n');
$('#vb-cp').onclick=()=>N.copy(vbText());$('#vb-sv').onclick=()=>N.journalAdd({type:'notă',title:'Vision Board',text:vbText()});vbDraw();

/* ===== 5. MESAJE ===== */
let MS=S.get('nat.mesaje',null);if(Array.isArray(MS))MS=MS.filter(x=>typeof x==='string'&&x.trim());if(!Array.isArray(MS)||!MS.length)MS=(N.AFFIRM||[]).slice();
const msSave=()=>S.set('nat.mesaje',MS);let playing=false,pT=null,mI=0,autoT=null;
function msDraw(){const ul=$('#ms-list');ul.replaceChildren(...MS.map((m,i)=>el('li',{id:'ms-i'+i},el('span',{text:m}),el('button',{class:'btn',type:'button','aria-label':'Ascultă mesajul',text:'🔊',onclick:()=>{playing=false;if(!N.speak(m))N.toast('Vocea nu este disponibilă')}}),el('button',{class:'btn',type:'button','aria-label':'Șterge mesajul',text:'✕',onclick:()=>{MS.splice(i,1);msSave();msDraw()}}))));mirror()}
function mirror(){if(mI>=MS.length)mI=0;$('#ms-note').textContent=MS[mI]||'Adaugă un mesaj mai sus.'}
$('#ms-add').onclick=()=>{const v=$('#ms-in').value.trim();if(!v)return;MS.push(v);msSave();$('#ms-in').value='';msDraw()};
$('#ms-in').addEventListener('keydown',e=>{if(e.key==='Enter')$('#ms-add').click()});
function stopAll(){playing=false;clearTimeout(pT);N.stopSpeak&&N.stopSpeak();R.querySelectorAll('#ms-list li.on').forEach(l=>l.classList.remove('on'))}
function playAll(i){if(!playing)return;if(i>=MS.length){stopAll();return}R.querySelectorAll('#ms-list li.on').forEach(l=>l.classList.remove('on'));const li=$('#ms-i'+i);if(li)li.classList.add('on');
 if(!N.speak(MS[i],.85,()=>{pT=setTimeout(()=>playAll(i+1),1800)})){N.toast('Vocea nu este disponibilă aici');stopAll()}}
$('#ms-all').onclick=()=>{if(!MS.length)return;stopAll();playing=true;playAll(0)};$('#ms-stop').onclick=stopAll;
$('#ms-mir').onclick=()=>{const b=$('#ms-mir'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$('#ms-mirror').hidden=!on;if(!on)autoOff();else mirror()};
const step=d=>{if(!MS.length)return;mI=(mI+d+MS.length)%MS.length;mirror()};
function autoOff(){clearInterval(autoT);autoT=null;$('#ms-ma').setAttribute('aria-pressed','false')}
$('#ms-mp').onclick=()=>step(-1);$('#ms-mn').onclick=()=>step(1);$('#ms-ml').onclick=()=>{if(MS[mI]&&!N.speak(MS[mI]))N.toast('Vocea nu este disponibilă aici')};
$('#ms-ma').onclick=()=>{if(autoT){autoOff();return}$('#ms-ma').setAttribute('aria-pressed','true');autoT=setInterval(()=>step(1),8000)};
msDraw();

/* ===== 6. AGENDA ===== */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let agDay=iso(new Date()),AG=S.get('nat.agenda',{});if(!AG||typeof AG!=='object'||Array.isArray(AG))AG={};
const acts=$('#ag-acts');for(let i=0;i<3;i++)acts.append(el('div',{class:'ag-a'},el('input',{type:'checkbox','aria-label':'Acțiunea '+(i+1)+' făcută'}),el('input',{type:'text','aria-label':'Acțiunea '+(i+1),placeholder:'Acțiune '+(i+1)})));
const agV=()=>[...R.querySelectorAll('.ag-v')],agA=()=>[...acts.querySelectorAll('.ag-a')];
function agRender(){$('#ag-d').value=agDay;const d=AG[agDay]||{};$('#ag-i').value=d.i||'';agV().forEach((x,i)=>x.value=(d.v||[])[i]||'');agA().forEach((r,i)=>{const a=(d.a||[])[i]||{};r.children[0].checked=!!a.d;r.children[1].value=a.t||''});$('#ag-g').value=d.g||'';$('#ag-e').value=d.e||''}
function agRead(){return{i:$('#ag-i').value,v:agV().map(x=>x.value),a:agA().map(r=>({t:r.children[1].value,d:r.children[0].checked})),g:$('#ag-g').value,e:$('#ag-e').value}}
function agKeep(){AG[agDay]=agRead();S.set('nat.agenda',AG)}
['#ag-i','#ag-g','#ag-e'].forEach(s=>$(s).addEventListener('input',agKeep));R.querySelector('#h-agenda').addEventListener('input',agKeep);R.querySelector('#h-agenda').addEventListener('change',e=>{if(e.target.id!=='ag-d')agKeep()});
function agGo(n){agKeep();const [y,m,d]=agDay.split('-').map(Number),x=new Date(y,m-1,d+n);if(isNaN(x))return;agDay=iso(x);agRender()}
$('#ag-p').onclick=()=>agGo(-1);$('#ag-n').onclick=()=>agGo(1);
$('#ag-d').addEventListener('change',e=>{const v=e.target.value;if(!v){e.target.value=agDay;return}agDay=v;agRender()});
$('#ag-sv').onclick=()=>{agKeep();const d=AG[agDay];if(!d.i.trim()&&!d.g.trim()&&!d.e.trim()&&!d.v.some(x=>x.trim())&&!d.a.some(a=>a.t.trim()))return N.toast('Completează ceva în agendă mai întâi');const t='Agenda '+agDay+'\nIntenția zilei: '+d.i+'\n\nVizualizări:\n'+d.v.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\nAcțiuni:\n'+d.a.map(a=>(a.d?'[x] ':'[ ] ')+a.t).join('\n')+'\n\nRecunoștință: '+d.g+'\nSeara, ce a mers: '+d.e;N.journalAdd({type:'notă',title:'Agenda '+agDay,text:t})};
agRender();

/* ===== 7. PREZENȚĂ ===== */
const TOT=180,CIR=2*Math.PI*70;let pzEnd=0,pzT=null,pzLeft=TOT;
const arc=$('#pz-arc');arc.setAttribute('stroke-dasharray',CIR);
function pzShow(){arc.setAttribute('stroke-dashoffset',CIR*(1-pzLeft/TOT));const s=Math.ceil(pzLeft);$('#pz-t').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function bell(){try{const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=660;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.4,c.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+2.5);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+2.6)}catch(e){}try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}}
function pzStop(){clearInterval(pzT);pzT=null;$('#pz-go').textContent=pzLeft<TOT&&pzLeft>0?'Continuă':'Începe'}
function pzTick(){pzLeft=Math.max(0,(pzEnd-Date.now())/1000);pzShow();if(pzLeft<=0){pzStop();pzLeft=TOT;$('#pz-go').textContent='Începe';bell();N.toast('Cele 3 minute s-au încheiat');setTimeout(pzShow,1500)}}
$('#pz-go').onclick=()=>{if(pzT){pzStop();return}pzEnd=Date.now()+pzLeft*1000;pzT=setInterval(pzTick,200);$('#pz-go').textContent='Pauză'};
$('#pz-rs').onclick=()=>{pzStop();pzLeft=TOT;pzShow();$('#pz-go').textContent='Începe'};pzShow();
const PO=['Tălpile: simte contactul cu podeaua, greutatea răspândită pe ambele tălpi.','Oasele șezutului: simte cele două puncte de sprijin pe scaun și lasă greutatea să coboare.','Capul plutește: imaginează-ți un fir fin care îți ridică ușor creștetul, cu gâtul liber.','Maxilarul: dezlipește dinții, lasă limba moale și maxilarul greu.','Umerii: lasă-i să coboare și să se lărgească, fără să-i forțezi.','Respiră în coastele din spate: simte cum se lărgesc ușor la inspirație.'];
const poL=$('#po-l');PO.forEach((t,i)=>poL.append(el('li',{id:'po'+i,text:t})));
let poT=null;
function poStop(){clearInterval(poT);poT=null;N.stopSpeak&&N.stopSpeak();$('#po-fill').style.width='0';poL.querySelectorAll('li.on').forEach(l=>l.classList.remove('on'))}
function poShow(i){poL.querySelectorAll('li.on').forEach(l=>l.classList.remove('on'));const l=$('#po'+i);if(l)l.classList.add('on');if($('#po-sp').checked&&!N.speak(PO[i],.85)){$('#po-sp').checked=false;N.toast('Vocea nu este disponibilă aici')}}
$('#po-go').onclick=()=>{poStop();const t0=Date.now();let last=-1;poT=setInterval(()=>{const e=(Date.now()-t0)/1000;if(e>=60){poStop();N.toast('Pauza s-a încheiat');return}$('#po-fill').style.width=(e/60*100)+'%';const k=Math.floor(e/10);if(k!==last){last=k;poShow(k)}},200)};
$('#po-st').onclick=poStop;
/* ===== 8. ROATA PREZENȚEI ===== */
const RP=[['Respirația','Inspiră pe nas numărând până la 4, expiră lung pe gură numărând până la 6. Lasă respirația să-și găsească ritmul.'],
['Scanarea corpului','Coboară atenția de la creștet spre tălpi: frunte, maxilar, umeri, piept, abdomen, picioare. Unde observi încordare, doar o observi și o înmoi puțin.'],
['Intenția zilei','__INT__'],
['Ancorarea','Observă trei sunete din jur, două senzații în corp (atingerea hainelor, aerul pe piele) și o respirație întreagă.'],
['Încheierea','Pune o mână pe inimă. Mulțumește pentru acest minut. Mișcă ușor degetele, apoi deschide ochii când ești gata.']];
const RPT=60;let rpI=0,rpLeft=RPT,rpEnd=0,rpTm=null,rpDone=false;
function rpInt(){const d=AG&&AG[iso(new Date())],t=d&&typeof d.i==='string'?d.i.trim():'';return t}
function rpText(i){if(i!==2)return RP[i][1];const t=rpInt();return t?'Intenția ta de azi: „'+t+'”. Repet-o în gând, încet, și simte cum o susține corpul.':'Nu ai încă o intenție de azi în Agendă. Alege acum una scurtă, în gând (de exemplu: „merg încet și atent”), și o poți nota în Agendă după aceea.'}
function rpDraw(){const svg=$('#rp-svg'),cx=110,cy=110,r1=100,r0=44,out=[];
 for(let i=0;i<5;i++){const a0=(i/5)*2*Math.PI-Math.PI/2+.02,a1=((i+1)/5)*2*Math.PI-Math.PI/2-.02,P=(a,r)=>(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1);
  const act=i===rpI&&!rpDone,done=i<rpI||rpDone,fr=act?1-rpLeft/RPT:0;
  const p=sv('path',{d:`M${P(a0,r0)} L${P(a0,r1)} A${r1},${r1} 0 0 1 ${P(a1,r1)} L${P(a1,r0)} A${r0},${r0} 0 0 0 ${P(a0,r0)}Z`,fill:done?'rgba(61,220,132,.45)':act?'rgba(232,193,90,'+(.2+.5*fr).toFixed(2)+')':'rgba(255,255,255,.08)',stroke:act?'#e8c15a':'rgba(232,193,90,.3)','stroke-width':act?2:1});
  const am=(a0+a1)/2,t=sv('text',{x:cx+((r0+r1)/2)*Math.cos(am),y:cy+((r0+r1)/2)*Math.sin(am)+4,'text-anchor':'middle',fill:'#f3ecd8','font-size':13,'font-weight':act?700:400},String(i+1));out.push(p,t)}
 const s=Math.ceil(rpLeft);out.push(sv('text',{x:cx,y:cy+7,'text-anchor':'middle',fill:'#e8c15a','font-size':22},rpDone?'✓':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')));
 svg.replaceChildren(...out);svg.setAttribute('aria-label','Roata prezenței, pasul '+(rpDone?'5, încheiat':(rpI+1))+' din 5')}
function rpStep(speak){$('#rp-txt').replaceChildren(el('b',{text:(rpI+1)+'. '+RP[rpI][0]+': '}),rpText(rpI));if(speak&&$('#rp-sp').checked&&!N.speak(RP[rpI][0]+'. '+rpText(rpI),.85)){$('#rp-sp').checked=false;N.toast('Vocea nu este disponibilă aici')}}
function rpPause(){clearInterval(rpTm);rpTm=null;N.stopSpeak&&N.stopSpeak();$('#rp-go').textContent=rpDone?'Din nou':(rpLeft<RPT||rpI>0?'Continuă':'Începe')}
function rpTick(){rpLeft=Math.max(0,(rpEnd-Date.now())/1000);
 if(rpLeft<=0){if(rpI>=4){clearInterval(rpTm);rpTm=null;rpDone=true;rpLeft=0;rpDraw();$('#rp-txt').textContent='Roata s-a încheiat. Dacă vrei, notează ce ai observat și salvează în jurnal.';$('#rp-go').textContent='Din nou';bell();N.toast('Cele 5 minute s-au încheiat');return}
  rpI++;rpLeft=RPT;rpEnd=Date.now()+RPT*1000;bell();rpStep(true)}
 rpDraw()}
$('#rp-go').onclick=()=>{if(rpTm){rpPause();return}if(rpDone){rpI=0;rpLeft=RPT;rpDone=false}rpEnd=Date.now()+rpLeft*1000;rpStep(true);rpTm=setInterval(rpTick,250);$('#rp-go').textContent='Pauză';rpDraw()};
$('#rp-rs').onclick=()=>{rpPause();rpI=0;rpLeft=RPT;rpDone=false;$('#rp-txt').textContent='Apasă „Începe”.';$('#rp-go').textContent='Începe';rpDraw()};
$('#rp-sv').onclick=()=>{const n=$('#rp-n').value.trim(),it=rpInt();N.journalAdd({type:'notă',title:'Roata prezenței',text:'Roata prezenței (5 minute: respirație, scanarea corpului, intenție, ancorare, încheiere)'+(rpDone?'':' [neterminată]')+'\nIntenția zilei: '+(it||'—')+'\n\nCe am observat: '+(n||'—')})};
$('#rp-int').textContent='Intenția din Agendă este citită automat la pasul 3.';
rpDraw();

})();
