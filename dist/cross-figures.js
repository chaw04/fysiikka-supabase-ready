/* Interactive original figures for the FY3–FY8 revision themes. */
(() => {
  'use strict';

  const ink = '#213d35', green = '#17684f', rust = '#a04a2c', blue = '#285c79';
  const paper = '#fbfaf5', grid = '#d2ddd1';
  const values = new Map();
  let serial = 0;

  function language(lang) {
    const locale = lang === 'fi' ? 'fi-FI' : 'en-GB';
    return {
      t: (fi, en) => lang === 'fi' ? fi : en,
      n: (x, digits = 0) => x.toLocaleString(locale, {minimumFractionDigits: digits, maximumFractionDigits: digits})
    };
  }
  function escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  }
  const text = (x, y, content, anchor = 'start', fill = ink, size = 13) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" font-size="${size}">${escape(content)}</text>`;
  const line = (x1, y1, x2, y2, color, width = 1.5, dash = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  const point = (x, y, r = 3.5, fill = green, stroke = paper) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
  const diamond = (x, y, r, fill, stroke) =>
    `<path d="M${x} ${y-r} l${r} ${r} -${r} ${r} -${r} -${r}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`;
  const path = (d, color, width = 2.5, dash = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

  // The arrow tip stays at the physical endpoint. Shaft lengths may therefore be compared.
  function arrow(x1, y1, x2, y2, color, width = 2.5) {
    const length = Math.hypot(x2 - x1, y2 - y1);
    if (length < 1) return '';
    const dx = (x2 - x1) / length, dy = (y2 - y1) / length;
    const head = Math.min(length * 0.52, 8), half = head * 0.48;
    const x = x2 - head * dx, y = y2 - head * dy;
    return line(x1, y1, x, y, color, width) +
      `<polygon points="${x2},${y2} ${x-dy*half},${y+dx*half} ${x+dy*half},${y-dx*half}" fill="${color}"/>`;
  }
  function fieldCrosses(x0, y0, nx, ny, spacing) {
    let marks = '';
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = x0 + i * spacing, y = y0 + j * spacing;
      marks += line(x-2.5, y-2.5, x+2.5, y+2.5, '#839d93', 1.4) +
               line(x-2.5, y+2.5, x+2.5, y-2.5, '#839d93', 1.4);
    }
    return marks;
  }

  // Fixed domains keep slopes, areas and vector lengths comparable as a slider moves.
  function axes({xRange, yRange, xTicks, yTicks, xTitle, yTitle, formatX, formatY}) {
    const left = 49, right = 337, top = 28, bottom = 158;
    const X = x => left + (right-left) * (x-xRange[0]) / (xRange[1]-xRange[0]);
    const Y = y => bottom - (bottom-top) * (y-yRange[0]) / (yRange[1]-yRange[0]);
    let frame = text(left, 16, yTitle, 'start', ink, 13);
    for (const v of yTicks) frame += line(left, Y(v), right, Y(v), grid, 1) +
      text(left-6, Y(v)+4, formatY(v), 'end', ink, 12);
    for (const v of xTicks) frame += line(X(v), bottom, X(v), bottom+4, ink) +
      text(X(v), bottom+19, formatX(v), 'middle', ink, 12);
    frame += line(left, top, left, bottom, ink) + line(left, bottom, right, bottom, ink) +
      text((left+right)/2, 198, xTitle, 'middle', ink, 13);
    return {X, Y, frame, top, bottom};
  }
  function curve(a, from, to, count, fn, color, width = 2.5, dash = '') {
    const commands = [];
    for (let i = 0; i <= count; i++) {
      const x = from + (to-from)*i/count;
      commands.push(`${i ? 'L' : 'M'}${a.X(x).toFixed(2)} ${a.Y(fn(x)).toFixed(2)}`);
    }
    return path(commands.join(' '), color, width, dash);
  }
  const cursor = (a, x) => line(a.X(x), a.top, a.X(x), a.bottom, '#6b786b', 1.3, '3 4');

  function heater(time, {t, n}) {
    const hot = x => 34.60 + 0.040*x, cold = x => 35.10 - 0.010*x;
    const a = axes({xRange:[0,20], yRange:[34.5,35.5], xTicks:[0,5,10,15,20], yTicks:[34.5,35,35.5],
      xTitle:t('Aika t (s)','Time t (s)'), yTitle:t('Lämpötila (°C)','Temperature (°C)'), formatX:x=>n(x), formatY:y=>n(y,1)});
    return {
      title:t('Lämmitys- ja jäähtymiskäyrät','Heating and cooling curves'),
      caption:t('Kuvaajassa on kaksi erillistä mittausta lähellä 35 °C:ta. Lämmittimen teho on ensimmäisessä 100 W ja toisessa 0 W.',
        'The two runs were recorded separately near 35 °C. The heater supplied 100 W in the first run and was switched off in the second.'),
      label:t('Aika mittauksen alusta','Time from the start of each run'), value:n(time)+' s',
      diagram:a.frame + cursor(a,time) + curve(a,0,20,1,hot,rust) + curve(a,0,20,1,cold,green,2.5,'6 4') +
        diamond(a.X(time),a.Y(cold(time)),6,paper,green) + point(a.X(time),a.Y(hot(time)),3.3,rust),
      legend:[['rust',t('Lämmitys','Heating')],['dash',t('Jäähtyminen','Cooling')]],
      facts:[[t('Lämmitys','Heating'),n(hot(time),2)+' °C'],[t('Jäähtyminen','Cooling'),n(cold(time),2)+' °C']]
    };
  }

  function orbit(height, {t, n}) {
    const radius = 6000 + height;
    const mu = 8*(6000000**2), speed = Math.sqrt(mu/(radius*1000));
    const period = 2*Math.PI*radius*1000/speed/3600;
    const cx = 145, cy = 101, planet = 43, orbitRadius = planet*radius/6000;
    const x = cx+orbitRadius;
    const body = `<circle cx="${cx}" cy="${cy}" r="${orbitRadius}" fill="none" stroke="#829b90" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="${cx}" cy="${cy}" r="${planet}" fill="#dce7d7" stroke="${green}" stroke-width="1.7"/>` +
      line(cx,cy,cx-planet,cy,green,1.5) + point(cx,cy,2.4,green) + text(cx-22,cy-6,'R','middle') +
      arrow(x,cy,x,cy-44*speed/6000,green) +
      arrow(x,cy,x-34*(8000/radius)**2,cy,rust) + point(x,cy,4,ink) +
      text(x+7,cy-28,'v','start',green,16) + text(x-20,cy+18,'F','end',rust,16);
    return {
      title:t('Korkeus ja ympyrärata','Altitude and circular motion'),
      caption:t('Pallomaisen planeetan säde on 6 000 km. Putoamiskiihtyvyys sen pinnalla on 8,00 m/s². Tarkastele nopeuden ja gravitaatiovoiman suuntia radan oikealla reunalla.',
        'The spherical planet has a radius of 6,000 km and a surface gravity of 8.00 m/s². Look at the directions of velocity and gravity on the right of the orbit.'),
      label:t('Korkeus pinnasta h','Altitude above the surface h'), value:n(height)+' km', diagram:body,
      legend:[['green',t('v · nopeus radan tangentin suuntaan','v · velocity along the tangent')],['rust',t('F · gravitaatiovoima keskustaan','F · gravity towards the centre')]],
      facts:[[t('Radan säde r','Orbit radius r'),n(radius)+' km'],[t('Ratanopeus v','Orbital speed v'),n(speed/1000,2)+' km/s'],[t('Kiertoaika T','Orbital period T'),n(period,2)+' h']]
    };
  }

  function buoyancy(depth,{t,n}) {
    const volume = h => 2.40*100000/(100000+1000*9.81*h);
    const up = h => 9.81*volume(h), weight = 1.20*9.81;
    const net = up(depth)-weight;
    const a = axes({xRange:[0,20],yRange:[0,25],xTicks:[0,5,10,15,20],yTicks:[0,5,10,15,20,25],
      xTitle:t('Syvyys h (m)','Depth h (m)'),yTitle:t('Voiman suuruus (N)','Force magnitude (N)'),formatX:x=>n(x),formatY:y=>n(y)});
    const resultant = Math.abs(net) < 0.005 ? t('≈ 0 N (tasapaino)','≈ 0 N (balance)') :
      n(Math.abs(net),2)+' N '+(net>0?t('ylös','up'):t('alas','down'));
    return {
      title:t('Kokoon puristuva pussi vedessä','A flexible bag under water'),
      caption:t('Suljetun pussin kokonaismassa on 1,20 kg. Kaasun tilavuus on 2,40 l paineessa 100 kPa. Kaasun lämpötila pysyy vakiona ja sen paine seuraa ympäröivän veden painetta.',
        'The sealed bag has a total mass of 1.20 kg. Its gas occupies 2.40 L at 100 kPa. The gas stays at a constant temperature and follows the water pressure.'),
      label:t('Syvyys pinnasta','Depth below the surface'),value:n(depth,1)+' m',
      diagram:a.frame + cursor(a,depth) + curve(a,0,20,70,up,green) +
        line(a.X(0),a.Y(weight),a.X(20),a.Y(weight),rust,2.5,'6 4') +
        point(a.X(depth),a.Y(up(depth)),4,green),
      legend:[['green',t('N · noste','N · buoyant force')],['rust-dash',t('G · paino','G · weight')]],
      facts:[[t('Tilavuus V','Gas volume V'),n(volume(depth),2)+' L'],[t('Noste N','Buoyant force N'),n(up(depth),2)+' N'],[t('Kokonaisvoima','Net force'),resultant]]
    };
  }

  function waves(delta,{t,n}) {
    const phase = 2*Math.PI*delta/0.50, angle = ms => 2*Math.PI*680*ms/1000;
    const one = ms => Math.sin(angle(ms)), two = ms => Math.sin(angle(ms)-phase);
    const a = axes({xRange:[0,3],yRange:[-2.1,2.1],xTicks:[0,1,2,3],yTicks:[-2,-1,0,1,2],
      xTitle:t('Aika t (ms)','Time t (ms)'),yTitle:t('Signaali / A','Signal / A'),formatX:x=>n(x),formatY:y=>n(y)});
    return {
      title:t('Kahden ääniaallon summa','Two sound waves at one receiver'),
      caption:t('Kaksi samassa vaiheessa värähtelevää lähdettä tuottaa 680 Hz:n ääntä. Aaltojen amplitudi A on sama vastaanottimessa. Aallonpituus on 0,50 m.',
        'Two sources in phase produce sound at 680 Hz. Each wave has the same amplitude A at the receiver. The wavelength is 0.50 m.'),
      label:t('Matkaero Δs','Path difference Δs'),value:n(delta,2)+' m',
      diagram:a.frame + curve(a,0,3,128,one,green,2,'6 4') + curve(a,0,3,128,two,rust,2,'1 4') +
        curve(a,0,3,128,x=>one(x)+two(x),ink,2.7),
      legend:[['dash',t('Aalto 1','Wave 1')],['dot',t('Aalto 2','Wave 2')],['ink',t('Summa','Sum')]],
      facts:[[t('Vaihe-ero','Phase difference'),n(360*delta/0.50)+'°'],
        [t('Summan amplitudi / A','Resultant amplitude / A'),n(2*Math.abs(Math.cos(phase/2)),2)]]
    };
  }

  function ions(voltage,{t,n}) {
    const charge = 1.60e-19, mass = 6.64e-27, B = 0.250;
    const speed = Math.sqrt(2*charge*voltage/mass), radius = mass*speed/(charge*B)*100;
    const px = 17, r = radius*px, x = 119, y = 167;
    const centerY = y-r;
    const orbitPath = `M${x} ${y} A${r} ${r} 0 0 0 ${x+r} ${centerY} A${r} ${r} 0 0 0 ${x} ${y-2*r}`;
    const body = `<rect x="${x}" y="10" width="212" height="178" fill="#ebf2e8" rx="3"/>` +
      fieldCrosses(131,22,8,7,25) + line(x,10,x,188,'#94aa9c',1.5,'4 4') +
      path(orbitPath,green,3) + arrow(x-68,y,x-5,y,ink) + arrow(x,y,x,y-Math.min(38,r),rust) +
      line(x,centerY,x+r,centerY,ink,1.2,'3 3') + point(x,centerY,2.6,ink) +
      point(x,y,4.2,green) + text(x-34,y-7,'v','middle',ink,15) + text(x-5,y-17,'Fₘ','end',rust,15) +
      text(x+r/2,centerY-5,'r','middle') + text(305,34,'B ⊗','end',ink,14) +
      line(248,173,248+2*px,173,ink,2) + line(248,169,248,177,ink,2) +
      line(248+2*px,169,248+2*px,177,ink,2) + text(248+px,191,'2 cm','middle',ink,12);
    return {
      title:t('Positiivinen ioni magneettikentässä','A positive ion in a magnetic field'),
      caption:t('Levosta kiihdytetty ioni saapuu oikealle magneettikenttään. Ristit kuvaavat kohti kuvan tasoa sisään suuntautuvaa kenttää (0,250 T). Magneettinen voima kaartaa radan ylöspäin.',
        'The ion accelerates from rest and enters the field moving right. Crosses mark a field of 0.250 T directed into the page. The magnetic force bends the path upwards.'),
      label:t('Kiihdytysjännite U','Accelerating voltage U'),value:n(voltage)+' V', diagram:body,
      legend:[['green',t('Ionin rata','Ion path')],['rust',t('Fₘ · voima kentän rajalla','Fₘ · force at entry')]],
      facts:[[t('Nopeus kentässä','Speed in the field'),n(speed/1000,1)+' km/s'],[t('Radan säde r','Path radius r'),n(radius,2)+' cm']]
    };
  }

  function brake(speed,{t,n}) {
    const emf = 0.30*0.50*speed, current = emf/0.60, force = current*0.30*0.50;
    const x = 214, top = 50, bottom = 156, middle = 106;
    let body = fieldCrosses(99,63,5,4,25) +
      path('M289 50H71V86 M71 120V156H289',ink,3) +
      `<rect x="65" y="86" width="12" height="34" fill="${paper}" stroke="${ink}" stroke-width="2.2"/>` +
      text(57,108,'R','end') + line(x,top-4,x,bottom+4,green,6) +
      point(x,top,3.5,ink) + point(x,bottom,3.5,ink) + text(271,99,'B ⊗','middle');
    if (speed > 0) {
      body += arrow(x,32,x+17+5*speed,32,ink) + text(x+17+5*speed+4,36,'v','start',ink,15) +
        arrow(x+11,137,x+11,92,green) + text(x+17,122,'i','start',green,16) +
        arrow(x,middle,x-19-5*speed,middle,rust) + text(x-15,middle-7,'Fₘ','end',rust,15);
    }
    return {
      title:t('Liikkuva sauva kiskoilla','A conducting rod moving on rails'),
      caption:t('Vasemmalta suljetun piirin resistanssi on 0,60 Ω ja kiskoväli 0,30 m. Kenttä (0,50 T) suuntautuu kuvan tasoon. Sauva liikkuu oikealle.',
        'The circuit is closed on the left. Its resistance is 0.60 Ω and the rails are 0.30 m apart. The field (0.50 T) points into the page. The rod moves to the right.'),
      label:t('Sauvan nopeus v','Rod speed v'),value:n(speed,1)+' m/s',diagram:body,
      legend:[['green',t('i · virta sauvassa','i · current in the rod')],['rust',t('Fₘ · jarruttava voima','Fₘ · braking force')]],
      facts:[[t('Induktiojännite e','Induced voltage e'),n(emf,2)+' V'],[t('Induktiovirta i','Induced current i'),n(current,2)+' A'],[t('Jarruvoima','Braking force'),n(force,3)+' N']]
    };
  }

  const voltages = [0,8,10,12,14], currents = [7.5,7.3,7.0,5.2,0];
  const times = [0,2,4,6,8], gross = [821,414,225,119,71], background = 20;
  function solar(index,{t,n}) {
    const power = voltages.map((v,i)=>v*currents[i]), highest = power.indexOf(Math.max(...power));
    const a = axes({xRange:[0,14],yRange:[0,80],xTicks:[0,4,8,12,14],yTicks:[0,20,40,60,80],
      xTitle:t('Jännite U (V)','Voltage U (V)'),yTitle:t('Sähköteho P (W)','Output power P (W)'),formatX:x=>n(x),formatY:y=>n(y)});
    let body = a.frame + cursor(a,voltages[index]);
    voltages.forEach((u,i)=>{
      body += i===highest ? diamond(a.X(u),a.Y(power[i]),5.5,green,ink) : point(a.X(u),a.Y(power[i]),4.2,green);
    });
    body += point(a.X(voltages[index]),a.Y(power[index]),8,'none',rust);
    return {
      title:t('Aurinkopaneelin mitattu teho','Measured output of a solar panel'),
      caption:t('Jokainen piste on yksi kuormitusmittaus. Paneelin pinta-ala on 0,50 m² ja siihen osuva säteilyteho pinta-alayksikköä kohti on 800 W/m².',
        'Each point is a measurement at a different load. The panel area is 0.50 m² and the incident light supplies 800 W per square metre.'),
      label:t('Mitattu jännite U','Measured voltage U'),value:n(voltages[index])+' V', diagram:body,
      legend:[['diamond',t('Suurin mitattu teho','Highest measured power')],['ring',t('Valittu mittaus','Selected measurement')]],
      facts:[[t('Virta I','Current I'),n(currents[index],1)+' A'],[t('Teho P','Power P'),n(power[index],1)+' W'],[t('Hyötysuhde η','Efficiency η'),n(power[index]/400*100,1)+' %']],
      table:{headers:['U (V)','I (A)','P (W)'],rows:voltages.map((u,i)=>[n(u),n(currents[i],1),n(power[i],1)])}
    };
  }

  function decay(index,{t,n}) {
    const a = axes({xRange:[-0.65,8.65],yRange:[0,900],xTicks:times,yTicks:[0,200,400,600,800],
      xTitle:t('Mittauksen alkuaika t (min)','Start of the count t (min)'),yTitle:t('Impulsseja 10 s:n aikana','Counts in 10 s'),formatX:x=>n(x),formatY:y=>n(y)});
    let body = a.frame;
    times.forEach((time,i)=>{
      const x = a.X(time)-10, yAll = a.Y(gross[i]), yNet = a.Y(gross[i]-background);
      body += `<rect x="${x}" y="${yNet}" width="20" height="${a.bottom-yNet}" fill="${green}"/>
        <rect x="${x}" y="${yAll}" width="20" height="${yNet-yAll}" fill="${rust}"/>`;
      if(i===index) body += `<rect x="${x-3}" y="${yAll-3}" width="26" height="${a.bottom-yAll+4}" rx="2" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
    });
    return {
      title:t('Taustan vähentäminen säteilymittauksessa','Removing background counts'),
      caption:t('Jokainen pylväs esittää 10 s:n mittauksen kokonaismäärää. Erillisessä 100 s:n taustamittauksessa havaittiin 200 impulssia. Yhden pylvään arvioitu tausta on siis 20 impulssia.',
        'Each bar shows the total counts in 10 s. A separate background run gave 200 counts in 100 s, so the estimated background per bar is 20 counts.'),
      label:t('Mittauksen alkuaika t','Start of the count t'),value:n(times[index])+' min',diagram:body,
      legend:[['green-block',t('Taustakorjattu määrä','Background-corrected count')],['rust-block',t('Arvioitu tausta','Estimated background')]],
      facts:[[t('Mitattu','Measured'),n(gross[index])],[t('Arvioitu tausta','Estimated background'),n(background)],[t('Taustakorjattu','Corrected'),n(gross[index]-background)]],
      table:{headers:['t (min)',t('Mitattu','Measured'),t('Korjattu','Corrected')],rows:times.map((x,i)=>[n(x),n(gross[i]),n(gross[i]-background)])}
    };
  }

  const models = {
    heater:{min:0,max:20,step:1,initial:10,draw:heater},
    orbit:{min:500,max:6000,step:100,initial:2000,draw:orbit},
    buoyancy:{min:0,max:20,step:0.1,initial:10.2,draw:buoyancy},
    waves:{min:0,max:1,step:0.01,initial:0.25,draw:waves},
    ions:{min:100,max:1500,step:50,initial:500,draw:ions},
    brake:{min:0,max:8,step:0.5,initial:4,draw:brake},
    solar:{min:0,max:4,step:1,initial:2,draw:solar},
    decay:{min:0,max:4,step:1,initial:2,draw:decay}
  };

  function svgHtml(view, uid) {
    const readings = view.facts.map(([label,value])=>`${label} ${value}`).join('. ');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 207" width="360" height="207" role="img" aria-labelledby="${uid}-title ${uid}-desc">
      <title id="${uid}-title">${escape(view.title)}</title><desc id="${uid}-desc">${escape(view.caption+' '+view.label+' '+view.value+'. '+readings+'.')}</desc>
      ${view.diagram}</svg>`;
  }
  const factsHtml = view => view.facts.map(([label,value])=>
    `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('');
  function measurements(table, t) {
    if (!table) return '';
    return `<details class="xfig-table"><summary>${t('Näytä mittaustaulukko','Show the measurements')}</summary>
      <table><caption class="xfig-sr">${t('Alkuperäiset mittaukset ja niistä lasketut arvot','Original measurements and calculated values')}</caption>
        <thead><tr>${table.headers.map(h=>`<th scope="col">${escape(h)}</th>`).join('')}</tr></thead>
        <tbody>${table.rows.map(row=>`<tr>${row.map(cell=>`<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
  }
  function render(id, lang) {
    if (!Object.hasOwn(models, id)) return '';
    const model = models[id], value = values.get(id) ?? model.initial;
    const loc = language(lang), view = model.draw(value,loc), uid = 'xf-'+id+'-'+(++serial);
    return `<figure class="xfig" data-cross-figure="${id}" data-cross-uid="${uid}">
      <figcaption><strong>${escape(view.title)}</strong><p>${escape(view.caption)}</p></figcaption>
      <div class="xfig-plot" data-cross-plot>${svgHtml(view,uid)}</div>
      <ul class="xfig-legend" aria-label="${loc.t('Selite','Diagram key')}">${view.legend.map(([symbol,label])=>
        `<li><i class="xfig-key xfig-key-${symbol}" aria-hidden="true"></i>${escape(label)}</li>`).join('')}</ul>
      <div class="xfig-controls"><div class="xfig-slider-title"><label for="${uid}-range">${escape(view.label)}</label><output for="${uid}-range" data-cross-value>${escape(view.value)}</output></div>
        <input id="${uid}-range" data-cross-range="${id}" type="range" min="${model.min}" max="${model.max}" step="${model.step}" value="${value}" aria-valuetext="${escape(view.value)}"></div>
      <dl class="xfig-values" data-cross-facts aria-live="polite" aria-atomic="true">${factsHtml(view)}</dl>
      ${measurements(view.table,loc.t)}</figure>`;
  }
  function update(input, lang) {
    const figure = input.closest('[data-cross-figure]');
    if (!figure) return;
    const id = figure.dataset.crossFigure;
    if (!Object.hasOwn(models, id)) return;
    const model = models[id], value = Number(input.value);
    if (!Number.isFinite(value) || value<model.min || value>model.max) return;
    values.set(id,value);
    const view = model.draw(value,language(lang));
    figure.querySelector('[data-cross-plot]').innerHTML = svgHtml(view,figure.dataset.crossUid);
    figure.querySelector('[data-cross-value]').textContent = view.value;
    figure.querySelector('[data-cross-facts]').innerHTML = factsHtml(view);
    input.setAttribute('aria-valuetext',view.value);
  }

  window.CrossFigures = {render,update};
})();
