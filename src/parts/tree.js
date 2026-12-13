(function(){'use strict';
const {$,$$,el,SEF,LEGEND,speak,Store}=NAT;const svg=$('#treeSvg');
const RM=matchMedia('(prefers-reduced-motion:reduce)');
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const byId=id=>SEF.find(s=>s.id===id);
/* original Christmas correspondences (local, not in core) */
const XM={keter:'Steaua din vârf: lumina care veghează deasupra întregului brad.',
hokhmah:'Scânteia primei lumânări aprinse: o idee mică și limpede, într-o seară de iarnă.',
binah:'Noaptea lungă de decembrie, care poartă în ea lumina ce va crește.',
hesed:'Darurile de sub brad și masa deschisă pentru oricine bate la ușă.',
gevurah:'Gerul de afară și rânduiala din casă: limita care face sărbătoarea.',
tiferet:'Steaua inimii: globul de aur din mijlocul bradului, în jurul căruia se așază restul.',
netzach:'Verdele care rămâne și iarna: bradul viu, speranța care nu se stinge.',
hod:'Colindul: cuvântul spus cu mulțumire, de la o ușă la alta.',
yesod:'Lumina lumânării în noapte, ca luna pe zăpadă.',
malkuth:'Ieslea: pământ, paie și o lumină mică, născută în lucrurile de toate zilele.'};
const PIL={mercy:{ids:['hokhmah','hesed','netzach'],t:'Compasiune, pilonul din dreapta: dăruire, deschidere, energie activă.',c:'#4fd18a',x:350,w:130},
 mid:{ids:['keter','tiferet','yesod','malkuth'],t:'Echilibru, pilonul din mijloc: armonia celor două, drumul Luminii de sus în jos.',c:'#ffd23a',x:240,w:120},
 sev:{ids:['binah','gevurah','hod'],t:'Rigoare, pilonul din stânga: limită, formă, energie primitoare.',c:'#ff6b6b',x:120,w:130}};
const pillarOf=id=>Object.keys(PIL).find(k=>PIL[k].ids.includes(id));
const PILN={mercy:'Compasiune',mid:'Echilibru',sev:'Rigoare'};
const EDGES='keter-hokhmah keter-binah keter-tiferet hokhmah-binah hokhmah-tiferet hokhmah-hesed binah-tiferet binah-gevurah hesed-gevurah hesed-tiferet hesed-netzach gevurah-tiferet gevurah-hod tiferet-netzach tiferet-hod tiferet-yesod netzach-hod netzach-yesod netzach-malkuth hod-yesod hod-malkuth yesod-malkuth'.split(' ').map(e=>e.split('-'));
function serp(ph,a0){let d='';for(let y=770,i=0;y>=178;y-=6,i++){const t=(770-y)/592;const A=a0-20*t;const x=300+A*Math.sin((770-y)/38+ph);d+=(i?'L':'M')+x.toFixed(1)+' '+y+' '}return d}
function star(cx,cy,r1,r2,n){let p='';for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=Math.PI*i/n-Math.PI/2;p+=(cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1)+' '}return p}
/* layered bough with scalloped lower edge */
function tier(a,b,w,n){const H=b-a,e=2*w/n;let d=`M300 ${a} C${300+w*.18} ${a+H*.35} ${300+w*.75} ${b-H*.2} ${300+w} ${b-8}`;
 for(let i=1;i<=n;i++){const x=300+w-i*e;d+=` Q${(x+e/2).toFixed(1)} ${b+16} ${x.toFixed(1)} ${b-8}`}
 return d+` C${300-w*.75} ${b-H*.2} ${300-w*.18} ${a+H*.35} 300 ${a}Z`}
function cap(a,b,w,f,n){const y=a+(b-a)*f,r=w*f*.72,e=2*r/n;let d=`M300 ${a} L${300+r} ${y}`;
 for(let i=1;i<=n;i++){const x=300+r-i*e;d+=` Q${(x+e/2).toFixed(1)} ${y+13} ${x.toFixed(1)} ${y}`}return d+'Z'}
const TIERS=[[80,270,100,5,.5],[170,400,148,6,.46],[280,540,188,7,.42],[400,690,228,8,.38],[520,812,262,9,.34]];
function treeW(y){let m=0;TIERS.forEach(([a,b,w])=>{if(y>a&&y<b)m=Math.max(m,w*(y-a)/(b-a)*.8)});return m}
function gift(x,y,w,h,c,r){const m=x+w/2;return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y+h*.55}" width="${w}" height="${h*.45}" rx="2" fill="#000" opacity=".16"/><rect x="${x-2}" y="${y}" width="${w+4}" height="${(h*.22).toFixed(1)}" rx="2" fill="${c}" stroke="#000" stroke-opacity=".2"/><rect x="${m-3}" y="${y}" width="6" height="${h}" fill="${r}"/><rect x="${x}" y="${y+h*.5-2}" width="${w}" height="4" fill="${r}" opacity=".9"/><ellipse cx="${m-6}" cy="${y-3}" rx="7" ry="4.5" fill="${r}" transform="rotate(-25 ${m-6} ${y-3})"/><ellipse cx="${m+6}" cy="${y-3}" rx="7" ry="4.5" fill="${r}" transform="rotate(25 ${m+6} ${y-3})"/><circle cx="${m}" cy="${y-2}" r="3" fill="${r}" stroke="#000" stroke-opacity=".25"/></g>`}
let h=`<defs>
<linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23925b"/><stop offset="1" stop-color="#0a3a28"/></linearGradient>
<linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset=".55" stop-color="#14205a"/><stop offset="1" stop-color="#3a3f86"/></linearGradient>
<linearGradient id="gsn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8ff"/><stop offset="1" stop-color="#aebfe6"/></linearGradient>
<linearGradient id="gau1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4dffb0" stop-opacity="0"/><stop offset=".4" stop-color="#4dffb0" stop-opacity=".38"/><stop offset="1" stop-color="#4dffb0" stop-opacity="0"/></linearGradient>
<linearGradient id="gau2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b070ff" stop-opacity="0"/><stop offset=".5" stop-color="#b070ff" stop-opacity=".3"/><stop offset="1" stop-color="#b070ff" stop-opacity="0"/></linearGradient>
<linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#e8a317"/></linearGradient>
<linearGradient id="gcoat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a30f17"/><stop offset=".5" stop-color="#d11d26"/><stop offset="1" stop-color="#9a0e16"/></linearGradient>
<radialGradient id="gh"><stop offset="0" stop-color="#fff6c8" stop-opacity=".95"/><stop offset="1" stop-color="#ffd23a" stop-opacity="0"/></radialGradient>
<radialGradient id="gglobe" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#9fdcff"/><stop offset="1" stop-color="#3d8fe0"/></radialGradient>
<radialGradient id="gs" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`;
/* background: sky, aurora, mountains, chapel, snow */
h+=`<g id="L-bg"><rect width="600" height="900" fill="url(#gsky)"/>`;
h+=`<path d="M-20 330 C80 220 160 300 250 190 C330 110 420 230 520 140 C560 110 600 150 640 120 L640 260 C560 300 480 230 400 330 C320 420 220 330 130 430 C60 480 0 420 -20 450Z" fill="url(#gau1)"/><path d="M-20 450 C70 360 150 420 240 330 C320 260 400 340 480 270 C540 230 600 260 640 230 L640 330 C560 380 470 330 400 420 C330 480 230 410 150 500 C80 540 20 500 -20 540Z" fill="url(#gau2)"/>`;
for(let i=0;i<46;i++){const x=rnd()*600,y=rnd()*520;h+=`<circle ${i%7==0?'class="tw" ':''}cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(.6+rnd()*1.1).toFixed(1)}" fill="#fff" opacity="${(.35+rnd()*.5).toFixed(2)}"/>`}
h+=`<path d="M0 700 L50 610 L95 665 L150 560 L215 670 L270 620 L330 690 L400 590 L470 680 L520 630 L600 700 L600 830 L0 830Z" fill="#2a3774"/><path d="M150 560 L128 595 L142 590 L152 604 L162 588 L174 594Z M400 590 L378 624 L392 618 L402 632 L414 616 L424 622Z M50 610 L36 636 L50 630 L60 640Z" fill="#cfd9f5" opacity=".85"/>`;
h+=`<path d="M0 760 L70 690 L130 745 L190 700 L260 760 L340 720 L430 765 L500 700 L560 740 L600 715 L600 830 L0 830Z" fill="#1b2658"/><path d="M70 690 L52 712 L66 708 L74 718 L86 708 L92 712Z M500 700 L484 722 L498 718 L506 728 L518 716 L522 720Z" fill="#e4ebff" opacity=".8"/>`;
/* chapel */
h+=`<g id="chapel"><path d="M470 806 Q530 770 600 790 L600 830 L470 830Z" fill="#dfe8ff"/><rect x="510" y="758" width="46" height="34" fill="#6b4a3a"/><path d="M504 760 L533 734 L562 760Z" fill="#3b2a30"/><path d="M504 760 L533 734 L562 760 L556 760 L533 740 L510 760Z" fill="#f4f8ff"/><rect x="556" y="744" width="16" height="48" fill="#7a5844"/><path d="M553 746 L564 724 L575 746Z" fill="#3b2a30"/><path d="M553 746 L564 724 L575 746 L571 746 L564 731 L557 746Z" fill="#f4f8ff"/><path d="M564 724 V712 M559 717 H569" stroke="#ffd23a" stroke-width="2"/><rect x="525" y="768" width="9" height="14" rx="4" fill="#ffd96a"/><rect x="540" y="768" width="9" height="14" rx="4" fill="#ffd96a"/><rect x="561" y="758" width="6" height="10" rx="3" fill="#ffd96a"/><path d="M533 792 L520 830 L560 830 L538 792Z" fill="#ffd96a" opacity=".16"/><title>Capela din zare</title></g>`;
h+=`<path d="M0 806 Q90 786 190 804 T390 800 T600 796 L600 900 L0 900Z" fill="url(#gsn)"/><path d="M0 830 Q120 812 240 832 T600 828" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>`;
for(let i=0;i<26;i++)h+=`<circle cx="${(rnd()*600).toFixed(0)}" cy="${(820+rnd()*76).toFixed(0)}" r="1.2" fill="#fff"/>`;
h+=`</g><g id="L-worlds" style="display:none;pointer-events:none">`;
[['Atziluth',100,195,'#c07bff','Emanația'],['Beriah',195,300,'#6fa0ff','Crearea'],['Yetzirah',300,715,'#7fe0a0','Formarea'],['Assiah',715,805,'#ffc66b','Acțiunea']].forEach(([n,y0,y1,c,m],i)=>{h+=`<rect class="band" x="0" y="${y0}" width="600" height="${y1-y0}" fill="${c}" opacity=".13"/><line x1="0" x2="600" y1="${y0}" y2="${y0}" stroke="${c}" stroke-opacity=".6" stroke-dasharray="6 6"/><text x="594" y="${y0+20}" text-anchor="end" font-size="16" fill="${c}" font-family="Georgia,serif" stroke="#05081a" stroke-width="4" paint-order="stroke">${n} · ${m}</text>`});
h+=`</g>`;
/* pillar bands */
h+=`<g id="L-pillars" style="pointer-events:none">`;Object.keys(PIL).forEach(k=>{const p=PIL[k];h+=`<rect id="pb-${k}" x="${p.x}" y="100" width="${p.w}" height="700" rx="40" fill="${p.c}" opacity="0" style="transition:opacity .4s"/>`});h+=`</g>`;
/* tree */
h+=`<g id="L-tree"><rect x="276" y="780" width="48" height="50" fill="#4a2e1a"/>`;
for(let i=TIERS.length-1;i>=0;i--){const [a,b,w,n,f]=TIERS[i];h+=`<path d="${tier(a,b,w,n)}" fill="url(#gt)" stroke="#5fe0a0" stroke-opacity=".35" stroke-width="1.5"/><path d="${cap(a,b,w,f,Math.max(3,i+2))}" fill="#f4f8ff" opacity=".88"/>`}
const cols=['#ffd23a','#ff4d4d','#7ec8ff','#fff','#ff9ad5'];
for(let i=0,k=0;k<30&&i<300;i++){const y=120+rnd()*650,hw=treeW(y);if(hw<10)continue;const x=300+(rnd()*2-1)*hw;if(SEF.some(s=>Math.hypot(s.x-x,s.y-y)<42))continue;h+=`<circle class="tw" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+rnd()*1.8).toFixed(1)}" fill="${cols[k%5]}" style="animation-delay:${(rnd()*2.4).toFixed(1)}s"/>`;k++}
h+=`<path d="M0 818 Q80 800 170 816 T340 814 T520 812 T600 806 L600 840 L0 840Z" fill="#f4f8ff"/></g>`;
/* the 22 paths */
h+=`<g id="L-paths">`;EDGES.forEach(([a,b])=>{const A=byId(a),B=byId(b);h+=`<line class="cpath" data-a="${a}" data-b="${b}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/>`});h+=`</g>`;
/* serpents */
h+=`<g id="L-ida"><path d="${serp(0,66)}" fill="none" stroke="#9fc8ff" stroke-width="8" stroke-linecap="round" opacity=".85" filter="url(#gl)"/><path class="flow" d="${serp(0,66)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="300" cy="170" r="9" fill="#9fc8ff"/></g>`;
h+=`<g id="L-pingala"><path d="${serp(Math.PI,66)}" fill="none" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round" opacity=".85" filter="url(#gl)"/><path class="flow" d="${serp(Math.PI,66)}" fill="none" stroke="#ffd0a0" stroke-width="3" stroke-linecap="round"/><circle cx="300" cy="170" r="9" fill="#ff5a4a"/></g>`;
h+=`<g id="L-axis"><line x1="300" y1="190" x2="300" y2="775" stroke="url(#ga)" stroke-width="6" stroke-linecap="round" filter="url(#gl)"/><path d="M300 200 C260 170 215 190 175 150 M300 200 C340 170 385 190 425 150" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" opacity=".9"/><circle cx="300" cy="190" r="6" fill="#ffe08a"/></g>`;
/* sefirot */
h+=`<g id="L-sef">`;
SEF.forEach(s=>{h+=`<g class="sef" id="sef-${s.id}" data-id="${s.id}" tabindex="0" role="button" aria-label="${s.n}, ${s.ro}"><circle class="ring" cx="${s.x}" cy="${s.y}" r="37"/><circle class="pulse" cx="${s.x}" cy="${s.y}" r="29"/><circle class="main" cx="${s.x}" cy="${s.y}" r="29" fill="${s.c}" stroke="#fff" stroke-opacity=".85" stroke-width="2"/><circle cx="${s.x}" cy="${s.y}" r="29" fill="url(#gs)"/><text class="he" x="${s.x}" y="${s.y+(s.he.length>4?6:8)}" font-size="${s.he.length>4?19:24}">${s.he}</text><text class="lb" x="${s.x}" y="${s.y+51}">${s.n}</text></g>`});
h+=`</g>`;
/* star with eye */
h+=`<g id="L-star"><circle class="halo" cx="300" cy="62" r="62" fill="url(#gh)"/><polygon points="${star(300,62,56,16,8)}" fill="url(#ga)" stroke="#fff3b0" stroke-width="1.5"/><polygon points="${star(300,62,34,16,8)}" fill="#ffd54a" opacity=".9"/><ellipse cx="300" cy="62" rx="19" ry="11" fill="#fff"/><circle cx="300" cy="62" r="7.5" fill="#2f7bd8"/><circle cx="300" cy="62" r="3" fill="#02142e"/><circle cx="303" cy="59" r="1.6" fill="#fff"/><title>Steaua cu ochi</title></g>`;
/* Santa */
h+=`<g id="L-mos"><path d="M136 568 Q220 330 288 96" fill="none" stroke="#ffe9a0" stroke-opacity=".16" stroke-width="2" stroke-dasharray="3 8"/>
<ellipse cx="70" cy="814" rx="62" ry="7" fill="#000" opacity=".18"/>
<line x1="26" y1="566" x2="26" y2="814" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><line x1="24.5" y1="570" x2="24.5" y2="810" stroke="#c9915a" stroke-width="1.5"/>
<circle class="halo" cx="26" cy="550" r="30" fill="url(#gh)"/><path d="M18 566 Q14 554 20 548 M34 566 Q38 554 32 548" stroke="#e8c15a" stroke-width="3" fill="none"/><circle cx="26" cy="550" r="12" fill="url(#gglobe)" stroke="#e8c15a" stroke-width="2.5"/><circle cx="22" cy="546" r="3.5" fill="#fff" opacity=".9"/>
<ellipse cx="54" cy="808" rx="15" ry="8" fill="#2b1a14"/><ellipse cx="88" cy="808" rx="15" ry="8" fill="#2b1a14"/>
<path d="M42 642 Q70 628 98 642 L128 806 Q70 822 12 806Z" fill="url(#gcoat)"/>
<path d="M12 800 Q70 818 128 800 L130 812 Q70 830 10 812Z" fill="#f8f6ee"/><rect x="66" y="640" width="8" height="166" fill="#f8f6ee" opacity=".92"/>
<path d="M32 716 L108 716 L112 734 L28 734Z" fill="#1c1416"/><rect x="62" y="714" width="16" height="22" rx="3" fill="none" stroke="#e8c15a" stroke-width="3.5"/>
<path d="M50 652 L34 712" stroke="#c3161f" stroke-width="19" stroke-linecap="round"/><circle cx="31" cy="722" r="9" fill="#f8f6ee"/><circle cx="29" cy="726" r="7" fill="#2b1a14"/>
<path d="M94 652 L126 604" stroke="#c3161f" stroke-width="19" stroke-linecap="round"/><circle cx="128" cy="598" r="10" fill="#f8f6ee"/><circle cx="134" cy="586" r="8" fill="#2b1a14"/><path d="M137 580 L146 562" stroke="#2b1a14" stroke-width="5" stroke-linecap="round"/>
<circle cx="70" cy="598" r="17" fill="#f2c8a2"/><circle cx="58" cy="604" r="4" fill="#f08f8f" opacity=".6"/><circle cx="82" cy="604" r="4" fill="#f08f8f" opacity=".6"/>
<path d="M52 598 Q48 640 70 652 Q92 640 88 598 Q80 618 70 614 Q60 618 52 598Z" fill="#fbfaf4"/><path d="M60 650 Q70 656 80 650" stroke="#dcd8c8" stroke-width="2" fill="none"/>
<ellipse cx="62" cy="606" rx="9" ry="4.5" fill="#fff" transform="rotate(14 62 606)"/><ellipse cx="78" cy="606" rx="9" ry="4.5" fill="#fff" transform="rotate(-14 78 606)"/><circle cx="70" cy="601" r="4.5" fill="#e59a7d"/>
<circle cx="63" cy="594" r="1.8" fill="#1c1416"/><circle cx="77" cy="594" r="1.8" fill="#1c1416"/><path d="M58 588 Q63 585 67 588 M73 588 Q77 585 82 588" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M51 589 Q56 556 80 546 Q98 546 108 568 Q96 566 90 589Z" fill="#c3161f"/><rect x="48" y="582" width="44" height="12" rx="6" fill="#f8f6ee"/><circle cx="108" cy="570" r="7.5" fill="#fff"/>
<title>Moșul = Înțelepciunea Maestrului, cu mâna spre Stea</title></g>`;
/* gifts */
h+=`<g id="L-gifts">${gift(150,836,36,34,'#e8b923','#c3161f')}${gift(192,848,28,22,'#f1ecff','#7a3cff')}${gift(226,830,32,40,'#8a1f3a','#e8c15a')}${gift(446,838,32,32,'#1f7a4d','#ff4d4d')}${gift(484,846,38,24,'#2d5bd0','#ffd23a')}<title>Aur, tămâie, smirnă</title></g>`;
/* manger + lamb */
h+=`<g id="L-crib"><circle class="halo" cx="298" cy="852" r="50" fill="url(#gh)"/><path d="M270 884 L330 898 M330 884 L270 898" stroke="#5e3b18" stroke-width="4" stroke-linecap="round"/><path d="M254 860 L346 860 L336 886 L264 886Z" fill="#8a5a2b" stroke="#5e3b18" stroke-width="1.5"/><path d="M258 869 H342 M261 877 H339" stroke="#5e3b18" stroke-width="1.5"/>
<path d="M256 862 Q276 846 300 856 Q324 846 344 862Z" fill="#e8c15a"/><path d="M262 860 L274 848 M280 858 L292 846 M308 856 L320 846 M326 860 L338 850" stroke="#c99a2a" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="302" cy="854" rx="22" ry="8" fill="#f6efe0"/><path d="M296 848 Q302 858 296 861 M310 849 Q315 856 311 861" stroke="#d9cdb4" stroke-width="1.5" fill="none"/><circle cx="283" cy="850" r="8" fill="#f6dcc0"/><circle cx="280" cy="849" r="1" fill="#5a3b24"/><circle cx="286" cy="849" r="1" fill="#5a3b24"/><circle cx="283" cy="850" r="13" fill="none" stroke="#fff8d6" stroke-opacity=".7" stroke-width="2"/><title>Iisus = Lumina interioară, în iesle</title></g>`;
h+=`<g id="L-lamb"><ellipse cx="404" cy="889" rx="30" ry="4" fill="#000" opacity=".15"/><rect x="391" y="874" width="3.5" height="14" rx="1.5" fill="#3a2f2f"/><rect x="399" y="875" width="3.5" height="13" rx="1.5" fill="#3a2f2f"/><rect x="411" y="875" width="3.5" height="13" rx="1.5" fill="#3a2f2f"/><rect x="419" y="874" width="3.5" height="14" rx="1.5" fill="#3a2f2f"/><g fill="#fffdf6" stroke="#d8d2c0" stroke-width=".8"><circle cx="392" cy="868" r="9"/><circle cx="405" cy="864" r="10"/><circle cx="418" cy="868" r="9"/><circle cx="399" cy="874" r="8"/><circle cx="412" cy="874" r="8"/><circle cx="386" cy="862" r="6"/></g><ellipse cx="432" cy="863" rx="8" ry="7" fill="#3a2f2f" transform="rotate(-15 432 863)"/><ellipse cx="426" cy="858" rx="3.5" ry="6" fill="#241c1c" transform="rotate(-35 426 858)"/><circle cx="431" cy="856" r="4.5" fill="#fffdf6"/><circle cx="435" cy="862" r="1.3" fill="#fff"/><title>Mielul</title></g>`;
h+=`<g id="kund" opacity="0" style="pointer-events:none"><g id="kTrail">${Array.from({length:12},(_,i)=>`<circle cx="300" cy="770" r="${(10-i*.6).toFixed(1)}" fill="#ff9a3a" opacity="0"/>`).join('')}</g><circle id="kOrb" cx="300" cy="770" r="11" fill="#ff7a1a" filter="url(#gl)"/><circle id="kOrb2" cx="300" cy="770" r="5" fill="#fff3b0"/></g>`;
svg.innerHTML=h;
/* ---------- audio ---------- */
let ac=null;function actx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac}
function tone(f,dur,vol,delay){const a=actx();if(!a)return;const t=a.currentTime+(delay||0);[[1,1],[2.01,.25]].forEach(([m,v])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime((vol||.07)*v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+(dur||1.5));o.connect(g).connect(a.destination);o.start(t);o.stop(t+(dur||1.5)+.05)})}
const PENT=[262,294,330,392,440,523,587,659,784,880];
const soundOn=()=>$('#tSound').checked;
/* ---------- info panel ---------- */
const info=$('#tInfo');let sel=null,tmr=0;
function stopTimer(){clearInterval(tmr);tmr=0;$$('#tab-arbore .sef').forEach(g=>g.classList.remove('brea'))}
function fmt(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function select(id,opts){const s=byId(id);if(!s)return;if(sel!==id)stopTimer();sel=id;const idx=SEF.indexOf(s);
 $$('#tab-arbore .sef').forEach(g=>g.classList.toggle('sel',g.dataset.id===id));
 $$('#tab-arbore .cpath').forEach(l=>l.classList.toggle('on',l.dataset.a===id||l.dataset.b===id));
 if(zoom()>1.05&&!(opts&&opts.nocenter))panTo(s.x,s.y);
 const tb=el('button',{class:'btn',text:'🕯 Contemplare 1 minut'});
 tb.addEventListener('click',()=>{if(tmr){stopTimer();tb.textContent='🕯 Contemplare 1 minut';return}
  let left=60;actx();$('#sef-'+id).classList.add('brea');tb.textContent='Oprește · '+fmt(left);
  tmr=setInterval(()=>{left--;if(left<=0){stopTimer();tb.textContent='🕯 Contemplare 1 minut';chime();NAT.toast('Contemplarea s-a încheiat. Respiră o dată adânc.');return}tb.textContent='Oprește · '+fmt(left)},1000)});
 const pk=pillarOf(id);
 info.replaceChildren(
  el('div',{class:'row',style:'justify-content:space-between'},el('button',{class:'btn',onclick:()=>step(-1),'aria-label':'Sefira precedentă',text:'◀ '+SEF[(idx+9)%10].n}),el('button',{class:'btn',onclick:()=>step(1),'aria-label':'Sefira următoare',text:SEF[(idx+1)%10].n+' ▶'})),
  el('h2',{style:'margin:8px 0 0'},`${s.n} · `,el('span',{style:'font-family:"Noto Sans Hebrew","Arial Hebrew",Arial,sans-serif;font-weight:700',text:s.he})),
  el('div',{class:'mut',text:s.ro}),
  el('div',null,el('span',{class:'chip',text:s.chakra}),el('span',{class:'chip',text:s.sym}),el('span',{class:'chip',text:'Pilon: '+PILN[pk]})),
  el('p',{text:s.mean}),
  el('div',{class:'xm'},el('b',{text:'Corespondență de Crăciun: '}),XM[id]),
  el('div',{class:'kv'},el('b',{text:'De contemplat: '}),s.q),
  el('div',{class:'kv'},el('b',{text:'Practică de 3 minute: '}),s.pr),
  el('div',{class:'kv'},el('b',{text:'Vizualizare: '}),s.vis),
  el('div',{class:'row',style:'margin-top:10px'},tb,
   el('button',{class:'btn',onclick:()=>{if(!speak(s.n+', '+s.ro+'. '+XM[id]+' '+s.vis))NAT.toast('Vocea nu este disponibilă aici')},text:'🔊 Ascultă'}),
   el('button',{class:'btn',onclick:()=>{NAT.addToTray?(NAT.addToTray(s.em),NAT.goTab('nisip')):NAT.toast('Nisipul nu e gata încă')},text:s.em+' Pune în nisip'}),
   el('button',{class:'btn',onclick:()=>NAT.startJourney?NAT.startJourney('coborare'):NAT.goTab('calatorie'),text:'🌌 Călătorie'}),
   el('button',{class:'btn',onclick:()=>NAT.journalAdd({type:'notă',title:s.n+' · '+s.ro,text:'Întrebare: '+s.q+'\n\nCorespondență de Crăciun: '+XM[id]+'\n\n'}),text:'📓 Notează'})))}
NAT.treeSelect=select;
function chime(){[523,659,784].forEach((f,i)=>tone(f,2.6,.07,i*.5))}
function step(d){const i=SEF.findIndex(s=>s.id===sel);const n=SEF[(i+d+10)%10];select(n.id);const g=$('#sef-'+n.id);try{g.focus({preventScroll:true})}catch(e){}}
function sefEl(id){return document.getElementById('sef-'+id)}
$$('#tab-arbore .sef').forEach(g=>{g.addEventListener('click',()=>{if(moved)return;select(g.dataset.id)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(g.dataset.id)}})});
/* keyboard arrows between sefirot */
const DIRS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
svg.addEventListener('keydown',e=>{const k=e.key;
 if(k==='+'||k==='='){zoomBy(1.4);e.preventDefault();return}if(k==='-'){zoomBy(1/1.4);e.preventDefault();return}if(k==='0'){resetView();e.preventDefault();return}
 if(k==='Home'||k==='End'){e.preventDefault();const s=k==='Home'?SEF[0]:SEF[9];select(s.id);sefEl(s.id).focus({preventScroll:true});return}
 if(k==='PageDown'||k==='PageUp'){e.preventDefault();step(k==='PageDown'?1:-1);return}
 const d=DIRS[k];if(!d)return;e.preventDefault();const cur=byId(sel||'tiferet');let best=null,bs=1e9;
 SEF.forEach(s=>{if(s===cur)return;const vx=s.x-cur.x,vy=s.y-cur.y,dot=vx*d[0]+vy*d[1];if(dot<=8)return;const perp=Math.abs(vx*d[1]-vy*d[0]);const sc=dot+2.5*perp;if(sc<bs){bs=sc;best=s}});
 if(best){select(best.id);sefEl(best.id).focus({preventScroll:true})}});
