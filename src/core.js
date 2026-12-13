/* NATIVITAS core: shared API for all modules. Licență: Apache-2.0 */
(function(){'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function el(tag,attrs,...kids){const e=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on')&&typeof v==='function')e.addEventListener(k.slice(2),v);else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)}
 for(const c of kids.flat())if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e}
const mem={};
const cl=v=>{if(v===undefined||v===null||typeof v!=='object')return v;try{return structuredClone(v)}catch(e){try{return JSON.parse(JSON.stringify(v))}catch(_){return v}}};
const Store={get(k,d){try{const v=localStorage.getItem(k);if(v!==null)return JSON.parse(v)}catch(e){}return k in mem?cl(mem[k]):d},
 set(k,v){mem[k]=cl(v);try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
 keys(){const s=new Set(Object.keys(mem).filter(k=>k.startsWith('nat.')));try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('nat.'))s.add(k)}}catch(e){}return [...s].sort()}};
const ui=()=>Object.assign({size:1,theme:'noapte',motion:'auto',snow:true,voiceRate:.85,welcomed:false},Store.get('nat.ui',{}));
const setUi=o=>{Store.set('nat.ui',Object.assign(ui(),o));applyUi()};
let tt;function toast(m,actLabel,act){const t=$('#toast');t.textContent='';void t.offsetWidth;t.textContent=m;if(typeof actLabel==='string'&&act){const b=document.createElement('button');b.type='button';b.className='tact';b.textContent=actLabel;b.onclick=()=>{t.classList.remove('on');act()};t.append(' ',b);t.classList.add('act')}else t.classList.remove('act');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),Math.max(2200,Math.min(6000,1400+String(m).length*55)))}
/* TTS */
let voice=null;function pv(){try{voice=speechSynthesis.getVoices().find(v=>/^ro/i.test(v.lang))||null}catch(e){}}
try{pv();speechSynthesis.onvoiceschanged=pv}catch(e){}
function speak(t,rate,done){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ro-RO';if(voice)u.voice=voice;u.rate=rate||ui().voiceRate||.85;if(done)u.onend=done;speechSynthesis.speak(u);return true}catch(e){return false}}
function stopSpeak(){try{speechSynthesis.cancel()}catch(e){}}
/* modal */
let lastFocus=null;
function modal(title,node){const m=$('#modal');const b=$('.box',m);if(m.hidden)lastFocus=document.activeElement;const hid='modal-h';
 b.replaceChildren(el('div',{class:'row',style:'justify-content:space-between'},el('h3',{id:hid,style:'margin:0;color:var(--gold)',text:title}),el('button',{class:'btn',onclick:closeModal,text:'Închide'})),node);
 m.setAttribute('aria-labelledby',hid);m.hidden=false;document.body.classList.add('modal-open');b.scrollTop=0;
 const f=$('[autofocus]',b)||$('.btn',b);if(f)f.focus()}
function closeModal(){const m=$('#modal');if(m.hidden)return;m.hidden=true;document.body.classList.remove('modal-open');stopSpeak();const f=lastFocus;lastFocus=null;try{if(f&&document.contains(f))f.focus()}catch(e){}}
function copy(text){try{navigator.clipboard.writeText(text).then(()=>toast('Copiat'),()=>toast('Nu am putut copia'))}catch(e){toast('Nu am putut copia')}}
function showText(title,text){modal(title,el('div',null,el('pre',{text}),el('button',{class:'btn pri',onclick:()=>copy(text),text:'Copiază'})))}
function showImage(title,dataUrl){modal(title,el('div',null,el('img',{src:dataUrl,alt:title}),el('p',{class:'small mut',text:'Ține apăsat (telefon) sau clic dreapta (computer) pe imagine pentru a o salva.'})))}
/* Saves a Blob: tries a real download; in sandboxed viewers it falls back to a modal. */
function saveBlob(name,blob,asText){let sandbox=false;try{sandbox=!!(window.origin==='null'||location.protocol==='blob:'||(window.frameElement&&window.frameElement.hasAttribute&&window.frameElement.hasAttribute('sandbox')))}catch(e){}
 if(asText!=null&&sandbox)return showText(name,asText);
 try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  if(asText!=null)toast('Descărcare pornită: '+name,'Vezi textul',()=>showText(name,asText));}
 catch(e){if(asText!=null)showText(name,asText);else toast('Descărcarea nu este disponibilă aici')}}
