(function(){'use strict';
const N=window.NAT,el=N.el,S=N.Store,$=s=>document.querySelector(s);
const V='verificat în librării',M='din memorie, de verificat',VER='1.1';
function two(btn,label,fn){let t=null;btn.textContent=label;btn.addEventListener('click',()=>{if(t){clearTimeout(t);t=null;btn.textContent=label;fn();return}btn.textContent='Sigur? Apasă încă o dată';t=setTimeout(()=>{t=null;btn.textContent=label},3000)});btn.setLabel=l=>{label=l;if(!t)btn.textContent=l}}
const pad=n=>String(n).padStart(2,'0');
function dk(d){d=d instanceof Date?d:new Date(d);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function fmt(ts){try{return new Date(ts).toLocaleString('ro-RO',{dateStyle:'long',timeStyle:'short'})}catch(e){return String(ts||'')}}
function fmtD(k){try{const p=k.split('-');return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString('ro-RO',{dateStyle:'long'})}catch(e){return k}}
function exp(name,mime,txt){N.saveBlob(name,new Blob([txt],{type:mime}),txt.length>200000?txt.slice(0,2000)+'\n… (fișier mare; verifică descărcarea)':txt)}
/* ---------- JURNAL ---------- */
let filt='toate',q='',tagF='',dayF='',editId=null;
const pref=()=>Object.assign({sort:'desc'},S.get('nat.jpref',{})||{});
function list(){const l=S.get('nat.journal',[]);return Array.isArray(l)?l.filter(e=>e&&typeof e==='object'):[]}
function save(l){return S.set('nat.journal',l)}
function due(e){const r=e.meta&&e.meta.revisit;if(!r)return false;const d=new Date(String(r).slice(0,10)+'T00:00:00');return !isNaN(d)&&d.getTime()<=Date.now()}
function tagsOf(e){const s=((e.title||'')+' '+(e.text||''));const o=new Set;for(const m of s.matchAll(/(?:^|[\s(])#([\p{L}\p{N}_]{2,40})/gu))o.add(m[1].toLowerCase());return [...o]}
function bytes(){let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('nat.')===0)n+=k.length+(localStorage.getItem(k)||'').length}}catch(e){n=JSON.stringify(list()).length}return n*2}
function oldImgs(){const lim=Date.now()-30*864e5;return list().filter(e=>e.img&&new Date(e.ts).getTime()<lim)}
function mdOf(l){let imgs=0;const out=['# Jurnal NATIVITAS','','Exportat: '+fmt(new Date().toISOString()),''];
 const by={};l.slice().sort((a,b)=>new Date(b.ts)-new Date(a.ts)).forEach(e=>{const d=new Date(e.ts);const k=isNaN(d)?'Fără dată':d.getFullYear()+'-'+pad(d.getMonth()+1);(by[k]=by[k]||[]).push(e)});
 Object.keys(by).sort().reverse().forEach(k=>{let h=k;if(k!=='Fără dată'){const p=k.split('-');h=new Date(+p[0],+p[1]-1,1).toLocaleDateString('ro-RO',{month:'long',year:'numeric'})}
  out.push('# '+h,'');by[k].forEach(e=>{out.push('## '+(e.pin?'★ ':'')+(e.title||'(fără titlu)'),'*'+fmt(e.ts)+' · '+(e.type||'notă')+'*','');if(e.text)out.push(e.text,'');if(e.meta&&e.meta.revisit)out.push('De revăzut după: '+e.meta.revisit,'');if(e.img){imgs++;out.push('[imagine omisă]','')}out.push('---','')})});
 if(imgs)out.push(imgs+' imagini nu sunt incluse în Markdown; folosește exportul JSON.');return out.join('\n')}
function lines(e){return (e.title?e.title+'\n':'')+(e.text||'')}
function card(e,mem){const del=el('button',{class:'btn sm'});two(del,'Șterge',()=>{save(list().filter(x=>x.id!==e.id));render()});
 const tg=tagsOf(e);
 return el('div',{class:'card je'+(e.pin?' pinned':'')},
  el('div',{class:'small mut'},el('span',{class:'badge',text:e.type||'notă'}),e.pin?el('span',{class:'badge',text:'★ fixat'}):null,due(e)?el('span',{class:'badge rev',text:'de revăzut'}):null,mem?el('span',{class:'badge',text:mem}):null,fmt(e.ts)),
  e.title?el('h3',{text:e.title}):null,e.text?el('pre',{text:e.text}):null,
  tg.length?el('div',{class:'small'},tg.map(t=>el('button',{class:'tg',onclick:()=>{tagF=t;render()},text:'#'+t}))):null,
  e.img?el('img',{src:e.img,alt:'Imagine din jurnal',onclick:()=>N.showImage(e.title||'Imagine',e.img)}):null,
  el('div',{class:'row'},
   el('button',{class:'btn sm',onclick:()=>startEdit(e),text:'Editează'}),
   el('button',{class:'btn sm','aria-pressed':String(!!e.pin),onclick:()=>{const l=list(),x=l.find(y=>y.id===e.id);if(x){x.pin=!x.pin;save(l);render()}},text:e.pin?'Desprinde':'Fixează'}),
   el('button',{class:'btn sm',onclick:()=>N.copy(lines(e)),text:'Copiază'}),del))}
function startEdit(e){editId=e.id;$('#j-title').value=e.title||'';$('#j-text').value=e.text||'';$('#j-rv').value=(e.meta&&e.meta.revisit||'').slice(0,10);$('#j-formh').textContent='Editează nota';$('#j-add').textContent='Salvează modificările';$('#j-cancel').hidden=false;$('#j-title').scrollIntoView({block:'center'});$('#j-title').focus()}
function endEdit(){editId=null;$('#j-title').value='';$('#j-text').value='';$('#j-rv').value='';$('#j-formh').textContent='Notă nouă';$('#j-add').textContent='Adaugă în jurnal';$('#j-cancel').hidden=true}
function heat(all){const box=$('#j-heat');box.replaceChildren();const cnt={};all.forEach(e=>{const d=new Date(e.ts);if(!isNaN(d)){const k=dk(d);cnt[k]=(cnt[k]||0)+1}});
 const today=new Date();today.setHours(12,0,0,0);const dow=(today.getDay()+6)%7;const start=new Date(today);start.setDate(start.getDate()-dow-77);
 /* column = week, row = weekday; grid fills by rows, so iterate weekday-major */
 for(let r=0;r<7;r++)for(let c=0;c<12;c++){const d=new Date(start);d.setDate(start.getDate()+c*7+r);const k=dk(d),n=cnt[k]||0,fut=d>today;
  const b=el('button',{class:'l'+(n>2?3:n),'aria-pressed':String(dayF===k),'aria-label':fmtD(k)+': '+n+(n===1?' intrare':' intrări'),title:fmtD(k)+': '+n,onclick:()=>{dayF=dayF===k?'':k;render()},text:String(n)});
  if(fut){b.className='fut';b.disabled=true;b.tabIndex=-1;b.setAttribute('aria-hidden','true')}box.append(b)}
 $('#j-heatnote').textContent='Rândurile sunt zilele săptămânii (luni sus), coloanele sunt săptămâni. Apasă o zi pentru a filtra.'}
function insights(all){const box=$('#j-ins');box.replaceChildren();if(!all.length){box.textContent='Când vei avea notițe, aici apar câteva numărători simple, calculate doar pe dispozitivul tău.';return}
 const ty={};all.forEach(e=>{const t=e.type||'notă';ty[t]=(ty[t]||0)+1});
 const days=new Set(all.map(e=>{const d=new Date(e.ts);return isNaN(d)?'':dk(d)}));let st=0;const d=new Date();if(!days.has(dk(d)))d.setDate(d.getDate()-1);while(days.has(dk(d))){st++;d.setDate(d.getDate()-1)}
 const txt=all.map(e=>(e.title||'')+' '+(e.text||'')).join(' ').toLowerCase();const sw=[];
 (N.SEF||[]).forEach(s=>{let n=0;[s.n,s.ro].forEach(w=>{const m=txt.match(new RegExp('(?:^|[^\\p{L}])'+w.toLowerCase()+'(?![\\p{L}])','gu'));if(m)n+=m.length});if(n)sw.push([s.n,n])});sw.sort((a,b)=>b[1]-a[1]);
 box.append(el('div',null,el('span',{text:'Total: '+all.length}),Object.keys(ty).map(t=>el('span',{text:t+': '+ty[t]}))),
  el('div',null,el('span',{text:'Zile cu intrări: '+days.size}),el('span',{text:'Serie de zile consecutive: '+st})),
  el('div',null,el('span',{text:'Cuvinte din sefirot găsite în text: '+(sw.length?sw.slice(0,5).map(x=>x[0]+' ('+x[1]+')').join(', '):'niciunul încă')})))}
function render(){const box=$('#j-list');if(!box)return;const all=list(),P=pref();
 const types=['toate',...new Set(all.map(e=>e.type||'notă'))];if(!types.includes(filt))filt='toate';
 $('#j-chips').replaceChildren(...types.map(t=>el('button',{class:'btn sm'+(t===filt?' on':''),'aria-pressed':String(t===filt),onclick:()=>{filt=t;render()},text:t})));
 const tg={};all.forEach(e=>tagsOf(e).forEach(t=>tg[t]=(tg[t]||0)+1));const tk=Object.keys(tg).sort((a,b)=>tg[b]-tg[a]||a.localeCompare(b));if(tagF&&!tg[tagF])tagF='';
 $('#j-tags').replaceChildren(...tk.map(t=>el('button',{class:'btn sm'+(t===tagF?' on':''),'aria-pressed':String(t===tagF),onclick:()=>{tagF=tagF===t?'':t;render()},text:'#'+t+' '+tg[t]})));
 const df=$('#j-dayf');df.hidden=!dayF;df.replaceChildren();if(dayF)df.append(el('span',{class:'small',text:'Ziua: '+fmtD(dayF)}),el('button',{class:'btn sm',onclick:()=>{dayF='';render()},text:'Arată toate zilele'}));
 $('#j-sort').textContent=P.sort==='desc'?'Cele mai noi întâi':'Cele mai vechi întâi';
 /* revisit */
 const today=dk(new Date()),now=new Date();const rv=all.filter(due);
 const mem=all.filter(e=>{const d=new Date(e.ts);return !isNaN(d)&&dk(d)<today&&d.getDate()===now.getDate()&&(d.getMonth()!==now.getMonth()||d.getFullYear()!==now.getFullYear())&&!due(e)}).slice(0,3);
 const rb=$('#j-revbody');rb.replaceChildren();$('#j-rev').hidden=!(rv.length||mem.length);
 rv.forEach(e=>rb.append(card(e)));if(mem.length)rb.append(el('p',{class:'small mut',text:'O zi ca azi, din zile de mai înainte:'}),...mem.map(e=>card(e,'o zi ca azi')));
 heat(all);insights(all);
 const qq=q.trim().toLowerCase();
 const sh=all.filter(e=>(filt==='toate'||(e.type||'notă')===filt)&&(!tagF||tagsOf(e).includes(tagF))&&(!dayF||(!isNaN(new Date(e.ts))&&dk(e.ts)===dayF))&&(!qq||((e.title||'')+' '+(e.text||'')).toLowerCase().includes(qq)));
 sh.sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||(P.sort==='desc'?1:-1)*(new Date(b.ts)-new Date(a.ts)));
 box.replaceChildren();
 if(!all.length)box.append(el('div',{class:'card'},el('p',{text:'Jurnalul este încă liber. Scrie o notă, sau salvează o scenă din Nisip, o călătorie ori o hartă: ele vor apărea aici, la timpul lor.'})));
 else if(!sh.length)box.append(el('p',{class:'mut',text:'Nicio intrare nu se potrivește.'}));
 sh.forEach(e=>box.append(card(e)));
 const n=bytes(),mb=(n/1048576).toFixed(2).replace('.',','),big=n>3.5*1048576,oi=oldImgs();const u=$('#j-usage');
 u.className='small '+(big?'warn':'mut');
 u.textContent='Spațiu folosit (aprox.): '+mb+' MB'+(big?'. Atenție: te apropii de limita browserului (de regulă 5 MB). Fă un backup (JSON) și elimină imaginile vechi.':'.');
 const ob=$('#j-oldimg');ob.hidden=!(big||oi.length);ob.setLabel('Elimină imaginile vechi ('+oi.length+', peste 30 de zile)')}
function parseJ(txt){let d;try{d=JSON.parse(txt)}catch(e){return null}if(d&&!Array.isArray(d)&&Array.isArray(d.journal))d=d.journal;return Array.isArray(d)?d:null}
const MAXB=6*1048576,MAXE=2000;
const str=(v,n)=>v==null||(typeof v==='string'&&v.length<=n);
function imp(txt){if(txt.length>MAXB)return N.toast('Fișier prea mare (maxim 6 MB)');const d=parseJ(txt);if(!d)return N.toast('Fișier JSON invalid sau format neașteptat');
 if(d.length>MAXE)return N.toast('Prea multe intrări (maxim '+MAXE+')');
 const ok=d.filter(e=>e&&typeof e==='object'&&!Array.isArray(e)&&typeof e.id==='string'&&e.id.length>0&&e.id.length<=64&&typeof e.ts==='string'&&e.ts.length<=40&&!isNaN(new Date(e.ts))&&typeof e.type==='string'&&e.type.length>0&&e.type.length<=40&&str(e.text,100000)&&str(e.title,300)&&(e.meta==null||(typeof e.meta==='object'&&!Array.isArray(e.meta)))&&(e.img==null||(typeof e.img==='string'&&e.img.indexOf('data:image/')===0&&e.img.length<=3*1048576)));
 const ids=new Set(list().map(e=>e.id)),seen=new Set(),add=[];let skip=0;ok.forEach(e=>{if(ids.has(e.id)||seen.has(e.id))skip++;else{seen.add(e.id);add.push(e)}});
 const bad=d.length-ok.length,go=el('button',{class:'btn pri',text:'Importă '+add.length+' intrări'});go.disabled=!add.length;
 go.onclick=()=>{const merged=list().concat(add).sort((a,b)=>new Date(b.ts)-new Date(a.ts));const saved=save(merged);N.closeModal();render();document.dispatchEvent(new CustomEvent('nat:journal'));
  N.toast(saved?'Importate '+add.length+' intrări':'Nu am putut salva (spațiu plin sau blocat). Intrările sunt păstrate doar în această sesiune.')};
 N.modal('Previzualizare import',el('div',null,el('p',{text:'Se vor adăuga: '+add.length+'. Sărite (același id): '+skip+'. Respinse (invalide): '+bad+'.'}),el('p',{class:'small mut',text:'Intrările existente nu se modifică.'}),go))}
function pasteImp(){const ta=el('textarea',{id:'j-pastearea','aria-label':'Lipește JSON aici',placeholder:'Lipește JSON aici',autofocus:true,style:'min-height:160px'});
 const go=el('button',{class:'btn pri',type:'button',text:'Continuă',onclick:()=>{const v=ta.value.trim();if(!v)return N.toast('Lipește mai întâi JSON-ul');N.closeModal();imp(v)}});
 N.modal('Lipește JSON aici',el('div',null,el('p',{class:'small mut',text:'Dacă selectorul de fișiere nu funcționează aici, lipește conținutul exportului JSON (maxim 6 MB, 2000 de intrări).'}),ta,el('div',{class:'row',style:'margin-top:8px'},go)))}
function initJ(){
 $('#j-add').onclick=()=>{const t=$('#j-title').value.trim(),x=$('#j-text').value.trim(),r=$('#j-rv').value;if(!t&&!x)return N.toast('Scrie ceva mai întâi');
  if(editId){const l=list(),e=l.find(y=>y.id===editId);if(e){e.title=t;e.text=x;e.meta=Object.assign({},e.meta);if(r)e.meta.revisit=r;else delete e.meta.revisit;e.edited=new Date().toISOString();save(l);N.toast('Modificat')}endEdit();render();return}
  const o={type:'notă',title:t,text:x};if(r)o.meta={revisit:r};N.journalAdd(o);endEdit()};
 $('#j-cancel').onclick=endEdit;
 $('#j-search').oninput=e=>{q=e.target.value;render()};
 $('#j-sort').onclick=()=>{const p=pref();p.sort=p.sort==='desc'?'asc':'desc';S.set('nat.jpref',p);render()};
 $('#j-exmd').onclick=()=>exp('nativitas-jurnal.md','text/markdown',mdOf(list()));
 $('#j-exjs').onclick=()=>exp('nativitas-jurnal.json','application/json',JSON.stringify({app:'NATIVITAS',version:VER,type:'journal',exported:new Date().toISOString(),journal:list()},null,1));
 $('#j-imp').onclick=()=>$('#j-file').click();$('#j-paste').onclick=pasteImp;
 $('#j-file').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>MAXB){e.target.value='';return N.toast('Fișier prea mare (maxim 6 MB)')}const r=new FileReader();r.onload=()=>imp(String(r.result));r.onerror=()=>N.toast('Nu am putut citi fișierul');r.readAsText(f);e.target.value=''};
 two($('#j-oldimg'),'Elimină imaginile vechi',()=>{const ids=new Set(oldImgs().map(e=>e.id));if(!ids.size)return N.toast('Nu sunt imagini vechi');const l=list();l.forEach(e=>{if(ids.has(e.id)){delete e.img}});save(l);render();N.toast('Imagini eliminate: '+ids.size)});
 document.addEventListener('nat:journal',render);N.onTab('jurnal',render);render()}
/* ---------- BIBLIOTECĂ ---------- */
const MAP=['Sonia Choquette','Andrew Weil','Florence Scovel Shinn','Don Miguel Ruiz, The Four Agreements','Debbie Ford, The Secret of the Shadow','Moshe Feldenkrais','Bonnie Bainbridge Cohen','F. M. Alexander','The Kybalion','What the Bleep Do We Know!?','Rodica Purniche (Nodul Nord)','Cheile Genelor','Arta biografică','Metoda Youen','Calea Luptătorului Pașnic (Dan Millman)','Wu Wei','Cheile Secretului'];
const G=[
{h:'Phyllis Krystal (1914–2016), Phyllis Krystal Method®',notes:['Nu am găsit nicio traducere în română în căutările făcute (nu este o garanție).','„Sai Baba: Man of Miracles” este de Howard Murphet, nu de Krystal.'],items:[
{t:'Cutting the Ties That Bind (1982)',d:'Ed. 1983 Aura: ISBN 9780855001629. Weiser, „Growing Up and Moving On”: 9780877287919. Ed. revizuită tredition 2019: cartonată 9783948177515, broșată 9783948177508.',v:1},
{t:'Cutting More Ties That Bind (1993)',d:'ISBN 9780877287926. Ed. extinsă tredition 2020, ebook: 9783948177553.',v:1},
{t:'Cutting the Ties That Bind Workbook (1995)',d:'ISBN 9780877288411. Ed. Sai Towers: 9788186822357.',v:1},
{t:'Taming Our Monkey Mind (1994)',d:'ISBN 9780877287933. În germană: „Monkey Mind: Den Verstand bändigen” (2013).',v:1},
{t:'Sai Baba: The Ultimate Experience (1985)',d:'ISBN 9780877287940. În spaniolă: „Sai Baba – Experiencia Suprema”.',v:1},
{t:'The Flight of the Phoenix to Liberation, vol. 1',d:'ISBN 9780998550107.',v:1},
{t:'Cutting the Ties of Karma',d:'',v:0},{t:'Reinventing Yourself',d:'',v:0}]},
{h:'Sandplay / tava de nisip',items:[
{t:'Dora Kalff, Sandplay: A Psychotherapeutic Approach to the Psyche (1980)',d:'',v:0},
{t:'Margaret Lowenfeld, The World Technique (1979)',d:'',v:0}]},
{h:'Cabala / Arborele Vieții',items:[
{t:'Dion Fortune, The Mystical Qabalah (1935)',d:'',v:0,kw:['Arborele Vieții','sefirot','căi','cabala ermetică']},
{t:'Gershom Scholem, Major Trends in Jewish Mysticism (1941)',d:'',v:0,kw:['misticism evreiesc','istoria cabalei','sefirot','Zohar']}]}];
const ST=['de citit','citesc','citit'];
const CATS=G.map(g=>g.h).concat(['Din harta ta','Adăugate din hartă','Cărțile mele']);
function rd(){return S.get('nat.read',{})||{}}
function bst(){return S.get('nat.bkstat',{})||{}}
function btag(){return S.get('nat.bktag',{})||{}}
function status(k){return rd()[k]?'citit':(bst()[k]||'de citit')}
function setStatus(k,v){const r=rd(),b=bst();if(v==='citit')r[k]=true;else delete r[k];if(v==='de citit')delete b[k];else b[k]=v;S.set('nat.read',r);S.set('nat.bkstat',b)}
function setTag(k,v){const t=btag();if(v)t[k]=v;else delete t[k];S.set('nat.bktag',t)}
function shelf(){const s=S.get('nat.shelf',[]);return Array.isArray(s)?s.filter(x=>typeof x==='string'):[]}
function own(){const s=S.get('nat.books',[]);return Array.isArray(s)?s.filter(x=>x&&typeof x.id==='string'&&typeof x.t==='string'):[]}
function okey(b){return 'own:'+b.id}
function all(){const a=[];G.forEach(g=>g.items.forEach(i=>a.push({cat:g.h,key:i.t,t:i.t,d:i.d,v:i.v,kw:i.kw})));MAP.forEach(m=>a.push({cat:'Din harta ta',key:m,t:m,v:0}));shelf().forEach((s,ix)=>a.push({cat:'Adăugate din hartă',key:s,t:s,v:0,rm:()=>{const l=shelf();l.splice(ix,1);S.set('nat.shelf',l)}}));
 own().forEach(b=>a.push({cat:'Cărțile mele',key:okey(b),t:b.t,au:b.a,note:b.n,own:b,rm:()=>S.set('nat.books',own().filter(x=>x.id!==b.id))}));return a}
function bib(){let o='BIBLIOGRAFIE NATIVITAS\n';const al=all(),tg=btag();
 const line=i=>'- '+i.t+(i.au?' — '+i.au:'')+(i.d?' ('+i.d+')':'')+(i.note?' — notă: '+i.note:'')+' ['+(i.own?'adăugat de tine':i.v?V:M)+'] ['+status(i.key)+']'+(tg[i.key]?' [legat de: '+tg[i.key]+']':'')+(i.kw?' [cuvinte cheie: '+i.kw.join(', ')+']':'')+'\n';
 CATS.forEach(c=>{const it=al.filter(i=>i.cat===c);if(!it.length)return;o+='\n'+c+'\n';it.forEach(i=>o+=line(i));const g=G.find(x=>x.h===c);if(g)(g.notes||[]).forEach(n=>o+='  Notă: '+n+'\n')});return o}
function prog(al){const n=al.length,c=al.filter(i=>status(i.key)==='citit').length,p=n?Math.round(c/n*100):0;
 $('#b-prog').replaceChildren(el('div',{class:'small',id:'b-pl',text:'Progres lectură: '+c+' din '+n+' citite ('+p+'%)'}),el('div',{class:'bar',role:'progressbar','aria-valuemin':0,'aria-valuemax':n,'aria-valuenow':c,'aria-labelledby':'b-pl'},el('i',{style:'width:'+p+'%'})))}
function row(i,re){const k=i.key,st=status(k),tg=btag()[k]||'';
 const sel=el('select',{'aria-label':'Stare: '+i.t,onchange:()=>{setStatus(k,sel.value);re()}},ST.map(s=>el('option',{value:s,text:s,selected:s===st})));
 const tag=el('input',{type:'text',list:'b-dl',value:tg,placeholder:'Leagă de sefira / ramură','aria-label':'Legătură pentru '+i.t,maxlength:60});tag.onchange=()=>{setTag(k,tag.value.trim());re()};
 return el('div',{class:'bk'},el('div',null,i.t,i.au?el('span',{class:'mut',text:' — '+i.au}):null),i.d?el('div',{class:'isbn',text:i.d}):null,i.note?el('div',{class:'isbn',text:'Notă: '+i.note}):null,
  el('div',null,el('span',{class:'chip',text:i.own?'adăugat de tine':i.v?V:M}),el('span',{class:'chip',text:st}),tg?el('span',{class:'chip',text:'↔ '+tg}):null,i.kw?el('span',{class:'small mut'},'Cuvinte cheie: ',i.kw.map(w=>el('span',{class:'chip',text:w}))):null),
  el('div',{class:'row',style:'margin-top:4px'},sel,tag,i.rm?el('button',{class:'btn sm',onclick:()=>{i.rm();re()},text:'Elimină'}):null))}
function renderB(){const b=$('#b-body');if(!b)return;b.replaceChildren();
 const dl=$('#b-dl');dl.replaceChildren(...(N.SEF||[]).map(s=>el('option',{value:s.n})),...['ramură: Nodul Nord','ramură: Shadow Work','ramură: Vision Board','ramură: Corp și mișcare'].map(v=>el('option',{value:v})));
 const cs=$('#b-cat');if(!cs.options.length){cs.append(el('option',{value:'',text:'Toate categoriile'}),...CATS.map(c=>el('option',{value:c,text:c})))}
 const al=all(),qq=$('#b-q').value.trim().toLowerCase(),cf=cs.value,tg=btag();prog(al);
 const re=()=>renderB();let shown=0;
 CATS.forEach(c=>{if(cf&&cf!==c)return;let it=al.filter(i=>i.cat===c);
  if(qq)it=it.filter(i=>((i.t||'')+' '+(i.au||'')+' '+(i.d||'')+' '+(i.note||'')+' '+(tg[i.key]||'')+' '+(i.kw||[]).join(' ')+' '+i.cat).toLowerCase().includes(qq));
  if(!it.length)return;shown++;const card=el('div',{class:'card'},el('h3',{text:c}));
  if(c==='Din harta ta')card.append(el('p',{class:'small mut',text:'Titlurile și autorii vin din harta ta de lectură; '+M+'.'}));
  it.forEach(i=>card.append(row(i,re)));const g=G.find(x=>x.h===c);if(g&&!qq)(g.notes||[]).forEach(n=>card.append(el('p',{class:'small mut',text:n})));b.append(card)});
 if(!shown)b.append(el('p',{class:'mut',text:'Nicio carte nu se potrivește.'}))}
function initB(){$('#b-q').oninput=renderB;$('#b-cat').onchange=renderB;
 $('#b-add').onclick=()=>{const t=$('#b-nt').value.trim();if(!t)return N.toast('Scrie titlul');const l=own();l.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),t,a:$('#b-na').value.trim(),n:$('#b-nn').value.trim()});S.set('nat.books',l);
  const nb=l[l.length-1];setStatus(okey(nb),$('#b-ns').value);['#b-nt','#b-na','#b-nn'].forEach(s=>$(s).value='');renderB();N.toast('Adăugat pe raft')};
 $('#b-copy').onclick=()=>N.copy(bib());$('#b-exp').onclick=()=>exp('nativitas-raft.txt','text/plain',bib());
 N.onTab('biblioteca',renderB);renderB()}
