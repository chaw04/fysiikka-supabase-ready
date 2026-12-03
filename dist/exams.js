/* Past-paper practice, local drafts and auditable exam-frequency analysis. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FysiikkaExams=api;})(typeof window==='undefined'?globalThis:window,()=>{
 'use strict';
 const KEY='fysiikka-exams-v1',unique=a=>[...new Set(a)];
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let ctx,bank,focus,records={drafts:{},reviews:{},choices:{},saved:[],revealed:{}},storageOK=true;
 let filters={year:'all',season:'all',kind:'long',concept:'all',status:'all',search:''},af={year:'all',season:'all',book:0},limit=12;
 let analysisExpanded=[],topicAnswers=[],topicIndexFrame=0;
 const lang=()=>ctx.getLang()==='fi'?'fi':'en',T=(fi,en)=>lang()==='fi'?fi:en;
 const L=x=>x&&typeof x==='object'?(x[lang()]||x.en||x.fi||''):x||'',E=x=>esc(L(x));
 const M=x=>`<div class="formula-block">${esc('\\['+x+'\\]')}</div>`;
 const B=n=>ctx.books.find(b=>b.n===+n),P=id=>bank.papers.find(p=>p.id===id);
 const paperName=p=>`${T(p.season==='k'?'Kevät':'Syksy',p.season==='k'?'Spring':'Autumn')} ${p.year}`;
 const seasons=[['all','Kevät ja syksy','Spring & autumn'],['k','Kevät','Spring'],['s','Syksy','Autumn']];
 const questionCount=count=>`${count} ${T(count===1?'tehtävä':'tehtävää',count===1?'question':'questions')}`;
 const C=id=>L(focus.concepts[id]?.title)||id;
 const qlink=(id,n=0)=>`#exam-practice/${n}/${id}`,nlink=n=>`#exam-focus/${n.book}/${n.id}`;
 const skillLabels={calculation:['Laskeminen','Calculation'],explanation:['Perusteleminen','Explanation'],graph:['Kuvaajat','Graphs'],experiment:['Kokeellinen menetelmä','Experimental method'],data:['Aineiston käsittely','Data analysis'],estimation:['Suuruusluokat','Estimation'],diagram:['Tilanne- ja voimakuviot','Scientific diagrams']};
 function selectPapers(papers,f={}){return papers.filter(p=>(!f.year||f.year==='all'||p.year===+f.year)&&(!f.season||f.season==='all'||p.season===f.season));}
 function analyse(tasks,papers,f={}){
  const chosen=selectPapers(papers,f),ids=new Set(chosen.map(p=>p.id)),extended=tasks.filter(q=>q.number>1&&ids.has(q.paper)),scoped=extended.filter(q=>!+f.book||q.books.includes(+f.book));
  const coverage=[3,4,5,6,7,8].map(book=>{const qs=extended.filter(q=>q.books.includes(book));return{book,count:qs.length,papers:unique(qs.map(q=>q.paper)).length,ids:qs.map(q=>q.id)};});
  const concepts=unique(scoped.flatMap(q=>q.concepts)).map(id=>{const qs=scoped.filter(q=>q.concepts.includes(id));return{id,count:qs.length,papers:unique(qs.map(q=>q.paper)).length,ids:qs.map(q=>q.id)};}).sort((a,b)=>b.count-a.count||a.id.localeCompare(b.id));
  const skills=Object.keys(skillLabels).map(id=>({id,count:scoped.filter(q=>q.skills.includes(id)).length})).sort((a,b)=>b.count-a.count);
  return{chosen,extended,scoped,coverage,concepts,skills,mcq:tasks.filter(q=>ids.has(q.paper)).flatMap(q=>q.mcq),mixed:tasks.filter(q=>q.number===1&&ids.has(q.paper)),multiBook:extended.filter(q=>q.books.filter(n=>n>0).length>1).length};
 }
 function evaluateChoice(q,value){if(!Number.isInteger(value)||value<0||value>=q.options.length)return{valid:false};const accepted=q.acceptedIndices||[q.correctIndex];return{valid:true,correct:accepted.includes(value),ambiguous:accepted.length>1||!!q.ambiguous};}
 function matchTask(q,n,f={}){if(n&&!q.books.includes(+n)&&!q.books.includes(0))return false;if(f.kind==='long'&&q.number===1)return false;if(f.kind==='mixed'&&q.number!==1)return false;if(f.kind==='quick'&&!q.mcq.some(m=>(!n||m.book===+n||m.book===0)&&(!f.concept||f.concept==='all'||m.concepts.includes(f.concept))))return false;if(f.concept&&f.concept!=='all'&&!q.concepts.includes(f.concept)&&!q.mcq.some(m=>m.concepts.includes(f.concept)))return false;const term=(f.search||'').trim().toLocaleLowerCase();return !term||JSON.stringify([q.title,q.prompt,q.concepts,q.paper]).toLocaleLowerCase().includes(term);}
 function store(){try{localStorage.setItem(KEY,JSON.stringify(records));window.dispatchEvent(new CustomEvent('fysiikka:local-progress-changed',{detail:{key:KEY}}));}catch{storageOK=false;}}
 function reload(){records={drafts:{},reviews:{},choices:{},saved:[],revealed:{}};try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');for(const key of ['drafts','reviews','choices','revealed'])if(r[key]&&typeof r[key]==='object'&&!Array.isArray(r[key]))records[key]=r[key];if(Array.isArray(r.saved))records.saved=r.saved;}catch{storageOK=false;}}
 function configure(options){ctx=options;bank=options.data;focus=options.focus;reload();if(typeof document!=='undefined')bind();}
 function progress(){const known=new Set(bank.tasks.flatMap(q=>q.mcq.map(m=>m.id))),attempts=Object.entries(records.choices).filter(([id,a])=>known.has(id)&&a.checked&&!a.ambiguous);return{reviewed:bank.tasks.filter(q=>records.reviews[q.id]==='mastered').length,checked:attempts.length,correct:attempts.filter(([,a])=>a.correct).length};}
 const back=href=>`<a class="back-link" data-navigation-back href="${href}">← ${T('Takaisin','Back')}</a>`;
 function bookTabs(n){return `<nav class="exam-book-tabs" aria-label="${T('Valitse kirja','Choose a book')}"><a href="#exam-practice/0" ${!n?'aria-current="page"':''}>${T('Kaikki kirjat','All books')}</a>${ctx.books.map(b=>`<a href="#exam-practice/${b.n}" ${n===b.n?'aria-current="page"':''}>FY${b.n}<small>${E(b.name)}</small></a>`).join('')}</nav>`;}
 function yearSelect(value,kind='exam'){return `<label>${T('Vuosi','Year')}<select data-${kind}-filter="year"><option value="all">${T('Kaikki vuodet','All years')}</option>${unique(bank.papers.map(p=>p.year)).sort((a,b)=>b-a).map(y=>`<option value="${y}" ${String(y)===String(value)?'selected':''}>${y}</option>`).join('')}</select></label>`;}
 function seasonSelect(value,kind='exam'){return `<label>${T('Tutkintokerta','Season')}<select data-${kind}-filter="season">${seasons.map(([v,fi,en])=>`<option value="${v}" ${v===value?'selected':''}>${T(fi,en)}</option>`).join('')}</select></label>`;}
 function tags(q){return `<div class="exam-tags">${q.concepts.slice(0,3).map(id=>`<span>${esc(C(id))}</span>`).join('')}</div>`;}
 function taskCard(q,n=0){const status=records.reviews[q.id];return `<article class="past-paper-card"><div class="exam-card-top"><span>${paperName(P(q.paper))} · ${T('Tehtävä','Task')} ${q.number}</span><b>${q.points} p</b></div><h3><a href="${qlink(q.id,n)}">${E(q.title)}</a></h3><p>${esc(L(q.prompt).slice(0,180))}${L(q.prompt).length>180?'…':''}</p>${tags(q)}<div class="exam-card-foot"><small>${status==='mastered'?T('Itsearvio: hallussa','Self-rated: confident'):status==='review'?T('Kertaa vielä','Needs review'):q.mcq.length?`${q.mcq.filter(m=>!n||m.book===n||m.book===0).length} ${T('vaihtoehtokysymystä','choice items')}`:T('Ratkaisu ja perustelut','Worked reasoning')}</small><a href="${qlink(q.id,n)}">${T('Harjoittele','Practise')} →</a></div></article>`;}
 function filterUI(n){const cs=unique(bank.tasks.filter(q=>!n||q.books.includes(n)).flatMap(q=>q.concepts));return `<form class="exam-filters" data-exam-form="filters" role="search"><label class="exam-search">${T('Hae tehtävää','Find a question')}<input name="exam-search" type="search" value="${esc(filters.search)}" placeholder="${T('Käsite, tehtävä tai vuosi','Concept, question or year')}"></label>${yearSelect(filters.year)}${seasonSelect(filters.season)}<label>${T('Käsite','Concept')}<select data-exam-filter="concept"><option value="all">${T('Kaikki','All concepts')}</option>${cs.sort((a,b)=>C(a).localeCompare(C(b))).map(id=>`<option value="${id}" ${filters.concept===id?'selected':''}>${esc(C(id))}</option>`).join('')}</select></label><label>${T('Oma tilanne','Your progress')}<select data-exam-filter="status">${[['all','Kaikki','All questions'],['unseen','Aloittamatta','Not reviewed'],['review','Kertaa vielä','Needs review'],['mastered','Hallussa','Confident'],['saved','Tallennetut','Saved']].map(([v,fi,en])=>`<option value="${v}" ${filters.status===v?'selected':''}>${T(fi,en)}</option>`).join('')}</select></label><button class="btn secondary small" type="submit">${T('Hae','Search')}</button></form>`;}
 function practicePage(n){
  const chosen=new Set(selectPapers(bank.papers,filters).map(p=>p.id)),qs=bank.tasks.filter(q=>chosen.has(q.paper)&&matchTask(q,n,filters)&&(filters.status==='all'||(filters.status==='saved'?records.saved.includes(q.id):(records.reviews[q.id]||'unseen')===filters.status))).sort((a,b)=>P(b.paper).year-P(a.paper).year||P(b.paper).season.localeCompare(P(a.paper).season)||a.number-b.number);
  return `<main id="main" class="page-width exam-page" tabindex="-1"><div class="exam-page-intro"><div><div class="eyebrow">${T('YO-HARJOITTELU · 2020–2026','PAST-PAPER PRACTICE · 2020–2026')}</div><h1>${n?`FY${n} · ${E(B(n).name)}`:T('Oikeita tehtäviä. Syvempää osaamista.','Real questions. Deeper understanding.')}</h1><p>${T('Kirjoita oma ratkaisu, tarkista perustelut ja harjoittele myös monivalintoja.','Write your solution, check the reasoning and practise multiple choice too.')}</p></div><a class="exam-analysis-promo" href="#exam-analysis"><span class="eyebrow">${T('MITÄ ON KYSYTTY?','WHAT HAS BEEN ASKED?')}</span><b>${T('Tutustu koeanalyysiin','Explore the exam analysis')} ↗</b><small>${T('Kirjat, käsitteet ja taidot erikseen','Books, concepts and skills in a separate view')}</small></a></div>${bookTabs(n)}<div class="exam-toolbar"><div class="exam-kinds" role="group" aria-label="${T('Tehtävätyyppi','Question type')}">${[['long','Tehtävät 2–11','Tasks 2–11'],['quick','Monivalinnat','Multiple choice'],['mixed','Eri alojen käsitteet','Mixed concept sections']].map(([k,fi,en])=>`<button data-exam-action="kind" data-kind="${k}" aria-pressed="${filters.kind===k}">${T(fi,en)}</button>`).join('')}</div><small>${progress().reviewed} ${T('tehtävää itsearvioitu hallituksi','tasks self-rated confident')}</small></div>${filterUI(n)}<div class="exam-results-line"><p role="status">${qs.length} ${T('tehtäväkokonaisuutta','question sets')}</p><button class="text-link" data-exam-action="clear">${T('Tyhjennä rajaukset','Clear filters')}</button></div>${filters.kind==='quick'?`<p class="exam-context-note">${T('Monivalintoja on myös muissa tehtävissä kuin tehtävässä 1. Valittu kirja rajaa monen kirjan tehtävän vaihtoehtokysymyksiä.','Choice blocks also appear outside Task 1. The selected book filters choice items within mixed questions.')}</p>`:''}${qs.length?`<div class="exam-card-grid">${qs.slice(0,limit).map(q=>taskCard(q,n)).join('')}</div>${qs.length>limit?`<button class="btn secondary exam-more" data-exam-action="more">${T('Näytä lisää','Show more')}</button>`:''}`:`<section class="panel exam-empty"><h2>${T('Ei tehtäviä näillä rajauksilla.','No questions match these filters.')}</h2><p>${T('Poista rajauksia tai valitse toinen kirja.','Clear a filter or choose another book.')}</p></section>`}<p class="exam-source-summary">${T('Sivuston omat kaksikieliset tiivistelmät ja malliperustelut. Alkuperäiset kuvat, videot ja taulukot avautuvat tehtävän lähdelinkistä.','Site-authored bilingual briefs and model reasoning. Original figures, videos and tables open through each question’s source link.')}</p></main>`;
 }
 function sources(q){const p=P(q.paper);return `<div class="exam-source-links"><a class="btn secondary small" href="${esc(p.examUrl||p.sourceUrl)}" target="_blank" rel="noopener">${T('Alkuperäinen koe ja aineistot','Original exam & materials')} ↗</a>${p.gradingUrl?`<a href="${esc(p.gradingUrl)}" target="_blank" rel="noopener">${T('YTL:n arviointiohje','YTL marking guidance')} ↗</a>`:''}<a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">Yle Abitreenit ↗</a></div>`;}
 function model(key,answer,equations=[]){return `<details class="exam-model" data-exam-reveal="${esc(key)}" ${records.revealed[key]?'open':''}><summary>${T('Näytä malliperustelu','Reveal model reasoning')}</summary><div><p>${E(answer)}</p>${equations.map(M).join('')}</div></details>`;}
 function choiceForm(m,q){const a=records.choices[m.id]||{},result=a.checked?evaluateChoice(m,+a.value):null,part=q.parts.find(p=>p.label===m.label);return `<form class="exam-choice-card" data-exam-form="choice" data-item="${esc(m.id)}"><div class="exam-part-label">${esc(m.label)} · ${m.points} p · ${m.book?`FY${m.book}`:T('Perustaidot','Foundations')}</div><fieldset><legend>${E(m.question)}</legend>${m.needsOriginal?`<p class="exam-stimulus-notice">${T('Avaa alkuperäisen kokeen kuva tai video ennen vastaamista.','Open the original figure or video before answering.')}</p>`:''}<div class="exam-choice-options">${m.options.map((o,i)=>`<label class="${a.checked&&+a.value===i?(result.correct?'chosen-correct':'chosen-incorrect'):''}"><input type="radio" name="exam-choice" value="${i}" ${String(a.value)===String(i)?'checked':''} required><span class="option-letter" aria-hidden="true">${String.fromCharCode(65+i)}</span><span>${E(o)}</span></label>`).join('')}</div></fieldset>${m.needsOriginal?`<label class="exam-confirm-source"><input type="checkbox" name="source-reviewed" ${a.sourceReviewed?'checked':''} required> ${T('Tarkastelin alkuperäistä aineistoa','I reviewed the original stimulus')}</label>`:''}<button class="btn primary small" type="submit">${T('Tarkista vastaus','Check answer')}</button>${a.value!==undefined?` <button class="btn secondary small" type="button" data-exam-action="reset-choice" data-id="${esc(m.id)}">${T('Aloita uudelleen','Try again')}</button>`:''}${a.checked?`<div class="exam-feedback ${result.correct?'correct':'incorrect'}" role="status"><strong>${result.ambiguous?T('Alkuperäisessä arvioinnissa hyväksytty.','Accepted in the original marking.'):result.correct?T('Oikein.','Correct.'):T('Palaa malliin ja kokeile uudelleen.','Revisit the model and try again.')}</strong><p>${E(m.explanation)}</p>${m.ambiguity?`<p>${E(m.ambiguity)}</p>`:''}</div>`:''}${part?model(q.id+':'+part.label,part.answer,part.tex):''}</form>`;}
 function writtenPart(p,q){const key=q.id+':'+p.label;return `<article class="exam-written-part"><div class="exam-part-label">${esc(p.label)} · ${p.points} p</div><h3>${E(p.prompt)}</h3><label for="draft-${esc(key)}">${T('Oma ratkaisusi ja perustelusi','Your solution and reasoning')}</label><textarea id="draft-${esc(key)}" data-exam-draft="${esc(key)}" placeholder="${T('Valitse systeemi, perustele malli ja tarkista yksikkö.','Choose a system, explain the model and check the unit.')}">${esc(records.drafts[key]||'')}</textarea>${model(key,p.answer,p.tex)}</article>`;}
 function taskPage(n,id){
  const q=bank.tasks.find(q=>q.id===id);if(!q)return `<main id="main" class="page-width exam-page"><h1>${T('Tehtävää ei löytynyt','Question not found')}</h1>${back('#exam-practice/'+n)}</main>`;
  const labels=new Set(q.mcq.map(m=>m.label)),items=q.mcq.filter(m=>(!n||m.book===n||m.book===0)),written=q.parts.filter(p=>!labels.has(p.label)),related=focus.notes.filter(note=>noteMatches(note,q)).slice(0,4),saved=records.saved.includes(id),status=records.reviews[id];
  return `<main id="main" class="page-width exam-page exam-detail" tabindex="-1">${back('#exam-practice/'+n)}<div class="exam-task-heading"><div><div class="eyebrow">${paperName(P(q.paper))} · ${T('TEHTÄVÄ','TASK')} ${q.number} · ${q.points} p</div><h1>${E(q.title)}</h1><div class="exam-tags">${q.books.map(b=>b?`<a href="#exam-practice/${b}">FY${b}</a>`:`<span>${T('Yhteiset taidot','Shared skills')}</span>`).join('')}</div></div><button class="btn secondary small" data-exam-action="save" data-id="${id}" aria-pressed="${saved}">${saved?T('Tallennettu','Saved'):T('Tallenna tehtävä','Save question')}</button></div><div class="exam-workspace"><div><section class="panel exam-task-brief"><div class="eyebrow">${T('TEHTÄVÄN YDIN','THE PROBLEM')}</div><p>${E(q.prompt)}</p>${q.needsOriginal?`<aside class="exam-stimulus-notice"><strong>${T('Käytä alkuperäistä aineistoa.','Use the original stimulus.')}</strong> ${T('Avaa tämän tehtävän tarkat kuvat, videot ja taulukot alla olevasta linkistä.','Open this task’s exact figures, videos and tables using the link below.')}</aside>`:''}${sources(q)}<small>${T('Sivuston oma tiivistelmä; alkuperäinen koe on suomeksi.','Site-authored brief; the original exam is in Finnish.')}</small></section><details class="exam-model"><summary>${T('Aloitusvihje: valitse malli','Starting hint: choose a model')}</summary><div><p>${E(q.solution)}</p></div></details>${items.length?`<h2>${T('Monivalinnat','Multiple choice')}</h2>${n&&items.length<q.mcq.length?`<p class="exam-context-note">${T('Tässä näkyvät valitun kirjan vaihtoehtokysymykset. Kaikki kohdat avautuvat kaikkien kirjojen näkymässä.','Showing the selected book’s choice items. Open All books to see every item.')}</p><a class="text-link" href="${qlink(id)}">${T('Näytä koko tehtävä','Show the full question')} →</a>`:''}${items.map(m=>choiceForm(m,q)).join('')}`:''}${written.map(p=>writtenPart(p,q)).join('')}${q.formulas.length?`<details class="exam-model"><summary>${T('Ratkaisun keskeiset yhtälöt','Key solution equations')}</summary><div>${q.formulas.map(M).join('')}</div></details>`:''}<aside class="warning-box"><h3>${T('Vältä tämä virhe','Avoid this trap')}</h3><p>${E(q.pitfall)}</p></aside><section class="panel exam-self-review"><h2>${T('Osaatko perustella ratkaisun itse?','Can you explain the solution yourself?')}</h2><p>${T('Kirjoitettua vastausta ei pisteytetä automaattisesti. Vertaa malliin ja merkitse oma arviosi.','Written reasoning is not graded automatically. Compare with the model and record your assessment.')}</p><div class="row">${[['mastered','Hallussa','I can explain it'],['review','Kertaa vielä','Needs review']].map(([v,fi,en])=>`<button class="btn ${status===v?'primary':'secondary'}" data-exam-action="review" data-id="${id}" data-status="${v}" aria-pressed="${status===v}">${T(fi,en)}</button>`).join('')}</div><small>${storageOK?T('Luonnokset ja arvio tallentuvat tähän selaimeen.','Drafts and assessments save in this browser.'):T('Tallennus ei ole käytettävissä. Tiedot säilyvät tämän käynnin ajan.','Storage is unavailable. Records last for this visit.')}</small></section><p class="exam-source-summary">${T('Lähdetarkistus','Source audit')}: ${esc(P(q.paper).file)} · ${T('PDF-sivut','PDF pages')} ${q.sourcePages.join(', ')}. ${T('Kuvaukset, käännökset ja ratkaisujen sanallinen esitys on laadittu sivustolle itsenäisesti.','Descriptions, translations and solution prose were independently authored for this site.')}</p></div><aside class="exam-revision-rail"><div class="eyebrow">${T('KERTAA KÄSITE','REVISE THE IDEA')}</div>${related.map(note=>`<a class="exam-related-note" href="${nlink(note)}"><span>FY${note.book||'3–8'}</span><h3>${E(note.title)}</h3><p>${E(note.lead)}</p><b>${T('Kertaa ja harjoittele','Revise & practise')} →</b></a>`).join('')}<a class="btn secondary" href="#exam-analysis">${T('Koeanalyysiin','Exam analysis')} ↗</a></aside></div></main>`;
 }
 function evidence(ids){return `<details class="exam-evidence"><summary>${T('Näytä lasketut tehtävät','Show counted questions')} (${ids.length})</summary><div>${ids.map(id=>{const q=bank.tasks.find(q=>q.id===id);return `<a href="${qlink(id)}">${paperName(P(q.paper))} · ${q.number}. ${E(q.title)}</a>`;}).join('')}</div></details>`;}
 function bar(count,total){return `<div class="analysis-bar" aria-hidden="true"><span style="width:${total?100*count/total:0}%"></span></div>`;}
 function topicCoverage(tasks,papers,selection,concepts){
  const a=analyse(tasks,papers,selection),n=+selection.book||0;
  return a.concepts.filter(c=>!n||concepts[c.id]?.book===n||concepts[c.id]?.book===0)
   .map(c=>({...c,percent:a.scoped.length?100*c.count/a.scoped.length:0,total:a.scoped.length}));
 }
 function topicLink(id,n=af.book,year=af.year,season=af.season){return `#exam-topic/${+n||0}/${encodeURIComponent(id)}/${year}/${season}`;}
 function analysisLink({book,year,season}){
  return `#exam-analysis/${book}/${year}/${season}`;
 }
 function selectionSummary({book,year,season},count){
  const [,fi,en]=seasons.find(([key])=>key===season)||seasons[0];
  const yearLabel=year==='all'?T('Kaikki vuodet','All years'):esc(year);
  return `${book?`FY${book}`:T('Kaikki kirjat','All books')} · ${yearLabel} · ${T(fi,en)} · <strong>${questionCount(count)}</strong>`;
 }
 function topicQuestions(tasks,papers,selection,id){
  const paperMap=new Map(papers.map(p=>[p.id,p]));
  return analyse(tasks,papers,selection).scoped.filter(q=>q.concepts.includes(id))
   .sort((a,b)=>paperMap.get(b.paper).year-paperMap.get(a.paper).year||paperMap.get(b.paper).season.localeCompare(paperMap.get(a.paper).season)||a.number-b.number);
 }
 function analysisDisclosure(id,title,description,content){
  return `<details class="panel analysis-disclosure ${id==='heatmap'?'analysis-heatmap':''}" id="analysis-${id}" data-analysis-panel="${id}" ${analysisExpanded.includes(id)?'open':''}>
   <summary><div><h2>${title}</h2><p>${description}</p></div><span class="disclosure-action"><span class="when-closed">${T('Näytä lisää','See more')}</span><span class="when-open">${T('Näytä vähemmän','Show less')}</span><span class="disclosure-chevron" aria-hidden="true"></span></span></summary>
   <div class="analysis-disclosure-body">${content}</div></details>`;
 }
 function topicRows(rows,n=af.book){
  return rows.length?`<div class="analysis-topic-list">${rows.map(c=>`<a class="analysis-topic-row" href="${topicLink(c.id,n)}">
   <div class="analysis-topic-label"><strong>${esc(C(c.id))}</strong><span>${c.papers} ${T(c.papers===1?'koe':'koetta',c.papers===1?'paper':'papers')}</span></div>
   <div class="analysis-topic-percent"><b>${new Intl.NumberFormat(lang(),{maximumFractionDigits:1}).format(c.percent)}%</b>${bar(c.count,c.total)}</div>
   <span class="analysis-topic-action">${T(`Näytä ${c.count} ${c.count===1?'tehtävä':'tehtävää'}`,`View ${questionCount(c.count)}`)}</span></a>`).join('')}</div>`:
   `<p class="analysis-empty">${T('Valituilla rajauksilla ei ole tehtäviä.','There are no questions for this selection.')}</p>`;
 }
 function analysisPage(){
  const a=analyse(bank.tasks,bank.papers,af),total=a.extended.length,scope=a.scoped.length;
  const topics=topicCoverage(bank.tasks,bank.papers,af,focus.concepts);
  const recommendations=focus.notes.filter(n=>n.book&&(!af.book||n.book===af.book)).map(note=>({note,count:a.scoped.filter(q=>noteMatches(note,q)).length})).filter(x=>x.count).sort((a,b)=>b.count-a.count).filter((x,i,all)=>all.findIndex(v=>v.note.book===x.note.book)===i);
  const coverage=af.book?`
   <h2>${T(`Mitä aiheita FY${af.book}-tehtävissä kysytään?`,`Which topics appear in FY${af.book} questions?`)}</h2>
   <p>${T('Osuus valituista tehtävistä 2–11. Sama tehtävä voi käsitellä useita aiheita, joten prosentteja ei lasketa yhteen.','Share of selected Tasks 2–11. A question can cover several topics, so percentages do not add to 100%.')}</p>${topicRows(topics)}`:
   `<div class="eyebrow">${T('KIRJAKOHTAINEN ESIINTYVYYS','COVERAGE BY BOOK')}</div><h2>${T('Mihin kirjoihin tehtävät liittyvät?','Which books do questions draw on?')}</h2>
   <p>${T('Osuus valituista tehtävistä 2–11. Sama tehtävä voi liittyä useaan kirjaan, joten prosentteja ei lasketa yhteen. Avaa kirja nähdäksesi sen aiheiden osuudet.','Share of selected Tasks 2–11. A question can draw on several books, so percentages do not add to 100%. Open a book to see its topic percentages.')}</p>
   ${a.coverage.map(x=>`<article class="analysis-book-row"><div><a class="analysis-book-link" href="${analysisLink({...af,book:x.book})}"><b>FY${x.book}</b> ${E(B(x.book).name)}</a><strong>${total?Math.round(100*x.count/total):0}%</strong></div>${bar(x.count,total)}<small>${x.count} / ${total} ${T('tehtävää','questions')} · ${x.papers} / ${a.chosen.length} ${T('kokeessa','papers')}</small>${evidence(x.ids)}</article>`).join('')}`;
  const skills=a.skills.map(s=>`<div class="analysis-skill"><span>${T(...skillLabels[s.id])}</span><b>${s.count} / ${scope}</b>${bar(s.count,scope)}</div>`).join('');
  const heatmap=`<p>${T('Solun arvo on kirjaan liittyvien tehtävien 2–11 määrä. Sarakkeet eivät ole erillisiä pisteosuuksia.','A cell counts Tasks 2–11 drawing on that book. Columns are not separate shares of exam marks.')}</p><div class="analysis-table-scroll"><table><caption class="sr-only">${T('Tehtävien lukumäärä kirjoittain ja kokeittain','Question counts by book and paper')}</caption><thead><tr><th scope="col">${T('Koe','Paper')}</th>${ctx.books.map(b=>`<th scope="col">FY${b.n}</th>`).join('')}</tr></thead><tbody>${[...a.chosen].reverse().map(p=>`<tr><th scope="row"><a href="#exam-practice/0" data-exam-action="paper" data-paper="${p.id}">${paperName(p)}</a></th>${ctx.books.map(b=>{const c=a.extended.filter(q=>q.paper===p.id&&q.books.includes(b.n)).length;return `<td><span class="heat-cell heat-${Math.min(4,c)}">${c}</span></td>`;}).join('')}</tr>`).join('')}</tbody></table></div>`;
  return `<main id="main" class="page-width exam-page analysis-page" tabindex="-1">
   <div class="exam-page-intro"><div><div class="eyebrow">${T('KOEANALYYSI · 2020–2026','EXAM ANALYSIS · 2020–2026')}</div><h1>${T('Mitä kokeissa todella kysytään?','What do the exams actually ask?')}</h1><p>${T('Valitse kirja ja tutkintokerrat. Tutki aiheiden osuuksia ja avaa niihin liittyvät tehtävät.','Choose a book and papers. Explore topic percentages and open the questions behind them.')}</p></div><a class="btn primary" href="#exam-practice/0">${T('Avaa yo-harjoittelu','Open exam practice')}</a></div>
   <div class="exam-analysis-filters"><label>${T('Kirja','Book')}<select data-analysis-filter="book"><option value="0">${T('Kaikki kirjat','All books')}</option>${ctx.books.map(b=>`<option value="${b.n}" ${af.book===b.n?'selected':''}>FY${b.n} · ${E(b.name)}</option>`).join('')}</select></label>${yearSelect(af.year,'analysis')}${seasonSelect(af.season,'analysis')}</div>
   <p class="analysis-selection">${selectionSummary(af,scope)}</p>
   <section class="panel analysis-coverage" id="analysis-books">${coverage}</section>
   <div class="analysis-more-sections">
    ${af.book?'':analysisDisclosure('concepts',T('Mitkä ideat toistuvat?','Which ideas keep returning?'),T('Avaa käsitteiden tarkempi erittely ja niihin liittyvät tehtävät.','Explore the concept breakdown and its questions.'),topicRows(topics))}
    ${analysisDisclosure('skills',T('Ratkaisutaidot','Problem-solving skills'),T('Katso, millaisia taitoja valitut tehtävät vaativat.','See which skills the selected questions require.'),`<p>${T('Sama tehtävä voi vaatia useita taitoja. Luvut koskevat valittua kirjaa ja tutkintokertoja.','A question can require several skills. Counts follow the selected book and papers.')}</p>${skills}`)}
    ${analysisDisclosure('heatmap',T('Kirjojen yhteydet eri vuosina','Book coverage across papers'),T('Vertaa kirjojen esiintymistä koe kokeelta.','Compare book coverage paper by paper.'),heatmap)}
    ${analysisDisclosure('revision',T('Kertaa ja sovella','Revise and apply'),T('Avaa valintaan liittyvät kertauskortit.','Open revision cards related to this selection.'),`<div class="analysis-revision-list">${recommendations.map(({note,count})=>`<a href="${nlink(note)}"><small>FY${note.book} · ${count} ${T('tehtävää','questions')}</small><strong>${E(note.title)}</strong><p>${E(note.lead)}</p></a>`).join('')}</div>`)}
   </div>
   <section class="analysis-choice-link"><div><h2>${T('Monivalinnat ja täydennykset','Choice items and completions')}</h2><p>${a.mcq.length} ${T('vaihtoehtokysymystä valituissa kokeissa. Eri aihepiirien tehtävä 1 on erillään yllä olevista prosenttiosuuksista.','choice items in the selected papers. Mixed-topic Task 1 sections are separate from the percentages above.')}</p></div><a class="btn secondary" href="#exam-practice/0" data-exam-action="quick">${T('Harjoittele monivalintoja','Practise multiple choice')}</a></section>
  </main>`;
 }
 function topicPartAnswer(part,choice){
  const accepted=choice?(choice.acceptedIndices||[choice.correctIndex]).map(i=>`${String.fromCharCode(65+i)} · ${E(choice.options[i])}`).join('; '):'';
  return `${choice?`<p class="topic-correct-choice"><strong>${T('Hyväksytty vastaus','Accepted answer')}: ${accepted}</strong></p>`:''}
   <p>${E(part.answer)}</p>
   ${choice&&L(choice.explanation)!==L(part.answer)?`<p>${E(choice.explanation)}</p>`:''}
   ${choice?.ambiguity?`<p>${E(choice.ambiguity)}</p>`:''}
   ${(part.tex||[]).map(M).join('')}`;
 }
 function topicAnswerDisclosure(key,show,hide,body){
  return `<details class="topic-answers" data-topic-answer="${esc(key)}" ${topicAnswers.includes(key)?'open':''}>
   <summary><span class="when-closed">${esc(show)}</span><span class="when-open">${esc(hide)}</span></summary>
   <div>${body}</div>
  </details>`;
 }
 function topicQuestionCard(q,topicId){
  const parts=q.parts.map(part=>{
   const choice=q.mcq.find(item=>item.label===part.label);
   const matches=part.concepts?.includes(topicId)||choice?.concepts?.includes(topicId);
   return {part,choice,matches,answer:topicPartAnswer(part,choice)};
  });
  const extraFormulas=q.formulas.filter(tex=>!q.parts.some(part=>(part.tex||[]).includes(tex)));
  const fullSolution=`<p>${E(q.solution)}</p>
   ${parts.map(({part,answer})=>`<section><h3>${esc(part.label)}</h3>${answer}</section>`).join('')}
   ${extraFormulas.map(M).join('')}
   <aside class="warning-box"><h3>${T('Vältä tämä virhe','Avoid this trap')}</h3><p>${E(q.pitfall)}</p></aside>`;
  return `<article class="panel topic-question" id="topic-question-${q.id}" tabindex="-1" aria-labelledby="topic-question-title-${q.id}">
   <header><div class="topic-question-meta">${paperName(P(q.paper))} · ${T('Tehtävä','Task')} ${q.number} · ${q.points} p</div><h2 id="topic-question-title-${q.id}">${E(q.title)}</h2></header>
   <p class="topic-question-prompt">${E(q.prompt)}</p>
   ${q.needsOriginal?`<p class="exam-stimulus-notice">${T('Avaa alkuperäiset kuvat, videot ja taulukot tehtävän lähdelinkistä.','Open the original figures, videos and tables using the source link.')}</p>`:''}${sources(q)}
   <div class="topic-question-parts">
    ${parts.map(({part,choice,matches,answer})=>`<section${matches?' class="topic-part-match"':''}>
     <h3><span>${esc(part.label)} · ${part.points} p${matches?` · ${T('Liittyy aiheeseen','Matches topic')}`:''}</span>${E(choice?choice.question:part.prompt)}</h3>
     ${choice?`<ol type="A" class="topic-choice-options">${choice.options.map(option=>`<li>${E(option)}</li>`).join('')}</ol>`:''}
     ${matches?topicAnswerDisclosure(`${q.id}:${part.label}`,
      T(`Näytä kohdan ${part.label} vastaus`,`Show answer for ${part.label}`),
      T(`Piilota kohdan ${part.label} vastaus`,`Hide answer for ${part.label}`),answer):''}
    </section>`).join('')}
   </div>
   ${topicAnswerDisclosure(q.id,T('Näytä kaikki vastaukset','Show all answers'),T('Piilota kaikki vastaukset','Hide all answers'),fullSolution)}
   <a class="text-link topic-workspace-link" href="${qlink(q.id)}">${T('Avaa harjoittelunäkymä','Open practice workspace')}</a>
  </article>`;
 }
 function topicQuestionIndex(qs,href){
  const sessions=new Map();
  for(const q of qs){
   if(!sessions.has(q.paper))sessions.set(q.paper,[]);
   sessions.get(q.paper).push(q);
  }
  return `<nav class="topic-question-index" aria-labelledby="topic-index-title">
   <h2 id="topic-index-title">${T('Tehtävät','Questions')}</h2>
   ${[...sessions].map(([paper,questions])=>`<div class="topic-index-session"><h3>${paperName(P(paper))}</h3>
    <ul>${questions.map(q=>`<li><a href="${href}" data-exam-scroll="topic-question-${q.id}"${q===qs[0]?' aria-current="location"':''}>${T('Tehtävä','Task')} ${q.number}</a></li>`).join('')}</ul></div>`).join('')}
  </nav>`;
 }
 function topicQuestionsPage(r){
  const selection={book:r.n,year:r.year||'all',season:r.season||'all'},known=focus.concepts[r.id];
  const qs=known?topicQuestions(bank.tasks,bank.papers,selection,r.id):[];
  const backLabel=r.n?T(`Takaisin FY${r.n}-aiheisiin`,`Back to FY${r.n} topics`):T('Takaisin koeanalyysiin','Back to exam analysis');
  return `<main id="main" class="page-width exam-page topic-questions-page" tabindex="-1"><a class="back-link" data-navigation-back href="${analysisLink(selection)}">${backLabel}</a>
   <div class="topic-collection-heading"><h1>${known?esc(C(r.id)):T('Aihetta ei löytynyt','Topic not found')}</h1><p class="analysis-selection">${selectionSummary(selection,qs.length)}</p></div>
   ${qs.length?`<div class="topic-reading-layout">${topicQuestionIndex(qs,topicLink(r.id,r.n,selection.year,selection.season))}<div class="topic-question-list">${qs.map(q=>topicQuestionCard(q,r.id)).join('')}</div></div>`:`<section class="panel"><p>${T('Tälle aiheelle ei löytynyt tehtäviä valituista kokeista.','No questions match this topic in the selected papers.')}</p></section>`}
  </main>`;
 }
 function noteMatches(note,q){return(!note.book||q.books.includes(note.book))&&q.concepts.includes(note.concepts[0]);}
 function bookFocus(n){const notes=focus.notes.filter(x=>x.book===n),count=bank.tasks.filter(q=>q.number>1&&(q.books.includes(n)||q.books.includes(0))).length;return `<section class="exam-book-focus"><div class="section-heading"><div><div class="eyebrow">${T('YO-KOKEISTA KERTAUKSEEN','FROM EXAMS TO REVISION')}</div><h2>${T('Käsitteet, joita osaat soveltaa.','Concepts you can apply.')}</h2></div><a class="btn primary small" href="#exam-practice/${n}">${T('YO-harjoittelu','Exam practice')} (${count}) →</a></div><p class="muted">${T('Lisäkertauskortit avaavat aiemmissa kokeissa tarvittua päättelyä ja tavallisia virheitä.','Focused cards unpack the reasoning and common traps in past exams.')}</p><div class="exam-focus-grid">${notes.map(note=>`<a href="${nlink(note)}"><span class="eyebrow">${bank.tasks.filter(q=>q.number>1&&noteMatches(note,q)).length} ${T('KOETEHTÄVÄÄ','EXAM QUESTIONS')}</span><h3>${E(note.title)}</h3><p>${E(note.lead)}</p><span>${T('Kertaa käsite','Revise the concept')} →</span></a>`).join('')}</div></section>`;}
 function topicFocus(s){const ns=focus.notes.filter(n=>n.lessonIds.includes(s.id));return ns.length?`<aside class="exam-inline-focus"><div class="eyebrow">${T('YO-KOKEISSA TARVITTU PÄÄTTELY','REASONING USED IN PAST PAPERS')}</div>${ns.slice(0,2).map(n=>`<h4>${E(n.title)}</h4><p>${E(n.lead)}</p><a href="${nlink(n)}">${T('Syvennä ja harjoittele','Explore & practise')} →</a>`).join('')}</aside>`:'';}
 function topicPractice(s){
  let selections;
  if(s.pastPaperIds){
   selections=s.pastPaperIds.map(ref=>{
    const [id,part]=ref.split('/');
    const task=bank.tasks.find(q=>q.id===id);
    const item=part && task.mcq.find(m=>m.label===part);
    return {task,item};
   });
  }else{
   const concepts=unique(focus.notes.filter(n=>n.lessonIds.includes(s.id)).flatMap(n=>n.concepts));
   selections=bank.tasks.filter(q=>q.number>1 && q.books.includes(s.courseNumber) && concepts.some(c=>q.concepts.includes(c))).slice(0,4).map(task=>({task}));
  }
  const links=selections.map(({task,item})=>`<a href="${qlink(task.id,s.courseNumber)}${item?'/'+item.label:''}">
   <small>${paperName(P(task.paper))} · ${item?esc(item.label):task.number} · ${item?item.points:task.points} p</small>
   <strong>${E(item?item.question:task.title)}</strong></a>`).join('');
  return `<div class="exam-topic-practice"><p>${T('Sovella tämän aiheen käsitteitä aiempiin yo-tehtäviin. Luonnokset, malliperustelut ja itsearviointi löytyvät harjoittelunäkymästä.','Apply these ideas to past matriculation questions. Drafts, model reasoning and self-assessment are in the practice workspace.')}</p><div class="exam-topic-links">${links}</div><a class="btn primary small" href="#exam-practice/${s.courseNumber}">${T('Kaikki kirjan yo-tehtävät','All past questions for this book')}</a></div>`;
 }
 function focusPage(n,id){const note=focus.notes.find(x=>x.id===id);if(!note)return `<main id="main" class="page-width exam-page"><h1>${T('Kertauskortit','Revision cards')}</h1>${bookFocus(n)}</main>`;const qs=bank.tasks.filter(q=>q.number>1&&noteMatches(note,q));return `<main id="main" class="page-width exam-page" tabindex="-1">${back(note.book?'#course/'+note.book:'#exam-analysis')}<div class="eyebrow">FY${note.book||'3–8'} · ${T('KÄSITTEEN SOVELTAMINEN','APPLYING THE CONCEPT')}</div><h1>${E(note.title)}</h1><p class="exam-focus-lead">${E(note.lead)}</p><div class="exam-focus-reading"><article class="panel"><div class="prose">${L(note.body).split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div>${note.equations.map(M).join('')}${note.equationNote?`<p>${E(note.equationNote)}</p><p class="source-note">${esc(note.equationSource.document)} · ${T('s.','pp.')} ${esc(note.equationSource.pages)}</p>`:''}${note.figure?diagram(note.figure):''}<h2>${T('Etene näin','Use this approach')}</h2><ol class="exam-reasoning-steps">${note.steps.map(s=>`<li>${E(s)}</li>`).join('')}</ol><aside class="warning-box"><h3>${T('Tavallinen virhe','Common trap')}</h3><p>${E(note.pitfall)}</p></aside><p class="exam-context-note">${T('Sivustolle laadittu käsitteellinen lisäkertaus, joka täydentää kirjan oppimateriaalia.','Conceptual revision authored for this site to complement the book material.')}</p></article><aside><section class="panel"><h2>${T('Yhdistä teoriaan','Connect to the theory')}</h2>${note.lessonIds.map(id=>{const s=Object.values(ctx.courses).flatMap(c=>c.lessons).find(s=>s.id===id);return s?`<a class="exam-theory-link" href="#course/${s.courseNumber}/${id}/theory">FY${s.courseNumber} · ${E(s.title)} →</a>`:'';}).join('')}${note.lessonIds.length?'':`<p>${T('Tämä koekertaus on käytettävissä, vaikka kirjan laajempi oppikirjasisältö on valmisteilla.','This exam-focused revision is available while the fuller book content is being prepared.')}</p>`}</section><section class="panel"><h2>${qs.length} ${T('tehtävää käyttää näitä käsitteitä','questions use these ideas')}</h2>${qs.slice(0,8).map(q=>`<a class="exam-theory-link" href="${qlink(q.id,note.book)}"><small>${paperName(P(q.paper))} · ${q.number}</small>${E(q.title)} →</a>`).join('')}<button class="btn primary small" data-exam-action="concept" data-concept="${note.concepts[0]}" data-book="${note.book}">${T('Harjoittele lisää','Practise more')} →</button></section></aside></div></main>`;}
 function resources(){return `<section class="panel source-card"><h2>${T('Vuosien 2020–2026 yo-tehtävät','Past papers 2020–2026')}</h2><p>${T('154 numeroitua tehtävää, 613 osatehtävää ja 203 vaihtoehtokysymystä on luokiteltu FY3–FY8-kirjoihin. Kuvaukset, käännökset ja malliratkaisujen sanallinen esitys on kirjoitettu tätä sivustoa varten. Ne eivät ole YTL:n virallisia käännöksiä.','154 numbered tasks, 613 parts and 203 choice items are mapped to FY3–FY8. Briefs, translations and model-solution prose are independently authored for this site; they are not official YTL translations.')}</p><p>${T('Käyttäjän toimittamia Mafyn mallivastauksia käytettiin lähdetarkistukseen. Alkuperäisiä PDF-tiedostoja, mainoksia tai kustantajan ratkaisujen sanamuotoa ei jaeta sivustolla. Alkuperäiset koeaineistot ja arviointiohjeet avautuvat Ylen ja YTL:n lähdelinkeistä.','The user-supplied Mafy answer collection was consulted during auditing. The original publisher PDFs, advertising and solution prose are not distributed here. Original exam materials and marking guidance remain on the linked Yle and YTL pages.')}</p><details><summary>${T('Koekokoelman lähdesivut','Paper collection source pages')}</summary><ul>${bank.papers.map(p=>`<li><a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">${paperName(p)} · Yle Abitreenit</a></li>`).join('')}</ul></details><p>${T('Kuva-, video- ja taulukkoaineistoa tarvitsevissa tehtävissä käytä aina alkuperäistä aineistoa. Harjoitusvalintoja tai itsearvioita ei muunnetta yo-arvosanoiksi.','For figure-, video- or table-dependent questions, always use the original stimulus. Practice choices and self-assessments are not converted into matriculation grades.')}</p><a class="btn primary small" href="#exam-practice/0">${T('YO-harjoittelu','Exam practice')} →</a> <a class="text-link" href="#exam-analysis">${T('Koeanalyysi','Exam analysis')} →</a></section>`;}
 function diagram(kind){
  const names={graphs:T('Kulmakerroin ja pinta-ala','Slope and area'),circuits:T('Samat solmut, sama jännite','Same nodes, same voltage'),flux:T('Vuo ja lähdejännite','Flux and emf'),pipe:T('Suljetun putken reunaehdot','Closed-pipe boundary conditions'),pump:T('Lämpöpumpun energiatase','Heat-pump energy balance')};
  const text=(x,y,t,size=15)=>`<text x="${x}" y="${y}" font-size="${size}">${esc(t)}</text>`,line=(x,y,x2,y2,c='#315f51')=>`<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="3"/>`;let b='';
  if(kind==='graphs')b=`${line(70,225,590,225)}${line(70,225,70,55)}<path d="M70 225L510 80L510 225Z" fill="#e8d8ba"/>${line(70,225,510,80)}${text(540,255,'t (s)')}${text(15,40,'v (m/s)')}${text(160,205,T('Pinta-ala = siirtymä','Area = displacement'))}${text(250,55,T('Kulmakerroin = kiihtyvyys','Slope = acceleration'))}`;
  if(kind==='circuits')b=`${line(90,70,580,70)}${line(90,225,580,225)}${line(90,70,90,225)}${line(280,70,280,225)}${line(480,70,480,225)}<g fill="#f8f7f0" stroke="#315f51" stroke-width="2"><rect x="266" y="123" width="28" height="55"/><rect x="466" y="95" width="28" height="40"/><rect x="466" y="162" width="28" height="40"/></g><rect x="60" y="130" width="60" height="42" fill="#f8f7f0"/>${line(65,141,115,141)}${line(75,158,105,158)}${text(125,155,'U')}${text(305,153,'R₁, U₁')}${text(505,120,'R₂, U₂')}${text(505,190,'R₃, U₃')}${text(190,265,'U₁ = U,   U₂ + U₃ = U')}${text(180,43,T('Ideaalinen jännitelähde','Ideal voltage source'))}`;
  if(kind==='flux')b=`${line(70,135,600,135)}${line(70,135,70,40)}${line(70,135,260,55)}${line(260,55,440,55)}${line(440,55,580,120)}${text(22,40,'Φ')}${text(610,142,'t')}${line(70,265,600,265)}${line(70,265,70,165)}${line(70,250,260,250,'#ba744c')}${line(260,220,440,220,'#ba744c')}${line(440,180,580,180,'#ba744c')}${line(70,220,600,220,'#a2afa1')}${text(22,180,'e')}${text(610,272,'t')}${text(125,283,'e < 0')}${text(320,283,'e = 0')}${text(480,283,'e > 0')}${text(300,173,'e = −N dΦ/dt')}`;
  if(kind==='pipe')b=`${text(200,20,T('Suhteelliset amplitudit','Relative amplitude envelopes'),13)}<path d="M90 70H570M90 190H570M90 70V190" stroke="#315f51" stroke-width="5" fill="none"/><path d="M90 130C250 130 350 74 570 74" fill="none" stroke="#ba744c" stroke-width="4"/><path d="M90 74C250 74 440 130 570 130" fill="none" stroke="#6e93a1" stroke-width="4"/><path d="M90 130H570" stroke="#9aab96" stroke-dasharray="5 5" fill="none"/>${text(65,135,'0',13)}${text(45,45,T('Suljettu pää','Closed end'))}${text(480,45,T('Avoin pää','Open end'))}${text(105,225,T('Oranssi: siirtymäamplitudi','Orange: displacement amplitude'))}${text(105,253,T('Sininen: painevaihtelun amplitudi','Blue: pressure-variation amplitude'))}${text(105,283,'L = λ/4, f₁ = v/(4L)')}`;
  if(kind==='pump')b=`<rect x="245" y="90" width="180" height="110" rx="15" fill="#eaf0e1" stroke="#315f51"/>${line(60,145,240,145)}${line(430,145,620,145)}${line(335,275,335,205,'#ba744c')}${text(285,135,T('Pumppu','Pump'),22)}<path d="M240 145L228 139V151Z M620 145L608 139V151Z" fill="#315f51"/><path d="M335 205L329 217H341Z" fill="#ba744c"/>${text(85,115,'Q₂')}${text(480,115,'Q₁')}${text(350,250,'W')}${text(65,190,T('Kylmä ympäristö','Cold surroundings'))}${text(475,190,T('Lämmin tila','Warm space'))}${text(205,55,'Q₁ = Q₂ + W')}`;
  return `<figure class="exam-science-diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 315" role="img" aria-label="${esc(names[kind])}" fill="#244b42"><title>${esc(names[kind])}</title>${b}</svg><figcaption>${esc(names[kind])}. ${T('Alkuperäinen kaaviokuva; ei mittausaineistoa.','Original schematic; not measured exam data.')}</figcaption></figure>`;
 }
 function page(r){return r.page==='exam-topic'?topicQuestionsPage(r):r.page==='exam-analysis'?analysisPage():r.page==='exam-focus'?focusPage(r.n,r.id):r.id?taskPage(r.n,r.id):practicePage(r.n);}
 function goPractice(n){limit=12;const hash='#exam-practice/'+(+n||0);if(location.hash===hash)ctx.rerender();else ctx.navigate(hash);}
 function syncTopicIndex(){
  const index=document.querySelector('.topic-question-index');
  if(!index||topicIndexFrame)return;
  topicIndexFrame=requestAnimationFrame(()=>{
   topicIndexFrame=0;
   if(!index.isConnected){syncTopicIndex();return;}
   const list=index.nextElementSibling;
   const activationLine=parseFloat(getComputedStyle(list.firstElementChild).scrollMarginTop)+8;
   let active=list.firstElementChild;
   for(const question of list.children){
    if(question.getBoundingClientRect().top>activationLine)break;
    active=question;
   }
   const current=index.querySelector('[aria-current]');
   const link=index.querySelector(`[data-exam-scroll="${active.id}"]`);
   if(current===link)return;
   current?.removeAttribute('aria-current');
   link.setAttribute('aria-current','location');
   const bounds=index.getBoundingClientRect(),item=link.getBoundingClientRect();
   if(item.top<bounds.top)index.scrollTop+=item.top-bounds.top-12;
   else if(item.bottom>bounds.bottom)index.scrollTop+=item.bottom-bounds.bottom+12;
  });
 }
 function bind(){
  window.addEventListener('scroll',syncTopicIndex,{passive:true});
  window.addEventListener('resize',syncTopicIndex);
  document.addEventListener('click',event=>{
   const jump=event.target.closest('[data-exam-scroll]');
   if(jump){
    event.preventDefault();
    const target=document.getElementById(jump.dataset.examScroll);
    if(jump.closest('.topic-question-index')){
     target?.focus({preventScroll:true});
     target?.scrollIntoView({block:'start',behavior:'instant'});
     syncTopicIndex();
    }else{
     if(target?.tagName==='DETAILS')target.open=true;
     target?.scrollIntoView({behavior:'smooth'});
    }
    return;
   }
   const b=event.target.closest('[data-exam-action]');if(!b)return;const action=b.dataset.examAction;
   if(action==='kind'){filters.kind=b.dataset.kind;limit=12;ctx.rerender(true);}else if(action==='more'){limit+=12;ctx.rerender(true);}else if(action==='clear'){filters={year:'all',season:'all',kind:'long',concept:'all',status:'all',search:''};limit=12;ctx.rerender(true);}else if(action==='save'){const id=b.dataset.id;records.saved=records.saved.includes(id)?records.saved.filter(x=>x!==id):[...records.saved,id];store();ctx.rerender(true);}else if(action==='review'){if(records.reviews[b.dataset.id]===b.dataset.status)delete records.reviews[b.dataset.id];else records.reviews[b.dataset.id]=b.dataset.status;store();ctx.rerender(true);ctx.toast(T('Oma arvio päivitetty.','Self-assessment updated.'));}else if(action==='reset-choice'){delete records.choices[b.dataset.id];store();ctx.rerender(true);}else if(action==='concept'){event.preventDefault();filters={year:af.year,season:af.season,kind:'long',concept:b.dataset.concept,status:'all',search:''};goPractice(b.dataset.book);}else if(action==='quick'){event.preventDefault();filters={year:af.year,season:af.season,kind:'quick',concept:'all',status:'all',search:''};goPractice(0);}else if(action==='paper'){event.preventDefault();const p=P(b.dataset.paper);filters={year:String(p.year),season:p.season,kind:'long',concept:'all',status:'all',search:''};goPractice(0);}
  });
  document.addEventListener('input',event=>{const el=event.target;if(el.dataset.examDraft){records.drafts[el.dataset.examDraft]=el.value;store();}else if(el.name==='exam-choice'){const form=el.closest('[data-item]');records.choices[form.dataset.item]={...records.choices[form.dataset.item],value:el.value,checked:false};store();form.querySelector('.exam-feedback')?.remove();}});
  document.addEventListener('change',event=>{
   const el=event.target;
   if(el.dataset.examFilter){
    filters[el.dataset.examFilter]=el.value;
    limit=12;
    ctx.rerender(true);
   }else if(el.dataset.analysisFilter){
    const field=el.dataset.analysisFilter;
    const value=field==='book'?+el.value:el.value;
    ctx.navigate(analysisLink({...af,[field]:value}),true);
    document.querySelector(`[data-analysis-filter="${field}"]`)?.focus({preventScroll:true});
   }else if(el.name==='source-reviewed'){
    const form=el.closest('[data-item]');
    records.choices[form.dataset.item]={...records.choices[form.dataset.item],sourceReviewed:el.checked};
    store();
   }
  });
  document.addEventListener('toggle',event=>{const panel=event.target.dataset?.analysisPanel;if(panel)analysisExpanded=event.target.open?unique([...analysisExpanded,panel]):analysisExpanded.filter(id=>id!==panel);const answer=event.target.dataset?.topicAnswer;if(answer)topicAnswers=event.target.open?unique([...topicAnswers,answer]):topicAnswers.filter(id=>id!==answer);const key=event.target.dataset?.examReveal;if(key){records.revealed[key]=event.target.open;store();}},true);
  document.addEventListener('submit',event=>{const form=event.target;if(!form.dataset.examForm)return;event.preventDefault();if(form.dataset.examForm==='filters'){filters.search=String(new FormData(form).get('exam-search')||'');limit=12;ctx.rerender(true);}else if(form.dataset.examForm==='choice'){const raw=new FormData(form).get('exam-choice');if(raw===null)return;const q=bank.tasks.flatMap(q=>q.mcq).find(m=>m.id===form.dataset.item),value=+raw,result=evaluateChoice(q,value);if(!result.valid)return;records.choices[q.id]={...records.choices[q.id],value,checked:true,correct:result.correct,ambiguous:result.ambiguous};store();ctx.rerender(true);document.querySelector(`[data-item="${q.id}"] .exam-feedback`)?.scrollIntoView({block:'nearest'});}});
 }
 function captureView(){return {filters:{...filters},analysis:{...af},limit,analysisExpanded:[...analysisExpanded],topicAnswers:[...topicAnswers]};}
 function restoreView(view){
  if(!view||typeof view!=='object')return;
  if(view.filters)filters={...filters,...view.filters};
  if(view.analysis)af={...af,...view.analysis};
  analysisExpanded=Array.isArray(view.analysisExpanded)?view.analysisExpanded:[];
  topicAnswers=Array.isArray(view.topicAnswers)?view.topicAnswers:[];
  if(Number.isInteger(view.limit)&&view.limit>=12)limit=view.limit;
 }
 function enterRoute(r,{restoring=false}={}){
  if(restoring)return;
  if(r.page==='exam-analysis'&&r.analysis)af={...r.analysis};
  if(r.page==='exam-topic')topicAnswers=[];
 }
 return{enterRoute,topicCoverage,topicQuestions,topicTitle:C,syncTopicIndex,captureView,restoreView,configure,reload,page,analyse,evaluateChoice,matchTask,selectPapers,progress,bookFocus,topicFocus,topicPractice,diagram,resources,noteMatches,KEY};
});