/* tabs */
const TABS=[{id:'arbore',t:'🎄 Arbore'},{id:'azi',t:'☀️ Azi'},{id:'harta',t:'🧭 Hartă'},{id:'nisip',t:'⏳ Nisip'},{id:'calatorie',t:'🌌 Călătorie'},{id:'jurnal',t:'📓 Jurnal'},{id:'biblioteca',t:'📚 Bibliotecă'},{id:'despre',t:'✦ Despre'}];
const hooks={},leaves={};let cur=null;function onTab(id,fn){(hooks[id]=hooks[id]||[]).push(fn)}
function onLeave(id,fn){(leaves[id]=leaves[id]||[]).push(fn)}
let hashSub='';
function parseHash(){const h=(location.hash||'').slice(1).split('/');return{tab:h[0]||'',sub:decodeURIComponent(h.slice(1).join('/')||'')}}
function goTab(id,sub){if(!TABS.some(t=>t.id===id))return;hashSub=sub||'';NAT.hashSub=hashSub;
 if(cur&&cur!==id)(leaves[cur]||[]).forEach(f=>{try{f(id)}catch(e){console.error(e)}});cur=id;
 $$('section.tab').forEach(s=>s.hidden=s.id!=='tab-'+id);
 $$('#tabs button').forEach(b=>{const on=b.dataset.tab===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&b.scrollIntoView)try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}});
 try{history.replaceState(null,'','#'+id+(sub?'/'+encodeURIComponent(sub):''))}catch(e){}
 window.scrollTo({top:0});(hooks[id]||[]).forEach(f=>{try{f(sub)}catch(e){console.error(e)}})}