/* ---------- DESPRE / BACKUP ---------- */
function natKeys(){const k=[];try{for(let i=0;i<localStorage.length;i++){const x=localStorage.key(i);if(x&&x.indexOf('nat.')===0)k.push(x)}}catch(e){}return k}
function backup(){const keys={};natKeys().forEach(k=>{try{keys[k]=JSON.parse(localStorage.getItem(k))}catch(e){keys[k]=localStorage.getItem(k)}});
 exp('nativitas-backup-'+dk(new Date())+'.json','application/json',JSON.stringify({app:'NATIVITAS',version:VER,type:'backup',exported:new Date().toISOString(),keys},null,1))}
function restore(txt){let d;try{d=JSON.parse(txt)}catch(e){return N.toast('Fișier JSON invalid')}
 if(!d||d.app!=='NATIVITAS'||d.type!=='backup'||!d.keys||typeof d.keys!=='object'||Array.isArray(d.keys))return N.toast('Nu este un backup NATIVITAS');
 const ks=Object.keys(d.keys);if(!ks.length)return N.toast('Backup gol');if(ks.some(k=>k.indexOf('nat.')!==0||k.length>80))return N.toast('Backup invalid: chei necunoscute');
 if(d.keys['nat.journal']!=null&&!Array.isArray(d.keys['nat.journal']))return N.toast('Backup invalid: jurnalul nu este o listă');
 const go=el('button',{class:'btn pri',text:'Restaurează (înlocuiește datele curente)'});
 go.onclick=()=>{natKeys().forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});let bad=0;ks.forEach(k=>{if(!S.set(k,d.keys[k]))bad++});N.closeModal();if(bad)N.toast('Unele chei nu au încăput în spațiu');else{N.toast('Restaurat. Se reîncarcă…');setTimeout(()=>{try{location.reload()}catch(e){}},700)}};
 N.modal('Restaurare backup',el('div',null,el('p',{text:'Backup din '+(d.exported?fmt(d.exported):'dată necunoscută')+', cu '+ks.length+' secțiuni de date ('+(Array.isArray(d.keys['nat.journal'])?d.keys['nat.journal'].length:0)+' intrări în jurnal).'}),el('p',{class:'small warn',text:'Datele curente din NATIVITAS vor fi înlocuite.'}),go))}
