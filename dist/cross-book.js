/* Independent revision reader with progress saved by topic. */
(function () {
  'use strict';
  let ctx, groups, notes, aliases;

  function configure(options) {
    ctx = options;
    groups = options.guide?.groups || [];
    notes = groups.flatMap(group => group.notes);
    aliases = options.guide?.aliases || {};
  }
  const title = () => ctx.t('Fysiikan kertauskirja', 'Physics revision guide');
  const label = pair => ctx.e(ctx.l(pair));
  const route = id => '#cross-revision/' + id;
  const isDone = note => ctx.completed().includes(note.id);
  const activeNote = id => notes.find(note => note.id === (aliases[id] || id)) || notes[0];

  function progress() {
    const done = notes.filter(isDone).length;
    return ctx.t(`${done} / ${notes.length} aihetta kerrattu`, `${done} / ${notes.length} topics revised`);
  }
  function tile() {
    const {t,I} = ctx;
    return `<article class="book-card"><a class="book-link" href="#cross-revision">
      <div class="book-art brief-cover"><div class="cover-number">${t('YO-KERTAUS','EXAM REVISION')}</div><div class="cover-word">${t('Ydinasiat.','Essentials.')}</div></div>
      <div class="book-content"><div class="book-title"><h3>${title()}</h3><span class="arrow-circle">${I('arrow')}</span></div><p class="book-description">${t('YO-kokeen keskeiset ilmiöt, niiden selitykset ja kuvaajat.','The physics behind the equations, graphs and observations in the exam.')}</p><div class="book-foot">${progress()}</div></div></a></article>`;
  }
  function topicLink(note, current) {
    return `<a href="${route(note.id)}" ${current.id===note.id?'aria-current="page"':''}>${label(note.title)}${isDone(note)?ctx.I('check'):''}</a>`;
  }
  function illustration(note) {
    if (note.image) {
      const caption=label(note.caption);
      return `<figure class="brief-diagram"><img src="assets/${ctx.e(note.image)}.svg" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
    }
    if (!note.figure) return '';
    const figure = window.BriefDiagrams.draw(note.figure,ctx.t) || window.ConceptFigures.draw(note.figure,ctx.t) || window.CrossFigures.render(note.figure,ctx.lang());
    if (!figure) return '';
    return `<details open class="brief-illustration" data-cross-details="diagram"><summary>${ctx.I('graph')}${ctx.t('Katso havainnollistus','Explore the diagram')}</summary>${figure}</details>`;
  }
  function page(id) {
    const {t,I} = ctx;
    const note = activeNote(id);
    const back = `<a class="brief-back" href="#library">${I('back')}${t('Takaisin kirjastoon','Back to library')}</a>`;
    if (!note) return `<main id="main" tabindex="-1" class="page-width brief-page">${back}<h1>${title()}</h1><p>${t('Päivitä sivu ladataksesi kertausmuistiinpanot.','Refresh the page to load the revision notes.')}</p></main>`;
    const group = groups.find(group=>group.notes.includes(note));
    const index = notes.indexOf(note), previous = notes[index-1], next = notes[index+1];
    return `<main id="main" tabindex="-1" class="page-width brief-page">${back}
      <header class="brief-mast"><div><p class="eyebrow">${t('YO-KERTAUS','EXAM REVISION')}</p><h1>${title()}</h1></div><span>${progress()}</span></header>
      <div class="brief-layout"><nav class="brief-contents" aria-label="${t('Sisällys','Contents')}"><h2>${t('Sisällys','Contents')}</h2>
      ${groups.map((section,i)=>`<details class="brief-group" data-cross-details="group-${i}" ${section===group?'open':''}><summary>${label(section.title)} <small>${section.notes.length}</small></summary>${section.notes.map(item=>topicLink(item,note)).join('')}</details>`).join('')}</nav>
      <div class="brief-select"><label for="brief-topic">${t('Valitse aihe','Choose a topic')}</label><select id="brief-topic">${groups.map(section=>`<optgroup label="${label(section.title)}">${section.notes.map(item=>`<option value="${item.id}" ${item===note?'selected':''}>${label(item.title)}</option>`).join('')}</optgroup>`).join('')}</select></div>
      <article class="brief-leaf"><header><div class="brief-meta"><span>${label(group.title)}</span><span>${index+1} / ${notes.length}</span></div><h2>${label(note.title)}</h2><p class="brief-lead">${label(note.lead)}</p></header><p>${label(note.body)}</p>
      <div class="brief-equation"><div class="formula-block">${ctx.e('\\['+note.tex+'\\]')}</div><p>${label(note.reading)}</p></div>
      ${illustration(note)}
      ${note.sections.map(part=>`<section class="brief-depth"><h3>${label(part.title)}</h3><p>${label(part.body)}</p></section>`).join('')}
      <aside class="brief-insight"><h3>${t('Kokeessa','In an exam answer')}</h3><p>${label(note.insight)}</p></aside>
      <button class="btn secondary small" data-action="cross-complete" data-id="${note.id}" aria-pressed="${isDone(note)}">${I(isDone(note)?'check':'circle')}${isDone(note)?t('Kerrattu','Revised'):t('Merkitse kerratuksi','Mark as revised')}</button>
      <nav class="brief-pager" aria-label="${t('Selaa aiheita','Browse topics')}">${previous?`<a href="${route(previous.id)}"><small>← ${t('Edellinen','Previous')}</small>${label(previous.title)}</a>`:''}${next?`<a class="brief-next" href="${route(next.id)}"><small>${t('Seuraava','Next')} →</small>${label(next.title)}</a>`:''}</nav></article></div></main>`;
  }
  window.FysiikkaCross={configure,tile,page,title:id=>id && activeNote(id)?ctx.l(activeNote(id).title):title()};
})();
