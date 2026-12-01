(function(){
  'use strict';
  function draw(id,t){
    const text=(x,y,s)=>`<text x="${x}" y="${y}" font-size="14" font-family="system-ui,sans-serif" fill="#203b33">${s}</text>`;
    const line=(d,color='#254d42',width=2)=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
    let graphic,caption;
    if(id==='signed-area'){
      graphic=`<path d="M54 88v55l126-55Z" fill="#ebcdbd"/><path d="M180 88l126-55v55Z" fill="#c7ded2"/>`+line('M54 18V151 M47 88H330')+line('M54 143L306 33','#266e59',3)+text(7,18,'v (m/s)')+text(335,94,'t (s)')+text(26,38,'+2')+text(25,148,'−2')+text(40,87,'0')+text(175,108,'2')+text(302,108,'4')+text(68,111,'−2 m')+text(251,76,'+2 m');
      caption=t('Nopeus kasvaa tasaisesti. Ensin kappale kulkee 2 m miinussuuntaan ja sitten 2 m takaisin. Siirtymä on nolla ja matka 4 m.','Velocity rises steadily. The object travels 2 m in the negative direction, then 2 m back. Its displacement is zero and its distance travelled is 4 m.');
    } else if(id==='phase-map'){
      graphic=`<path d="M38 16H177L140 106Q85 132 38 146Z" fill="#e9d9c3"/><path d="M177 16H284V40Q227 94 140 106Z" fill="#d4e7e7"/>`+line('M38 13V148H340')+line('M38 146Q90 135 140 106L177 16 M140 106Q227 94 284 40','#336e5a',3)+`<circle cx="140" cy="106" r="4" fill="#a24831"/><circle cx="284" cy="40" r="4" fill="#a24831"/>`+text(19,18,'p')+text(345,152,'T')+text(58,62,t('kiinteä','solid'))+text(182,47,t('neste','liquid'))+text(244,123,t('kaasu','gas'))+text(147,126,'①')+text(292,40,'②');
      caption=t('Kaavio on periaatekuva aineelle, jonka sulamiskäyrä nousee oikealle. ① Kolmoispisteessä kolme rajakäyrää kohtaa. ② Kriittisessä pisteessä nesteen ja höyryn välinen ero häviää.','Schematic for a substance whose melting curve slopes to the right. ① Three boundaries meet at the triple point. ② At the critical point, liquid and vapour become indistinguishable.');
    } else if(id==='meter-circuit'){
      graphic=line('M60 74H110 M146 74H217 M260 74H310V137H65V98 M65 74V87 M48 87H81 M55 98H75 M196 74V31H218 M254 31H278V74')+`<circle cx="128" cy="74" r="18" fill="white" stroke="#254d42" stroke-width="2"/><circle cx="236" cy="31" r="18" fill="white" stroke="#254d42" stroke-width="2"/><rect x="217" y="65" width="43" height="18" fill="#d7e5d6" stroke="#254d42" stroke-width="2"/>`+text(122,79,'A')+text(231,36,'V')+text(233,111,'R')+text(31,87,'+');
      caption=t('Ampeerimittari A on sarjassa vastuksen R kanssa. Volttimittarin V johdot ovat vastuksen eri päissä. Ihanteellisen volttimittarin läpi ei kulje virtaa.','Ammeter A is in series with resistor R. Voltmeter V connects to the two ends of the resistor. No current flows through an ideal voltmeter.');
    } else return '';
    return `<figure class="brief-diagram"><svg viewBox="0 0 380 165" role="img" aria-label="${caption}">${graphic}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  window.BriefDiagrams={draw};
})();
