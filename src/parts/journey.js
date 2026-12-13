(function(){'use strict';
const N=window.NAT,el=N.el,$=id=>document.getElementById(id),S=N.SEF;
const sec=$('tab-calatorie');if(!sec)return;
document.body.appendChild($('jr-safeov'));
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
const RM=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
/* ---- content: base text (t), duration weight (b), sefira (s), optional (o), elaborations (x) ---- */
const IND=[
{t:'Așază-te comod, cu spatele sprijinit și mâinile libere. Dacă vrei, închide ochii sau lasă privirea să se odihnească pe un punct jos. Nu ai nimic de făcut în următoarele minute, decât să fii aici.',b:18,x:['Dacă mintea aleargă, e în regulă. O observi și te întorci la respirație, ca la un prieten.','Lasă greutatea trupului să fie preluată de scaun sau de podea, de fiecare dată un pic mai mult.']},
{t:'Inspiră pe nas, numărând până la patru. Expiră lung, pe gură, numărând până la șase. Din nou: patru la inspir, șase la expir. Cercul de pe ecran te poate însoți. Lasă ritmul să devină de la sine.',b:24,x:['Nu forța respirația: dacă ritmul te obosește, respiră cum îți vine, mai scurt și mai lin.','Observă pauza mică de la sfârșitul expirului, locul în care nu e nimic de făcut.']},
{t:'Pe fiecare expirație, lasă să se relaxeze câte o parte: tălpile, gambele, genunchii, coapsele. Apoi abdomenul, spatele, umerii. Brațele devin grele. Fălcile se desprind, fruntea se netezește.',b:26,o:1,x:['Pe unde ai trecut, locul rămâne moale și cald, ca sub o pătură.','Dacă găsești o tensiune care nu se lasă, o saluți și mergi mai departe.']},
{t:'Imaginează-ți o noapte de iarnă. Zăpada e proaspătă și tace tot satul. Aerul e rece și curat, iar cerul e plin de stele. Ești bine îmbrăcat și îți e cald.',b:22,x:['Poți auzi, dacă vrei, scârțâitul zăpezii sub pași și, undeva departe, un clopoțel.','Respiri aerul rece, iar în piept se face loc de lumină.']},
{t:'În fața ta stă un brad, înalt și drept, ca o piramidă de verdeață cu vârful spre cer. Ramurile lui poartă zăpadă și lumini mici. Simți că și tu ai aceeași formă: lat la bază, îngust și limpede spre creștet.',b:24,x:['Luminile sunt mici, rare și calde, fiecare la locul ei.','Simți coloana ta dreaptă ca trunchiul bradului, puternică fără încordare.']},
{t:'Pe vârful bradului strălucește o stea. E mai mare decât celelalte și te privește blând. De la ea până la rădăcini se întinde un fir de lumină. Rămâi o clipă acolo, sub stea, și pornești.',b:22,x:['Steaua nu cere nimic. Doar stă acolo și strălucește pentru tine.','Cu fiecare respirație, firul de lumină dintre stea și rădăcini se face mai limpede.']}];
const RET=[
{t:'Acum începi să te întorci, fără grabă. Aduci cu tine din lumină ce ai nevoie. Simți din nou greutatea trupului, scaunul sau podeaua, aerul pe piele.',b:16,x:['Nu te grăbi: ce ai primit nu se pierde dacă te întorci încet.','Poți să-ți lași mâinile pe genunchi sau pe inimă, cum îți e mai bine.']},
{t:'Unu. Respiri mai adânc și miști ușor degetele de la mâini și de la picioare.',b:10},
{t:'Doi. Simți trupul întreg, cald și treaz. Îți auzi respirația și sunetele din jur.',b:10,o:1},
{t:'Trei. Rotești încet umerii și gâtul, ca după un somn bun.',b:10,o:1},
{t:'Patru. Te simți limpede și odihnit. Mulțumești pentru ce ai primit.',b:10},
{t:'Cinci. Deschide ochii. Ești aici, treaz și liniștit. Mai stai o clipă și apoi scrie ce ai trăit.',b:12}];
const MINI_POST=[
{t:'Te întorci încet în cameră. Simți greutatea trupului, aerul pe piele, sunetele din jur. Miști ușor degetele.',b:12,x:['Ce ai primit rămâne cu tine, chiar dacă deschizi ochii.','Mai respiri o dată adânc, ca să închei.']},
{t:'Deschide ochii când ești gata. Ești aici, treaz și limpede.',b:8}];
const mk=(t,s,b,o)=>({t,s:s==null?null:s,b:b||22,o:o||0});
const POOL_C=['Rămâi aici câteva respirații. Lasă lumina din {n} să se așeze, fără să ceri nimic de la ea.','Observă cât de departe ajunge lumina în trupul tău. Nu o grăbi și nu o împinge.','Dacă gândurile vin, lasă-le să treacă, ca fulgii de zăpadă prin fața unei ferestre.','Simte respirația ca pe o mică maree: lumina vine odată cu inspirul și se odihnește odată cu expirul.'];
const POOL_U=['Observă cum flacăra urcă fără grabă, ca o căldură care se mută dintr-un loc în altul.','Dacă simți furnicături sau căldură, e firesc; dacă nu simți nimic, e la fel de bine.','Respirația ține ritmul: inspiri și flacăra își ia avânt; expiri și se odihnește.','Nu tu urci, ci ești urcat. Poți lăsa efortul jos.'];
const POOL_L=['Nu te grăbi: o legătură se dezlegă în ritmul ei.','Dacă apare o emoție, o primești și o lași să treacă. Ea nu te definește.','Mulțumește legăturii pentru ce te-a învățat, apoi dă-i drumul.','Observă ce rămâne în loc când firul s-a dus: un spațiu limpede.'];
const cob=[Object.assign(mk('Din vârful bradului, din stea, începe să curgă o lumină blândă. Va coborî prin toate cele zece trepte ale copacului, până jos, în lume. Tu doar o însoțești.',0,18),{x:['Lumina nu se grăbește: ea știe drumul.','Tu nu ai nimic de făcut, doar să privești cum coboară.']})];
S.forEach((x,i)=>cob.push(Object.assign(mk('Ajungi la '+x.n+', '+x.ro+'. '+x.vis,i,22,[2,4,7].includes(i)),{x:[POOL_C[i%4].replace('{n}',x.n),'Întrebare pentru acest loc: '+x.q+' Nu cauți răspunsul, doar o lași să răsune.']})));
cob.push(Object.assign(mk('Lumina a ajuns jos, în Malkuth, și se odihnește în trupul tău, în casa ta, în ziua ta. Mulțumește fiecărei trepte pe care ai străbătut-o.',9,20),{x:['Simți cum toate treptele rămân luminate în urma ei, ca un șir de felinare.','Poți purta această lumină în ziua de mâine, ca pe o lampă mică.']}));
const urc=[Object.assign(mk('La baza coloanei, în Malkuth, doarme un șarpe de foc, încolăcit și cald ca jarul. Pe măsură ce respiri, el se trezește încet, fără grabă și fără teamă. Nu îl împingi: îl însoțești, iar el urcă pe drumul lui.',9,28),{x:['Poți opri oricând și te poți întoarce la respirație. Nimic nu se întâmplă cu forța.','Dacă e prea mult, imaginează-ți flacăra mai mică și mai blândă.']})];
for(let i=9;i>=0;i--){const x=S[i];urc.push(Object.assign(mk(i===0?'Ajungi în Keter, '+x.ro+'. Șarpele de foc se liniștește și devine lumină. Deasupra creștetului strălucește Steaua. '+x.vis:'Urci la '+x.n+', '+x.ro+'. '+x.vis,i,22,[2,4,7].includes(i)),{x:[POOL_U[i%4],'Mai târziu, în ziua ta, poți încerca un gest mic legat de '+x.n+': '+lc(x.pr)]}))}
const leg=[Object.assign(mk('Vei urca prin zece trepte, de jos în sus. La fiecare, privești o legătură veche, o lași să se subțieze și o lași să plece. Nimic nu se taie cu forța: lumina face ce are de făcut.',9,20),{x:['Nu trebuie să știi dinainte ce legături vei întâlni. Ele vin singure.','Dacă o legătură nu vrea să plece încă, o lași în pace: nu ai nimic de dovedit.']})];
for(let i=9;i>=0;i--){const x=S[i];leg.push(Object.assign(mk('Ajungi la '+x.n+', '+x.ro+'. Aici se află o legătură: '+x.tie+' Dă-i un nume, în gând. O vezi ca pe un fir argintiu care iese din trupul tău, în dreptul lui '+x.n+'. O rază de lumină atinge firul; el se subțiază ca ceața și se desprinde de la sine. Respiri, iar locul rămâne liber.',i,30,[2,4,7].includes(i)),{x:[POOL_L[i%4],'Dacă te ajută, pune-ți în gând întrebarea: '+x.q]}))}
leg.push(Object.assign(mk('Sus, în Keter, nu a mai rămas nicio legătură care să te țină pe loc. A rămas un singur fir, de aur: cel care te leagă de Stea și de lumina din care vii. Îl simți ușor, puternic și sigur. Cu el rămâi liber.',0,26),{k:'gold',x:['Firul de aur nu strânge: doar leagă, ca o privire.','Rămâi cu el o respirație sau două, apoi te pregătești să cobori.']}));
const ex=(t,s,b,x,k,o)=>Object.assign(mk(t,s,b,o),{x,k});
const nas=[
ex('Începi în Malkuth, la baza coloanei. Ești într-un staul de iarnă, în noaptea Crăciunului. În mijloc stă ieslea: câteva fire de paie și o lumină mică, aproape nevăzută.',9,22,['Miroase a paie și a lemn. Simți aerul cald al unui loc mic, ferit de vânt.','Nu e nevoie de nimic mai mult decât această liniște.']),
ex('Lângă iesle stă mielul, cald și liniștit. Îi simți respirația. El este blândețea care nu se apără, partea din tine care știe să fie simplă.',9,22,['Lâna lui e caldă sub palma ta. Respirația lui e lentă și te liniștește.','Lasă blândețea lui să fie și a ta pentru o clipă.'],0,1),
ex('Primul dar este aurul: putere, soare. Îl așezi lângă iesle și simți în piept o forță limpede, ca un soare mic.',9,22,['Aurul strălucește fără zgomot. Simți o putere care nu se impune, ci susține.','Ce parte din tine merită să fie luminată de acest soare?'],'aur'),
ex('Al doilea dar este tămâia: rugăciune, spirit. Fumul urcă drept, ca un gând curat spre Stea.',9,22,['Fumul ia cu el grijile mărunte și le topește în înalt.','Rămâi cu respirația lentă, ca o rugăciune fără cuvinte.'],'tamaie'),
ex('Al treilea dar este smirna: sacrificiu, materie. Este amară, dar păstrează. Lași aici ce ai purtat greu: oboseala, ce ai dat și nu ți s-a întors.',9,22,['Amărăciunea smirnei nu te sperie: este doar adevăr, spus încet.','Ce ai pus jos nu mai trebuie purtat înapoi.'],'smirna'),
ex('Urci prin coloană până la Tiferet, în inima ta. Lumina din iesle s-a mutat aici: un soare auriu, mic, care crește de la sine. Aici se naște Lumina.',5,24,['Soarele din inimă nu arde. Încălzește de la sine, ca o sobă de iarnă.','Pune mâna pe inimă, dacă îți face bine, și simte pulsul ei.']),
ex('Deasupra, în Keter, Steaua veghează. Un fir de lumină coboară din ea și se așază în inima ta, ca o privire care se întoarce acasă.',0,22,['Firul din Stea nu are nicio greutate. Doar te leagă, ușor, de lumină.','Primești fără să meriți și fără să plătești: așa vine darul.']),
ex('La început a fost Cuvântul, spune tradiția. Ascultă în tine un singur cuvânt, fără sunet: cel care îți vine. Nu îl alege, primește-l.',7,22,['Cuvântul poate fi simplu: un nume, o culoare, un gest.','Dacă nu vine niciun cuvânt, tăcerea este tot un răspuns.'],0,1),
ex('Prin nașterea Luminii în noi, ne naștem și noi din nou: mai blânzi, mai limpezi, mai întregi. Ce s-a născut în iesle trăiește acum în inima ta și poți să îl porți în lume.',5,26,['Poți purta această lumină în fapte mici: o vorbă bună, o răbdare în plus.','Pe drumul înapoi spre ziua ta o păstrezi cu tine, ca pe o lumânare în palme.'])];
const cerT=[
['Imaginează-ți că stai în interiorul unui cerc auriu de lumină, destul de larg cât să te cuprindă. Marginea lui e un fir subțire de aur, care strălucește ușor. Aici ești la adăpost.',['Observă cum respiri în interiorul cercului: aici nu ai nimic de dovedit.','Dacă vrei, simte cum lumina aurie de la margine te încălzește ca un foc de iarnă.']],
['În fața ta, la aceeași distanță, apare un al doilea cerc auriu. În el așezi, în gând, cealaltă persoană, sau o parte din tine, sau o situație care te frământă. Nu trebuie să o vezi clar: e de ajuns să știi că e acolo.',['Nu trebuie să alegi cuvinte potrivite. O formă, o culoare sau un nume sunt de ajuns.','Dacă apare tensiune, o lași în cercul din fața ta, nu în al tău.']],
['Apropie încet cele două cercuri, până când se ating într-un singur punct, la mijloc. Nimic nu intră în cercul celuilalt. Doar marginile se ating.',['Urmărești cum distanța se micșorează fără grabă, în ritmul respirației.','La atingere nu se aude nimic, doar se simte o căldură mică.']],
['Acolo unde se ating, cercurile formează un opt culcat, semnul infinitului. Privește cum o linie aurie și vie trasează acest opt, trecând prin tine și prin celălalt cerc.',['Opt-ul se mișcă singur, ca un fir de lumină care știe drumul.','Centrul lui, locul de atingere, rămâne perfect liniștit.']],
['Gândurile tale despre această legătură pornesc, ca niște luminițe mici, pe linia opt-ului. Lasă-le să curgă prin punctul de atingere, spre celălalt cerc. Nu le ții, nu le judeci.',['Gândurile vechi, repetate, se subțiază pe drum și devin luminițe.','Nu urmărești fiecare gând: te uiți la întregul șir, ca la o rază care trece.']],
['Prin același opt curg și sentimentele: ce ai simțit și ce ai tăcut. Curg în ambele sensuri, ca un râu liniștit. Fiecare gând și fiecare sentiment își urmează drumul.',['Sentimentele nespuse își găsesc și ele loc pe linie, fără cuvinte.','Observă dacă te simți mai ușor pe măsură ce curgerea continuă.']],
['Acum fiecare gând și fiecare sentiment se întoarce la cel căruia îi aparține, curățat de lumina aurie. Primești înapoi doar ce este al tău, limpede și ușor. Ce este al celuilalt rămâne la el.',['Fiecare lucru se întoarce la locul lui, ca o piesă care se potrivește.','Ce nu a fost niciodată al tău nu mai trebuie purtat.']],
['Lasă cele două cercuri să se desprindă blând și să se topească în lumină, fiecare în pacea lui. Mulțumește. Rămâi o clipă în lumina care a rămas.',['Cercurile se fac mai fine ca ceața, apoi ca lumina dimineții.','Respiri o dată adânc și știi că poți relua oricând exercițiul.']]];
const cer=cerT.map((a,k)=>({t:a[0],s:null,b:20,x:a[1],k,o:0}));
/* Ancora: {w} = cuvântul ales de utilizator */
const anc=[
ex('Ai ales cuvântul „{w}”. Spune-l o dată în gând, încet, ca pe numele unei stele. În simbolistica astrologică, Nodul Nord este numit direcția de creștere. Aici îl iei doar ca pe o busolă interioară, nu ca pe o prezicere.',0,20,['Nu trebuie să știi dacă e cuvântul „corect”. E de ajuns să fie al tău, azi.','Dacă te răzgândești, poți alege alt cuvânt la o nouă rundă.']),
ex('Deasupra ta, în Keter, strălucește o stea la nord. Așază cuvântul „{w}” sub ea, ca pe o literă de lumină, mică și limpede.',0,16,['Steaua rămâne la locul ei, oricât ai merge. De aceea poate fi busolă.','Privește cum litera de lumină devine tot mai sigură.'],'n'),
ex('Un fir subțire de lumină coboară din stea până în inimă, în Tiferet. Cuvântul „{w}” coboară pe el și se așază în piept. Observă unde îl găsești în trup: în gât, în piept, în stomac sau în mâini.',5,20,['Nu e nevoie să simți ceva anume. Observi, atât.','Dacă locul se schimbă, îl urmărești.'],'n'),
ex('Respiră „{w}” în piept. Pe inspir spui în gând doar „{w}”; pe expir lași să se desfacă tot ce i se împotrivește. Nu lupți cu nimic.',5,20,['Ce se împotrivește nu e dușmanul tău: e doar obișnuință veche.','Cuvântul poate deveni mai încet, mai blând, ca o respirație.'],'n'),
ex('În Yesod, în fundație, lași o imagine să se formeze: cum ar arăta o zi în care ai merge, chiar și cu un singur pas mic, spre „{w}”? Privește scena ca pe un film scurt.',8,22,['Nu planifici nimic: lași imaginea să vină singură.','Observă ce porți în acea zi și cum te simți în ea.'],'n',1),
ex('Jos, în Malkuth, în ziua ta obișnuită, ancora își găsește locul. Alege un gest mic și concret pe care îl poți face azi sau mâine pentru „{w}”. Spune-l în gând, cu detalii: unde, când, cum.',9,24,['Gestul cel mai mic este cel mai bun: unul care încape într-un sfert de oră.','Dacă nu vine niciun gest, e în regulă: ancora poate sta și fără el.'],'ancora'),
ex('Ancora este acum una de lumină, nu de fier: nu te ține pe loc, ci te ține orientat. Poți merge oriunde, iar „{w}” rămâne busola.',5,18,['Cu această ancoră, orice abatere devine doar un ocol.','Poți reveni la ea cu o singură respirație.'],'ancora'),
ex('Mulțumești stelei și cuvântului. Pui mâna pe inimă și repeți „{w}” de trei ori, în gând. Când ești gata, te întorci în cameră.',0,14,['Trei repetări, fără grabă.','Cuvântul rămâne cu tine și când nu îl mai rostești.'])];
const sear=[
['Seara se lasă. Nu mai ai nimic de rezolvat până dimineață. Așază-te sau întinde-te într-un loc unde îți e cald, cu lumina slabă. Lasă ochii să se închidă, dacă vrei.',['Lista de mâine poate aștepta.','Telefonul poate rămâne departe: aici nu ai nevoie de el.']],
['Respiră în ritmul tău obișnuit, fără să-l schimbi. Observă doar că aerul intră și iese. Cu fiecare expirație, ziua se îndepărtează puțin.',['Gândurile care vin pot trece ca mașinile pe un drum îndepărtat.','Pauza de după expir poate fi ceva mai lungă, fără efort.']],
['Treci cu atenția prin trup, de la picioare spre cap. Unde găsești încordare, o lași să se topească, ca zăpada într-o palmă caldă.',['Fruntea, ochii și maxilarul se moaie.','Umerii se lasă grei, ca două pietre netede pe fundul unui lac.']],
['Gândește-te la un lucru mic care a mers bine azi. Poate o cană caldă, un cuvânt amabil, o clipă de soare. Mulțumește-i în gând.',['Poate fi ceva foarte simplu: o gustare, o melodie, o privire.','Lasă bucuria mică să te încălzească dinăuntru.']],
['Acum gândește-te la o persoană care ți-a făcut ziua mai ușoară, chiar și fără să știe. Trimite-i o dorință bună, în tăcere.',['Poate fi cineva apropiat sau un necunoscut care a zâmbit.','Nu trebuie să afle: darul tău rămâne între voi.'],1],
['Mulțumește corpului tău: picioarelor care te-au purtat, mâinilor care au lucrat, inimii care a bătut toată ziua fără să i-o ceri.',['Mulțumirea pentru corp nu cere perfecțiune.','Pune o mână pe locul care a muncit cel mai mult și spune „mulțumesc”.']],
['Dacă a fost ceva greu azi, nu îl rezolvi acum. Îl pui într-o cutie mică, o închizi și o lași pe masă până dimineață.',['Cutia stă bine pe masă și nu fuge nicăieri.','Dimineața vei avea mai multă lumină ca s-o deschizi, dacă va fi nevoie.'],1],
['Iartă-te pentru ce nu ai apucat să faci. Ai făcut destul pentru o zi. Mâine e o zi nouă, cu forțe noi.',['Greșelile mici nu călătoresc în somn.','Poți să-ți spui, în gând: am făcut ce am putut azi.']],
['Imaginează-ți o lumină caldă, ca a unei lumânări de departe, care învelește încet tot trupul. Greutatea ta se lasă în saltea, în pernă, în pământ.',['Lumina e caldă și nu se grăbește.','Fiecare parte a trupului se scufundă puțin mai adânc în odihnă.']],
['Respirația se face tot mai lentă și mai adâncă. Nu mai ai nimic de făcut și nicăieri de ajuns. Poți adormi aici. Noapte bună.',['Ai voie să te lași dus.','Dacă mai vin gânduri, le răspunzi doar: mâine.']]
].map(a=>({t:a[0],s:null,b:30,x:a[1],o:a[2]||0}));
const J={
coborare:{title:'Coborârea Luminii',em:'🌟',d:'Lumina coboară din Keter până în Malkuth, prin cele zece trepte ale copacului.',path:cob,scene:'tree',tg:[5,12,25]},
urcare:{title:'Urcarea Kundalini',em:'🔥',d:'Un șarpe de foc se trezește la baza coloanei și urcă, treaptă cu treaptă, până la Stea.',path:urc,scene:'tree',tg:[5,12,25]},
legaturi:{title:'Tăierea legăturilor',em:'🧵',d:'De jos în sus, la fiecare sefira privești o legătură veche și o lași să plece. Ideea de „tăiere a legăturilor” este explorată în cărțile Phyllis Krystal; aici textele sunt originale și nu reproduc nimic din lucrările ei.',path:leg,scene:'tree',tg:[6,14,25]},
nastere:{title:'Nașterea interioară',em:'🐑',d:'De la iesle, miel și cele trei daruri, până la Lumina din inima Tiferet, Stea și Cuvânt.',path:nas,scene:'tree',tg:[5,12,25]},
cercuri:{title:'Ritualul cercurilor de aur',em:'♾️',d:'Practică scurtă, cu animație: două cercuri de aur care se ating formează un opt. Gândurile și sentimentele curg prin el și se întorc curățate la cel căruia îi aparțin.',path:cer,scene:'cercuri',tg:[5,10,18],disc:'Exercițiu de imaginație simbolică. Aplicația nu vorbește cu nimeni și nu trimite nimic nimănui: totul se petrece doar în mintea ta.'},
ancora:{title:'Ancora Nodului Nord',em:'🧭',d:'Practică scurtă: alegi un cuvânt care arată direcția ta de creștere, iar cuvântul se țese în pași: stea, inimă, imagine, gest mic.',path:anc,scene:'tree',tg:[4,8,15],pre:'mini',post:'mini',word:1,disc:'Referirea la Nodul Nord este simbolică, nu o prezicere. Cuvântul tău rămâne doar pe acest dispozitiv.'},
seara:{title:'Seara: recunoștință',em:'🌙',d:'Zece pași liniștiți pentru sfârșitul zilei, potriviți înainte de somn. Se încheie încet, fără numărătoare.',path:sear,scene:'night',tg:[5,10,20],pre:'none',post:'none',sleep:1,disc:'Nu o face în timp ce conduci. Dacă ai probleme persistente cu somnul, vorbește cu un medic.'}};
const ORDER=['coborare','urcare','legaturi','nastere','cercuri','ancora','seara'];
const LEN=[['scurt','Scurt'],['mediu','Mediu'],['lung','Lung']];
const PROMPTS=['Ce am observat?','Ce las în urmă?','Ce iau cu mine?'];
/* ---- plan builder ---- */
function plan(id,L,word,intent){const j=J[id],rep=t=>t.replace(/\{w\}/g,word||'');
 const pick=(a,ph)=>a.filter(s=>!(L===0&&s.o)).map(s=>({t:rep(s.t+(L>=1&&s.x?' '+s.x[0]:'')+(L>=2&&s.x?' '+s.x[1]:'')),b:s.b,s:s.s==null?null:s.s,k:s.k,ph}));
 let a=[];
 if(j.pre!=='none')a=a.concat(pick(j.pre==='mini'?[IND[0],IND[1]]:IND,'Inducție'));
 let path=pick(j.path,j.sleep?'Seara':'Parcurs');
 if(intent&&!j.word&&!j.sleep)path.unshift({t:'Intenția ta: „'+intent+'”. Ține-o o clipă în gând, fără să o schimbi, ca pe o lumânare mică pe care o porți.',b:12,s:null,ph:'Parcurs'});
 a=a.concat(path);
 if(j.post==='mini')a=a.concat(pick(MINI_POST,'Reîntoarcere'));else if(j.post!=='none')a=a.concat(pick(RET,'Reîntoarcere'));
 const T=j.tg[L]*60,tot=f=>a.reduce((u,s)=>u+Math.max(s.b*f,s.t.length*.07),0);let lo=.2,hi=5;
 if(tot(lo)>=T)hi=lo;else for(let q=0;q<24;q++){const m=(lo+hi)/2;tot(m)>T?hi=m:lo=m}
 a.forEach(s=>s.d=Math.max(s.b*hi,s.t.length*.07));return {steps:a,total:a.reduce((u,s)=>u+s.d,0)}}
/* ---- state / prefs / history ---- */
const st={id:null,L:1,steps:[],i:0,el:0,paused:false,safe:false,speechDone:true,voice:false,drone:false,vol:.5,pace:1,rate:.85,vuri:'',word:'',intent:'',vis:[],lastT:0,raf:0};
const pref=Object.assign({voice:false,drone:false,vol:.5,pace:'1',rate:.85,vuri:'',len:1},N.Store.get('nat.journey.pref',{}));
const hist=()=>N.Store.get('nat.journey.hist',{})||{};
function histLine(id){const h=hist()[id];if(!h||!h.n)return 'Încă nu ai făcut această călătorie.';let d='';try{d=new Date(h.last).toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'})}catch(e){}return 'Ultima dată: '+d+' · făcută de '+h.n+(h.n===1?' dată':' ori')}
function addHist(id){const h=hist();const e=h[id]||{n:0};e.n=(e.n||0)+1;e.last=new Date().toISOString();h[id]=e;N.Store.set('nat.journey.hist',h)}
const FOC={'jr-home':'jr-ht','jr-setup':'jr-sth','jr-run':'jr-rh','jr-ref':'jr-rt'};
function show(w,focus){['jr-home','jr-setup','jr-run','jr-ref'].forEach(k=>$(k).hidden=k!==w);if(focus)setTimeout(()=>{const f=$(FOC[w]);if(f)f.focus()},30)}
/* ---- cards ---- */
function renderCards(){const c=$('jr-cards');c.replaceChildren();ORDER.forEach(id=>{const j=J[id];c.append(el('div',{class:'card'},el('h3',{text:j.em+' '+j.title}),el('p',{class:'mut small',text:j.d}),el('p',{class:'jr-hist',text:histLine(id)}),el('button',{class:'btn pri',type:'button',onclick:()=>openSetup(id),'aria-label':'Deschide: '+j.title,text:'Deschide'})))})}
renderCards();$('jr-sand').onclick=()=>N.goTab('nisip');
/* ---- speech ---- */
let gen=0,spT=0,voices=[];
const synth=()=>{try{return window.speechSynthesis}catch(e){return null}};
function loadVoices(){try{voices=synth().getVoices()||[]}catch(e){voices=[]}}
loadVoices();try{synth().addEventListener('voiceschanged',()=>{loadVoices();fillVoices()})}catch(e){}
const roV=()=>voices.filter(v=>/^ro/i.test(v.lang));
function chosenVoice(){const u=st.vuri||$('jr-vsel')&&$('jr-vsel').value;if(u){const v=voices.find(v=>v.voiceURI===u);if(v)return v}return roV()[0]||null}
function sentences(t){return t.match(/[^.!?…]+[.!?…]*["”»]?\s*/g)||[t]}
function cancelSpeech(){gen++;clearTimeout(spT);try{const s=synth();if(s)s.cancel()}catch(e){}}
function sayText(text,done,rate,voice){cancelSpeech();const g=gen,s=synth();if(!s||typeof SpeechSynthesisUtterance==='undefined'){done&&done();return false}
 const parts=sentences(text).map(x=>x.trim()).filter(Boolean);let k=0;
 const next=()=>{if(g!==gen)return;if(k>=parts.length){done&&done();return}const u=new SpeechSynthesisUtterance(parts[k++]);u.lang='ro-RO';if(voice)u.voice=voice;u.rate=rate;u.onend=u.onerror=()=>{if(g===gen)next()};try{s.speak(u)}catch(e){done&&done()}};
 spT=setTimeout(()=>{if(g===gen)next()},120);return true}
function speakNow(){cancelSpeech();clearTimeout(st.spd);if(!st.voice||st.paused||st.safe){st.speechDone=true;return}st.speechDone=false;const idx=st.i,tok=++st.tok;
 st.spd=setTimeout(()=>{if(tok!==st.tok||st.paused||st.safe)return;if(!sayText(st.steps[idx].t,()=>{if(st.i===idx&&tok===st.tok)st.speechDone=true},st.rate,chosenVoice()))st.speechDone=true},280)}
st.tok=0;
function fillVoices(){const sel=$('jr-vsel');if(!sel)return;const cur=sel.value||st.vuri||pref.vuri;const ro=roV(),oth=voices.filter(v=>!/^ro/i.test(v.lang));
 const o=(v)=>el('option',{value:v.voiceURI,text:v.name+' ('+v.lang+')',selected:v.voiceURI===cur});
 sel.replaceChildren(el('option',{value:'',text:ro.length?'Automat (prima voce în română)':'Automat'}),...(ro.length?[el('optgroup',{label:'Română'},...ro.map(o))]:[]),...(oth.length?[el('optgroup',{label:'Alte limbi (pronunție nepotrivită)'},...oth.map(o))]:[]));
 const n=$('jr-vnote');if(n)n.textContent=!voices.length?'Nu am găsit nicio voce de sinteză pe acest dispozitiv sau browser. Poți citi textul de pe ecran; dronă sonoră rămâne disponibilă.':ro.length?'Voce în română găsită: '+ro[0].name+'.':'Nu am găsit o voce în română pe acest dispozitiv. Poți alege o voce din altă limbă, dar pronunția va suna ciudat, sau poți citi textul de pe ecran. De obicei, o voce în română se instalează din setările de sistem (limbă și voce).'}
/* ---- drone ---- */
let ac=null,dg=null,oscs=[],dsus=0;
const dv=()=>st.vol*.25;
function droneStart(){if(ac)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();dg=ac.createGain();dg.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=600;
 const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.08;lg.gain.value=120;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
 oscs=[lfo];[[110,0],[164.8,4],[220,-5]].forEach(([f,d])=>{const o=ac.createOscillator();o.type='sine';o.frequency.value=f;o.detune.value=d;const g=ac.createGain();g.gain.value=f===110?.5:.3;o.connect(g);g.connect(lp);o.start();oscs.push(o)});
 lp.connect(dg);dg.connect(ac.destination);if(ac.resume)ac.resume();dg.gain.setTargetAtTime(dv(),ac.currentTime+.3,3)}catch(e){ac=null}}
function droneVol(){if(!ac)return;const n=ac.currentTime;dg.gain.cancelScheduledValues(n);dg.gain.setTargetAtTime(dv(),n,.4)}
function droneHold(on){if(!ac)return;clearTimeout(dsus);const n=ac.currentTime;dg.gain.cancelScheduledValues(n);if(on){try{ac.resume()}catch(e){}dg.gain.setTargetAtTime(dv(),n+.1,1.5)}else{dg.gain.setTargetAtTime(0,n,.35);const a=ac;dsus=setTimeout(()=>{try{a.suspend()}catch(e){}},1600)}}
function droneStop(sec){if(!ac)return;clearTimeout(dsus);const a=ac,g=dg,o=oscs;ac=null;dg=null;oscs=[];sec=sec||3;try{a.resume();g.gain.cancelScheduledValues(a.currentTime);g.gain.setTargetAtTime(0,a.currentTime,sec/4)}catch(e){}setTimeout(()=>{o.forEach(x=>{try{x.stop()}catch(e){}});try{a.close()}catch(e){}},sec*1000+600)}
/* ---- setup screen ---- */
function openSetup(id){const j=J[id];st.id=id;const p=pref;st.L=Math.min(2,Math.max(0,+p.len||1));
 const ck=(i,t,v)=>el('label',{class:'jr-ck'},el('input',{type:'checkbox',id:i,checked:v}),t);
 const pace=el('select',{id:'jr-pace'},...[['1.5','Lent (×1,5)'],['1','Normal'],['0.75','Rapid (×0,75)']].map(([v,t])=>el('option',{value:v,text:t,selected:String(p.pace)===v})));
 const vol=el('input',{type:'range',id:'jr-vol',min:'0',max:'1',step:'0.05',value:String(p.vol),'aria-label':'Volum dronă'});
 const rate=el('input',{type:'range',id:'jr-rate',min:'0.6',max:'1.2',step:'0.05',value:String(p.rate),'aria-label':'Viteza vocii'});
 const rv=el('span',{id:'jr-ratev',class:'small mut',text:(+p.rate).toFixed(2)});
 const lens=el('fieldset',null,el('legend',{text:'Durată'}),...LEN.map(([k,t],q)=>{const m=Math.round(plan(id,q,'x','').total/60);return el('label',{class:'jr-ck'},el('input',{type:'radio',name:'jr-len',value:String(q),checked:q===st.L,onchange:()=>{st.L=q}}),t+' (~'+m+' min)')}));
 const inp=el('input',{type:'text',id:'jr-int',maxlength:j.word?'40':'200',placeholder:j.word?'ex.: curaj, blândețe, claritate…':'ex.: liniște, claritate, iertare…','aria-required':j.word?'true':'false'});
 const vtest=el('button',{class:'btn',type:'button',onclick:()=>{st.rate=+$('jr-rate').value;st.vuri=$('jr-vsel').value;sayText('Aceasta este o probă de voce. Respiră lin, nu te grăbi.',null,st.rate,chosenVoice())},text:'Testează vocea'});
 const sub=t=>el('p',{class:'jr-sub',text:t});
 $('jr-setup').replaceChildren(el('div',{class:'card jr-set'},el('h3',{id:'jr-sth',tabindex:'-1',text:j.em+' '+j.title}),el('p',{class:'mut',text:j.d}),
  j.disc?el('div',{class:'disc',text:j.disc}):null,lens,
  el('label',{for:'jr-int',text:j.word?'Cuvântul direcției tale de creștere (obligatoriu)':'Intenție (opțional)'}),inp,
  el('label',{for:'jr-pace',text:'Ritm'}),pace,
  sub('Voce'),ck('jr-voice','Voce (sinteză vocală a dispozitivului)',p.voice),
  el('label',{for:'jr-vsel',text:'Alege vocea'}),el('select',{id:'jr-vsel'}),
  el('p',{class:'small mut',id:'jr-vnote','aria-live':'polite'}),
  el('label',{for:'jr-rate',text:'Viteza vocii'}),el('div',{class:'row'},el('div',{style:'flex:1'},rate),rv),vtest,
  sub('Sunet'),ck('jr-drone','Dronă sonoră lină (urcă și coboară lent)',p.drone),el('label',{for:'jr-vol',text:'Volum dronă'}),vol,
  el('div',{class:'disc',text:'Nu este terapie și nici tratament medical. Poți opri oricând, cu butonul „Pauză sigură”. Nu face exercițiul în timp ce conduci sau folosești utilaje. Dacă amintirile sau emoțiile devin copleșitoare, oprește-te și vorbește cu un specialist sau cu o persoană de încredere.'}),
  el('div',{class:'row'},el('button',{class:'btn pri',id:'jr-go',type:'button',onclick:begin,text:'Începe'}),el('button',{class:'btn',type:'button',onclick:()=>{renderCards();show('jr-home',true)},text:'Înapoi'}))));
 st.vuri=p.vuri;loadVoices();fillVoices();
 $('jr-vol').addEventListener('input',()=>{st.vol=+$('jr-vol').value;droneVol()});
 $('jr-rate').addEventListener('input',()=>{$('jr-ratev').textContent=(+$('jr-rate').value).toFixed(2)});
 N.goTab('calatorie');show('jr-setup',true)}
N.startJourney=function(id){if(!J[id])return;N.goTab('calatorie');openSetup(id)};
/* ---- run ---- */
function begin(){const j=J[st.id];const w=$('jr-int').value.trim();
 if(j.word&&!w){N.toast('Scrie întâi un cuvânt');$('jr-int').focus();return}
 st.word=j.word?w:'';st.intent=j.word?'':w;st.pace=parseFloat($('jr-pace').value)||1;st.voice=$('jr-voice').checked;st.drone=$('jr-drone').checked;st.vol=+$('jr-vol').value;st.rate=+$('jr-rate').value;st.vuri=$('jr-vsel').value;
 N.Store.set('nat.journey.pref',{voice:st.voice,drone:st.drone,vol:st.vol,pace:String(st.pace),rate:st.rate,vuri:st.vuri,len:st.L});Object.assign(pref,{voice:st.voice,drone:st.drone,vol:st.vol,pace:String(st.pace),rate:st.rate,vuri:st.vuri,len:st.L});
 cancelSpeech();st.steps=plan(st.id,st.L,st.word,st.intent).steps;st.i=0;st.paused=false;st.safe=false;st.vis=Array(10).fill(false);st.done=false;vt=0;snow=[];
 $('jr-rh').textContent=j.em+' '+j.title;$('jr-run').classList.toggle('night',!!j.sleep);$('jr-barw').hidden=$('jr-cnt').hidden=!!j.sleep;
 $('jr-safeov').hidden=true;if(st.drone)droneStart();setupCanvas();show('jr-run',true);setPauseUi();goStep(0);st.lastT=performance.now();clearInterval(st.timer);st.timer=setInterval(tick,200)}
const SCN=(i)=>S[i]?S[i].n+', '+S[i].ro:'';
function goStep(i){st.i=Math.max(0,Math.min(st.steps.length-1,i));st.el=0;const s=st.steps[st.i];
 $('jr-text').textContent=s.t;$('jr-ph').textContent=s.ph;$('jr-cnt').textContent=(st.i+1)+' / '+st.steps.length;$('jr-fill').style.width=((st.i+1)/st.steps.length*100)+'%';
 st.cs=s.s;st.k=s.k;if(s.s!=null)st.vis[s.s]=true;
 const sc=J[st.id].scene;$('jr-cv').setAttribute('aria-label',sc==='cercuri'?'Scenă: două cercuri de aur care formează un opt':sc==='night'?'Scenă: lună, stele și o lumină caldă, liniștită':'Scenă: Copacul Vieții'+(s.s!=null?'; sefira activă: '+SCN(s.s):'; respirație'));
 if(RM()){frame(10,true)}else wake();speakNow()}
function dur(s){return s.d*st.pace}
function tick(){const now=performance.now(),dt=Math.min(.6,(now-st.lastT)/1000);st.lastT=now;if(st.paused||st.safe||st.done)return;st.el+=dt;const d=dur(st.steps[st.i]);if(st.el>=d&&(st.speechDone||st.el>d+25)){if(st.i>=st.steps.length-1)finish();else goStep(st.i+1)}}
function setPaused(v){if(st.paused===v)return;st.paused=v;setPauseUi();if(v){clearTimeout(st.spd);st.tok++;cancelSpeech();droneHold(false)}else{st.lastT=performance.now();droneHold(true);speakNow();wake()}}
function setPauseUi(){$('jr-pause').textContent=st.paused?'Reia':'Pauză';$('jr-pause').setAttribute('aria-pressed',String(st.paused))}
function pauseToggle(){if(st.safe)return;setPaused(!st.paused)}
function cleanup(sec){clearInterval(st.timer);st.timer=null;clearTimeout(st.spd);st.tok++;cancelSpeech();droneStop(sec);st.done=true;cancelAnimationFrame(st.raf);st.raf=0;st.safe=false;$('jr-safeov').hidden=true}
function finish(){const j=J[st.id];cleanup(j.sleep?9:3);addHist(st.id);renderCards();
 $('jr-prompts').replaceChildren(...PROMPTS.map((q,k)=>el('div',null,el('label',{for:'jr-q'+k,class:'jr-qn',text:q}),el('textarea',{id:'jr-q'+k,style:'min-height:56px'}))));
 $('jr-rt').textContent='Reflecție: '+j.title;$('jr-rta').value='';show('jr-ref',true)}
function leave(){cleanup(2);renderCards();show('jr-home',true)}
function openSafe(){if(st.safe||st.done)return;st.safe=true;st.wasPaused=st.paused;st.paused=true;setPauseUi();clearTimeout(st.spd);st.tok++;cancelSpeech();droneHold(false);$('jr-safeov').hidden=false;setTimeout(()=>$('jr-sh').focus(),20)}
function closeSafe(){if(!st.safe)return;st.safe=false;$('jr-safeov').hidden=true;st.paused=!!st.wasPaused;setPauseUi();if(!st.paused){st.lastT=performance.now();droneHold(true);speakNow();wake()}$('jr-safe').focus()}
$('jr-safe').onclick=openSafe;$('jr-sback').onclick=closeSafe;$('jr-sclose').onclick=leave;
$('jr-pause').onclick=pauseToggle;$('jr-back').onclick=()=>{if(!st.safe)goStep(st.i-1)};$('jr-next').onclick=()=>{if(st.safe)return;if(st.i>=st.steps.length-1)finish();else goStep(st.i+1)};
let ct=0;const endb=$('jr-end');function endTap(){if(endb.dataset.arm){clearTimeout(ct);endb.dataset.arm='';endb.textContent='Încheie';leave()}else{endb.dataset.arm='1';endb.textContent='Sigur? Atinge din nou';ct=setTimeout(()=>{endb.dataset.arm='';endb.textContent='Încheie'},3000)}}
endb.onclick=endTap;
function saveRef(){const j=J[st.id];const parts=[];if(st.word)parts.push('Cuvânt: '+st.word);if(st.intent)parts.push('Intenție: '+st.intent);
 PROMPTS.forEach((q,k)=>{const v=$('jr-q'+k).value.trim();if(v)parts.push(q+'\n'+v)});const r=$('jr-rta').value.trim();if(r)parts.push(r);
 N.journalAdd({type:'sesiune',title:j.title,text:parts.join('\n\n')||'Sesiune încheiată.'})}
$('jr-save').onclick=()=>{saveRef();show('jr-home',true)};
$('jr-sandgo').onclick=()=>{saveRef();show('jr-home');N.goTab('nisip')};
$('jr-done').onclick=()=>show('jr-home',true);
document.addEventListener('keydown',e=>{if($('jr-run').hidden||sec.hidden)return;
 if(st.safe){if(e.key==='Escape'){e.preventDefault();closeSafe()}else if(e.key==='Tab'){const f=[$('jr-sback'),$('jr-sclose')],a=document.activeElement,k=f.indexOf(a);e.preventDefault();(f[(k+(e.shiftKey?-1:1)+2)%2]).focus()}return}
 const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;
 if(e.key==='Escape')endTap();else if(t==='BUTTON')return;else if(e.key===' '){e.preventDefault();pauseToggle()}else if(e.key==='ArrowRight')$('jr-next').click();else if(e.key==='ArrowLeft')$('jr-back').click()});
new MutationObserver(()=>{if(sec.hidden){if(!$('jr-run').hidden)leave();stopB();cancelSpeech()}}).observe(sec,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelSpeech();stopB();if(!$('jr-run').hidden&&!st.done&&!st.safe&&!st.paused){setPaused(true)}}});
addEventListener('pagehide',()=>{cancelSpeech()});
/* ---- canvas scene ---- */
let W=300,H=340,cvx=null,vt=0,snow=[];const sc2={n:Array(10).fill(.14),ox:0,oy:0,hx:[]};
const EDG=[[0,1],[0,2],[0,5],[1,2],[1,3],[1,5],[2,4],[2,5],[3,4],[3,5],[3,6],[4,5],[4,7],[5,6],[5,7],[5,8],[6,7],[6,8],[6,9],[7,8],[7,9],[8,9]];
function setupCanvas(){const m=J[st.id].scene;W=m==='cercuri'?360:m==='night'?320:300;H=m==='cercuri'?220:m==='night'?260:340;const cv=$('jr-cv'),d=Math.min(2,window.devicePixelRatio||1);cv.width=W*d;cv.height=H*d;cv.style.aspectRatio=W+'/'+H;cvx=cv.getContext('2d');cvx.setTransform(d,0,0,d,0,0);
 const n=m==='cercuri'?0:m==='night'?34:26;snow=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.5+.4,v:Math.random()*10+6,p:Math.random()*6}));
 sc2.n.fill(.14);const p=P(0);sc2.ox=p[0];sc2.oy=p[1]}
const P=i=>[W/2+(S[i].x-300)*W/290,22+(S[i].y-150)/620*(H-48)];
function wake(){if(RM()||st.raf||st.paused||st.safe||st.done)return;st.rawLast=0;st.raf=requestAnimationFrame(loop)}
function loop(t){st.raf=0;if(st.paused||st.safe||st.done||document.hidden||$('jr-run').hidden)return;if(t-(st.rawLast||0)>=33){const dt=st.rawLast?Math.min(.1,(t-st.rawLast)/1000):.033;st.rawLast=t;frame(dt)}st.raf=requestAnimationFrame(loop)}
function glow(x,y,r,col,a){const g=cvx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');cvx.globalAlpha=a;cvx.fillStyle=g;cvx.beginPath();cvx.arc(x,y,r,0,6.2832);cvx.fill();cvx.globalAlpha=1}
function frame(dt,snap){if(!cvx||st.id==null)return;const x=cvx,m=J[st.id].scene,rm=RM();vt+=dt;const lerp=(a,b,k)=>snap||rm?b:a+(b-a)*Math.min(1,dt*k);
 x.clearRect(0,0,W,H);
 if(m==='cercuri'){drawCirc(x,rm);return}
 const prog=st.steps.length?(st.i+(st.el/Math.max(1,dur(st.steps[st.i]||{d:1})))) /st.steps.length:0;
 /* snow / stars */
 const night=m==='night';x.fillStyle='#fff';for(const f of snow){if(!rm&&!snap){f.y+=f.v*dt*(night?.3:1);f.x+=Math.sin(vt*.6+f.p)*6*dt;if(f.y>H){f.y=-3;f.x=Math.random()*W}}x.globalAlpha=(night?.3+.5*Math.abs(Math.sin(vt*.9+f.p)):.45)*(night?1-.6*prog:1);x.beginPath();x.arc(f.x,f.y,f.r,0,6.2832);x.fill()}x.globalAlpha=1;
 if(night){const dim=1-.6*prog,mx=W*.72,my=H*.24;x.globalAlpha=.85*dim;x.fillStyle='#f3ecd8';x.beginPath();x.arc(mx,my,22,0,6.2832);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(mx+10,my-5,19,0,6.2832);x.fill();x.globalCompositeOperation='source-over';x.globalAlpha=1;
  const br=.5-.5*Math.cos(vt*6.2832/10),r=26+22*br;glow(W/2,H*.62,r*2.4,'rgba(255,200,110,.9)',.55*dim);glow(W/2,H*.62,r,'#fff3c4',.9*dim);return}
 const cs=st.cs;
 for(let i=0;i<10;i++){const tg=i===cs?1:st.vis[i]&&['coborare','urcare','legaturi'].includes(st.id)?.4:.14;sc2.n[i]=lerp(sc2.n[i],tg,3)}
 const dimT=cs==null?.4:1;x.lineWidth=1;x.strokeStyle='rgba(232,193,90,'+.2*dimT+')';x.beginPath();EDG.forEach(([a,b])=>{const A=P(a),B=P(b);x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1])});x.stroke();
 const id=st.id,k=st.k,tp=cs!=null?P(cs):[W/2,H*.5];
 /* north star for ancora/nastere */
 const kp=P(0);if(id==='ancora'||(id==='nastere'&&cs===0)||k==='gold'){const a=.6+.4*Math.sin(vt*2);glow(kp[0],kp[1],40,'#fff3c4',.5*a);x.strokeStyle='rgba(255,243,196,'+.8*a+')';x.lineWidth=1.5;x.beginPath();for(let q=0;q<4;q++){const an=q*Math.PI/4;x.moveTo(kp[0]+Math.cos(an)*6,kp[1]+Math.sin(an)*6);x.lineTo(kp[0]+Math.cos(an)*26,kp[1]+Math.sin(an)*26);x.moveTo(kp[0]-Math.cos(an)*6,kp[1]-Math.sin(an)*6);x.lineTo(kp[0]-Math.cos(an)*26,kp[1]-Math.sin(an)*26)}x.stroke()}
 /* manger glow */
 if(id==='nastere'){const g=P(9);glow(g[0],g[1]+2,34+4*Math.sin(vt*2),'rgba(255,190,90,.95)',.55+.15*(cs===9?1:0));x.strokeStyle='rgba(255,220,140,.9)';x.lineWidth=2;x.beginPath();x.moveTo(g[0]-18,g[1]+10);x.lineTo(g[0]-12,g[1]+22);x.lineTo(g[0]+12,g[1]+22);x.lineTo(g[0]+18,g[1]+10);x.stroke();
  const te=Math.min(1,st.el/8);if(k==='aur'){for(let q=0;q<5;q++){const u=(vt*.4+q/5)%1;x.fillStyle='rgba(255,215,90,'+(1-u)+')';x.beginPath();x.arc(g[0]-24+q*12,g[1]-4-u*34,2.6,0,6.2832);x.fill()}}
  if(k==='tamaie'){const a=P(5);x.strokeStyle='rgba(235,235,255,'+(.3+.4*te)+')';x.lineWidth=2;x.beginPath();for(let u=0;u<=1;u+=.05){const px=g[0]+Math.sin(u*9+vt*2)*7,py=g[1]-u*(g[1]-a[1]);u?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
  if(k==='smirna'){for(let q=0;q<4;q++){const u=(vt*.3+q/4)%1;x.fillStyle='rgba(170,110,60,'+(1-u)+')';x.beginPath();x.arc(g[0]-14+q*9,g[1]-30+u*30,3,0,6.2832);x.fill()}}}
 /* nodes */
 for(let i=0;i<10;i++){const p=P(i),g=sc2.n[i],c=S[i].c,pu=i===cs&&!rm?1+.18*Math.sin(vt*3):1;glow(p[0],p[1],(9+26*g)*pu,c,.15+.7*g);x.globalAlpha=.3+.7*g;x.fillStyle=c;x.beginPath();x.arc(p[0],p[1],7+3*g,0,6.2832);x.fill();x.globalAlpha=1;
  if(g>.5){x.fillStyle='rgba(243,236,216,'+Math.min(1,(g-.5)*2)+')';x.font='12px Georgia,serif';x.textAlign=p[0]>W/2+10?'right':p[0]<W/2-10?'left':'center';const dx=p[0]>W/2+10?-16:p[0]<W/2-10?16:0;x.fillText(S[i].n,p[0]+dx,p[1]+(dx?4:-16))}}
 /* ancora line */
 if(id==='ancora'&&cs!=null&&cs!==0){x.strokeStyle='rgba(255,243,196,.55)';x.lineWidth=1.5;x.beginPath();x.moveTo(kp[0],kp[1]);x.lineTo(tp[0],tp[1]);x.stroke();if(k==='ancora'){x.font='20px serif';x.textAlign='center';x.fillText('⚓',tp[0],tp[1]+34)}}
 /* orb / thread / breathing */
 if(cs==null){const br=.5-.5*Math.cos(vt*6.2832/10),r=16+16*br;glow(W/2,H*.5,r*2.6,'rgba(232,193,90,.9)',.45);glow(W/2,H*.5,r,'#fff3c4',.95)}
 else{sc2.ox=lerp(sc2.ox,tp[0],id==='legaturi'?20:2.2);sc2.oy=lerp(sc2.oy,tp[1],id==='legaturi'?20:2.2);
  if(id==='legaturi'&&k!=='gold'){const side=tp[0]>=W/2?1:-1,pr=Math.min(1,st.el/(dur(st.steps[st.i])*.7)),len=64*(1-pr*pr);x.strokeStyle='rgba(205,216,255,'+(.25+.6*(1-pr))+')';x.lineWidth=2;x.beginPath();for(let u=0;u<=1;u+=.06){const px=tp[0]+side*(10+u*len),py=tp[1]+Math.sin(u*7+vt*3)*4*(1-pr);u?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();glow(tp[0],tp[1],30,'#e8e8f5',.35*(1-pr))}
  else if(id==='coborare'||id==='urcare'){const up=id==='urcare',col=up?'#ff9a3c':'#fff3c4';glow(sc2.ox,sc2.oy,22,col,.8);x.fillStyle=col;x.beginPath();x.arc(sc2.ox,sc2.oy,4+(up&&!rm?Math.sin(vt*9)*.8:0),0,6.2832);x.fill()}
  else if(id==='ancora'||id==='nastere'){glow(sc2.ox,sc2.oy,16,'#fff3c4',.5)}}}
function drawCirc(x,rm){const w=W,h=H,r=62,cy=h/2,ax=w/2-r,bx=w/2+r,k=st.k==null?0:st.k,tt=st.el,gt=vt;
 if(st.cs==null&&st.k==null){const br=rm?.5:.5-.5*Math.cos(vt*6.2832/10),rr=16+18*br;glow(w/2,cy,rr*2.6,'rgba(232,193,90,.9)',.45);glow(w/2,cy,rr,'#fff3c4',.95);return}
 const rel=k>=7?Math.max(0,1-tt/12):1,ex=k>=7?(1-rel)*18:0;x.lineWidth=2.5;
 const circ=(cx,a)=>{x.beginPath();x.arc(cx,cy,r+ex,0,6.2832);x.strokeStyle='rgba(232,193,90,'+a*rel+')';x.shadowColor='#e8c15a';x.shadowBlur=14*rel;x.stroke()};
 circ(ax,1);if(k>=1)circ(bx,1);
 if(k>=2){x.beginPath();x.arc(w/2,cy,5+(rm?0:2*Math.sin(gt*3)),0,6.2832);x.fillStyle='rgba(255,243,196,'+rel+')';x.fill()}
 const pos=u=>{u=((u%1)+1)%1;if(u<.5){const a=u*2*6.2832;return[ax+r*Math.cos(a),cy-r*Math.sin(a)]}const a=(u-.5)*2*6.2832;return[bx-r*Math.cos(a),cy-r*Math.sin(a)]};
 if(k>=3){x.beginPath();for(let q=0;q<=100;q++){const p=pos(q/100);q?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])}x.strokeStyle='rgba(255,236,160,'+.55*rel+')';x.lineWidth=3;x.stroke()}
 if(k>=4&&k<=7){const back=k>=6;for(let q=0;q<14;q++){const u=((rm?0:gt*.07)+q/14)*(back?-1:1);const p=pos(u);x.beginPath();x.arc(p[0],p[1],3.2,0,6.2832);x.fillStyle=back?'rgba(255,255,235,'+rel+')':'rgba(180,200,255,'+rel+')';x.shadowBlur=10;x.fill()}}
 x.shadowBlur=0}
addEventListener('resize',()=>{if(!$('jr-run').hidden&&RM())frame(10,true)});
/* ---- breathing tool ---- */
const PAT={box:[['Inspiră',4],['Ține',4],['Expiră',4],['Ține',4]],'46':[['Inspiră',4],['Expiră',6]],'478':[['Inspiră',4],['Ține',7],['Expiră',8]]};
let bt=null,bi=0,bn=0;
function stopB(){clearTimeout(bt);bt=null;const c=$('jr-bc');if(c){c.style.transition='transform .5s';c.style.transform='scale(.6)'}if($('jr-bl'))$('jr-bl').textContent='Pregătit';if($('jr-bgo'))$('jr-bgo').textContent='Începe'}
function stepB(){const p=PAT[$('jr-bsel').value],[n,s]=p[bi%p.length],c=$('jr-bc');$('jr-bl').textContent=n+' '+s;c.style.transition='transform '+s+'s ease-in-out';if(n==='Inspiră')c.style.transform='scale(1.45)';else if(n==='Expiră')c.style.transform='scale(.6)';
 bi++;if(bi%p.length===0){bn++;$('jr-bn').textContent=bn}bt=setTimeout(stepB,s*1000)}
$('jr-bgo').onclick=()=>{if(bt){stopB();return}bi=0;bn=0;$('jr-bn').textContent='0';$('jr-bgo').textContent='Oprește';stepB()};
$('jr-bsel').onchange=()=>{if(bt){stopB()}};

/* leaving the tab mid-journey: stop speech, timers, drone, breathing */
N.onLeave('calatorie',()=>{try{if(!$('jr-run').hidden&&!st.done){cleanup(1);renderCards();show('jr-home')}else if(!$('jr-run').hidden){cleanup(1)}}catch(e){console.error(e)}
 try{stopB()}catch(e){}try{cancelSpeech()}catch(e){}});
})();