function journalAdd(e){const list=Store.get('nat.journal',[]);e=Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:new Date().toISOString()},e);list.unshift(e);const ok=Store.set('nat.journal',list);document.dispatchEvent(new CustomEvent('nat:journal'));toast(ok?'Salvat în jurnal':'Salvat doar pentru această sesiune');return e}
/* The ten sefirot, in tree order (Keter -> Malkuth) */
const SEF=[
{id:'keter',n:'Keter',ro:'Coroana',he:'כתר',x:300,y:150,c:'#b455ff',chakra:'Sahasrara (creștet)',sym:'Steaua: Ochiul atotvăzător, conștiința cosmică',mean:'În tradiție, punctul de dinaintea oricărui început, unitatea din care vine tot. Pe brad, este vârful în care Steaua veghează.',q:'Ce rămâne în tine când taci cu totul?',pr:'Două minute de liniște, privirea ridicată, fără nicio cerere.',vis:'Deasupra creștetului se deschide o lumină alb-violetă, ca o stea mare. Nu ai nimic de făcut: lumina este deja acolo și te cuprinde.',tie:'Nevoia de a controla totul și de a ști dinainte cum se va sfârși.',em:'⭐'},
{id:'hokhmah',n:'Hokhmah',ro:'Înțelepciunea',he:'חכמה',x:395,y:240,c:'#e8e8f5',chakra:'Ajna (între sprâncene), împreună cu Binah',sym:'Scânteia primei intuiții; Pingala urcă pe aici',mean:'În tradiție, fulgerul intuiției, ceea ce știi dintr-odată, înainte de cuvinte. Energie activă, tatăl înțelepciunii.',q:'Ce știi deja, fără să poți dovedi?',pr:'Notează o singură intuiție de azi, în cinci cuvinte.',vis:'În dreapta frunții apare o lumină argintie, rapidă ca o scânteie. Primești o idee scurtă și limpede și o lași să fie, fără s-o explici.',tie:'Convingerile vechi despre ce ești și ce nu poți să fii.',em:'💡'},
{id:'binah',n:'Binah',ro:'Înțelegerea',he:'בינה',x:205,y:240,c:'#2f6bff',chakra:'Ajna (între sprâncene), împreună cu Hokhmah',sym:'Matricea primitoare, Mama care poartă Nașterea; Ida urcă pe aici',mean:'Forma care primește scânteia și o poartă până se maturizează. Răbdarea, adâncul, înțelegerea care leagă.',q:'Ce se coace în tine, încet?',pr:'Stai cinci respirații cu o întrebare nerezolvată, fără s-o rezolvi.',vis:'În stânga frunții, o lumină albastră, adâncă, ca un cer de seară. Ea primește tot ce vine și îi dă timp.',tie:'Temerile moștenite din familie, spuse sau nespuse.',em:'🌊'},
{id:'hesed',n:'Hesed',ro:'Compasiunea',he:'חסד',x:410,y:375,c:'#25b24a',chakra:'Anahata (inima), partea dreaptă',sym:'Mâna deschisă; darurile Magilor',mean:'Iubirea care dăruiește fără măsură, mila, generozitatea, deschiderea.',q:'Cui poți da azi ceva fără să aștepți nimic?',pr:'Un gest mic de bunătate, făcut fără să fie observat.',vis:'În dreapta pieptului, o lumină verde și caldă, ca pădurea după ploaie. Mâna dreaptă se deschide, cu palma în sus.',tie:'Dăruirea fără limite, care te lasă gol și supărat în tăcere.',em:'🤲'},
{id:'gevurah',n:'Gevurah',ro:'Forța',he:'גבורה',x:190,y:375,c:'#e0242c',chakra:'Manipura și Anahata, partea stângă',sym:'Spada care taie ce nu mai folosește; limita',mean:'Disciplina, rigoarea, discernământul. Spunerea lui nu. Fără ea, bunătatea se risipește.',q:'Ce limită îți lipsește, sau care îți e prea strâmtă?',pr:'Alege un lucru la care spui nu azi, calm și clar.',vis:'În stânga pieptului, o lumină roșie, limpede, ca jarul bine făcut. Simți o limită sănătoasă, un cerc de foc în jurul tău, cald, nu ostil.',tie:'Vinovăția și reproșul, față de alții și față de tine.',em:'🛡️'},
{id:'tiferet',n:'Tiferet',ro:'Frumusețea',he:'תפארת',x:300,y:440,c:'#ffd23a',chakra:'Anahata (inima) / Manipura',sym:'Iisus ca Lumină interioară; Soarele inimii',mean:'Armonia dintre milă și rigoare, centrul copacului și al ființei. În citirea creștină, aici se naște Lumina: Hristos interior.',q:'Unde simți că ești întreg, fără efort?',pr:'Mâna pe inimă, trei respirații lente. Mulțumește pentru un lucru viu.',vis:'În mijlocul pieptului se aprinde un soare auriu, mic, apoi tot mai plin. Nu arde, ci încălzește. Aici ești acasă.',tie:'Rolul pe care îl joci ca să fii acceptat.',em:'🌞'},
{id:'netzach',n:'Netzach',ro:'Victoria',he:'נצח',x:400,y:560,c:'#2d7bff',chakra:'Svadhisthana (sub buric), dreapta',sym:'Mugurii și natura; dorința care duce înainte',mean:'Perseverența, pasiunea, instinctul de viață, frumusețea naturii. Ceea ce te ține în drum.',q:'Ce dorință te trage înainte, și ce dorință te trage înapoi?',pr:'Fă o plimbare de zece minute, privind doar ce crește.',vis:'În dreapta șoldului, o lumină albastră și vie, ca apa care aleargă. Simți putere de a merge mai departe, fără grabă.',tie:'Dorințele care te duc mereu în același loc și te lasă dezamăgit.',em:'🌿'},
{id:'hod',n:'Hod',ro:'Gloria',he:'הוד',x:200,y:560,c:'#ff8a1f',chakra:'Svadhisthana, stânga',sym:'Cuvântul; mintea care mulțumește (Logosul)',mean:'Mintea clară, cuvântul, studiul, recunoștința smerită. Forma prin care se spune adevărul.',q:'Ce cuvânt ai nevoie să spui, sau să nu mai spui?',pr:'Scrie trei propoziții de recunoștință, concrete.',vis:'În stânga șoldului, o lumină portocalie, ca flacăra unei lumânări de iarnă. Gândurile se așază ca lemnele pe foc, în ordine.',tie:'Gândurile care se repetă și nevoia de a fi aprobat.',em:'📖'},
{id:'yesod',n:'Yesod',ro:'Fundația',he:'יסוד',x:300,y:650,c:'#9a3cff',chakra:'Svadhisthana / Muladhara',sym:'Visul și luna; puntea spre iesle',mean:'Inconștientul, imaginea, visul; puntea dintre sufletul de sus și lumea de jos.',q:'Ce imagine revine în visele sau gândurile tale?',pr:'Ține un carnet lângă pat și notează visul imediat ce te trezești.',vis:'Sub buric, o lumină violetă și liniștită, ca luna pe zăpadă. Imaginile vin și pleacă, iar tu le privești ca pe niște nori.',tie:'Tiparele emoționale care se repetă și dependențele ascunse.',em:'🌙'},
{id:'malkuth',n:'Malkuth',ro:'Lumea',he:'מלכות',x:300,y:770,c:'#ffc21a',chakra:'Muladhara (baza coloanei)',sym:'Ieslea, mielul, darurile; materia care primește Lumina',mean:'Corpul, casa, pământul, ziua obișnuită. În tradiție, aici ajunge Lumina și aici se naște, în iesle.',q:'Ce poate afla azi corpul tău, concret?',pr:'Mănâncă o masă încet, fără ecran, simțind gustul.',vis:'La baza coloanei, o lumină galbenă, grea și caldă, ca pâinea. Picioarele se sprijină, pământul te ține. Jos este ieslea, și în ea o lumină mică.',tie:'Obiceiurile și lucrurile de care te agăți ca de o plasă de siguranță.',em:'🌍'}];
const LEGEND=[['Bradul','Piramidă','L-tree'],['Steaua','Ochiul atotvăzător (conștiința cosmică)','L-star'],['Moșul','Înțelepciunea Maestrului','L-mos'],['Globurile','Sefirot','L-sef'],['Beteala','Ida și Pingala','L-ida L-pingala'],['Kundalini','Șarpele de foc','kund'],['Tulpina','Caduceul (armonia contrariilor)','L-axis'],['Darurile','Darurile celor Trei Magi: aur (putere, soare), tămâie (rugăciune, spirit), smirnă (sacrificiu, materie)','L-gifts'],['Iisus','Lumina interioară','L-crib']];
const AFFIRM=['Ești exact unde trebuie să fii. Ai încredere în pașii tăi!','Lumina se naște în mine, în fiecare zi.','Eliberez ce nu mai este al meu.','Respir și îmi las timp să primesc ce am nevoie.'];
window.NAT={$,$$,el,Store,toast,speak,stopSpeak,modal,closeModal,copy,showText,showImage,saveBlob,TABS,onTab,goTab,onLeave,journalAdd,SEF,LEGEND,AFFIR:AFFIRM,AFFIRM};