function wipe(){natKeys().forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});['nat.journal','nat.sand','nat.vision','nat.agenda','nat.shelf','nat.read','nat.explored','nat.journey.hist','nat.journey.pref','nat.jpref','nat.bkstat','nat.bktag','nat.books'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
 N.toast('Datele au fost șterse. Se reîncarcă…');setTimeout(()=>{try{location.reload()}catch(e){}},700)}
function initD(){const tb=$('#d-legend tbody');(N.LEGEND||[]).forEach(r=>tb.append(el('tr',null,el('td',{text:r[0]}),el('td',{text:r[1]}))));
 const d={arbore:'bradul ca Arbore al Vieții, cu cele zece sefirot; atingi un glob și citești semnificația.',harta:'harta vizualizării creative și calculatorul Nodului Nord.',nisip:'tava de nisip, pentru scene simbolice.',calatorie:'călătorii ghidate de vizualizare.',jurnal:'notele, scenele și călătoriile tale, cu etichete, calendar și export.',biblioteca:'lecturi, raftul tău și lista ta de citit.',despre:'această pagină.'};
 const u=$('#d-tabs');N.TABS.forEach(t=>u.append(el('li',null,el('b',{text:t.t+': '}),d[t.id]||'')));
 document.querySelectorAll('#tab-despre [data-go]').forEach(b=>b.addEventListener('click',()=>N.goTab(b.dataset.go)));
 $('#d-bk').onclick=backup;$('#d-rs').onclick=()=>$('#d-file').click();
 $('#d-file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>restore(String(r.result));r.onerror=()=>N.toast('Nu am putut citi fișierul');r.readAsText(f);e.target.value=''};
 two($('#d-wipe'),'Șterge toate datele',wipe)}
function boot(){initJ();initB();initD()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
