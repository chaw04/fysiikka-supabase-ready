'use strict';
(() => {
  const STORAGE = 'fysiikka-fy3-v1';
  const app = document.getElementById('app');
  const searchDialog = document.getElementById('search-dialog');
  const settingsDialog = document.getElementById('settings-dialog');
  let course, lang = 'fi', route = {page:'home'}, pageNumber = 0, toastTimer;
  let filters = {kind:'all',topic:'all',text:'',review:false,saved:false};
  let state = {lang:'fi',completed:[],bookmarks:[],responses:{},notes:{},resume:'systems',exam:null,caseResponses:{}};
  const icons = {
    home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    book:'<path d="M12 5v15M3 4c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1z"/>',
    pencil:'<path d="m4 15 11-11 5 5L9 20l-6 1zM13 6l5 5M4 15l5 5"/>',
    formula:'<path d="M18 3h-3c-2 0-3 2-3 4l-1 10c0 3-2 4-5 4M6 10h12"/>',
    flask:'<path d="M9 3h6M10 3v7L4 19c-1 2 0 2 2 2h12c2 0 3 0 2-2l-6-9V3M7 15h10"/>',
    exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h3"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
    fire:'<path d="M12 2c1 5 6 6 6 12a7 7 0 0 1-14 0c0-3 2-5 4-7-1 5 2 6 2 6s3-4 2-11z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    gas:'<circle cx="7" cy="7" r="2"/><circle cx="17" cy="5" r="2"/><circle cx="15" cy="16" r="2"/><circle cx="5" cy="18" r="2"/><path d="m9 7 6-2M7 9l-2 7m4-8 5 6"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    settings:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="currentColor"/><circle cx="15" cy="17" r="2.5" fill="currentColor"/>',
    print:'<path d="M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7z"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v1"/>',
    reset:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>'
  };
  const I = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.book}</svg>`;
  const U = (fi,en) => lang === 'fi' ? fi : en;
  const D = obj => obj ? obj[lang] : '';
  const esc = value => String(value??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = (value,digits=1) => Number(value).toLocaleString(lang==='fi'?'fi-FI':'en-GB',{maximumFractionDigits:digits});
  const lessonById = id => course.lessons.find(x=>x.id===id);
  const allQuestions = () => course.lessons.flatMap(l=>l.questions.map(q=>({...q,lesson:l})));
  const currentLesson = () => lessonById(route.id)||course.lessons[0];
  const kindLabel = kind => ({choice:U('Käsitteellinen','Conceptual'),numeric:U('Laskutehtävä','Calculation'),written:U('Perustele','Explain your reasoning')})[kind];

  function save() {
    state.lang=lang;
    try {
      localStorage.setItem(STORAGE,JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('fysiikka:local-progress-changed', { detail: { key: STORAGE } }));
    } catch { document.body.classList.add('storage-failure');document.body.dataset.storageWarning=U('Selain ei voi tallentaa edistymistä. Vie varmuuskopio asetuksista.','This browser cannot save progress. Export a backup from settings.'); }
  }
  function restore(raw) {
    if(!raw || typeof raw!=='object')return;
    const ids=new Set(course.lessons.map(x=>x.id));
    const qids=new Set(allQuestions().map(x=>x.id));
    state.lang=raw.lang==='en'?'en':'fi';
    state.completed=Array.isArray(raw.completed)?[...new Set(raw.completed.filter(x=>ids.has(x)))]:[];
    state.bookmarks=Array.isArray(raw.bookmarks)?[...new Set(raw.bookmarks.filter(x=>qids.has(x)))]:[];
    state.notes={};state.responses={};
    for(const [k,v] of Object.entries(raw.notes||{}))if(ids.has(k)&&typeof v==='string')state.notes[k]=v.slice(0,30000);
    for(const [k,v] of Object.entries(raw.responses||{}))if(qids.has(k)&&v&&typeof v==='object')state.responses[k]={text:typeof v.text==='string'?v.text.slice(0,30000):'',reason:typeof v.reason==='string'?v.reason.slice(0,30000):'',choice:Number.isInteger(v.choice)?v.choice:null,checked:v.checked===true,correct:v.correct===true,revealed:v.revealed===true,hint:v.hint===true,rating:['understood','review'].includes(v.rating)?v.rating:null,rubric:Array.isArray(v.rubric)?v.rubric.filter(x=>Number.isInteger(x)&&x>=0&&x<5):[]};
    state.resume=ids.has(raw.resume)?raw.resume:'systems';
    const e=raw.exam;
    if(e&&Number.isFinite(e.startedAt)&&[45,60,90].includes(e.duration)&&e.startedAt>0) {
      const examIds=new Set(course.exam.map(x=>x.id)); const answers={},rubric={};
      for(const [k,v] of Object.entries(e.answers||{}))if(examIds.has(k)&&typeof v==='string')answers[k]=v.slice(0,50000);
      for(const [k,v] of Object.entries(e.rubric||{}))if(/^exam-(ice|gas|data)-[0-3]$/.test(k)&&v===true)rubric[k]=true;
      state.exam={startedAt:e.startedAt,duration:e.duration,answers,rubric,submitted:e.submitted===true,expired:e.expired===true};
    }
    state.caseResponses={};
    for(const item of course.applications||[]){
      const source=raw.caseResponses?.[item.id];if(!source||typeof source!=='object')continue;
      const scores={},predictions={};
      item.task.rubric.forEach((r,i)=>{const v=Number(source.scores?.[i]);if(Number.isInteger(v)&&v>=0&&v<=r.points)scores[i]=v;});
      (item.predictions||[]).forEach((p,i)=>{const v=source.predictions?.[i];if(typeof v==='string'&&/^\d$/.test(v)&&+v<p.options.length)predictions[i]=v;});
      state.caseResponses[item.id]={text:typeof source.text==='string'?source.text.slice(0,50000):'',scores,predictions,revealed:source.revealed===true,checked:source.checked===true,done:source.done===true,hints:Number.isInteger(source.hints)?Math.max(0,Math.min(3,source.hints)):0};
    }
    lang=state.lang;
  }
  function toast(message) {
    const node=document.getElementById('toast');node.textContent=message;node.classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),3000);
  }
  function navigate(page,id='',tab='theory') {
    if(page==='home'){location.assign(new URL('./#library',document.baseURI).href);return;}
    if(page==='lesson'){const part=({example:'examples',practice:'practice',formulas:'formulas',visuals:'visuals'})[tab]||'theory';location.assign(new URL(`./#course/3/${id||state.resume||'systems'}/${part}`,document.baseURI).href);return;}
    if(page==='formulas'||page==='resources'){location.assign(new URL('./#'+page,document.baseURI).href);return;}
    const hash=['lesson','applications'].includes(page)&&id?`${page}/${id}/${tab}`:page;
    document.body.classList.remove('menu-open');
    if(location.hash.slice(1)===hash)readRoute();else navigation.go('#'+hash);
  }
  function readRoute({restoring=false}={}) {
    const [page,id,tab]=location.hash.slice(1).split('/');
    const valid=['home','lesson','practice','formulas','labs','exam','resources','applications'];
    route={page:valid.includes(page)?page:'home',id,tab:['theory','example','practice','formulas','visuals'].includes(tab)?tab:'theory'};
    if(route.page==='applications'&&route.id&&route.tab==='theory')route.tab='example';
    if(route.page==='lesson') {route.id=currentLesson().id;state.resume=route.id;save();}
    if(!restoring)pageNumber=0;render();if(!restoring)window.scrollTo(0,0);
    document.querySelector('#main h1')?.focus({preventScroll:true});
  }
  function button(text,action,cls='btn',extra='') {return `<button class="${cls}" data-action="${action}" ${extra}>${text}</button>`;}
  function footer() {return `<footer class="footer"><span>Fysiikka · ${U('Rauha ymmärtää. Varmuus ratkaista.','Space to understand. Confidence to solve.')}</span><button data-go="resources">${U('Lähteet, lisenssi ja opiskelutiedot','Sources, licence & study data')}</button></footer>`;}
  function shell(content) {
    const navs=[['home','home',U('Yleiskatsaus','Overview')],['lesson','book',U('Oppitunnit','Lessons')],['practice','pencil',U('Tehtäväpankki','Practice bank')],['applications','exam',U('YO-sovellukset','Exam applications')],['formulas','formula',U('Kaavakokoelma','Formula reference')],['labs','flask',U('Havainnollistukset','Interactive models')],['exam','exam',U('YO-harjoitus','Exam practice')]];
    const active=route.page;
    const percent=Math.round(state.completed.length/course.lessons.length*100);
    return `<div class="app-shell"><aside class="sidebar" aria-label="${U('Päänavigaatio','Main navigation')}">
      <button class="brand" data-go="home"><span class="brand-mark">f</span><div><strong>Fysiikka</strong><span>${U('LUKION OPPIMISTILA','LUKIO STUDY SPACE')}</span></div></button>
      <button class="mobile-close" data-action="menu" aria-label="${U('Sulje valikko','Close menu')}">${I('close')}</button>
      <div class="course-select"><span class="badge">FY3</span><div><strong>${U('Energia ja lämpö','Energy and heat')}</strong><small>${U('YO-kertaus · 2 op','Exam revision · 2 credits')}</small></div></div>
      <nav class="side-nav">${navs.map(([page,icon,label])=>`<button data-go="${page}" class="nav-btn ${active===page?'active':''}" ${active===page?'aria-current="page"':''}>${I(icon)}${label}${page==='practice'?'<span class="nav-count">54</span>':''}${page==='labs'?'<span class="nav-count">3</span>':''}</button>`).join('')}</nav>
      <div class="side-scroll"><div class="side-heading">${U('KURSSIN SISÄLTÖ','COURSE CONTENT')}</div>${course.groups.map((g,idx)=>`<details class="side-group" ${active==='lesson'&&currentLesson().group===idx?'open':idx===0&&active!=='lesson'?'open':''}><summary>${I('chevron')}${D(g)}</summary>${course.lessons.filter(l=>l.group===idx).map(l=>`<button class="side-lesson ${active==='lesson'&&route.id===l.id?'active':''}" data-lesson="${l.id}">${D(l.title)}${state.completed.includes(l.id)?'<span class="check">✓</span>':''}</button>`).join('')}</details>`).join('')}</div>
      <div class="side-footer"><div class="side-progress"><span>${U('Oma edistyminen','Your progress')}</span><strong>${percent}%</strong></div><div class="progress-track" role="progressbar" aria-label="${U('Luetut oppitunnit','Completed lessons')}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percent}%"></span></div><div class="side-footnote"><span>${state.completed.length}/18 ${U('oppituntia merkitty','lessons marked')}</span><button data-action="settings" aria-label="${U('Opiskelutietojen asetukset','Study data settings')}">${I('settings')}</button></div></div></aside>
      <button class="mobile-scrim" data-action="menu" tabindex="-1" aria-label="${U('Sulje valikko','Close menu')}"></button>
      <div class="main-shell"><header class="topbar"><button class="mobile-menu" data-action="menu" aria-label="${U('Avaa valikko','Open menu')}" aria-expanded="false">${I('menu')}</button><div class="breadcrumb"><button data-go="home">${U('Kirjasto','Library')}</button>${I('chevron')}<span>FY3</span>${I('chevron')}<strong>${navs.find(n=>n[0]===active)?.[2]||U('Lähteet','Resources')}</strong></div><div class="top-actions"><button class="search-trigger" data-action="search" aria-label="${U('Hae oppitunteja','Search lessons')}">${I('search')}<span>${U('Hae aihetta…','Find a topic…')}</span><kbd>/</kbd></button><div class="language" aria-label="${U('Kieli','Language')}"><button data-lang="fi" class="${lang==='fi'?'active':''}" aria-pressed="${lang==='fi'}">FI</button><button data-lang="en" class="${lang==='en'?'active':''}" aria-pressed="${lang==='en'}">EN</button></div><div id="auth-header-slot" class="fys-account-slot"><button class="avatar" data-action="settings" aria-label="${U('Omat opiskelutiedot','My study data')}">C</button></div></div></header><main id="main" class="wrap" tabindex="-1">${content}${footer()}</main></div></div>`;
  }
  function render(keep=false) {
    const y=window.scrollY;const focused=document.activeElement?.id;
    const views={home:home,lesson:lesson,practice:practice,formulas:formulas,labs:labs,exam:exam,resources:resources,applications:applications};
    document.documentElement.lang=lang;
    document.title=`Fysiikka — ${route.page==='lesson'?D(currentLesson().title):U('FY3 Energia ja lämpö','FY3 Energy and heat')}`;
    app.innerHTML=shell((views[route.page]||home)());
    if(keep){window.scrollTo(0,y);if(focused)document.getElementById(focused)?.focus({preventScroll:true});}
    syncDrawer();updateLabs();updateTimer();renderAllMath(app);
    window.FysiikkaAuth?.mountHeader?.();
  }
  function syncDrawer() {
    const mobile=window.matchMedia('(max-width:760px)').matches;
    const open=document.body.classList.contains('menu-open');
    const sidebar=document.querySelector('.sidebar');if(sidebar)sidebar.inert=mobile&&!open;
    document.querySelector('.mobile-menu')?.setAttribute('aria-expanded',String(open));
  }
  function setMenu(open) {
    document.body.classList.toggle('menu-open',open);syncDrawer();
    (open?document.querySelector('.mobile-close'):document.querySelector('.mobile-menu'))?.focus({preventScroll:true});
  }
  function art() {return `<svg viewBox="0 0 330 225" role="img" aria-label="${U('Alkuperäinen lämpöopin kuvitus','Original thermodynamics illustration')}"><defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#8fae9b" stroke-opacity=".13" stroke-width=".6"/></pattern></defs><rect width="330" height="225" fill="url(#grid)"/><g transform="translate(178 94) rotate(-28)" fill="none" stroke="#b8d5c1" stroke-width=".9"><ellipse rx="94" ry="46"/><ellipse rx="94" ry="46" transform="rotate(60)"/><ellipse rx="94" ry="46" transform="rotate(120)"/></g><circle cx="178" cy="94" r="22" fill="#efa489"/><circle cx="250" cy="49" r="5" fill="#d7e9c0"/><circle cx="150" cy="177" r="4" fill="#d7e9c0"/><path d="M27 161h21l11-27 15 43 12-26h28" fill="none" stroke="#edab8e" stroke-width="1.5"/><text x="23" y="37" fill="#b9d2bf" font-family="Georgia" font-size="14">ΔU = Q + W</text><text x="268" y="193" fill="#b9d2bf" font-family="Georgia" font-size="17">T</text><path d="M280 183v-43m-6 6 6-6 6 6" stroke="#b9d2bf" fill="none"/></svg>`;}
  function home() {
    const books=[['3','Energia ja lämpö','Energy and heat'],['4','Voima ja liike','Force and motion'],['5','Jaksollinen liike ja aallot','Oscillations and waves'],['6','Sähkö','Electricity'],['7','Sähkömagnetismi ja valo','Electromagnetism and light'],['8','Aine, säteily ja kvantittuminen','Matter, radiation and quanta']];
    const tiles=[['book',U('Ymmärrä ilmiö','Understand the physics'),U('Selkeät selitykset ja ratkaistut esimerkit.','Clear explanations and worked examples.'),'lesson'],['pencil',U('Harjoittele ratkaisemista','Practise problem solving'),U('Käsitteitä, laskuja ja perusteluja.','Concepts, calculations, and reasoning.'),'practice'],['formula',U('Kaavat haltuun','Make formulas make sense'),U('Kaava, käyttötapa ja tärkeät oletukset.','Equations, applications, and assumptions.'),'formulas'],['exam',U('Valmistaudu YO-kokeeseen','Prepare for the exam'),U('Ajastettu harjoitus ja itsearviointi.','Timed practice with self-assessment.'),'exam']];
    return `<div class="section-heading"><span class="eyebrow">${U('FYSIIKAN KIRJASTO','YOUR PHYSICS LIBRARY')}</span><span class="small muted">FY3–FY8</span></div><div class="shelf">${books.map(([n,fi,en],idx)=>`<button class="book" ${idx?'disabled':'data-go="home"'} title="${idx?U('Tämän kurssin sisältö lisätään myöhemmin','Content for this course will be added later'):U('Avaa FY3','Open FY3')}"><b>FY${n}</b><svg viewBox="0 0 100 100" fill="none" stroke="currentColor"><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="24"/><path d="M10 50h80M50 10v80"/></svg>${idx?'':'<span class="book-status">✓</span>'}<strong>${U(fi,en)}</strong><small>${idx?U('Tulossa myöhemmin','Coming later'):U('Avoinna opiskeluun','Ready to study')}</small></button>`).join('')}</div>
    <section class="overview-hero"><div class="hero-copy"><div class="eyebrow">${U('FYSIIKKA 3 · 2 OP · YO-KERTAUS','PHYSICS 3 · 2 CREDITS · EXAM REVISION')}</div><h1 tabindex="-1">${U('Energia ja lämpö','Energy and heat')}</h1><p>${U('Ymmärrä, miten energia siirtyy ja aine muuttuu. Rakenna varma pohja ylioppilaskokeeseen — yksi ilmiö, perustelu ja ratkaisu kerrallaan.','Understand how energy moves and matter changes. Build a confident foundation for the Finnish matriculation exam — one concept, explanation, and solution at a time.')}</p><div class="hero-meta"><span>${I('book')}18 ${U('oppituntia','lessons')}</span><span>${I('pencil')}54 ${U('perustehtävää','core exercises')}</span><span>10 ${U('YO-sovellusta','exam applications')}</span><span>${I('flask')}3 ${U('mallia','models')}</span><span>FI / EN</span></div></div><div class="hero-art">${art()}<span class="art-label">${U('TUTKI. YMMÄRRÄ. SOVELLA.','EXPLORE. UNDERSTAND. APPLY.')}</span></div></section>
    <div class="section-heading"><h2>${U('Sinun tapasi kerrata','Your way to revise')}</h2><button class="text-btn" data-lesson="${state.resume}">${U('Jatka opiskelua','Continue learning')}</button></div><section class="action-grid">${tiles.map(([icon,title,body,go])=>`<button class="action-card" data-go="${go}"><span class="icon-wrap">${I(icon)}</span><h3>${title}</h3><p>${body}</p></button>`).join('')}</section>
    <div class="section-heading"><h2>${U('Kurssin sisältö','Explore the course')}</h2><span class="small muted">${U('Kaikki oppitunnit avoinna','All lessons unlocked')}</span></div><section class="roadmap">${course.groups.map((g,i)=>`<article class="group-card"><div class="group-card-head"><div class="group-icon">${I(['sun','fire','gas','flask'][i])}</div><div><h3>${D(g)}</h3><small>${course.lessons.filter(l=>l.group===i).length} ${U('oppituntia','lessons')}</small></div></div>${course.lessons.filter(l=>l.group===i).map(l=>`<button class="lesson-row" data-lesson="${l.id}"><span class="lesson-dot ${state.completed.includes(l.id)?'done':''}">${state.completed.includes(l.id)?'✓':''}</span><span>${D(l.title)}</span><span class="lesson-time">${l.minutes} min</span></button>`).join('')}</article>`).join('')}</section>
    ${applicationsTeaser()}<section class="exam-banner"><div><div class="eyebrow">${U('YMMÄRTÄMISESTÄ OSAAMISEEN','FROM UNDERSTANDING TO CONFIDENCE')}</div><h3>${U('Pelkkä oikea numero ei vielä kerro kaikkea.','A correct number is only part of the answer.')}</h3><p>${U('Harjoittele mallin valintaa, perusteluja, suureyhtälöitä ja yksiköitä.','Practise choosing a model, explaining it, showing equations, and using units.')}</p></div><button class="btn" data-go="exam">${U('Avaa YO-harjoitus','Open exam practice')}</button></section>`;
  }
  function title(eyebrow,heading,description,action='') {return `<div class="page-title"><div class="eyebrow muted">${eyebrow}</div><div class="page-title-row"><div><h1 tabindex="-1">${heading}</h1><p class="description">${description}</p></div>${action}</div></div>`;}
  function figureGallery(l) {
    return `<section class="ff-topic-figures"><h2 class="ff-topic-heading">${U('Kuvat, kuvaajat ja niiden tulkinta','Diagrams, graphs and how to read them')}</h2>${FysiikkaFigures.render(l,course,lang)}</section>`;
  }
  function lesson() {
    const l=currentLesson(),tab=route.tab||'theory',done=state.completed.includes(l.id);
    const head=title(`FY3 · ${D(course.groups[l.group])}`,D(l.title),D(l.summary),button(`${I(done?'check':'book')}${done?U('Merkitty opiskelluksi','Marked complete'):U('Merkitse opiskelluksi','Mark as studied')}`,'complete',`btn ${done?'soft':'secondary'}`));
    const tabs=`<div class="tabs" aria-label="${U('Oppitunnin osiot','Lesson sections')}">${[['theory',U('Oppitunti','Explanation')],['formulas',U('Kaavat ja suureet','Equations & quantities')],['visuals',U('Kuvat ja kuvaajat','Diagrams & graphs')],['example',U('Ratkaistu esimerkki','Worked example')],['practice',U('Harjoittele · 3 tehtävää','Practise · 3 exercises')]].map(([v,t])=>`<button data-tab="${v}" class="${tab===v?'active':''}" aria-pressed="${tab===v}">${t}</button>`).join('')}</div>`;
    const aside=`<aside class="reading-aside"><div class="ff-summary"><h3>${U('Kuvat kuuluvat oppituntiin','Diagrams are part of the lesson')}</h3><p>${(l.figureIds||[]).length} ${U('lähteisiin perustuvaa kuvaa tai kuvaajaa sekä tulkintatehtäviä.','source-based diagrams or graphs with interpretation checks.')}</p><button class="btn secondary" data-tab="visuals">${U('Avaa kuvat ja kuvaajat','Open diagrams & graphs')}</button></div><div class="note-card">${I('info')}<h3>${U('Vältä tämä virhe','A common pitfall')}</h3><p>${D(l.warning)}</p></div><div><label class="notes-head" for="lesson-notes">${U('Omat muistiinpanot','Your notes')}</label><textarea id="lesson-notes" class="note-input" data-note="${l.id}" placeholder="${U('Kirjoita oivallus tai kysymys…','Write an insight or question…')}">${esc(state.notes[l.id]||'')}</textarea><span class="small muted">${U('Tallentuu tähän selaimeen.','Saved in this browser.')}</span></div><div class="source-note">${U('Aihepohja: Tapio Salminen, FY3, s.','Topic reference: Tapio Salminen, FY3, pp.')} ${esc(l.id==='radiation'?'22–25, 27–29; '+U('säteilylaki dioista, s. 34–35','radiation law from slides, pp. 34–35'):l.pages)}. ${U('Mukautettu ja täydennetty oppimateriaali.','Adapted and extended learning material.')} <button class="text-btn" data-go="resources">${U('Lähdetiedot','Credits')}</button></div></aside>`;
    let body='';
    if(tab==='theory')body=l.sections.map(s=>`<section class="lesson-section"><h2>${D(s.title)}</h2><p>${D(s.body)}</p>${s.formula?`<div class="equation" aria-label="${U('Kaava','Equation')}">${s.formula}</div>`:''}</section>`).join('')+`<div class="next-block"><p><strong>${U('Vie ajatus käytäntöön.','Put the idea to work.')}</strong><br>${U('Seuraa, miten malli muuttuu laskuksi.','See how the model becomes a calculation.')}</p><button class="btn" data-tab="example">${U('Avaa ratkaistu esimerkki','Open the worked example')}</button></div>`;
    if(tab==='theory')body=body.replace('<div class="next-block">',figureGallery(l)+'<div class="next-block">');
    if(tab==='visuals')body=figureGallery(l);
    if(tab==='formulas')body=l.formulaCards.map(f=>formulaCard(f)).join('');
    if(tab==='example')body=`<div class="example-intro"><div class="eyebrow">${U('RATKAISTU ESIMERKKI','WORKED EXAMPLE')}</div><h2>${D(l.example.title)}</h2><p>${D(l.example.prompt)}</p></div><ol class="steps">${l.example.steps.map((s,i)=>`<li><span class="step-number">${i+1}</span><p>${D(s.text)}</p>${s.formula?`<div class="equation">${s.formula}</div>`:''}</li>`).join('')}</ol><div class="answer-box"><strong>${U('Vastaus ja tulkinta','Answer and interpretation')}</strong>${D(l.example.answer)}</div><div class="next-block"><p>${U('Kokeile seuraavaksi itse.','Now try it yourself.')}</p><button class="btn" data-tab="practice">${U('Harjoittele','Practise this topic')}</button></div>`;
    if(tab==='practice')body=l.questions.map(q=>question(q,l)).join('')+`<div class="next-block"><p>${U('Kertaa tarvittaessa selitys tai merkitse aihe opiskelluksi.','Review the explanation or mark the topic as studied when ready.')}</p>${button(done?U('Merkitty opiskelluksi','Marked complete'):U('Merkitse opiskelluksi','Mark as studied'),'complete',`btn ${done?'soft':''}`)}</div>`;
    const index=course.lessons.indexOf(l),next=course.lessons[index+1];
    return head+tabs+`<div class="reading-grid"><div class="reading-column">${body}${relatedCases(l)}${next?`<div class="next-block"><div><span class="eyebrow muted">${U('SEURAAVA AIHE','NEXT TOPIC')}</span><p>${D(next.title)}</p></div><button class="btn secondary" data-lesson="${next.id}">${U('Avaa oppitunti','Open lesson')}</button></div>`:''}</div>${aside}</div>`;
  }
  function getResponse(qid){return state.responses[qid]||(state.responses[qid]={});}
  function question(q,l) {
    const r=getResponse(q.id),saved=state.bookmarks.includes(q.id);
    const optionLabels=['A','B','C','D'];
    let input='';
    if(q.kind==='choice')input=`<div class="options">${q.options.map((o,i)=>`<button id="${q.id}-choice-${i}" class="option ${r.choice===i?'selected':''} ${r.checked&&i===q.correct?'correct':''} ${r.checked&&r.choice===i&&i!==q.correct?'incorrect':''}" data-choice="${i}" data-q="${q.id}" aria-pressed="${r.choice===i}"><span class="option-letter">${optionLabels[i]}</span>${D(o)}</button>`).join('')}</div>${button(U('Tarkista vastaus','Check answer'),'check','btn',`data-q="${q.id}" style="margin-top:16px"`)}`;
    if(q.kind==='numeric')input=`<label class="small muted" for="${q.id}-input">${U('Lukuarvo annetussa yksikössä','Value in the specified unit')}</label><div class="answer-line"><input id="${q.id}-input" class="input" inputmode="decimal" type="text" value="${esc(r.text||'')}" data-answer="${q.id}" autocomplete="off"><span class="fixed-unit">${esc(q.unit)}</span>${button(U('Tarkista lukuarvo','Check value'),'check','btn',`data-q="${q.id}"`)}</div><details style="margin-top:15px"><summary class="small muted">${U('Kirjoita yhtälö ja perustelut','Write your equation and reasoning')}</summary><textarea id="${q.id}-reason" class="input writing-area" style="margin-top:10px" data-reason="${q.id}" aria-label="${U('Oma ratkaisu','Your working')}">${esc(r.reason||'')}</textarea></details>`;
    if(q.kind==='written')input=`<label class="small muted" for="${q.id}-input">${U('Oma perustelusi','Your reasoning')}</label><textarea id="${q.id}-input" class="input writing-area" data-answer="${q.id}" placeholder="${U('Nimeä ilmiö, valitse malli ja perustele…','Identify the phenomenon, choose a model, and explain…')}">${esc(r.text||'')}</textarea>`;
    let feedback='';
    if(r.error)feedback=`<div class="feedback incorrect" role="status">${esc(r.error)}</div>`;
    if(r.checked)feedback=`<div class="feedback ${r.correct?'correct':'incorrect'}" role="status"><h4>${r.correct?U('Lukuarvo tai valinta on oikein','The value or choice is correct'):U('Tarkista vielä mallia ja laskua','Revisit the model and calculation')}</h4>${r.correct?D(q.solution):U('Voit yrittää uudelleen, pyytää vihjeen tai katsoa ratkaisun.','You can retry, use a hint, or view the solution.')}${q.kind==='numeric'?`<p class="small">${U('Tarkistus koskee lukuarvoa annetussa yksikössä, ei koko perustelua tai merkitseviä numeroita.','This checks the numerical value in the given unit, not your full reasoning or significant figures.')}</p>`:''}</div>`;
    const hint=r.hint&&q.hint?`<div class="feedback"><strong>${U('Vihje','Hint')}: </strong>${D(q.hint)}</div>`:'';
    const revealed=r.revealed?`<div class="feedback"><h4>${U('Malliratkaisu','Model solution')}</h4>${D(q.solution)}${q.rubric?`<div class="rubric">${q.rubric.map((item,i)=>`<label><input type="checkbox" data-rubric="${q.id}" data-index="${i}" ${(r.rubric||[]).includes(i)?'checked':''}>${D(item)}</label>`).join('')}</div>`:''}<div class="rating"><button class="${r.rating==='understood'?'active':''}" data-rate="understood" data-q="${q.id}">✓ ${U('Ymmärrän tämän','I understand this')}</button><button class="${r.rating==='review'?'active':''}" data-rate="review" data-q="${q.id}">${U('Kertaan vielä','I need more practice')}</button></div></div>`:'';
    return `<article class="question-card" id="card-${q.id}"><div class="question-top"><div class="question-tag">${kindLabel(q.kind)} <span class="question-topic">· ${D(l.title)}</span></div><button class="bookmark ${saved?'active':''}" data-action="bookmark" data-q="${q.id}" aria-label="${saved?U('Poista tallennetuista','Remove bookmark'):U('Tallenna tehtävä','Bookmark exercise')}" aria-pressed="${saved}">${I('bookmark')}</button></div><h3>${D(q.prompt)}</h3>${input}${feedback}${hint}<div class="question-actions">${q.hint?button(U('Näytä vihje','Show hint'),'hint','text-btn',`data-q="${q.id}"`):''}${button(r.revealed?U('Piilota ratkaisu','Hide solution'):U('Näytä ratkaisu','Reveal solution'),'solution','text-btn',`data-q="${q.id}"`)}${r.checked?button(U('Yritä uudelleen','Try again'),'retry','text-btn',`data-q="${q.id}"`):''}</div>${revealed}</article>`;
  }
  function practice() {
    const qs=allQuestions(),filtered=qs.filter(q=>(filters.kind==='all'||q.kind===filters.kind)&&(filters.topic==='all'||q.lesson.id===filters.topic)&&(!filters.review||getResponse(q.id).rating==='review')&&(!filters.saved||state.bookmarks.includes(q.id))&&(!filters.text||(`${D(q.prompt)} ${D(q.lesson.title)}`).toLocaleLowerCase().includes(filters.text.toLocaleLowerCase())));
    const pages=Math.max(1,Math.ceil(filtered.length/9));pageNumber=Math.min(pageNumber,pages-1);
    const solved=qs.filter(q=>{const r=getResponse(q.id);return r.rating==='understood'||(r.checked&&r.correct);}).length;
    const review=qs.filter(q=>getResponse(q.id).rating==='review').length;
    return title('FY3 · '+U('HARJOITTELE','PRACTISE'),U('Ajattele. Ratkaise. Perustele.','Think. Solve. Explain.'),U('Tarkista käsitteet, laske vaiheittain ja vertaa perustelujasi malliin. Kaikki tehtävät ovat käytettävissä.','Check concepts, calculate step by step, and compare your reasoning with the model. Every exercise is available.'))+
      `${applicationsTeaser(true)}<div class="practice-stats"><span class="stat-pill">${solved}/54 ${U('ratkaistu tai itsearvioitu','solved or self-assessed')}</span><span class="stat-pill">${review} ${U('kerrattavaa','to revisit')}</span><span class="stat-pill">${state.bookmarks.length} ${U('tallennettua','bookmarked')}</span></div><div class="toolbar"><div class="select-wrap"><select data-filter="kind" aria-label="${U('Tehtävän tyyppi','Exercise type')}">${[['all',U('Kaikki tehtävätyypit','All exercise types')],['choice',U('Käsitteelliset','Conceptual')],['numeric',U('Laskutehtävät','Calculations')],['written',U('Kirjalliset perustelut','Written reasoning')]].map(([v,t])=>`<option value="${v}" ${filters.kind===v?'selected':''}>${t}</option>`).join('')}</select></div><div class="select-wrap"><select data-filter="topic" aria-label="${U('Aihe','Topic')}"><option value="all">${U('Kaikki aiheet','All topics')}</option>${course.lessons.map(l=>`<option value="${l.id}" ${filters.topic===l.id?'selected':''}>${D(l.title)}</option>`).join('')}</select></div><input id="practice-search" class="input search-input" data-filter="text" placeholder="${U('Hae tehtävää…','Search exercises…')}" value="${esc(filters.text)}" aria-label="${U('Hae tehtävistä','Search exercises')}"></div><div class="toolbar"><button class="filter-chip ${filters.review?'active':''}" data-action="review-filter" aria-pressed="${filters.review}">${U('Kertaan vielä','Needs practice')}</button><button class="filter-chip ${filters.saved?'active':''}" data-action="saved-filter" aria-pressed="${filters.saved}">${U('Tallennetut','Bookmarked')}</button><span class="small muted">${filtered.length} ${U('tehtävää','exercises')}</span>${Object.values(filters).some(v=>v===true||(typeof v==='string'&&!['all',''].includes(v)))?button(U('Tyhjennä rajaukset','Clear filters'),'clear-filters','text-btn'):''}</div>${filtered.slice(pageNumber*9,pageNumber*9+9).map(q=>question(q,q.lesson)).join('')||`<div class="empty">${U('Ei tehtäviä näillä rajauksilla. Kokeile muita valintoja.','No exercises match these filters. Try changing your selections.')}</div>`}${pages>1?`<div class="pager">${button(U('Edellinen','Previous'),'prev-page','btn secondary',pageNumber===0?'disabled':'')}<span class="small muted">${pageNumber+1} / ${pages}</span>${button(U('Seuraava','Next'),'next-page','btn secondary',pageNumber===pages-1?'disabled':'')}</div>`:''}`;
  }
  function formulas() {
    return title('FY3 · '+U('KAAVAKOKOELMA','FORMULA REFERENCE'),U('Kaavat, joihin voit luottaa.','Equations with their meaning.'),D(course.equationGuide),button(`${I('print')}${U('Tulosta','Print')}`,'print','btn secondary'))+
      `<div class="notation-guide"><h2>${U('Pidä nämä merkinnät samoina','Keep the notation consistent')}</h2><div>${M(String.raw`\Delta U=Q+W`)}<p>${U('W on systeemiin tehty etumerkillinen työ. Kaasun tekemä työ on sen vastaluku.','W is signed work done on the system. Work done by the gas has the opposite sign.')}</p></div><div>${M(String.raw`\Delta A=\beta A_0\Delta T,\quad\Delta V=\gamma V_0\Delta T`)}<p>${U('β on pinta-alan ja γ tilavuuden lämpötilakerroin, kuten dioissasi.','β is the area coefficient and γ is the volume coefficient, matching the course slides.')}</p></div></div><div class="formula-topics">${course.lessons.map(l=>`<a href="#formula-${l.id}" data-formula-anchor="${l.id}">${D(l.title)}</a>`).join('')}</div>${course.lessons.map(l=>`<section class="formula-topic" id="formula-${l.id}"><div class="section-heading"><h2>${D(l.title)}</h2><button class="text-btn" data-lesson="${l.id}">${U('Lue selitys','Read explanation')}</button></div><div class="formula-grid">${l.formulaCards.map(f=>formulaCard(f)).join('')}</div></section>`).join('')}`;
  }
  function slider(id,label,min,max,value,step,unit) {return `<div><label for="${id}">${label}</label><output id="${id}-value" for="${id}">${fmt(value)} ${unit}</output><input id="${id}" data-lab="true" type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-describedby="${id}-value"></div>`;}
  function labs() {
    return title('FY3 · '+U('HAVAINNOLLISTUKSET','INTERACTIVE MODELS'),U('Muuta arvoa. Näe ilmiö.','Change a value. See the physics.'),U('Kolme rajattua mallia auttavat yhdistämään suureet ja ilmiöt. Mallit eivät korvaa todellisia mittauksia.','Three focused models connect quantities with physical behaviour. They do not replace real measurements.'))+
      `<div class="lab-grid"><section class="lab"><div class="lab-head"><h2>${U('Jäästä vesihöyryksi','From ice to steam')}</h2><p>${U('Lisää energiaa 0,500 kg:n näytteeseen, joka alkaa −10 °C:n jäästä. Huomaa sulamisen ja kiehumisen tasaiset kohdat.','Add energy to a 0.500 kg sample starting as ice at −10 °C. Notice the melting and boiling plateaus.')}</p></div><div class="lab-body"><div class="lab-controls">${slider('heat-q',U('Siirretty energia Q','Transferred energy Q'),0,1600,120,0.5,'kJ')}<div id="heat-result" class="lab-result" aria-live="polite"></div><button class="text-btn" data-lesson="phase">${U('Lue ilmiön selitys','Read the explanation')}</button></div><div id="heat-chart" class="lab-chart"></div></div><div class="lab-foot">${U('Puhdas vesi, 101,325 kPa, ei häviöitä. c_jää = 2100; c_vesi = 4180; c_höyry = 2000 J/(kg·K); s = 334; r = 2256 kJ/kg. Kertoimet oletetaan vakioiksi.','Pure water, 101.325 kPa, no losses. c_ice = 2100; c_water = 4180; c_steam = 2000 J/(kg·K); s = 334; r = 2256 kJ/kg. Coefficients are assumed constant.')}</div></section>
      <section class="lab"><div class="lab-head"><h2>${U('Ideaalikaasun paine','Ideal-gas pressure')}</h2><p>${U('Muuta lämpötilaa ja tilavuutta. Käyrä on valitun lämpötilan isotermi; piste näyttää valitun tilan.','Change temperature and volume. The curve is an isotherm at the chosen temperature; the point marks your selected state.')}</p></div><div class="lab-body"><div class="lab-controls">${slider('gas-t',U('Lämpötila T','Temperature T'),250,600,300,5,'K')}${slider('gas-v',U('Tilavuus V','Volume V'),5,30,15,0.5,'L')}<div id="gas-result" class="lab-result" aria-live="polite"></div></div><div id="gas-chart" class="lab-chart"></div></div><div class="lab-foot">${U('Kiinteä ainemäärä n = 0,500 mol. R = 8,314 J/(mol·K). Paine on kokonaispaine. Ideaalikaasumalli ei kuvaa nesteytymistä.','Fixed amount n = 0.500 mol. R = 8.314 J/(mol·K). Pressure is absolute. The ideal-gas model does not describe condensation.')}</div></section>
      <section class="lab"><div class="lab-head"><h2>${U('Ensimmäisen pääsäännön energiatase','The first-law energy balance')}</h2><p>${U('Säädä lämpöä ja systeemiin tehtyä työtä. Positiivinen arvo tuo energiaa systeemiin, negatiivinen vie pois.','Adjust heat and work done on the system. Positive values bring energy in; negative values take it out.')}</p></div><div class="lab-body"><div class="lab-controls">${slider('energy-q',U('Systeemiin tuleva lämpö Q','Heat into the system Q'),-600,1200,400,10,'J')}${slider('energy-w',U('Systeemiin tehty työ W','Work on the system W'),-600,800,-150,10,'J')}<div id="energy-result" class="lab-result" aria-live="polite"></div></div><div id="energy-chart" class="lab-chart"></div></div><div class="lab-foot">${U('Suljettu systeemi ilman koko systeemin liike- tai potentiaalienergian muutosta. ΔU = Q + W. Palkit näyttävät energianmuutokset, eivät absoluuttista sisäenergiaa.','Closed system with no change in bulk kinetic or potential energy. ΔU = Q + W. Bars show energy changes, not absolute internal energy.')}</div></section></div>`;
  }
  function plotFrame(xlabel,ylabel,xTicks,yTicks,xMap,yMap) {
    return `<svg viewBox="0 0 620 285" role="img" aria-label="${esc(ylabel+' / '+xlabel)}"><rect width="620" height="285" fill="#fff"/>${xTicks.map(v=>`<path d="M${xMap(v)} 28V233" stroke="#e7ede1"/><text x="${xMap(v)}" y="254" text-anchor="middle" font-size="11" fill="#6d805e">${fmt(v,0)}</text>`).join('')}${yTicks.map(v=>`<path d="M60 ${yMap(v)}H585" stroke="#e7ede1"/><text x="49" y="${yMap(v)+4}" text-anchor="end" font-size="11" fill="#6d805e">${fmt(v,0)}</text>`).join('')}<path d="M60 24v209h530" fill="none" stroke="#6b8260"/><text x="585" y="278" text-anchor="end" font-size="12" fill="#36552e">${xlabel}</text><text x="10" y="17" font-size="12" fill="#36552e">${ylabel}</text>`;
  }
  function updateLabs() {
    if(!document.getElementById('heat-q'))return;
    const q=+document.getElementById('heat-q').value;
    let temperature,phase;
    if(q<10.5){temperature=-10+q/1.05;phase=U('Kiinteä jää','Solid ice');}
    else if(q<177.5){temperature=0;phase=U('Jää + vesi · sulaminen','Ice + water · melting');}
    else if(q<386.5){temperature=(q-177.5)/2.09;phase=U('Nestemäinen vesi','Liquid water');}
    else if(q<1514.5){temperature=100;phase=U('Vesi + höyry · kiehuminen','Water + vapour · boiling');}
    else {temperature=100+(q-1514.5);phase=U('Vesihöyry','Steam');}
    document.getElementById('heat-q-value').textContent=fmt(q,1)+' kJ';
    document.getElementById('heat-result').innerHTML=`<strong>${fmt(temperature,1)} °C</strong><br>${phase}`;
    const hx=v=>60+v/1600*525,hy=v=>233-(v+20)/220*205;
    const pts=[[0,-10],[10.5,0],[177.5,0],[386.5,100],[1514.5,100],[1600,185.5]];
    document.getElementById('heat-chart').innerHTML=plotFrame('Q / kJ','T / °C',[0,400,800,1200,1600],[0,50,100,150,200],hx,hy)+`<path d="${pts.map(([x,y],i)=>`${i?'L':'M'}${hx(x)} ${hy(y)}`).join(' ')}" stroke="#c8815c" stroke-width="3" fill="none"/><path d="M${hx(q)} ${hy(temperature)}V233" stroke="#66894d" stroke-dasharray="4 4"/><circle cx="${hx(q)}" cy="${hy(temperature)}" r="6" fill="#315e3d" stroke="#fff" stroke-width="2"/></svg>`;
    const t=+document.getElementById('gas-t').value,v=+document.getElementById('gas-v').value,p=.5*8.314*t/v;
    document.getElementById('gas-t-value').textContent=fmt(t,0)+' K';document.getElementById('gas-v-value').textContent=fmt(v,1)+' L';
    document.getElementById('gas-result').innerHTML=`<strong>p = ${fmt(p,1)} kPa</strong><br>p = nRT/V`;
    const gx=x=>60+(x-5)/25*525,gy=y=>233-y/520*205;
    const gaspath=Array.from({length:101},(_,i)=>{const x=5+i*.25;return `${i?'L':'M'}${gx(x)} ${gy(.5*8.314*t/x)}`;}).join(' ');
    document.getElementById('gas-chart').innerHTML=plotFrame('V / L','p / kPa',[5,10,15,20,25,30],[0,100,200,300,400,500],gx,gy)+`<path d="${gaspath}" fill="none" stroke="#6d9455" stroke-width="3"/><path d="M60 ${gy(p)}H${gx(v)}V233" fill="none" stroke="#c28b68" stroke-dasharray="4 4"/><circle cx="${gx(v)}" cy="${gy(p)}" r="6" fill="#c77a52" stroke="#fff" stroke-width="2"/></svg>`;
    const eq=+document.getElementById('energy-q').value,ew=+document.getElementById('energy-w').value,du=eq+ew;
    document.getElementById('energy-q-value').textContent=fmt(eq,0)+' J';document.getElementById('energy-w-value').textContent=fmt(ew,0)+' J';
    document.getElementById('energy-result').innerHTML=`<strong>ΔU = ${fmt(du,0)} J</strong><br>${du>0?U('Sisäenergia kasvaa','Internal energy increases'):du<0?U('Sisäenergia pienenee','Internal energy decreases'):U('Sisäenergia ei muutu','Internal energy is unchanged')}`;
    const origin=265,scale=.115;
    document.getElementById('energy-chart').innerHTML=`<svg viewBox="0 0 620 270" role="img" aria-label="${U('Lämmön ja työn summa antaa sisäenergian muutoksen','Heat plus work equals internal-energy change')}"><path d="M${origin} 25v190" stroke="#b4c5aa" stroke-dasharray="3 4"/>${[[eq,'Q','#d6a17b'],[ew,'W','#91ac7e'],[du,'ΔU','#315d40']].map(([value,name,color],idx)=>{const y=37+idx*59;return `<text x="48" y="${y+21}" font-size="16" fill="#36562e">${name}</text><rect x="${origin+Math.min(0,value)*scale}" y="${y}" width="${Math.max(Math.abs(value)*scale,1)}" height="30" fill="${color}" rx="3"/><text x="${origin+Math.max(0,value)*scale+10}" y="${y+21}" font-size="13" fill="#36562e">${fmt(value,0)} J</text>`;}).join('')}<text x="origin" y="248" font-size="13" fill="#708260">${U('Energia pois systeemistä (−) / systeemiin (+)','Energy out of (−) / into (+) the system')}</text></svg>`.replace('x="origin"','x="120"');
  }
  function examScore(){if(!state.exam)return 0;return course.exam.reduce((sum,q)=>sum+q.rubric.reduce((s,r,i)=>s+(state.exam.rubric[q.id+'-'+i]?r.points:0),0),0);}
  function dataTable(q){return q.table?`<table class="data-table"><thead><tr>${q.table.headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${q.table.rows.map(row=>`<tr>${row.map(v=>`<td>${fmt(v,4)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';}
  function exam() {
    const e=state.exam;
    const heading=title('FY3 · '+U('OMA HARJOITUS, EI VIRALLINEN YO-KOE','ORIGINAL PRACTICE, NOT AN OFFICIAL EXAM'),U('Näytä, mitä ymmärrät.','Show what you understand.'),U('Kolme moniosaista tehtävää, yhteensä 30 pistettä. Vastaa kokonaisin perusteluin ja arvioi lopuksi oma ratkaisusi.','Three multi-part tasks, 30 points in total. Show full reasoning, then assess your solution against the model.'));
    if(!e)return heading+`<div class="exam-summary"><div><strong>3</strong><span>${U('moniosaista tehtävää','multi-part tasks')}</span></div><div><strong>30</strong><span>${U('itsearvioitavaa pistettä','self-assessed points')}</span></div><div><strong>45–90</strong><span>${U('minuuttia valintasi mukaan','minutes, your choice')}</span></div></div><div class="exam-start"><h2>${U('Ennen kuin aloitat','Before you begin')}</h2><ul><li>${U('Tehtävät käsittelevät olomuodonmuutoksia, kaasun työtä ja mittausaineistoa.','Tasks cover phase changes, gas work, and experimental data.')}</li><li>${U('Kirjoita ensin sovellettava malli ja suureyhtälö. Anna lopputulos yksikköineen ja järkevällä tarkkuudella.','State the physical model and symbolic equation first. Give units and sensible precision.')}</li><li>${U('Voit käyttää laskinta ja kaavakokoelmaa. Tehtävissä tarvittavat vakiot on annettu.','You may use a calculator and formula reference. Required constants are provided.')}</li><li>${U('Ajastin jatkuu myös sivun sulkemisen jälkeen. Vastaukset tallentuvat vain tähän selaimeen. Ajan päätyttyä harjoitus siirtyy itsearviointiin.','The timer continues if you close the page. Answers are saved only in this browser. When time expires, the practice moves to self-assessment.')}</li><li>${U('Tämä on FY3:n harjoitus, ei koko ylioppilaskokeen simulaatio. Pisteistä ei muodosteta YO-arvosanaa.','This is FY3 practice, not a simulation of the full matriculation exam. Points are not converted to an exam grade.')}</li></ul><div class="toolbar"><div class="select-wrap"><select id="exam-duration" aria-label="${U('Harjoituksen kesto','Practice duration')}"><option value="45">45 min</option><option value="60">60 min</option><option value="90">90 min</option></select></div>${button(U('Aloita harjoitus','Start practice'),'start-exam','btn coral')}</div></div>`;
    const result=e.submitted;
    let content=result?`<div class="result-hero"><div class="score-ring"><strong id="exam-total">${examScore()}</strong><span>/ 30</span></div><div><h2>${U('Arvioi oma ratkaisusi','Assess your own solution')}</h2><p>${e.expired?U('Aika päättyi. ','Time is up. '):''}${U('Vertaa vastauksia malliin ja merkitse kokonaan täyttämäsi kriteerit. Rastit antavat vain harjoituksen oman pistearvion. Virallinen arvostelu voi poiketa.','Compare with the models and tick criteria fully met. Ticks give a practice-only score estimate. Official marking may differ.')}</p></div></div>`:`<div class="exam-bar"><div><small>${U('AIKAA JÄLJELLÄ','TIME REMAINING')}</small><div id="exam-timer" class="timer" role="timer">45:00</div></div><span class="small">3 ${U('tehtävää · vastaukset tallentuvat','tasks · answers save automatically')}</span>${button(U('Päätä ja itsearvioi','Finish & self-assess'),'submit-exam','btn')}</div>`;
    content+=course.exam.map((q,idx)=>`<section class="exam-question"><h2><span class="exam-points">${q.points} p</span>${idx+1}. ${D(q.title)}</h2><p>${D(q.prompt)}</p>${dataTable(q)}<label class="small muted" for="${q.id}-answer">${U('Oma ratkaisu perusteluineen','Your solution with reasoning')}</label><textarea id="${q.id}-answer" class="input writing-area" style="margin-top:10px" data-exam-answer="${q.id}" ${result?'readonly':''}>${esc(e.answers[q.id]||'')}</textarea>${result?`<div class="feedback"><h4>${U('Malliratkaisu','Model solution')}</h4>${D(q.solution)}</div><div class="rubric">${q.rubric.map((r,i)=>`<label><input type="checkbox" data-exam-rubric="${q.id}-${i}" ${e.rubric[q.id+'-'+i]?'checked':''}><span>${D(r.text)} <strong>(${r.points} p)</strong></span></label>`).join('')}</div>`:''}</section>`).join('');
    if(result)content+=`<div class="notice">${U('Merkitse vaikeat aiheet kerrattaviksi tehtäväpankissa. Harjoituksen pistemäärä on itsearvio, ei automaattinen tarkistus.','Mark difficult topics for review in the practice bank. This score is a self-assessment, not automatic marking.')}</div><div class="toolbar">${button(U('Tallenna harjoituksen teksti','Download your practice text'),'download-exam','btn secondary')}${button(U('Aloita uusi harjoitus','Start a new practice'),'reset-exam','text-btn')}</div>`;
    return heading+content;
  }
  function updateTimer() {
    const e=state.exam;if(!e||e.submitted)return;
    const remaining=Math.max(0,Math.ceil((e.startedAt+e.duration*60000-Date.now())/1000));
    const node=document.getElementById('exam-timer');if(node)node.textContent=`${Math.floor(remaining/60).toString().padStart(2,'0')}:${(remaining%60).toString().padStart(2,'0')}`;
    if(remaining===0){e.submitted=true;e.expired=true;save();if(route.page==='exam')render(true);toast(U('Aika päättyi. Vastaukset on säilytetty itsearviointia varten.','Time is up. Your answers are kept for self-assessment.'));}
  }
  function resources() {
    return title('FY3 · '+U('LÄHTEET JA OPISKELUTIEDOT','SOURCES AND STUDY DATA'),U('Hyvän kertauksen perusta.','The foundations of good revision.'),U('Aihepohja, käyttöehdot ja opiskelutietojen tallennus.','Content foundations, attribution, and how your study data is saved.'))+
      `<div class="resources"><article><h2>${U('Mistä yhtälöt ja selitykset tulevat?','Where do equations and explanations come from?')}</h2><p>${D(course.equationGuide)}</p><p>${U('β = pinta-alan kerroin, γ = tilavuuden kerroin. Q₁ ja T₁ liittyvät kuumaan säiliöön; Q₂ ja T₂ kylmään. Lämpövoimakoneessa W_out on tuotetun työn suuruus, mutta I pääsäännön W on systeemiin tehty etumerkillinen työ.','β is the area coefficient and γ the volume coefficient. Q₁ and T₁ refer to the hot reservoir; Q₂ and T₂ to the cold reservoir. W_out in a heat engine is output-work magnitude; W in the first law is signed work on the system.')}</p></article><article><h2>${U('Ylen kokeet ja harjoiteltavat taidot','Yle exams and the skills practised')}</h2><p>${U('Seuraavat koesivut ja niiden arviointiohjeet on tarkistettu YO-sovellusten taitopohjaksi. Sivustomme esimerkit, taulukot ja harjoitukset ovat uusia.','These exam pages and marking guides were reviewed to guide the application skills. This site’s examples, tables, and practice tasks are original.')}</p><ul>${course.examReferences.map(ref=>`<li><a href="${ref.url}" target="_blank" rel="noopener">${D(ref.title)}</a><p>${D(ref.skills)}</p><a href="${ref.grading}" target="_blank" rel="noopener">${U('Hyvän vastauksen piirteet','Marking guidance')}</a></li>`).join('')}</ul></article><article><h2>${U('Materiaali ja lisenssi','Material and licence')}</h2><p>Tapio Salminen: <em>FY3 – Energia ja lämpö</em> (${course.credits.edition}). <a href="${course.credits.url}" target="_blank" rel="noopener">fys.omaantahtiin.com</a>. ${U('Alkuperäinen teksti ja tämän sivuston siitä mukautettu oppisisältö','The original text and this site’s adapted educational content')}: <a href="${course.credits.licenseUrl}" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p><p>${D(course.credits.changes)}</p><p>${U('Kaaviot on piirretty tätä sivustoa varten. Esimerkit ja harjoituskokeen tehtävät on kirjoitettu tätä kertausta varten; ne eivät ole YTL:n virallisia koetehtäviä. Lisenssin nimeämis- ja samoin jakamisen ehdot koskevat mukautettua oppisisältöä.','Diagrams were drawn for this site. Examples and practice-exam tasks were authored for this revision course; they are not official Board exam questions. Attribution and share-alike terms apply to the adapted educational content.')}</p></article><article><h2>${U('Opetussuunnitelma ja vastaustaidot','Curriculum and answer-writing skills')}</h2><p>${U('Aihekattavuutta on verrattu FY3-moduulin tavoitteisiin. Kokeellinen työskentely, mallin valinta, perustelut, suureyhtälöt ja yksiköt ovat osa harjoittelua. Säteilyn sekä entropian laskennalliset kohdat täydentävät ydinaiheita.','Coverage has been checked against FY3 learning goals. Practice includes experimental work, model selection, reasoning, symbolic equations, and units. Quantitative radiation and entropy sections extend the core topics.')}</p><ul>${course.sources.map(s=>`<li><a href="${s.url}" target="_blank" rel="noopener">${D(s.title)}</a></li>`).join('')}</ul><p>${U('Lähdeohjeet tarkistettu 26.11.2026. Tämä itsenäinen materiaali ei ole Opetushallituksen tai YTL:n hyväksymä eikä kata yksin koko fysiikan YO-oppimäärää. FY4–FY8 on merkitty tuleviksi kursseiksi.','Source guidance checked 26 November 2026. This independent material is not endorsed by the education agency or Board and does not alone cover the entire physics matriculation syllabus. FY4–FY8 are marked as future courses.')}</p></article><article><h2>${U('Omat muistiinpanot ja edistyminen','Your notes and progress')}</h2><p>${U('Muistiinpanot, vastaukset, tallennetut tehtävät ja itsearviointi tallentuvat selaimen paikalliseen tallennustilaan. Ne eivät siirry automaattisesti toiseen laitteeseen. Sivuston oma koodi ei lähetä näitä tietoja palvelimelle. Selaintietojen tyhjennys voi poistaa ne. Vie varmuuskopio ennen laitteen tai selaimen vaihtamista.','Notes, answers, bookmarks, and self-assessment are stored in this browser. They do not sync automatically across devices. This site’s application code does not send them to a server. Clearing browser data can delete them. Export a backup before changing browser or device.')}</p><div class="export-buttons">${button(U('Hallinnoi opiskelutietoja','Manage study data'),'settings','btn secondary')}</div></article></div>`;
  }
  // All author-supplied TeX is rendered after each view update. User textareas
  // are deliberately excluded; notes and draft answers remain plain editable text.
  function M(tex,display=true){return display?'\\['+tex+'\\]':'\\('+tex+'\\)';}
  function renderAllMath(root){
    if(typeof window.renderMathInElement!=='function')return;
    window.renderMathInElement(root,{
      delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],
      ignoredTags:['script','noscript','style','textarea','pre','code','option'],
      throwOnError:false,trust:false,strict:'error',
      preProcess:tex=>lang==='fi'?tex.replace(/(\d)\.(?=\d)/g,'$1{,}'):tex
    });
  }
  function formulaCard(f){
    return `<article class="formula-card sourced-formula"><div class="formula-label"><h3>${D(f.title)}</h3>${f.extension?`<span class="extension-label">${U('Täydentävä','Extension')}</span>`:''}</div><div class="equation">${M(f.tex)}</div>${f.symbols.length?`<table class="symbol-table"><thead><tr><th>${U('Suure','Symbol')}</th><th>${U('Merkitys','Meaning')}</th><th>${U('Yksikkö','Unit')}</th></tr></thead><tbody>${f.symbols.map(s=>`<tr><td>${M(s.symbol,false)}</td><td>${D(s.meaning)}</td><td>${esc(s.unit)}</td></tr>`).join('')}</tbody></table>`:''}<div class="formula-conditions"><strong>${U('Milloin käytät tätä?','When does this apply?')}</strong><p>${D(f.conditions)}</p></div><div class="formula-source">${f.document.startsWith('FY -03')?U('Yhtälö dioista','Equation from slides'):U('Yhtälö oppikirjasta / mallin täydennys','Textbook equation / model extension')} · ${esc(f.document)} · ${U('s.','pp.')} ${esc(f.pages)}</div></article>`;
  }
  function applicationsTeaser(compact=false){
    return `<section class="applications-teaser ${compact?'compact':''}"><div><span class="eyebrow">${U('SEURAAVA ASKEL','TAKE THE NEXT STEP')}</span><h2>${U('Perusteista YO-sovelluksiin','From foundations to exam applications')}</h2><p>${U('10 moniosaista sovellusta: seuraa esimerkkiä ja ratkaise sitten itse eri lukuarvoilla.','10 multi-part applications: follow a worked example, then solve a new problem with different values.')}</p></div><button class="btn" data-go="applications">${U('Avaa YO-sovellukset','Open exam applications')}</button></section>`;
  }
  function relatedCases(l){
    const items=course.applications.filter(c=>(l.applicationIds||[]).includes(c.id));if(!items.length)return '';
    return `<section class="related-cases"><h2>${U('Sovella tätä YO-tasolla','Apply this at exam level')}</h2>${items.map(c=>`<button data-case="${c.id}"><span>${D(c.title)}</span><small>${c.task.points} ${U('harjoituspistettä','practice points')}</small></button>`).join('')}</section>`;
  }
  function currentCase(){return course.applications.find(c=>c.id===route.id);}
  function getCaseResponse(id){
    state.caseResponses=state.caseResponses||{};
    return state.caseResponses[id]||(state.caseResponses[id]={text:'',scores:{},predictions:{},hints:0,revealed:false,checked:false,done:false});
  }
  function caseScore(c){const r=getCaseResponse(c.id);return c.task.rubric.reduce((sum,item,i)=>sum+Math.max(0,Math.min(item.points,Number(r.scores[i])||0)),0);}
  function tableView(table){
    if(!table)return '';
    return `<div class="table-scroll"><table class="data-table"><thead><tr>${table.headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(row=>`<tr>${row.map(v=>`<td>${typeof v==='number'?fmt(v,4):esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function caseSteps(steps){return `<ol class="steps">${steps.map((s,i)=>`<li><span class="step-number">${i+1}</span><p>${D(s.text)}</p>${s.formula?`<div class="equation">${s.formula}</div>`:''}</li>`).join('')}</ol>`;}
  function caseDiagram(c,practiceMode){
    if(c.diagram==='pump')return visual({visual:'pump'});
    if(c.diagram==='cycle'){
      const d=c.graph[practiceMode?'practice':'worked'],maxV=d.v2*1.25,maxP=d.p1*1.3;
      const x=v=>65+v/maxV*490,y=p=>278-p/maxP*225;
      const pc=d.p1*d.v1/d.v2;
      const path=Array.from({length:41},(_,i)=>{const v=d.v2-(d.v2-d.v1)*i/40;return `L${x(v)} ${y(d.p1*d.v1/v)}`;}).join(' ');
      const closed=`M${x(d.v1)} ${y(d.p1)}L${x(d.v2)} ${y(d.p1)}L${x(d.v2)} ${y(pc)}${path}Z`;
      return `<figure class="case-figure"><svg viewBox="0 0 620 335" role="img" aria-label="${U('Kiertoprosessin p–V-kuvaaja, reitti A B C A','p–V cycle following A B C A')}"><defs><marker id="cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#b16c4b"/></marker></defs>${[d.v1,d.v2].map(v=>`<path d="M${x(v)} 40V278" stroke="#dae5d3" stroke-dasharray="4 4"/><text x="${x(v)}" y="303" text-anchor="middle" font-size="14">${fmt(v,2)}</text>`).join('')}${[pc,d.p1].map(p=>`<path d="M65 ${y(p)}H562" stroke="#dae5d3" stroke-dasharray="4 4"/><text x="54" y="${y(p)+5}" text-anchor="end" font-size="14">${fmt(p,1)}</text>`).join('')}<path d="M65 28v250h510" stroke="#66845b" fill="none"/><text x="558" y="328" font-size="15">V / L</text><text x="10" y="20" font-size="15">p / kPa</text><path d="${closed}" fill="#dcebd6" stroke="#b16c4b" stroke-width="2.5"/><path d="M${x((d.v1+d.v2)/2)-18} ${y(d.p1)}h35" stroke="#b16c4b" stroke-width="2" marker-end="url(#cycle-arrow)"/><path d="M${x(d.v2)} ${y((d.p1+pc)/2)-18}v35" stroke="#b16c4b" stroke-width="2" marker-end="url(#cycle-arrow)"/>${[[d.v1,d.p1,'A',-19,-14],[d.v2,d.p1,'B',8,-14],[d.v2,pc,'C',9,22]].map(([v,p,name,dx,dy])=>`<circle cx="${x(v)}" cy="${y(p)}" r="5" fill="#315e3f"/><text x="${x(v)+dx}" y="${y(p)+dy}" font-size="17" fill="#284d31">${name}</text>`).join('')}</svg><figcaption>${U('Reitti A → B → C → A. Käyrä C→A on isotermi. Piste C on piirretty tarkasta suhteesta pₐVₐ/V꜀.','Path A → B → C → A. C→A is an isotherm. Point C is drawn from the exact ratio pₐVₐ/V꜀.')}</figcaption></figure>`;
    }
    if(c.diagram==='radiation-log'){
      const x=t=>70+(Math.log10(t)-Math.log10(300))/(Math.log10(1500)-Math.log10(300))*490;
      const y=s=>275-Math.log10(s)/2.35*225;
      const pts=c.table.rows,path=pts.map(([t,s],i)=>`${i?'L':'M'}${x(t)} ${y(s)}`).join(' ');
      return `<figure class="case-figure"><svg viewBox="0 0 620 335" role="img" aria-label="${U('Mustan pinnan säteilytehotiheyden log–log-kuvaaja','Log–log graph of a black surface’s emitted power per area')}">${[400,800,1200].map(t=>`<path d="M${x(t)} 30V275" stroke="#e1e8da"/><text x="${x(t)}" y="300" text-anchor="middle" font-size="14">${t}</text>`).join('')}${[1,10,100].map(v=>`<path d="M70 ${y(v)}H568" stroke="#e1e8da"/><text x="57" y="${y(v)+5}" text-anchor="end" font-size="14">${v}</text>`).join('')}<path d="M70 25v250h505" stroke="#6c895d" fill="none"/><path d="${path}" fill="none" stroke="#b77852" stroke-width="2.5"/>${pts.map(([t,s])=>`<circle cx="${x(t)}" cy="${y(s)}" r="5" fill="#3f6a43"/>`).join('')}<text x="408" y="330" font-size="14">T / K (log₁₀)</text><text x="8" y="19" font-size="14">S / (kW/m²) (log₁₀)</text></svg><figcaption>${U('Molemmat akselit ovat logaritmisia. Taulukon arvoja voi käyttää tarkan suhteen laskemiseen.','Both axes are logarithmic. Use the table values for precise ratios.')}</figcaption></figure>`;
    }
    return '';
  }
  function applications(){
    const c=currentCase();if(c)return casePage(c);
    const done=course.applications.filter(c=>getCaseResponse(c.id).done).length;
    return title('FY3 · '+U('YO-SOVELLUKSET','EXAM APPLICATIONS'),U('Opi perustelemaan koko ratkaisu.','Learn to explain the whole solution.'),U('10 moniosaista harjoitusta, joissa tulkitset aineistoa, valitset mallin ja tarkistat tuloksen. Jokaisessa on ratkaistu esimerkki ja uusi tehtävä eri lukuarvoilla.','10 multi-part applications for interpreting data, choosing a model, and checking the result. Each includes a worked example and a new problem with different values.'))+
    `<div class="application-intro"><p>${U('Tehtävät on laadittu tätä sivustoa varten. Harjoiteltavat taidot on valittu Ylen vuosien 2025–2026 fysiikan koesivujen ja YTL:n arviointiohjeiden tarkastelun pohjalta. Pisteet ovat harjoittelun itsearviointia.','These tasks were authored for this site. Skills were selected after reviewing Yle’s 2025–2026 physics exam pages and Board marking guidance. Practice points are self-assessed.')}</p><span>${done}/10 ${U('merkitty kerratuksi','marked reviewed')}</span></div><section class="applications-grid">${course.applications.map(c=>`<button class="application-card" data-case="${c.id}"><div class="application-meta"><span>${c.extension?U('Aineistotehtävä','Supplied-data task'):U('Moniosainen sovellus','Multi-part application')}</span><span>${c.task.points} p</span></div><h2>${D(c.title)}</h2><div class="skill-tags">${c.skills.map(skill=>`<span>${D(skill)}</span>`).join('')}</div><p>${U('Ratkaistu esimerkki + oma tehtävä','Worked example + your practice task')}${getCaseResponse(c.id).done?' · ✓':''}</p></button>`).join('')}</section>`;
  }
  function casePage(c){
    const practiceMode=route.tab==='practice',r=getCaseResponse(c.id);
    const heading=title('FY3 · '+U('YO-SOVELLUS','EXAM APPLICATION'),D(c.title),c.skills.map(D).join(' · '),button(`${I('print')}${U('Tulosta','Print')}`,'print','btn secondary'));
    const tabs=`<div class="tabs"><button data-go="applications">${U('Kaikki sovellukset','All applications')}</button><button data-case-tab="example" class="${practiceMode?'':'active'}" aria-pressed="${!practiceMode}">${U('Ratkaistu esimerkki','Worked example')}</button><button data-case-tab="practice" class="${practiceMode?'active':''}" aria-pressed="${practiceMode}">${U('Ratkaise itse','Solve it yourself')} · ${c.task.points} p</button></div>`;
    const source=`<div class="source-panel"><h3>${U('Mitä tässä harjoittelet?','What are you practising?')}</h3><p>${D(c.reference.skills)}</p><a href="${c.reference.url}" target="_blank" rel="noopener">${D(c.reference.label)}</a><a href="${c.reference.grading}" target="_blank" rel="noopener">${U('YTL:n hyvän vastauksen piirteet','Board marking guidance')}</a><p class="small">${U('Selityspohja: FY3-oppikirjateksti, s.','Explanatory foundation: FY3 textbook, pp.')} ${esc(c.bookPages)}.</p><p class="small">${U('Esimerkki ja harjoitus ovat uusia, eivät virallisia YO-tehtäviä.','The example and practice are original, not official exam questions.')}</p></div>`;
    const aside=`<aside class="reading-aside"><div class="note-card"><h3>${U('Hyvän vastauksen runko','A clear solution structure')}</h3><ol class="answer-outline"><li>${U('Rajaa systeemi ja nimeä ilmiö.','Define the system and identify the physics.')}</li><li>${U('Kirjoita malli ja oletukset.','State a model and its assumptions.')}</li><li>${U('Ratkaise suureyhtälö.','Rearrange the symbolic equation.')}</li><li>${U('Laske, anna yksikkö ja tarkista järkevyys.','Calculate, include units, and check plausibility.')}</li></ol></div>${source}<div class="related-cases"><h3>${U('Kertaa taustalla','Review the foundations')}</h3>${c.topics.map(id=>`<button data-lesson="${id}">${D(lessonById(id).title)}</button>`).join('')}</div></aside>`;
    let content='';
    if(!practiceMode){
      content=`<div class="example-intro"><div class="eyebrow">${U('RATKAISTU ESIMERKKI','WORKED EXAMPLE')}</div><p>${D(c.worked.prompt)}</p></div>${caseDiagram(c,false)}${c.id==='dew-point'?tableView(c.table):''}${caseSteps(c.worked.steps)}<div class="answer-box"><strong>${U('Vastaus ja tulkinta','Answer and interpretation')}</strong>${D(c.worked.answer)}</div><div class="next-block"><p>${U('Sovella nyt samaa ajatusta uuteen tilanteeseen.','Apply the same reasoning to a new situation.')}</p><button class="btn" data-case-tab="practice">${U('Ratkaise itse','Solve it yourself')}</button></div>`;
    } else {
      const predictions=c.predictions?`<section class="prediction-panel"><h2>${U('Ennusta ennen laskua','Predict before calculating')}</h2>${c.predictions.map((p,i)=>`<label>${D(p.prompt)}<span class="select-wrap"><select data-case-prediction="${c.id}" data-idx="${i}"><option value="">${U('Valitse…','Choose…')}</option>${p.options.map((v,j)=>`<option value="${j}" ${String(r.predictions[i])===String(j)?'selected':''}>${D(v)}</option>`).join('')}</select></span></label>`).join('')}${button(U('Tarkista päätelmät','Check predictions'),'case-check','btn secondary')}${r.checked?`<div class="feedback" role="status">${c.predictions.filter((p,i)=>r.predictions[i]!==''&&Number(r.predictions[i])===p.correct).length}/${c.predictions.length} ${U('oikein. Perustele vastaukset myös sanallisesti.','correct. Explain the answers in words too.')}</div>`:''}</section>`:'';
      const model=r.revealed?`<section class="application-solution"><h2>${U('Malliratkaisu','Model solution')}</h2>${caseSteps(c.task.solution)}<div class="self-assessment"><h3>${U('Arvioi oma ratkaisusi','Assess your own solution')}</h3><p>${U('Valitse kustakin kriteeristä oma harjoituspistemääräsi. Perustele osapisteet vertaamalla malliin. Tämä ei ole automaattinen arvostelu.','Choose your practice points for each criterion. Use the model to justify partial credit. This is not automatic marking.')}</p>${c.task.rubric.map((item,i)=>`<label><span>${D(item.text)}</span><span class="select-wrap"><select data-case-score="${c.id}" data-idx="${i}" aria-label="${U('Pisteet kriteeriin ','Points for criterion ')}${i+1}">${Array.from({length:item.points+1},(_,j)=>`<option value="${j}" ${Number(r.scores[i]||0)===j?'selected':''}>${j} / ${item.points}</option>`).join('')}</select></span></label>`).join('')}<div class="self-total">${U('Oma pistearvio','Your score estimate')}: <strong id="case-score">${caseScore(c)}</strong> / ${c.task.points}</div>${button(r.done?U('Merkitty kerratuksi','Marked reviewed'):U('Merkitse kerratuksi','Mark reviewed'),'case-complete','btn soft')}</div></section>`:'';
      content=`<div class="example-intro"><div class="eyebrow">${U('OMA TEHTÄVÄ','YOUR PRACTICE TASK')}</div><p>${D(c.task.prompt)}</p><ol class="task-parts">${c.task.parts.map(p=>`<li>${D(p)}</li>`).join('')}</ol></div>${caseDiagram(c,true)}${tableView(c.table)}${predictions}<section class="question-card"><label for="application-answer" class="answer-label">${U('Kirjoita ratkaisusi ja perustelut','Write your solution and reasoning')}</label><textarea id="application-answer" class="input writing-area application-answer" data-case-answer="${c.id}" placeholder="${U('Nimeä ilmiö ja malli. Ratkaise yhtälö ja tarkista yksiköt…','Identify the physics and model. Rearrange the equation and check units…')}">${esc(r.text)}</textarea><p class="small muted">${U('Tallentuu tähän selaimeen.','Saved in this browser.')}</p><div class="question-actions">${button(U('Anna vihje','Give me a hint'),'case-hint','text-btn')}${button(r.revealed?U('Piilota malliratkaisu','Hide model solution'):U('Näytä malliratkaisu','Show model solution'),'case-reveal','btn secondary')}</div>${r.hints?`<div class="feedback"><strong>${U('Vihje','Hint')}</strong><p>${D(c.task.solution[Math.min(r.hints-1,c.task.solution.length-1)].text)}</p></div>`:''}</section>${model}`;
    }
    return heading+tabs+`<div class="reading-grid"><div class="reading-column">${content}</div>${aside}</div>`;
  }
  function handleCaseAction(action){
    const c=currentCase();if(!c)return;const r=getCaseResponse(c.id);
    if(action==='case-hint')r.hints=Math.min(c.task.solution.length,Math.min(3,r.hints+1));
    if(action==='case-reveal')r.revealed=!r.revealed;
    if(action==='case-check')r.checked=true;
    if(action==='case-complete')r.done=!r.done;
    save();render(true);
  }

  function search() {
    searchDialog.innerHTML=`<div class="dialog-head"><h2 id="search-label">${U('Mitä haluat ymmärtää?','What would you like to understand?')}</h2><button class="close-button" data-action="close-search" aria-label="${U('Sulje','Close')}">${I('close')}</button></div><input id="global-search" class="input dialog-search" placeholder="${U('Esim. lämpökapasiteetti, paine, Carnot…','Try heat capacity, pressure, Carnot…')}" aria-label="${U('Hakusana','Search term')}" autocomplete="off"><div class="search-results" id="search-results"></div>`;
    searchDialog.showModal();showSearchResults('');document.getElementById('global-search').focus();
  }
  function showSearchResults(value) {
    const term=value.trim().toLocaleLowerCase();
    const results=course.lessons.filter(l=>`${D(l.title)} ${D(l.summary)} ${l.sections.map(s=>D(s.body)).join(' ')} ${l.title.fi} ${l.title.en}`.toLocaleLowerCase().includes(term));
    document.getElementById('search-results').innerHTML=results.map(l=>`<button class="search-result" data-search-lesson="${l.id}"><strong>${D(l.title)}</strong><span>${D(l.summary)}</span></button>`).join('')||`<div class="empty">${U('Ei tuloksia. Kokeile toista käsitettä.','No results. Try another concept.')}</div>`;
  }
  function settings() {
    settingsDialog.innerHTML=`<div class="dialog-head"><h2 id="settings-label">${U('Omat opiskelutiedot','Your study data')}</h2><button class="close-button" data-action="close-settings" aria-label="${U('Sulje','Close')}">${I('close')}</button></div><p class="dialog-text">${U('Tiedot tallentuvat vain tähän selaimeen. Vie varmuuskopio ja tuo se toisessa selaimessa jatkaaksesi opiskelua. Tuonti korvaa nykyiset opiskelutiedot.','Data is saved only in this browser. Export a backup and import it in another browser to continue studying. Import replaces current study data.')}</p><div class="export-buttons">${button(U('Vie varmuuskopio','Export backup'),'export','btn')}${button(U('Tuo varmuuskopio','Import backup'),'import','btn secondary')}<input id="import-file" type="file" accept="application/json,.json" hidden></div><p class="dialog-text" style="margin-top:22px">${state.completed.length}/18 ${U('oppituntia merkitty.','lessons marked complete.')} ${state.bookmarks.length} ${U('tallennettua tehtävää.','bookmarked exercises.')}</p><div id="reset-area" style="margin-top:25px">${button(U('Tyhjennä opiskelutiedot','Clear study data'),'confirm-clear','text-btn')}</div>`;
    settingsDialog.showModal();
  }
  function download(name,text,type='application/json') {
    const blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  // Accept decimal comma or point and scientific notation; reject partial parses.
  function parseNumber(text) {
    const value=String(text??'').trim().replace(/\u2212/g,'-').replace(/\s/g,'').replace(',','.');
    if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value))return NaN;
    return Number(value);
  }
  function check(qid) {
    const q=allQuestions().find(x=>x.id===qid),r=getResponse(qid);if(!q)return;
    r.error='';
    if(q.kind==='choice') {
      if(!Number.isInteger(r.choice)){r.error=U('Valitse ensin yksi vaihtoehto.','Choose an option first.');render(true);return;}
      r.correct=r.choice===q.correct;
    } else {
      const n=parseNumber(r.text);
      if(!Number.isFinite(n)){r.error=U('Anna yksi lukuarvo. Voit käyttää desimaalipilkkua tai -pistettä sekä e-merkintää.','Enter a single number. Decimal comma, decimal point, and e notation are supported.');render(true);return;}
      const tolerance=Math.max(0.000001,Math.abs(q.value)*q.tolerance);
      r.correct=Math.abs(n-q.value)<=tolerance;
    }
    r.checked=true;save();render(true);
  }
  document.addEventListener('click',event=>{
    const jump=event.target.closest('a[data-formula-anchor]');if(jump){event.preventDefault();document.getElementById('formula-'+jump.dataset.formulaAnchor)?.scrollIntoView({behavior:'smooth'});return;}
    if(event.target.closest('a.skip-link')){event.preventDefault();document.getElementById('main')?.focus();document.getElementById('main')?.scrollIntoView();return;}
    const b=event.target.closest('button');if(!b||b.disabled||!course)return;
    if(b.dataset.go){navigate(b.dataset.go,b.dataset.go==='lesson'?state.resume:'');return;}
    if(b.dataset.case){navigate('applications',b.dataset.case,'example');return;}
    if(b.dataset.caseTab){navigate('applications',route.id,b.dataset.caseTab);return;}
    if(b.dataset.lesson){navigate('lesson',b.dataset.lesson);return;}
    if(b.dataset.tab){navigate('lesson',route.id,b.dataset.tab);return;}
    if(b.dataset.searchLesson){searchDialog.close();navigate('lesson',b.dataset.searchLesson);return;}
    if(b.dataset.lang){lang=b.dataset.lang;save();window.FysiikkaAuth?.setLang?.(lang);render(true);return;}
    if(b.dataset.choice!==undefined){const r=getResponse(b.dataset.q);r.choice=+b.dataset.choice;r.checked=false;r.error='';save();render(true);return;}
    if(b.dataset.rate){getResponse(b.dataset.q).rating=b.dataset.rate;save();render(true);return;}
    const action=b.dataset.action,qid=b.dataset.q;
    if(action?.startsWith('case-')){handleCaseAction(action,b);return;}
    switch(action) {
      case 'menu':setMenu(!document.body.classList.contains('menu-open'));break;
      case 'search':search();break;
      case 'close-search':searchDialog.close();break;
      case 'settings':settings();break;
      case 'close-settings':settingsDialog.close();break;
      case 'print':window.print();break;
      case 'complete':{const id=currentLesson().id;state.completed=state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id];save();render(true);break;}
      case 'bookmark':state.bookmarks=state.bookmarks.includes(qid)?state.bookmarks.filter(x=>x!==qid):[...state.bookmarks,qid];save();render(true);break;
      case 'check':check(qid);break;
      case 'hint':getResponse(qid).hint=!getResponse(qid).hint;save();render(true);break;
      case 'solution':getResponse(qid).revealed=!getResponse(qid).revealed;save();render(true);break;
      case 'retry':{const r=getResponse(qid);r.checked=false;r.correct=false;r.error='';save();render(true);break;}
      case 'review-filter':filters.review=!filters.review;pageNumber=0;render(true);break;
      case 'saved-filter':filters.saved=!filters.saved;pageNumber=0;render(true);break;
      case 'clear-filters':filters={kind:'all',topic:'all',text:'',review:false,saved:false};pageNumber=0;render(true);break;
      case 'prev-page':pageNumber=Math.max(0,pageNumber-1);render();window.scrollTo(0,0);break;
      case 'next-page':pageNumber++;render();window.scrollTo(0,0);break;
      case 'start-exam':{const duration=+document.getElementById('exam-duration').value;state.exam={startedAt:Date.now(),duration,answers:{},rubric:{},submitted:false,expired:false};save();render();window.scrollTo(0,0);break;}
      case 'submit-exam':state.exam.submitted=true;save();render();window.scrollTo(0,0);break;
      case 'reset-exam':document.querySelector('[data-action="reset-exam"]').outerHTML=button(U('Korvaa vanha harjoitus uudella','Replace previous practice'),'confirm-reset-exam','btn coral');break;
      case 'confirm-reset-exam':state.exam=null;save();render();window.scrollTo(0,0);break;
      case 'download-exam':{let text=`FY3 · ${U('Oma harjoitus','My practice')} · ${new Date(state.exam.startedAt).toLocaleDateString(lang==='fi'?'fi-FI':'en-GB')}\n${U('Itsearvio','Self-assessment')}: ${examScore()}/30\n\n`;for(const q of course.exam)text+=`${D(q.title)}\n${D(q.prompt)}\n\n${U('Oma vastaus','My answer')}:\n${state.exam.answers[q.id]||''}\n\n${U('Malliratkaisu','Model answer')}:\n${D(q.solution)}\n\n`;download('FY3-practice.txt',text,'text/plain;charset=utf-8');break;}
      case 'export':download('Fysiikka-FY3-backup.json',JSON.stringify({format:'fysiikka-fy3-progress',version:1,exportedAt:new Date().toISOString(),state},null,2));toast(U('Varmuuskopio ladattu.','Backup downloaded.'));break;
      case 'import':document.getElementById('import-file').click();break;
      case 'confirm-clear':document.getElementById('reset-area').innerHTML=`<p class="dialog-text">${U('Tämä poistaa tämän selaimen muistiinpanot, vastaukset ja harjoitukset. Vie ensin varmuuskopio, jos haluat säilyttää ne.','This clears notes, answers, and practice in this browser. Export a backup first if you want to keep them.')}</p>${button(U('Poista tiedot tästä selaimesta','Clear data in this browser'),'clear-data','btn coral')}`;break;
      case 'clear-data':state={lang,completed:[],bookmarks:[],responses:{},notes:{},resume:'systems',exam:null,caseResponses:{}};save();settingsDialog.close();render(true);toast(U('Opiskelutiedot tyhjennetty.','Study data cleared.'));break;
    }
  });
  document.addEventListener('input',event=>{
    const n=event.target;if(!course)return;
    if(n.id==='global-search'){showSearchResults(n.value);return;}
    if(n.dataset.caseAnswer){getCaseResponse(n.dataset.caseAnswer).text=n.value;save();}
    if(n.dataset.note){state.notes[n.dataset.note]=n.value;save();}
    if(n.dataset.answer){const r=getResponse(n.dataset.answer);r.text=n.value;r.checked=false;r.error='';save();}
    if(n.dataset.reason){getResponse(n.dataset.reason).reason=n.value;save();}
    if(n.dataset.examAnswer&&state.exam&&!state.exam.submitted){state.exam.answers[n.dataset.examAnswer]=n.value;save();}
    if(n.dataset.lab)updateLabs();
    if(n.dataset.filter==='text'){
      const pos=n.selectionStart;filters.text=n.value;pageNumber=0;render(true);const replacement=document.getElementById('practice-search');replacement?.setSelectionRange(pos,pos);
    }
  });
  document.addEventListener('change',async event=>{
    const n=event.target;if(!course)return;
    if(n.dataset.caseScore){const r=getCaseResponse(n.dataset.caseScore);r.scores[n.dataset.idx]=+n.value;save();const score=document.getElementById('case-score');if(score)score.textContent=caseScore(currentCase());}
    if(n.dataset.casePrediction){const r=getCaseResponse(n.dataset.casePrediction);r.predictions[n.dataset.idx]=n.value;r.checked=false;save();}
    if(n.dataset.filter&&n.dataset.filter!=='text'){filters[n.dataset.filter]=n.value;pageNumber=0;render(true);}
    if(n.dataset.rubric){const r=getResponse(n.dataset.rubric);r.rubric=r.rubric||[];const idx=+n.dataset.index;r.rubric=n.checked?[...new Set([...r.rubric,idx])]:r.rubric.filter(x=>x!==idx);save();}
    if(n.dataset.examRubric&&state.exam?.submitted){state.exam.rubric[n.dataset.examRubric]=n.checked;save();document.getElementById('exam-total').textContent=examScore();}
    if(n.id==='import-file'&&n.files?.[0]){
      try{
        if(n.files[0].size>5000000)throw Error('size');
        const raw=JSON.parse(await n.files[0].text());if(raw.format!=='fysiikka-fy3-progress'||raw.version!==1||!raw.state||typeof raw.state!=='object')throw Error('format');
        state.exam=null;restore(raw.state);save();settingsDialog.close();render(true);toast(U('Varmuuskopio tuotu.','Backup imported.'));
      }catch{toast(U('Tiedostoa ei voitu tuoda. Valitse tämän sivuston kelvollinen JSON-varmuuskopio.','Import failed. Choose a valid JSON backup exported by this site.'));}
    }
  });
  document.addEventListener('keydown',e=>{
    if(course&&e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&!searchDialog.open&&!settingsDialog.open){e.preventDefault();search();}
    if(e.key==='Escape'&&document.body.classList.contains('menu-open'))setMenu(false);
    if(e.key==='Enter'&&e.target.dataset.answer&&e.target.tagName==='INPUT'){e.preventDefault();check(e.target.dataset.answer);}
  });
  window.addEventListener('resize',syncDrawer);
  const navigation=FysiikkaNavigation.create({
    isRoute: value => /^#(?:home|lesson|practice|formulas|labs|exam|resources|applications)(?:\/|$)/.test(value),
    capture: () => ({filters:{...filters},pageNumber}),
    restore: view => {filters={...filters,...view.filters};pageNumber=Number.isInteger(view.pageNumber)?view.pageNumber:0;},
    change: readRoute
  });
  window.addEventListener('fysiikka:auth-state-replaced',()=>{
    state={lang:'fi',completed:[],bookmarks:[],responses:{},notes:{},resume:'systems',exam:null,caseResponses:{}};
    lang='fi';
    try{restore(JSON.parse(localStorage.getItem(STORAGE)||'null'));}catch{}
    if(course)render(true);
  });
  window.addEventListener('fysiikka:lang-changed',ev=>{
    const next=ev.detail?.lang==='fi'?'fi':'en';
    if(lang!==next){lang=next;if(course)render(true);}
  });
  fetch('content.json?v=4').then(r=>{if(!r.ok)throw Error('content');return r.json();}).then(data=>{
    course=data;try{restore(JSON.parse(localStorage.getItem(STORAGE)||'null'));}catch{/* Start clean if a stored value is unreadable. */}
    navigation.start();setInterval(updateTimer,1000);
  }).catch(()=>{app.innerHTML=`<div class="loading"><span>${U('Materiaalia ei voitu avata. Päivitä sivu ja yritä uudelleen.','The course could not load. Refresh this page and try again.')}</span></div>`;});
})();
