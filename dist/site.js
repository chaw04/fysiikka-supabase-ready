/* Main bilingual revision app. Stored study records retain their original keys. */
(() => {
  'use strict';
  const incoming=location.hash.slice(1).split('/');
  if(['applications','practice','labs','exam'].includes(incoming[0])){location.replace(new URL('revision/'+location.hash,document.baseURI).href);return;}
  if(incoming[0]==='lesson')history.replaceState(null,'',`#course/3/${incoming[1]||'systems'}/${({example:'examples',practice:'practice',formulas:'formulas',visuals:'visuals'})[incoming[2]]||'theory'}`);
  if(incoming[0]==='home')history.replaceState(null,'','#library');
  const KEY = 'fysiikka-layout-v1';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fresh = {lang:'en', completed:[], saved:[], notes:{}, answers:{}, sessions:[], goal:4, resume:'capacity', timer:null};
  let state, hadStoredState=false;
  function readStoredState() {
    try { const raw=localStorage.getItem(KEY);hadStoredState=!!raw;state={...fresh,...JSON.parse(raw||'{}')}; } catch { hadStoredState=false;state={...fresh}; }
    state.lang = state.lang === 'fi' ? 'fi' : 'en';
    for (const k of ['completed','saved','sessions','briefCompleted']) if (!Array.isArray(state[k])) state[k] = [];
    for (const k of ['notes','answers']) if (!state[k] || typeof state[k] !== 'object' || Array.isArray(state[k])) state[k] = {};
    state.goal = Number.isFinite(state.goal) && state.goal >= 1 && state.goal <= 40 ? state.goal : 4;
    if (state.timer && ((state.timer.mode !== 'stopwatch' && (!Number.isFinite(state.timer.duration) || state.timer.duration < 60)) || !Number.isFinite(state.timer.elapsed) || state.timer.elapsed < 0 || !['running','paused'].includes(state.timer.status) || (state.timer.status === 'running' && !Number.isFinite(state.timer.startedAt)))) state.timer = null;
    state.sessions = state.sessions.filter(s => s && typeof s.id === 'string' && Number.isFinite(s.seconds) && s.seconds > 0 && Number.isFinite(s.end));
  }
  readStoredState();
  let course, courses={}, allLessons=[], route, focusMode = false, menuOpen = false, sampleWeek = false, formulaGroup = -1;
  let observer, toastTimeout, lastView = '', storageWarned = false;
  const t = (fi, en) => state.lang === 'fi' ? fi : en;
  const l = value => value && typeof value === 'object' ? (value[state.lang] || value.en || value.fi || '') : value || '';
  const M = (tex, block = false) => `${block ? '\\[' : '\\('}${tex}${block ? '\\]' : '\\)'}`;
  const number = (value, digits = 1) => new Intl.NumberFormat(state.lang === 'fi' ? 'fi-FI' : 'en-GB', {maximumFractionDigits:digits}).format(value);
  const icons = {
    arrow:'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6', down:'m6 9 6 6 6-6', chevron:'m9 5 7 7-7 7',
    book:'M4 4h6c2 0 2 2 2 2s0-2 2-2h6v15h-6c-2 0-2 2-2 2s0-2-2-2H4Z M12 6v15',
    clock:'M12 8v5l3 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', search:'M15 15l6 6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    chart:'M4 4v16h17 M8 15v-4m5 4V7m5 8v-6', bookmark:'M6 3h12v18l-6-4-6 4Z',
    formula:'M5 4h14M5 20h14M17 4l-9 8 9 8', globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3c5 5 5 13 0 18-5-5-5-13 0-18',
    check:'m5 12 4 4L19 6', circle:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    light:'M9 18h6m-5 3h4 M8 14c-5-5-1-11 4-11s9 6 4 11l-1 2H9Z',
    graph:'M4 3v17h17M6 16l5-6 4 2 5-8', edit:'m15 5 4 4M4 20l4-1L20 7a2 2 0 0 0-4-4L4 15Z',
    example:'M5 3h14v18H5Z M8 7h8M8 11h8m-8 4h5', practice:'M9 4h6v4H9Z M8 5H5v16h14V5h-3 M8 13l2 2 5-5',
    close:'m6 6 12 12M6 18 18 6', menu:'M4 6h16M4 12h16M4 18h16',
    focus:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5 M9 12h6m-3-3v6',
    play:'m9 5 11 7-11 7Z', pause:'M8 5v14M16 5v14', stop:'M5 5h14v14H5Z',
    target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 11v2',
    info:'M12 11v6m0-10v.1 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    layers:'m3 8 9-5 9 5-9 5Zm0 5 9 5 9-5m-18 5 9 5 9-5', spark:'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z',
    warning:'M12 3 2 21h20Z M12 9v5m0 3v.1', export:'M12 3v12m-5-5 5 5 5-5 M4 16v5h16v-5'
  };
  const I = (name, cls = '') => `<svg viewBox="0 0 24 24" class="icon ${cls}" aria-hidden="true"><path d="${icons[name] || icons.book}"/></svg>`;
  const books = [
    {n:3,name:{fi:'Energia ja lämpö',en:'Energy and heat'},word:{fi:'Lämpö.',en:'Heat.'},desc:{fi:'Energian säilyminen, lämpöilmiöt ja termodynamiikka.',en:'Energy conservation, thermal phenomena and thermodynamics.'}},
    {n:4,name:{fi:'Voima ja liike',en:'Force and motion'},word:{fi:'Liike.',en:'Motion.'},desc:{fi:'Vuorovaikutukset, Newtonin lait ja liikemäärä.',en:'Interactions, Newton’s laws and momentum.'},topics:[['Liikkeen kuvaaminen','Describing motion'],['Newtonin lait','Newton’s laws'],['Kitka ja vastusvoimat','Friction and drag'],['Työ ja mekaaninen energia','Work and mechanical energy'],['Liikemäärä ja impulssi','Momentum and impulse']]},
    {n:5,name:{fi:'Jaksollinen liike ja aallot',en:'Periodic motion and waves'},word:{fi:'Aallot.',en:'Waves.'},desc:{fi:'Värähtely, ympyräliike ja aaltojen käyttäytyminen.',en:'Oscillations, circular motion and wave behaviour.'},topics:[['Ympyräliike','Circular motion'],['Harmoninen värähtely','Harmonic oscillations'],['Mekaaniset aallot','Mechanical waves'],['Interferenssi ja seisovat aallot','Interference and standing waves'],['Ääni ja Dopplerin ilmiö','Sound and the Doppler effect']]},
    {n:6,name:{fi:'Sähkö',en:'Electricity'},word:{fi:'Sähkö.',en:'Charge.'},desc:{fi:'Sähkökenttä, virtapiirit ja sähköenergia.',en:'Electric fields, circuits and electrical energy.'},topics:[['Sähkövaraus ja sähkökenttä','Charge and electric fields'],['Jännite ja potentiaali','Voltage and potential'],['Virta ja resistanssi','Current and resistance'],['Virtapiirien mallintaminen','Modelling circuits'],['Sähköteho ja energia','Electrical power and energy']]},
    {n:7,name:{fi:'Sähkömagnetismi ja valo',en:'Electromagnetism and light'},word:{fi:'Valo.',en:'Light.'},desc:{fi:'Magneettikentät, induktio ja valon aaltoluonne.',en:'Magnetic fields, induction and the wave nature of light.'},topics:[['Magneettikenttä','Magnetic fields'],['Varattu hiukkanen kentässä','Charged particles in fields'],['Sähkömagneettinen induktio','Electromagnetic induction'],['Vaihtovirta','Alternating current'],['Valon heijastuminen ja taittuminen','Reflection and refraction'],['Valon interferenssi ja diffraktio','Interference and diffraction of light']]},
    {n:8,name:{fi:'Aine, säteily ja kvantittuminen',en:'Matter, radiation and quantisation'},word:{fi:'Kvantit.',en:'Quanta.'},desc:{fi:'Kvantti-ilmiöt, atomit, ydinreaktiot ja säteily.',en:'Quantum phenomena, atoms, nuclear reactions and radiation.'},topics:[['Kvantittuminen ja fotoni','Quantisation and photons'],['Valosähköinen ilmiö','The photoelectric effect'],['Atomin energiatasot','Atomic energy levels'],['Radioaktiivisuus','Radioactivity'],['Ydinreaktiot ja energia','Nuclear reactions and energy']]}
  ];
  const sections = (n = route?.n || 3) => [
    ['theory', t('Teoria','Explanation'),'book'],['concepts',t('Käsitteet','Concepts'),'light'],
    ['formulas',t('Kaavat','Formulas'),'formula'],['visuals',t('Kuvat ja kuvaajat','Diagrams & graphs'),'graph'],
    ['examples',t('Esimerkit','Examples'),'example'],['practice',t('Harjoittele','Practise'),'practice']
  ];
  function save(silent = false) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      if (!silent) window.dispatchEvent(new CustomEvent('fysiikka:local-progress-changed', { detail: { key: KEY } }));
    } catch { if (!storageWarned) { toast(t('Selaimen tallennustila ei ole käytettävissä. Muutokset säilyvät vain tässä istunnossa.','Browser storage is unavailable. Changes will last for this visit only.')); storageWarned = true; } }
  }
  function toast(message) {
    const el = $('#toast'); el.textContent = message; el.classList.add('visible');
    clearTimeout(toastTimeout); toastTimeout = setTimeout(() => el.classList.remove('visible'), 3500);
  }
  function math(root = document) {
    if (!window.renderMathInElement) return;
    renderMathInElement(root, {delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false,trust:false,ignoredTags:['script','noscript','style','textarea','pre','code','option'],preProcess:tex => state.lang === 'fi' ? tex.replace(/(\d)\.(\d)/g,'$1{,}$2') : tex});
  }
  function getRoute() {
    const a = location.hash.slice(1).split('/');
    if (a[0] === 'cross-revision') return {page:a[0], n:0, id:a[1] || '', section:a[2] || ''};
    const page = ['library','course','study','saved','formulas','resources','exam-practice','exam-analysis','exam-focus','exam-topic'].includes(a[0]) ? a[0] : 'library';
    const n = books.some(b => b.n === +a[1]) ? +a[1] : page.startsWith('exam-') ? 0 : 3;
    if (page === 'exam-analysis' && a[1] !== undefined) {
      const year = /^20[0-9]{2}$/.test(a[2]) ? a[2] : 'all';
      const season = ['k','s'].includes(a[3]) ? a[3] : 'all';
      return {page,n,analysis:{book:n,year,season}};
    }
    const legacyTopics = {5: ['fy5-circular', 'fy5-spring', 'fy5-waves', 'fy5-standing', 'fy5-sound'],
      6: ['fy6-field', 'fy6-potential', 'fy6-current', 'fy6-kirchhoff', 'fy6-power']};
    const id = page === 'course' && legacyTopics[n] && /^topic-[0-4]$/.test(a[2])
      ? legacyTopics[n][Number(a[2].slice(6))] : a[2] || '';
    const examItem = page === 'exam-practice' && /^\d+\.\d+$/.test(a[3]) ? a[3] : '';
    return {page,n,id,examItem,year:/^(all|20[0-9]{2})$/.test(a[3])?a[3]:'all',season:['k','s'].includes(a[4])?a[4]:'all',section:sections(n).some(s => s[0] === a[3]) ? a[3] : 'theory'};
  }
  function topicById(id) { return allLessons.find(s => s.id === id); }
  const forTopic = s => courses[s?.courseNumber || 3];
  const link = (id, section = 'theory') => `#course/${topicById(id)?.courseNumber || 3}/${id}/${section}`;
  const progressFor = n => { const lessons=courses[n]?.lessons||[]; const done=lessons.filter(s=>state.completed.includes(s.id)).length; return {total:lessons.length,done,percent:lessons.length?done/lessons.length*100:0}; };
  function header() {
    const p = route.page;
    return `<header class="app-header">
      <div class="header-inner"><a class="brand" href="#library" aria-label="Fysiikka — ${t('kirjasto','library')}"><span class="brand-mark" aria-hidden="true">φ</span><span>fysiikka<small>${t('YMMÄRRÄ. OIVALLA. KERTAA.','UNDERSTAND. CONNECT. REVISE.')}</small></span></a>
      <nav class="main-nav" aria-label="${t('Päänavigaatio','Main navigation')}">
      <a class="nav-link ${['library','course'].includes(p)?'active':''}" href="#library" ${['library','course'].includes(p)?'aria-current="page"':''}>${t('Kirjasto','Course library')}</a>
      <a class="nav-link ${p==='study'?'active':''}" href="#study" ${p==='study'?'aria-current="page"':''}>${t('Oma opiskelu','My study')}</a>
      <a class="nav-link ${p==='formulas'?'active':''}" href="#formulas/${courses[route.n]?route.n:3}" ${p==='formulas'?'aria-current="page"':''}>${t('Kaavakokoelma','Formula sheet')}</a>
      <a class="nav-link ${p==='exam-practice'?'active':''}" href="#exam-practice/0">${t('YO-harjoittelu','Exam practice')}</a><a class="nav-link ${['exam-analysis','exam-topic'].includes(p)?'active':''}" href="#exam-analysis">${t('Koeanalyysi','Exam analysis')}</a></nav><div class="header-tools">
      ${state.timer?`<a href="#study" class="tiny-timer">${I('clock')}<span data-timer-digits>${timerText()}</span></a>`:''}
      <button class="search-button" data-action="search" aria-label="${t('Hae aihetta','Search topics')}">${I('search')}<span>${t('Hae','Search')}</span><kbd>/</kbd></button>
      <div class="lang-switch" role="group" aria-label="${t('Kieli','Language')}"><button data-action="lang" data-lang="fi" class="${state.lang==='fi'?'active':''}" aria-pressed="${state.lang==='fi'}">FI</button><button data-action="lang" data-lang="en" class="${state.lang==='en'?'active':''}" aria-pressed="${state.lang==='en'}">EN</button></div>
      <div id="auth-header-slot" class="fys-account-slot"><a href="#saved" class="avatar" aria-label="${t('Tallennetut aiheet','Saved topics')}">C</a></div></div></div></header>`;
  }
  function footer() {
    return `<footer class="site-footer"><div class="page-width"><span>fysiikka <span aria-hidden="true">/</span> ${t('Suunniteltu ymmärtämistä varten.','Designed for understanding.')}</span><span>${t('FY3–FY8 · Lukion fysiikka · Suomi / English','FY3–FY8 · Finnish upper secondary physics · Suomi / English')}</span><a href="#resources">${t('Lähteet ja lisenssi','Sources & licence')}</a></div></footer>`;
  }
  function bookCard(b) {
    const stats=progressFor(b.n), available=!!courses[b.n];
    return `<article class="book-card"><a class="book-link" href="#course/${b.n}" aria-label="${t('Avaa','Open')} FY${b.n}: ${e(l(b.name))}"><div class="book-art"><img src="assets/covers/fy${b.n}.svg" alt="" loading="${b.n<6?'eager':'lazy'}"><div class="cover-number">FY ${b.n} <span aria-hidden="true">/</span> FYSIIKKA</div><div class="cover-word"><span>${t('Ymmärrä ilmiö','Understand the phenomenon')}</span>${e(l(b.word))}</div></div><div class="book-content"><div class="book-title"><h3>${e(l(b.name))}</h3><span class="arrow-circle">${I('arrow')}</span></div><p class="book-description">${e(l(b.desc))}</p><div class="book-foot"><span>${available?t(`${stats.done} / ${stats.total} aihetta kerrattu`,`${stats.done} / ${stats.total} topics revised`):t('Sisällysluettelon esikatselu','Syllabus preview')}</span><span class="badge ${available?'':'outline'}">${available?t('Materiaali saatavilla','Material available'):t('YO-harjoittelu saatavilla','Exam practice available')}</span></div><div class="progress"><span style="width:${stats.percent}%"></span></div></div></a></article>`;
  }
  function libraryPage() {
    const resume = topicById(state.resume) || topicById('capacity');
    return `<main id="main" class="page-width" tabindex="-1"><section class="page-intro"><div><div class="eyebrow">${t('OMA KERTAUSKIRJASTOSI','YOUR REVISION LIBRARY')}</div><h1>${t('Fysiikka, pala kerrallaan.','Physics, made clear.')}</h1><p>${t('Kohti fysiikan ylioppilaskoetta. Valitse kirja, syvenny aiheeseen ja rakenna varma ymmärrys.','Your path to the Finnish matriculation exam. Pick a book, explore a topic, and build real understanding.')}</p><div class="intro-meta"><span>${I('book')}${t('6 kirjaa · FY3–FY8','6 books · FY3–FY8')}</span><span>${I('globe')}Suomi & English</span><span>${I('target')}${t('Tavoitteena yo-koe','Matriculation focus')}</span></div></div>
      <aside class="resume-card"><div class="resume-icon">${I('light')}</div><div><div class="eyebrow">${t('JATKA TÄSTÄ','CONTINUE LEARNING')} · FY${resume.courseNumber}</div><h3>${e(l(resume.title))}</h3><a class="text-link" href="${link(resume.id)}">${t('Avaa koko aihe','Open the complete topic')} ${I('arrow')}</a></div></aside></section>
      <section aria-labelledby="books-title"><div class="section-heading"><h2 id="books-title">${t('Valitse kirjasi','Choose your book')}</h2><span class="muted">${t('Yksi ilmiö. Monta oivallusta.','One phenomenon. Many connections.')}</span></div><div class="book-grid">${books.map(bookCard).join('')}${FysiikkaCross.tile()}
      <section class="exam-home-promo"><div><div class="eyebrow">${t('KOHTI YO-KOETTA · 2020–2026','EXAM PREPARATION · 2020–2026')}</div><h2>${t('Kertaa. Sovella. Ymmärrä.','Revise. Apply. Understand.')}</h2><p>${t('14 aiempaa koetta, kaksikieliset malliperustelut ja erillinen kirjojen ja käsitteiden analyysi.','14 past papers, bilingual model reasoning and a separate breakdown of books and concepts.')}</p></div><div class="row"><a class="btn primary small" href="#exam-practice/0">${t('YO-harjoitteluun','Practise past papers')} →</a><a class="btn secondary small" href="#exam-analysis">${t('Koeanalyysi','Exam analysis')} ↗</a></div></section></div></section><div class="home-bottom"><section class="panel" aria-label="${t('Viikon opiskeluaika','Weekly study time')}">${chart(false)}</section><section class="panel focus-preview"><div class="focus-copy"><div class="eyebrow">${t('TILAA KESKITTYMISELLE','MAKE ROOM FOR FOCUS')}</div><h3>${t('Yksi aihe.\nYksi hyvä hetki.','One topic.\nOne focused session.').replace('\n','<br>')}</h3><p>${t('Aseta ajastin. Anna ajatuksille aikaa.','Set a timer. Give your thinking some space.')}</p><a class="btn primary small" href="#study">${I('play')}${t('Aloita opiskelu','Start a study session')}</a></div><div class="mini-clock" aria-hidden="true"><b data-timer-digits>${timerText()}</b><small>${t('KESKITY','FOCUS')}</small></div></section></div>
      </main>${footer()}`;
  }
  function mondayFor(date = new Date()) {
    return FysiikkaStudy.monday(date);
  }
  function weekData() {
    // Sample values never enter stored records or personal statistics.
    return sampleWeek ? [.75,1.25,.5,1.5,0,1,.75] : FysiikkaStudy.weekHours(state.sessions);
  }
  function chart(large) {
    const data = weekData(), total = data.reduce((a,b)=>a+b,0), max = Math.max(2,Math.ceil(Math.max(...data))), today = (new Date().getDay()+6)%7;
    const dayNames = t(['Ma','Ti','Ke','To','Pe','La','Su'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
    const start = mondayFor(), end = new Date(start); end.setDate(end.getDate()+6);
    const dateText = `${start.getDate()}–${end.getDate()} ${new Intl.DateTimeFormat(state.lang==='fi'?'fi-FI':'en-GB',{month:'short'}).format(end)}`;
    return `<div class="chart-heading"><div><h3>${t('Viikkosi, tunti kerrallaan','Your week, hour by hour')}</h3><p class="muted">${sampleWeek?t('Esimerkkiviikko · havainnollistava näkymä','Example week · illustrative data'):t('Ajastimella tallennetut opiskeluhetket','Study sessions recorded with your timer')}</p></div>${!large?`<a class="text-link" href="#study">${t('Oma opiskelu','My study')} ${I('arrow')}</a>`:`<span class="badge ${sampleWeek?'orange':'outline'}">${sampleWeek?t('Esimerkkitiedot','Example data'):dateText}</span>`}</div>
      <div class="hours-stat">${number(total,2)}<span>${t('h tällä viikolla','h this week')}</span></div>
      <div class="study-chart" role="img" aria-label="${e(`${sampleWeek?t('Esimerkkiviikko','Example week'):t('Tämä viikko','This week')}: ${dayNames.map((d,i)=>`${d} ${number(data[i],2)} h`).join(', ')}`)}"><div class="chart-grid">${[max,max/2,0].map(v=>`<div class="grid-line"><span>${number(v)}h</span></div>`).join('')}</div><div class="bars">${data.map((v,i)=>`<div class="bar-cell ${i===today?'today':''}"><div class="bar-track" title="${e(dayNames[i])}: ${number(v,2)} h"><span class="bar-fill ${i===today?'today':''}" style="height:${Math.min(100,v/max*100)}%"></span></div><small>${dayNames[i]}</small></div>`).join('')}</div></div>
      <div class="chart-footer"><span>${sampleWeek?t('Vain esimerkki · ei muuta omia tietojasi','Example only · does not change your records'):total===0?t('Ensimmäinen opiskeluhetkesi näkyy tässä.','Your first saved session will appear here.'):t('Jokainen keskittynyt hetki lasketaan.','Every focused session counts.')}</span><button class="sample-toggle" data-action="sample">${sampleWeek?t('Näytä oma viikko','Show my week'):t('Katso esimerkkiviikko','See an example week')}</button></div>
      ${large?`<form class="goal-setting" data-form="goal"><label for="weekly-goal">${t('Viikkotavoite','Weekly goal')}</label><input class="text-input" id="weekly-goal" name="goal" type="number" min="1" max="40" step=".5" value="${state.goal}" required><span>${t('tuntia','hours')}</span><button class="btn small" type="submit">${t('Tallenna','Save')}</button></form><div class="progress goal-track"><span style="width:${Math.min(100,total/state.goal*100)}%"></span></div><p class="goal-text">${number(total,2)} / ${number(state.goal)} h ${sampleWeek?'· '+t('esimerkki','example'):''}</p>`:''}`;
  }
  function courseSidebar(b) {
    const data=courses[b.n],stats=progressFor(b.n);
    const groups=data?data.groups.map((g,i)=>({title:l(g),topics:data.lessons.filter(s=>s.group===i)})):[{title:t('SUUNNITELTU SISÄLTÖ','PLANNED SYLLABUS'),topics:b.topics.map((q,i)=>({id:'topic-'+i,title:{fi:q[0],en:q[1]}}))}];
    return `<aside class="course-sidebar ${menuOpen?'open':''}" id="topic-menu" aria-label="${t('Kirjan aiheet','Book topics')}" ${innerWidth<=760&&!menuOpen?'inert':''}><button class="icon-button mobile-topics-button sidebar-close" data-action="menu" aria-label="${t('Sulje aiheet','Close topics')}">${I('close')}</button><a class="back-link" data-navigation-back href="${route.id?'#course/'+b.n:'#library'}">${I('back')}${t('Takaisin','Back')}</a><div class="sidebar-book"><div class="eyebrow">FYSIIKKA ${b.n}</div><h2>${e(l(b.name))}</h2><div class="progress"><span style="width:${stats.percent}%"></span></div><div class="row"><span>${data?t(`${stats.done} / ${stats.total} kerrattu`,`${stats.done} / ${stats.total} revised`):t('Sisältö tulossa','Content coming next')}</span><span>${Math.round(stats.percent)}%</span></div></div>
    <a class="exam-sidebar-link" href="#exam-practice/${b.n}">${I('practice')}${t('YO-harjoittelu','Exam practice')} · FY${b.n}</a><a class="text-link" href="#exam-analysis">${I('chart')}${t('Erillinen koeanalyysi','Separate exam analysis')}</a>
    ${groups.map((g,i)=>`<div class="sidebar-group"><div class="group-label"><span>${String(i+1).padStart(2,'0')}</span>${e(g.title)}</div>${g.topics.map(s=>{const selected=s.id===route.id,num=data?data.lessons.indexOf(s)+1:g.topics.indexOf(s)+1;return `<a class="topic-link ${selected?'selected':''}" href="#course/${b.n}/${s.id}/theory" ${selected?'aria-current="page"':''}><span class="topic-number">${state.completed.includes(s.id)?I('check'):String(num).padStart(2,'0')}</span><span>${e(l(s.title))}</span>${selected?I('down'):I('chevron')}</a>${selected&&data?`<nav class="topic-subnav" aria-label="${e(l(s.title))}">${sections(b.n).map(([id,label,icon])=>`<a class="${route.section===id?'current':''}" data-section-link="${id}" href="${link(s.id,id)}">${I(icon)}${label}</a>`).join('')}</nav>`:''}`;}).join('')}</div>`).join('')}
    <div class="sidebar-footer">${data?`<a href="#formulas/${b.n}">${I('formula')}${t('Kaikki','All')} FY${b.n}-${t('kaavat','formulas')}</a>`:''}<a href="#saved">${I('bookmark')}${t('Tallennetut aiheet','Saved topics')} ${state.saved.length}</a><a href="#study">${I('chart')}${t('Oma edistyminen','Your progress')}</a></div></aside>`;
  }
  function coursePage() {
    const b=books.find(b=>b.n===route.n),data=courses[b.n],lesson=data?.lessons.find(s=>s.id===route.id);
    return `<div class="course-shell">${courseSidebar(b)}<main id="main" class="course-area" tabindex="-1"><div class="breadcrumbs"><a href="#library">${t('Kirjasto','Library')}</a>${I('chevron')}<a href="#course/${b.n}">FY${b.n} · ${e(l(b.name))}</a>${route.id?`${I('chevron')}<strong>${lesson?e(l(lesson.title)):t('Aiheen esikatselu','Topic preview')}</strong>`:''}</div>${!route.id?courseOverview(b)+examLessonList(b.n)+FysiikkaExams.bookFocus(b.n):lesson?topicPage(lesson):data?`<h1>${t('Aihetta ei löytynyt','Topic not found')}</h1><a class="btn primary" href="#course/${b.n}">${t('Kirjan sisältöön','Back to book')}</a>`:upcomingTopic(b)}${data?`<p class="source-note" style="margin-top:35px">${t('Selitykset mukailtu Tapio Salmisen oppikirjatekstistä.','Explanations adapted from Tapio Salminen’s textbook.')} CC BY-SA 4.0 · <a href="#resources" style="text-decoration:underline">${t('Lähteet ja lisenssi','Sources & licence')}</a></p>`:''}</main></div>`;
  }
  function courseOverview(b) {
    const data=courses[b.n],first=data?.lessons[0],sample=data?.lessons.find(s=>s.id===(data?.sampleTopic||'capacity'));
    const count=data?.lessons.length||0,formulas=data?new Set(data.lessons.flatMap(s=>s.formulaCards.map(f=>f.id))).size:0;
    return `<div class="row between"><button class="mobile-topics-button" data-action="menu" aria-controls="topic-menu" aria-expanded="${menuOpen}">${I('menu')}${t('Kirjan aiheet','Book topics')}</button><span class="badge ${data?'':'orange'}">${data?t(`FY${b.n}-oppimateriaali`,`FY${b.n} learning material`):t('Sisällysluettelon esikatselu','Syllabus preview')}</span></div><section class="course-hero"><div class="course-hero-copy"><div class="eyebrow">FYSIIKKA ${b.n} · FY${b.n}</div><h1>${e(l(b.name))}</h1><p>${e(l(b.desc))} ${data?t('Käsitteet, kaavat, havainnollistukset ja selitetyt esimerkit samassa paikassa.','Concepts, formulas, diagrams and explained examples, together in one place.'):t('Tutustu tulevan kirjan rakenteeseen. Aiheiden lopullinen sisältö lisätään erikseen.','Explore the structure for this upcoming book. Detailed topic content will be added separately.')}</p><div class="row">${data?`<a class="btn primary" href="${link(first.id)}">${t('Aloita ensimmäisestä aiheesta','Start with the first topic')} ${I('arrow')}</a>${sample?`<a class="text-link" href="${link(sample.id)}">${t('Tutustu esimerkkiaiheeseen','Explore a sample topic')}</a>`:''}`:`<a class="btn primary" href="#exam-practice/${b.n}">${t('Avaa YO-harjoittelu','Open exam practice')} ${I('arrow')}</a>`}</div></div><div class="course-hero-art"><img src="assets/covers/fy${b.n}.svg" alt=""></div></section>
    ${data?`<div class="course-stats"><div><b>${count}</b><span>${t('kokonaista aihetta','complete topics')}</span></div><div><b>${formulas}</b><span>${t('kaavakorttia','formula cards')}</span></div><div><b>${(data.figures?.length || 26) + data.lessons.reduce((sum,s)=>sum+(s.examLessons||[]).filter(x=>x.asset).length,0)}</b><span>${t('kuvaa ja kuvaajaa','diagrams & graphs')}</span></div><div><b>FI / EN</b><span>${t('sisältö kahdella kielellä','content in both languages')}</span></div></div>${data.practiceEnabled===false?`<div class="course-notice">${I('book')} ${t(`FY${b.n}:n teoria, kuvat ja selitetyt esimerkit ovat käytettävissä. Aiemmat yo-tehtävät ovat käytettävissä YO-harjoittelussa.`,`FY${b.n} explanations, diagrams and worked examples are available. Past-paper questions are available in Exam practice.`)}</div>`:''}<div class="section-heading"><h2>${t('Näin kirja etenee','Your path through the book')}</h2><span class="muted">${t('Valitse aihe myös vasemmalta','Also available in the left menu')}</span></div><div class="syllabus-grid">${data.groups.map((g,i)=>`<section class="syllabus-card"><span class="eyebrow">${t('OSA','PART')} ${String(i+1).padStart(2,'0')}</span><h3>${e(l(g))}</h3>${data.lessons.filter(s=>s.group===i).map(s=>`<a href="${link(s.id)}"><span>${e(l(s.title))}</span>${I(state.completed.includes(s.id)?'check':'arrow')}</a>`).join('')}</section>`).join('')}</div>`:`<div class="course-notice">${I('info')} ${t('Tämän kirjan tarkistettu oppimateriaali on valmisteilla.','Reviewed learning material for this book is being prepared.')}</div><section class="syllabus-card"><div class="eyebrow">${t('SUUNNITELTU RAKENNE','PROPOSED STRUCTURE')}</div><h3>${t('Kirjan aiheet','Book topics')}</h3>${b.topics.map((s,i)=>`<a href="#course/${b.n}/topic-${i}"><span>${String(i+1).padStart(2,'0')} &nbsp; ${t(s[0],s[1])}</span>${I('arrow')}</a>`).join('')}</section>`}`;
  }
  function upcomingTopic(b) {
    const i = Number(route.id.replace('topic-','')), title = b.topics?.[i];
    return `<div class="topic-topline"><button class="mobile-topics-button" data-action="menu" aria-controls="topic-menu" aria-expanded="${menuOpen}">${I('menu')}${t('Aiheet','Topics')}</button><span class="badge orange">${t('Suunniteltu aihe','Planned topic')}</span></div><div class="upcoming-topic"><div class="eyebrow">FY${b.n}</div><h1>${title?e(t(title[0],title[1])):t('Sisältö tulossa','Content coming next')}</h1><img src="assets/covers/fy${b.n}.svg" alt=""><p class="muted">${t('Tämän aiheen oppimateriaali on valmisteilla. Aiheeseen lisätään teoria, käsitteet, kaavat, kuvat, ratkaistut esimerkit ja harjoitukset.','Learning material for this topic is being prepared. It will include explanation, concepts, formulas, diagrams, worked examples and practice.')}</p><a class="btn primary" href="${link('capacity')}">${t('Kokeile valmista FY3-aihetta','Try a complete FY3 topic')} ${I('arrow')}</a><a class="btn secondary" href="#library">${I('back')}${t('Takaisin kirjastoon','Back to library')}</a></div>`;
  }
  function topicPage(s) {
    const done = state.completed.includes(s.id), saved = state.saved.includes(s.id),data=forTopic(s);
    const b=books.find(b=>b.n===s.courseNumber),coreQuestions=s.questions.filter(q=>q.kind!=='numeric');
    return `<div class="topic-header"><div class="topic-topline"><div class="row"><button class="mobile-topics-button" data-action="menu" aria-controls="topic-menu" aria-expanded="${menuOpen}">${I('menu')}${t('Aiheet','Topics')}</button><span class="badge">${t('AIHE','TOPIC')} ${String(data.lessons.indexOf(s)+1).padStart(2,'0')} / ${data.lessons.length}</span><span class="badge outline">FY${s.courseNumber} · ${e(l(b.name))}</span></div><div class="row"><button class="icon-button" data-action="bookmark" data-id="${s.id}" aria-label="${saved?t('Poista tallennus','Remove bookmark'):t('Tallenna aihe','Save topic')}" aria-pressed="${saved}" title="${t('Tallenna aihe','Save topic')}">${I(saved?'check':'bookmark')}</button><button class="btn secondary small" data-action="focus" aria-pressed="${focusMode}">${I('focus')}${focusMode?t('Poistu lukutilasta','Exit focus'):t('Lukutila','Focus view')}</button></div></div><h1>${e(l(s.title))}</h1><p class="muted">${e(l(s.summary))}</p><div class="topic-meta"><span>${I('clock')}~ ${s.minutes} ${t('min lukemista','min read')}</span><span>${I('example')}${t('Ratkaistu esimerkki','Worked example')}</span>${s.extension?`<span class="badge outline">${t('Lisätietoa','Enrichment')}</span>`:''}${coreQuestions.length?`<span>${I('practice')}${coreQuestions.length} ${t(coreQuestions.length===1?'harjoitus':'harjoitusta',coreQuestions.length===1?'practice question':'practice questions')}</span>`:''}<span>${I(done?'check':'circle')}${done?t('Kerrattu','Revised'):t('Ei vielä kerrattu','Not yet revised')}</span></div></div>
      <nav class="section-nav" aria-label="${t('Tämän aiheen sisältö','On this topic')}">${sections().map(([id,label,icon])=>`<a href="${link(s.id,id)}" data-section-link="${id}" class="${route.section===id?'current':''}">${I(icon)}${label}</a>`).join('')}</nav>
      <div class="reading-layout"><div class="topic-content">
      ${section('theory',t('YMMÄRRÄ ILMIÖ','UNDERSTAND THE PHENOMENON'),'book',t('Mistä tässä on kyse?','The idea behind it'),`<div class="prose">${s.sections.map((p,i)=>`<h3>${e(l(p.title))}</h3><p class="${i===0?'intro-paragraph':''}">${e(l(p.body))}</p>${p.formula?`<div class="formula-block">${e(p.formula)}</div>`:''}`).join('')}</div><div class="key-idea"><h4>${I('light')}${t('Vie tämä mukanasi','Take this with you')}</h4><p>${e(l(s.summary))}</p></div><p class="source-note">${t('Selitysten lähde','Explanation source')}: ${(s.explanationSources||[s.readingReference]).map(ref=>`${e(ref.document)} · ${t('s.','pp.')} ${e(ref.pages)}`).join(' · ')}</p>`)}
      ${section('concepts',t('YHDISTÄ KÄSITTEET','MAKE THE CONNECTIONS'),'light',t('Ajattele ennen laskemista','Think before you calculate'),concepts(s)+examLessonCards(s,false)+FysiikkaExams.topicFocus(s))}
      ${section('formulas',t('OIKEA MALLI, OIKEAT YKSIKÖT','THE RIGHT MODEL, THE RIGHT UNITS'),'formula',t('Kaavat ja niiden käyttö','Formulas and when to use them'),s.formulaCards.length?s.formulaCards.map(formulaCard).join(''):`<p class="muted">${t('Tässä aiheessa keskeistä on mallin tulkinta ja käsitteiden täsmällinen käyttö. Erillistä laskukaavaa ei tarvita.','This topic focuses on interpreting the model and using its concepts precisely. No separate calculation formula is needed.')}</p>`)}
      ${section('visuals',t('NÄE MITÄ TAPAHTUU','SEE WHAT IS HAPPENING'),'graph',t('Ilmiö näkyväksi','Make the physics visible'),examLessonCards(s,true)+visual(s))}
      ${section('examples',t('RATKAISU, ASKEL ASKELEELTA','A SOLUTION, STEP BY STEP'),'example',t('Ratkaistu esimerkki','Worked example'),[s.example, ...(s.extraExamples || [])].map(workedExample).join(''))}
      ${section('practice',t('SOVELLA YO-KOKEESSA','APPLY IT IN THE EXAM'),'practice',s.courseNumber===6?t('Harjoittele vastaamista','Practise your reasoning'):t('YO-harjoittelu','Past-paper practice'),s.courseNumber===6?`<h3>${t('Kirjoita oma ratkaisu','Write your own solution')}</h3>${coreQuestions.map((q,i)=>question(q,i)).join('')}<h3>${t('Aiemmissa yo-kokeissa','In past matriculation exams')}</h3>${FysiikkaExams.topicPractice(s)}`:FysiikkaExams.topicPractice(s)+(coreQuestions.length?`<details class="exam-topic-core"><summary>${t('Käsitteiden perustarkistukset','Core concept checks')}</summary>${coreQuestions.map((q,i)=>question(q,i)).join('')}</details>`:''))}
      <div class="complete-topic"><div><h4>${t('Aihe hallussa?','Feeling confident?')}</h4><p>${t('Merkitse kerratuksi, kun olet valmis.','Mark this topic revised when you are ready.')}</p></div><button class="btn ${done?'secondary':'primary'}" data-action="complete" data-id="${s.id}" aria-pressed="${done}">${I('check')}${done?t('Kerrattu · kumoa','Revised · undo'):t('Merkitse kerratuksi','Mark as revised')}</button></div>${topicPager(s)}
      </div>${studyRail(s)}</div>`;
  }
  function section(id,kicker,icon,title,body) {
    return `<section class="learning-section" id="section-${id}" aria-labelledby="title-${id}"><div class="section-kicker">${I(icon)}${kicker}</div><h2 id="title-${id}">${title}</h2>${body}</section>`;
  }
  function concepts(s) {
    if(s.concepts)return `<div class="concept-cards">${s.concepts.map(c=>`<article class="concept-card"><h4>${e(l(c.title))}</h4><p>${e(l(c.body))}</p></article>`).join('')}</div><aside class="warning-box"><h4>${I('warning')}${t('Tavallinen kompastuskivi','A common pitfall')}</h4><p>${e(l(s.warning))}</p></aside>`;
    const q = s.questions.find(q=>q.kind==='choice'), written = s.questions.find(q=>q.kind==='written');
    return `<div class="concept-cards">${[q,written].filter(Boolean).map((q,i)=>`<article class="concept-card"><h4>${t('Käsitetarkistus','Concept check')} 0${i+1}</h4><p>${e(l(q.prompt))}</p><details><summary>${t('Pohdi ja avaa selitys','Think, then reveal the reasoning')}</summary><p>${e(l(q.solution))}</p></details></article>`).join('')}</div><aside class="warning-box"><h4>${I('warning')}${t('Tavallinen kompastuskivi','A common pitfall')}</h4><p>${e(l(s.warning))}</p></aside>`;
  }
  function formulaCard(f) {
    const references=[{document:f.document,pages:f.pages},...(f.additionalSources||[])];
    return `<article class="formula-card"><h3>${e(l(f.title))}</h3><div class="formula-block">${e(M(f.tex,true))}</div><table class="symbol-table"><thead><tr><th scope="col">${t('Suure','Symbol')}</th><th scope="col">${t('Merkitys','Meaning')}</th><th scope="col">${t('Yksikkö','Unit')}</th></tr></thead><tbody>${f.symbols.map(s=>`<tr><td>${e(M(s.symbol))}</td><td>${e(l(s.meaning))}</td><td>${e(s.unit)}</td></tr>`).join('')}</tbody></table><p class="conditions"><strong>${t('Käyttöehdot','Conditions')}: </strong>${e(l(f.conditions))}</p><p class="source-note">${references.map(ref=>`${e(ref.document)} · ${t('PDF-s.','PDF pp.')} ${e(ref.pages)}`).join(' · ')}${f.extension?` · ${t('Oppikirjan täydennys','Textbook supplement')}`:''}${f.derivation?` · ${t('Johdettu yhteys','Derived relation')}`:''}</p></article>`;
  }
  function workedExample(ex) {
    return `<article class="example-card"><div class="example-head"><h3>${e(l(ex.title))}</h3><span class="badge">${t('Malliratkaisu','Worked solution')}</span></div><div class="example-body">${ex.illustration ? `<figure><img src="${e(ex.illustration.image)}" style="width:100%;height:auto" alt=""><figcaption>${e(l(ex.illustration.caption))}</figcaption></figure>` : ''}<p class="example-prompt">${e(l(ex.prompt))}</p>${ex.steps.map((p,i)=>`<div class="example-step"><span class="step-number">${i+1}</span><div class="step-copy"><p>${e(l(p.text))}</p>${p.formula?`<div class="formula-block">${e(p.formula)}</div>`:''}</div></div>`).join('')}${ex.document?`<p class="source-note">${t('Selitetyn esimerkin lähde','Worked example source')}: ${e(ex.document)} · ${t('PDF-s.','PDF pp.')} ${e(ex.pages)} · ${ex.adapted===false?t('Tätä sivustoa varten laadittu','Authored for this site'):t('Mukailtu ja tarkistettu','Adapted and checked')}</p>`:''}<p class="answer-box"><strong>${t('Vastaus','Answer')}: </strong>${e(l(ex.answer))}</p>${ex.followUp ? `<details class="model-details"><summary>${e(l(ex.followUp.prompt))}</summary><p>${e(l(ex.followUp.reason))}</p></details>` : ''}</div></article>`;
  }
  function question(q,i) {
    const a=state.answers[q.id]||{}, types={choice:t('KÄSITE','CONCEPT'),numeric:t('LASKUTEHTÄVÄ','CALCULATION'),written:t('PERUSTELU','EXPLAIN')};
    return `<form class="question-card" data-form="question" data-q="${q.id}"><span class="badge ${q.kind==='numeric'?'orange':''}">0${i+1} · ${types[q.kind]}</span><h3 id="q-${q.id}">${e(l(q.prompt))}</h3>${q.kind==='choice'?`<fieldset class="options" aria-labelledby="q-${q.id}" style="border:0;padding:0"><legend class="sr-only">${t('Valitse vastaus','Choose an answer')}</legend>${q.options.map((v,j)=>`<label class="choice-option"><input type="radio" name="answer" value="${j}" ${String(a.draft)===String(j)?'checked':''} required><span>${e(l(v))}</span></label>`).join('')}</fieldset>`:q.kind==='numeric'?`<div class="numeric-entry"><label class="sr-only" for="answer-${q.id}">${t('Vastauksesi','Your answer')} (${e(q.unit)})</label><input class="text-input" id="answer-${q.id}" name="answer" inputmode="decimal" placeholder="${t('Vastauksesi','Your answer')}" value="${e(a.draft||'')}" required><span>${e(q.unit)}</span></div>`:`<label class="sr-only" for="answer-${q.id}">${t('Oma perustelusi','Your reasoning')}</label><textarea id="answer-${q.id}" name="answer" placeholder="${t('Kirjoita perustelusi tähän…','Write your reasoning here…')}">${e(a.draft||'')}</textarea>`}<div class="question-actions">${q.kind!=='written'?`<button class="btn primary small" type="submit">${t('Tarkista vastaus','Check answer')} ${I('arrow')}</button>`:`<span class="muted" style="font-size:10px">${t('Luonnos tallentuu automaattisesti','Your draft saves automatically')}</span>`}${q.hint?`<button class="text-link" style="background:none;border:0;font-size:10px" type="button" data-action="hint" data-q="${q.id}">${I('light')}${t('Pieni vihje','A small hint')}</button>`:''}</div>${a.hint&&q.hint?`<p class="question-hint">${e(l(q.hint))}</p>`:''}${a.checked?`<div class="feedback ${a.correct?'':'incorrect'}" role="status"><strong>${a.correct?t('Oikein.','Correct.'):t('Kokeile vielä.','Take another look.')}</strong> ${e(l(q.solution))}</div>`:''}${q.kind==='written'?`<details class="model-details"><summary>${t('Vertaa malliperusteluun','Compare with the model reasoning')}</summary><p>${e(l(q.solution))}</p><ul>${q.rubric.map(r=>`<li>${e(l(r))}</li>`).join('')}</ul></details>`:''}</form>`;
  }
  function examLinks(s) {
    const apps = (s.applicationIds || []).map(id=>course.applications.find(a=>a.id===id)).filter(Boolean);
    return apps.length?`<aside class="key-idea"><h4>${I('target')}${t('Seuraava askel: yo-sovellukset','Next step: exam applications')}</h4><p>${t('Harjoittele tämän aiheen soveltamista laajemmissa tehtävissä.','Practise applying this topic in longer, connected problems.')}</p>${apps.map(a=>`<a class="text-link" style="display:flex;margin-top:11px;font-size:11px" href="revision/#applications/${a.id}/example">${e(l(a.title))}${I('arrow')}</a>`).join('')}<p style="font-size:9px;margin-top:12px">${t('Moniosaiset yo-tyyliset harjoitukset sisältävät malliratkaisut ja itsearvioinnin.','Multi-part exam-style practice with worked solutions and self-assessment.')}</p></aside>`:'';
  }
  function topicPager(s) {
    const data=forTopic(s),i=data.lessons.indexOf(s),prev=data.lessons[i-1],next=data.lessons[i+1];
    return `<nav class="topic-pager" aria-label="${t('Edellinen ja seuraava aihe','Previous and next topic')}">${prev?`<a href="${link(prev.id)}">${I('back')}<span>${e(l(prev.title))}</span></a>`:`<a href="#course/${s.courseNumber}">${I('back')}${t('Kirjan alkuun','Book overview')}</a>`}${next?`<a href="${link(next.id)}"><span>${e(l(next.title))}</span>${I('arrow')}</a>`:`<a href="#library">${t('Takaisin kirjastoon','Back to library')}${I('arrow')}</a>`}</nav>`;
  }
  function studyRail(s) {
    return `<aside class="study-rail" aria-label="${t('Opiskelun apuvälineet','Study tools')}"><section class="rail-card"><div class="eyebrow">${t('AIHEEN JÄLKEEN OSAAT','AFTER THIS TOPIC')}</div><ul class="rail-checklist"><li>${I('check')}${t('Selittää keskeiset käsitteet','Explain the key concepts')}</li><li>${I('check')}${t('Valita oikean kaavan','Choose the right formula')}</li><li>${I('check')}${t('Tulkita mallia ja kuvaajaa','Read the model and graph')}</li><li>${I('check')}${t('Perustella ratkaisun','Explain your solution')}</li></ul></section><section class="rail-card timer-rail"><div class="timer-label">${I('clock')}${t('AIKAA AJATELLA','TIME TO THINK')}</div><div class="timer-digits" data-timer-digits>${timerText()}</div><p class="timer-note" data-timer-label>${timerStatus()}</p><button class="btn primary small" data-action="timer-toggle">${I(state.timer?.status==='running'?'pause':'play')}<span data-timer-action>${timerAction()}</span></button><a class="text-link" style="font-size:9px;margin-top:12px" href="#study">${t('Ajastin ja opiskeluajat','Timer & study history')} ${I('arrow')}</a></section><section class="rail-card"><h3>${I('edit')}${t('Omat oivallukset','Your own connections')}</h3><p class="muted">${t('Yksi ajatus omin sanoin auttaa muistamaan.','A thought in your own words is easier to remember.')}</p><label class="sr-only" for="topic-notes">${t('Omat muistiinpanot','Your notes')}</label><textarea class="notes-field" id="topic-notes" data-note="${s.id}" placeholder="${t('Mitä oivalsit?','What clicked for you?')}">${e(state.notes[s.id]||'')}</textarea><p class="note-status">${t('Tallentuu tähän selaimeen','Saved in this browser')}</p></section></aside>`;
  }
  function examLessonList(n) {
    const tasks = courses[n]?.lessons.flatMap(s => (s.examLessons || []).map(item =>
      `<li><a href="${link(s.id,item.drawing?'visuals':'concepts')}">${e(l(item.title))}</a></li>`)) || [];
    if (!tasks.length) return '';
    return `<section class="panel exam-lesson-list"><h2>${t('Harjoittele yo-tehtävissä tarvittavia taitoja','Practise skills from past papers')}</h2>
      <ul>${tasks.join('')}</ul></section>`;
  }
  function sketchpad(id) {
    return `<details class="sketch-tools"><summary>${t('Avaa piirtoalue','Open sketchpad')}</summary>
      <div data-sketch="${e(id)}"><svg viewBox="0 0 620 320" role="img" aria-label="${t('Oma piirros','Your sketch')}"></svg>
      <button type="button" class="btn secondary small">${t('Kumoa viimeinen viiva','Undo last stroke')}</button>
      <label>${t('Piirroksen selitys','Describe your sketch')}<textarea rows="2" maxlength="3000"></textarea></label>
      <p role="status" hidden>${t('Selaintallennus ei onnistunut.','Your browser could not save this sketch.')}</p></div></details>`;
  }
  function examLessonCards(s,draw) {
    return (s.examLessons || []).filter(item=>item.drawing===draw).map(item=>{
      const links=item.tasks.map(task=>{
        const [year,season]=task.paper.split('-');
        const date=season==='k'?t('Kevät','Spring'):t('Syksy','Autumn');
        return `<a href="#exam-practice/${s.courseNumber}/${e(task.id)}">${date} ${year} · ${task.number}. ${e(l(task.title))}</a>`;
      });
      const figure = item.asset ? `<img src="${e(item.assetEn && state.lang==='en'?item.assetEn:item.asset)}" alt="${e(l(item.alt))}" loading="lazy">` : '';
      return `<article class="exam-lesson"><h3>${e(l(item.title))}</h3><p>${e(l(item.explanation))}</p>
        <h4>${draw?t('Piirrä itse','Draw it yourself'):t('Kokeile itse','Try it yourself')}</h4><p>${e(l(item.prompt))}</p>
        ${draw?sketchpad(item.asset):''}
        <details class="sketch-model"><summary>${draw?t('Vertaa mallikuvaan','Compare with the model sketch'):t('Näytä malliperustelu','Show model reasoning')}</summary>
          ${figure}<ol>${item.steps.map(step=>`<li>${e(l(step))}</li>`).join('')}</ol><p>${e(l(item.answer))}</p></details>
        <footer><strong>${t('Harjoittele aiemmilla yo-tehtävillä','Practise with past questions')}</strong>${links.join('')}</footer></article>`;
    }).join('');
  }
  function visualCheck(item) {
    if (!item.check) return '';
    return `<div class="visual-check"><p>${e(l(item.check))}</p><details>
      <summary>${t('Näytä perustelu','Reveal the reasoning')}</summary><p>${e(l(item.answer))}</p>
      </details></div>`;
  }
  function dataStudy(item) {
    return `<figure class="visual-card study-visual"><h3>${e(l(item.title))}</h3>
      <table class="study-table"><caption>${e(l(item.caption))}</caption>
      <thead><tr>${item.headers.map(h => `<th scope="col">${e(l(h))}</th>`).join('')}</tr></thead>
      <tbody>${item.rows.map(row => `<tr>${row.map((cell,i) => i === 0
        ? `<th scope="row">${e(l(cell))}</th>` : `<td>${e(l(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table>
      ${visualCheck(item)}
      <p class="source-note">${e(item.source.document)} · ${t('s.', 'pp.')} ${e(item.source.pages)}</p></figure>`;
  }
  function visual(s) {
    if (s.courseNumber === 5 || s.courseNumber === 6) {
      const figures = forTopic(s).figures.filter(f => s.figureIds.includes(f.id));
      return figures.map(f => `<figure class="visual-card study-visual">
        <h3>${e(l(f.title))}</h3>
        <img src="${e(state.lang === 'en' && f.imageEn ? f.imageEn : f.image)}" alt="${e(l(f.alt))}" loading="lazy">
        <figcaption>${e(l(f.caption))}</figcaption>
        ${visualCheck(f)}
        <p class="source-note">${e(f.source.document)} · ${t('s.', 'pp.')} ${e(f.source.pages)}</p></figure>`).join('') +
        (s.dataStudy ? dataStudy(s.dataStudy) : '');
    }
    if(s.courseNumber===4)return FysiikkaMechanics.render(s,forTopic(s),state.lang);
    if(s.courseNumber===7)return FysiikkaElectromagnetism.render(s,forTopic(s),state.lang);
    if(s.courseNumber===8)return FysiikkaQuantum.render(s,forTopic(s),state.lang);
    let body=FysiikkaFigures.render(s,forTopic(s),state.lang);
    if(s.id==='capacity')body+=`<details class="ff-interactive-extra"><summary>${t('Tutki itse: muuta massaa ja siirtynyttä energiaa','Explore: change the mass and energy supplied')}</summary>${heatingVisual()}</details>`;
    if(s.id==='ideal-gas')body+=`<details class="ff-interactive-extra"><summary>${t('Tutki itse: muuta kaasun tilavuutta','Explore: change the gas volume')}</summary>${gasVisual()}</details>`;
    return body;
  }
  function heatingVisual() {
    return `<div class="visual-card"><h3>${t('Massa muuttaa kuvaajan kulmakerrointa','Mass changes the slope')}</h3><p>${t('Sama aine, eri massa. Olomuoto ei muutu.','The same material, two different masses. No phase change.')}</p><div id="live-graph">${heatingGraph(1,4180)}</div><div class="graph-controls"><div class="range-field"><label for="mass-range">${t('Veden massa','Mass of water')} <strong id="mass-label">1${t(',','.')}00 kg</strong></label><input id="mass-range" type="range" min=".5" max="2" step=".1" value="1"></div><div class="range-field"><label for="heat-range">${t('Siirtynyt energia','Energy supplied')} <strong id="heat-label">84 kJ</strong></label><input id="heat-range" type="range" min="0" max="167.2" step="4.18" value="83.6"></div></div><div class="graph-legend"><span><i class="legend-line"></i>${t('Valittu massa','Selected mass')}</span><span><i class="legend-line orange"></i>${t('Vertailu: 2,00 kg vettä','Reference: 2.00 kg of water')}</span></div><p class="graph-insight" id="graph-insight">${heatingInsight(1,83.6)}</p></div>`;
  }
  function graphFrame(inner,xTitle,yTitle,desc) {
    return `<svg class="physics-graph" viewBox="0 0 520 310" role="img" aria-label="${e(desc)}"><g stroke="#e5e9de" stroke-width="1">${[64,111,158,205,252].map(y=>`<path d="M60 ${y}H485"/>`).join('')}${[60,166,272,378,484].map(x=>`<path d="M${x} 46V252"/>`).join('')}</g><path d="M60 43v209h430" fill="none" stroke="#8a9d7c" stroke-width="1.3"/>${inner}<text x="490" y="290" text-anchor="end" class="axis-label">${e(xTitle)}</text><text x="15" y="26" class="axis-label">${e(yTitle)}</text></svg>`;
  }
  function heatingGraph(m, c, q=83.6) {
    const x=60+q/167.2*424, dt=q*1000/(c*m), y=252-dt/80*188, slope=167200/(m*c)/80*188;
    const line = `M60 252L484 ${252-slope}`;
    const ticks = [0,40,80,120,160].map(v=>`<text x="${60+v/167.2*424}" y="272" text-anchor="middle">${v}</text>`).join('')+[0,20,40,60,80].map(v=>`<text x="48" y="${256-v/80*188}" text-anchor="end">${v}</text>`).join('');
    return graphFrame(`${ticks}<path d="M60 252L484 205" stroke="#c87c4d" stroke-width="2" fill="none" stroke-dasharray="5 4"/><path d="${line}" fill="none" stroke="#365c43" stroke-width="2.7"/><path d="M${x} 252V${y}H60" fill="none" stroke="#8a9e78" stroke-dasharray="3 4"/><circle cx="${x}" cy="${y}" r="5" fill="#365c43" stroke="#fffefa" stroke-width="2"/>`,t('Energia Q (kJ)','Energy Q (kJ)'),t('Lämpötilan muutos ΔT (K)','Temperature change ΔT (K)'),t('Veden lämpötilan muutos siirtyneen energian funktiona. Suurempi massa antaa pienemmän kulmakertoimen.','Water temperature change against energy supplied. A larger mass produces a smaller slope.'));
  }
  function heatingInsight(m,q) {
    return `${e(M(`\\Delta T=\\frac{Q}{cm}=${(q*1000/(4180*m)).toFixed(1)}\\,\\mathrm K`))} · ${t('Sama energia nostaa pienemmän massan lämpötilaa enemmän. Mallissa c = 4180 J/(kg·K).','The same energy raises the temperature of a smaller mass more. This model uses c = 4180 J/(kg·K).')}`;
  }
  function gasVisual() {
    return `<div class="visual-card"><h3>${t('Isoterminen prosessi','An isothermal process')}</h3><p>${t('Ideaalikaasu: ainemäärä ja lämpötila pysyvät vakioina.','An ideal gas with constant amount and temperature.')}</p><div id="live-graph">${gasGraph(1)}</div><div class="graph-controls"><div class="range-field"><label for="volume-range">${t('Tilavuus','Volume')} <strong id="volume-label">1${t(',','.')}0 L</strong></label><input id="volume-range" type="range" min="1" max="4" step=".1" value="1"></div></div><p class="graph-insight" id="graph-insight">${e(M('pV=200\\,\\mathrm{kPa}\\cdot\\mathrm L'))}. ${t('Tilavuuden kaksinkertaistuessa paine puolittuu. Työ vastaa pinta-alaa käyrän alla.','Doubling the volume halves the pressure. Work done by the gas equals the area under the curve.')}</p></div>`;
  }
  function gasGraph(v) {
    const pts=Array.from({length:101},(_,i)=>{const z=1+3*i/100;return `${60+(z-1)/3*424},${252-(200/z)/220*188}`;}).join(' '), x=60+(v-1)/3*424,y=252-(200/v)/220*188;
    return graphFrame(`${[1,2,3,4].map(z=>`<text x="${60+(z-1)/3*424}" y="272" text-anchor="middle">${z}</text>`).join('')}${[0,50,100,150,200].map(p=>`<text x="48" y="${256-p/220*188}" text-anchor="end">${p}</text>`).join('')}<polyline points="${pts}" fill="none" stroke="#365c43" stroke-width="2.8"/><path d="M${x} 252V${y}H60" fill="none" stroke="#8a9e78" stroke-dasharray="3 4"/><circle cx="${x}" cy="${y}" r="5" fill="#b9683f"/>`,t('Tilavuus V (L)','Volume V (L)'),t('Paine p (kPa)','Pressure p (kPa)'),t(`Isotermi: tilavuus ${v.toFixed(1)} litraa ja paine ${(200/v).toFixed(0)} kPa.`,`Isotherm: volume ${v.toFixed(1)} litres and pressure ${(200/v).toFixed(0)} kPa.`));
  }
  function dashboardPage() {
    const total=state.sessions.reduce((a,s)=>a+s.seconds,0);
    // Dashboard metrics always use real sessions, even when the chart shows an example.
    const actualWeek=(()=>{const previous=sampleWeek;sampleWeek=false;const v=weekData().reduce((a,b)=>a+b,0);sampleWeek=previous;return v;})();
    const done=state.completed.filter(id=>topicById(id)).length,totalTopics=allLessons.length,correct=Object.entries(state.answers).filter(([id,a])=>a.correct&&allLessons.some(s=>s.questions.some(q=>q.id===id&&q.kind!=='numeric'))).length+FysiikkaExams.progress().correct;
    return `<main id="main" class="page-width" tabindex="-1"><div class="dashboard-intro"><div class="eyebrow">${t('OMA OPISKELUSI','YOUR STUDY SPACE')}</div><h1>${t('Pienistä hetkistä varmuutta.','Small sessions. Steady progress.')}</h1><p>${t('Seuraa opiskeluasi, varaa aikaa keskittymiselle ja huomaa oma edistymisesi. Tiedot tallentuvat tähän selaimeen.','Track your study, make space for focus, and see your understanding grow. Your records are saved in this browser.')}</p></div><div class="stat-grid"><section class="stat-card"><div class="eyebrow">${t('TÄMÄ VIIKKO','THIS WEEK')}</div><b>${number(actualWeek,2)} h</b><small>${t('Tavoite','Goal')}: ${number(state.goal)} h</small></section><section class="stat-card"><div class="eyebrow">${t('KERRATUT AIHEET','TOPICS REVISED')}</div><b>${done}<span class="muted" style="font-size:18px"> / ${totalTopics}</span></b><small>${Object.keys(courses).map(n=>'FY'+n).join(' · ')} · ${Math.round(done/totalTopics*100)}%</small></section><section class="stat-card"><div class="eyebrow">${t('OIKEIN RATKAISTUT','CORRECT ANSWERS')}</div><b>${correct}</b><small>${t('Käsitetarkistukset ja yo-monivalinnat','Concept checks & past-paper choices')}</small></section><section class="stat-card"><div class="eyebrow">${t('OPISKELUAIKA YHTEENSÄ','TOTAL STUDY TIME')}</div><b data-study-total="${total}">${clockText(total+timerElapsed())}</b><small>${state.sessions.length} ${t('tallennettua opiskeluhetkeä','saved study sessions')}</small></section></div>
      <div class="dashboard-grid"><div><section class="panel large-chart" aria-label="${t('Viikon tuntikuvaaja','Weekly hours chart')}">${chart(true)}</section><section class="panel progress-panel"><div class="chart-heading"><h3>${t('Kirjasi, yksi aihe kerrallaan','Your books, one topic at a time')}</h3><a class="text-link" href="#library">${t('Kirjastoon','Go to library')} ${I('arrow')}</a></div>${books.map(b=>`<a class="course-progress-row" href="#course/${b.n}"><img class="book-swatch" src="assets/covers/fy${b.n}.svg" alt=""><div><h4>FY${b.n} · ${e(l(b.name))}</h4><div class="progress"><span style="width:${progressFor(b.n).percent}%"></span></div></div><small>${courses[b.n]?`${progressFor(b.n).done} / ${progressFor(b.n).total}`:t('Tulossa','Upcoming')}</small></a>`).join('')}</section></div><div>${timerPanel()}<section class="panel sessions-panel"><h3>${t('Viimeisimmät opiskeluhetket','Recent study sessions')}</h3>${state.sessions.length?`<div style="margin-top:17px">${[...state.sessions].reverse().slice(0,8).map(s=>`<div class="session-row">${I('clock')}<div class="session-copy">${e(l(topicById(s.topic)?.title)||t('Itsenäinen opiskelu','Independent study'))}<small>${new Intl.DateTimeFormat(state.lang==='fi'?'fi-FI':'en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(s.end)}</small></div><b>${clockText(s.seconds)}</b></div>`).join('')}</div>`:`<div class="empty-state">${I('clock')}<p>${t('Aloita ajastin ja tallenna ensimmäinen opiskeluhetkesi.','Start the timer and save your first study session.')}</p></div>`}</section></div></div></main>${footer()}`;
  }
  function selectedTimer() {
    if (state.timer) return state.timer.mode === 'stopwatch' ? 0 : state.timer.duration/60;
    return [0,25,45,60].includes(state.timerPreset) ? state.timerPreset : 25;
  }
  function timerPanel() {
    return `<section class="panel timer-panel"><div class="eyebrow">${t('AIKAA YMMÄRTÄMISELLE','TIME FOR UNDERSTANDING')}</div><h3 style="margin-top:7px">${t('Keskity yhteen aiheeseen','Focus on one thing')}</h3><div class="timer-ring"><div class="timer-digits" data-timer-digits>${timerText()}</div><small data-timer-label>${timerStatus()}</small></div><div class="timer-topic">FY${topicById(state.timer?.topic||state.resume)?.courseNumber||3} · <strong>${e(l(topicById(state.timer?.topic||state.resume)?.title)||t('Oma opiskelu','Independent study'))}</strong></div><div class="timer-presets" role="group" aria-label="${t('Opiskeluhetken pituus','Session duration')}" style="margin-top:15px">${[25,45,60,0].map(v=>`<button data-action="preset" data-minutes="${v}" aria-pressed="${selectedTimer()===v}" class="${selectedTimer()===v?'active':''}" ${state.timer?'disabled':''}>${v ? v+' min' : t('Sekuntikello','Stopwatch')}</button>`).join('')}</div><div class="timer-actions"><button class="btn primary" data-action="timer-toggle">${I(state.timer?.status==='running'?'pause':'play')}<span data-timer-action>${timerAction()}</span></button>${state.timer?`<button class="btn secondary" data-action="timer-finish">${I('stop')}${t('Tallenna ja lopeta','Save & finish')}</button>`:''}</div><p>${t('Sekuntikello laskee opiskeluaikaa ilman aikarajaa. Tauko pysäyttää kellon. Tallenna lopuksi jaksojen yhteisaika.','The stopwatch counts up. Take a break, continue when ready, then save the total time you spent studying.')}</p></section>`;
  }
  function timerElapsed(timer=state.timer) {
    return FysiikkaStudy.elapsed(timer);
  }
  function clockText(value) {
    const seconds = Math.max(0,Math.floor(value));
    const pad = n => String(n).padStart(2,'0');
    const minutes = Math.floor(seconds/60);
    return minutes >= 60
      ? [Math.floor(minutes/60),pad(minutes%60),pad(seconds%60)].join(':')
      : [pad(minutes),pad(seconds%60)].join(':');
  }
  function timerText() {
    if (!state.timer) return clockText(selectedTimer()*60);
    return clockText(state.timer.mode === 'stopwatch' ? timerElapsed() : Math.ceil(state.timer.duration-timerElapsed()));
  }
  function timerAction() {
    if (state.timer?.status==='running') return t('Pidä tauko','Take a break');
    if (state.timer) return t('Jatka','Continue');
    return t('Aloita','Start');
  }
  function timerStatus() {
    if (state.timer?.status==='paused') return t('Tauolla','On a break');
    if (selectedTimer()===0) return t('Opiskeluaika','Study time');
    return state.timer?t('Aikaa jäljellä','Time remaining'):t('Valmis, kun sinä olet','Ready when you are');
  }
  function syncTimerUI() {
    $$('[data-timer-digits]').forEach(el=>el.textContent=timerText());
    const total = $('[data-study-total]');
    if(total) total.textContent=clockText(Number(total.dataset.studyTotal)+timerElapsed());
    $$('[data-timer-label]').forEach(el=>el.textContent=timerStatus());
    $$('[data-timer-action]').forEach(el=>el.textContent=timerAction());
  }
  function finishTimer(automatic=false) {
    const timer=state.timer;if(!timer)return;
    const record=FysiikkaStudy.finish(timer);
    const secs=record?.seconds||0;
    // An idempotent ID keeps a finished timer from becoming duplicate sessions after refresh.
    if(record&&!state.sessions.some(s=>s.id===timer.id))state.sessions.push(record);
    state.timer=null;save();render(true);
    toast(secs>0?t(`Opiskeluaikaa tallennettu ${clockText(secs)}.`,`Study time saved · ${clockText(secs)}.`):t('Ajastin lopetettu. Alle sekunnin opiskeluhetkeä ei tallennettu.','Timer stopped. Sessions shorter than one second are not recorded.'));
  }
  function savedPage() {
    const lessons=state.saved.map(topicById).filter(Boolean);
    return `<main id="main" class="page-width" tabindex="-1"><div class="dashboard-intro"><div class="eyebrow">${t('PALAA OIVALLUKSIISI','COME BACK TO WHAT MATTERS')}</div><h1>${t('Tallennetut aiheet.','Your saved topics.')}</h1><p>${t('Pidä tärkeät aiheet käden ulottuvilla. Tallenna aihe kirjanmerkkipainikkeella.','Keep useful topics close. Use the bookmark button on any topic page to save it here.')}</p></div>${lessons.length?`<div class="saved-grid">${lessons.map(s=>`<article class="saved-card"><span class="eyebrow">FY${s.courseNumber} · ${t('AIHE','TOPIC')} ${String(forTopic(s).lessons.indexOf(s)+1).padStart(2,'0')}</span><h3>${e(l(s.title))}</h3><p>${e(l(s.summary))}</p><a class="text-link" href="${link(s.id)}">${t('Palaa aiheeseen','Return to topic')} ${I('arrow')}</a></article>`).join('')}</div>`:`<section class="panel empty-state" style="margin:10px 0 60px;padding:60px 20px">${I('bookmark')}<h3>${t('Tähän kannattaa palata.','Make it easy to come back.')}</h3><p>${t('Tallennetut aiheet ja niiden muistiinpanot ovat aina lähellä. Aloita tutustumalla FY3-kirjaan.','Your saved topics and notes are always close at hand. Start by exploring the FY3 book.')}</p><a href="#course/3" class="btn primary">${t('Avaa FY3','Explore FY3')}${I('arrow')}</a></section>`}</main>${footer()}`;
  }
  function electricitySources() {
    return `<section class="panel source-card"><h2>${t('FY6-aineistot','FY6 source material')}</h2>
      ${courses[6].sourceFiles.map(name => `<span class="source-file">${e(name)}</span>`).join('')}
      <p>${t('Kaavakortit noudattavat koosteessa käytettyjä merkintöjä. Käsitteiden selityksissä on hyödynnetty Tapio Salmisen teosta FY6 – Sähkö (lokakuu 2026, CC BY-SA 4.0). Esimerkit ja kuvat on laadittu tätä sivustoa varten.','Formula cards use the notation in your FY6 reference. Explanations draw on Tapio Salminen’s FY6 – Sähkö (October 2026, CC BY-SA 4.0). The worked examples and figures were created for this site.')}</p>
      <p><a href="https://tukes.fi/kodin-sahkoturvallisuus" target="_blank" rel="noopener">${t('Sähköturvallisuuden tausta · Tukes','Electrical protection · Tukes')}</a> ·
      <a href="https://tiedostot.ylioppilastutkinto.fi/kokeet/2026-03-25_FY_fi/grading-instructions.html" target="_blank" rel="noopener">${t('Kevään 2026 arviointiperusteet · YTL','Spring 2026 marking guidance · YTL')}</a></p>
      <a class="btn secondary small" href="#course/6">${t('Avaa FY6','Open FY6')}</a></section>`;
  }
  function resourcesPage() {
    const credit=courses[3].credits,fy7FormulaCount=new Set(courses[7].lessons.flatMap(s=>s.formulaCards.map(f=>f.id))).size;
    return `<main id="main" class="page-width" tabindex="-1"><div class="dashboard-intro"><div class="eyebrow">${t('LÄHTEET JA KÄYTTÖ','SOURCES & USE')}</div><h1>${t('Oppimateriaalin tausta.','The material behind your revision.')}</h1><p>${t('Tarkista selitysten, kaavojen ja kuvien lähteet. Jokaisen kaavakortin ja opiskelukuvan yhteydessä on lisäksi tarkka sivuviite.','Find the sources behind the explanations, equations and figures. Individual formula cards and study figures also include page references.')}</p></div><div class="sources-grid">${FysiikkaExams.resources()}<section class="panel source-card"><h2>${t('Oppikirja ja tekijä','Textbook & author')}</h2><p><strong>${e(credit.author)}</strong> · ${e(credit.title)}</p><p>${e(credit.edition)}</p><p style="margin-top:15px">${e(l(credit.changes))}</p><p style="margin-top:15px"><a href="${e(credit.url)}" target="_blank" rel="noopener">${t('Tekijän verkkosivusto','Author’s website')}</a> · <a href="${e(credit.licenseUrl)}" target="_blank" rel="noopener">${e(credit.license)}</a></p></section><section class="panel source-card"><h2>${t('FY3-aineistot','FY3 source material')}</h2>${['FY -03 (2).pdf','FY -03 (3)(1).pdf','Joule koe.pdf','FY3 OPPIKIRJATEKSTI 2021(1).pdf'].map(name=>`<span class="source-file">${e(name)}</span>`).join('')}<p style="margin-top:15px">${t('Kaavat noudattavat diojen merkintöjä. Selitykset pohjautuvat oppikirjaan. Kuvat on piirretty uudelleen, ja niiden rajaukset kerrotaan kuvan yhteydessä.','Equations follow the slide notation. Explanations draw on the textbook. Figures are redrawn, with their assumptions stated beside them.')}</p></section><section class="panel source-card"><h2>${t('FY4-aineistot','FY4 source material')}</h2>${courses[4].sourceFiles.map(name=>`<span class="source-file">${e(name)}</span>`).join('')}<p style="margin-top:15px">${e(l(courses[4].credits.changes))}</p><p style="margin-top:15px">${t('Oppikirjan koko selittävä sisältö on käyty läpi. Harjoitustehtäviä ei ole kopioitu.','All explanatory sections of the textbook have been reviewed. Its exercise banks have not been reproduced.')}</p><a class="btn secondary small" href="#course/4">${t('Avaa FY4','Open FY4')} ${I('arrow')}</a></section><section class="panel source-card"><h2>${t('FY5-aineistot','FY5 source material')}</h2>${courses[5].sourceFiles.map(name=>`<span class="source-file">${e(name)}</span>`).join('')}<p>${t('Tapio Salmisen FY5-oppikirjaa on käytetty käsitteiden taustana (CC BY-SA 4.0). Kaavakorttien merkinnät on tarkistettu opetusdioista.','Tapio Salminen’s FY5 textbook informed the concept explanations (CC BY-SA 4.0). Formula notation was checked against the supplied teaching slides.')}</p><a class="btn secondary small" href="#course/5">${t('Avaa FY5','Open FY5')}</a></section>${electricitySources()}<section class="panel source-card"><h2>${t('FY7-aineistot','FY7 source material')}</h2>${courses[7].sourceFiles.map(name=>`<span class="source-file">${e(name)}</span>`).join('')}<p style="margin-top:15px">${e(l(courses[7].credits.changes))}</p><p style="margin-top:15px">${e(l(courses[7].equationGuide))}</p><p style="margin-top:15px">${e(courses[7].credits.author)} · ${e(courses[7].credits.edition)} · <a href="${e(courses[7].credits.licenseUrl)}" target="_blank" rel="noopener">${e(courses[7].credits.license)}</a></p><a class="btn secondary small" href="#course/7">${t('Avaa FY7','Open FY7')} ${I('arrow')}</a><details style="margin-top:18px"><summary>${t('Tieteelliset tarkistuslähteet','Scientific cross-checks')}</summary><ul>${courses[7].verificationSources.map(ref=>`<li><a href="${e(ref.url)}" target="_blank" rel="noopener">${e(l(ref.title))}</a></li>`).join('')}</ul></details></section><section class="panel source-card"><h2>${t('FY8-aineistot','FY8 source material')}</h2>${courses[8].sourceFiles.map(name=>`<span class="source-file">${e(name)}</span>`).join('')}<p style="margin-top:15px">${e(l(courses[8].credits.changes))}</p><p style="margin-top:15px">${t('Kvanttifysiikasta kosmologiaan: kaikki oppikirjan selittävät luvut on käsitelty. Opetussuunnitelmaa laajentavat kohdat on merkitty.','From quantum physics to cosmology, all explanatory textbook chapters are covered. Topics extending the syllabus are labelled.')}</p><a class="btn secondary small" href="#course/8">${t('Avaa FY8','Open FY8')} ${I('arrow')}</a><details style="margin-top:18px"><summary>${t('Tieteelliset tarkistuslähteet','Scientific cross-checks')}</summary><ul>${courses[8].verificationSources.map(ref=>`<li><a href="${e(ref.url)}" target="_blank" rel="noopener">${e(l(ref.title))}</a></li>`).join('')}</ul></details></section><section class="panel source-card"><h2>${t('Yo-kokeeseen valmistautuminen','Preparing for the matriculation exam')}</h2><p>${t('Sovellustehtävät ovat alkuperäisiä harjoituksia. Ylen koesivut ja YTL:n arviointiohjeet ovat tukeneet harjoiteltavien taitojen valintaa. Harjoituspisteitä ei muuteta yo-arvosanoiksi.','Application tasks are original practice exercises. Yle exam pages and YTL marking guidance informed the skills they cover. Practice scores are not converted to matriculation grades.')}</p><ul>${(course.sources||[]).map(s=>`<li><a href="${e(s.url)}" target="_blank" rel="noopener">${e(l(s.title))}</a></li>`).join('')}</ul><a class="btn primary small" href="revision/#applications">${t('Avaa yo-sovellukset','Open exam applications')} ${I('arrow')}</a></section><section class="panel source-card"><h2>${t('Oma opiskelusi','Your study records')}</h2><p>${t('Muistiinpanot, kirjanmerkit, vastaukset ja opiskeluajat tallentuvat käyttämääsi selaimeen. Kertausmerkinnät ovat omaa arviotasi osaamisesta. Kirjoitettujen vastausten perustelut arvioit mallivastauksen avulla.','Notes, bookmarks, answers and study sessions are saved in your browser. Revision marks are your own assessment of understanding. Evaluate written reasoning against the model answers.')}</p><p style="margin-top:15px">${t(`FY3 sisältää 18 aihetta, 26 opiskelukuvaa, 36 käsite- ja perustelutehtävää ja 10 laajempaa sovellusta. FY4 sisältää 24 aihetta, 34 kaavakorttia ja 27 kuvaa tai kuvaajaa sekä selitetyt esimerkit. FY8 sisältää ${courses[8].lessons.length} aihetta ja ${courses[8].figures.length} havainnollistusta. FY7 sisältää ${courses[7].lessons.length} aihetta, ${fy7FormulaCount} kaavakorttia ja ${courses[7].figures.length} havainnollistusta sekä selitetyt esimerkit. YO-tehtävät ja käsitteiden lisäkertaus ovat saatavilla FY3–FY8-kirjoille. FY5:n käsitteet ja tehtävät löytyvät kurssikirjastosta. FY6 sisältää ${courses[6].lessons.length} aihetta sähkövarauksesta sähköturvallisuuteen.`,`FY3 contains 18 topics, 26 study figures, 36 core concept and reasoning exercises and 10 application sets. FY4 contains 24 topics, 34 formula cards, 27 illustrated figure sets and worked examples. FY8 adds ${courses[8].lessons.length} topics and ${courses[8].figures.length} illustrated figure sets. FY7 adds ${courses[7].lessons.length} topics, ${fy7FormulaCount} formula cards, ${courses[7].figures.length} illustrated figure sets and worked examples. Past-paper practice and focused revision are available for FY3–FY8. FY5 concept lessons and exercises are in the library. FY6 contains ${courses[6].lessons.length} lessons from electric charge to electrical protection.`)}</p><a class="btn secondary small" style="margin-top:18px" href="#study">${t('Omaan opiskeluun','Go to my study')} ${I('arrow')}</a></section></div></main>${footer()}`;
  }
  function formulasPage() {
    const data=courses[route.n]||courses[3],n=data.courseNumber||3;
    const fs=data.lessons.filter(s=>formulaGroup<0||s.group===formulaGroup).flatMap(s=>s.formulaCards.map(f=>({f,s}))),unique=[...new Map(fs.map(a=>[a.f.id,a])).values()];
    return `<main id="main" class="page-width" tabindex="-1"><div class="dashboard-intro"><div class="eyebrow">FY${n} · ${t('KAAVAT JA SUUREET','EQUATIONS & QUANTITIES')}</div><h1>${t('Kaava saa merkityksen.','Give every formula meaning.')}</h1><p>${t('Kaavat, suureiden selitykset, yksiköt ja käyttöehdot. Avaa aihe nähdäksesi koko asiayhteyden.','Equations, symbols, units and the conditions that make them work. Open a topic to see the complete context.')}</p><div class="formula-books">${Object.keys(courses).map(k=>`<a class="btn ${+k===n?'primary':'secondary'} small" href="#formulas/${k}">FY${k} · ${e(l(books.find(b=>b.n===+k).name))}</a>`).join('')}</div><div class="library-filter" role="group" aria-label="${t('Rajaa kaavoja','Filter formulas')}"><button class="${formulaGroup<0?'active':''}" data-action="formula-filter" data-group="-1">${t('Kaikki','All')}</button>${data.groups.map((g,i)=>`<button data-action="formula-filter" data-group="${i}" class="${formulaGroup===i?'active':''}">${e(l(g))}</button>`).join('')}</div></div><div class="formula-library">${unique.map(({f,s})=>`<div>${formulaCard(f)}<a class="text-link" href="${link(s.id,'formulas')}">${e(l(s.title))} ${I('arrow')}</a></div>`).join('')}</div></main>${footer()}`;
  }
  function render(preserveScroll=false) {
    if(!course)return;
    const openDetails = preserveScroll ? $$('[data-cross-details][open]').map(d=>d.dataset.crossDetails) : [];
    const y=scrollY, previousFocus=document.activeElement?.dataset?.action;
    observer?.disconnect();const previousCourse=route?.n;route=getRoute();course=courses[route.n]||courses[3];if(previousCourse!==route.n)formulaGroup=-1;document.documentElement.lang=state.lang;
    const currentView=[route.page,route.n,route.id].join('/');
    if(route.page==='course' && currentView!==lastView && topicById(route.id) && state.resume!==route.id){
      state.resume=route.id;
      save();
    }
    document.body.classList.toggle('focus-mode',focusMode&&route.page==='course'&&!!route.id);
    $('#app').innerHTML=header()+(route.page==='cross-revision'?FysiikkaCross.page(route.id)+footer():route.page.startsWith('exam-')?FysiikkaExams.page(route)+footer():route.page==='library'?libraryPage():route.page==='course'?coursePage():route.page==='study'?dashboardPage():route.page==='saved'?savedPage():route.page==='resources'?resourcesPage():formulasPage());
    document.title=`${route.page==='cross-revision'?FysiikkaCross.title(route.id):route.page==='exam-topic'?FysiikkaExams.topicTitle(route.id):route.page==='exam-analysis'?t('Koeanalyysi','Exam analysis'):route.page==='exam-practice'?t('YO-harjoittelu','Exam practice'):route.page==='exam-focus'?t('Käsitteen kertaus','Concept revision'):route.page==='course'?(l(topicById(route.id)?.title)||l(books.find(b=>b.n===route.n).name)):t('Kertauskirjasto','Revision library')} — Fysiikka`;
    if(preserveScroll) for (const detail of $$('[data-cross-details]')) detail.open=openDetails.includes(detail.dataset.crossDetails);
    math($('#app'));syncTimerUI();observeSections();
    $$('[data-sketch]').forEach(FysiikkaSketches.attach);
    window.FysiikkaAuth?.mountHeader?.();
    if(preserveScroll){window.scrollTo(0,y);if(previousFocus)$(`[data-action="${previousFocus}"]`)?.focus({preventScroll:true});}
    if(route.page==='exam-topic')FysiikkaExams.syncTopicIndex();
    lastView=currentView;
  }
  function sectionNavigate(id) {
    const el=$('#section-'+id);if(el)el.scrollIntoView({behavior:'instant',block:'start'});
    $$('[data-section-link]').forEach(a=>a.classList.toggle('current',a.dataset.sectionLink===id));
  }
  function observeSections() {
    if(!('IntersectionObserver' in window)||route.page!=='course'||!courses[route.n]||!route.id)return;
    observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
      if(visible[0]){const id=visible[0].target.id.replace('section-','');$$('[data-section-link]').forEach(a=>a.classList.toggle('current',a.dataset.sectionLink===id));}
    },{rootMargin:'-175px 0px -60% 0px',threshold:0});
    $$('.learning-section').forEach(el=>observer.observe(el));
  }
  function focusExamItem(r) {
    const itemId = r.id.slice(0, r.id.lastIndexOf('-') + 1) + r.examItem;
    const el = Array.from(document.querySelectorAll('[data-item]')).find(node => node.dataset.item === itemId);
    if (el) {
      el.tabIndex = -1;
      el.focus({preventScroll:true});
      el.scrollIntoView({block:'start'});
    }
  }
  function routeChanged({restoring=false}={}) {
    const r=getRoute();FysiikkaExams.enterRoute(r,{restoring});const key=`${r.page}/${r.n}/${r.id}`;menuOpen=false;
    if(lastView===key&&r.page==='course'&&topicById(r.id)){route=r;if(!restoring)sectionNavigate(r.section);closeMenu();return;}
    render();if(!restoring)window.scrollTo(0,0);$('#main')?.focus({preventScroll:true});
    if(!restoring&&r.page==='course'&&r.id&&r.section!=='theory')sectionNavigate(r.section);
    if(!restoring&&r.examItem) focusExamItem(r);
  }
  function closeMenu() {
    menuOpen=false;const menu=$('#topic-menu');menu?.classList.remove('open');if(menu&&innerWidth<=760)menu.inert=true;
    $$('[aria-controls="topic-menu"]').forEach(b=>b.setAttribute('aria-expanded','false'));
  }
  function openSearch() {
    const d=$('#search-dialog');d.innerHTML=`<div class="search-head">${I('search')}<label id="search-title" class="sr-only" for="topic-search">${t('Hae aiheita','Search topics')}</label><input id="topic-search" type="search" placeholder="${t('Hae aihetta, käsitettä tai kaavaa…','Search a topic, concept or formula…')}" autocomplete="off"><button class="icon-button" data-action="close-search" aria-label="${t('Sulje haku','Close search')}">${I('close')}</button></div><div class="search-results" id="search-results"></div><div class="search-foot"><span>${Object.keys(courses).map(n=>'FY'+n).join(' · ')} · ${t('suomi ja englanti','Finnish and English')}</span><span>Esc ${t('sulje','to close')}</span></div>`;d.showModal();searchResults('');$('#topic-search').focus();
  }
  function searchResults(query) {
    const q=query.toLocaleLowerCase().trim();
    const found=allLessons.filter(s=>JSON.stringify([s.title,s.summary,s.sections.map(p=>p.title),s.formulaCards.map(f=>[f.title,f.tex])]).toLocaleLowerCase().includes(q));
    $('#search-results').innerHTML=found.length?found.map(s=>`<a href="${link(s.id)}" data-close-search>${I('book')}<span>${e(l(s.title))}<small>FY${s.courseNumber} · ${e(l(forTopic(s).groups[s.group]))}</small></span>${I('arrow')}</a>`).join(''):`<div class="empty-state"><p>${t('Ei osumia. Kokeile esimerkiksi lämpö tai paine.','No matches. Try heat, pressure or energy.')}</p></div>`;
  }
  function updateGraph() {
    const mass=$('#mass-range'),volume=$('#volume-range');
    if(mass){const m=+mass.value,q=+$('#heat-range').value;$('#mass-label').textContent=number(m,2)+' kg';$('#heat-label').textContent=number(q)+' kJ';$('#live-graph').innerHTML=heatingGraph(m,4180,q);$('#graph-insight').innerHTML=heatingInsight(m,q);math($('#graph-insight'));}
    if(volume){const v=+volume.value;$('#volume-label').textContent=number(v)+' L';$('#live-graph').innerHTML=gasGraph(v);}
  }
  document.addEventListener('click',event=>{
    if(event.target.closest('.skip-link')){event.preventDefault();$('#main')?.focus();return;}
    if(menuOpen&&!event.target.closest('.course-sidebar')&&!event.target.closest('[data-action="menu"]'))closeMenu();
    const sectionLink=event.target.closest('[data-section-link]');
    if(sectionLink&&sectionLink.getAttribute('href')===location.hash){event.preventDefault();sectionNavigate(sectionLink.dataset.sectionLink);closeMenu();return;}
    const linkEl=event.target.closest('[data-close-search]');if(linkEl)$('#search-dialog').close();
    const b=event.target.closest('[data-action]');if(!b)return;
    const action=b.dataset.action;
    if(action==='lang'){state.lang=b.dataset.lang;save();window.FysiikkaAuth?.setLang?.(state.lang);render(true);}
    else if(action==='cross-complete'){
      const id=b.dataset.id;
      state.briefCompleted=state.briefCompleted.includes(id)?state.briefCompleted.filter(item=>item!==id):[...state.briefCompleted,id];
      save();render(true);
    }
    else if(action==='search')openSearch();
    else if(action==='close-search')$('#search-dialog').close();
    else if(action==='sample'){sampleWeek=!sampleWeek;render(true);}
    else if(action==='menu'){
      menuOpen=!menuOpen;const menu=$('#topic-menu');menu.classList.toggle('open',menuOpen);menu.inert=!menuOpen;
      $$('[aria-controls="topic-menu"]').forEach(el=>el.setAttribute('aria-expanded',String(menuOpen)));
      if(menuOpen)$('.sidebar-close',menu)?.focus();else $('.mobile-topics-button:not(.sidebar-close)')?.focus();
    }
    else if(action==='focus'){focusMode=!focusMode;render(true);toast(focusMode?t('Lukutila käytössä. Poistu samasta painikkeesta.','Focus view is on. Use the same button to exit.'):t('Koko näkymä palautettu.','Full workspace restored.'));}
    else if(action==='bookmark'){const id=b.dataset.id;state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];save();render(true);toast(state.saved.includes(id)?t('Aihe tallennettu. Löydät sen profiilipainikkeesta.','Topic saved. Find it from your profile button.'):t('Aihe poistettu tallennetuista.','Bookmark removed.'));}
    else if(action==='complete'){const id=b.dataset.id;state.completed=state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id];save();render(true);toast(state.completed.includes(id)?t('Aihe merkitty kerratuksi. Edistyminen päivitetty.','Topic marked revised. Your progress is updated.'):t('Kertausmerkintä poistettu.','Revision mark removed.'));}
    else if(action==='hint'){const q=b.dataset.q;state.answers[q]={...state.answers[q],hint:!state.answers[q]?.hint};save();render(true);}
    else if(action==='formula-filter'){formulaGroup=Number(b.dataset.group);render(true);}
    else if(action==='preset'){if(state.timer)return;state.timerPreset=Number(b.dataset.minutes);save();render(true);}
    else if(action==='timer-toggle'){
      if(!state.timer)state.timer={id:crypto.randomUUID(),topic:state.resume,mode:selectedTimer()===0?'stopwatch':'countdown',duration:selectedTimer()===0?null:selectedTimer()*60,elapsed:0,startedAt:Date.now(),status:'running',segments:[]};
      else if(state.timer.status==='running')state.timer=FysiikkaStudy.pause(state.timer);
      else {state.timer.startedAt=Date.now();state.timer.status='running';}
      save();render(true);
    }
    else if(action==='timer-finish')finishTimer();
  });
  document.addEventListener('input',event=>{
    const el=event.target;
    if(el.id==='topic-search')searchResults(el.value);
    else if(el.dataset.note){state.notes[el.dataset.note]=el.value;save();}
    else if(el.hasAttribute('data-cross-range'))CrossFigures.update(el,state.lang);
    else if(el.id.endsWith('-range'))updateGraph();
    else if(el.name==='answer'){const form=el.closest('[data-q]');if(form){state.answers[form.dataset.q]={...state.answers[form.dataset.q],draft:el.value,checked:false,correct:false};save();$('.feedback',form)?.remove();}}
  });
  document.addEventListener('submit',event=>{
    const form=event.target;if(!form.dataset.form)return;event.preventDefault();
    if(form.dataset.form==='goal'){state.goal=Math.min(40,Math.max(1,Number(new FormData(form).get('goal'))||4));save();render(true);toast(t('Viikkotavoite tallennettu.','Weekly goal saved.'));}
    if(form.dataset.form==='question'){
      const q=allLessons.flatMap(s=>s.questions).find(q=>q.id===form.dataset.q),raw=String(new FormData(form).get('answer')||'');
      if(q.kind==='written')return;
      const normalized=raw.replace(/\s/g,'').replace(',','.');
      if(q.kind==='numeric'&&(!normalized||!Number.isFinite(Number(normalized)))){toast(t('Kirjoita numero. Yksikkö on annettu kentän vieressä.','Enter a number. The unit is shown beside the field.'));return;}
      const correct=q.kind==='choice'?Number(raw)===q.correct:Math.abs(Number(normalized)-q.value)<=Math.abs(q.value)*q.tolerance;
      state.answers[q.id]={...state.answers[q.id],draft:raw,checked:true,correct};save();const y=scrollY;render(true);window.scrollTo(0,y);const feedback=$(`[data-q="${q.id}"] .feedback`);if(feedback){feedback.tabIndex=-1;feedback.focus({preventScroll:true});}
    }
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){if(menuOpen){closeMenu();$('.mobile-topics-button:not(.sidebar-close)')?.focus();}else if(focusMode){focusMode=false;render(true);}}
    if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!$('#search-dialog').open){event.preventDefault();openSearch();}
  });
  $('#search-dialog').addEventListener('click',event=>{if(event.target===$('#search-dialog'))$('#search-dialog').close();});
  document.addEventListener('change',event=>{
    if(event.target.id==='brief-topic') navigation.go('#cross-revision/'+event.target.value);
  });
  const navigation = FysiikkaNavigation.create({
    capture: () => ({formulaGroup, focusMode, exams:FysiikkaExams.captureView()}),
    restore: view => {
      route=getRoute();
      formulaGroup=Number.isInteger(view.formulaGroup)?view.formulaGroup:-1;
      focusMode=!!view.focusMode;
      FysiikkaExams.restoreView(view.exams);
    },
    change: routeChanged
  });
  window.addEventListener('resize',()=>{const menu=$('#topic-menu');if(menu)menu.inert=innerWidth<=760&&!menuOpen;});
  window.addEventListener('storage',event=>{if(event.key===KEY&&event.newValue){try{const incoming=JSON.parse(event.newValue);if(incoming&&Array.isArray(incoming.sessions)){state={...state,...incoming};render(true);}}catch{/* Ignore an invalid record from another tab. */}}});
  window.addEventListener('fysiikka:auth-state-replaced',()=>{readStoredState();state.completed=state.completed.filter(id=>topicById(id));state.saved=state.saved.filter(id=>topicById(id));FysiikkaExams.reload?.();if(course)render(true);});
  window.addEventListener('fysiikka:lang-changed',ev=>{const next=ev.detail?.lang==='fi'?'fi':'en';if(state.lang!==next){state.lang=next;if(course)render(true);}});
  setInterval(()=>{if(FysiikkaStudy.countdownEnded(state.timer))finishTimer(true);else syncTimerUI();},1000);
  Promise.all(['content.json?v=11','fy4.json?v=10','fy5.json?v=12','fy6.json?v=12','fy7.json?v=10','fy8.json?v=10','exams.json?v=10','exam-focus.json?v=12','exam-lessons.json?v=1','cross-book.json?v=2'].map(url=>fetch(url).then(r=>{if(!r.ok)throw new Error(url);return r.json();}).catch(error=>{if(url.startsWith('cross-book.'))return null;throw error;}))).then(([fy3,fy4,fy5,fy6,fy7,fy8,examData,examFocus,examLessons,crossThemes])=>{
    courses={3:fy3,4:fy4,5:fy5,6:fy6,7:fy7,8:fy8};courses[4].sampleTopic='fy4-friction';for(const [n,data] of Object.entries(courses)){data.courseNumber=+n;data.lessons.forEach(s=>s.courseNumber=+n);}
    allLessons=Object.values(courses).flatMap(data=>data.lessons);course=courses[3];
    const taskById=new Map(examData.tasks.map(task=>[task.id,task]));
    FysiikkaCross.configure({guide:crossThemes, t,l,e,I,lang:()=>state.lang,completed:()=>state.briefCompleted});
    for(const item of examLessons){
      const lesson=topicById(item.lesson);
      item.tasks=item.papers.map(id=>taskById.get(id));
      (lesson.examLessons ||= []).push(item);
    }
    FysiikkaExams.configure({data:examData,focus:examFocus,books,courses,getLang:()=>state.lang,rerender:render,toast,navigate:(destination,replace)=>navigation.go(destination,replace)});
    if(!state.legacyImported){
      let legacy=null;try{legacy=JSON.parse(localStorage.getItem('fysiikka-fy3-v1')||'null');}catch{}
      if(!hadStoredState&&legacy){state.lang=legacy.lang==='fi'?'fi':'en';state.resume=legacy.resume||state.resume;}
      state=FysiikkaStudy.importLegacy(state,legacy,course.lessons);save(!hadStoredState&&!legacy);
    }
    state.completed=state.completed.filter(id=>topicById(id));state.saved=state.saved.filter(id=>topicById(id));
    if(FysiikkaStudy.countdownEnded(state.timer))finishTimer(true);
    navigation.start();
  }).catch(()=>{$('#app').innerHTML=`<main class="loading"><h1>${t('Materiaali ei latautunut.','The library didn’t load.')}</h1><p>${t('Päivitä sivu ja yritä uudelleen.','Refresh this page and try again.')}</p><a class="btn primary" href="./">${t('Yritä uudelleen','Try again')}</a></main>`;});
})();
