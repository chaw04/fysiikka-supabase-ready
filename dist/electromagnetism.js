/* Original bilingual FY7 figures. All apparatus is schematic; numerical curves
 * use the stated model rather than copied textbook pictures or measured data.
 * Signed force directions, surface normals and phase conventions are explicit.
 */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.FysiikkaElectromagnetism=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const C={green:'#35614d',orange:'#b86e46',blue:'#527e9a',purple:'#84709b',ink:'#2b443a',paper:'#fffef9',pale:'#edf2ea',grid:'#dce4dc',muted:'#64766b',red:'#be665e',gold:'#cead66'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr=(fi,en,l)=>l==='en'?en:fi;
const value=(s,l)=>typeof s==='string'?s:s&&(s[l]||s.fi||s.en)||'';
const num=(n,l)=>String(n).replace('.',l==='en'?'.':',');
const tx=(x,y,s,size=17,fill=C.ink,anchor='start',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const lines=(x,y,ss,size=16,fill=C.ink,anchor='start',gap=23)=>ss.map((s,i)=>tx(x,y+i*gap,s,size,fill,anchor)).join('');
const ln=(x1,y1,x2,y2,c=C.ink,w=2,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const ar=(x1,y1,x2,y2,c=C.green,w=3,head=10)=>{const dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy);if(!n)return '';const ux=dx/n,uy=dy/n,bx=x2-head*ux,by=y2-head*uy;return ln(x1,y1,bx,by,c,w)+`<path d="M${x2},${y2} L${bx-head*.45*uy},${by+head*.45*ux} L${bx+head*.45*uy},${by-head*.45*ux} Z" fill="${c}"/>`;};
const rect=(x,y,w,h,fill=C.paper,stroke=C.grid,r=10,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const cir=(x,y,r,fill=C.green,stroke='none',extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const ellipse=(x,y,rx,ry,fill='none',stroke=C.grid,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const path=(d,stroke=C.green,w=3,fill='none',extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
const title=s=>tx(390,40,s,22,C.green,'middle');
const note=ss=>lines(390,475,ss,16,C.muted,'middle',22);
const panel=(x,y,w,h,s)=>rect(x,y,w,h,C.paper,C.grid,13)+tx(x+16,y+28,s,18,C.green);
function plot({x=78,y=110,w=440,h=275,xmin=0,xmax=1,ymin=0,ymax=1,xlabel='',ylabel='',xticks=[],yticks=[],l='en'}){const X=v=>x+(v-xmin)/(xmax-xmin)*w,Y=v=>y+h-(v-ymin)/(ymax-ymin)*h;let s=rect(x,y,w,h,'#fff',C.grid,0);xticks.forEach(v=>s+=ln(X(v),y,X(v),y+h,C.grid,1)+tx(X(v),y+h+22,num(v,l),14,C.muted,'middle'));yticks.forEach(v=>s+=ln(x,Y(v),x+w,Y(v),C.grid,1)+tx(x-9,Y(v)+5,num(v,l),14,C.muted,'end'));s+=ar(x,y+h,x+w+9,y+h,C.ink,1.7,7)+ar(x,y+h,x,y-8,C.ink,1.7,7)+tx(x,y-22,ylabel,17)+tx(x+w/2,y+h+50,xlabel,17,C.ink,'middle');return{svg:s,X,Y};}
function curve(p,fn,a,b,n=120,color=C.green,w=3){return path(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return`${i?'L':'M'}${p.X(x)},${p.Y(fn(x))}`;}).join(' '),color,w);}
function wave(x1,y,x2,A=15,period=60,color=C.orange){return path(Array.from({length:121},(_,i)=>{const x=x1+(x2-x1)*i/120;return`${i?'L':'M'}${x},${y-A*Math.sin((x-x1)*2*Math.PI/period)}`;}).join(' '),color,2.5);}
function cross(x,y,color=C.blue,r=8){return cir(x,y,r,'none',color)+ln(x-r*.5,y-r*.5,x+r*.5,y+r*.5,color,1.8)+ln(x-r*.5,y+r*.5,x+r*.5,y-r*.5,color,1.8);}
function dot(x,y,color=C.blue,r=8){return cir(x,y,r,'none',color)+cir(x,y,2.5,color);}
function field(x,y,w,h,into=true,color=C.blue){let s='';for(let a=x;a<=x+w;a+=64)for(let b=y;b<=y+h;b+=60)s+=(into?cross:dot)(a,b,color,6);return s;}
function charge(x,y,sign='+'){return cir(x,y,13,sign==='+'?C.orange:C.blue)+tx(x,y+6,sign,18,C.paper,'middle');}
function resistor(x,y,w=60,h=24){return rect(x,y-h/2,w,h,C.paper,C.ink,0);}
function battery(x,y){return ln(x-8,y-19,x-8,y+19,C.ink,3)+ln(x+8,y-10,x+8,y+10,C.ink,3);}
const c=299792458,h=6.62607015e-34,kB=1.380649e-23,e=1.602176634e-19,me=9.1093837139e-31,mu0=4*Math.PI*1e-7;
const planck=(lambda,T)=>2*h*c*c/(lambda**5*Math.expm1(h*c/(lambda*kB*T)));
const figures={};
figures.rates=l=>{const p=plot({xmax:3,ymax:20,xlabel:'t (s)',ylabel:'Φ (mWb)',xticks:[0,1,2,3],yticks:[0,5,10,15,20],l});let s=title(tr('Kuvaajan kulmakerroin kertoo muutosnopeuden','Graph slope gives the rate of change',l))+p.svg+curve(p,t=>2*t*t,0,3);
s+=ln(p.X(0),p.Y(0),p.X(2),p.Y(8),C.blue,2,'6 4')+ln(p.X(1),p.Y(0),p.X(3),p.Y(16),C.orange,3)+cir(p.X(2),p.Y(8),5,C.orange);
s+=lines(558,124,['Φ/mWb = 2(t/s)²',tr('Sekantti 0–2 s','Secant over 0–2 s',l),'ΔΦ/Δt = 4 mWb/s'],17,C.blue,'start',29)+lines(558,262,[tr('Tangentti: t = 2 s','Tangent at t = 2 s',l),'dΦ/dt = 8 mWb/s'],17,C.orange,'start',29);
return s+note([tr('Mallikäyrä. Keskimääräinen ja hetkellinen muutosnopeus voivat erota.','Model curve. Average and instantaneous rates can differ.',l),tr('Induktiojännite riippuu vuon muutosnopeudesta, ei pelkästä vuon suuruudesta.','Induced EMF depends on the rate of change of flux, not flux alone.',l)]);};
figures['em-waves']=l=>{let s=title(tr('Sähkö- ja magneettikenttä kulkevat yhdessä','Electric and magnetic fields propagate together',l));
s+=ar(72,254,722,254,C.ink,2)+wave(84,254,704,91,248,C.orange)+tx(724,282,'x',18)+ar(600,111,714,111,C.green,3)+tx(655,91,'c',20,C.green,'middle');
[[146,163,true],[270,345,false],[394,163,true],[518,345,false],[642,163,true]].forEach(([x,y,out])=>s+=(out?dot:cross)(x,y,C.blue,12));
s+=ar(146,254,146,167,C.orange,3)+tx(124,206,'E',20,C.orange,'end')+tx(174,164,'B',20,C.blue);
s+=lines(76,372,[tr('⊙ B ulos sivusta','⊙ B out of the page',l),tr('⊗ B sivun sisään','⊗ B into the page',l)],18,C.blue,'start',29)+lines(425,371,['E ⟂ B, E ⟂ x, B ⟂ x','E × B → x'],20,C.green,'start',31);
return s+note([tr('Tyhjiön tasoaalto: E ja B ovat samassa vaiheessa; E/B = c.','Vacuum plane wave: E and B are in phase; E/B = c.',l),tr('Kuva on hetkellinen leikkaus. E:n ja B:n suuruudet käyttävät eri asteikkoja.','A snapshot of the wave. E and B magnitudes use different scales.',l)]);};
figures.spectrum=l=>{let s=title(tr('Sähkömagneettisen spektrin mittakaavat','Scales in the electromagnetic spectrum',l));const X=q=>64+(q+12)/16*652;
const rows=[[-12,-10,'γ',C.purple],[-10,-8,tr('Röntgen','X-rays',l),C.blue],[-8,-6.4,'UV','#8295ac'],[-6.4,-6.15,tr('Näkyvä','Visible',l),'#929b6d'],[-6.15,-3,'IR',C.orange],[-3,0,tr('Mikroaallot','Microwaves',l),C.gold],[0,4,tr('Radio','Radio',l),C.green]];
rows.forEach(([a,b,label,col],i)=>{s+=rect(X(a),200,X(b)-X(a),67,col,'none',0);if(i!==3)s+=tx((X(a)+X(b))/2,178,label,17,col,'middle');});
for(let q=-12;q<=4;q+=4)s+=ln(X(q),267,X(q),285,C.ink)+tx(X(q),310,'10'+({'-12':'⁻¹²','-8':'⁻⁸','-4':'⁻⁴','0':'⁰','4':'⁴'}[q]),17,C.muted,'middle');
s+=ln(X(-6.28),195,X(-6.28),118,C.green,1.5)+lines(X(-6.28),88,[tr('Näkyvä ≈ 400–700 nm','Visible ≈ 400–700 nm',l)],18,C.green,'middle');
s+=ar(65,355,717,355,C.ink,2)+tx(390,385,tr('Aallonpituus λ (m) kasvaa','Wavelength λ (m) increases',l),18,C.ink,'middle')+ar(715,420,65,420,C.orange,2)+tx(390,446,tr('Taajuus f ja fotonienergia kasvavat','Frequency f and photon energy increase',l),18,C.orange,'middle');
return s+note([tr('Logaritminen λ-asteikko. Lajien rajat ovat likimääräisiä ja osittain päällekkäisiä.','Logarithmic λ axis. Band boundaries are approximate and partly overlap.',l),tr('Tyhjiössä kaikille lajeille c = fλ. Aineessa etenemisnopeus voi muuttua.','In vacuum c = fλ for every band. Propagation speed can change in matter.',l)]);};
figures['thermal-spectrum']=l=>{const p=plot({xmax:3,ymax:1.1,xlabel:'λ (µm)',ylabel:tr('Bλ / suhteellinen yksikkö','Bλ / relative units',l),xticks:[0,.5,1,1.5,2,2.5,3],yticks:[0,.5,1],l});let s=title(tr('Kuuma kappale lähettää jatkuvaa lämpösäteilyä','A hot body emits a continuous thermal spectrum',l))+p.svg;const norm=planck(2.897771955e-3/5000,5000);
[3000,4000,5000].forEach((T,i)=>{const col=[C.blue,C.orange,C.green][i],pk=2.897771955e-3/T;s+=curve(p,x=>planck(x*1e-6,T)/norm,.1,3,160,col)+cir(p.X(pk*1e6),p.Y(planck(pk,T)/norm),4,col)+lines(558,135+i*90,[T+' K','λₘₐₓ ≈ '+num((pk*1e6).toFixed(3),l)+' µm'],17,col);});
return s+note([tr('Planckin laista lasketut mustan kappaleen käyrät samalla Bλ-asteikolla.','Blackbody curves calculated from Planck’s law on one Bλ scale.',l),tr('Kuumentuessa spektrin huippu siirtyy lyhyemmille aallonpituuksille ja teho kasvaa.','Heating moves the peak to shorter wavelengths and increases emitted power.',l)]);};
figures.polarisation=l=>{let s=title(tr('Polarisaatio valitsee sähkökentän suunnan','Polarisation selects an electric-field direction',l));
s+=panel(28,77,350,357,tr('Yhdensuuntaiset akselit','Parallel transmission axes',l))+panel(402,77,350,357,tr('Ristikkäiset akselit','Crossed transmission axes',l));
[0,374].forEach((off,i)=>{s+=cir(130+off,246,52,C.pale,C.green)+cir(276+off,246,52,'#e7edf2',C.blue)+ln(130+off,204,130+off,288,C.green,5);s+=i?ln(234+off,246,318+off,246,C.blue,5):ln(276+off,204,276+off,288,C.blue,5);s+=ar(191+off,246,214+off,246,C.orange,2,6)+cir(347+off,246,10,i?C.ink:C.gold)+tx(130+off,166,tr('Suodin 1','Filter 1',l),17,C.green,'middle')+tx(276+off,166,tr('Suodin 2','Filter 2',l),17,C.blue,'middle');});
s+=lines(203,366,[tr('Valittu kenttäsuunta säilyy.','Selected field direction is retained.',l),tr('Valoa läpäisee molemmat.','Light passes both filters.',l)],17,C.green,'middle',27)+lines(577,366,[tr('Yhteistä kenttäkomponenttia ei ole.','No common transmitted component.',l),tr('Ideaalisesti pimeä.','Ideally dark.',l)],17,C.blue,'middle',27);
return s+note([tr('Suodinten akselit näkyvät edestä. Polarisoimaton valo kulkee ensin suotimen 1, sitten 2 läpi.','Axes are shown from the front. Unpolarised light passes filter 1, then filter 2.',l),tr('Viivat näyttävät läpäisyakselit, pisteet valon läpäisyn. Todelliset suotimet eivät ole ideaalisia.','Lines show transmission axes; dots indicate output. Real filters are imperfect.',l)]);};
figures.colour=l=>{let s=title(tr('Valojen lisääminen ja suotimien absorptio','Adding light and absorption by filters',l))+panel(28,77,350,356,tr('RGB-valot: additiivinen','RGB light: additive',l))+panel(402,77,350,356,tr('Suotimet: subtraktiivinen','Filters: subtractive',l));
s+=rect(53,123,300,276,'#202c26','none',6)+cir(160,232,82,'#c56860')+cir(245,232,82,'#6f9e6b')+cir(202,303,82,'#618eaa');
const lens=(a,b,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),hh=Math.sqrt(82**2-d*d/4),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,p=[mx-dy/d*hh,my+dx/d*hh],q=[mx+dy/d*hh,my-dx/d*hh];return path(`M${p} A82,82 0 0 1 ${q} A82,82 0 0 1 ${p} Z`,'none',0,col);};
s+=lens([160,232],[245,232],'#ddce78')+lens([160,232],[202,303],'#c78aba')+lens([245,232],[202,303],'#7abdbb')+path('M163.06,230.89 A82,82 0 0 1 241.99,231.41 A82,82 0 0 1 202.5,302.13 A82,82 0 0 1 163.06,230.89 Z','none',0,C.paper)+tx(117,169,'R',20,C.paper)+tx(284,169,'G',20,C.paper)+tx(202,371,'B',20,C.paper,'middle')+tx(202,267,tr('valkea','white',l),14,C.ink,'middle');
s+=ar(423,218,724,218,C.gold,7)+rect(496,155,24,139,'#78a7ae',C.blue,3)+rect(613,155,24,139,'#b494b5',C.purple,3)+tx(507,134,tr('Syaani','Cyan',l),17,C.blue,'middle')+tx(625,134,tr('Magenta','Magenta',l),17,C.purple,'middle')+ar(526,218,604,218,C.blue,6)+ar(643,218,731,218,C.blue,6)+lines(425,337,[tr('Syaani absorboi punaista.','Cyan absorbs red.',l),tr('Magenta absorboi vihreää.','Magenta absorbs green.',l),tr('Yhdessä: sinistä läpi.','Together: blue transmitted.',l)],17,C.ink);
return s+note([tr('RGB-ympyrät ovat värisekoituksen periaatekuva, eivät tarkka spektrimalli.','RGB circles are a colour-mixing schematic, not an exact spectral model.',l),tr('Esineen väri riippuu sekä valaistuksesta että heijastus- tai läpäisyspektristä.','Object colour depends on illumination and its reflection or transmission spectrum.',l)]);};
figures.photometry=l=>{let s=title(tr('Valovirta ja valaistusvoimakkuus ovat eri suureita','Luminous flux and illuminance are different quantities',l));
s+=lines(100,332,[tr('Valonlähde','Light source',l),'Φᵥ (lm)'],18,C.green,'middle');
s+=path('M100,250 L350,190 L350,310 Z',C.gold,1,'#f4edda')+path('M100,250 L600,130 L600,370 Z',C.gold,1,'none');
s+=rect(341,190,18,120,'#dce6d9',C.green,0)+rect(582,130,36,240,'#e3e9f0',C.blue,0)+tx(350,169,'A',23,C.green,'middle')+tx(600,109,'4A',23,C.blue,'middle');
s+=ar(100,378,350,378,C.green,2)+tx(225,406,'r',20,C.green,'middle')+ar(100,423,600,423,C.blue,2)+tx(350,450,'2r',20,C.blue,'middle');
s+=lines(403,108,['Eᵥ = Φᵥ/A','1 lx = 1 lm/m²'],20,C.green,'middle',30)+lines(397,244,[tr('Sama valovirta leviää','The same flux spreads',l),tr('nelinkertaiselle alalle.','over four times the area.',l),'Eᵥ(2r) = Eᵥ(r)/4'],17,C.ink);
return s+cir(100,250,28,C.gold)+note([tr('Pistemäinen, isotrooppinen lähde ja pintaa vastaan kohtisuora valo: Eᵥ ∝ 1/r².','Isotropic point source and normal incidence: Eᵥ ∝ 1/r².',l),tr('Lumen ja luksi painottavat silmän herkkyyttä. Wattimäärä yksin ei kerro kirkkautta.','Lumens and lux weight visual sensitivity. Watts alone do not specify brightness.',l)]);};
figures['reflection-refraction']=l=>{let s=title(tr('Heijastus ja taittuminen mitataan normaalista','Reflection and refraction angles use the normal',l));const x=360,y=252;
s+=rect(48,y,684,180,'#e3edf1','none',0)+ln(48,y,732,y,C.blue,2)+ln(x,82,x,430,C.muted,1.5,'6 5')+tx(385,91,tr('Normaali','Normal',l),17,C.muted);
s+=ar(174,66,x,y,C.orange,3)+ar(x,y,546,66,C.orange,3)+ar(x,y,460.1,411.1,C.green,3)+tx(158,141,tr('Tuleva säde','Incident ray',l),17,C.orange,'middle')+tx(585,141,tr('Heijastunut','Reflected',l),17,C.orange,'middle')+tx(535,397,tr('Taittunut','Refracted',l),17,C.green,'middle');
s+=path('M318,210 A59,59 0 0 1 360,193',C.orange,2)+path('M360,193 A59,59 0 0 1 402,210',C.orange,2)+path('M360,311 A59,59 0 0 0 394,300',C.green,2)+tx(325,180,'45°',18,C.orange,'middle')+tx(400,180,'45°',18,C.orange,'middle')+tx(391,340,'≈ 32°',18,C.green,'middle');
s+=lines(73,202,['n₁ = 1,00'.replace(',',l==='en'?'.':',')],18,C.blue)+lines(73,352,['n₂ = 1,33'.replace(',',l==='en'?'.':',')],18,C.green)+tx(139,222,'n₁',19,C.blue)+tx(139,280,'n₂',19,C.green);
return s+note([tr('Snellin laki: n₁ sinα = n₂ sinβ. Esimerkin säteet on piirretty kulmien mukaan.','Snell’s law: n₁ sinα = n₂ sinβ. Rays follow the example angles.',l),tr('Taajuus säilyy rajapinnassa; nopeus ja aallonpituus muuttuvat.','Frequency stays unchanged at the boundary; speed and wavelength change.',l)]);};
figures.dispersion=l=>{let s=title(tr('Dispersiossa taitekerroin riippuu aallonpituudesta','Dispersion makes refractive index wavelength-dependent',l));
s+=path('M325,130 L420,390 L230,390 Z',C.blue,2,'#e4edf0');
const a=Math.atan(95/260),entryX=230+120*95/260,entryY=270;
s+=ar(48,entryY,entryX,entryY,C.ink,6)+tx(136,240,tr('Valkoinen valo','White light',l),18,C.ink,'middle');
[1.5,1.6].forEach((n,i)=>{const inside=a-Math.asin(Math.sin(a)/n),m=260/95,xe=(entryY-entryX*Math.tan(inside)-130+325*m)/(m-Math.tan(inside)),ye=entryY+(xe-entryX)*Math.tan(inside),out=Math.asin(n*Math.sin(inside+a))-a,col=i?C.purple:C.red,xend=660,yend=ye+(xend-xe)*Math.tan(out);s+=path(`M${entryX},${entryY} L${xe},${ye} L${xend},${yend}`,col,3)+ar(xend-18,yend-18*Math.tan(out),xend,yend,col,3);});
s+=tx(672,365,tr('Punainen','Red',l),17,C.red,'end')+tx(672,450,tr('Violetti','Violet',l),17,C.purple,'end')+lines(477,120,[tr('Tavallinen lasi näkyvällä alueella:','Ordinary glass in the visible:',l),'nᵥᵢₒₗ > nᵣₑd','v = c/n'],17,C.blue,'start',31)+tx(313,432,tr('Prisma: kulmaeroa on korostettu','Prism: separation emphasised',l),17,C.muted,'middle');
return s+note([tr('Violetti valo taittuu tavallisesti punaista enemmän; poikkeaman suunta riippuu geometriasta.','Violet usually refracts more than red; deflection also depends on geometry.',l),tr('Tyhjiössä molemmat värit etenevät samalla nopeudella c.','Both colours travel at the same speed c in vacuum.',l)]);};
figures['total-reflection']=l=>{let s=title(tr('Kokonaisheijastus vaatii suuremman taitekertoimen puolen','Total reflection requires incidence from higher index',l));
s+=rect(42,242,696,191,'#dfeaf0','none',0)+ln(42,242,738,242,C.blue,2)+tx(63,225,'n₂ = 1',18,C.blue)+tx(63,276,'n₁ = 1,50'.replace(',',l==='en'?'.':','),18,C.green);
const xs=[208,441,660],alpha=[30,Math.asin(1/1.5)*180/Math.PI,60];xs.forEach((x,i)=>{const a=alpha[i]*Math.PI/180,dx=96*Math.sin(a),dy=96*Math.cos(a);s+=ln(x,117,x,418,C.muted,1,'5 4')+ar(x-dx,242+dy,x,242,C.orange,3)+ar(x,242,x+dx,242+dy,C.orange,2);if(i===0){const b=Math.asin(1.5*Math.sin(a));s+=ar(x,242,x+136*Math.sin(b),242-136*Math.cos(b),C.green,3);}if(i===1)s+=ar(x,242,x+153,242,C.green,3);s+=tx(x,104,i===0?'α < αc':i===1?'α = αc':'α > αc',18,C.green,'middle');});
s+=tx(392,398,'αc = arcsin(n₂/n₁) ≈ 41,8°'.replace(',',l==='en'?'.':','),20,C.green,'middle');
return s+note([tr('Vasemmalla osa valosta taittuu; rajakulmassa taittunut säde kulkee pintaa pitkin.','Left: some light refracts. At the critical angle the ray runs along the interface.',l),tr('Oikealla ei ole etenevää taittunutta sädettä; pinnan lähellä voi olla evanesentti kenttä.','Right: no propagating refracted ray; an evanescent field can exist near the surface.',l)]);};
figures.interference=l=>{let s=title(tr('Superpositio voi vahvistaa tai kumota kenttiä','Superposition can reinforce or cancel fields',l));
s+=panel(28,76,350,359,tr('Sama vaihe','Same phase',l))+panel(402,76,350,359,tr('Vastakkaiset vaiheet','Opposite phase',l));
[62,436].forEach(x=>{s+=ln(x,214,x+280,214,C.grid,1)+ln(x,363,x+280,363,C.grid,1);});
s+=wave(62,214,342,22,112,C.orange)+wave(62,214,342,22,112,C.blue)+wave(62,363,342,44,112,C.green)+tx(202,294,'E = E₁ + E₂ = 2E₀',18,C.green,'middle');
s+=wave(436,214,716,22,112,C.orange)+wave(436,214,716,-22,112,C.blue)+ln(436,363,716,363,C.green,3)+tx(576,294,'E = E₁ + E₂ = 0',18,C.green,'middle');
return s+note([tr('Samat amplitudit ja sama polarisaatio. Kentät summautuvat, eivät intensiteetit suoraan.','Equal amplitudes and polarisation. Fields add; intensities do not simply add.',l),tr('Pysyvä kuvio tarvitsee vakaan vaihe-eron. Energia jakautuu valoisiin ja pimeisiin kohtiin.','A stable pattern needs a stable phase difference. Energy is spatially redistributed.',l)]);};
figures['double-slit']=l=>{let s=title(tr('Kaksoisraon kulkumatkaero määrää kirkkaat kohdat','Double-slit path difference sets bright fringes',l));
s+=ln(183,94,183,205,C.ink,7)+ln(183,227,183,282,C.ink,7)+ln(183,304,183,415,C.ink,7)+tx(148,222,'S₁',18,C.ink,'end')+tx(148,301,'S₂',18,C.ink,'end')+ar(117,294,117,216,C.blue,2)+tx(101,260,'d',19,C.blue,'end');
s+=ln(587,85,587,418,C.ink,4)+cir(587,160,5,C.orange)+tx(602,158,'P',19,C.orange)+ln(183,216,587,160,C.orange,2)+ln(183,293,587,160,C.green,2)+ln(183,254,587,254,C.muted,1.5,'5 4');
s+=ar(183,384,587,384,C.blue,2)+tx(385,412,'L',19,C.blue,'middle')+ar(618,254,618,160,C.purple,2)+tx(639,215,'x',19,C.purple)+lines(264,98,['Δs ≈ d sinα','Δs = kλ'],19,C.green,'start',30);
s+=path('M256,254 A73,73 0 0 0 254,239',C.muted,2)+tx(273,239,'α',18,C.muted)+lines(318,326,['x ≈ kλL/d',tr('(pieni kulma)','(small angle)',l)],18,C.blue);
return s+note([tr('Kaavio ei ole mittakaavassa. d ≪ L: molempien säteiden suunta on likimain α.','Not to scale. For d ≪ L both rays are approximately at angle α.',l),tr('Tarkka x = L tanα; pieni kulma tarvitaan vain x ≈ kλL/d -muotoon.','Exactly x = L tanα; a small angle is needed for x ≈ kλL/d.',l)]);};
figures.grating=l=>{let s=title(tr('Hila: sallitut kertaluvut määräytyvät raonvälistä','Grating: slit spacing limits the possible orders',l));
s+=ln(210,94,210,416,C.ink,6);for(let j=0;j<8;j++)s+=ln(200,117+j*39,220,117+j*39,C.paper,10);
const dy=250*Math.tan(Math.asin(.42));
s+=ar(61,254,197,254,C.orange,4)+tx(124,226,'λ = 700 nm',18,C.orange,'middle')+ar(222,254,492,254,C.green,3)+ar(222,254,472,254-dy,C.orange,3)+ar(222,254,472,254+dy,C.orange,3)+tx(492,238,'k = 0',18,C.green,'end')+tx(473,116,'k = +1',18,C.orange,'end')+tx(473,402,'k = −1',18,C.orange,'end');
s+=path('M298,254 A76,76 0 0 0 291,222',C.muted,2)+tx(319,214,'α ≈ 24,8°'.replace(',',l==='en'?'.':','),18,C.orange)+lines(61,327,['600 '+tr('viivaa/mm','lines/mm',l),'d = 1/600 mm','≈ '+num(1.667,l)+' µm'],17,C.blue)+lines(551,152,['d sinα = kλ','|kλ/d| ≤ 1','kₘₐₓ = 2'],19,C.green,'start',39);
return s+note([tr('Tässä k = ±2 on myös mahdollinen, mutta sen säteitä ei ole piirretty.','Here k = ±2 also exists, but those rays are omitted.',l),tr('Hilan päämaksimit ovat kapeita; d on rakojen keskikohtien etäisyys, ei raon leveys.','Principal maxima are narrow; d is centre spacing, not slit width.',l)]);};
figures.magnets=l=>{let s=title(tr('Magneettiset kenttäviivat muodostavat suljettuja silmukoita','Magnetic field lines form closed loops',l));
s+=rect(238,220,152,75,C.orange,'none',0)+rect(390,220,152,75,C.blue,'none',0)+tx(314,266,'N',27,C.paper,'middle')+tx(466,266,'S',27,C.paper,'middle');
[0,1,2].forEach(i=>{const top=155-i*41,bot=360+i*29,side=90+i*46;s+=path(`M260,220 C${260-side},${top} ${520+side},${top} 520,220`,C.green,2)+ar(378,top+12,415,top+12,C.green,2,7)+path(`M260,295 C${260-side},${bot} ${520+side},${bot} 520,295`,C.green,2)+ar(378,bot-12,415,bot-12,C.green,2,7);});
s+=ar(494,282,284,282,C.paper,2,8)+tx(390,321,tr('Magneetin sisällä S → N','Inside the magnet S → N',l),17,C.green,'middle')+lines(66,95,[tr('Ulkopuolella N → S','Outside N → S',l)],18,C.green);
return s+note([tr('Kenttäviivan tangentti kertoo B:n suunnan; viivojen tiheys on laadullinen.','The tangent gives B’s direction; line density is qualitative.',l),tr('Erillisiä magneettisia monopoleja ei ole havaittu. Katkaisu tuottaa uusia N–S-pareja.','No isolated magnetic monopoles have been observed. Cutting makes new N–S pairs.',l)]);};
figures['earth-field']=l=>{let s=title(tr('Maan kenttä ja maantieteellisten napojen ero','Earth’s field and the geographic poles',l));
s+=cir(245,260,113,'#e6edf0',C.blue)+path('M189,182 Q163,227 198,258 Q165,280 202,321 L232,326 L264,362 Q290,312 274,285 L292,249 L264,219 L241,185 Z',C.green,1,'#c5d5c2');
s+=ln(245,84,245,421,C.muted,1.5,'5 4')+tx(245,77,tr('Maantieteellinen pohjoinen','Geographic north',l),18,C.ink,'middle')+tx(245,447,tr('Maantieteellinen etelä','Geographic south',l),18,C.ink,'middle');
[150,170,190].forEach(dx=>{s+=path(`M242,372 C${245-dx*1.5},410 ${245-dx*1.5},101 242,147`,C.green,2)+path(`M248,372 C${245+dx*1.5},410 ${245+dx*1.5},101 248,147`,C.green,2);});
s+=ar(76,286,76,231,C.green,3)+ar(414,286,414,231,C.green,3)+ar(245,132,245,168,C.green,3)+lines(518,142,[tr('Pohjoisella napaseudulla','Near geographic north',l),tr('B suuntautuu maahan.','B points into Earth.',l),tr('Magneettinen S-luonne','Magnetic south polarity',l)],17,C.green,'start',28)+lines(518,315,[tr('Kenttä on likimain dipoli.','Approximately dipolar.',l),tr('Akselit eivät ole samat.','Axes are not identical.',l)],17,C.muted);
return s+note([tr('Dipolimalli on yksinkertaistus; kenttä ja magneettisten napojen paikat muuttuvat.','The dipole model is approximate; field and magnetic-pole positions vary.',l),tr('Kompassin N-pää osoittaa paikallisen vaakasuuntaisen B-komponentin suuntaan.','The compass N end aligns with the local horizontal component of B.',l)]);};
figures.flux=l=>{let s=title(tr('Magneettivuossa kulma mitataan pinnan normaalista','Magnetic flux uses the angle to the surface normal',l));
s+=path('M146,310 L358,378 L522,236 L310,168 Z',C.blue,2,'#e4edf0')+ar(335,272,335,98,C.green,3)+tx(350,102,'n̂',22,C.green)+tx(445,344,'A',23,C.blue);
[161,273,385,497].forEach(x=>s+=ar(x,391,x+105,131,C.orange,2));
s+=path('M335,178 A94,94 0 0 1 370,185',C.muted,2)+tx(361,161,'α',21,C.muted)+lines(549,160,['Φ = BA cosα','α = 0° → Φ = BA','α = 90° → Φ = 0'],18,C.green,'start',41)+tx(547,323,'B',23,C.orange);
return s+note([tr('Homogeeninen B ja tasainen pinta. Pinta-alan suunnan valinta määrää vuon etumerkin.','Uniform B and a plane surface. The chosen normal determines the sign of flux.',l),tr('Pinnan kanssa mitatulle kulmalle β = 90° − α saadaan Φ = BA sinβ.','If β is measured from the plane, β = 90° − α and Φ = BA sinβ.',l)]);};
figures['wire-field']=l=>{let s=title(tr('Suoran virtajohtimen kenttä kiertää johtimen ympäri','A straight current produces a circulating magnetic field',l));
s+=dot(245,260,C.orange,19)+tx(245,232,'I',22,C.orange,'middle');
[60,106,153].forEach(r=>s+=cir(245,260,r,'none',C.blue)+ar(245+r,272,245+r,240,C.blue,2.5,8));
s+=ar(245,260,398,260,C.green,2)+tx(321,285,'r',20,C.green,'middle')+lines(460,139,[tr('Virta ulos sivusta ⊙','Current out of page ⊙',l),tr('B vastapäivään','B counterclockwise',l),'B = μ₀I/(2πr)'],20,C.ink,'start',39)+lines(460,298,['I = 5 A, r = 2 cm','B ≈ 50 µT'],19,C.blue,'start',34);
return s+note([tr('Oikean käden peukalo osoittaa virran I suuntaan, koukistetut sormet B:n suuntaan.','Right thumb points with I; curled fingers give B’s direction.',l),tr('Pitkä ohut johdin ilmassa. μ₀ ≈ 4π·10⁻⁷ H/m on tässä lukioapproksimaatio.','Long thin wire in air. Here μ₀ ≈ 4π·10⁻⁷ H/m is a classroom approximation.',l)]);};
figures.coils=l=>{let s=title(tr('Silmukan ja solenoidin kentät summautuvat','Loop and solenoid fields add',l))+panel(28,77,350,357,tr('Virtasilmukka','Current loop',l))+panel(402,77,350,357,tr('Pitkä solenoidi','Long solenoid',l));
s+=cir(203,253,99,'none',C.orange)+ar(302,266,302,236,C.orange,3)+dot(203,253,C.blue,15)+tx(203,211,'B',20,C.blue,'middle')+tx(203,398,'B = μ₀I/(2r)',19,C.blue,'middle')+tx(203,122,tr('I vastapäivään','I counterclockwise',l),17,C.orange,'middle');
for(let i=0;i<10;i++)s+=ellipse(462+i*25,254,14,74,'none',C.orange,'stroke-width="2.5"');
s+=ar(449,254,716,254,C.blue,3)+tx(577,215,'B',22,C.blue,'middle')+tx(448,350,'S',22,C.blue,'middle')+tx(713,350,'N',22,C.orange,'middle')+tx(577,398,'B ≈ μ₀(N/ℓ)I',19,C.blue,'middle');
s+=dot(695,180,C.orange,7)+cross(695,328,C.orange,7);
return s+note([tr('Silmukan keskipisteessä B on tason normaalia pitkin. Saman suuntaiset kierrokset vahvistavat B:tä.','At a loop’s centre B follows its normal. Aligned turns reinforce B.',l),tr('Pitkän ilmasydämisen solenoidin sisäkenttä on likimain homogeeninen. Päissä on reunakenttä.','A long air-core solenoid has an approximately uniform interior field, with end effects.',l)]);};
figures['magnetic-force']=l=>{let s=title(tr('Varauksen etumerkki kääntää magneettisen voiman','The charge sign reverses magnetic force',l))+panel(28,77,350,357,'Q > 0')+panel(402,77,350,357,'Q < 0');
[203,577].forEach((x,i)=>{s+=field(x-125,154,250,210,true)+charge(x,265,i?'−':'+')+ar(x+18,265,x+109,265,C.orange,3)+tx(x+95,292,'v',20,C.orange)+ar(x,i?283:247,x,i?369:161,C.green,4)+tx(x+17,i?360:177,'Fₘ',21,C.green);});
s+=tx(390,447,'Fₘ = |Q|vB sinα',22,C.green,'middle');
return s+note([tr('Molemmissa v oikealle ja B sivun sisään. Positiiviselle Q:lle v × B osoittaa ylöspäin.','Both: v right and B into the page. For positive Q, v × B points upward.',l),tr('Fₘ on kohtisuorassa nopeutta vastaan. Negatiiviselle varaukselle suunta on vastakkainen.','Fₘ is perpendicular to v. For a negative charge reverse the direction.',l)]);};
figures['charged-motion']=l=>{let s=title(tr('Magneettikenttä muuttaa suuntaa, ei vauhtia','A magnetic field changes direction, not speed',l));
s+=field(71,116,365,300,true)+cir(281,263,116,'none',C.orange)+charge(281,379,'+')+ar(299,379,391,379,C.orange,3)+tx(395,385,'v',20,C.orange)+ar(281,362,281,279,C.green,3)+tx(298,316,'Fₘ',20,C.green)+cir(281,263,4,C.ink)+ar(281,263,390,263,C.blue,2)+tx(337,245,'r',20,C.blue);
s+=ar(397,276,397,242,C.orange,3)+lines(483,143,['v ⟂ B','|Q|vB = mv²/r','r = mv/(|Q|B)','T = 2πm/(|Q|B)'],20,C.green,'start',42)+lines(483,340,[tr('Magneettinen työ: 0','Magnetic work: 0',l),'Eₖ = '+tr('vakio','constant',l)],18,C.muted,'start',31);
return s+note([tr('Epärelativistinen ympyräliike homogeenisessa B-kentässä ilman muita voimia.','Nonrelativistic circular motion in uniform B, with no other forces.',l),tr('Nopeuden B:n suuntainen komponentti tekee radasta kierteen; se ei muuta ympyräsädettä.','A velocity component along B makes a helix; use v⊥ for its radius.',l)]);};
figures['electric-motion']=l=>{let s=title(tr('Sähkökenttä tekee työtä ja voi kaareuttaa radan','An electric field does work and can bend a trajectory',l));
s+=rect(104,118,519,15,C.orange,'none',0)+rect(104,386,519,15,C.blue,'none',0)+tx(363,103,'+ + + + + + +',23,C.orange,'middle')+tx(363,432,'− − − − − − −',23,C.blue,'middle');
[162,272,382,492,602].forEach(x=>s+=ar(x,153,x,366,C.muted,1.7));
s+=path('M72,211 Q320,211 559,350',C.green,3)+charge(336,250,'+')+ar(352,250,433,279,C.orange,3)+ar(336,269,336,340,C.green,3)+tx(350,324,'F = QE',20,C.green)+tx(445,279,'v',20,C.orange)+ar(64,211,124,211,C.orange,3)+tx(62,189,'v₀',20,C.orange)+tx(650,260,'E',22,C.muted);
s+=lines(460,158,['a = QE/m','ΔEₖ = QU'],20,C.green,'start',34);
return s+note([tr('Positiivinen hiukkanen ja alaspäin suuntautuva E; kenttään tullaan vaakasuoraan.','Positive particle in downward E, entering horizontally.',l),tr('Tasainen kiihtyvyys tekee radasta paraabelin. U tarkoittaa tässä kiihdyttävää potentiaalieroa.','Constant acceleration gives a parabola. U here is an accelerating potential drop.',l)]);};
figures.selectors=l=>{let s=title(tr('Nopeussuodattimessa sähköinen ja magneettinen voima kumoutuvat','A velocity selector balances electric and magnetic forces',l));
s+=rect(91,127,397,12,C.orange,'none',0)+rect(91,378,397,12,C.blue,'none',0)+field(126,177,320,150,true)+charge(278,258,'+')+ar(297,258,417,258,C.orange,3)+tx(425,263,'v',20,C.orange)+ar(278,240,278,161,C.green,3)+ar(278,277,278,358,C.purple,3)+tx(297,179,'Fₘ',20,C.green)+tx(297,348,'Fₑ',20,C.purple);
s+=ar(107,161,107,354,C.muted,2)+tx(80,260,'E',20,C.muted,'end')+lines(528,160,['|Q|E = |Q|vB','v = E/B'],21,C.green,'start',43)+lines(528,299,[tr('E ⟂ B ⟂ v','E ⟂ B ⟂ v',l),tr('vain tämä v suoraan','only this v is straight',l)],17,C.muted,'start',29);
return s+note([tr('Valittu v ei riipu massasta eikä |Q|:sta. Myös negatiiviselle varaukselle voimat kumoutuvat.','Selected v is independent of m and |Q|. The forces also balance for a negative charge.',l),tr('Massaspektrometrin seuraavassa B-alueessa r = mv/(|Q|B) erottaa massa/varaus-suhteita.','A following B region separates mass/charge ratios through r = mv/(|Q|B).',l)]);};
figures.cyclotron=l=>{let s=title(tr('Syklotronissa sähkökenttä lisää hiukkasen energiaa','In a cyclotron the electric field adds particle energy',l));
s+=path('M309,109 A145,145 0 0 0 309,399 Z',C.blue,2,'#e4edf0')+path('M335,109 A145,145 0 0 1 335,399 Z',C.blue,2,'#e4edf0')+field(199,153,240,200,true);
// Equal kinetic-energy increments in successive gaps give radii proportional to sqrt(n).
let d='M309,254 L335,254',y=254;
for(let n=1;n<=10;n++){const r=35*Math.sqrt(n),right=n%2===1,x=right?335:309,ny=y+(right?-2:2)*r;d+=` A${r},${r} 0 0 0 ${x},${ny}`;y=ny;if(n<10)d+=` L${right?309:335},${y}`;}
s+=path(d,C.orange,3)+ar(309,y,335,y,C.orange,3)+charge(322,254,'+');
s+=ln(309,399,309,428,C.ink,2)+ln(335,399,335,428,C.ink,2)+cir(322,440,18,C.paper,C.ink)+wave(309,440,335,5,26,C.ink)+lines(521,151,[tr('D-elektrodit','D electrodes',l),tr('B kaartaa radan.','B bends the path.',l),tr('E kiihdyttää raossa.','E accelerates in the gap.',l)],18,C.blue,'start',32)+lines(521,302,['f = |Q|B/(2πm)',tr('Säde kasvaa v:n mukana.','Radius grows with v.',l)],18,C.green,'start',32);
return s+note([tr('Kuvassa kymmenen puolikierrosta; rata jatkuu. B osoittaa sivun sisään.','Ten semicircles are shown; motion continues. B points into the page.',l),tr('Jännitteen napaisuus vaihtuu puolen kierroksen välein. B yksin ei lisää liike-energiaa.','Voltage polarity reverses each half-turn. B alone cannot increase kinetic energy.',l)]);};
figures['wire-force']=l=>{let s=title(tr('Virtajohtimen voima tulee liikkuvien varausten voimista','The force on a wire comes from forces on moving charges',l));
s+=field(102,122,560,270,true)+rect(121,250,531,17,C.orange,'none',0)+ar(181,258,337,258,C.paper,3)+tx(256,295,'I',22,C.orange,'middle')+ar(387,240,387,139,C.green,4)+tx(408,158,'Fₘ',23,C.green);
s+=ar(134,360,640,360,C.blue,2)+tx(387,390,'ℓ',22,C.blue,'middle')+lines(522,115,['Fₘ = BIℓ sinα','α = 90°'],20,C.green,'start',34)+tx(107,108,tr('B sivun sisään','B into page',l),18,C.blue);
return s+note([tr('Tavanomainen virta I oikealle ja B sivun sisään antavat johtimelle ylöspäin suuntautuvan voiman.','Conventional I right and B into the page give an upward wire force.',l),tr('ℓ on homogeenisessa kentässä olevan suoran johdinosan pituus. Elektronien liike on I:lle vastakkainen.','ℓ is the straight length inside uniform B. Electron drift opposes I.',l)]);};
figures['parallel-wires']=l=>{let s=title(tr('Rinnakkaisvirrat vetävät puoleensa tai hylkivät','Parallel currents attract or repel',l))+panel(28,77,350,357,tr('Samat suunnat: vetovoima','Same directions: attraction',l))+panel(402,77,350,357,tr('Vastakkaiset: hylkiminen','Opposite: repulsion',l));
[[118,285,1],[492,659,-1]].forEach(([a,b,k])=>{s+=ln(a,153,a,372,C.orange,9)+ln(b,153,b,372,C.orange,9)+ar(a,329,a,194,C.paper,3)+ar(b,k===1?329:194,b,k===1?194:329,C.paper,3)+ar(a+17,264,a+(k===1?70:-62),264,C.green,3)+ar(b-17,264,b+(k===1?-70:62),264,C.green,3);s+=tx(a,137,'I₁',20,C.orange,'middle')+tx(b,137,'I₂',20,C.orange,'middle');});
s+=tx(390,448,'F/ℓ = μ₀I₁I₂/(2πr)',22,C.green,'middle');
return s+note([tr('Kunkin johtimen voima johtuu toisen johtimen B-kentästä; voimat ovat yhtä suuret ja vastakkaiset.','Each force is due to the other wire’s B; forces are equal and opposite.',l),tr('Pitkät ohuet rinnakkaiset johtimet ilmassa. r on johtimien keskikohtien etäisyys.','Long thin parallel wires in air; r is their centre-to-centre spacing.',l)]);};
figures.torque=l=>{let s=title(tr('Virtasilmukkaan kohdistuu vääntävä voimapari','A current loop experiences a turning couple',l));
s+=tx(260,93,tr('Silmukka reunasta katsottuna','Loop viewed edge-on',l),19,C.muted,'middle');
[159,260,361].forEach(y=>s+=ar(66,y,499,y,C.blue,1.6));s+=tx(520,265,'B',25,C.blue);
s+=ln(191,260,426,260,C.orange,6)+dot(191,260,C.orange,17)+cross(426,260,C.orange,17)+ar(191,239,191,128,C.green,4)+ar(426,281,426,397,C.green,4)+tx(168,136,'F',23,C.green,'end')+tx(451,395,'F',23,C.green);
s+=ar(309,244,309,136,C.purple,3)+tx(324,139,'n̂',22,C.purple)+path('M309,213 L355,213 L355,260',C.muted,1.7)+path('M366,302 Q389,351 350,383',C.green,3)+ar(358,378,341,388,C.green,3);
s+=lines(558,120,['M = NIAB sinα','α = ∠(n̂, B)','α = 90°'],18,C.green,'start',34)+lines(557,322,['⊙ I '+tr('ulos sivusta','out of page',l),'⊗ I '+tr('sivun sisään','into page',l)],17,C.orange,'start',31);
return s+note([tr('Vastakkaiset voimat muodostavat voimaparin; homogeenisessa B:ssä kokonaisvoima on nolla.','The opposing forces form a couple; in uniform B their net force is zero.',l),tr('Tasavirtamoottorin kommutaattori vaihtaa virran suunnan, jotta kierto voi jatkua.','A DC motor’s commutator reverses current to sustain rotation.',l)]);};
figures['motional-emf']=l=>{let s=title(tr('Liikkuvan tangon varaukset erottuvat kentässä','A moving rod separates charges in the field',l));
s+=field(122,151,370,210,true)+ln(118,170,502,170,C.ink,3)+ln(118,363,502,363,C.ink,3)+ln(118,170,118,239,C.ink,3)+ln(118,298,118,363,C.ink,3)+resistor(106,269,24,59)+ln(451,170,451,363,C.orange,12);
s+=tx(451,150,'+',25,C.orange,'middle')+tx(451,399,'−',25,C.blue,'middle')+ar(469,264,560,264,C.orange,4)+tx(541,246,'v',21,C.orange)+ar(451,322,451,208,C.paper,3)+tx(474,210,'I',20,C.orange)+ar(258,170,193,170,C.green,3)+ar(387,363,432,363,C.green,3)+ar(451,292,376,292,C.purple,3)+tx(383,320,'Fₘ',20,C.purple)+ar(551,358,551,179,C.blue,2)+tx(567,329,'ℓ',20,C.blue);
s+=lines(589,141,['e = Bℓv','I = e/R'],20,C.green,'start',39)+tx(91,275,'R',20,C.ink,'end');
return s+note([tr('v oikealle, B sisään sivusta: positiiviset varaukset siirtyvät ylös; I kiertää vastapäivään.','v right, B into page: positive charges move up; current is counterclockwise.',l),tr('Magneettinen jarrutus vastustaa liikettä. Ulkoinen työ muuttuu esimerkiksi vastuksen lämmöksi.','Magnetic drag opposes motion. External work can become resistor heat.',l)]);};
figures.faraday=l=>{const a=plot({y:104,h:115,xmax:3,ymax:2.5,xlabel:'',ylabel:'Φ (mWb)',xticks:[0,1,2,3],yticks:[0,1,2],l});let s=title(tr('Faradayn laki yhdistää vuon kulmakertoimen jännitteeseen','Faraday’s law links flux slope and induced EMF',l))+a.svg;
s+=path(`M${a.X(0)},${a.Y(0)} L${a.X(1)},${a.Y(2)} L${a.X(2)},${a.Y(2)} L${a.X(3)},${a.Y(0)}`,C.green,3);
const b=plot({y:288,h:107,xmax:3,ymin:-50,ymax:50,xlabel:'t (s)',ylabel:'e (mV)',xticks:[0,1,2,3],yticks:[-40,0,40],l});s+=b.svg;
s+=path(`M${b.X(0)},${b.Y(-40)} L${b.X(1)},${b.Y(-40)} M${b.X(1)},${b.Y(0)} L${b.X(2)},${b.Y(0)} M${b.X(2)},${b.Y(40)} L${b.X(3)},${b.Y(40)}`,C.orange,3)+lines(562,126,['N = 20','e = −N dΦ/dt'],20,C.green,'start',40)+lines(562,302,[tr('Kasvava Φ → e < 0','Increasing Φ → e < 0',l),tr('Vakio Φ → e = 0','Constant Φ → e = 0',l),tr('Pienenevä Φ → e > 0','Decreasing Φ → e > 0',l)],17,C.orange,'start',32);
return s+note([tr('Φ on yhden kierroksen vuo. N kerrotaan vain kerran. Etumerkki käyttää samaa normaalisopimusta.','Φ is flux per turn; include N only once. The signs use one normal convention.',l),tr('Ideaalisen murtoviivan kulmissa derivaatta ei ole määritelty.','The idealised corners have no unique derivative.',l)]);};
figures.lenz=l=>{let s=title(tr('Induktiovirta vastustaa magneettivuon muutosta','Induced current opposes a change of magnetic flux',l))+panel(28,76,350,358,tr('N-napa lähestyy','N pole approaches',l))+panel(402,76,350,358,tr('N-napa loittonee','N pole recedes',l));
[0,374].forEach((off,i)=>{s+=rect(57+off,210,74,72,C.blue,'none',0)+rect(131+off,210,74,72,C.orange,'none',0)+tx(93+off,255,'S',23,C.paper,'middle')+tx(167+off,255,'N',23,C.paper,'middle')+ellipse(294+off,246,21,99,'none',C.orange,'stroke-width="4"');s+=i?ar(186+off,156,108+off,156,C.ink,3):ar(108+off,156,186+off,156,C.ink,3);s+=i?ar(249+off,246,338+off,246,C.green,3):ar(338+off,246,249+off,246,C.green,3);s+=tx(294+off,375,i?'S':'N',25,i?C.blue:C.orange,'middle')+tx(294+off,404,tr('kelan lähin pää','near end of coil',l),15,C.muted,'middle');});
s+=tx(390,449,tr('Vihreä nuoli: kelan synnyttämä B','Green arrow: B produced by the coil',l),18,C.green,'middle');
return s+note([tr('Lähestyminen kasvattaa oikealle suuntautuvaa ulkoista vuota: kelan B osoittaa vasemmalle.','Approach increases rightward external flux: coil B points left.',l),tr('Loittoneminen pienentää ulkoista vuota: kelan B osoittaa oikealle.','Recession decreases external flux: coil B points right.',l)]);};
figures.generator=l=>{let s=title(tr('Pyörivä kela muuttaa mekaanista energiaa sähköiseksi','A rotating coil converts mechanical energy to electrical energy',l));
const p=plot({x:82,y:128,w:418,h:267,xmax:1,ymin:-1.15,ymax:1.15,xlabel:'t / T',ylabel:tr('Suhteellinen arvo','Relative value',l),xticks:[0,.25,.5,.75,1],yticks:[-1,0,1],l});s+=p.svg+curve(p,t=>Math.cos(2*Math.PI*t),0,1,180,C.blue)+curve(p,t=>Math.sin(2*Math.PI*t),0,1,180,C.orange);
s+=lines(549,128,['Φ = BA cosωt','e = NABω sinωt'],18,C.green,'start',40)+ln(551,246,594,246,C.blue,3)+tx(608,252,'Φ / Φ₀',18,C.blue)+ln(551,294,594,294,C.orange,3)+tx(608,300,'e / e₀',18,C.orange)+lines(550,358,['e₀ = NABω','ω = 2πf'],18,C.ink,'start',33);
return s+note([tr('Ajan nollakohta: pinnan normaali B:n suuntainen ja vuo suurimmillaan. Silloin e = 0.','At t = 0 the surface normal aligns with B, so flux is maximal and e = 0.',l),tr('Vakio pyörimisnopeus ja homogeeninen B. Käyrät on skaalattu omilla amplitudillaan.','Constant rotation and uniform B. Each curve is scaled by its own amplitude.',l)]);};
figures.ac=l=>{const p=plot({xmax:40,ymin:-350,ymax:350,xlabel:'t (ms)',ylabel:'u (V)',xticks:[0,10,20,30,40],yticks:[-325,0,230,325],l});let s=title(tr('Tehollinen jännite kuvaa vastuksen lämpövaikutusta','RMS voltage describes a resistor’s heating effect',l))+p.svg+curve(p,t=>230*Math.SQRT2*Math.sin(2*Math.PI*50*t/1000),0,40,220,C.orange);
s+=ln(p.X(0),p.Y(230),p.X(40),p.Y(230),C.green,2,'6 4')+lines(560,128,['U = 230 V','u₀ = √2 U ≈ 325 V','f = 50 Hz','T = 20 ms'],19,C.orange,'start',39)+lines(560,325,[tr('Aikakeskiarvo: 0 V','Time average: 0 V',l),tr('Tehollinen arvo: 230 V','RMS value: 230 V',l)],17,C.green,'start',31);
return s+note([tr('Esimerkkisiniaalto: U = u₀/√2. Yleisesti U = √⟨u²⟩, joten aaltomuoto vaikuttaa.','Example sine wave: U = u₀/√2. In general U = √⟨u²⟩, so waveform matters.',l),tr('Puhtaalla vastuksella i ja u ovat samassa vaiheessa ja keskimääräinen teho on UI.','For a pure resistor i and u are in phase and mean power is UI.',l)]);};
figures.impedance=l=>{const p=plot({xmax:1,ymin:-1.2,ymax:1.2,xlabel:'t / T',ylabel:tr('Suhteellinen amplitudi','Relative amplitude',l),xticks:[0,.25,.5,.75,1],yticks:[-1,0,1],l});let s=title(tr('Impedanssi sisältää myös virran ja jännitteen vaihe-eron','Impedance also describes current–voltage phase difference',l))+p.svg+curve(p,t=>Math.sin(2*Math.PI*t),0,1,180,C.orange)+curve(p,t=>Math.sin(2*Math.PI*t-Math.PI/3),0,1,180,C.blue);
s+=ar(p.X(.25),p.Y(1.07),p.X(.25+1/6),p.Y(1.07),C.green,2,6)+tx(p.X(.25+1/12),p.Y(1.07)-13,'φ = 60°',16,C.green,'middle')+lines(560,128,['Z = U/I','P = UI cosφ'],20,C.green,'start',42)+lines(560,273,[tr('u: oranssi','u: orange',l),tr('i: sininen, jäljessä','i: blue, lagging',l),'P/(UI) = 0,50'.replace(',',l==='en'?'.':',')],17,C.muted,'start',31);
return s+note([tr('Sinimuotoisen vakiotilan esimerkki. Käyrät on normalisoitu; todelliset U ja I ovat tehollisia arvoja.','Sinusoidal steady-state example. Curves are normalised; U and I denote RMS values.',l),tr('Vaihe-ero muuttaa pätötehoa. UI on näennäisteho, jonka yksikkö on VA.','Phase changes real power. UI is apparent power, measured in VA.',l)]);};
figures.transformer=l=>{let s=title(tr('Muuntajassa sama muuttuva vuo kytkee kaksi kelaa','A transformer couples two coils through changing flux',l));
s+=rect(225,111,334,272,'#dce3db',C.green,10)+rect(282,166,220,160,C.paper,C.green,3);
for(let j=0;j<4;j++)s+=ellipse(251,178+j*45,45,13,'none',C.orange,'stroke-width="3"');for(let j=0;j<8;j++)s+=ellipse(532,163+j*25,45,11,'none',C.blue,'stroke-width="3"');
s+=ln(207,151,107,151,C.ink,2)+ln(207,338,107,338,C.ink,2)+cir(107,246,30,C.paper,C.ink)+wave(82,246,132,7,50,C.ink)+ln(107,151,107,216,C.ink,2)+ln(107,276,107,338,C.ink,2)+tx(107,395,'U₁ = 100 V',19,C.orange,'middle');
s+=ln(576,142,675,142,C.ink,2)+ln(576,349,675,349,C.ink,2)+ln(675,142,675,212,C.ink,2)+resistor(660,246,30,68)+ln(675,280,675,349,C.ink,2)+tx(675,395,'U₂ = 200 V',19,C.blue,'middle')+tx(235,425,'N₁ = 100',18,C.orange,'middle')+tx(546,425,'N₂ = 200',18,C.blue,'middle');
s+=ar(339,137,440,137,C.green,3)+tx(391,91,'Φ(t)',20,C.green,'middle')+lines(390,226,['U₂/U₁ = N₂/N₁','I₂/I₁ = N₁/N₂'],18,C.green,'middle',36);
return s+note([tr('Ideaalinen muuntaja: P₁ = P₂. Jännitteen kaksinkertaistuessa virta puolittuu samalla teholla.','Ideal transformer: P₁ = P₂. Twice the voltage gives half the current at equal power.',l),tr('Tasainen tasavirta ei tuota jatkuvaa toisiojännitettä. Todellisessa muuntajassa on häviöitä.','Steady DC produces no sustained secondary voltage. Real transformers have losses.',l)]);};
figures.rectification=l=>{let s=title(tr('Tasasuuntaus muuttaa napaisuutta, suodatus tasoittaa vaihtelua','Rectification fixes polarity; filtering reduces ripple',l));const p=plot({x:77,y:117,w:419,h:286,xmax:40,ymin:-1.15,ymax:1.15,xlabel:'t (ms)',ylabel:tr('Suhteellinen jännite','Relative voltage',l),xticks:[0,10,20,30,40],yticks:[-1,0,1],l});s+=p.svg+curve(p,t=>Math.sin(Math.PI*t/10),0,40,200,C.muted,1.5)+curve(p,t=>Math.abs(Math.sin(Math.PI*t/10)),0,40,220,C.orange,3);
s+=lines(547,118,[tr('Diodi johtaa yhteen suuntaan.','A diode conducts one way.',l),tr('Kokotasasuuntaus: |sin|','Full-wave: |sin|',l)],17,C.orange,'start',30)+lines(547,224,[tr('50 Hz → 100 Hz aaltoilu','50 Hz → 100 Hz ripple',l),tr('Kondensaattori purkautuu','A capacitor discharges',l),tr('huippujen välillä.','between peaks.',l)],17,C.green,'start',30);
s+=path('M553,365 Q568,370 576,340 Q592,359 611,367 L615,340 Q632,359 651,367 L655,340 Q672,359 691,367 L695,340 Q704,353 714,360',C.green,2.5)+tx(632,406,tr('Suodatuksen periaatekuva','Schematic filtering',l),16,C.green,'middle');
return s+note([tr('Oranssi: ideaalinen kokoaaltotasasuuntaus ilman diodin kynnysjännitettä. Harmaa: alkuperäinen siniaalto.','Orange: ideal full-wave rectification with no diode drop. Grey: input sine wave.',l),tr('Tasasuuntaajan jälkeen jännite on vielä sykkivää. Suodatus ei yksin takaa vakiojännitettä.','The rectified voltage still pulsates. Filtering alone does not guarantee regulation.',l)]);};
figures.transmission=l=>{let s=title(tr('Suuri siirtojännite pienentää resistiivisiä häviöitä','Higher transmission voltage reduces resistive losses',l));
s+=panel(28,77,350,357,tr('P = 1 MW, U = 10 kV','P = 1 MW, U = 10 kV',l))+panel(402,77,350,357,tr('P = 1 MW, U = 100 kV','P = 1 MW, U = 100 kV',l));
[0,374].forEach((off,i)=>{s+=path(`M${142+off},330 L${203+off},143 L${264+off},330 M${166+off},255 L${240+off},255 M${157+off},283 L${249+off},283 M${153+off},178 L${253+off},178 M${145+off},204 L${261+off},204`,C.ink,3)+path(`M${49+off},154 Q${203+off},198 ${357+off},154`,C.orange,2)+lines(203+off,361,[i?'I = 10 A':'I = 100 A',i?'Pₕ = 100 W':'Pₕ = 10 000 W'],19,i?C.green:C.orange,'middle',29);});
s+=tx(390,449,'R = 1 Ω, I = P/U, Pₕ = I²R',20,C.green,'middle');
return s+note([tr('Yksinkertaistettu yhden piirin malli: sama siirretty teho ja sama johtimien kokonaisresistanssi.','Simplified one-circuit model: fixed transmitted power and total line resistance.',l),tr('Jännitteen kymmenkertaistus pienentää I²R-häviön sadasosaan. Kolmivaihejärjestelmä vaatii oman mallin.','Ten times U reduces I²R loss to one hundredth. Three-phase systems need their own model.',l)]);};
figures['eddy-currents']=l=>{let s=title(tr('Pyörrevirrat voivat lämmittää tai jarruttaa metallia','Eddy currents can heat or brake metal',l))+panel(28,77,350,356,tr('Yhtenäinen metallilevy','Solid metal plate',l))+panel(402,77,350,356,tr('Eristetyt ohuet lamellit','Thin insulated laminations',l));
s+=rect(73,152,260,221,'#e0e9e0',C.green,8)+field(95,174,210,150,true);[0,1].forEach(i=>s+=ellipse(203,262,87-i*35,69-i*28,'none',C.orange,'stroke-width="3"')+ar(290-i*35,276,290-i*35,250,C.orange,3));
for(let j=0;j<10;j++)s+=rect(446+j*24,152,18,221,'#e0e9e0',C.green,0);s+=field(463,175,210,150,true)+ellipse(528,262,5,57,'none',C.orange,'stroke-width="2.5"')+ellipse(624,262,5,57,'none',C.orange,'stroke-width="2.5"');
s+=tx(203,407,tr('Suuret virtasilmukat','Large current loops',l),17,C.orange,'middle')+tx(577,407,tr('Suuret silmukat katkeavat','Large loops are interrupted',l),17,C.green,'middle');
return s+note([tr('Kuvassa B kasvaa sivun sisään: pyörrevirrat kiertävät vastapäivään.','Here B into the page increases: induced eddy currents are counterclockwise.',l),tr('Sähkövastus tuottaa lämpöä. Lenzin lain mukainen voima vastustaa jarrutuksessa liikettä.','Resistance produces heat. In braking, the Lenz-law force opposes motion.',l)]);};
figures.antennas=l=>{let s=title(tr('Kiihtyvät varaukset voivat lähettää sähkömagneettisia aaltoja','Accelerating charges can emit electromagnetic waves',l));
s+=ln(178,124,178,239,C.orange,7)+ln(178,272,178,389,C.orange,7)+cir(178,256,18,C.paper,C.ink)+wave(164,256,192,5,28,C.ink)+ar(178,216,178,153,C.orange,3)+ar(178,364,178,300,C.orange,3);
[85,143,201,259,317].forEach(r=>s+=path(`M${178+r*.77},${256-r*.64} A${r},${r} 0 0 1 ${178+r*.77},${256+r*.64}`,C.blue,2));
s+=ar(403,256,561,256,C.green,3)+tx(476,235,'c',22,C.green)+ln(665,151,665,239,C.orange,6)+ln(665,272,665,361,C.orange,6)+rect(626,239,78,33,C.paper,C.ink,5)+tx(666,261,'RX',18,C.green,'middle');
s+=tx(178,435,tr('Lähetysantenni','Transmitting antenna',l),18,C.orange,'middle')+tx(665,435,tr('Vastaanottoantenni','Receiving antenna',l),18,C.orange,'middle');
return s+note([tr('Havainnollistava kaukokenttäkuva: dipoli säteilee voimakkaimmin sivulle, ei akselinsa suuntaan.','Schematic far field: a dipole radiates strongest broadside, with an axial null.',l),tr('Vastaanottimen sähkövaraukset värähtelevät saapuvan aallon E-kentän vaikutuksesta.','The incoming wave’s E field drives charge oscillations in the receiver.',l)]);};
figures.resonance=l=>{let s=title(tr('LC-piirissä energia siirtyy kentästä toiseen','An LC circuit exchanges energy between fields',l));
s+=ln(93,150,303,150,C.ink,2)+ln(93,150,93,245,C.ink,2)+ln(93,283,93,384,C.ink,2)+ln(93,384,303,384,C.ink,2)+ln(303,150,303,201,C.ink,2)+ln(303,333,303,384,C.ink,2)+ln(64,249,122,249,C.blue,4)+ln(64,279,122,279,C.blue,4);
for(let j=0;j<5;j++)s+=path(`M303,${201+j*26.4} C270,${201+j*26.4} 270,${227.4+j*26.4} 303,${227.4+j*26.4}`,C.orange,3);
s+=tx(53,270,'C',23,C.blue,'end')+tx(338,271,'L',23,C.orange)+lines(153,237,['Eₑ = Q²/(2C)','Eₘ = LI²/2'],18,C.green,'start',40);
const p=plot({x:441,y:148,w:266,h:237,xmax:2,ymax:1.1,xlabel:'f / f₀',ylabel:tr('Vaste / suht.','Response / relative',l),xticks:[0,1,2],yticks:[0,1],l});s+=p.svg+curve(p,x=>1/Math.sqrt(1+100*(x-1)**2),0,2,180,C.green)+tx(575,104,'f₀ = 1/(2π√LC)',20,C.green,'middle');
return s+note([tr('Ideaalisessa LC-piirissä kokonaisenergia säilyy. Todellinen piiri vaimenee ilman energiansyöttöä.','An ideal LC circuit conserves total energy. A real circuit damps without an energy supply.',l),tr('Vastekäyrä on havainnollistava resonanssimalli; kaistanleveys riippuu häviöistä ja kytkennästä.','The response is illustrative; bandwidth depends on losses and circuit configuration.',l)]);};
figures['mass-spectrometer']=l=>{
let s=title(tr('Kiihdytys, nopeusvalinta ja magneettinen analyysi','Acceleration, speed selection and magnetic analysis',l));
s+=panel(25,76,210,365,tr('1 · Kiihdytys U','1 · Acceleration U',l))+panel(255,76,220,365,tr('2 · Valitsin','2 · Selector',l))+panel(495,76,260,365,tr('3 · Analyysi','3 · Analysis',l));
[[96,'+'],[186,'−']].forEach(([x,sign])=>{s+=ln(x,170,x,239,C.ink,4)+ln(x,279,x,344,C.ink,4)+tx(x,153,sign,24,C.orange,'middle');});
s+=charge(54,259)+ar(69,259,215,259,C.orange,3)+ar(113,202,166,202,C.green,3)+tx(140,188,'E',18,C.green,'middle')+tx(130,391,'½mv² = QU',19,C.ink,'middle');
s+=ln(278,172,454,172,C.orange,4)+ln(278,342,454,342,C.blue,4)+tx(367,153,'+',21,C.orange,'middle')+tx(367,365,'−',21,C.blue,'middle');
s+=field(286,202,155,110,true)+ar(272,259,461,259,C.orange,3)+charge(310,259)+ar(375,205,375,308,C.green,3)+tx(390,300,'E',18,C.green)+tx(286,135,'B₁ ⊗',18,C.blue)+tx(366,403,'v = E/B₁',20,C.green,'middle');
s+=field(557,146,158,175,true)+ln(540,126,540,324,C.ink,5)+ar(505,345,558,345,C.orange,3);
s+=path('M540,345 A95,95 0 0 0 540,155',C.orange,3)+path('M540,345 A60,60 0 0 0 540,225',C.green,3)+ar(634,275,634,246,C.orange,3)+ar(599,301,599,279,C.green,3);
s+=cir(540,155,6,C.orange)+cir(540,225,6,C.green)+ar(546,250,628,250,C.muted,2)+tx(587,236,'r',18,C.muted,'middle')+tx(702,133,'B₂ ⊗',18,C.blue,'middle');
s+=tx(624,402,'m/Q = rB₂/v',20,C.green,'middle');
return s+note([tr('Positiiviset ionit: valitsimessa E alas ja B₁ sisään; voimat kumoutuvat valitulla vauhdilla.','Positive ions: selector E points down and B₁ into the page; forces balance at selected speed.',l),tr('Analyysissä B₂ kaartaa ylöspäin. Samalla v:llä ja Q:lla suurempi m antaa suuremman r:n.','Analyser B₂ bends the path upward. At equal v and Q, greater m gives a larger r.',l)]);
};
figures['rod-charge']=l=>{
let s=title(tr('Avoin sauva: varauksenerottuminen ja voimien tasapaino','Open rod: charge separation and force balance',l));
[[190,160],[190,320],[590,140],[650,140],[590,355],[650,355]].forEach(([x,y])=>s+=cross(x,y,C.blue,6));
s+=rect(324,107,82,302,'#e5ede1',C.green,25);
[[347,138],[383,138]].forEach(([x,y])=>s+=tx(x,y,'+',25,C.orange,'middle'));
[[347,382],[383,382]].forEach(([x,y])=>s+=tx(x,y,'−',25,C.blue,'middle'));
s+=charge(366,249,'−')+ln(380,249,459,249,C.muted,1.5,'4 4');
s+=ar(272,170,272,330,C.green,4)+tx(253,260,'E',22,C.green,'end');
s+=ar(461,244,461,162,C.green,4)+ar(461,254,461,336,C.orange,4)+tx(480,165,'Fₛ',23,C.green)+tx(480,339,'Fₘ',23,C.orange);
s+=ar(453,396,614,396,C.ink,3)+tx(540,422,'v',20,C.ink,'middle')+tx(643,105,'B ⊗',22,C.blue);
s+=lines(57,91,[tr('Yläpää: elektronivaje','Top: electron deficit',l),tr('Suurempi potentiaali','Higher potential',l)],17,C.orange,'start',26);
s+=lines(60,374,[tr('Alapää: elektroneja liikaa','Bottom: excess electrons',l),tr('Pienempi potentiaali','Lower potential',l)],16,C.blue,'start',25);
s+=lines(554,217,[tr('Elektronin voimat','Forces on an electron',l),'|Fₛ| = |Fₘ|','|q|E = |q|vB'],18,C.ink,'start',34);
return s+note([tr('Elektronien magneettinen voima alas, sähköinen ylös. Tasapainossa E = vB tässä geometriassa.','Electron magnetic force is down, electric force up. At equilibrium E = vB in this geometry.',l),tr('Positiivinen pää tarkoittaa elektronivajetta: metallin ionihila ei virtaa ylös.','The positive end has an electron deficit; the metal-ion lattice does not flow upwards.',l)]);
};
figures['lenz-magnet']=l=>{
let s=title(tr('Lenzin laki: magneetin lähestyminen ja loittoneminen','Lenz’s law: approaching and receding magnets',l));
[[28,true],[402,false]].forEach(([off,approach])=>{
s+=panel(off,78,350,357,approach?tr('N-pää lähestyy','N pole approaches',l):tr('N-pää loittonee','N pole recedes',l));
s+=rect(off+35,216,71,65,C.blue,'none',0)+rect(off+106,216,71,65,C.orange,'none',0)+tx(off+70,256,'S',25,C.paper,'middle')+tx(off+142,256,'N',25,C.paper,'middle');
s+=ellipse(off+263,249,27,78,'none',C.gold,'stroke-width="7"');
s+=ar(off+188,158,off+303,158,C.orange,3)+tx(off+245,139,tr('Ulkoinen B','External B',l),17,C.orange,'middle');
s+=approach?ar(off+305,354,off+209,354,C.blue,4):ar(off+209,354,off+305,354,C.blue,4);
s+=tx(off+256,390,'Bᵢₙd',20,C.blue,'middle');
s+=approach?ar(off+60,318,off+166,318,C.ink,3):ar(off+166,318,off+60,318,C.ink,3);
s+=tx(off+112,345,'v',18,C.ink,'middle')+tx(off+257,419,approach?tr('Vuo kasvaa','Flux increases',l):tr('Vuo vähenee','Flux decreases',l),17,C.green,'middle');
});
return s+note([tr('Ulkoinen vuo renkaassa on oikealle kummassakin kuvassa; indusoitunut B vaihtaa suuntaa.','External flux points right in both panels; induced B reverses direction.',l),tr('Suljettu johtava rengas. Indusoitunut kenttä vastustaa muutosta, ei aina alkuperäistä kenttää.','Closed conducting ring. Induced B opposes the change, not always the original field.',l)]);
};
figures.hydropower=l=>{
let s=title(tr('Vesivoimalassa energia muuntuu vaiheittain','Hydropower converts energy in stages',l));
s+=path('M30,160 L239,160 L239,281 L30,281 Z','none',0,'#dbeaf0')+path('M30,160 Q70,151 110,160 T190,160 T239,160',C.blue,3);
s+=path('M239,129 L274,129 L331,413 L222,413 Z',C.muted,2,'#d5dbd4')+tx(131,113,tr('Yläallas','Upper reservoir',l),20,C.blue,'middle');
s+=path('M169,222 L301,222 L301,350 L354,350',C.blue,14)+ar(301,267,301,319,C.paper,3)+ar(312,350,349,350,C.paper,3);
s+=cir(390,350,37,'#e6eddf',C.green,'stroke-width="3"');
for(let a=0;a<5;a++){const th=a*2*Math.PI/5;s+=ln(390,350,390+29*Math.cos(th),350+29*Math.sin(th),C.green,5);}
s+=cir(390,350,7,C.green)+ln(429,350,493,350,C.ink,7)+tx(460,382,tr('Akseli','Shaft',l),16,C.muted,'middle');
s+=cir(525,350,31,C.pale,C.green,'stroke-width="3"')+tx(525,359,'G',26,C.green,'middle')+ln(557,346,589,346,C.orange,3);
s+=rect(590,312,61,77,'#e8e2d5',C.gold,6);
for(let j=0;j<5;j++)s+=ellipse(607,326+j*12,8,6,'none',C.orange,'stroke-width="2"')+ellipse(635,326+j*12,8,6,'none',C.blue,'stroke-width="2"');
s+=ln(651,346,690,346,C.orange,3)+path('M680,395 L714,238 L747,395 M690,344 L737,344 M687,300 L740,300 M684,272 L744,272',C.ink,2.5)+path('M652,258 Q707,280 769,258',C.orange,2.5);
s+=ar(80,171,80,389,C.blue,2)+tx(65,289,'h',20,C.blue,'end');
s+=tx(390,433,tr('Turbiini','Turbine',l),17,C.green,'middle')+tx(525,433,tr('Generaattori','Generator',l),17,C.green,'middle')+tx(621,433,tr('Muuntaja','Transformer',l),17,C.green,'middle')+tx(715,433,tr('Verkko','Grid',l),17,C.green,'middle');
s+=lines(392,137,[tr('Gravitaatiopotentiaalienergia','Gravitational potential energy',l),'↓',tr('Mekaaninen → sähköinen energia','Mechanical → electrical energy',l)],18,C.green,'start',35);
return s+note([tr('Generaattori muuntaa turbiinin mekaanista tehoa sähkötehoksi. Muuntaja sovittaa jännitteen.','The generator converts turbine mechanical power to electrical power; the transformer adjusts voltage.',l),tr('Häviöt pienentävät saatavaa tehoa. Muuntaja ei luo energiaa. Periaatekuva, ei mittakaavassa.','Losses reduce available power. The transformer creates no energy. Schematic, not to scale.',l)]);
};
function draw(f,lang='fi'){
const fn=figures[f.kind];if(!fn)throw new Error('Unknown FY7 diagram kind: '+f.kind);const id='mechanics-em-'+String(f.id||f.kind).replace(/[^\w-]/g,'-');
return `<svg xmlns="http://www.w3.org/2000/svg" class="mechanics-svg electromagnetism-svg" viewBox="0 0 780 520" width="780" height="520" role="img" aria-labelledby="${id}-title ${id}-desc" style="display:block;width:100%;height:auto;max-width:100%;font-family:Inter,Arial,sans-serif;font-variant-numeric:tabular-nums"><title id="${id}-title">${esc(value(f.title,lang))}</title><desc id="${id}-desc">${esc(value(f.lead,lang))}</desc><rect width="780" height="520" fill="${C.paper}"/>${fn(lang)}</svg>`;
}
function render(lesson,course,lang='fi'){
const bank=course.figures||[],selected=(lesson.figureIds||[]).map(id=>Array.isArray(bank)?bank.find(f=>f.id===id):bank[id]).filter(Boolean);if(!selected.length)return '';
return '<div class="mechanics-gallery electromagnetism-gallery">'+selected.map(f=>`<article class="mechanics-card" id="figure-${esc(f.id)}" data-figure-kind="${esc(f.kind)}"><header class="mechanics-card-header"><div><span class="eyebrow">${tr('NÄE · YMMÄRRÄ · YHDISTÄ','SEE · UNDERSTAND · CONNECT',lang)}</span><h3>${esc(value(f.title,lang))}</h3></div><button class="btn secondary small" data-mechanics-zoom data-mechanics-lang="${lang}" aria-label="${esc(tr('Suurenna kuva: ','Enlarge diagram: ',lang)+value(f.title,lang))}">${tr('Suurenna ↗','Enlarge ↗',lang)}</button></header><p class="mechanics-lead">${esc(value(f.lead,lang))}</p><div class="mechanics-image">${draw(f,lang)}</div>`+(f.readings?.length?`<div class="mechanics-reading"><h4>${tr('Näin luet kuvaa','Reading the diagram',lang)}</h4><ul>${f.readings.map(x=>`<li>${esc(value(x,lang))}</li>`).join('')}</ul></div>`:'')+(value(f.caution,lang)?`<aside class="mechanics-caution"><strong>${tr('Huomaa','Notice',lang)}</strong> ${esc(value(f.caution,lang))}</aside>`:'')+(f.sources?.length?`<details class="mechanics-sources"><summary>${tr('Kuvan lähteet ja rajaus','Sources and scope',lang)}</summary><p>${tr('Alkuperäinen SVG-piirros; käsitteellinen tausta:','Original SVG illustration; conceptual references:',lang)}</p><ul>${f.sources.map(x=>`<li>${esc(x.document)} · ${tr('s.','pp.',lang)} ${esc(x.pages)}</li>`).join('')}</ul></details>`:'')+'</article>').join('')+'</div>';
}
const examples=Object.freeze({
 constants:{c,h,kB,e,me,mu0Classroom:mu0},
 rates:{fluxMilliWeber:t=>2*t*t,instantaneousMilliWeberPerSecondAt2:8,averageMilliWeberPerSecond0to2:4},
 blackbody:{temperaturesK:[3000,4000,5000],wienConstant:2.897771955e-3,perWavelength:true},
 refraction:{n1:1,n2:1.33,incidentDegrees:45,refractedDegrees:Math.asin(Math.sin(Math.PI/4)/1.33)*180/Math.PI},
 totalReflection:{n1:1.5,n2:1,criticalDegrees:Math.asin(1/1.5)*180/Math.PI},
 grating:{linesPerMM:600,wavelengthNM:700,spacingM:1/(600e3),firstOrderDegrees:Math.asin(700e-9*600e3)*180/Math.PI,maxOrder:Math.floor(1/(700e-9*600e3))},
 wire:{currentA:5,distanceM:.02,fieldTesla:mu0*5/(2*Math.PI*.02),mu0IsApproximate:true},
 faraday:{turns:20,slopesMilliWeberPerSecond:[2,0,-2],emfMilliVolt:[-40,0,40],fluxPerTurn:true},
 generator:{flux:t=>Math.cos(2*Math.PI*t),emf:t=>Math.sin(2*Math.PI*t),timeIsFractionOfPeriod:true},
 ac:{rmsVolt:230,peakVolt:230*Math.SQRT2,frequencyHz:50,periodSeconds:.02,sinusoidal:true},
 impedance:{phaseDegrees:60,powerFactor:.5,curvesNormalised:true},
 transformer:{N1:100,N2:200,U1:100,U2:200,ideal:true},
 transmission:{powerW:1e6,resistanceOhm:1,voltages:[10000,100000],currents:[100,10],lossesW:[10000,100],oneCircuitModel:true},
 magneticForce:{velocity:[1,0,0],field:[0,0,-1],positiveForce:[0,1,0],negativeForce:[0,-1,0]},
 selector:{velocity:[1,0,0],electricField:[0,-1,0],magneticField:[0,0,-1],positiveElectricForce:[0,-1,0],positiveMagneticForce:[0,1,0]},
 motional:{velocity:[1,0,0],field:[0,0,-1],positiveSeparation:[0,1,0],inducedCurrentViewedFromFront:'counterclockwise',drag:[-1,0,0]},
 syntheticKinds:['rates','colour','magnets','earth-field','coils','electric-motion','cyclotron','torque','lenz','rectification','transmission','eddy-currents','antennas','resonance']
});
return Object.freeze({draw,render,kinds:Object.freeze(Object.keys(figures)),examples});
});
