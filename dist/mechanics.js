/* Original bilingual FY4 illustrations and exact SVG diagrams.
 * Quantitative diagrams are authored from the stated models below; no external
 * images or measured datasets are used. Explanations and notation live in the
 * course catalogue, so this module contains no learner questions or scoring.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.FysiikkaMechanics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const C = { green:'#35614d', orange:'#b86e46', blue:'#527e9a', purple:'#84709b', ink:'#2b443a', paper:'#fffef9', pale:'#edf2ea', grid:'#dce4dc', muted:'#64766b' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tr = (fi,en,l) => l === 'en' ? en : fi;
  const value = (s,l) => typeof s === 'string' ? s : s && (s[l] || s.fi || s.en) || '';
  const num = (n,l) => String(n).replace('.',l==='en'?'.':',');
  const tx = (x,y,s,size=17,fill=C.ink,anchor='start',extra='') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
  const lines = (x,y,ss,size=16,fill=C.ink,anchor='start',gap=23) => ss.map((s,i)=>tx(x,y+i*gap,s,size,fill,anchor)).join('');
  const ln = (x1,y1,x2,y2,c=C.ink,w=2,dash='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const ar = (x1,y1,x2,y2,c=C.green,w=3,head=10) => {
    const dx=x2-x1,dy=y2-y1,n=Math.hypot(dx,dy); if(!n)return '';
    const ux=dx/n,uy=dy/n,bx=x2-head*ux,by=y2-head*uy;
    return ln(x1,y1,bx,by,c,w)+`<path d="M${x2},${y2} L${bx-head*.45*uy},${by+head*.45*ux} L${bx+head*.45*uy},${by-head*.45*ux} Z" fill="${c}"/>`;
  };
  const rect = (x,y,w,h,fill=C.paper,stroke=C.grid,r=10,extra='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
  const cir = (x,y,r,fill=C.green,stroke='none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const path = (d,stroke=C.green,w=3,fill='none',extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
  const poly = (points,fill,opacity=.23) => `<polygon points="${points.map(p=>p.join(',')).join(' ')}" fill="${fill}" opacity="${opacity}"/>`;
  const panel = (x,y,w,h,title) => rect(x,y,w,h,C.paper,C.grid,14)+tx(x+18,y+29,title,18,C.green);
  function cart(cx,cy,color=C.green,mass='',width=88) {
    return rect(cx-width/2,cy-35,width,43,color,'none',7)+rect(cx-width/2+9,cy-43,width-18,10,C.pale,'none',3)+cir(cx-width/2+18,cy+12,12,C.ink)+cir(cx+width/2-18,cy+12,12,C.ink)+cir(cx-width/2+18,cy+12,5,C.paper)+cir(cx+width/2-18,cy+12,5,C.paper)+(mass?tx(cx,cy-7,mass,17,C.paper,'middle','font-weight="650"'):'');
  }
  function spring(x1,y,x2) {
    const n=10,step=(x2-x1)/n;
    let d=`M${x1},${y}`;for(let i=1;i<n;i++)d+=` L${x1+i*step},${y+(i%2? -8:8)}`;
    return path(d+` L${x2},${y}`,C.orange,2.5);
  }
  function plot(o) {
    const {x,y,w,h,xmax,ymin=0,ymax,xlabel,ylabel,xticks=[],yticks=[]}=o;
    const X=v=>x+v/xmax*w,Y=v=>y+h-(v-ymin)/(ymax-ymin)*h;
    let s=rect(x,y,w,h,'#ffffff',C.grid,0);
    xticks.forEach(t=>{s+=ln(X(t),y,X(t),y+h,C.grid,1)+tx(X(t),y+h+22,t,15,C.muted,'middle');});
    yticks.forEach(t=>{s+=ln(x,Y(t),x+w,Y(t),C.grid,1)+tx(x-10,Y(t)+5,t,15,C.muted,'end');});
    s+=ar(x,Y(0),x+w+9,Y(0),C.ink,1.7,7)+ar(x,y+h,x,y-8,C.ink,1.7,7);
    s+=tx(x,y-19,ylabel,17)+tx(x+w/2,y+h+48,xlabel,17,C.ink,'middle');
    return {svg:s,X,Y,x,y,w,h};
  }
  const curve = (p,fn,a,b,steps=90,color=C.green,w=3) => path(Array.from({length:steps+1},(_,i)=>{const xx=a+(b-a)*i/steps;return `${i?'L':'M'}${p.X(xx)},${p.Y(fn(xx))}`;}).join(' '),color,w);
  function boat(cx,y) {
    return path(`M${cx-110},${y} Q${cx-82},${y+58} ${cx+74},${y+42} L${cx+115},${y} Z`,C.orange,2,'#c89970')+rect(cx-70,y-38,110,37,'#e8d5ba',C.orange,3)+rect(cx-40,y-62,72,25,C.paper,C.orange,3)+rect(cx-27,y-57,15,14,C.blue,'none',1)+rect(cx+1,y-57,15,14,C.blue,'none',1)+ln(cx+25,y-70,cx+25,y-115,C.ink,2)+path(`M${cx+27},${y-112} l38,13 l-38,7 Z`,C.orange,1,C.orange);
  }
  function parachute(cx,cy,scale=1) {
    return `<g transform="translate(${cx} ${cy}) scale(${scale})">`+path('M-85,0 Q-64,-100 0,-92 Q64,-100 85,0 Q62,-17 43,0 Q20,-17 0,0 Q-20,-17 -43,0 Q-62,-17 -85,0 Z',C.green,2,'#dbe7d4')+path('M-85,0 L-11,104 M85,0 L11,104 M-43,0 L-8,104 M43,0 L8,104 M0,0 L0,104',C.muted,1.5)+cir(0,105,10,C.orange)+ln(0,116,0,148,C.ink,6)+ln(0,126,-21,111,C.ink,4)+ln(0,126,21,111,C.ink,4)+ln(0,146,-16,169,C.ink,4)+ln(0,146,16,169,C.ink,4)+'</g>';
  }
  const figures = {};
  figures.vectors = l => {
    let s=panel(28,35,360,390,tr('Vektorisumma','Vector addition',l))+panel(408,35,344,390,tr('Komponentit','Components',l));
    s+=ar(66,322,236,322,C.blue)+ar(236,322,346,184,C.orange)+ar(66,322,346,184,C.green,4);
    s+=tx(146,350,'F₁',20,C.blue)+tx(310,265,'F₂',20,C.orange)+tx(168,238,'F₁ + F₂',20,C.green);
    s+=ln(236,322,346,322,C.muted,1.5,'5 5')+ln(346,322,346,184,C.muted,1.5,'5 5');
    s+=ar(454,331,710,331,C.ink,1.4,7)+ar(454,331,454,135,C.ink,1.4,7)+tx(718,337,'x',17)+tx(447,124,'y',17);
    s+=ar(454,331,688,167,C.green,4)+ar(454,331,688,331,C.blue)+ar(688,331,688,167,C.orange);
    s+=path('M510,331 A56,56 0 0 0 500,299',C.muted,1.4)+tx(516,307,'α',20)+tx(562,357,'Fₓ = F cos α',17,C.blue,'middle')+tx(697,254,'Fᵧ',18,C.orange)+tx(574,221,'F',21,C.green);
    return s+lines(390,466,[tr('Summaa saman suunnan komponentit.','Add components along each chosen axis.',l),tr('Kulma α mitataan tässä positiivisesta x-suunnasta.','Here α is measured from the positive x direction.',l)],17,C.muted,'middle');
  };
  figures.motion = l => {
    let s=tx(390,49,tr('Sama reitti: 0 m → 12 m → 8 m','One journey: 0 m → 12 m → 8 m',l),22,C.green,'middle');
    s+=ln(88,320,704,320,C.ink,2);[0,2,4,6,8,10,12].forEach(x=>s+=ln(90+x*50,312,90+x*50,330)+tx(90+x*50,353,x+' m',16,C.muted,'middle'));
    s+=cart(90,274,C.blue)+cart(690,274,C.orange)+cart(490,274,C.green);
    s+=ar(90,129,690,129,C.blue,4)+tx(390,109,tr('Eteenpäin 12 m','Forward 12 m',l),19,C.blue,'middle');
    s+=ar(690,192,490,192,C.orange,4)+tx(590,174,tr('Takaisin 4 m','Back 4 m',l),18,C.orange,'middle');
    s+=ar(90,392,490,392,C.green,4)+tx(290,423,'Δx = +8 m',21,C.green,'middle');
    s+=rect(490,389,230,78,C.pale,'none',12)+lines(605,420,[tr('Kuljettu matka','Distance travelled',l),'s = 12 m + 4 m = 16 m'],17,C.ink,'middle');
    return s+tx(390,494,tr('Siirtymä riippuu päätepisteistä; matka koko kuljetusta reitistä.','Displacement depends on endpoints; distance counts the whole path.',l),16,C.muted,'middle');
  };
  figures['xt-graph'] = l => {
    const p=plot({x:80,y:86,w:426,h:315,xmax:5,ymax:13,xlabel:'t (s)',ylabel:'x (m)',xticks:[0,1,2,3,4,5],yticks:[0,4,8,12]});
    let s=p.svg+curve(p,t=>.5*t*t,0,5);
    s+=ln(p.X(1),p.Y(.5),p.X(4),p.Y(8),C.blue,2.5)+curve(p,t=>4.5+3*(t-3),1.6,4.5,2,C.orange,2.5);
    [[1,.5,C.blue],[4,8,C.blue],[3,4.5,C.orange]].forEach(([x,y,c])=>s+=cir(p.X(x),p.Y(y),5,c));
    s+=lines(554,122,[tr('Malliliike','Model motion',l),'x₀ = v₀ = 0','a = 1 m/s²'],17,C.ink);
    s+=lines(554,239,[tr('Sekantti: 1–4 s','Secant: 1–4 s',l),tr('Keskinopeus','Average velocity',l),'vₖ = '+num(2.5,l)+' m/s'],17,C.blue);
    s+=lines(554,348,[tr('Tangentti: t = 3 s','Tangent: t = 3 s',l),tr('Hetkellinen nopeus','Instantaneous velocity',l),'v = 3 m/s'],17,C.orange);
    return s+tx(390,493,tr('Sekantti kuvaa aikaväliä; tangentti yhtä ajanhetkeä.','The secant describes an interval; the tangent describes one instant.',l),17,C.muted,'middle');
  };
  figures['motion-areas'] = l => {
    const p=plot({x:80,y:88,w:450,h:315,xmax:6,ymin:-3,ymax:4,xlabel:'t (s)',ylabel:'v (m/s)',xticks:[0,1,2,3,4,5,6],yticks:[-2,0,2,3]});
    let s=p.svg+poly([[p.X(0),p.Y(0)],[p.X(4),p.Y(0)],[p.X(4),p.Y(3)],[p.X(0),p.Y(3)]],C.green,.25)+poly([[p.X(4),p.Y(0)],[p.X(6),p.Y(0)],[p.X(6),p.Y(-2)],[p.X(4),p.Y(-2)]],C.orange,.25);
    s+=path(`M${p.X(0)},${p.Y(3)} H${p.X(4)} V${p.Y(-2)} H${p.X(6)}`,C.ink,3);
    s+=tx(p.X(2),p.Y(1.6),'+12 m',22,C.green,'middle')+tx(p.X(5),p.Y(-1.3),'−4 m',21,C.orange,'middle');
    s+=lines(567,152,[tr('Siirtymä','Displacement',l),'Δx = 12 m − 4 m','= +8 m'],18,C.green);
    s+=lines(567,294,[tr('Kuljettu matka','Distance',l),'s = 12 m + 4 m','= 16 m'],18,C.orange);
    return s+tx(390,491,tr('Nopeuden etumerkki määrää pinta-alan etumerkin.','The sign of velocity determines the signed area.',l),17,C.muted,'middle');
  };
  figures.acceleration = l => {
    let s=tx(390,43,'x₀ = 0, v₀ = 0, a = 2 m/s²',21,C.green,'middle');
    const opts=[{x:68,ymax:16,ylabel:'x (m)',ticks:[0,4,8,12,16],fn:t=>t*t,c:C.green,eq:'x = ½at²'},{x:318,ymax:8,ylabel:'v (m/s)',ticks:[0,2,4,6,8],fn:t=>2*t,c:C.orange,eq:'v = at'},{x:568,ymax:2.5,ylabel:'a (m/s²)',ticks:[0,1,2],fn:()=>2,c:C.blue,eq:'a = 2 m/s²'}];
    opts.forEach(o=>{const p=plot({x:o.x,y:100,w:160,h:260,xmax:4,ymax:o.ymax,xlabel:'t (s)',ylabel:o.ylabel,xticks:[0,2,4],yticks:o.ticks});s+=p.svg+curve(p,o.fn,0,4,60,o.c)+tx(o.x+80,436,o.eq,19,o.c,'middle');});
    return s+lines(390,478,[tr('Paikan käyrä kaartuu; nopeus muuttuu tasaisesti.','Position curves; velocity changes at a constant rate.',l),tr('Kaikki kolme kuvaajaa esittävät samaa liikettä.','All three graphs describe the same motion.',l)],17,C.muted,'middle',22);
  };
  figures.freefall = l => {
    let s=tx(390,40,tr('Pystysuora heitto ilman ilmanvastusta','Vertical throw without air resistance',l),21,C.green,'middle');
    s+=ln(65,386,402,386,C.ink,2)+tx(230,421,'v₀ = '+num(9.81,l)+' m/s, g = '+num(9.81,l)+' m/s²',16,C.muted,'middle');
    const ys=[386,200,138];
    [0,.5,1].forEach((t,i)=>{s+=cir(145,ys[i],12,C.green)+tx(118,ys[i]+6,num(t,l)+' s',16,C.muted,'end');});
    [1,1.5,2].forEach((t,i)=>{s+=cir(332,ys[2-i],12,C.orange)+tx(356,ys[2-i]+6,num(t,l)+' s',16,C.muted);});
    s+=ar(145,338,145,247,C.green)+ar(332,248,332,338,C.orange)+ar(250,130,250,236,C.blue,4)+tx(264,197,'a = −g',18,C.blue);
    s+=tx(238,104,tr('Lakipiste: v = 0','Apex: v = 0',l),19,C.green,'middle');
    const p=plot({x:487,y:110,w:228,h:260,xmax:2,ymin:-10,ymax:10,xlabel:'t (s)',ylabel:'v (m/s)',xticks:[0,1,2],yticks:[-10,0,10]});
    s+=p.svg+curve(p,t=>9.81-9.81*t,0,2,50,C.green)+cir(p.X(1),p.Y(0),5,C.orange);
    return s+lines(390,473,[tr('Pallot on merkitty 0,5 sekunnin välein.','Ball positions are marked at 0.5-second intervals.',l),tr('Nopeus on lakipisteessä nolla, mutta kiihtyvyys ei.','Velocity is zero at the apex, but acceleration is not.',l)],17,C.muted,'middle',23);
  };
  figures['free-body'] = l => {
    let s=tx(390,43,tr('Yksi kappale, kaikki siihen kohdistuvat voimat','One body, all forces acting on it',l),22,C.green,'middle');
    s+=rect(315,211,150,100,'#e8d8c2',C.orange,7)+ln(150,312,628,312,C.ink,2)+tx(390,298,tr('Laatikko','Crate',l),17,C.ink,'middle');
    s+=ar(390,261,390,131,C.blue,4)+tx(408,137,'N',22,C.blue)+ar(390,261,390,391,C.orange,4)+tx(408,391,'G = mg',20,C.orange);
    s+=ar(390,261,587,261,C.green,4)+tx(575,239,'F',22,C.green)+ar(390,261,266,261,C.purple,4)+tx(272,239,'Fμ',22,C.purple);
    s+=rect(100,430,580,60,C.pale,'none',12)+tx(390,467,'ΣFₓ = F − Fμ = maₓ    ·    ΣFᵧ = N − G = 0',20,C.ink,'middle');
    return s;
  };
  figures.equilibrium = l => {
    let s=tx(390,40,tr('Tasapaino kahden langan varassa','Equilibrium supported by two strings',l),22,C.green,'middle');
    s+=ln(160,100,620,100,C.ink,3)+ln(220,100,390,270,C.muted,3)+ln(560,100,390,270,C.muted,3)+rect(340,270,100,65,'#e8d8c2',C.orange,6);
    s+=ar(390,270,305,185,C.green,4)+ar(390,270,475,185,C.blue,4)+ar(390,270,390,440,C.orange,4);
    s+=tx(290,174,'T₁',21,C.green)+tx(485,174,'T₂',21,C.blue)+tx(405,432,'G',21,C.orange);
    s+=path('M351,231 A55,55 0 0 1 429,231',C.muted,1.5)+tx(390,219,'90°',16,C.muted,'middle');
    s+=lines(100,373,['ΣFₓ = 0','ΣFᵧ = 0'],20,C.ink)+lines(495,355,[tr('Symmetrinen tapaus','Symmetric case',l),'T₁ = T₂ = T','2T sin 45° = G'],18,C.ink);
    return s+tx(390,494,tr('Vaakakomponentit kumoutuvat; pystysuorat komponentit kannattelevat.','Horizontal components cancel; vertical components support the weight.',l),16,C.muted,'middle');
  };
  figures.newton2 = l => {
    const p=plot({x:90,y:88,w:442,h:322,xmax:4,ymax:8,xlabel:'a (m/s²)',ylabel:'ΣF (N)',xticks:[0,1,2,3,4],yticks:[0,2,4,6,8]});
    let s=p.svg+curve(p,a=>2*a,0,4,40,C.green,4);
    s+=ln(p.X(1),p.Y(2),p.X(3),p.Y(2),C.orange,2,'5 5')+ln(p.X(3),p.Y(2),p.X(3),p.Y(6),C.orange,2,'5 5');
    s+=cir(p.X(1),p.Y(2),5,C.orange)+cir(p.X(3),p.Y(6),5,C.orange)+tx(p.X(2),p.Y(2)+28,'Δa = 2 m/s²',16,C.orange,'middle');
    s+=tx(p.X(3)+15,p.Y(4),'ΔF = 4 N',16,C.orange)+lines(565,138,['ΣF = ma',tr('Kulmakerroin','Gradient',l),'m = ΔF / Δa','= 2 kg'],20,C.green);
    return s+tx(390,492,tr('Tässä voima on pystyakselilla ja kiihtyvyys vaaka-akselilla.','Here force is vertical and acceleration is horizontal.',l),17,C.muted,'middle');
  };
  figures.newton3 = l => {
    let s=tx(390,44,tr('Sama vuorovaikutus, kaksi eri kappaletta','One interaction, two different bodies',l),22,C.green,'middle');
    s+=ln(65,308,715,308,C.ink,2)+cart(235,286,C.blue,'1 kg')+cart(545,286,C.green,'2 kg',126)+spring(279,267,482);
    s+=ar(235,238,100,238,C.orange,4)+ar(545,238,680,238,C.orange,4)+tx(169,213,'Fᴮ→ᴬ = −4 N',18,C.orange,'middle')+tx(612,213,'Fᴬ→ᴮ = +4 N',18,C.orange,'middle');
    s+=lines(235,366,['A', 'aᴬ = −4 m/s²'],20,C.blue,'middle')+lines(545,366,['B','aᴮ = +2 m/s²'],20,C.green,'middle');
    return s+lines(390,463,[tr('Voimat ovat yhtä suuret ja vastakkaiset.','The forces are equal in magnitude and opposite in direction.',l),tr('Ne eivät kumoa toisiaan yhden kappaleen voimakuviossa.','They do not cancel in either individual body’s free-body diagram.',l)],17,C.muted,'middle');
  };
  figures.friction = l => {
    const p=plot({x:80,y:95,w:435,h:300,xmax:8,ymax:6,xlabel:tr('Vetävä voima (N)','Applied pulling force (N)',l),ylabel:tr('Kitkan suuruus (N)','Friction magnitude (N)',l),xticks:[0,2,4,6,8],yticks:[0,2,4,6]});
    let s=p.svg+curve(p,x=>x,0,5,30,C.green,4)+ln(p.X(5),p.Y(5),p.X(5),p.Y(3.6),C.muted,2,'4 4')+curve(p,()=>3.6,5,8,20,C.orange,4)+cir(p.X(5),p.Y(5),5,C.green);
    s+=lines(556,145,[tr('Lepokitka','Static friction',l),'0 ≤ Fμ₀ ≤ Fμ₀,max','Fμ₀,max = 5 N'],18,C.green);
    s+=lines(556,286,[tr('Liukukitka','Kinetic friction',l),'Fμ ≈ '+num(3.6,l)+' N'],18,C.orange);
    return s+lines(390,472,[tr('Lepokitka mukautuu vetoon, kunnes maksimi saavutetaan.','Static friction adjusts to the demand up to its maximum.',l),tr('Kuva esittää yksinkertaistettua kuivakitkan mallia.','This is an idealised dry-friction model.',l)],17,C.muted,'middle');
  };
  figures['friction-direction'] = l => {
    let s='';const captions=[tr('Kävely','Walking',l),tr('Vetävä pyörä','Driven wheel',l),tr('Jarrutus','Braking',l)];
    [144,390,636].forEach((cx,i)=>{
      s+=panel(cx-112,40,224,370,captions[i])+ln(cx-92,302,cx+92,302,C.ink,2);
      if(i===0){s+=cir(cx-5,135,15,C.orange)+ln(cx-5,151,cx-5,218,C.ink,5)+ln(cx-5,172,cx-39,205,C.ink,4)+ln(cx-5,172,cx+32,192,C.ink,4)+ln(cx-5,218,cx-39,298,C.ink,5)+ln(cx-5,218,cx+32,298,C.ink,5)+ln(cx+31,299,cx+57,299,C.ink,7);}
      else{s+=cir(cx,244,57,C.paper,C.ink)+cir(cx,244,8,C.ink)+ln(cx-40,244,cx+40,244,C.muted,1.5)+ln(cx,204,cx,284,C.muted,1.5);}
      s+=ar(cx-55,95,cx+55,95,C.blue,2.5)+tx(cx,120,'v',17,C.blue,'middle');
      const sign=i===2?-1:1;
      s+=ar(cx,293,cx+sign*74,293,C.green,4)+tx(cx+sign*77,276,'Fμ',18,C.green,sign>0?'end':'start');
      s+=ar(cx,347,cx-sign*74,347,C.orange,3)+tx(cx,380,tr('Luistamisen pyrkimys','Slipping tendency',l),15,C.orange,'middle');
    });
    return s+lines(390,455,[tr('Kitka vastustaa kosketuspintojen suhteellista luistamista.','Friction opposes relative slipping at the contact.',l),tr('Kitkavoima voi olla kappaleen liikkeen suuntainen.','It can point in the same direction as the body’s motion.',l)],17,C.muted,'middle');
  };
  figures.incline = l => {
    const theta=25*Math.PI/180,u=[Math.cos(theta),Math.sin(theta)],n=[Math.sin(theta),-Math.cos(theta)];
    const scene=(cx,components)=>{
      const cy=247,sx=cx-n[0]*25,sy=cy-n[1]*25;
      let s=ln(sx-u[0]*160,sy-u[1]*160,sx+u[0]*160,sy+u[1]*160,C.ink,2)+`<g transform="translate(${cx} ${cy}) rotate(25)">`+rect(-36,-23,72,46,'#e8d8c2',C.orange,4)+'</g>';
      s+=ar(cx,cy,cx+n[0]*136,cy+n[1]*136,C.blue,3)+tx(cx+n[0]*144,cy+n[1]*144,'N',19,C.blue);
      s+=ar(cx,cy,cx-u[0]*45,cy-u[1]*45,C.purple,3)+tx(cx-u[0]*66,cy-u[1]*66,'Fμ',18,C.purple,'middle');
      if(components){const gp=150*Math.sin(theta),gn=150*Math.cos(theta);s+=ar(cx,cy,cx+u[0]*gp,cy+u[1]*gp,C.green,3)+tx(cx+u[0]*gp+11,cy+u[1]*gp+8,'G∥',19,C.green)+ar(cx,cy,cx-n[0]*gn,cy-n[1]*gn,C.orange,3)+tx(cx-n[0]*gn-12,cy-n[1]*gn+10,'G⊥',19,C.orange,'end');}
      else s+=ar(cx,cy,cx,cy+150,C.orange,3)+tx(cx+14,cy+150,'G',21,C.orange);
      return s;
    };
    let s=panel(27,36,350,390,tr('Todelliset voimat','Actual forces',l))+panel(400,36,350,390,tr('G korvataan komponenteilla','Replace G by components',l));
    s+=scene(215,false)+scene(579,true)+tx(115,401,'α = 25°',17,C.muted,'middle');
    return s+lines(390,469,['G∥ = mg sin α     ·     G⊥ = mg cos α',tr('Komponentit eivät ole uusia voimia alkuperäisen G:n lisäksi.','The components replace G; they are not extra forces.',l)],17,C.muted,'middle');
  };
  figures.drag = l => {
    let s=parachute(156,158,.78)+tx(156,62,tr('Varjon avautuminen','Opening the canopy',l),18,C.green,'middle');
    const p=plot({x:392,y:92,w:316,h:220,xmax:12,ymax:35,xlabel:'t (s)',ylabel:tr('Vauhti (m/s)','Speed (m/s)',l),xticks:[0,4,8,12],yticks:[0,10,20,30]});
    s+=p.svg;let v=0,points=[],openSpeed=0;const dt=.005;
    for(let i=0;i<=2400;i++){const t=i*dt;if(i%10===0)points.push([p.X(t),p.Y(v)]);if(i===1000)openSpeed=v;v+=dt*(9.81-(t<5?.8:8)/80*v*v);}
    s+=path(points.map((p,i)=>(i?'L':'M')+p.join(',')).join(' '),C.green,3)+ln(p.X(5),p.y,p.X(5),p.y+p.h,C.orange,1.5,'4 4')+tx(p.X(5)+7,p.y+22,tr('Varjo auki','Canopy opens',l),15,C.orange);
    const vt=Math.sqrt(80*9.81/8);s+=ln(p.x,p.Y(vt),p.x+p.w,p.Y(vt),C.blue,1.4,'4 4')+tx(p.X(10),p.Y(vt)-9,'vᵣ ≈ '+num(9.9,l)+' m/s',15,C.blue,'middle');
    [145,390,635].forEach((x,i)=>{const up=[26,79,50][i];s+=cir(x,417,7,C.ink)+ar(x+17,417,x+17,467,C.orange,3)+ar(x-17,417,x-17,417-up,C.blue,3)+tx(x+30,457,'G',16,C.orange)+tx(x-29,417-up+1,'Fᵥ',16,C.blue,'end')+tx(x,503,[tr('1 · Kiihtyy','1 · Speeds up',l),tr('2 · Hidastuu','2 · Slows down',l),tr('3 · Rajanopeus','3 · Terminal speed',l)][i],16,C.muted,'middle');});
    return s;
  };
  figures.buoyancy = l => {
    let s=panel(28,35,340,410,tr('Kelluva kappale','Floating body',l))+panel(390,35,362,410,tr('Upotettu, kannateltu kappale','Submerged, supported body',l));
    s+=rect(45,245,306,135,'#e2edf0','none',0)+path('M45,245 Q78,235 111,245 T177,245 T243,245 T309,245 T351,245',C.blue,2)+boat(195,245);
    s+=ar(195,261,195,171,C.blue,4)+ar(195,261,195,351,C.orange,4)+tx(208,168,'Nnoste',17,C.blue)+tx(208,354,'G',19,C.orange)+tx(195,415,'Nnoste = G',19,C.green,'middle');
    s+=rect(416,128,310,251,'#e2edf0',C.blue,3)+ln(416,128,726,128,C.blue,2)+rect(526,207,92,94,'#d8b18d',C.orange,5)+ln(571,107,571,207,C.ink,2);
    [218,251,284].forEach((y,i)=>{const a=22+10*i;s+=ar(478-a,y,516,y,C.blue,1.8,6)+ar(666+a,y,628,y,C.blue,1.8,6);});
    s+=ar(570,256,570,351,C.orange,3)+tx(584,352,'G',18,C.orange)+ar(546,256,546,196,C.green,3)+tx(530,186,'Nnoste',16,C.green,'end')+ar(596,256,596,221,C.purple,3)+tx(612,227,'T',18,C.purple);
    s+=tx(571,414,'Nnoste + T = G',19,C.green,'middle');
    return s+tx(390,489,tr('Nnoste = ρväliaine Vupotettu g — käytä syrjäytetyn väliaineen tilavuutta.','Nbuoyancy = ρfluid Vsubmerged g — use the displaced fluid volume.',l),16,C.muted,'middle');
  };
  figures.work = l => {
    let s=tx(390,46,tr('Työtä tekee siirtymän suuntainen voimakomponentti','Only the force component along displacement does work',l),21,C.green,'middle');
    s+=ln(72,317,710,317,C.ink,2)+cart(230,294,C.green)+`<g opacity=".3">${cart(620,294,C.green)}</g>`;
    s+=ar(230,260,448,134,C.green,4)+tx(455,127,'F',22,C.green)+ln(448,134,448,260,C.muted,1.5,'5 5')+ar(230,260,448,260,C.blue,2.5)+tx(355,286,'F cos α',19,C.blue,'middle');
    s+=path('M290,260 A60,60 0 0 0 282,230',C.muted,1.5)+tx(300,239,'α',20,C.muted)+ar(230,363,620,363,C.orange,4)+tx(425,392,'s',21,C.orange,'middle');
    s+=rect(170,432,440,61,C.pale,'none',12)+tx(390,471,'W = Fs cos α',25,C.green,'middle');
    return s;
  };
  figures['work-area'] = l => {
    const p=plot({x:85,y:88,w:605,h:308,xmax:5,ymin:-3,ymax:5,xlabel:'x (m)',ylabel:'Fₓ (N)',xticks:[0,1,2,3,4,5],yticks:[-2,0,2,4]});
    let s=p.svg;[[0,2,4,C.green],[2,4,2,C.blue],[4,5,-2,C.orange]].forEach(([a,b,f,c])=>s+=poly([[p.X(a),p.Y(0)],[p.X(b),p.Y(0)],[p.X(b),p.Y(f)],[p.X(a),p.Y(f)]],c,.26));
    s+=path(`M${p.X(0)},${p.Y(4)} H${p.X(2)} V${p.Y(2)} H${p.X(4)} V${p.Y(-2)} H${p.X(5)}`,C.ink,3)+tx(p.X(1),p.Y(2),'8 J',23,C.green,'middle')+tx(p.X(3),p.Y(.9),'4 J',23,C.blue,'middle')+tx(p.X(4.5),p.Y(-1.2),'−2 J',20,C.orange,'middle');
    return s+tx(390,489,'W = 8 J + 4 J − 2 J = 10 J',24,C.green,'middle');
  };
  figures.power = l => {
    let s=tx(390,43,tr('Sama työ, eri aika','Same work, different duration',l),23,C.green,'middle');
    [210,570].forEach((cx,i)=>{s+=panel(cx-160,72,320,367,i===0?tr('Nopeampi nosto','Faster lift',l):tr('Hitaampi nosto','Slower lift',l));
      s+=ln(cx-100,290,cx+100,290,C.ink,2)+rect(cx-35,185,70,50,'#d8b18d',C.orange,4)+ln(cx,122,cx,185,C.ink,2)+cir(cx,123,17,C.paper,C.ink)+ar(cx-85,278,cx-85,182,C.blue,2.5)+tx(cx-98,226,'h',17,C.blue,'end');
      s+=lines(cx,329,['W = 1200 J','Δt = '+(i===0?'2':'6')+' s','Pₖ = '+(i===0?'600':'200')+' W'],20,i===0?C.green:C.orange,'middle',28);
    });
    return s+tx(390,488,'Pₖ = W / Δt',25,C.green,'middle');
  };
  figures.kinetic = l => {
    const p=plot({x:77,y:90,w:408,h:305,xmax:5,ymax:25,xlabel:'v (m/s)',ylabel:'Eₖ (J)',xticks:[0,1,2,3,4,5],yticks:[0,5,10,15,20,25]});
    let s=p.svg+curve(p,v=>v*v,0,5,80,C.green,4)+cir(p.X(2),p.Y(4),5,C.orange)+cir(p.X(4),p.Y(16),5,C.orange)+tx(p.X(2)+12,p.Y(4)-11,'4 J',17,C.orange)+tx(p.X(4)+12,p.Y(16)-8,'16 J',17,C.orange);
    const q=plot({x:563,y:207,w:156,h:157,xmax:25,ymax:25,xlabel:'v² (m²/s²)',ylabel:'Eₖ (J)',xticks:[0,25],yticks:[0,25]});s+=q.svg+curve(q,v2=>v2,0,25,10,C.blue)+lines(641,103,['m = 2 kg','Eₖ = ½mv²'],20,C.green,'middle');
    return s+lines(390,470,[tr('Kaksinkertainen vauhti antaa nelinkertaisen liike-energian.','Doubling speed gives four times the kinetic energy.',l),'2 m/s → 4 J     ·     4 m/s → 16 J'],17,C.muted,'middle');
  };
  figures.potential = l => {
    let s='';[205,575].forEach((cx,i)=>{s+=panel(cx-170,38,340,382,i===0?tr('Nollataso lattiassa','Zero at the floor',l):tr('Nollataso tasanteella','Zero at the platform',l));
      s+=ln(cx-130,360,cx+130,360,C.ink,2)+ln(cx-105,290,cx+105,290,C.blue,2)+cir(cx,150,15,C.orange)+cir(cx,290,15,C.orange);
      s+=ar(cx,173,cx,265,C.muted,2.5)+ln(cx-122,i===0?360:290,cx+122,i===0?360:290,C.purple,2,'6 4');
      s+=lines(cx+25,145,['Eₚ = '+(i===0?num(58.86,l):num(39.24,l))+' J'],17,C.green);
      s+=lines(cx+25,277,['Eₚ = '+(i===0?num(19.62,l):'0')+' J'],17,C.blue);
      s+=tx(cx-112,150,'3 m',16,C.muted)+tx(cx-112,285,'1 m',16,C.muted)+tx(cx,397,'ΔEₚ = −'+num(39.24,l)+' J',21,C.green,'middle');
    });
    return s+lines(390,465,['m = 2 kg, g = '+num(9.81,l)+' m/s²',tr('Nollatason valinta ei muuta energiaeroa.','The choice of zero does not change the energy difference.',l)],17,C.muted,'middle');
  };
  figures.energy = l => {
    let s=tx(390,42,tr('Mekaaninen energia voi muuttua sisäenergiaksi','Mechanical energy can become internal energy',l),21,C.green,'middle');
    s+=path('M64,160 L326,342 L385,342',C.ink,3)+`<g transform="translate(134 179) rotate(34.785)">${cart(0,0,C.green,'1 kg',75)}</g>`+cart(355,317,C.orange,'1 kg',75)+ln(53,179,53,317,C.blue,2)+ln(53,179,134,179,C.blue,1,'4 4')+ln(53,317,322,317,C.blue,1,'4 4')+tx(66,257,'h = 4 m',17,C.blue)+tx(208,390,'g = 10 m/s²',17,C.muted,'middle');
    const bars=[[465,0,40,0],[565,40,0,0],[665,30,0,10]];
    [0,10,20,30,40].forEach(v=>s+=ln(425,368-v*5,725,368-v*5,C.grid,1)+tx(417,373-v*5,v,15,C.muted,'end'));
    bars.forEach(([x,ek,ep,ei],i)=>{let y=368;if(ek){y-=ek*5;s+=rect(x-23,y,46,ek*5,C.orange,'none',0);}if(ep){y-=ep*5;s+=rect(x-23,y,46,ep*5,C.blue,'none',0);}if(ei){y-=ei*5;s+=rect(x-23,y,46,ei*5,C.purple,'none',0);}s+=tx(x,399,[tr('Alku','Start',l),tr('Ihanne','Ideal',l),tr('Kitka','Friction',l)][i],16,C.ink,'middle');});
    s+=tx(425,128,'E (J)',17)+tx(665,150,'40 J',17,C.green,'middle')+lines(390,455,[tr('Oranssi Eₖ · Sininen Eₚ · Violetti sisäenergian kasvu','Orange Eₖ · Blue Eₚ · Purple internal-energy increase',l),tr('Järjestelmä: kappale + Maa + pinta. Kokonaisenergia 40 J.','System: body + Earth + surface. Total energy: 40 J.',l)],16,C.muted,'middle');
    return s;
  };
  figures.momentum = l => {
    let s=tx(390,43,tr('Liikemäärällä on suunta','Momentum has a direction',l),23,C.green,'middle');
    s+=panel(35,78,340,333,'A')+panel(405,78,340,333,'B')+ln(70,274,340,274,C.ink,2)+ln(440,274,710,274,C.ink,2)+cart(200,249,C.blue,'1 kg',84)+cart(575,249,C.green,'2 kg',124);
    s+=ar(117,156,277,156,C.orange,4)+tx(197,131,'v₁ = +4 m/s',19,C.orange,'middle')+ar(615,156,535,156,C.orange,4)+tx(575,131,'v₂ = −2 m/s',19,C.orange,'middle');
    s+=ar(117,329,277,329,C.purple,4)+tx(200,372,'p₁ = +4 kg·m/s',19,C.purple,'middle')+ar(655,329,495,329,C.purple,4)+tx(575,372,'p₂ = −4 kg·m/s',19,C.purple,'middle');
    return s+lines(390,461,['p = mv',tr('Yhtä suuret suuruudet, vastakkaiset suunnat: p₁ + p₂ = 0.','Equal magnitudes, opposite directions: p₁ + p₂ = 0.',l)],19,C.green,'middle');
  };
  figures.impulse = l => {
    let s=tx(390,40,tr('Erilaiset voimapulssit, sama impulssi','Different force pulses, equal impulse',l),22,C.green,'middle');
    [0,1].forEach(i=>{const p=plot({x:75+i*365,y:110,w:260,h:260,xmax:4,ymax:10,xlabel:'t (s)',ylabel:'F (N)',xticks:[0,2,4],yticks:[0,4,8]});const a=i===0?2:4,h=i===0?8:4,c=i===0?C.orange:C.blue;s+=p.svg+poly([[p.X(0),p.Y(0)],[p.X(a/2),p.Y(h)],[p.X(a),p.Y(0)]],c,.25)+path(`M${p.X(0)},${p.Y(0)} L${p.X(a/2)},${p.Y(h)} L${p.X(a)},${p.Y(0)}`,c,3)+tx(p.X(a/2),p.Y(h/3),'I = 8 N·s',19,c,'middle')+tx(p.x+p.w/2,445,'I = ½ × '+a+' s × '+h+' N',17,c,'middle');});
    return s+tx(390,494,'I = Δp',23,C.green,'middle');
  };
  figures.conservation = l => {
    let s=tx(390,40,tr('Valitse koko vuorovaikuttava systeemi','Choose the full interacting system',l),22,C.green,'middle');
    s+=rect(43,70,694,183,C.paper,C.green,14,'stroke-dasharray="8 6"')+rect(43,286,694,153,C.paper,C.green,14,'stroke-dasharray="8 6"');
    s+=tx(68,99,tr('Ennen','Before',l),18,C.green)+cart(275,208,C.blue,'1 kg')+cart(485,208,C.orange,'2 kg',116)+ln(83,232,698,232,C.ink,1.5);
    s+=ar(180,131,315,131,C.blue,3)+tx(248,116,'+3 m/s',17,C.blue,'middle')+tx(485,135,'v₂ = 0',18,C.orange,'middle');
    s+=ar(275,178,215,178,C.purple,2.7)+ar(485,178,545,178,C.purple,2.7)+tx(380,184,tr('Sisäiset voimat','Internal forces',l),15,C.purple,'middle');
    s+=tx(68,315,tr('Jälkeen','After',l),18,C.green)+cart(345,394,C.blue,'1 kg')+cart(446,394,C.orange,'2 kg',116)+ln(83,418,698,418,C.ink,1.5)+ar(345,341,390,341,C.green,3)+tx(463,346,'v = +1 m/s',18,C.green);
    return s+lines(390,477,[tr('pennen = pjälkeen = 3 kg·m/s','pbefore = pafter = 3 kg·m/s',l),tr('Systeemin ulkoinen impulssi ≈ 0. Sisäiset voimat kumoutuvat summassa.','External impulse on the system ≈ 0. Internal forces cancel in the sum.',l)],17,C.muted,'middle');
  };
  figures.collisions = l => {
    let s=tx(390,36,tr('Sama alku, kaksi törmäysmallia','Same initial state, two collision models',l),21,C.green,'middle');
    const ys=[150,295,440];
    ys.forEach((y,i)=>{s+=ln(180,y+21,610,y+21,C.grid,2)+lines(28,y-40,i===0?[tr('Ennen','Before',l)]:i===1?[tr('Kimmoisa','Elastic',l)]:[tr('Täysin','Perfectly',l),tr('kimmoton','inelastic',l)],18,C.ink);const xa=i===2?340:260,xb=i===2?424:500;s+=cart(xa,y,C.blue,'1 kg',76)+cart(xb,y,C.orange,'1 kg',76);if(i===0){s+=ar(xa,y-65,xa+140,y-65,C.green,3)+tx(xa+70,y-83,'4 m/s',17,C.green,'middle')+tx(xb,y-62,'0',17,C.orange,'middle');}if(i===1){s+=tx(xa,y-62,'0',17,C.blue,'middle')+ar(xb,y-65,xb+140,y-65,C.green,3)+tx(xb+70,y-83,'4 m/s',17,C.green,'middle');}if(i===2){s+=ar(382,y-65,452,y-65,C.green,3)+tx(490,y-60,'2 m/s',17,C.green);}
      s+=rect(665,y-25,i===2?35:70,20,C.orange,'none',1)+(i===2?rect(700,y-25,35,20,C.purple,'none',1):'')+tx(700,y+22,'Eₖ = '+(i===2?4:8)+' J',17,C.orange,'middle');});
    return s+tx(390,505,tr('Liikemäärä 4 kg·m/s säilyy. Tartutaan yhteen: 4 J muuttuu sisäenergiaksi.','Momentum stays 4 kg·m/s. Sticking converts 4 J to internal energy.',l),16,C.muted,'middle');
  };
  figures.recoil = l => {
    let s=tx(390,40,tr('Aluksi levossa oleva systeemi hajoaa kahteen osaan','An initially stationary system separates into two parts',l),21,C.green,'middle');
    s+=rect(192,69,395,152,C.pale,'none',14)+cart(299,181,C.blue,'1 kg',80)+cart(485,181,C.green,'2 kg',118)+spring(339,164,426)+tx(390,102,'v = 0, p = 0',19,C.green,'middle')+tx(390,131,tr('Sisäinen energiavarasto: 12 J','Internal energy store: 12 J',l),17,C.muted,'middle');
    s+=cart(200,346,C.blue,'1 kg',80)+cart(575,346,C.green,'2 kg',118)+ln(67,371,712,371,C.ink,2)+ar(230,277,70,277,C.orange,4)+tx(150,254,'v₁ = −4 m/s',18,C.orange,'middle')+ar(535,277,615,277,C.orange,4)+tx(575,254,'v₂ = +2 m/s',18,C.orange,'middle');
    s+=lines(200,408,['p₁ = −4 kg·m/s','Eₖ₁ = 8 J'],18,C.blue,'middle')+lines(575,408,['p₂ = +4 kg·m/s','Eₖ₂ = 4 J'],18,C.green,'middle');
    return s+lines(390,480,['p₁ + p₂ = 0',tr('Sisäisestä energiasta tulee liike-energiaa: 8 J + 4 J = 12 J.','The internal store becomes kinetic energy: 8 J + 4 J = 12 J.',l)],18,C.muted,'middle');
  };
  figures.experiment = l => {
    const p=plot({x:83,y:90,w:439,h:310,xmax:3,ymax:7,xlabel:'a (m/s²)',ylabel:tr('Vetävä F (N)','Pulling F (N)',l),xticks:[0,1,2,3],yticks:[0,2,4,6]});
    let s=p.svg+curve(p,a=>2*a+.4,0,3,40,C.green,3);
    [0,.5,1,1.5,2,2.5,3].forEach(a=>{const f=2*a+.4,x=p.X(a),y=p.Y(f),e=.2;s+=ln(x,p.Y(f-e),x,p.Y(f+e),C.orange,1.5)+ln(x-4,p.Y(f-e),x+4,p.Y(f-e),C.orange,1.5)+ln(x-4,p.Y(f+e),x+4,p.Y(f+e),C.orange,1.5)+cir(x,y,4,C.orange);});
    s+=lines(559,121,['F = ma + Fμ','F = 2a + '+num(.4,l),'m = 2 kg','Fμ = '+num(.4,l)+' N'],18,C.green);
    s+=lines(559,284,[tr('Virhepalkit','Error bars',l),'±'+num(.2,l)+' N',tr('havainnollistavat','illustrate uncertainty',l),tr('epävarmuutta.','in this example.',l)],16,C.muted);
    return s+lines(390,473,[tr('Havainnollistava, laskennallinen aineisto — ei oikea mittaussarja.','Synthetic demonstration data — not an actual measurement series.',l),tr('Vakiokitka näkyy vetävän voiman kuvaajan vakiotermissä.','Constant friction appears as the pulling-force intercept.',l)],16,C.muted,'middle');
  };

  function draw(f, lang='fi') {
    const fn=figures[f.kind];
    if(!fn)throw new Error('Unknown FY4 diagram kind: '+f.kind);
    const id='mechanics-'+String(f.id||f.kind).replace(/[^\w-]/g,'-');
    return `<svg xmlns="http://www.w3.org/2000/svg" class="mechanics-svg" viewBox="0 0 780 520" width="780" height="520" role="img" aria-labelledby="${id}-title ${id}-desc" style="display:block;width:100%;height:auto;max-width:100%;font-family:Inter,Arial,sans-serif;font-variant-numeric:tabular-nums">`+
      `<title id="${id}-title">${esc(value(f.title,lang))}</title><desc id="${id}-desc">${esc(value(f.lead,lang))}</desc>`+
      `<rect width="780" height="520" fill="${C.paper}"/>`+fn(lang)+`</svg>`;
  }
  function render(lesson, course, lang='fi') {
    const bank=course.figures||[];
    const selected=(lesson.figureIds||[]).map(id=>Array.isArray(bank)?bank.find(f=>f.id===id):bank[id]).filter(Boolean);
    if(!selected.length)return '';
    return `<div class="mechanics-gallery">`+selected.map(f=>`<article class="mechanics-card" id="figure-${esc(f.id)}" data-figure-kind="${esc(f.kind)}">`+
      `<header class="mechanics-card-header"><div><span class="eyebrow">${tr('NÄE · YMMÄRRÄ · YHDISTÄ','SEE · UNDERSTAND · CONNECT',lang)}</span><h3>${esc(value(f.title,lang))}</h3></div><button class="btn secondary small" data-mechanics-zoom data-mechanics-lang="${lang}" aria-label="${esc(tr('Suurenna kuva: ','Enlarge diagram: ',lang)+value(f.title,lang))}">${tr('Suurenna ↗','Enlarge ↗',lang)}</button></header>`+
      `<p class="mechanics-lead">${esc(value(f.lead,lang))}</p><div class="mechanics-image">${draw(f,lang)}</div>`+
      (f.readings&&f.readings.length?`<div class="mechanics-reading"><h4>${tr('Näin luet kuvaa','Reading the diagram',lang)}</h4><ul>${f.readings.map(x=>`<li>${esc(value(x,lang))}</li>`).join('')}</ul></div>`:'')+
      (value(f.caution,lang)?`<aside class="mechanics-caution"><strong>${tr('Huomaa','Notice',lang)}</strong> ${esc(value(f.caution,lang))}</aside>`:'')+
      (f.sources&&f.sources.length?`<details class="mechanics-sources"><summary>${tr('Kuvan lähteet ja rajaus','Sources and scope',lang)}</summary><p>${tr('Alkuperäinen SVG-piirros; käsitteellinen tausta:','Original SVG illustration; conceptual references:',lang)}</p><ul>${f.sources.map(x=>`<li>${esc(x.document)} · ${tr('s.','pp.',lang)} ${esc(x.pages)}</li>`).join('')}</ul></details>`:'')+
      `</article>`).join('')+`</div>`;
  }
  // A native dialog provides keyboard dismissal and retains the invoking focus.
  // Drawing IDs are renamed in the enlarged copy to keep accessible labels unique.
  if (typeof document !== 'undefined') document.addEventListener('click', event => {
    const button=event.target.closest('[data-mechanics-zoom]');
    if(!button)return;
    const article=button.closest('.mechanics-card'),source=article?.querySelector('.mechanics-svg');
    if(!source)return;
    let dialog=document.getElementById('mechanics-dialog');
    if(!dialog){
      dialog=document.createElement('dialog');dialog.id='mechanics-dialog';dialog.className='mechanics-dialog';
      document.body.append(dialog);
      dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('[data-mechanics-close]'))dialog.close();});
    }
    const lang=button.dataset.mechanicsLang,copy=source.outerHTML.replace(/(mechanics-[\w-]+)-(title|desc)/g,'$1-large-$2');
    dialog.innerHTML=`<div class="mechanics-dialog-bar"><h2 id="mechanics-dialog-title">${esc(article.querySelector('h3').textContent)}</h2><button class="btn secondary small" data-mechanics-close>${tr('Sulje','Close',lang)} ×</button></div><div class="mechanics-dialog-image">${copy}</div><p>${tr('Voit vierittää leveää kuvaa sivusuunnassa.','You can scroll a wide diagram horizontally.',lang)}</p>`;
    dialog.setAttribute('aria-labelledby','mechanics-dialog-title');dialog.showModal();
  });
  const examples = Object.freeze({
    motionAreas:{positiveDisplacement:12,negativeDisplacement:-4,displacement:8,distance:16},
    constantAcceleration:{initialPosition:0,initialVelocity:0,acceleration:2,duration:4,finalPosition:16,finalVelocity:8},
    freefall:{gravity:9.81,initialVelocity:9.81,apexTime:1,apexHeight:4.905},
    newton2:{mass:2,deltaAcceleration:2,deltaForce:4},
    workArea:{positiveWork:[8,4],negativeWork:-2,netWork:10},
    impulse:{short:{peak:8,duration:2,impulse:8},long:{peak:4,duration:4,impulse:8}},
    collisions:{masses:[1,1],initialVelocities:[4,0],elasticVelocities:[0,4],stickingVelocities:[2,2],initialEnergy:8,elasticEnergy:8,stickingEnergy:4},
    recoil:{masses:[1,2],velocities:[-4,2],momenta:[-4,4],kineticEnergies:[8,4],releasedEnergy:12},
    experiment:{mass:2,friction:.4,forceUncertainty:.2,synthetic:true},
    drag:{mass:80,gravity:9.81,coefficientBefore:.8,coefficientAfter:8,openingTime:5,terminalSpeed:Math.sqrt(80*9.81/8),model:'Numerical solution of m dv/dt = mg − k v²; buoyancy neglected; instantaneous coefficient change at t=5 s.'}
  });
  return Object.freeze({draw,render,kinds:Object.freeze(Object.keys(figures)),examples});
});