/* rAF helper: pauses when tab hidden or reduced motion; fn(t) returns false to stop. */
const loops=new Set();
function raf(fn,opt){opt=opt||{};const L={fn,id:0,stopped:false,always:!!opt.ignoreReduced};
 function tick(t){if(L.stopped)return;if(document.hidden){L.id=0;return}L.id=requestAnimationFrame(tick);let r;try{r=fn(t)}catch(e){console.error(e);r=false}if(r===false)stop()}
 function stop(){L.stopped=true;cancelAnimationFrame(L.id);loops.delete(L)}
 L.resume=()=>{if(!L.stopped&&!L.id)L.id=requestAnimationFrame(tick)};loops.add(L);L.id=requestAnimationFrame(tick);L.stop=stop;return L}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loops.forEach(l=>l.resume())});
const reduced=()=>{const m=ui().motion;return m==='reduce'||(m!=='allow'&&matchMedia('(prefers-reduced-motion:reduce)').matches)};
const dpr=(max)=>Math.min(window.devicePixelRatio||1,max||2);
/* UI settings */
function applyUi(){const u=ui(),b=document.body;b.dataset.theme=u.theme;b.classList.toggle('no-motion',reduced());b.classList.toggle('no-snow',!u.snow);
 document.documentElement.style.setProperty('--fs',Math.max(.85,Math.min(1.5,u.size)));
 const mt=$('meta[name=theme-color]');if(mt)mt.content=u.theme==='zapada'?'#f6f1e4':'#070b1d';
 if(window.NAT&&NAT._stars)NAT._stars()}
