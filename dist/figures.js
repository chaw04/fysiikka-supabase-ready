/* Shared, deterministic scientific figures for the original course and the new layout. */
(function (root) {
  'use strict';
  const C={green:'#35614d',orange:'#b86e46',blue:'#527e9a',purple:'#84709b',ink:'#2b443a',muted:'#6e7e73',line:'#dce4d6',paper:'#fffef9'};
  const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const svgText=text=>E(text).replace(/\b(W_in|W_out|p_ext|T_c|p_c)\b/g,token=>{const [base,suffix]=token.split('_');return `${base}<tspan baseline-shift="sub" font-size="70%">${suffix}</tspan>`;});
  const T=(x,y,text,attrs='')=>`<text x="${x}" y="${y}" ${attrs}>${svgText(text)}</text>`;
  const L=(x1,y1,x2,y2,color=C.green,extra='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${color}" ${extra}/>`;
  const P=(points,color=C.green,extra='')=>`<polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${color}" ${extra.includes('stroke-width=')?'':'stroke-width="2.8"'} ${extra}/>`;
  const dot=(x,y,color=C.green,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const rect=(x,y,w,h,fill,stroke=C.line,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" ${extra}/>`;
  const u=(lang,fi,en)=>lang==='fi'?fi:en;
  const b=(v,lang)=>v?.[lang]||v?.en||'';
  const n=(v,lang,max=2)=>new Intl.NumberFormat(lang==='fi'?'fi-FI':'en-GB',{maximumFractionDigits:max}).format(v);
  const eq=tex=>`\\[${tex}\\]`;
  const rows=(items)=>items.map((s,i)=>T(0,i*22,s)).join('');
  function svg(f,lang,inner,height=480) {
    const prefix='ff-'+f.id;
    return `<svg class="ff-svg" viewBox="0 0 780 ${height}" role="img" aria-labelledby="${prefix}-title ${prefix}-desc" xmlns="http://www.w3.org/2000/svg"><title id="${prefix}-title">${E(b(f.title,lang))}</title><desc id="${prefix}-desc">${E(b(f.lead,lang))}</desc><defs><marker id="${prefix}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="${C.muted}"/></marker></defs><g class="ff-svg-content" font-family="OpenAI,Arial,sans-serif" font-size="16" fill="${C.ink}" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  }
  function arrow(f,x1,y1,x2,y2,color=C.green,width=2) {
    const size=7+width,len=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/len,uy=(y2-y1)/len;
    const ax=x2-size*ux,ay=y2-size*uy,half=size*.43;
    return L(x1,y1,x2,y2,color,`stroke-width="${width}"`)+`<path d="M${x2} ${y2}L${ax-half*uy} ${ay+half*ux}L${ax+half*uy} ${ay-half*ux}Z" fill="${color}"/>`;
  }
  function axes(lang,{xmin=0,xmax=10,ymin=0,ymax=10,xt=[0,2,4,6,8,10],yt=[0,2,4,6,8,10],xlabel='',ylabel='',xformat,yformat}={}) {
    const x=v=>82+(v-xmin)/(xmax-xmin)*620,y=v=>382-(v-ymin)/(ymax-ymin)*310;
    let markup=xt.map(v=>L(x(v),72,x(v),382,C.line,'stroke-width="1"')+T(x(v),409,xformat?xformat(v):n(v,lang),'text-anchor="middle" font-size="14"')).join('');
    markup+=yt.map(v=>L(82,y(v),702,y(v),C.line,'stroke-width="1"')+T(67,y(v)+5,yformat?yformat(v):n(v,lang),'text-anchor="end" font-size="14"')).join('');
    markup+=L(82,65,82,382,C.muted,'stroke-width="1.4"')+L(82,382,710,382,C.muted,'stroke-width="1.4"');
    markup+=T(392,451,xlabel,'text-anchor="middle" font-size="15"')+T(82,32,ylabel,'font-size="15"');
    return {x,y,markup};
  }
  const curve=(fn,min,max,steps=100)=>Array.from({length:steps+1},(_,i)=>{const x=min+(max-min)*i/steps;return[x,fn(x)];});
  function legend(items) {return `<div class="ff-legend">${items.map(([text,color])=>`<span><i style="--ff-color:${color}"></i>${E(text)}</span>`).join('')}</div>`;}
  function phaseDiagram(f,lang,water=false,mode='regions') {
    const meltX=water?221:332;
    let a=`<path d="M84 50H704V406H84Z" fill="#f4eddf"/><path d="M84 50H${meltX}L280 310Q185 386 84 406Z" fill="#ead3bc"/><path d="M${meltX} 50H580V125Q420 300 280 310Z" fill="#d6e7e1"/><path d="M580 50H704V125H580Z" fill="#e4dced"/>`;
    a+=L(84,43,84,406,C.muted,'stroke-width="1.6"')+L(84,406,716,406,C.muted,'stroke-width="1.6"');
    a+=`<path d="M84 406Q185 386 280 310" fill="none" stroke="${C.orange}" stroke-width="3"/><path d="M280 310L${meltX} 50" fill="none" stroke="${C.green}" stroke-width="3"/><path d="M280 310Q420 300 580 125" fill="none" stroke="${C.blue}" stroke-width="3"/>`;
    a+=L(84,310,280,310,C.muted,'stroke-dasharray="5 5"')+L(280,310,280,406,C.muted,'stroke-dasharray="5 5"');
    a+=L(84,125,704,125,C.muted,'stroke-dasharray="3 5"')+L(580,50,580,406,C.muted,'stroke-dasharray="3 5"');
    a+=T(54,58,'p','font-style="italic" font-size="22"')+T(718,435,'T','font-style="italic" font-size="22"');
    a+=T(68,315,'pₜᵣ','text-anchor="end"')+T(68,130,'p_c','text-anchor="end"')+T(280,435,'Tₜᵣ','text-anchor="middle"')+T(580,435,'T_c','text-anchor="middle"');
    a+=T(166,189,u(lang,'Kiinteä','Solid'),'text-anchor="middle" font-weight="600" font-size="20"');
    a+=T(420,189,u(lang,'Neste','Liquid'),'text-anchor="middle" font-weight="600" font-size="20"');
    a+=T(527,344,u(lang,'Kaasu','Gas'),'text-anchor="middle" font-weight="600" font-size="20"');
    a+=T(642,79,u(lang,'Ylikriittinen','Supercritical'),'text-anchor="middle" font-size="13"')+T(642,99,u(lang,'fluidi','fluid'),'text-anchor="middle" font-size="13"');
    a+=dot(280,310,C.ink,6)+dot(580,125,C.ink,6);
    a+=T(292,338,u(lang,'Kolmoispiste','Triple point'),'font-size="14"')+T(566,110,u(lang,'Kriittinen piste','Critical point'),'text-anchor="end" font-size="14"');
    for(const [x,y,label,color] of [[177,363,'1',C.orange],[water?239:304,222,'2',C.green],[443,258,'3',C.blue]])a+=`<circle cx="${x}" cy="${y}" r="13" fill="${C.paper}" stroke="${color}" stroke-width="1.5"/>`+T(x,y+5,label,'text-anchor="middle" font-size="14"');
    if(mode==='triple')a+=`<circle cx="280" cy="310" r="17" fill="none" stroke="${C.orange}" stroke-width="3"/>`;
    if(mode==='critical')a+=`<circle cx="580" cy="125" r="17" fill="none" stroke="${C.purple}" stroke-width="3"/>`;
    if(mode==='low')a+=arrow(f,105,367,643,367,C.ink,2.3)+T(408,393,u(lang,'p < pₜᵣ : kiinteä → kaasu','p < pₜᵣ : solid → gas'),'font-size="13" text-anchor="middle"');
    if(mode==='heat')a+=arrow(f,112,230,665,230,C.ink,2.3)+T(421,213,u(lang,'Lämmitys: p vakio','Heating: constant p'),'font-size="13" text-anchor="middle"');
    if(mode==='compress')a+=arrow(f,480,370,480,163,C.ink,2.3)+T(498,316,u(lang,'T vakio','Constant T'),'font-size="13"');
    return svg(f,lang,a,468);
  }
  function phaseText(lang,water,mode) {
    if(mode==='triple')return u(lang,'Kolmoispiste: kiinteä, neste ja kaasu ovat tasapainossa samassa lämpötilassa ja paineessa.','Triple point: solid, liquid and gas coexist in equilibrium at one temperature and pressure.')+(water?u(lang,' Vesi: Tₜᵣ = 273,16 K, pₜᵣ ≈ 611,7 Pa.',' Water: Tₜᵣ = 273.16 K, pₜᵣ ≈ 611.7 Pa.'):'');
    if(mode==='critical')return u(lang,'Kriittinen piste päättää neste–kaasu-tasapainokäyrän. Ylikriittisellä alueella lämpötila ja paine ovat kriittisiä arvoja suuremmat.','The critical point terminates the liquid–gas coexistence curve. In the supercritical region, temperature and pressure both exceed their critical values.')+(water?u(lang,' Vesi: kriittinen lämpötila ≈ 647,1 K, kriittinen paine = 22,064 MPa.',' Water: critical temperature ≈ 647.1 K, critical pressure = 22.064 MPa.'):'');
    if(mode==='heat')return u(lang,'Vaakasuora reitti kuvaa vakiopaineista lämmitystä: kiinteä → neste → kaasu. Kaksi rajakäyrän ylitystä merkitsevät sulamista ja kiehumista.','A horizontal path shows heating at constant pressure: solid → liquid → gas. Two boundary crossings correspond to melting and boiling.');
    if(mode==='low')return u(lang,'Kolmoispisteen paineen alapuolella lämpötilan nosto voi viedä kiinteästä suoraan kaasuun. Nestemäistä välivaihetta ei ole.','Below triple-point pressure, heating can take solid directly to gas. There is no intermediate stable liquid phase.');
    if(mode==='compress')return u(lang,'Pystysuora reitti kuvaa paineen nostoa vakiolämpötilassa. Tässä lämpötila on kriittistä pienempi, joten kaasu voi tiivistyä nesteeksi.','A vertical path raises pressure at constant temperature. Here temperature is below its critical value, so gas can condense into liquid.');
    return water?u(lang,'Veden tavallisen jään sulamiskäyrä kallistuu vasemmalle: paineen kasvu laskee sulamislämpötilaa tällä alueella.','For ordinary ice, water’s melting curve slopes to the left: increasing pressure lowers melting temperature in this region.'):u(lang,'Useimmilla aineilla sulamiskäyrä kallistuu oikealle. Veden tavallinen jää on tärkeä poikkeus.','For most substances the melting curve slopes to the right. Ordinary ice is an important exception.');
  }
  function graphDrawing(f,lang) {
    let a, g, inner='',items=[];
    if(f.kind==='pressure'){
      g=axes(lang,{xmax:10,ymin:100,ymax:200,xt:[0,2,4,6,8,10],yt:[100,125,150,175,200],xlabel:u(lang,'Syvyys h (m)','Depth h (m)'),ylabel:u(lang,'Kokonaispaine p (kPa)','Absolute pressure p (kPa)')});
      inner=P([[g.x(0),g.y(100)],[g.x(10),g.y(198.1)]])+L(g.x(5),g.y(100),g.x(5),g.y(149.05),C.orange,'stroke-dasharray="5 4"')+dot(g.x(5),g.y(149.05),C.orange)+T(g.x(5)+15,g.y(149.05)-10,u(lang,'149 kPa','149 kPa'),'font-size="14"');
    }else if(f.kind==='capacity'){
      g=axes(lang,{xmax:40,ymax:180,xt:[0,10,20,30,40],yt:[0,45,90,135,180],xlabel:u(lang,'Lämpötilan muutos ΔT (K)','Temperature change ΔT (K)'),ylabel:u(lang,'Energia Q (kJ)','Energy Q (kJ)')});
      for(const [mass,color] of [[1,C.green],[.5,C.orange]])inner+=P([[g.x(0),g.y(0)],[g.x(40),g.y(mass*4.18*40)]],color)+T(g.x(38),g.y(mass*4.18*38)-10,n(mass,lang)+' kg','text-anchor="end" font-size="14"');
    }else if(f.kind==='heating-rate'){
      g=axes(lang,{xmax:240,ymin:20,ymax:65,xt:[0,60,120,180,240],yt:[20,30,40,50,60],xlabel:u(lang,'Aika t (s)','Time t (s)'),ylabel:u(lang,'Lämpötila T (°C)','Temperature T (°C)')});
      for(const [power,color] of [[50,C.orange],[100,C.green]])inner+=P([[g.x(0),g.y(20)],[g.x(240),g.y(20+power*240/600)]],color)+T(g.x(230),g.y(20+power*230/600)-10,power+' W','text-anchor="end" font-size="14"');
    }else if(f.kind==='expansion-fit'){
      g=axes(lang,{xmax:40,ymax:600,xt:[0,10,20,30,40],yt:[0,150,300,450,600],xlabel:u(lang,'Lämpötilan muutos ΔT (K)','Temperature change ΔT (K)'),ylabel:u(lang,'Pituuden muutos Δl (μm)','Length change Δl (μm)')});
      inner=P([[g.x(0),g.y(0)],[g.x(40),g.y(568)]],C.green);
      for(const [x,y]of[[15,213],[20,284],[25,355],[30,426],[35,497],[40,568]])inner+=dot(g.x(x),g.y(y),C.orange,4.5);
    }else if(f.kind==='density'){
      g=axes(lang,{xmax:10,ymin:0,ymax:1.15,xt:[0,2,4,6,8,10],yt:[],xlabel:u(lang,'Lämpötila T (°C)','Temperature T (°C)'),ylabel:u(lang,'Tiheys ρ (laadullinen asteikko)','Density ρ (qualitative scale)')});
      inner=P(curve(v=>.99-.009*(v-4)**2,0,10).map(([x,y])=>[g.x(x),g.y(y)]))+L(g.x(4),g.y(0),g.x(4),g.y(.99),C.orange,'stroke-dasharray="5 5"')+dot(g.x(4),g.y(.99),C.orange)+T(g.x(4)+15,g.y(.99)-12,u(lang,'Tiheysmaksimi','Density maximum'),'font-size="14"');
    }else if(f.kind==='equilibrium'){
      g=axes(lang,{xmax:5,ymin:0,ymax:100,xt:[0,1,2,3,4,5],yt:[0,20,40,50,60,80,100],xlabel:u(lang,'Aika (havainnollistava asteikko)','Time (illustrative scale)'),ylabel:u(lang,'Lämpötila T (°C)','Temperature T (°C)')});
      inner=L(g.x(0),g.y(50),g.x(5),g.y(50),C.muted,'stroke-dasharray="5 5"');
      for(const [sign,color]of[[1,C.orange],[-1,C.blue]])inner+=P(curve(v=>50+sign*30*Math.exp(-v),0,5).map(([x,y])=>[g.x(x),g.y(y)]),color);
      inner+=T(g.x(4.8),g.y(50)-12,'50 °C','text-anchor="end" font-size="14"');
    }else if(f.kind==='boiling'){
      g=axes(lang,{xmin:20,xmax:100,ymax:110,xt:[20,40,60,80,100],yt:[0,25,50,75,100],xlabel:u(lang,'Lämpötila T (°C)','Temperature T (°C)'),ylabel:u(lang,'Kylläisen höyryn paine p (kPa)','Saturated vapour pressure p (kPa)')});
      const pts=[[25,3.17],[50,12.35],[75,38.6],[80,47.4],[100,101.4]];
      inner=P(pts.map(([x,y])=>[g.x(x),g.y(y)]),C.blue)+pts.map(([x,y])=>dot(g.x(x),g.y(y),C.blue)).join('');
      inner+=L(g.x(20),g.y(47.4),g.x(100),g.y(47.4),C.orange,'stroke-dasharray="5 5"')+L(g.x(80),g.y(0),g.x(80),g.y(47.4),C.orange,'stroke-dasharray="5 5"')+dot(g.x(80),g.y(47.4),C.orange,6)+T(g.x(44),g.y(47.4)-10,u(lang,'p_ext = 47,4 kPa','p_ext = 47.4 kPa'),'font-size="14"');
    }else if(f.kind==='isotherms'){
      g=axes(lang,{xmin:1,xmax:5,ymax:350,xt:[1,2,3,4,5],yt:[0,100,200,300],xlabel:u(lang,'Tilavuus V (L)','Volume V (L)'),ylabel:u(lang,'Kokonaispaine p (kPa)','Absolute pressure p (kPa)')});
      for(const [temp,color]of[[200,C.blue],[300,C.green],[400,C.orange]])inner+=P(curve(v=>.8314*temp/v,1,5).map(([x,y])=>[g.x(x),g.y(y)]),color)+T(g.x(4.6),g.y(.8314*temp/4.6)-10,temp+' K','font-size="14"');
    }else if(f.kind==='isobars'||f.kind==='isochores'){
      const isobar=f.kind==='isobars';
      g=axes(lang,{xmax:600,ymax:isobar?5.2:280,xt:[0,100,200,300,400,500,600],yt:isobar?[0,1,2,3,4,5]:[0,50,100,150,200,250],xlabel:u(lang,'Lämpötila T (K)','Temperature T (K)'),ylabel:isobar?u(lang,'Tilavuus V (L)','Volume V (L)'):u(lang,'Kokonaispaine p (kPa)','Absolute pressure p (kPa)')});
      for(const [value,color]of(isobar?[[100,C.green],[200,C.blue],[300,C.orange]]:[[2,C.green],[3,C.blue],[4,C.orange]])){
        const fn=v=>.8314*v/value;
        inner+=P([[g.x(0),g.y(0)],[g.x(200),g.y(fn(200))]],color,'stroke-dasharray="4 5"')+P([[g.x(200),g.y(fn(200))],[g.x(600),g.y(fn(600))]],color)+T(g.x(580),g.y(fn(580))-10,value+(isobar?' kPa':' L'),'text-anchor="end" font-size="14"');
      }
    }else if(f.kind==='radiation'){
      g=axes(lang,{xmax:1200,ymax:125,xt:[0,300,600,900,1200],yt:[0,25,50,75,100,125],xlabel:u(lang,'Absoluuttinen lämpötila T (K)','Absolute temperature T (K)'),ylabel:u(lang,'Säteilytehotiheys S (kW/m²)','Radiant power density S (kW/m²)')});
      inner=P(curve(v=>5.67e-11*v**4,0,1200).map(([x,y])=>[g.x(x),g.y(y)]),C.orange);
      for(const temp of[300,600,900,1200])inner+=dot(g.x(temp),g.y(5.67e-11*temp**4),C.green);
    }else if(f.kind==='experiment'){
      g=axes(lang,{xmax:20,ymax:1900,xt:[0,5,10,15,20],yt:[0,450,900,1350,1800],xlabel:u(lang,'Lämpötilan muutos ΔT (K)','Temperature change ΔT (K)'),ylabel:u(lang,'Energia Q (J)','Energy Q (J)')});
      inner=P([[g.x(0),g.y(0)],[g.x(20),g.y(1800)]],C.green);
      for(const [x,y]of[[0,0],[4,365],[8,710],[12,1090],[16,1430],[20,1805]])inner+=L(g.x(x),g.y(y-25),g.x(x),g.y(y+25),C.orange,'stroke-width="1.5"')+dot(g.x(x),g.y(y),C.orange,4.5);
      inner+=T(g.x(7),g.y(1100),u(lang,'Sovitesuora: C ≈ 90 J/K','Fit: C ≈ 90 J/K'),'font-size="14"');
    }else return null;
    a=svg(f,lang,g.markup+inner);return a;
  }
  function schematicDrawing(f,lang) {
    let a='';
    if(f.kind==='systems'){
      const names=[u(lang,'Avoin','Open'),u(lang,'Suljettu','Closed'),u(lang,'Eristetty','Isolated')];
      names.forEach((name,i)=>{
        const x=34+i*250;
        a+=T(x+105,65,name,'text-anchor="middle" font-weight="600" font-size="20"')+rect(x,92,210,206,'#f2f5ed',C.line)+rect(x+58,143,95,95,'#dce8d6',C.green,'stroke-dasharray="5 4"');
        a+=T(x+105,195,u(lang,'Systeemi','System'),'text-anchor="middle" font-size="14"');
        if(i<2)a+=arrow(f,x+15,169,x+56,169,C.orange)+T(x+105,276,u(lang,'Energiaa voi siirtyä','Energy can cross'),'text-anchor="middle" font-size="13"');
        if(i===0)a+=arrow(f,x+196,215,x+156,215,C.blue)+T(x+105,326,u(lang,'Aine + energia','Matter + energy'),'text-anchor="middle" font-size="15"');
        if(i===1)a+=T(x+105,326,u(lang,'Vain energia','Energy only'),'text-anchor="middle" font-size="15"');
        if(i===2)a+=T(x+105,267,u(lang,'Ei siirtoja','No transfers'),'text-anchor="middle" font-size="13"')+T(x+105,326,u(lang,'Ei ainetta eikä energiaa','Neither matter nor energy'),'text-anchor="middle" font-size="15"');
      });
      a+=T(390,389,u(lang,'Rajaus valitaan ennen energiataseen kirjoittamista.','Choose the boundary before writing the energy balance.'),'text-anchor="middle" font-size="15"');
      return svg(f,lang,a,420);
    }
    if(f.kind==='force'){
      a+=L(72,300,707,300,C.muted,'stroke-width="2"')+rect(200,239,128,60,'#e6d3b9',C.orange);
      a+=arrow(f,265,239,330,126,C.green,3)+T(344,128,'F = 50 N','font-size="17"');
      a+=arrow(f,265,239,330,239,C.orange,2.5)+T(342,242,'Fₓ = 25 N','font-size="16"');
      a+=L(330,126,330,239,C.muted,'stroke-dasharray="5 5"');
      a+=`<path d="M302 239A37 37 0 0 0 283.5 207" fill="none" stroke="${C.muted}"/>`+T(306,212,'60°','font-size="15"');
      a+=arrow(f,204,348,574,348,C.blue,2.5)+T(390,380,u(lang,'s = 2,0 m','s = 2.0 m'),'text-anchor="middle" font-size="17"');
      return svg(f,lang,a,420);
    }
    if(f.kind==='transfer'){
      const names=[u(lang,'Johtuminen','Conduction'),u(lang,'Kuljettuminen','Convection'),u(lang,'Säteily','Radiation')];
      names.forEach((name,i)=>a+=T(140+i*250,58,name,'text-anchor="middle" font-weight="600" font-size="19"'));
      a+=rect(40,175,200,42,'#e9d5bb',C.orange)+rect(40,175,68,42,'#d7a17c',C.orange);
      for(let i=0;i<5;i++)a+=dot(65+i*36,196,i<2?C.orange:C.green,5);
      a+=arrow(f,65,152,205,152,C.orange,2)+T(140,267,u(lang,'Aine pysyy paikallaan','No bulk material flow'),'text-anchor="middle" font-size="13"');
      a+=rect(296,110,185,165,'#e2edf0',C.blue)+rect(326,269,126,16,'#e9ba9b',C.orange);
      a+=`<path d="M335 236C304 177 322 133 356 133" fill="none" stroke="${C.orange}" stroke-width="3" marker-end="url(#ff-${f.id}-arrow)"/><path d="M438 147C470 205 448 249 414 249" fill="none" stroke="${C.blue}" stroke-width="3" marker-end="url(#ff-${f.id}-arrow)"/>`;
      a+=T(389,309,u(lang,'Neste tai kaasu liikkuu','Liquid or gas moves'),'text-anchor="middle" font-size="13"');
      a+=`<circle cx="578" cy="192" r="30" fill="#eed0a5" stroke="${C.orange}"/>`+rect(694,137,32,110,'#dbe7d0',C.green);
      for(const y of[166,192,218])a+=`<path d="M620 ${y}q10-12 20 0t20 0t20 0" fill="none" stroke="${C.orange}" stroke-width="2" marker-end="url(#ff-${f.id}-arrow)"/>`;
      a+=T(640,285,u(lang,'Toimii myös tyhjiössä','Also crosses vacuum'),'text-anchor="middle" font-size="13"');
      return svg(f,lang,a,356);
    }
    if(f.kind==='first-law'){
      a+=rect(244,123,292,153,'#dce8d5',C.green,'stroke-dasharray="7 5"')+T(390,179,u(lang,'Kaasu systeeminä','Gas as the system'),'text-anchor="middle" font-weight="600" font-size="20"')+T(390,218,'ΔU = Q + W','text-anchor="middle" font-size="24"');
      a+=arrow(f,64,157,232,157,C.orange,4)+T(150,134,'Q > 0','text-anchor="middle" font-size="18"')+T(150,188,u(lang,'Lämpö sisään','Heat in'),'text-anchor="middle" font-size="15"');
      a+=arrow(f,714,157,548,157,C.green,4)+T(631,134,'W > 0','text-anchor="middle" font-size="18"')+T(631,188,u(lang,'Puristus','Compression'),'text-anchor="middle" font-size="15"');
      a+=arrow(f,232,252,64,252,C.blue,3)+T(150,284,'Q < 0','text-anchor="middle" font-size="18"')+T(150,309,u(lang,'Lämpö ulos','Heat out'),'text-anchor="middle" font-size="15"');
      a+=arrow(f,548,252,714,252,C.purple,3)+T(631,284,'W < 0','text-anchor="middle" font-size="18"')+T(631,309,u(lang,'Laajeneminen','Expansion'),'text-anchor="middle" font-size="15"');
      a+=T(390,363,u(lang,'Vastakkaiset nuolet esittävät vaihtoehtoisia siirtosuuntia.','Opposing arrows show alternative transfer directions.'),'text-anchor="middle" font-size="14"');
      return svg(f,lang,a,400);
    }
    if(f.kind==='entropy'){
      a+=rect(35,100,310,210,'#f3f5ed',C.green)+rect(435,100,310,210,'#f3f5ed',C.green);
      a+=L(190,100,190,310,C.muted,'stroke-dasharray="6 5"')+T(190,66,u(lang,'Ennen','Before'),'text-anchor="middle" font-weight="600" font-size="20"')+T(590,66,u(lang,'Väliseinän poiston jälkeen','After removing the partition'),'text-anchor="middle" font-weight="600" font-size="20"');
      for(let i=0;i<24;i++){
        const color=i<12?C.orange:C.blue,j=i%12;
        a+=dot(65+(i<12?0:160)+(j%3)*37,130+Math.floor(j/3)*48,color,6);
        a+=dot(458+((i*71)%260),122+((i*53)%165),color,6);
      }
      a+=arrow(f,364,205,416,205,C.muted,2)+T(190,349,u(lang,'Kaksi erilaista kaasua','Two different gases'),'text-anchor="middle" font-size="15"')+T(590,349,u(lang,'Sama hiukkasmäärä ja energia','Same particle counts and energy'),'text-anchor="middle" font-size="15"');
      return svg(f,lang,a,390);
    }
    if(f.kind==='expansion'){
      const ys=[96,210,330];
      a+=T(45,52,u(lang,'Pituus','Length'),'font-weight="600" font-size="18"')+T(295,52,u(lang,'Pinta-ala','Area'),'font-weight="600" font-size="18"')+T(555,52,u(lang,'Tilavuus','Volume'),'font-weight="600" font-size="18"');
      a+=rect(42,126,148,24,'#dbe7d1',C.green)+rect(42,179,180,24,'#e8c5a6',C.orange);
      a+=L(190,116,190,221,C.muted,'stroke-dasharray="4 5"')+T(110,245,'l₀','text-anchor="middle"')+T(207,245,'Δl','text-anchor="middle"');
      a+=rect(295,116,100,100,'#dbe7d1',C.green)+rect(295,116,140,140,'none',C.orange,'stroke-width="2"')+T(345,174,'A₀','text-anchor="middle"')+T(415,285,'ΔA','text-anchor="middle"');
      a+=`<path d="M555 146h94v96h-94Z M555 146l35-28h94v96l-35 28m0-96 35-28" fill="#dbe7d1" stroke="${C.green}"/><path d="M555 146h120v123H555Z M555 146l48-40h120v123l-48 40m0-123 48-40" fill="none" stroke="${C.orange}" stroke-width="2"/>`+T(614,212,'V₀','text-anchor="middle"')+T(685,293,'ΔV','text-anchor="middle"');
      a+=T(142,347,'α','text-anchor="middle" font-size="24"')+T(370,347,'β ≈ 2α','text-anchor="middle" font-size="24"')+T(640,347,'γ ≈ 3α','text-anchor="middle" font-size="24"');
      return svg(f,lang,a,390);
    }
    if(f.kind==='transitions'){
      const names=[u(lang,'Kiinteä','Solid'),u(lang,'Neste','Liquid'),u(lang,'Kaasu','Gas')];
      names.forEach((name,i)=>{
        const x=35+i*275;
        a+=rect(x,139,160,150,['#ead5bf','#dce8dd','#e4ebef'][i],[C.orange,C.green,C.blue][i])+T(x+80,176,name,'text-anchor="middle" font-size="20" font-weight="600"');
        const gas=[[27,15],[117,59],[65,6],[51,61],[119,10],[98,34],[22,54],[86,76],[57,34]];
        for(let j=0;j<9;j++)a+=dot(x+(i===2?gas[j][0]:32+(j%3)*42),i===2?198+gas[j][1]:211+Math.floor(j/3)*24+(i===1?(j%2)*8:0),[C.orange,C.green,C.blue][i],4.5);
      });
      a+=arrow(f,203,181,302,181,C.orange,2)+T(253,165,u(lang,'Sulaminen','Melting'),'text-anchor="middle" font-size="14"');
      a+=arrow(f,302,254,203,254,C.blue,2)+T(253,279,u(lang,'Jähmettyminen','Freezing'),'text-anchor="middle" font-size="14"');
      a+=arrow(f,477,181,576,181,C.orange,2)+T(527,165,u(lang,'Höyrystyminen','Vaporisation'),'text-anchor="middle" font-size="14"');
      a+=arrow(f,576,254,477,254,C.blue,2)+T(527,279,u(lang,'Tiivistyminen','Condensation'),'text-anchor="middle" font-size="14"');
      a+=`<path d="M115 124V82H665V124" fill="none" stroke="${C.orange}" stroke-width="2" marker-end="url(#ff-${f.id}-arrow)"/><path d="M665 303V350H115V303" fill="none" stroke="${C.blue}" stroke-width="2" marker-end="url(#ff-${f.id}-arrow)"/>`;
      a+=T(390,66,u(lang,'Sublimoituminen · energiaa sisään','Sublimation · energy in'),'text-anchor="middle" font-size="16"')+T(390,380,u(lang,'Härmistyminen · energiaa ulos','Deposition · energy out'),'text-anchor="middle" font-size="16"');
      return svg(f,lang,a,410);
    }
    if(f.kind==='heating-curve'){
      const xs=[82,170,285,433,610,702],temp=[-10,0,0,100,100,120],y=v=>382-(v+10)/140*300;
      a+=L(82,59,82,382,C.muted)+L(82,382,713,382,C.muted);
      for(const v of[-10,0,100,120])a+=L(82,y(v),702,y(v),C.line,'stroke-dasharray="4 5"')+T(68,y(v)+5,String(v),'text-anchor="end" font-size="14"');
      a+=P(xs.map((x,i)=>[x,y(temp[i])]),C.green,'stroke-width="3"');
      for(let i=0;i<5;i++){const x=(xs[i]+xs[i+1])/2,cy=(y(temp[i])+y(temp[i+1]))/2-(i===1?28:0);a+=dot(x,cy-24,C.paper,12)+T(x,cy-19,String(i+1),'text-anchor="middle" font-size="16"');}
      a+=T(227,337,u(lang,'Sulaminen','Melting'),'text-anchor="middle" font-size="16"')+T(520,y(100)+32,u(lang,'Höyrystyminen','Vaporisation'),'text-anchor="middle" font-size="16"');
      a+=T(82,32,u(lang,'Lämpötila T (°C)','Temperature T (°C)'),'font-size="15"')+T(392,429,u(lang,'Siirtynyt energia Q · periaatekuva, ei mittakaavassa','Energy supplied Q · schematic, not to scale'),'text-anchor="middle" font-size="15"');
      return svg(f,lang,a,455);
    }
    if(f.kind==='piston'){
      a+=rect(75,110,535,190,'#f0f4ea',C.muted)+rect(75,110,300,190,'#dce9d1',C.green)+rect(375,110,16,190,'#c1cbbb',C.muted)+rect(391,191,270,25,'#c1cbbb',C.muted);
      a+=L(285,110,285,300,C.orange,'stroke-dasharray="6 5" stroke-width="2"')+T(285,93,u(lang,'Alku','Initial'),'text-anchor="middle" font-size="15"')+T(383,93,u(lang,'Loppu','Final'),'text-anchor="middle" font-size="15"');
      a+=arrow(f,287,338,379,338,C.orange,2)+T(333,367,'Δx','text-anchor="middle" font-size="18"');
      a+=arrow(f,324,158,464,158,C.green,3)+T(452,139,'F = p_ext A','font-size="17"');
      a+=T(175,209,u(lang,'Kaasu','Gas'),'text-anchor="middle" font-size="22"')+T(331,242,'ΔV','text-anchor="middle" font-size="18"')+T(635,269,'A','text-anchor="middle" font-size="22"');
      a+=T(392,414,'ΔV = AΔx','text-anchor="middle" font-size="22"');
      return svg(f,lang,a,450);
    }
    if(f.kind==='pv-area'||f.kind==='cycle'){
      const cyc=f.kind==='cycle',g=axes(lang,{xmin:0,xmax:6,ymax:250,xt:[0,1,2,3,4,5,6],yt:[0,50,100,150,200,250],xlabel:u(lang,'Tilavuus V (L)','Volume V (L)'),ylabel:u(lang,'Paine p (kPa)','Pressure p (kPa)')});
      a=g.markup;
      if(!cyc){
        a+=`<path d="M${g.x(2)} ${g.y(0)}V${g.y(100)}H${g.x(5)}V${g.y(0)}Z" fill="#e8cbb0" fill-opacity=".8"/>`+P([[g.x(2),g.y(100)],[g.x(5),g.y(100)]],C.green);
        a+=arrow(f,g.x(3),g.y(100),g.x(4),g.y(100),C.green,2.7)+dot(g.x(2),g.y(100))+dot(g.x(5),g.y(100))+T(g.x(3.5),g.y(48),'300 J','text-anchor="middle" font-size="25"');
      }else{
        const points=curve(v=>400/v,2,5).reverse(),back=points.map(([v,p])=>`${g.x(v)} ${g.y(p)}`).join('L');
        a+=`<path d="M${g.x(2)} ${g.y(200)}H${g.x(5)}V${g.y(80)}L${back}Z" fill="#e4dbc7"/>`;
        a+=P([[g.x(2),g.y(200)],[g.x(5),g.y(200)],[g.x(5),g.y(80)]],C.green)+P(points.map(([v,p])=>[g.x(v),g.y(p)]),C.blue);
        a+=arrow(f,g.x(3),g.y(200),g.x(4),g.y(200),C.green,2.8)+arrow(f,g.x(5),g.y(170),g.x(5),g.y(125),C.green,2.8)+arrow(f,g.x(3.9),g.y(400/3.9),g.x(3.4),g.y(400/3.4),C.blue,2.8);
        for(const [v,p,label,dx,dy]of[[2,200,'A',-16,-14],[5,200,'B',15,-14],[5,80,'C',15,12]])a+=dot(g.x(v),g.y(p))+T(g.x(v)+dx,g.y(p)+dy,label,'font-weight="600" font-size="19"');
        a+=T(g.x(3.6),g.y(157),'≈ 233 J','text-anchor="middle" font-size="21"');
      }
      return svg(f,lang,a);
    }
    if(f.kind==='engine'||f.kind==='pump'){
      const pump=f.kind==='pump',x=280,w=225,cx=x+w/2;
      a+=rect(x,32,w,65,'#ecd0b9',C.orange)+T(cx,59,u(lang,'Kuuma säiliö','Hot reservoir'),'text-anchor="middle" font-size="17" font-weight="600"')+T(cx,82,'T₁','text-anchor="middle" font-size="17"');
      a+=rect(x+15,185,w-30,72,'#dce8d3',C.green)+T(cx,228,pump?u(lang,'Lämpöpumppu','Heat pump'):u(lang,'Lämpövoimakone','Heat engine'),'text-anchor="middle" font-size="18" font-weight="600"');
      a+=rect(x,350,w,65,'#dae7ef',C.blue)+T(cx,378,u(lang,'Kylmä säiliö','Cold reservoir'),'text-anchor="middle" font-size="17" font-weight="600"')+T(cx,401,'T₂ < T₁','text-anchor="middle" font-size="17"');
      a+=pump?arrow(f,cx,174,cx,108,C.orange,4):arrow(f,cx,108,cx,174,C.orange,4);
      a+=pump?arrow(f,cx,339,cx,268,C.blue,4):arrow(f,cx,268,cx,339,C.blue,4);
      a+=pump?arrow(f,694,221,503,221,C.green,4):arrow(f,503,221,694,221,C.green,4);
      a+=T(255,144,pump?u(lang,'Q₁ = 4,0 kJ','Q₁ = 4.0 kJ'):'Q₁ = 1000 J','text-anchor="end" font-size="18"')+T(255,313,pump?u(lang,'Q₂ = 3,0 kJ','Q₂ = 3.0 kJ'):'Q₂ = 700 J','text-anchor="end" font-size="18"');
      a+=T(609,195,pump?u(lang,'W_in = 1,0 kJ','W_in = 1.0 kJ'):'W_out = 300 J','text-anchor="middle" font-size="17"');
      a+=T(609,255,pump?u(lang,'Työtä sisään','Work in'):u(lang,'Työtä ulos','Work out'),'text-anchor="middle" font-size="15"');
      return svg(f,lang,a,454);
    }
    throw new Error('Unknown scientific figure: '+f.kind);
  }
  function drawing(f,lang) {return f.kind==='phase-map'?phaseDiagram(f,lang):graphDrawing(f,lang)||schematicDrawing(f,lang);}
  function extras(f,lang) {
    if(f.kind==='phase-map')return legend([[u(lang,'1 · Sublimoituminen / härmistyminen','1 · Sublimation / deposition'),C.orange],[u(lang,'2 · Sulaminen / jähmettyminen','2 · Melting / freezing'),C.green],[u(lang,'3 · Höyrystyminen / tiivistyminen','3 · Vaporisation / condensation'),C.blue]]);
    if(f.kind==='heating-curve'){
      const names=[u(lang,'Jää lämpenee −10 → 0 °C','Ice warms −10 → 0 °C'),u(lang,'Jää sulaa 0 °C:ssa','Ice melts at 0 °C'),u(lang,'Vesi lämpenee 0 → 100 °C','Water warms 0 → 100 °C'),u(lang,'Vesi höyrystyy 100 °C:ssa','Water vaporises at 100 °C'),u(lang,'Höyry lämpenee 100 → 120 °C','Steam warms 100 → 120 °C')];
      const formula=['\\(mc_{\\mathrm{ice}}\\Delta T\\)','\\(sm\\)','\\(mc_{\\mathrm{water}}\\Delta T\\)','\\(rm\\)','\\(mc_{\\mathrm{steam}}\\Delta T\\)'],energy=[20.9,333,418,2260,40];
      return `<p class="ff-small">${u(lang,'Laskuarvot: c(jää) = 2090, c(vesi) = 4180 ja c(höyry) = 2000 J/(kg·K); s = 333 ja r = 2260 kJ/kg.','Values used: c(ice) = 2090, c(water) = 4180 and c(steam) = 2000 J/(kg·K); s = 333 and r = 2260 kJ/kg.')}</p><div class="ff-table-wrap"><table class="ff-table"><thead><tr><th>${u(lang,'Vaihe','Stage')}</th><th>${u(lang,'Malli','Model')}</th><th>Q (kJ)</th></tr></thead><tbody>${names.map((s,i)=>`<tr><th scope="row">${i+1}. ${s}</th><td>${formula[i]}</td><td>${n(energy[i],lang)}</td></tr>`).join('')}<tr><th scope="row">${u(lang,'Yhteensä','Total')}</th><td>ΣQ</td><td>${n(energy.reduce((a,b)=>a+b,0),lang)}</td></tr></tbody></table></div>`;
    }
    if(f.kind==='expansion-fit')return `<div class="ff-table-wrap"><table class="ff-table"><tbody><tr><th scope="row">ΔT (K)</th>${[15,20,25,30,35,40].map(x=>`<td>${x}</td>`).join('')}</tr><tr><th scope="row">Δl (μm)</th>${[213,284,355,426,497,568].map(x=>`<td>${x}</td>`).join('')}</tr></tbody></table></div>`;
    return '';
  }
  function phaseControls(lang) {
    return `<div class="ff-phase-controls"><div class="ff-control-group" role="group" aria-label="${u(lang,'Aineen tyyppi','Substance type')}">${[['ordinary',u(lang,'Useimmat aineet','Most substances')],['water',u(lang,'Vesi','Water')]].map(([value,label])=>`<button type="button" data-ff-material="${value}" aria-pressed="${value==='ordinary'}" class="${value==='ordinary'?'selected':''}">${label}</button>`).join('')}</div><div class="ff-control-group" role="group" aria-label="${u(lang,'Tutki faasikaaviota','Explore the phase diagram')}">${[['regions',u(lang,'Alueet','Regions')],['triple',u(lang,'Kolmoispiste','Triple point')],['critical',u(lang,'Kriittinen piste','Critical point')],['heat',u(lang,'Lämmitys','Heating')],['low',u(lang,'Pieni paine','Low pressure')],['compress',u(lang,'Puristus','Compression')]].map(([value,label])=>`<button type="button" data-ff-mode="${value}" aria-pressed="${value==='regions'}" class="${value==='regions'?'selected':''}">${label}</button>`).join('')}</div></div>`;
  }
  function card(f,lang) {
    const phase=f.kind==='phase-map';
    return `<article class="ff-card" id="figure-${E(f.id)}" data-ff-id="${E(f.id)}" data-ff-kind="${E(f.kind)}" data-ff-lang="${lang}" data-ff-water="false" data-ff-view="regions"><div class="ff-card-head"><div><p class="ff-eyebrow">${u(lang,'LUE · TULKITSE · SOVELLA','READ · INTERPRET · APPLY')}</p><h3>${E(b(f.title,lang))}</h3></div><button type="button" class="ff-enlarge" data-ff-open>${u(lang,'Suurenna','Enlarge')} ↗</button></div><p class="ff-lead">${E(b(f.lead,lang))}</p>${phase?phaseControls(lang):''}<figure><div class="ff-canvas">${drawing(f,lang)}</div><figcaption>${extras(f,lang)}</figcaption></figure>${phase?`<p class="ff-phase-readout" role="status">${E(phaseText(lang,false,'regions'))}</p>`:''}<div class="ff-reading"><h4>${u(lang,'Näin luet kuvaa','How to read it')}</h4><ol>${f.reading.map(r=>`<li>${E(b(r,lang))}</li>`).join('')}</ol></div>${f.equation?`<div class="ff-equation">${E(eq(f.equation))}</div>`:''}<aside class="ff-pitfall"><strong>${u(lang,'Huomaa','Watch for this')}</strong> ${E(b(f.pitfall,lang))}</aside><div class="ff-check"><p class="ff-eyebrow">${u(lang,'KUVANLUKUTEHTÄVÄ','GRAPH-READING CHECK')}</p><p>${E(b(f.question,lang))}</p><details><summary>${u(lang,'Avaa perusteltu vastaus','Reveal the reasoning')}</summary><p>${E(b(f.answer,lang))}</p></details></div><details class="ff-sources"><summary>${u(lang,'Kuvan lähteet ja rajaus','Figure sources & scope')}</summary><p>${u(lang,'Uudelleen piirretty lähteiden perusteella. Lukuarvoesimerkit ja mittakaava on ilmoitettu kuvan yhteydessä.','Redrawn from the concepts in these sources. Numerical examples and scale assumptions are stated with the figure.')}</p><ul>${f.sources.map(s=>`<li>${s.url?`<a href="${E(s.url)}" target="_blank" rel="noopener">${E(s.document)}</a>`:E(s.document)} · ${u(lang,'s.','pp.')} ${E(s.pages)}</li>`).join('')}</ul>${phase?`<p>${u(lang,'Kriittisen pisteen sanamuodon tarkistus','Critical-point wording verified with')}: <a href="https://iapws.org/faqs/faq1" target="_blank" rel="noopener">IAPWS</a> · <a href="https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams" target="_blank" rel="noopener">OpenStax Chemistry 2e</a></p>`:''}</details></article>`;
  }
  function render(lesson,course,lang) {
    const ids=lesson.figureIds||[],figures=ids.map(id=>course.figures?.find(f=>f.id===id)).filter(Boolean);
    if(!figures.length)return '';
    return `<div class="ff-gallery" aria-label="${u(lang,'Aiheen kuvat ja kuvaajat','Topic diagrams and graphs')}"><p class="ff-gallery-intro">${u(lang,`${figures.length} kuvaa tai kuvaajaa sekä tulkintatehtäviä. Avaa kuva suurempana tarvittaessa.`,`${figures.length} diagrams or graphs with interpretation checks. Enlarge a figure whenever you need a closer look.`)}</p>${figures.map(f=>card(f,lang)).join('')}</div>`;
  }
  function updatePhase(card) {
    const lang=card.dataset.ffLang,water=card.dataset.ffWater==='true',mode=card.dataset.ffView;
    const f={id:card.dataset.ffId,title:{fi:'Faasikaavio',en:'Phase diagram'},lead:{fi:'Havainnollistava p–T-kaavio, ei mittakaavassa.',en:'Schematic p–T diagram, not to scale.'}};
    card.querySelector('.ff-canvas').innerHTML=phaseDiagram(f,lang,water,mode);
    card.querySelector('.ff-phase-readout').textContent=phaseText(lang,water,mode);
    card.querySelectorAll('[data-ff-mode]').forEach(b=>{const on=b.dataset.ffMode===mode;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});
    card.querySelectorAll('[data-ff-material]').forEach(b=>{const on=(b.dataset.ffMaterial==='water')===water;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});
  }
  if(typeof document==='object'){
    document.addEventListener('click',event=>{
      const control=event.target.closest('[data-ff-mode],[data-ff-material],[data-ff-open],[data-ff-close]');if(!control)return;
      const card=control.closest('.ff-card');
      if(control.hasAttribute('data-ff-mode')){card.dataset.ffView=control.dataset.ffMode;updatePhase(card);}
      else if(control.hasAttribute('data-ff-material')){card.dataset.ffWater=String(control.dataset.ffMaterial==='water');updatePhase(card);}
      else if(control.hasAttribute('data-ff-close'))control.closest('dialog').close();
      else if(control.hasAttribute('data-ff-open')){
        let d=document.getElementById('ff-diagram-dialog');
        if(!d){d=document.createElement('dialog');d.id='ff-diagram-dialog';d.className='ff-dialog';document.body.append(d);d.addEventListener('click',event=>{if(event.target===d)d.close();});}
        const lang=card.dataset.ffLang;
        d.innerHTML=`<div class="ff-dialog-head"><h2 id="ff-dialog-title">${E(card.querySelector('h3').textContent)}</h2><button type="button" data-ff-close aria-label="${u(lang,'Sulje kuva','Close diagram')}">×</button></div><p class="ff-dialog-help">${u(lang,'Vieritä sivusuunnassa pienellä näytöllä. Sulje Esc-näppäimellä.','Scroll sideways on a small screen. Press Esc to close.')}</p><div class="ff-dialog-scroll">${card.querySelector('.ff-svg').outerHTML.replaceAll('ff-'+card.dataset.ffId,'ff-'+card.dataset.ffId+'-zoom')}${card.querySelector('.ff-legend')?.outerHTML||''}<p class="ff-small">${card.querySelector('.ff-lead').innerHTML}</p>${card.querySelector('.ff-phase-readout')?`<p class="ff-small">${E(card.querySelector('.ff-phase-readout').textContent)}</p>`:''}</div>`;
        d.setAttribute('aria-labelledby','ff-dialog-title');d.showModal();
      }
    });
  }
  const api=Object.freeze({render,drawing,phaseDiagram,phaseText});
  if(typeof module==='object'&&module.exports)module.exports=api;else root.FysiikkaFigures=api;
})(typeof window==='object'?window:globalThis);
