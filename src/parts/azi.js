(function(){const N=window.NAT,el=N.el,S=N.Store;
const K='nat.azi',DOW=['Duminică','Luni','Marți','Miercuri','Joi','Vineri','Sâmbătă'];
const WD=['tiferet','yesod','gevurah','hod','hesed','netzach','binah'];
const QS=['Ce lucru mic ți-a adus liniște în ultima vreme?','Ce ai putea lăsa din mâini azi, fără regret?','Cui îi datorezi un gând bun?','Ce ai nevoie să auzi chiar acum?','Ce parte din tine cere răbdare?','Ce ai învățat din ultima greșeală?','Ce te face să te simți acasă?','Care este cel mai blând cuvânt pe care l-ai spus azi?','Ce ai vrea să începi, în mic?','Ce nu mai trebuie să dovedești nimănui?','Unde simți azi căldură în corp?','Ce poveste despre tine ai vrea să rescrii?','Ce te-a bucurat fără motiv?','Ce ai putea face azi doar pentru plăcere?','Ce limită ți-ar face bine?','Cine ți-a fost lumină, într-o zi grea?','Ce întrebare porți de mult timp?','Ce îți dă curaj?','Ce ai vrea să-ți spună peste zece ani eul tău de atunci?','Ce rămâne neterminat și totuși e bine așa?','Ce sunet sau miros te liniștește?','Ce ai de iertat, mare sau mic?','Ce ai primit zilele acestea fără să ceri?','Ce ți-ar ușura ziua de mâine?','Ce parte a zilei ți-e cea mai dragă?','Ce înseamnă pentru tine „destul”?','Ce ai putea privi cu ochi noi?','Ce te cheamă înainte, fără grabă?','Ce lumină vrei să duci mai departe?','Ce ai de mulțumit, concret, azi?','Ce simți că se pregătește să se nască în tine?'];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const obj=(k,d)=>{const v=S.get(k,d);return v&&typeof v==='object'?v:d};
const data=()=>{const d=obj(K,{});d.days=obj_(d.days);d.ans=obj_(d.ans);return d};
function obj_(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
const save=d=>{const keep=Object.keys(d.days).sort().slice(-90);const n={};keep.forEach(k=>n[k]=d.days[k]);d.days=n;const ak=Object.keys(d.ans).sort().slice(-40);const a={};ak.forEach(k=>a[k]=d.ans[k]);d.ans=a;S.set(K,d)};
const jr=()=>{const j=S.get('nat.journal',[]);return Array.isArray(j)?j:[]};
const jdate=j=>{const t=new Date(j&&j.ts);return isNaN(t)?null:iso(t)};
function xmas(now){let y=now.getFullYear(),t=new Date(y,11,25),t0=new Date(y,now.getMonth(),now.getDate());if(t0>t){y++;t=new Date(y,11,25)}return Math.round((t-t0)/864e5)}
function scrollTo(sel){setTimeout(()=>{try{const e=document.querySelector(sel);if(e)e.scrollIntoView({behavior:N.reduced()?'auto':'smooth',block:'start'})}catch(e){}},160)}
const STEPS=[{t:'Respirație',m:2,go:()=>{N.goTab('calatorie');scrollTo('#jr-breath')}},{t:'Sefira zilei',m:3,go:()=>{document.getElementById('az-sef').scrollIntoView({block:'start'})}},{t:'Intenția în Agendă',m:2,go:()=>{N.goTab('harta');scrollTo('#h-agenda')}},{t:'O scenă în Nisip',m:3,go:()=>N.goTab('nisip')},{t:'Un rând în Jurnal',m:2,go:()=>N.goTab('jurnal')}];
function openTree(id){N.goTab('arbore');setTimeout(()=>{if(N.treeSelect)try{N.treeSelect(id);return}catch(e){}const b=document.getElementById('sef-'+id);if(b)b.click()},80)}
function ring(done,tot){const r=30,c=2*Math.PI*r;return el('div',{class:'az-ring'},(()=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',76);s.setAttribute('height',76);s.setAttribute('viewBox','0 0 76 76');s.setAttribute('role','img');s.setAttribute('aria-label',done+' din '+tot+' pași făcuți');
 s.innerHTML='<circle class="bg" cx="38" cy="38" r="'+r+'" fill="none" stroke-width="7"/><circle class="fg" cx="38" cy="38" r="'+r+'" fill="none" stroke-width="7" stroke-linecap="round" transform="rotate(-90 38 38)" stroke-dasharray="'+c+'" stroke-dashoffset="'+c*(1-done/tot)+'"/><text x="38" y="43" text-anchor="middle" font-size="16" fill="currentColor">'+done+'/'+tot+'</text>';return s})())}
function render(){const root=document.getElementById('azi-root');if(!root)return;const now=new Date(),today=iso(now),D=data(),dm=now.getDate();
 const day=D.days[today]=D.days[today]||{s:[0,0,0,0,0]};if(!Array.isArray(day.s)||day.s.length!==5)day.s=[0,0,0,0,0];
 const done=day.s.filter(Boolean).length,all=done===5;
 const ds=new Intl.DateTimeFormat('ro-RO',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
 let msgs=obj('nat.mesaje',null);msgs=(Array.isArray(msgs)?msgs:[]).filter(x=>typeof x==='string'&&x.trim());if(!msgs.length)msgs=N.AFFIR||[];
 const aff=msgs[(Math.floor(now/864e5)+0)%msgs.length]||'';
 const cd=xmas(now),cdt=now.getMonth()===11&&dm===25?'Astăzi este Crăciunul':cd===1?'Mâine este Crăciunul':'Mai sunt '+cd+' zile până la Crăciun';
 const out=[];
 out.push(el('div',{class:'card','aria-label':'Azi'},el('h3',{class:'az-date',text:ds}),el('p',{class:'az-aff',text:'„'+aff+'”'}),el('p',{class:'az-xm',text:'🎄 '+cdt}),el('div',{class:'row'},el('button',{class:'btn',onclick:()=>N.speak(aff+'. '+cdt),text:'🔊 Ascultă'}),el('button',{class:'btn',onclick:()=>{day.k=(day.k||0)+1;save(D);const m=msgs[(Math.floor(now/864e5)+day.k)%msgs.length];document.querySelector('.az-aff').textContent='„'+m+'”'},text:'Alt mesaj'}))));
 /* sefira zilei */
 const sid=WD[now.getDay()],s=N.SEF.find(x=>x.id===sid),sl=N.SEF[(dm-1)%10];
 out.push(el('div',{class:'card az-sef',id:'az-sef',style:'--c:'+s.c},el('h3',{text:'Sefira zilei · '+DOW[now.getDay()]}),el('p',null,el('span',{class:'az-chip',text:s.em+' '+s.n+' · '+s.ro})),
  el('p',null,el('b',{text:'De contemplat: '}),s.q),el('p',null,el('b',{text:'Practică de 3 minute: '}),s.pr),
  el('div',{class:'row'},el('button',{class:'btn',onclick:()=>openTree(sid),text:'🎄 Deschide în Arbore'}),el('button',{class:'btn',onclick:()=>{if(!N.speak(s.vis))N.toast('Vocea nu este disponibilă aici')},text:'🔊 Ascultă vizualizarea'}),el('button',{class:'btn',onclick:()=>N.journalAdd({type:'notă',title:s.n+' · '+s.ro,text:'Întrebare: '+s.q+'\n\nPractică: '+s.pr+'\n\n'}),text:'📓 Notează'})),
  el('p',{class:'small mut',text:'Rotația zilelor este o schemă contemplativă în stil tradițional, nu un fapt. Sefira lunii (ziua '+dm+'): '+sl.n+' · '+sl.ro+'. Sefira de bază: Malkuth.'})));
 /* ritual */
 const ul=el('ul',{class:'az-steps'});
 STEPS.forEach((st,i)=>{const id='az-st'+i;ul.append(el('li',{class:day.s[i]?'done':''},el('label',{for:id},el('input',{type:'checkbox',id,checked:!!day.s[i],onchange:e=>{day.s[i]=e.target.checked?1:0;save(D);render()}}),el('span',{class:'tx'},st.t+' · '+st.m+' min')),el('button',{class:'btn',onclick:st.go,'aria-label':'Deschide: '+st.t,text:'Deschide'})))});
 out.push(el('div',{class:'card'},el('h3',{text:'Ritualul de 10 minute'}),el('div',{class:'az-ring'},ring(done,5),el('div',null,el('p',{class:'mut small',style:'margin:0',text:'Bifează ce ai făcut azi; se resetează singur la miezul nopții.'}),all?el('p',{class:'az-lit',role:'status',text:'✨ Ziua ta e luminată'}):null)),ul));
 /* lanț */
 const jd=new Set(jr().map(jdate).filter(Boolean)),lit=k=>jd.has(k)||(D.days[k]&&D.days[k].s&&D.days[k].s.filter(Boolean).length===5);
 const bl=el('div',{class:'az-bulbs',role:'list'});let streak=0;const ks=[];
 for(let i=13;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth(),dm-i);ks.push(iso(d))}
 ks.forEach((k,i)=>{const on=lit(k);bl.append(el('div',{class:'az-bulb'+(on?' on':'')+(k===today?' now':''),role:'listitem','aria-label':k+(on?': aprins':': liber')},el('i'),k.slice(8)))});
 for(let i=13;i>=0;i--){if(lit(ks[i]))streak++;else if(i!==13)break}
 const lc=ks.filter(lit).length;
 out.push(el('div',{class:'card'},el('h3',{text:'Lanț de lumini'}),bl,el('p',{class:'mut',text:lc?((streak?'Zile la rând: '+streak+'. ':'')+'Becuri aprinse în ultimele 14 zile: '+lc+'.'):'Becurile se aprind când bifezi tot ritualul sau scrii în jurnal. Fiecare zi este un nou început.'}),el('p',{class:'small mut',text:'Nimic de recuperat: lanțul doar arată zilele luminate.'})));
 /* cuvânt + întrebare */
 const q=QS[(dm-1)%31],wi=el('input',{type:'text',id:'az-w',value:D.word||'',maxlength:60,placeholder:'ex. răbdare','aria-label':'Cuvântul meu de creștere'}),ta=el('textarea',{id:'az-a','aria-label':'Răspunsul tău',placeholder:'Scrie liber…'});ta.value=D.ans[today]||'';
 wi.addEventListener('input',()=>{const d=data();d.word=wi.value;save(d)});ta.addEventListener('input',()=>{const d=data();d.ans[today]=ta.value;save(d)});
 out.push(el('div',{class:'card'},el('h3',{text:'Cuvântul meu de creștere'}),el('p',{class:'small mut',text:'Poți porni de la Nodul Nord din tabul Hartă; aici îl păstrezi într-un cuvânt.'}),el('label',{for:'az-w',text:'Cuvântul meu'}),wi,
  el('h3',{style:'margin-top:14px',text:'Întrebarea zilei'}),el('p',{style:'font-style:italic',text:q}),el('label',{for:'az-a',text:'Răspunsul meu'}),ta,
  el('div',{class:'row',style:'margin-top:8px'},el('button',{class:'btn pri',onclick:()=>{const t=ta.value.trim();if(!t)return N.toast('Scrie mai întâi câteva rânduri');N.journalAdd({type:'notă',title:'Întrebarea zilei',text:q+'\n\n'+t+(wi.value.trim()?'\n\nCuvântul meu de creștere: '+wi.value.trim():'')})},text:'📓 Salvează în jurnal'}),el('button',{class:'btn',onclick:()=>N.speak(q),text:'🔊 Ascultă'}))));
 /* săptămână */
 const mon=new Date(now.getFullYear(),now.getMonth(),dm-((now.getDay()+6)%7));const wk=jr().filter(j=>{const t=new Date(j&&j.ts);return !isNaN(t)&&t>=mon});
 const sc=wk.filter(j=>j.type==='scenă').length,nt=wk.filter(j=>j.type==='notă').length;let ss=wk.filter(j=>j.type==='sesiune').length;
 try{const h=obj('nat.journey.hist',{});const hs=Object.values(h).filter(e=>e&&e.last&&new Date(e.last)>=mon).length;ss=Math.max(ss,hs)}catch(e){}
 const parts=[];if(ss)parts.push(ss+(ss===1?' sesiune de călătorie':' sesiuni de călătorie'));if(sc)parts.push(sc+(sc===1?' scenă salvată':' scene salvate'));if(nt)parts.push(nt+(nt===1?' notă':' note'));
 out.push(el('div',{class:'card'},el('h3',{text:'Rezumatul săptămânii'}),parts.length?el('p',{text:'De luni încoace: '+parts.join(', ')+'.'}):el('p',{class:'mut',text:'Săptămâna e încă un caiet gol. O respirație, o scenă în Nisip sau o notă în Jurnal sunt un bun început, oricând.'})));
 root.replaceChildren(...out)}
N.onTab('azi',render);document.addEventListener('nat:journal',()=>{const s=document.getElementById('tab-azi');if(s&&!s.hidden)render()});
let lastDay=new Date().getDate();setInterval(()=>{const s=document.getElementById('tab-azi');if(new Date().getDate()!==lastDay){lastDay=new Date().getDate();if(s&&!s.hidden)render()}},30000);
})();