function settings(){const u=ui();const box=el('div');
 const seg=(name,opts,cur,fn)=>el('div',{class:'row',role:'radiogroup','aria-label':name},opts.map(o=>el('button',{class:'btn',role:'radio','aria-checked':String(o[0]===cur),'aria-pressed':String(o[0]===cur),onclick:()=>{fn(o[0]);settings()},text:o[1]})));
 box.append(el('h4',{text:'Dimensiunea textului'}),el('div',{class:'row'},el('button',{class:'btn',onclick:()=>{setUi({size:Math.max(.85,+(ui().size-.1).toFixed(2))});settings()},'aria-label':'Micșorează textul',text:'A−'}),el('span',{class:'mut',text:Math.round(u.size*100)+'%'}),el('button',{class:'btn',onclick:()=>{setUi({size:Math.min(1.5,+(ui().size+.1).toFixed(2))});settings()},'aria-label':'Mărește textul',text:'A+'}),el('button',{class:'btn',onclick:()=>{setUi({size:1});settings()},text:'Implicit'})),
 el('h4',{text:'Temă'}),seg('Temă',[['noapte','Noapte'],['zapada','Zăpadă'],['contrast','Contrast ridicat']],u.theme,v=>setUi({theme:v})),
 el('h4',{text:'Mișcare'}),seg('Mișcare',[['auto','Automat (sistem)'],['reduce','Redusă'],['allow','Completă']],u.motion,v=>setUi({motion:v})),
 el('div',{class:'row',style:'margin-top:8px'},seg('Zăpadă',[[true,'Zăpadă: pornită'],[false,'Zăpadă: oprită']],u.snow,v=>setUi({snow:v}))),
 el('h4',{text:'Viteza vocii'}),el('input',{type:'range',min:.5,max:1.3,step:.05,value:u.voiceRate,'aria-label':'Viteza vocii',oninput:e=>{Store.set('nat.ui',Object.assign(ui(),{voiceRate:+e.target.value}))}}),
 el('div',{class:'row'},el('button',{class:'btn',onclick:()=>speak('Lumina se naște în mine, în fiecare zi.'),text:'Ascultă un exemplu'})),
 el('p',{class:'small mut',text:'Limba: română. Vocea folosește o voce românească a dispozitivului, dacă există. Totul rămâne pe acest dispozitiv.'}),
 el('div',{class:'row'},el('button',{class:'btn',onclick:welcome,text:'Bun venit'})));
 modal('Setări',box)}
