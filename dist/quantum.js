/* Original bilingual FY8 diagrams. Quantitative curves use the stated models.
 * All illustrated objects, apparatus and sky patterns are schematic. No source
 * screenshots, observed datasets, learner questions or scoring are included.
 */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.FysiikkaQuantum=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const C={green:'#35614d',orange:'#b86e46',blue:'#527e9a',purple:'#84709b',ink:'#2b443a',paper:'#fffef9',pale:'#edf2ea',grid:'#dce4dc',muted:'#64766b',red:'#be665e',gold:'#cead66'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr=(fi,en,l)=>l==='en'?en:fi;
const value=(s,l)=>typeof s==='string'?s:s&&(s[l]||s.fi||s.en)||'';
const num=(n,l)=>String(n).replace('.',l==='en'?'.':',');
const tx=(x,y,s,size=17,fill=C.ink,anchor='start',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s).replace(/_([RT])/g,'<tspan font-size="75%" baseline-shift="sub">$1</tspan>')}</text>`;
const lines=(x,y,ss,size=16,fill=C.ink,anchor='start',gap=23)=>ss.map((s,i)=>tx(x,y+i*gap,s,size,fill,anchor)).join('');
const ln=(x1,y1,x2,y2,c=C.ink,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const ar=(x1,y1,x2,y2,c=C.green,w=3,head=10)=>{const dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy);if(!n)return '';const ux=dx/n,uy=dy/n,bx=x2-head*ux,by=y2-head*uy;return ln(x1,y1,bx,by,c,w)+`<path d="M${x2},${y2} L${bx-head*.45*uy},${by+head*.45*ux} L${bx+head*.45*uy},${by-head*.45*ux} Z" fill="${c}"/>`;};
const rect=(x,y,w,h,fill=C.paper,stroke=C.grid,r=10,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const cir=(x,y,r,fill=C.green,stroke='none',extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const ellipse=(x,y,rx,ry,fill='none',stroke=C.grid,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const path=(d,stroke=C.green,w=3,fill='none',extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const title=(s)=>tx(390,40,s,22,C.green,'middle');
const nuclide=(x,y,A,Z,symbol,size=34)=>tx(x-5,y-size*.40,A,size*.52,C.green,'end')+tx(x-5,y+size*.24,Z,size*.52,C.green,'end')+tx(x+2,y,symbol,size,C.green);
const note=(ss)=>lines(390,475,ss,16,C.muted,'middle',22);
const panel=(x,y,w,h,s)=>rect(x,y,w,h,C.paper,C.grid,13)+tx(x+16,y+28,s,18,C.green);
function wave(x1,y,x2,amplitude=10,period=38,color=C.orange){const n=Math.max(2,Math.ceil((x2-x1)/3));return path(Array.from({length:n+1},(_,i)=>`${i?'L':'M'}${x1+(x2-x1)*i/n},${y+amplitude*Math.sin((x2-x1)*i/n/period*2*Math.PI)}`).join(' '),color,2.5)+ar(x2-2,y,x2+9,y,color,2,7);}
function plot({x=80,y=95,w=440,h=300,xmin=0,xmax=1,ymin=0,ymax=1,xlabel='',ylabel='',xticks=[],yticks=[],l='en'}){const X=v=>x+(v-xmin)/(xmax-xmin)*w,Y=v=>y+h-(v-ymin)/(ymax-ymin)*h;let s=rect(x,y,w,h,'#fff',C.grid,0);xticks.forEach(v=>s+=ln(X(v),y,X(v),y+h,C.grid,1)+tx(X(v),y+h+22,num(v,l),14,C.muted,'middle'));yticks.forEach(v=>s+=ln(x,Y(v),x+w,Y(v),C.grid,1)+tx(x-9,Y(v)+5,num(v,l),14,C.muted,'end'));s+=ar(x,y+h,x+w+9,y+h,C.ink,1.7,7)+ar(x,y+h,x,y-8,C.ink,1.7,7)+tx(x,y-22,ylabel,17)+tx(x+w/2,y+h+50,xlabel,17,C.ink,'middle');return {svg:s,X,Y};}
function curve(p,fn,a,b,steps=120,color=C.green,w=3){return path(Array.from({length:steps+1},(_,i)=>{const x=a+(b-a)*i/steps;return `${i?'L':'M'}${p.X(x)},${p.Y(fn(x))}`;}).join(' '),color,w);}
function electron(x,y,positive=false){return cir(x,y,13,positive?C.orange:C.blue)+tx(x,y+6,positive?'+':'−',18,C.paper,'middle');}
function nucleus(x,y,scale=1,label=''){let s=`<g transform="translate(${x} ${y}) scale(${scale})">`;[[0,0],[-15,-7],[15,-7],[-8,15],[10,15],[0,-22],[-24,11],[26,11],[-19,-25],[22,-25],[0,34]].forEach(([a,b],i)=>s+=cir(a,b,13,i%2?C.blue:C.orange,C.paper));s+='</g>';return s+(label?tx(x,y+scale*63,label,18,C.ink,'middle'):'');}
function atom(x,y,scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})">`+cir(0,0,12,C.orange)+ellipse(0,0,56,22,'none',C.blue)+ellipse(0,0,56,22,'none',C.blue,'transform="rotate(60)"')+ellipse(0,0,56,22,'none',C.blue,'transform="rotate(-60)"')+cir(56,0,5,C.blue)+cir(-27,42,5,C.blue)+cir(-27,-42,5,C.blue)+'</g>';}
const h=6.62607015e-34,c=299792458,kB=1.380649e-23,e=1.602176634e-19;
const planck=(lambda,T)=>2*h*c*c/(lambda**5*Math.expm1(h*c/(lambda*kB*T)));
const figures={};
figures.spectrum=l=>{
let s=title(tr('Jatkuva spektri ja vedyn viivaspektri','Continuous spectrum and hydrogen lines',l));
const colors=['#7e65a0','#617cbe','#5196a5','#5a9d74','#a5a454','#d49a51','#bd6352'];
s+=tx(48,96,tr('Kuuma, tiheä lähde','Hot, dense source',l),18)+rect(48,118,684,58,'#171d1b','none',4);
for(let i=0;i<140;i++){let ci=Math.min(6,Math.floor(i/20));s+=rect(52+i*4.84,122,5.1,50,colors[ci],'none',0);}
s+=tx(48,225,tr('Harva vetykaasu: emissio','Low-density hydrogen: emission',l),18)+rect(48,246,684,58,'#171d1b','none',4);
const X=nm=>52+(nm-380)/340*676;[[410.2,colors[0]],[434,colors[1]],[486.1,colors[2]],[656.3,colors[6]]].forEach(([nm,color])=>s+=ln(X(nm),251,X(nm),299,color,5)+tx(X(nm),326,num(nm,l),14,C.muted,'middle'));
s+=tx(48,369,tr('Jatkuva valo + viileä vety: absorptio','Continuum + cool hydrogen: absorption',l),18)+rect(48,387,684,50,'#171d1b','none',4);
for(let i=0;i<140;i++)s+=rect(52+i*4.84,391,5.1,42,colors[Math.min(6,Math.floor(i/20))],'none',0);
[410.2,434,486.1,656.3].forEach(nm=>s+=ln(X(nm),391,X(nm),433,'#171d1b',5));
return s+note([tr('Aallonpituus kasvaa oikealle; viivat noin nanometreinä.','Wavelength increases to the right; line labels are approximately in nm.',l),tr('Saman siirtymän emissio- ja absorptioviiva ovat samalla aallonpituudella.','Emission and absorption for one transition have the same wavelength.',l)]);
};
figures.blackbody=l=>{
const p=plot({xmax:3,ymax:1.1,xlabel:'λ (µm)',ylabel:tr('Bλ / suhteellinen yksikkö','Bλ / relative units',l),xticks:[0,.5,1,1.5,2,2.5,3],yticks:[0,.5,1],l});let s=title(tr('Mustan kappaleen lämpösäteilyn spektri','Blackbody thermal-radiation spectrum',l))+p.svg;
const norm=planck(2.897771955e-3/5000,5000);[3000,4000,5000].forEach((T,i)=>{const color=[C.blue,C.orange,C.green][i],peak=2.897771955e-3/T;s+=curve(p,x=>planck(x*1e-6,T)/norm,.1,3,180,color)+cir(p.X(peak*1e6),p.Y(planck(peak,T)/norm),4,color)+lines(565,140+i*90,[T+' K','λₘₐₓ ≈ '+num((peak*1e6).toFixed(3),l)+' µm'],17,color);});
return s+note([tr('Sama Bλ-asteikko kaikille käyrille; käyrät on laskettu Planckin laista.','One Bλ scale for all curves; curves are computed from Planck’s law.',l),tr('Lämpötilan kasvaessa huippu siirtyy vasemmalle ja kokonaisemissio kasvaa.','A hotter body peaks at shorter wavelengths and emits more overall.',l)]);
};
figures.photons=l=>{
let s=title(tr('Fotonin energia ja säteilyn intensiteetti','Photon energy and radiation intensity',l));
s+=panel(28,72,350,356,tr('Taajuus määrää energian','Frequency sets the energy',l))+panel(402,72,350,356,tr('Fotonien määrä vaikuttaa tehoon','Photon rate affects power',l));
s+=wave(58,165,317,13,70,C.orange)+tx(203,207,'f, E = hf',19,C.orange,'middle')+wave(58,292,317,13,35,C.blue)+tx(203,335,'2f, E = 2hf',19,C.blue,'middle');
[0,1,2].forEach(i=>s+=cir(463+i*90,169,8,C.orange));[0,1,2,3,4,5].forEach(i=>s+=cir(441+i*53,292,8,C.orange));
s+=tx(577,211,tr('3 fotonia aikavälissä Δt','3 photons in interval Δt',l),17,C.orange,'middle')+tx(577,335,tr('6 samanenergistä fotonia / Δt','6 equal-energy photons / Δt',l),17,C.orange,'middle');
return s+note([tr('Sama taajuus: kaksinkertainen fotonimäärä samassa ajassa antaa kaksinkertaisen tehon.','Same frequency: twice the photon rate gives twice the power.',l),tr('Fotonit ovat havaintotapahtumia kuvaavia merkkejä, eivät piirretyn kokoisia palloja.','Photon markers illustrate counts, not the physical size or shape of photons.',l)]);
};
figures.photoelectric=l=>{
const heV=h/e,f0=5e14;const p=plot({xmax:12,ymax:3.3,xlabel:'f (10¹⁴ Hz)',ylabel:tr('Eₖᵐᵃˣ (eV)','Eₖᵐᵃˣ (eV)',l),xticks:[0,2,4,6,8,10,12],yticks:[0,1,2,3],l});let s=title(tr('Valosähköilmiön rajataajuus','Photoelectric threshold frequency',l))+p.svg;
s+=rect(p.X(0),95,p.X(5)-p.X(0),300,C.pale,'none',0,'opacity=".75"')+curve(p,x=>heV*(x*1e14-f0),5,12,100,C.green)+cir(p.X(5),p.Y(0),5,C.orange)+tx(p.X(5),423,'f₀',18,C.orange,'middle');
s+=lines(565,120,['Eₖᵐᵃˣ = hf − W₀','W₀ = hf₀','Eₖᵐᵃˣ = eU'],18,C.green,'start',32)+lines(565,260,[tr('Esimerkkimetalli:','Example metal:',l),'f₀ = 5 · 10¹⁴ Hz','W₀ ≈ '+num(2.07,l)+' eV'],16,C.muted)+lines(565,360,[tr('f < f₀: ei irtoamista','f < f₀: no emission',l),tr('Kirkkaus ei ylitä rajaa.','More light cannot help.',l)],16,C.orange);
return s+note([tr('Kuvaaja koskee yksifotonista irtoamista; U on pysäytysjännitteen itseisarvo.','The model is single-photon emission; U is the magnitude of stopping voltage.',l),tr('Taajuuden kasvu muuttaa maksimi-energiaa, fotonimäärä pääasiassa virtaa.','Higher frequency changes maximum energy; photon rate mainly changes current.',l)]);
};
figures.compton=l=>{
let s=title(tr('Comptonin sironta vapaasta elektronista','Compton scattering from a free electron',l));
s+=wave(55,240,345,12,42,C.orange)+electron(375,240); // Arrow below sets the scattered photon direction.
s+=path('M375,224 L375,112',C.blue,3)+ar(375,118,375,75,C.blue)+tx(405,100,tr('Sironnut fotoni','Scattered photon',l),18,C.blue)+tx(405,128,'λ′ ≈ '+num(52.426,l)+' pm',18,C.blue);
s+=ar(390,255,630,408,C.green,4)+electron(632,408)+tx(530,441,tr('Rekyylielektroni','Recoil electron',l),18,C.green,'middle');
s+=tx(180,204,'λ = 50 pm',19,C.orange,'middle')+path('M423,240 A48,48 0 0 0 375,192',C.muted,2)+tx(437,209,'θ = 90°',18,C.muted);
s+=lines(500,194,['λ′ − λ = h/(mₑc) · (1 − cos θ)','Δλ ≈ '+num(2.426,l)+' pm'],18,C.ink);
return s+note([tr('Fotoni luovuttaa osan energiastaan: f′ < f ja λ′ > λ, kun θ > 0.','The photon loses some energy: f′ < f and λ′ > λ when θ > 0.',l),tr('Elektroni on tässä aluksi levossa; nuolet näyttävät suunnat, eivät liikemääräasteikkoa.','The electron starts at rest; arrows show directions, not a momentum scale.',l)]);
};
figures['double-slit']=l=>{
let s=title(tr('Yksittäiset osumat muodostavat interferenssikuvion','Individual detections build an interference pattern',l));
s+=rect(58,207,52,72,C.green,'none',8)+tx(84,314,tr('Lähde','Source',l),17,C.green,'middle');
s+=ln(302,100,302,201,C.ink,8)+ln(302,222,302,278,C.ink,8)+ln(302,299,302,405,C.ink,8)+tx(302,438,tr('Kaksi rakoa','Two slits',l),17,C.ink,'middle');
s+=ln(564,83,564,423,C.ink,4)+tx(563,64,tr('Ilmaisin','Detector',l),17,C.ink,'middle');
for(let i=0;i<96;i++){const yy=101+i*3.15,intensity=.08+.92*Math.cos((yy-252)/30)**2*Math.exp(-(((yy-252)/180)**2));if((i*37%100)/100<intensity){s+=cir(558+(i*17%19)-9,yy,2.8,C.blue);}s+=ln(580,yy,580+intensity*145,yy,C.green,2);}
s+=wave(132,249,264,8,35,C.orange)+lines(70,109,[tr('Yksi hiukkanen kerrallaan','One particle at a time',l),tr('Ei piirrettyä määrättyä reittiä','No definite path is drawn',l)],16,C.muted);
return s+note([tr('Pisteet ja histogrammi ovat havainnollistavia, eivät todellinen mittaussarja.','Dots and histogram are illustrative, not an observed dataset.',l),tr('Kulkureitin selvittäminen muuttaa koeasetelmaa ja voi poistaa interferenssin.','Obtaining which-path information changes the experiment and can remove interference.',l)]);
};
figures.debroglie=l=>{
const p=plot({xmax:5,ymax:5,xlabel:'p / p₀',ylabel:'λ / λ₀',xticks:[0,1,2,3,4,5],yticks:[0,1,2,3,4,5],l});let s=title(tr('De Broglien aallonpituus ja liikemäärä','De Broglie wavelength and momentum',l))+p.svg+curve(p,x=>1/x,.2,5,150,C.green);
[[.5,2],[1,1],[2,.5],[4,.25]].forEach(([x,y])=>s+=cir(p.X(x),p.Y(y),4,C.orange));
s+=lines(566,145,['λ = h/p','λ₀ = h/p₀'],21,C.green,'start',37)+lines(566,275,[tr('2p → λ/2','2p → λ/2',l),tr('Lyhyempi λ mahdollistaa','Shorter λ can resolve',l),tr('pienempiä rakenteita.','smaller structures.',l)],17,C.muted);
return s+note([tr('Kuvaaja on suhteellinen. λp = h; p ≈ mv vain epärelativistisessa liikkeessä.','The axes are relative. λp = h; p ≈ mv only in the nonrelativistic limit.',l),tr('Kyse on kvanttitilan aalto-ominaisuudesta, ei hiukkasen mekaanisesta heilumisesta.','This describes a quantum wave property, not mechanical wobbling of the particle.',l)]);
};
figures.rutherford=l=>{
let s=title(tr('Rutherfordin sironta paljastaa pienen ytimen','Rutherford scattering reveals a small nucleus',l));
s+=ln(414,91,414,410,C.gold,10)+tx(414,438,tr('Ohut metallikalvo','Thin metal foil',l),18,C.gold,'middle');
[155,210,315,369].forEach(y=>{s+=ar(66,y,391,y,C.orange,2.5)+ar(431,y,700,y,C.orange,2.5);});
s+=ar(65,265,367,265,C.orange,2.5)+path('M367,265 Q405,264 406,244 Q407,222 369,196',C.blue,3)+ar(369,196,250,120,C.blue,3)+cir(414,269,12,C.red);
s+=path('M80,297 L360,297 Q416,297 449,326 L619,406',C.green,3)+ar(607,400,641,417,C.green,3);
s+=lines(60,78,[tr('Alfahiukkasia','Alpha particles',l)],18,C.orange)+lines(466,80,[tr('Useimmat lähes suoraan','Most pass nearly straight',l),tr('Harvat poikkeavat paljon','A few scatter through large angles',l)],17,C.muted);
return s+note([tr('Positiivinen varaus ja lähes koko atomin massa keskittyvät ytimeen.','Positive charge and nearly all atomic mass are concentrated in the nucleus.',l),tr('Kalvo, ydin ja reitit eivät ole mittakaavassa; malli on havainnollistava.','Foil, nucleus and paths are schematic and are not drawn to scale.',l)]);
};
figures.bohr=l=>{
const Y=E=>409-(E+13.6)/14.2*313;let s=title(tr('Vedyn energiatasot ja fotonin emissio','Hydrogen energy levels and photon emission',l));
s+=ar(93,424,93,70,C.ink,2)+tx(92,57,'E (eV)',18,C.ink,'middle');
[[1,-13.6],[2,-3.4],[3,-13.6/9]].forEach(([n,E])=>s+=ln(130,Y(E),430,Y(E),C.green,3)+tx(124,Y(E)+6,'n = '+n,18,C.green,'end')+tx(447,Y(E)+6,num(E.toFixed(2),l)+' eV',17));
s+=ln(130,Y(0),430,Y(0),C.muted,1.5,'6 5')+tx(447,Y(0)+5,tr('Ionisaatioraja: 0 eV','Ionisation limit: 0 eV',l),17,C.muted);
s+=ar(292,Y(-13.6/9)+5,292,Y(-3.4)-6,C.orange,4)+wave(333,(Y(-13.6/9)+Y(-3.4))/2,693,8,44,C.orange);
s+=lines(566,275,['n = 3 → 2','Eγ = E₃ − E₂','λ ≈ 656 nm'],19,C.orange,'middle',30)+lines(300,457,['Eₙ = −13,6 eV/n²'.replace(',',l==='en'?'.':',')],18,C.green,'middle');
return s+note([tr('Energia-asteikko on lineaarinen; kuvassa on vain muutama vedyn taso.','The energy scale is linear; only selected hydrogen levels are shown.',l),tr('Bohrin malli ei kuvaa monielektronisten atomien kaikkia ominaisuuksia.','Bohr’s model does not describe all properties of multi-electron atoms.',l)]);
};
figures.orbitals=l=>{
let s=title(tr('Orbitaali on todennäköisyysjakauma','An orbital is a probability distribution',l))+panel(28,77,350,340,tr('1s: pallosymmetria','1s: spherical symmetry',l))+panel(402,77,350,340,tr('2p: kaksi lohkoa','2p: two lobes',l));
for(let r=105;r>=10;r-=8)s+=cir(203,249,r,C.blue,'none',`opacity="${.015+(105-r)/2200}"`);
s+=cir(203,249,5,C.orange)+tx(203,387,tr('Ei elektronin rataa','Not an electron orbit',l),18,C.blue,'middle');
for(let i=0;i<10;i++){const r=72-i*5;s+=ellipse(536,249,r*.78,r,C.green,'none',`opacity="${.018+i*.004}"`)+ellipse(620,249,r*.78,r,C.purple,'none',`opacity="${.018+i*.004}"`);}
s+=ln(578,137,578,359,C.muted,1.5,'5 5')+cir(578,249,5,C.orange)+tx(578,387,tr('Solmutaso ytimen läpi','Nodal plane through the nucleus',l),16,C.muted,'middle');
return s+note([tr('Lohkojen eri värit voivat merkitä aaltofunktion eri vaiheita, eivät eri varauksia.','Different lobe colours can indicate wavefunction phases, not different charges.',l),tr('Kuvat ovat periaatekuvia: ne eivät esitä tarkkoja laskettuja tiheyskarttoja.','These schematics do not represent numerically exact probability-density maps.',l)]);
};
figures['standard-model']=l=>{
let s=title(tr('Standardimallin ainehiukkaset ja välittäjät','Standard Model matter particles and mediators',l));
s+=tx(211,81,tr('Kvarkit','Quarks',l),20,C.green,'middle')+tx(211,262,tr('Leptonit','Leptons',l),20,C.blue,'middle');
[['u','c','t'],['d','s','b']].forEach((row,j)=>row.forEach((q,i)=>s+=rect(54+i*110,99+j*67,94,53,C.pale,'none',8)+tx(101+i*110,133+j*67,q,24,C.green,'middle')));
[['e','µ','τ'],['νₑ','νµ','ντ']].forEach((row,j)=>row.forEach((q,i)=>s+=rect(54+i*110,280+j*67,94,53,'#e8f0f4','none',8)+tx(101+i*110,315+j*67,q,23,C.blue,'middle')));
s+=panel(418,69,316,361,tr('Vuorovaikutukset','Interactions',l))+lines(438,138,[tr('Sähkömagnetismi: γ','Electromagnetic: γ',l),tr('Vahva: gluonit g','Strong: gluons g',l),tr('Heikko: W⁺, W⁻, Z⁰','Weak: W⁺, W⁻, Z⁰',l)],18,C.ink,'start',46)+ln(439,264,709,264,C.grid)+lines(438,302,[tr('Higgsin bosoni H','Higgs boson H',l),tr('Gravitaatio ei kuulu malliin.','Gravity is outside the model.',l),tr('Neutriinoilla on massa.','Neutrinos have mass.',l)],17,C.muted,'start',34);
return s+note([tr('Jokaisella ainehiukkasella on antihiukkanen. Kvarkkien varaukset ovat ±⅓e tai ±⅔e.','Each matter particle has an antiparticle. Quark charges are ±⅓e or ±⅔e.',l),tr('Protonin ja neutronin massa ei synny vain niiden kvarkkien Higgs-massoista.','Proton and neutron masses do not come only from the Higgs masses of their quarks.',l)]);
};
figures.microscope=l=>{
let s=title(tr('Erotuskyky ja aallonpituus','Resolution and wavelength',l))+panel(28,76,350,350,tr('Pitkä aallonpituus','Long wavelength',l))+panel(402,76,350,350,tr('Lyhyt aallonpituus','Short wavelength',l));
[203,577].forEach(cx=>{s+=cir(cx-24,266,8,C.orange)+cir(cx+24,266,8,C.orange);});
for(let i=0;i<7;i++){const y=143+i*27;s+=path(`M80,${y} Q203,${y+23} 327,${y}`,C.blue,1.5);}for(let i=0;i<13;i++){const y=143+i*13.5;s+=path(`M454,${y} Q577,${y+8} 701,${y}`,C.green,1.5);}
s+=ellipse(203,354,83,23,C.blue,'none','opacity=".18"')+ellipse(552,354,25,20,C.green,'none','opacity=".2"')+ellipse(602,354,25,20,C.green,'none','opacity=".2"');
s+=tx(203,395,tr('Yksityiskohdat sulautuvat','Details merge',l),17,C.blue,'middle')+tx(577,395,tr('Yksityiskohdat voivat erottua','Details can be resolved',l),17,C.green,'middle');
return s+note([tr('Elektronimikroskoopissa lyhyt de Broglie -aallonpituus voi parantaa erotuskykyä.','An electron microscope can exploit a short de Broglie wavelength for higher resolution.',l),tr('Aallonpituus ei yksin määrää todellista erotuskykyä: myös optiikka ja laite vaikuttavat.','Actual resolution also depends on the instrument, optics and other limitations.',l)]);
};
figures.xray=l=>{
const p=plot({x:82,y:100,w:425,h:294,xmin:0,xmax:.2,ymax:1.3,xlabel:'λ (nm)',ylabel:tr('Suhteellinen intensiteetti','Relative intensity',l),xticks:[0,.05,.1,.15,.2],yticks:[0,.5,1],l});const cutoff=h*c/(e*40000)*1e9;
const f=x=>x<cutoff?0:5*(x-cutoff)*Math.exp(-18*(x-cutoff));let s=title(tr('Röntgenputken jatkuva spektri ja ominaisviivat','X-ray continuum and characteristic lines',l))+p.svg+curve(p,f,cutoff,.2,160,C.green);
[[.071,.95],[.063,.7]].forEach(([x,height])=>s+=ln(p.X(x),p.Y(f(x)),p.X(x),p.Y(f(x)+height),C.orange,4));
s+=ln(p.X(cutoff),100,p.X(cutoff),394,C.blue,1.5,'5 4')+tx(p.X(cutoff),420,'λₘᵢₙ',16,C.blue,'middle')+lines(553,126,['U = 40 kV','λₘᵢₙ = hc/(eU)','≈ '+num(cutoff.toFixed(4),l)+' nm'],18,C.blue,'start',32)+lines(553,275,[tr('Jarrutussäteily: jatkuva','Bremsstrahlung: continuum',l),tr('Ominaisviivat: kohdeaine','Characteristic lines: target',l),tr('Viivat: periaatekuva.','Lines: schematic.',l)],16,C.muted,'start',27);
return s+note([tr('Raja on laskettu jännitteestä; muu spektrin muoto ja viivojen paikat ovat havainnollistavia.','The cutoff is calculated from U; other shape and line positions are illustrative.',l),tr('Jatkuva spektri ei ole tasainen: muoto riippuu myös kohteesta ja laitteesta.','The continuum is not flat; its shape also depends on the target and apparatus.',l)]);
};
figures.laser=l=>{
let s=title(tr('Stimuloitu emissio ja laserin periaate','Stimulated emission and the laser principle',l));
s+=ln(65,206,318,206,C.green,3)+ln(65,363,318,363,C.green,3)+tx(48,210,'E₂',19,C.green,'end')+tx(48,369,'E₁',19,C.green,'end')+cir(168,206,9,C.blue)+ar(168,221,168,350,C.orange,3)+wave(63,264,306,8,37,C.orange);
s+=lines(58,97,[tr('Saapuva fotoni','Incoming photon',l),'hf = E₂ − E₁'],18,C.orange)+lines(58,417,[tr('Sama taajuus, vaihe ja suunta','Same frequency, phase and direction',l)],16,C.muted);
s+=rect(430,187,255,114,'#e7eee3',C.green,4)+ln(430,167,430,323,C.blue,7)+ln(685,167,685,323,C.blue,4)+wave(446,226,730,7,29,C.orange)+wave(446,263,730,7,29,C.orange)+tx(558,154,tr('Vahvistava aine','Gain medium',l),18,C.green,'middle')+ar(550,106,550,182,C.purple,3)+tx(550,85,tr('Pumppausenergia','Pump energy',l),17,C.purple,'middle')+tx(726,345,tr('Valoa ulos','Output',l),17,C.orange,'end');
return s+note([tr('Pumppaus tuottaa miehitysinversion; peilit antavat optista takaisinkytkentää.','Pumping creates population inversion; mirrors provide optical feedback.',l),tr('Laserin valo on koherenttia ja usein kapeakaistaista, ei välttämättä täydellisen yksitaajuista.','Laser light is coherent and often narrowband, not necessarily perfectly single-frequency.',l)]);
};
figures.qubit=l=>{
let s=title(tr('Kvanttitila, interferenssi ja mittaus','Quantum state, interference and measurement',l));
s+=rect(45,170,125,108,C.pale,'none',12)+tx(108,232,'|0⟩',35,C.green,'middle')+ar(181,224,252,224,C.green)+rect(261,170,100,108,'#eee8f1','none',12)+tx(311,233,'H',32,C.purple,'middle')+ar(373,224,446,224,C.green)+rect(458,153,277,145,C.pale,'none',12);
s+=tx(596,210,'(|0⟩ + |1⟩)/√2',26,C.green,'middle')+tx(596,253,'P(0) = P(1) = ½',19,C.green,'middle')+ar(553,311,490,369,C.blue)+ar(639,311,703,369,C.orange)+tx(490,405,'0',30,C.blue,'middle')+tx(703,405,'1',30,C.orange,'middle');
s+=lines(46,95,[tr('Esimerkki: Hadamard-portti H','Example: Hadamard gate H',l)],20,C.green)+tx(596,338,tr('Mittaus tässä kannassa','Measurement in this basis',l),16,C.muted,'middle');
return s+note([tr('Amplitudit määräävät todennäköisyydet; mittaus antaa yhden klassisen tuloksen.','Amplitudes set probabilities; one measurement returns one classical outcome.',l),tr('Kuva ei väitä kvanttitietokoneen näyttävän kaikki vaihtoehdot kerralla.','The diagram does not imply that a quantum computer reads all possibilities at once.',l)]);
};
figures.nucleus=l=>{
let s=title(tr('Nuklidimerkintä, protonit ja neutronit','Nuclide notation, protons and neutrons',l));
s+=nucleus(211,246,2)+tx(211,411,tr('Ydin on periaatekuva','Schematic nucleus',l),17,C.muted,'middle');
s+=tx(505,219,'²³⁵₉₂U',61,C.green,'middle')+lines(433,291,['Z = 92 '+tr('protonia','protons',l),'A = 235 '+tr('nukleonia','nucleons',l),'N = A − Z = 143 '+tr('neutronia','neutrons',l)],19,C.ink,'start',39);
s+=cir(67,100,10,C.orange)+tx(86,106,tr('Protoni: +e','Proton: +e',l),17)+cir(271,100,10,C.blue)+tx(290,106,tr('Neutroni: 0','Neutron: 0',l),17);
return s+note([tr('Saman alkuaineen isotoopeilla on sama Z mutta eri neutroniluku N.','Isotopes of one element have equal Z but different neutron numbers N.',l),tr('Kuvan nukleonien lukumäärä ei esitä U-235:n todellista nukleonimäärää.','The drawn nucleons do not depict the actual number of nucleons in U-235.',l)]);
};
const bindingData=[[1,0],[2,1.112],[4,7.074],[12,7.680],[16,7.976],[40,8.551],[56,8.790],[62,8.795],[120,8.505],[180,8.027],[235,7.591]];
figures.binding=l=>{
const p=plot({x:81,y:99,w:615,h:291,xmax:240,ymax:9.5,xlabel:tr('Massaluku A','Mass number A',l),ylabel:tr('Sidososuus Eᵦ/A (MeV)','Binding energy per nucleon Eᵦ/A (MeV)',l),xticks:[0,50,100,150,200],yticks:[0,2,4,6,8],l});let s=title(tr('Sidososuus ja ydinenergian vapautuminen','Binding per nucleon and nuclear energy release',l))+p.svg;
s+=path(bindingData.map(([x,y],i)=>`${i?'L':'M'}${p.X(x)},${p.Y(y)}`).join(' '),C.green,3);bindingData.forEach(([x,y])=>s+=cir(p.X(x),p.Y(y),3,C.green));
s+=tx(p.X(56)+15,p.Y(8.79)-19,'Fe / Ni',17,C.green)+tx(p.X(235)-9,p.Y(7.591)+25,'²³⁵U',17,C.orange,'end')+ar(p.X(12),p.Y(4.7),p.X(40),p.Y(6.5),C.blue,3)+tx(p.X(14),p.Y(3.7),tr('Fuusio','Fusion',l),18,C.blue)+ar(p.X(225),p.Y(5.5),p.X(140),p.Y(7.0),C.orange,3)+tx(p.X(198),p.Y(4.5),tr('Fissio','Fission',l),18,C.orange,'middle');
return s+note([tr('Valittujen ytimien likimääräiset arvot; viiva ei ole kaikkien nuklidien tarkka käyrä.','Approximate values for selected nuclei; the line is not an exact curve for every nuclide.',l),tr('Suurempi lopullinen kokonaissidosenergia voi vapauttaa energiaa reaktiossa.','An increase in total final binding energy can release energy in a reaction.',l)]);
};
figures['reaction-energy']=l=>{
let s=title(tr('Massan muutos ja reaktioenergia','Mass change and reaction energy',l));
s+=panel(33,86,300,334,tr('Ennen reaktiota','Before reaction',l))+panel(448,86,300,334,tr('Reaktion jälkeen','After reaction',l));
s+=nucleus(180,224,1.2)+tx(182,347,'mₐ',29,C.green,'middle')+nucleus(595,224,1.2)+tx(596,347,'mₗ < mₐ',27,C.orange,'middle');
s+=ar(342,232,432,232,C.green,4)+wave(496,143,700,8,28,C.orange)+tx(390,465,'Q = (mₐ − mₗ)c²',25,C.green,'middle');
s+=lines(390,67,[tr('Lepomassojen erotus muuttuu muuksi energiaksi','Rest-mass difference becomes other energy',l)],17,C.muted,'middle');
return s+tx(390,500,tr('Q > 0: energiaa vapautuu. Q < 0: reaktio vaatii energiaa.','Q > 0: energy is released. Q < 0: the reaction requires energy.',l),17,C.muted,'middle');
};
figures.alpha=l=>{
let s=title(tr('Alfahajoaminen muuttaa A:ta ja Z:aa','Alpha decay changes both A and Z',l));
s+=nucleus(155,236,1.55)+ar(245,235,343,235,C.green,4)+nucleus(470,236,1.25);
[[635,216],[658,216],[635,239],[658,239]].forEach(([x,y],i)=>s+=cir(x,y,12,i%2?C.blue:C.orange,C.paper));
s+=nuclide(155,377,'A','Z','X')+nuclide(470,377,'A−4','Z−2','Y')+tx(648,377,'⁴₂He',32,C.orange,'middle')+tx(574,239,'+',29,C.ink,'middle');
s+=lines(390,104,['A = (A − 4) + 4','Z = (Z − 2) + 2'],20,C.ink,'middle',31);
return s+note([tr('Alfahiukkanen on heliumydin: kaksi protonia ja kaksi neutronia.','An alpha particle is a helium nucleus: two protons and two neutrons.',l),tr('Tytärydin saa rekyylin; kokonaisenergia ja liikemäärä säilyvät.','The daughter nucleus recoils; total energy and momentum are conserved.',l)]);
};
figures.beta=l=>{
let s=title(tr('Beetamuunnokset ja elektronisieppaus','Beta transformations and electron capture',l));
const rows=[{y:120,label:'β⁻',eq:'n → p + e⁻ + ν̅ₑ',change:'A '+tr('sama','unchanged',l)+', Z → Z + 1',color:C.blue},{y:245,label:'β⁺',eq:'p → n + e⁺ + νₑ',change:'A '+tr('sama','unchanged',l)+', Z → Z − 1',color:C.orange},{y:370,label:'EC',eq:'p + e⁻ → n + νₑ',change:'A '+tr('sama','unchanged',l)+', Z → Z − 1',color:C.purple}];
rows.forEach(r=>s+=rect(47,r.y-34,686,103,C.paper,C.grid,10)+tx(83,r.y+10,r.label,30,r.color)+tx(202,r.y+8,r.eq,25,r.color)+tx(202,r.y+46,r.change,17,C.muted));
return s+note([tr('Protonin muunnokset tarkoittavat tässä ytimessä tapahtuvia sallittuja prosesseja.','Proton transformations here refer to energetically allowed nuclear processes.',l),tr('Beetahiukkanen ei ole ennen hajoamista ytimeen varastoitunut elektroni.','The beta particle is not an electron previously stored inside the nucleus.',l)]);
};
figures['gamma-decay']=l=>{
let s=title(tr('Gammasiirtymä ja ytimen energiatasot','Gamma de-excitation and nuclear energy levels',l));
s+=ln(72,156,356,156,C.green,3)+ln(72,362,356,362,C.green,3)+tx(63,160,'E*',20,C.green,'end')+tx(63,369,'E₀',20,C.green,'end')+ar(218,170,218,348,C.orange,4)+wave(284,257,696,9,41,C.orange);
s+=nucleus(539,135,.7)+nucleus(539,375,.7)+nuclide(539,215,'A','Z','X*',29)+nuclide(539,451,'A','Z','X',29)+tx(390,100,tr('Sama alkuaine ja isotooppi','Same element and isotope',l),19,C.muted,'middle');
return s+note([tr('A ja Z eivät muutu; ydin siirtyy alempaan energiatilaan.','A and Z remain unchanged; the nucleus moves to a lower energy state.',l),tr('Eγ ≈ E* − E₀. Pieni osa energiaerosta voi siirtyä ytimen rekyylienergiaksi.','Eγ ≈ E* − E₀. A small part of the energy difference can become nuclear recoil.',l)]);
};
figures['decay-scheme']=l=>{
let s=title(tr('Hajoamiskaavion haarat ja gammasiirtymä','Decay branches and a gamma transition',l));
s+=ln(70,112,233,112,C.green,3)+tx(150,87,tr('Emoydin X','Parent X',l),18,C.green,'middle')+ln(380,248,682,248,C.blue,3)+ln(380,402,682,402,C.blue,3);
s+=ar(230,123,399,236,C.orange,3)+ar(230,123,399,389,C.purple,3)+tx(322,170,'β⁻ 70 %',18,C.orange)+tx(225,301,'β⁻ 30 %',18,C.purple)+ar(565,259,565,387,C.green,3)+tx(585,327,'γ ≈ 1 MeV',18,C.green);
s+=tx(700,253,'1 MeV',18,C.blue)+tx(700,409,'0',18,C.blue)+tx(524,444,tr('Tytärytimen Y energiatasot','Daughter Y energy levels',l),18,C.blue,'middle');
return s+note([tr('Keksitty periaatekaavio: energiatasot ja haarautumisosuudet eivät koske tiettyä isotooppia.','Invented schematic: energies and branching fractions do not describe a specific isotope.',l),tr('Beetahajoamisen energia jakautuu hiukkasille; gammaspektrissä voi olla viivoja.','Beta-decay energy is shared among particles; gamma spectra can contain lines.',l)]);
};
figures['decay-law']=l=>{
const p=plot({x:80,y:103,w:440,h:290,xmax:4,ymax:1.05,xlabel:'t / T₁/₂',ylabel:'N/N₀ = A/A₀',xticks:[0,1,2,3,4],yticks:[0,.25,.5,.75,1],l});let s=title(tr('Hajoamislaki ja puoliintumisaika','Decay law and half-life',l))+p.svg+curve(p,t=>2**(-t),0,4,140,C.green);
[0,1,2,3,4].forEach(t=>s+=cir(p.X(t),p.Y(2**(-t)),5,C.orange));
s+=lines(561,149,['N = N₀e⁻λᵗ','A = λN','T₁/₂ = ln 2 / λ'],20,C.green,'start',39)+lines(561,317,[tr('Joka puoliintumisajassa','In each half-life',l),tr('jäljelle jää puolet.','half remains.',l)],17,C.muted);
return s+note([tr('Käyrä kuvaa suurten ydinmäärien odotusarvoa; yksittäisen ytimen hajoamisaikaa ei tiedetä.','The curve gives an expectation for many nuclei; one nucleus’s decay time is unpredictable.',l),tr('Sama suhde A/A₀ pätee yhdelle nuklidille, kun λ pysyy vakiona.','The same A/A₀ relation holds for one nuclide with constant λ.',l)]);
};
figures['decay-data']=l=>{
const p=plot({x:80,y:100,w:440,h:292,xmax:24,ymin:-3,ymax:0,xlabel:'t (h)',ylabel:'ln(A/A₀)',xticks:[0,6,12,18,24],yticks:[0,-1,-2,-3],l});const lambda=Math.log(2)/6;let s=title(tr('Hajoamisvakio logaritmisesta kuvaajasta','Decay constant from a logarithmic graph',l))+p.svg+curve(p,t=>-lambda*t,0,24,60,C.green);
[0,3,6,9,12,15,18,21,24].forEach((t,i)=>{const y=-lambda*t+[0,.035,-.03,.02,-.02,.03,-.035,.02,0][i];s+=cir(p.X(t),p.Y(y),4,C.orange);});
s+=lines(559,145,[tr('Sovitteen kulmakerroin','Fitted slope',l),'−λ = −'+num(lambda.toFixed(4),l)+' h⁻¹','T₁/₂ = 6 h'],17,C.green,'start',35)+lines(559,306,[tr('Vähennä taustalaskenta.','Subtract background.',l),tr('Huomioi mittausaika.','Account for counting time.',l),tr('Arvioi satunnaisvaihtelu.','Consider random variation.',l)],16,C.muted,'start',28);
return s+note([tr('Pisteet ovat keksittyä malliaineistoa, eivät radioaktiivisen näytteen mittauksia.','Points are synthetic model data, not measurements of a radioactive sample.',l),tr('Logaritmin argumentti A/A₀ on yksikötön; λ:n aikayksikön täytyy vastata t:tä.','The logarithm acts on dimensionless A/A₀; time units of λ and t must agree.',l)]);
};
figures.fission=l=>{
let s=title(tr('Fissioketju ja voimalaitoksen energiaketju','Fission chain and a power plant energy chain',l));
s+=rect(40,92,300,318,C.pale,C.green,18)+tx(191,121,tr('Reaktorisydän','Reactor core',l),20,C.green,'middle')+nucleus(180,227,1.2)+cir(74,227,6,C.blue)+ar(88,227,135,227,C.blue);
[0,1,2].forEach(i=>{s+=ar(227,227,291,174+i*52,C.blue,2)+cir(296,174+i*52,5,C.blue);});
s+=rect(115,148,13,51,C.purple,'none',2)+rect(234,148,13,51,C.purple,'none',2)+tx(190,348,tr('Säätösauvat + hidastin','Control rods + moderator',l),16,C.muted,'middle')+tx(190,380,tr('Jäähdyte kuljettaa lämpöä','Coolant carries heat',l),16,C.orange,'middle');
s+=ar(354,230,421,230,C.orange,4)+rect(433,176,125,108,'#f1e4d7','none',12)+lines(496,211,[tr('Höyry /','Steam /',l),tr('turbiini','turbine',l)],19,C.orange,'middle')+ar(568,230,627,230,C.green,3)+cir(678,230,44,C.green)+tx(678,237,'G',32,C.paper,'middle')+tx(678,309,tr('Generaattori','Generator',l),17,C.green,'middle');
s+=tx(390,446,'²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n',20,C.green,'middle');
return s+note([tr('Ydinreaktion energia → lämpö → mekaaninen energia → sähköenergia.','Nuclear energy → heat → mechanical energy → electrical energy.',l),tr('Kuva on toimintaperiaate, ei tietyn laitostyypin putkisto- tai turvallisuuskaavio.','This is a principle diagram, not the piping or safety layout of a particular plant.',l)]);
};
figures.fusion=l=>{
let s=title(tr('Deuteriumin ja tritiumin fuusio','Deuterium–tritium fusion',l));
s+=cir(125,221,22,C.orange)+cir(155,221,22,C.blue)+tx(140,300,'²₁H',33,C.ink,'middle');
[[270,206],[295,229],[267,244]].forEach(([x,y],i)=>s+=cir(x,y,22,i?C.blue:C.orange,C.paper));s+=tx(283,300,'³₁H',33,C.ink,'middle')+tx(214,229,'+',29,C.ink,'middle')+ar(335,226,420,226,C.green,4);
[[486,208],[516,208],[486,238],[516,238]].forEach(([x,y],i)=>s+=cir(x,y,22,i%2?C.blue:C.orange,C.paper));s+=tx(501,300,'⁴₂He',33,C.ink,'middle')+tx(584,231,'+',28,C.ink,'middle')+cir(672,225,23,C.blue)+tx(672,300,'¹₀n',33,C.ink,'middle');
s+=lines(390,373,['Q ≈ '+num(17.6,l)+' MeV',tr('He-4 noin 3,5 MeV; neutroni noin 14,1 MeV','He-4 about 3.5 MeV; neutron about 14.1 MeV',l)],21,C.green,'middle',33);
return s+note([tr('A: 2 + 3 = 4 + 1. Z: 1 + 1 = 2 + 0.','A: 2 + 3 = 4 + 1. Z: 1 + 1 = 2 + 0.',l),tr('Coulombin este vaikeuttaa lähentymistä; kvanttitunneloituminen mahdollistaa reaktioita.','Coulomb repulsion opposes close approach; quantum tunnelling permits reactions.',l)]);
};
figures.radiation=l=>{
let s=title(tr('Säteilylajit ja vuorovaikutus aineen kanssa','Radiation types interacting with matter',l));
s+=tx(321,91,tr('Paperi / iho','Paper / skin',l),16,C.muted,'middle')+tx(456,91,tr('Metalli','Metal',l),16,C.muted,'middle')+tx(624,91,tr('Paksu suoja','Thick shielding',l),16,C.muted,'middle');
s+=rect(314,109,14,282,'#dfd8ba','none',0)+rect(435,109,40,282,'#bcc4bd','none',0)+rect(577,109,115,282,'#b3b9b3','none',0);
[['α',154,C.orange,313],['β',225,C.blue,437],['γ',296,C.purple,690],['n',367,C.green,690]].forEach(([label,y,color,end])=>{s+=tx(77,y+8,label,27,color)+ar(111,y,end,y,color,3);if(end===690){s+=ln(475,y,576,y,color,2,'5 4')+ln(604,y,728,y,color,1,'4 7');}});
s+=tx(622,423,tr('Neutroneille myös vetyisiä aineita','Hydrogen-rich materials also for neutrons',l),15,C.green,'middle');
return s+note([tr('Suojaus riippuu energiasta. Gammasäteily vaimenee, ei lopu rajapintaan.','Shielding depends on energy; gamma radiation attenuates rather than stopping at a wall.',l),tr('Periaatekuva ei ilmoita turvallisia paksuuksia tai henkilökohtaisia suojautumisohjeita.','The schematic specifies neither safe thicknesses nor personal protection instructions.',l)]);
};
figures.attenuation=l=>{
const mu=.7,p=plot({x:80,y:101,w:440,h:291,xmax:5,ymax:1.05,xlabel:'x (cm)',ylabel:'I/I₀',xticks:[0,1,2,3,4,5],yticks:[0,.25,.5,.75,1],l});const half=Math.log(2)/mu;let s=title(tr('Säteilyn eksponentiaalinen vaimeneminen','Exponential attenuation of radiation',l))+p.svg+curve(p,x=>Math.exp(-mu*x),0,5,120,C.green);
s+=ln(p.X(0),p.Y(.5),p.X(half),p.Y(.5),C.orange,1.7,'5 5')+ln(p.X(half),p.Y(0),p.X(half),p.Y(.5),C.orange,1.7,'5 5')+cir(p.X(half),p.Y(.5),5,C.orange);
s+=lines(559,149,['I = I₀e⁻µˣ','µ = '+num(.7,l)+' cm⁻¹','d₁/₂ = ln 2 / µ','≈ '+num(half.toFixed(2),l)+' cm'],19,C.green,'start',37);
return s+note([tr('Yksienerginen kapea säde homogeenisessa aineessa; sironnutta säteilyä ei kerätä mukaan.','Monoenergetic narrow beam in uniform matter; scattered radiation is excluded.',l),tr('Vaimennuskerroin µ ja puoliintumispaksuus riippuvat aineesta ja fotonien energiasta.','Attenuation coefficient µ and half-value thickness depend on material and photon energy.',l)]);
};
figures.dose=l=>{
let s=title(tr('Aktiivisuus, absorboitunut annos ja painotukset','Activity, absorbed dose and weighting',l));
s+=panel(27,87,226,335,tr('Aktiivisuus','Activity',l))+panel(277,87,226,335,tr('Absorboitunut annos','Absorbed dose',l))+panel(527,87,226,335,tr('Painotetut annokset','Weighted doses',l));
s+=nucleus(140,205,.63)+tx(140,299,'A = λN',25,C.green,'middle')+tx(140,346,'1 Bq = 1 s⁻¹',19,C.green,'middle');
s+=rect(337,168,104,70,C.pale,C.green,6)+ar(300,196,330,196,C.orange,3)+lines(390,281,['D = ΔE/m','1 Gy = 1 J/kg','D = 2 mGy'],20,C.blue,'middle',37);
s+=lines(640,165,['H = w_RD','w_R = 1','H = 2 mSv','E = Σw_TH_T','w_T = '+num(.12,l),'w_TH_T = '+num(.24,l)+' mSv'],19,C.purple,'middle',37);
return s+note([tr('Laskuesimerkki: energia 0,002 J imeytyy 1 kg:aan; vain yhden kudoksen E-osuus on näytetty.','Arithmetic example: 0.002 J is absorbed in 1 kg; only one tissue’s E contribution is shown.',l),tr('Bq ei muutu suoraan Sv:ksi ilman tietoa säteilystä, geometriasta ja altistumisesta.','Bq cannot be converted directly to Sv without radiation, geometry and exposure information.',l)]);
};
figures.imaging=l=>{
let s=title(tr('Kuvantamisen eri fysikaaliset periaatteet','Different physical principles of imaging',l));
s+=panel(28,77,350,167,tr('Röntgen / TT','X-ray / CT',l))+panel(402,77,350,167,tr('PET','PET',l))+panel(28,267,350,167,tr('Magneettikuvaus MRI','Magnetic resonance MRI',l))+panel(402,267,350,167,tr('Sädehoito','Radiotherapy',l));
s+=rect(64,136,40,37,C.orange,'none',4)+ellipse(200,157,27,55,C.pale,C.ink)+rect(300,121,13,73,C.blue,'none',0)+ar(110,153,172,153,C.orange,2)+ar(228,153,292,153,C.orange,2)+tx(203,222,tr('Läpäisy ja vaimeneminen','Transmission and attenuation',l),16,C.muted,'middle');
s+=cir(577,157,51,'none',C.green)+cir(577,157,8,C.orange)+ar(564,157,515,157,C.purple,3)+ar(590,157,638,157,C.purple,3)+tx(577,222,tr('Vastakkaiset 511 keV fotonit','Opposite 511 keV photons',l),16,C.muted,'middle');
s+=ellipse(203,348,82,42,'#e8f0f4',C.blue)+ellipse(203,348,45,24,C.paper,C.blue)+ar(89,348,305,348,C.green,2)+tx(203,316,'B₀ + RF',18,C.green,'middle')+tx(203,412,tr('Ei ionisoivaa säteilyä','No ionising radiation',l),16,C.muted,'middle');
s+=ellipse(577,345,34,43,C.pale,C.ink)+ar(450,325,555,341,C.orange,3)+ar(702,325,599,341,C.orange,3)+cir(577,345,10,C.red)+tx(577,412,tr('Energiaa kohdekudokseen','Energy deposited in target tissue',l),16,C.muted,'middle');
return s+note([tr('Röntgen, TT ja PET käyttävät ionisoivaa säteilyä. MRI perustuu ydinspineihin ja radiotaajuuksiin.','X-ray, CT and PET use ionising radiation. MRI uses nuclear spins and radiofrequency fields.',l)]);
};
figures.universe=l=>{
const X=v=>88+(v+6)/24*610;let s=title(tr('Maailmankaikkeuden kehityksen aikajana','Timeline of cosmic evolution',l));
s+=ar(77,254,725,254,C.green,3)+tx(391,411,tr('Aika alkuräjähdyksestä: log₁₀(t / s)','Time after the Big Bang: log₁₀(t / s)',l),18,C.ink,'middle');
[-6,0,6,12,18].forEach(v=>s+=ln(X(v),245,X(v),265,C.muted,2)+tx(X(v),289,v,17,C.muted,'middle'));
const events=[[-5,133,tr('Protoneja ja neutroneja','Protons and neutrons',l),tr('varhainen kuuma plasma','early hot plasma',l),C.orange],[Math.log10(180),340,tr('Kevyitä ytimiä','Light nuclei',l),tr('ensimmäiset minuutit','first minutes',l),C.blue],[Math.log10(380000*365.25*86400),130,tr('Atomeja; CMB vapautuu','Atoms; CMB released',l),tr('noin 380 000 vuotta','about 380,000 years',l),C.purple],[Math.log10(13.8e9*365.25*86400),339,tr('Nykyhetki','Present day',l),tr('noin 13,8 mrd vuotta','about 13.8 billion years',l),C.green]];
events.forEach(([x,y,a,b,color])=>{s+=cir(X(x),254,6,color)+ln(X(x),y<254?y+18:273,X(x),y<254?244:y-20,color,1.5)+lines(Math.min(641,Math.max(155,X(x))),y,[a,b],16,color,'middle');});
return s+note([tr('Logaritmisella asteikolla yhtä pitkät välit vastaavat samaa ajan moninkertaistumista.','Equal intervals on a logarithmic axis represent equal multiplicative changes of time.',l),tr('Ajat ovat suuruusluokkia; kuuma alkuräjähdys ei tarkoita räjähdystä tyhjään avaruuteen.','Times are approximate; the hot Big Bang is not an explosion into empty space.',l)]);
};
figures.cmb=l=>{
let s=title(tr('Kosminen taustasäteily: spektri ja pienet erot','Cosmic microwave background: spectrum and tiny variations',l));
s+=ellipse(204,242,164,104,'#dbe7d9',C.green);
for(let j=-3;j<=3;j++)for(let i=-6;i<=6;i++){const xx=i*23,yy=j*26;if(xx*xx/145**2+yy*yy/90**2<1){const a=Math.sin(i*2+j)*Math.cos(j*1.7-i);s+=ellipse(204+xx,242+yy,16,18,a>0?'#b78866':'#6d95aa','none',`opacity="${.18+Math.abs(a)*.35}"`);}}
s+=lines(204,382,[tr('Havainnollistava taivaskartta','Schematic sky map',l),tr('Ei todellinen havaintoaineisto','Not actual observational data',l)],16,C.muted,'middle');
const p=plot({x:443,y:147,w:270,h:229,xmax:5,ymax:1.1,xlabel:'λ (mm)',ylabel:'Bλ / '+tr('suht. yksikkö','relative units',l),xticks:[0,1,2,3,4,5],yticks:[0,.5,1],l});const T=2.725,peak=2.897771955e-3/T,norm=planck(peak,T);s+=p.svg+curve(p,x=>planck(x*1e-3,T)/norm,.1,5,160,C.green)+tx(578,90,'T ≈ '+num(T,l)+' K',20,C.green,'middle');
return s+note([tr('Bλ on spektri aallonpituusyksikköä kohti; sen huippu on noin 1,06 mm.','Bλ is intensity per wavelength interval; its peak is near 1.06 mm.',l),tr('Taustasäteily kertoo maailmankaikkeudesta sen tullessa läpinäkyväksi.','The CMB probes the universe as it became transparent.',l)]);
};
figures.nucleosynthesis=l=>{
let s=title(tr('Varhainen ydinsynteesi: pääosin vetyä ja heliumia','Primordial nucleosynthesis: mostly hydrogen and helium',l));
s+=rect(70,140,640,92,C.pale,'none',12)+rect(70,140,480,92,C.blue,'none',0)+rect(550,140,160,92,C.orange,'none',0)+tx(310,195,'H ≈ 75 %',26,C.paper,'middle')+tx(630,195,'He ≈ 25 %',25,C.paper,'middle')+tx(390,271,tr('Likimääräiset massaosuudet','Approximate mass fractions',l),19,C.muted,'middle');
s+=lines(88,333,[tr('Lisäksi pieniä määriä D:tä, ³He:a ja ⁷Li:ä.','Also trace amounts of D, ³He and ⁷Li.',l),tr('Vedyn ytimet ovat protoneja; neutroneja sitoutuu erityisesti ⁴He:iin.','Hydrogen nuclei are protons; many surviving neutrons are bound in ⁴He.',l)],18,C.ink,'start',35);
return s+note([tr('Kuva ei esitä atomien lukumääräosuuksia. Neutraalit atomit syntyivät paljon myöhemmin.','These are not atom-number fractions. Neutral atoms formed much later.',l),tr('Raskaampien alkuaineiden pääosa muodostui tähdissä ja niiden ympäristön prosesseissa.','Most heavier elements formed in stars and related astrophysical processes.',l)]);
};
figures.stars=l=>{
let s=title(tr('Tähden kehitys riippuu massasta','A star’s evolution depends on its mass',l));
s+=cir(98,249,43,C.gold)+tx(98,332,tr('Vetyfuusio','Hydrogen fusion',l),17,C.green,'middle')+ar(150,229,251,158,C.green,3)+ar(150,270,251,349,C.orange,3);
s+=cir(301,151,49,C.red)+ar(359,151,435,151,C.green,3)+cir(494,151,23,C.paper,C.blue)+tx(301,86,tr('Jättiläisvaihe','Giant phase',l),18,C.red,'middle')+lines(579,147,[tr('Valkoinen kääpiö','White dwarf',l),tr('pienempi alkumassa','lower initial mass',l)],18,C.blue);
s+=cir(301,348,62,C.orange)+cir(301,348,20,C.green)+ar(373,348,437,348,C.orange,3)+cir(490,348,32,C.purple)+lines(557,335,[tr('Ytimen romahdus:','Core collapse:',l),tr('neutronitähti tai','neutron star or',l),tr('musta aukko','black hole',l)],17,C.purple)+tx(301,438,tr('Massiivisen tähden kerrokset','Layers of a massive star',l),16,C.muted,'middle');
return s+note([tr('Ytimissä etenevät fuusioketjut eivät ole sama reaktio kaikissa tähdissä.','Fusion chains differ among stellar types and evolutionary stages.',l),tr('Karkea kehityskaavio: massan lisäksi myös muut tekijät vaikuttavat.','Broad evolutionary schematic; factors besides mass also affect the details.',l)]);
};
figures['heavy-elements']=l=>{
let s=title(tr('Neutronisieppaus ja beeta-hajoaminen','Neutron capture and beta decay',l));
const ox=93,oy=388,step=76;s+=ar(ox,oy,ox+550,oy,C.ink,2)+ar(ox,oy,ox,95,C.ink,2)+tx(649,415,tr('Neutroniluku N','Neutron number N',l),17,C.ink,'end')+tx(74,76,tr('Protoniluku Z','Proton number Z',l),17,C.ink);
for(let i=0;i<7;i++)for(let j=0;j<4;j++)s+=rect(ox+17+i*step,oy-62-j*step,54,45,C.pale,C.grid,5);
const P=(i,j)=>[ox+44+i*step,oy-40-j*step];let [a,b]=P(1,1),[cc,d]=P(2,1),[ee,f]=P(1,2);s+=ar(a+6,b,cc-8,d,C.blue,4)+ar(cc-4,d-7,ee+9,f+8,C.orange,4)+tx(a,b+37,tr('n + ydin','n + nucleus',l),16,C.blue,'middle')+tx(cc+50,d-30,'β⁻',21,C.orange);
let [g,hh]=P(3,0),[ii,jj]=P(6,0);s+=ar(g,hh,ii,jj,C.purple,4)+tx(489,332,tr('Nopea sieppaussarja','Rapid capture sequence',l),16,C.purple,'middle');
return s+note([tr('n-sieppaus: N → N+1. β⁻: N → N−1 ja Z → Z+1.','n capture: N → N+1. β⁻: N → N−1 and Z → Z+1.',l),tr('Hidas s-prosessi ja nopea r-prosessi rakentavat raskaita ytimiä eri olosuhteissa.','Slow s-process and rapid r-process nucleosynthesis operate in different conditions.',l)]);
};
figures['dark-universe']=l=>{
let s=title(tr('Pimeä aine ja pimeä energia ovat eri asioita','Dark matter and dark energy are different',l));
const a=plot({x:72,y:119,w:275,h:268,xmax:5,ymax:1.2,xlabel:tr('Etäisyys keskustasta / suht.','Radius / relative',l),ylabel:tr('Kiertonopeus / suht.','Orbital speed / relative',l),xticks:[0,1,2,3,4,5],yticks:[0,.5,1],l});
s+=a.svg+curve(a,r=>r<1?r:.99,0,5,100,C.green)+curve(a,r=>r<1?r:1/Math.sqrt(r),0,5,100,C.orange)+tx(210,72,tr('Galaksin kiertokäyrä','Galaxy rotation curve',l),18,C.green,'middle');
const b=plot({x:453,y:119,w:254,h:268,xmax:1,ymax:1.1,xlabel:tr('Aika / suhteellinen','Time / relative',l),ylabel:tr('Mittakaavakerroin a','Scale factor a',l),xticks:[0,.5,1],yticks:[0,.5,1],l});
s+=b.svg+curve(b,t=>.2+.8*(Math.exp(1.8*t)-1)/(Math.exp(1.8)-1),0,1,100,C.purple)+tx(580,72,tr('Myöhäinen kiihtyvä laajeneminen','Late accelerating expansion',l),17,C.purple,'middle');
s+=tx(210,458,tr('Vihreä: tasainen. Oranssi: 1/√r.','Green: flat. Orange: 1/√r.',l),15,C.muted,'middle')+tx(580,458,tr('Käyrä on havainnollistava.','Curve is illustrative.',l),15,C.muted,'middle');
return s+tx(390,494,tr('Kuvaajat havainnollistavat eri havaintoja; ne eivät ole oikeita mittaussarjoja tai kosmologinen sovite.','These illustrate distinct evidence, not measured datasets or a fitted cosmological model.',l),15,C.muted,'middle');
};
figures.antimatter=l=>{
let s=title(tr('Annihilaatio ja parinmuodostus','Annihilation and pair creation',l))+panel(28,75,350,355,tr('e⁻ + e⁺ aluksi levossa','e⁻ + e⁺ initially at rest',l))+panel(402,75,350,355,tr('Fotoni lähellä ydintä','Photon near a nucleus',l));
s+=electron(169,179)+electron(235,179,true)+ar(203,224,73,276,C.orange,3)+ar(203,224,335,172,C.orange,3)+tx(105,306,'γ 511 keV',18,C.orange,'middle')+tx(293,146,'γ 511 keV',18,C.orange,'middle')+tx(203,384,tr('Kaksi vastakkaista fotonia','Two opposite photons',l),17,C.green,'middle');
s+=wave(422,224,540,8,30,C.orange)+nucleus(584,320,.48)+ar(552,224,649,146,C.blue,3)+electron(651,145)+ar(552,224,665,255,C.orange,3)+electron(667,255,true)+ar(590,328,626,359,C.purple,2)+tx(579,395,tr('Ydin ottaa rekyylin','The nucleus recoils',l),17,C.purple,'middle');
return s+note([tr('Parin lepomassojen energia on 2mₑc² ≈ 1,022 MeV; myös rekyylin on säilytettävä liikemäärä.','The pair’s rest energy is 2mₑc² ≈ 1.022 MeV; recoil must also conserve momentum.',l),tr('Yksi fotoni ei voi muodostaa vapaata elektroni–positroniparia tyhjiössä yksinään.','A single photon cannot create a free electron–positron pair alone in vacuum.',l)]);
};
figures['photon-interactions']=l=>{
let s=title(tr('Fotonin kolme vuorovaikutustapaa','Three photon interaction mechanisms',l));
const ys=[145,280,414];ys.forEach(y=>s+=ln(41,y+53,739,y+53,C.grid,1));
s+=tx(49,100,tr('Valosähköinen absorptio','Photoelectric absorption',l),19,C.green)+wave(57,145,261,8,33,C.orange)+atom(329,145,.55)+ar(349,144,479,126,C.blue,3)+electron(492,124)+lines(545,132,[tr('Fotoni absorboituu.','Photon is absorbed.',l),tr('Elektroni irtoaa.','An electron is ejected.',l)],16,C.muted);
s+=tx(49,235,tr('Comptonin sironta','Compton scattering',l),19,C.green)+wave(57,280,295,8,33,C.orange)+electron(329,280)+ar(345,272,483,236,C.orange,3)+ar(345,294,481,317,C.blue,3)+electron(492,319)+lines(545,266,[tr('Sironnut fotoni jatkaa.','Scattered photon continues.',l),tr('Osa energiasta elektronille.','Some energy to the electron.',l)],16,C.muted);
s+=tx(49,370,tr('Parinmuodostus','Pair creation',l),19,C.green)+wave(57,414,295,8,33,C.orange)+nucleus(340,438,.3)+ar(328,411,480,388,C.blue,3)+electron(492,386)+ar(328,417,480,440,C.orange,3)+electron(492,441,true)+lines(545,407,[tr('e⁻ ja e⁺ syntyvät.','An e⁻ and e⁺ are created.',l),tr('Ydin saa rekyylin.','The nucleus recoils.',l)],16,C.muted);
return s+tx(390,504,tr('Mekanismien yleisyys riippuu fotonien energiasta ja aineesta. Ei mittakaavassa.','Relative probabilities depend on photon energy and material. Not to scale.',l),16,C.muted,'middle');
};
function draw(f,lang='fi'){
const fn=figures[f.kind];if(!fn)throw new Error('Unknown FY8 diagram kind: '+f.kind);const id='mechanics-quantum-'+String(f.id||f.kind).replace(/[^\w-]/g,'-');
return `<svg xmlns="http://www.w3.org/2000/svg" class="mechanics-svg quantum-svg" viewBox="0 0 780 520" width="780" height="520" role="img" aria-labelledby="${id}-title ${id}-desc" style="display:block;width:100%;height:auto;max-width:100%;font-family:Inter,Arial,sans-serif;font-variant-numeric:tabular-nums"><title id="${id}-title">${esc(value(f.title,lang))}</title><desc id="${id}-desc">${esc(value(f.lead,lang))}</desc><rect width="780" height="520" fill="${C.paper}"/>${fn(lang)}</svg>`;
}
function render(lesson,course,lang='fi'){
const bank=course.figures||[],selected=(lesson.figureIds||[]).map(id=>Array.isArray(bank)?bank.find(f=>f.id===id):bank[id]).filter(Boolean);if(!selected.length)return '';
return '<div class="mechanics-gallery quantum-gallery">'+selected.map(f=>`<article class="mechanics-card" id="figure-${esc(f.id)}" data-figure-kind="${esc(f.kind)}"><header class="mechanics-card-header"><div><span class="eyebrow">${tr('NÄE · YMMÄRRÄ · YHDISTÄ','SEE · UNDERSTAND · CONNECT',lang)}</span><h3>${esc(value(f.title,lang))}</h3></div><button class="btn secondary small" data-mechanics-zoom data-mechanics-lang="${lang}" aria-label="${esc(tr('Suurenna kuva: ','Enlarge diagram: ',lang)+value(f.title,lang))}">${tr('Suurenna ↗','Enlarge ↗',lang)}</button></header><p class="mechanics-lead">${esc(value(f.lead,lang))}</p><div class="mechanics-image">${draw(f,lang)}</div>`+(f.readings?.length?`<div class="mechanics-reading"><h4>${tr('Näin luet kuvaa','Reading the diagram',lang)}</h4><ul>${f.readings.map(x=>`<li>${esc(value(x,lang))}</li>`).join('')}</ul></div>`:'')+(value(f.caution,lang)?`<aside class="mechanics-caution"><strong>${tr('Huomaa','Notice',lang)}</strong> ${esc(value(f.caution,lang))}</aside>`:'')+(f.sources?.length?`<details class="mechanics-sources"><summary>${tr('Kuvan lähteet ja rajaus','Sources and scope',lang)}</summary><p>${tr('Alkuperäinen SVG-piirros; käsitteellinen tausta:','Original SVG illustration; conceptual references:',lang)}</p><ul>${f.sources.map(x=>`<li>${esc(x.document)} · ${tr('s.','pp.',lang)} ${esc(x.pages)}</li>`).join('')}</ul></details>`:'')+'</article>').join('')+'</div>';
}
const examples=Object.freeze({
constants:{h,c,kB,e},
blackbody:{temperatures:[3000,4000,5000],wienConstant:2.897771955e-3,perWavelength:true},
photoelectric:{thresholdFrequency:5e14,workFunctionEV:h*5e14/e,stoppingMagnitude:true},
compton:{initialWavelengthPM:50,angleDegrees:90,comptonWavelengthPM:2.426,finalWavelengthPM:52.426,initialElectronAtRest:true},
hydrogen:{groundEnergyEV:-13.6,initialN:3,finalN:2,transitionEnergyEV:13.6*(1/4-1/9)},
xray:{voltage:40000,cutoffNM:h*c/(e*40000)*1e9,otherShapeSchematic:true},
binding:{data:bindingData,selectedNuclei:true},
decay:{halfLifeHours:6,decayConstantPerHour:Math.log(2)/6},
attenuation:{coefficientPerCM:.7,halfValueCM:Math.log(2)/.7,narrowBeam:true,monoenergetic:true},
dose:{absorbedEnergyJ:.002,massKG:1,absorbedDoseGY:.002,radiationWeight:1,equivalentDoseSV:.002,tissueWeight:.12,effectiveContributionSV:.00024},
fusion:{reactantA:[2,3],reactantZ:[1,1],productA:[4,1],productZ:[2,0],totalEnergyMEV:17.6,heliumEnergyMEV:3.5,neutronEnergyMEV:14.1},
annihilation:{photonEnergyKEV:511,photonCount:2,pairRestEnergyMEV:1.022},
cmb:{temperatureK:2.725,wavelengthPeakMM:2.897771955e-3/2.725*1e3,skySynthetic:true,perWavelength:true},
primordialMassFractions:{hydrogen:.75,helium:.25,traceElementsOmittedFromBars:true},
syntheticKinds:['double-slit','decay-scheme','decay-data','dark-universe','cmb']
});
return Object.freeze({draw,render,kinds:Object.freeze(Object.keys(figures)),examples});
});