/* tooltips */
const tip=$('#tTip'),wrap=$('#tWrap');
function showTip(id){const s=byId(id),g=sefEl(id).querySelector('.main').getBoundingClientRect(),w=wrap.getBoundingClientRect();
 tip.replaceChildren(el('b',{style:'color:var(--gold)',text:s.n+' · '+s.ro}),el('br'),XM[id]);tip.hidden=false;
 let x=g.left-w.left+g.width/2-tip.offsetWidth/2,y=g.top-w.top-tip.offsetHeight-6;if(y<4)y=g.bottom-w.top+6;x=Math.max(4,Math.min(w.width-tip.offsetWidth-4,x));tip.style.left=x+'px';tip.style.top=y+'px'}
$$('#tab-arbore .sef').forEach(g=>{g.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&!dragging)showTip(g.dataset.id)});g.addEventListener('pointerleave',()=>tip.hidden=true);g.addEventListener('focus',()=>{if(!dragging)showTip(g.dataset.id)});g.addEventListener('blur',()=>tip.hidden=true)});
/* ---------- zoom / pan via viewBox ---------- */
let vb={x:0,y:0,w:600,h:900},moved=false,dragging=false;const zoom=()=>600/vb.w;
function applyVB(){vb.w=Math.max(150,Math.min(600,vb.w));vb.h=vb.w*1.5;vb.x=Math.max(0,Math.min(600-vb.w,vb.x));vb.y=Math.max(0,Math.min(900-vb.h,vb.y));svg.setAttribute('viewBox',`${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);svg.classList.toggle('zoomed',zoom()>1.02);tip.hidden=true}
function zoomAt(f,cx,cy){const nw=Math.max(150,Math.min(600,vb.w/f)),k=nw/vb.w;vb.x=cx-(cx-vb.x)*k;vb.y=cy-(cy-vb.y)*k;vb.w=nw;applyVB()}
function zoomBy(f){zoomAt(f,vb.x+vb.w/2,vb.y+vb.h/2)}
function resetView(){vb={x:0,y:0,w:600,h:900};applyVB()}
function panTo(x,y){vb.x=x-vb.w/2;vb.y=y-vb.h/2;applyVB()}
$('#tZin').onclick=()=>zoomBy(1.5);$('#tZout').onclick=()=>zoomBy(1/1.5);$('#tZ0').onclick=resetView;
function pt(e){const r=svg.getBoundingClientRect();return{x:vb.x+(e.clientX-r.left)/r.width*vb.w,y:vb.y+(e.clientY-r.top)/r.width*vb.w}}
svg.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();const p=pt(e);zoomAt(e.deltaY<0?1.15:1/1.15,p.x,p.y)},{passive:false});
svg.addEventListener('dblclick',e=>{if(e.target.closest('.sef'))return;if(zoom()>1.05)resetView();else{const p=pt(e);zoomAt(2.2,p.x,p.y)}});
const ptrs=new Map();let last=null,pd0=0,down=null;
svg.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;down={x:e.clientX,y:e.clientY};last={x:e.clientX,y:e.clientY};if(ptrs.size===2){const [a,b]=[...ptrs.values()];pd0=Math.hypot(a.x-b.x,a.y-b.y)}});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pd0>0){const r=svg.getBoundingClientRect(),m=pt({clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2});zoomAt(d/pd0,m.x,m.y)}pd0=d;moved=true;return}
 if(!moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6)return;
 if(!moved){moved=true;dragging=true;tip.hidden=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}svg.classList.add('drag')}
 const r=svg.getBoundingClientRect(),k=vb.w/r.width;vb.x-=(e.clientX-last.x)*k;vb.y-=(e.clientY-last.y)*k;last={x:e.clientX,y:e.clientY};applyVB()});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pd0=0;if(!ptrs.size){dragging=false;svg.classList.remove('drag');setTimeout(()=>moved=false,0)}};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
/* ---------- legend ---------- */
const lg=$('#tLegend');
LEGEND.forEach(([a,b,ids])=>{lg.append(el('button',{onclick:()=>{if(ids==='kund')return rise();ids.split(' ').forEach(i=>{const n=document.getElementById(i);if(!n)return;n.classList.remove('hl');void n.getBoundingClientRect();n.classList.add('hl');setTimeout(()=>n.classList.remove('hl'),3200)})}},el('b',{text:a}),' = '+b))});
/* ---------- layers ---------- */
const lay=(cb,ids)=>$(cb).addEventListener('change',e=>ids.forEach(i=>document.getElementById(i).style.display=e.target.checked?'':'none'));
lay('#tAxis',['L-axis']);lay('#tSnake',['L-ida','L-pingala']);lay('#tGifts',['L-gifts']);lay('#tPaths',['L-paths']);
$('#tWorlds').addEventListener('change',e=>{document.getElementById('L-worlds').style.display=e.target.checked?'':'none';$('#tWorldsNote').hidden=!e.target.checked});
function pillar(){const v=$('#tPillar').value;$('#tPilMean').textContent=v?PIL[v].t:'';Object.keys(PIL).forEach(k=>document.getElementById('pb-'+k).setAttribute('opacity',k===v?'.17':'0'));
 SEF.forEach(s=>sefEl(s.id).classList.toggle('pd',!!v&&pillarOf(s.id)!==v))}
$('#tPillar').addEventListener('change',pillar);
/* Christmas counter */
function zile(n){return n===1?'o zi':(n%100>=1&&n%100<=19?n+' zile':n+' de zile')}
function xmasText(){const n=new Date(),y=n.getFullYear(),today=new Date(y,n.getMonth(),n.getDate());let t=new Date(y,11,25);if(today>t)t=new Date(y+1,11,25);const d=Math.round((t-today)/864e5);
 return d===0?'🎄 Astăzi este Crăciunul. Crăciun fericit!':d===1?'🎄 Mâine este Crăciunul':'🎄 '+zile(d)+' până la Crăciun'}
$('#tXmas').addEventListener('change',e=>{$('#tDays').hidden=!e.target.checked;Store.set('nat.tree.xmas',e.target.checked)});
$('#tXmas').checked=Store.get('nat.tree.xmas',true)!==false;$('#tDays').hidden=!$('#tXmas').checked;$('#tDays').textContent=xmasText();
NAT.onTab('arbore',()=>{$('#tDays').textContent=xmasText()});
/* ---------- kundalini ---------- */
let raf=0;const trail=$$('#kTrail circle'),orb=$('#kOrb'),orb2=$('#kOrb2'),kg=$('#kund');
function dim(on){$$('#tab-arbore .sef').forEach(g=>g.classList.toggle('dim',on))}
function pulse(id){const p=sefEl(id).querySelector('.pulse');p.classList.remove('go');void p.getBoundingClientRect();p.classList.add('go');if(soundOn()){actx();tone(PENT[SEF.findIndex(s=>s.id===id)===-1?0:9-SEF.findIndex(s=>s.id===id)],1.3,.06)}}
const Y=p=>770-620*p;
function rise(){cancelAnimationFrame(raf);
 if(RM.matches){dim(false);SEF.slice().reverse().forEach(s=>{if(soundOn())return});NAT.toast('Lumina urcă de la Malkuth la Keter');SEF.forEach(s=>sefEl(s.id).querySelector('.pulse').classList.remove('go'));return}
 dim(true);kg.setAttribute('opacity','1');const t0=performance.now(),D=7500;const lit=new Set();
 (function f(t){const p=Math.min(1,(t-t0)/D);
  const place=(c,q)=>{c.setAttribute('cy',Y(q).toFixed(1));c.setAttribute('cx',(300+9*Math.sin(q*38)).toFixed(1))};
  place(orb,p);place(orb2,p);trail.forEach((c,i)=>{const q=Math.max(0,p-(i+1)*.011);place(c,q);c.setAttribute('opacity',p>0?(.55*(1-i/12)).toFixed(2):0)});
  const y=Y(p);SEF.slice().reverse().forEach(s=>{if(!lit.has(s.id)&&y<=s.y+4){lit.add(s.id);sefEl(s.id).classList.remove('dim');pulse(s.id)}});
  if(p<1)raf=requestAnimationFrame(f);else{setTimeout(()=>{kg.setAttribute('opacity','0');dim(false)},900);NAT.toast('Lumina a ajuns în Keter')}})(t0)}
$('#tLight').addEventListener('click',()=>{actx();rise()});
$('#tDim').addEventListener('click',()=>{cancelAnimationFrame(raf);kg.setAttribute('opacity','0');dim(true)});
function kStop(){cancelAnimationFrame(raf);raf=0;kg.setAttribute('opacity','0');dim(false);stopTimer();try{ac&&ac.state==='running'&&ac.suspend()}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)kStop()});
['calatorie','nisip','jurnal','azi','harta'].forEach(t=>{try{NAT.onTab(t,kStop)}catch(e){}});
(NAT.TABS||[]).forEach(t=>{const id=t.id||t[0];if(id&&id!=='arbore'){try{NAT.onTab(id,kStop)}catch(e){}}});
select('tiferet',{nocenter:true});
})();