/* search */
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function searchIndex(){const out=[];
 SEF.forEach(s=>out.push({k:'Sefirot',t:s.n+' · '+s.ro,x:[s.n,s.ro,s.he,s.chakra,s.sym,s.mean,s.q,s.pr,s.vis,s.tie].join(' '),go:()=>{goTab('arbore');setTimeout(()=>{const b=$('#sef-'+s.id);if(b){(b.click||(()=>b.dispatchEvent(new MouseEvent('click',{bubbles:true})))).call(b);try{b.scrollIntoView({block:'center'})}catch(e){}}},60)}}));
 LEGEND.forEach(l=>out.push({k:'Legendă',t:l[0],x:l[0]+' '+l[1],go:()=>goTab('arbore')}));
 Store.get('nat.journal',[]).forEach(j=>{const txt=[j.title,j.text,j.note,j.body,j.kind,j.tags&&[].concat(j.tags).join(' ')].filter(Boolean).join(' ')||JSON.stringify(j);out.push({k:'Jurnal',t:(j.title||String(txt).slice(0,50)),x:txt+' '+(j.ts||''),go:()=>goTab('jurnal')})});
 $$('section.tab').forEach(sec=>{const id=sec.id.slice(4);$$('h1,h2,h3,h4,button,[data-search],.node',sec).forEach(n=>{const t=(n.dataset&&n.dataset.search)||n.textContent.trim().replace(/\s+/g,' ');if(t&&t.length>2&&t.length<90&&!n.closest('#tabs'))out.push({k:'Pagină · '+(TABS.find(x=>x.id===id)||{}).t,t,x:t,go:()=>{goTab(id);setTimeout(()=>{try{n.scrollIntoView({block:'center'});if(n.matches('button,[tabindex]'))n.focus()}catch(e){}},80)}})})});
 return out}
function search(){const inp=el('input',{type:'search',autofocus:true,placeholder:'Caută în jurnal, sefirot, legendă, hartă…','aria-label':'Caută'});const res=el('div',{role:'list',style:'margin-top:8px'});let idx=null;
 function run(){const q=norm(inp.value).trim();res.replaceChildren();if(q.length<2){res.append(el('p',{class:'mut small',text:'Scrie cel puțin două litere.'}));return}
  idx=idx||searchIndex();const seen=new Set();const hits=idx.filter(i=>{const key=i.k+i.t;if(seen.has(key))return false;if(norm(i.x).includes(q)){seen.add(key);return true}return false}).slice(0,40);
  if(!hits.length)res.append(el('p',{class:'mut small',text:'Niciun rezultat.'}));
  hits.forEach(h=>res.append(el('button',{class:'btn',role:'listitem',style:'display:block;width:100%;text-align:left;margin:4px 0',onclick:()=>{closeModal();h.go()}},el('span',{class:'small mut',text:h.k+' · '}),h.t)))}
 inp.addEventListener('input',run);run();modal('Căutare',el('div',null,inp,res))}
function welcome(){setUi({welcomed:true});const go=(f)=>()=>{setUi({welcomed:true});closeModal();f()};
 modal('Bun venit la NATIVITAS',el('div',null,el('p',{text:'Bradul de Crăciun este citit aici ca Arborele Vieții: fiecare glob este o stare interioară pe care o poți privi cu blândețe.'}),el('p',{text:'Poți atinge un glob, ghida o vizualizare, așeza simboluri în nisip și nota ce descoperi în jurnal.'}),el('p',{text:'Totul rămâne pe dispozitivul tău, fără cont și fără urmărire; aplicația nu înlocuiește consultul medical sau psihoterapia.'}),
  el('div',{class:'row'},el('button',{class:'btn pri',autofocus:true,onclick:go(()=>goTab('arbore')),text:'Începe cu bradul'}),el('button',{class:'btn',onclick:go(()=>goTab('calatorie')),text:'Încearcă o călătorie'}),el('button',{class:'btn',onclick:go(()=>goTab('nisip')),text:'Construiește în nisip'}))));}
/* errors */
const seenErr=new Set();
addEventListener('error',e=>{const m=String(e&&e.message||'eroare');if(seenErr.has(m)||seenErr.size>5)return;seenErr.add(m);try{toast('Ceva nu a mers, dar poți continua. Reîncarcă pagina dacă persistă.')}catch(_){}});
addEventListener('unhandledrejection',e=>{const m=String(e&&e.reason);if(seenErr.has(m)||seenErr.size>5)return;seenErr.add(m);try{toast('Ceva nu a mers, dar poți continua.')}catch(_){}});
Object.assign(window.NAT,{raf,reduced,dpr,settings,search,welcome,ui,setUi,applyUi,parseHash,hashSub:''});

document.addEventListener('DOMContentLoaded',()=>{
 applyUi();
 const nav=$('#tabs');TABS.forEach(t=>nav.append(el('button',{role:'tab',id:'tabbtn-'+t.id,'aria-controls':'tab-'+t.id,'data-tab':t.id,'aria-selected':'false',tabindex:-1,onclick:()=>goTab(t.id),text:t.t})));
 $$('section.tab').forEach(s=>{const id=s.id.slice(4);s.setAttribute('role','tabpanel');s.setAttribute('aria-labelledby','tabbtn-'+id);s.tabIndex=-1});
 nav.addEventListener('keydown',e=>{const bs=$$('button',nav);let i=bs.indexOf(document.activeElement);if(i<0)return;const k=e.key;
  if(k==='ArrowRight')i=(i+1)%bs.length;else if(k==='ArrowLeft')i=(i-1+bs.length)%bs.length;else if(k==='Home')i=0;else if(k==='End')i=bs.length-1;else return;
  e.preventDefault();bs[i].focus();goTab(bs[i].dataset.tab)});
 const hb=$('#hbtns');if(hb){hb.append(el('button',{class:'btn hbtn','aria-label':'Căutare',title:'Căutare',onclick:search,text:'🔍'}),el('button',{class:'btn hbtn','aria-label':'Setări',title:'Setări',onclick:settings,text:'⚙️'}))}
 const wl=$('#welcome-link');if(wl)wl.addEventListener('click',e=>{e.preventDefault();welcome()});
 const sk=$('#skip');if(sk)sk.addEventListener('click',e=>{e.preventDefault();const p=$('section.tab:not([hidden])');if(p)p.focus()});
 const m=$('#modal');m.addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
 document.addEventListener('keydown',e=>{if(m.hidden)return;if(e.key==='Escape'){e.preventDefault();closeModal();return}
  if(e.key==='Tab'){const f=$$('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])',m).filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length){e.preventDefault();return}const a=f[0],z=f[f.length-1];
   if(!m.contains(document.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
 /* stars */
 const cv=$('#stars'),cx=cv.getContext('2d');let S=[],lp=null;
 function paint(t,mv){cx.clearRect(0,0,cv.width,cv.height);if(!ui().snow)return;cx.fillStyle='#fff';for(const s of S){if(mv){s.y+=s.v*D;s.x+=Math.sin(t/2000+s.p)*.15*D;if(s.y>cv.height){s.y=-3;s.x=Math.random()*cv.width}}cx.globalAlpha=mv?.35+.45*Math.abs(Math.sin(t/900+s.p)):.6;cx.beginPath();cx.arc(s.x,s.y,s.r*D,0,6.3);cx.fill()}}
 let D=1;
 function rs(){D=dpr(1.5);cv.width=innerWidth*D;cv.height=innerHeight*D;const n=innerWidth<600?45:Math.min(140,innerWidth/6);S=Array.from({length:n},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.6+.3,v:Math.random()*.4+.1,p:Math.random()*6}));sync()}
 function sync(){const mv=!reduced()&&ui().snow;if(lp){lp.stop();lp=null}paint(0,false);if(mv)lp=raf(t=>{paint(t,true)})}
 NAT._stars=sync;rs();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(rs,200)});
 try{matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',()=>applyUi())}catch(e){}
 const route=()=>{const p=parseHash();goTab(TABS.some(t=>t.id===p.tab)?p.tab:'arbore',p.sub)};
 route();addEventListener('hashchange',()=>{const p=parseHash();if(TABS.some(t=>t.id===p.tab)&&($('section.tab:not([hidden])')||{}).id!=='tab-'+p.tab||p.sub!==hashSub)route()});
 if(!ui().welcomed)setTimeout(welcome,400);
});
})();
