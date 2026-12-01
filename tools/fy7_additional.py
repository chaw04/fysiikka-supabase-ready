"""Integrate the subsequently supplied FY7 slides without changing topic IDs.

The deck contains 33 pages, including image-only equations. Practice prompts and
uncontextualised source fragments are deliberately excluded from the notes.
"""
from copy import deepcopy

SOURCE = 'FY000777 (1).pdf'

def extend(course, B):
    lessons={s['id'].removeprefix('fy7-'):s for s in course['lessons']}
    def section(short, fi, en, body_fi, body_en, tex=''):
        lessons[short]['sections'].append(dict(title=B(fi,en),body=B(body_fi,body_en),formula=r'\['+tex+r'\]' if tex else ''))
    def card(id,fi,en,tex,symbols,fi_conditions,en_conditions,pages):
        return dict(id='fy7-'+id,title=B(fi,en),tex=tex,
            symbols=[dict(symbol=s,meaning=B(a,b),unit=u) for s,a,b,u in symbols],
            conditions=B(fi_conditions,en_conditions),document=SOURCE,pages=pages,extension=False,derivation=False)

    cards={}
    cards['lorentz']=card('lorentz','Lorentzin voima','Lorentz force',r'\vec F=q\vec E+q\vec v\times\vec B',[
        ('q','Etumerkillinen varaus, elektronille −e','Signed charge, −e for an electron','C'),
        (r'\vec E','Sähkökenttä','Electric field','V/m'),(r'\vec v','Nopeusvektori','Velocity vector','m/s'),(r'\vec B','Magneettivuon tiheys','Magnetic flux density','T')],
        'Sähkömagneettisten voimien vektorisumma. q on etumerkillinen; aiemman magneettisen suuruuskaavan Q on itseisarvo. Magneettinen osa ei tee työtä, sähköinen voi tehdä. Yhtälö ei sisällä esimerkiksi painoa.',
        'Vector sum of electromagnetic forces. q is signed; Q in the earlier magnetic magnitude equation is positive. The magnetic part does no work; the electric part can. Other forces such as weight are not included.','4')
    cards['mass-charge']=card('mass-charge','Massaspektrometrin massa–varaussuhde','Spectrometer mass-to-charge ratio',
        r'v=\frac{E}{B_1},\quad r=\frac mQ\frac v{B_2},\quad \frac mQ=\frac{rB_2}{v}=\frac{rB_1B_2}{E}',[
        ('B_1','Nopeusvalitsimen kenttä','Selector field','T'),('B_2','Analyysialueen kenttä','Analyser field','T'),('Q','Varauksen itseisarvo','Charge magnitude','C'),('r','Analyysiradan säde','Analyser radius','m'),('m/Q','Massa–varaussuhde','Mass-to-charge ratio','kg/C')],
        'Kohtisuorat kentät ja vastakkaiset valitsimen voimat; klassinen ympyrärata analyysialueella. B₁ ja B₂ voivat erota. Lopulliset m/Q-muodot on ratkaistu diojen yhtälöistä. Puoliympyrän osumaväli on halkaisija 2r.',
        'Perpendicular fields and opposing selector forces; a classical analyser circle. B₁ and B₂ may differ. Final m/Q forms rearrange the printed equations. A semicircle’s endpoint separation is diameter 2r.','1–4')
    cards['motional-angle']=card('motional-angle','Liikeinduktion kulma ja projektio','Motional-emf angle and projection',
        r'|e|=l_\perp vB=lvB\sin\alpha',[
        ('l','Sauvan pituus','Rod length','m'),(r'l_\perp','Sauvan kohtisuora projektio tässä geometriassa','Perpendicular rod projection in this geometry','m'),
        (r'\alpha','Sauvan ja B:n kulma, kun v on molempia vastaan kohtisuora','Rod-to-B angle when v is perpendicular to both','°')],
        'Ylemmässä diakuvassa v⊥B ja v⊥sauva. Alemmassa sauva⊥v,B ja α on v:n ja B:n kulma, jolloin B_perp=B sinα. Yksi määrittelemätön kulma ei riitä mielivaltaiseen kolmiulotteiseen asetelmaan.',
        'The upper diagram has v⊥B and v⊥rod. In the lower diagram rod⊥v,B and α is v-to-B, so B_perp=B sinα. One unspecified angle cannot describe arbitrary three-dimensional geometry.','11')
    cards['faraday-fixed']=card('faraday-fixed','Muuttuva homogeeninen kenttä','Changing uniform field',r'e=-NA\frac{\mathrm dB}{\mathrm dt}\quad(\alpha=0)',[
        ('N,A','Kierrosmäärä ja yhden kierroksen vakioala','Turns and fixed single-turn area','1; m²'),('B','Kentän komponentti valitun normaalin suunnassa','Field component along the chosen normal','T')],
        'Paikallaan oleva käämi: ala ja asento säilyvät, kenttä on homogeeninen ja normaalin suuntainen. Jos ala tai asento muuttuu, derivoidaan koko vuo. Vinossa kentässä käytetään normaalikomponenttia.',
        'Stationary coil, fixed area and orientation, uniform normal field. Changing area or orientation requires differentiating the full flux. An oblique field requires its normal component.','16')
    cards['flux-linkage']=card('flux-linkage','Vuo ja vuokytkentä','Flux and flux linkage',
        r'\Phi=AB\cos\theta,\quad\Psi=N\Phi=NAB\cos\theta,\quad e=-\frac{\mathrm d\Psi}{\mathrm dt}',[
        (r'\Phi','Yhden kierroksen etumerkillinen vuo','Signed single-turn flux','Wb'),(r'\Psi','Kaikkien kierrosten vuokytkentä NΦ','All-turn flux linkage NΦ','Wb'),
        (r'\theta','Pintanormaalin ja B:n kulma, aiempien diojen α','Normal-to-B angle, α in earlier slides','°')],
        'Diojen 31–32 kuvan Φ_B=NAB cosθ sisältää jo N:n: se on vuokytkentä, jota merkitään täällä Ψ:llä. Sen derivaattaa ei kerrota uudelleen N:llä. Tavallinen Φ tarkoittaa yhden kierroksen vuota. Jokaisessa kierroksessa oletetaan sama vuo.',
        'The image’s Φ_B=NAB cosθ on slides31–32 already includes N: it is flux linkage, written Ψ here. Do not multiply its derivative by N again. Ordinary Φ means single-turn flux; all turns are assumed to link the same flux.','31–32')
    cards['efficiency']=card('efficiency','Muuntajan hyötysuhde','Transformer efficiency',
        r'\eta=\frac{P_{\mathrm{tuotto}}}{P_{\mathrm{otto}}},\qquad P_h=P_{\mathrm{otto}}-P_{\mathrm{tuotto}}',[
        (r'\eta','Hyötysuhde; prosentteina kerrotaan sadalla','Efficiency; multiply by100 for percent','1'),
        (r'P_{\mathrm{tuotto}}','Kuormalle annettu pätöteho','Real output power delivered to the load','W'),(r'P_{\mathrm{otto}}','Ensiön ottama pätöteho','Real input power drawn by the primary','W')],
        'Hyötysuhde vertaa lähtö- ja tulotehoja, ei jännitteitä. Häviöteho on energiataseesta johdettu erotus. Käytä pätötehoja; yleisen AC-kuorman UI tarvitsee tehokertoimen.',
        'Efficiency compares output and input power, not voltages. Loss power follows from energy balance. Use real powers; UI requires a power factor for a general ac load.','24')
    cards['relative-index']=card('relative-index','Rajapinnan taittosuhde','Relative refractive index',
        r'n_{12}=\frac{n_2}{n_1},\qquad n_1\sin\alpha_1=n_2\sin\alpha_2',[
        ('n_{12}','Taittosuhde aineesta1 aineeseen2','Relative index from medium1 to medium2','1'),('n_1,n_2','Aineiden taitekertoimet samalle taajuudelle','Indices at the same frequency','1'),
        (r'\alpha_1,\alpha_2','Normaalista mitatut kulmat','Angles measured from the normal','°')],
        'n₁₂ ei ole sama kuin n₂, ellei n₁=1. Käänteisessä suunnassa suhde kääntyy. Normaalitulossa vältetään sinisuhteen 0/0 käyttämällä Snellin kertolaskumuotoa.',
        'n₁₂ differs from n₂ unless n₁=1. Reversing direction inverts the ratio. At normal incidence use multiplicative Snell form to avoid a0/0 sine ratio.','28–29')

    primary={'electric-work':'2','selector':'3','motional':'10–14','faraday-average':'15–16','faraday':'15–16',
        'generator':'18–21,31–32','rms':'23','resistor-power':'22–23','transformer':'24','index':'28–29','snell':'27–29','critical':'30'}
    for s in course['lessons']:
        for f in s['formulaCards']:
            key=f['id'].removeprefix('fy7-')
            if key in primary:
                f['additionalSources']=[dict(document=f['document'],pages=f['pages'])]
                f.update(document=SOURCE,pages=primary[key],extension=False)
            if key=='selector':
                f['tex']=r'QE=QvB_1\quad\Longrightarrow\quad v=\frac{E}{B_1}'
                f['symbols']=[dict(symbol=x,meaning=B(fi,en),unit=u) for x,fi,en,u in [
                    ('E','Valitsimen sähkökenttä','Selector electric field','V/m'),('B_1','Valitsimen magneettikenttä','Selector magnetic field','T'),('v','Suoraan läpäisevä vauhti','Undeflected transmitted speed','m/s')]]
            if key=='electric-work':
                f['tex']=r'W=QU=\Delta E_k,\quad QU=\frac12mv^2,\quad v=\sqrt{\frac{2QU}{m}}\quad(v_0\approx0)'
            if key=='motional':
                f['tex']=r'e=lvB,\qquad i=\frac eR'
                f['symbols']=[dict(symbol=x,meaning=B(fi,en),unit=u) for x,fi,en,u in [
                    ('e','Induktiojännitteen itseisarvo','Emf magnitude','V'),('l','Kentässä olevan sauvan pituus','Rod length inside the field','m'),
                    ('v','Sauvan vauhti','Rod speed','m/s'),('i','Indusoituneen virran itseisarvo','Induced-current magnitude','A'),('R','Piirin kokonaisresistanssi','Total circuit resistance','Ω')]]
            if key=='index':
                f['conditions']=B('Dian c_aine on tässä v. Aallonpituussuhde on taajuuden säilymisestä johdettu täydennys. Taitekerroin voi riippua aallonpituudesta.',
                    'The slide c_aine is v here. The wavelength ratio supplements the printed index definition through frequency continuity. Index can depend on wavelength.')
            if key in ('ac','flux'):
                f.setdefault('additionalSources',[]).append(dict(document=SOURCE,pages='21–23' if key=='ac' else '18–20,31–32'))
    for short,keys in {'magnetic-force':['lorentz'],'selectors':['lorentz','mass-charge'],'motional-emf':['motional-angle'],
        'faraday':['faraday-fixed','flux-linkage'],'generator':['flux-linkage'],'transformer':['efficiency'],'reflection-refraction':['relative-index']}.items():
        lessons[short]['formulaCards'].extend(deepcopy(cards[k]) for k in keys)

    section('magnetic-force','Lorentzin voima ja varauksen merkki','Lorentz force and charge sign',
        'Lisädia yhdistää sähköisen ja magneettisen voiman. Siinä q on etumerkillinen, elektronille−e. Aiempi skalaarinen Q oli itseisarvo. Nopeusvalitsimessa voimat voivat kumota toisensa, vaikka kumpikaan ei ole nolla. Sähköinen osa voi muuttaa liike-energiaa; magneettinen osa muuttaa pelkän B:n tapauksessa liikkeen suuntaa.',
        'The additional slide combines electric and magnetic forces. Its q is signed,−e for an electron, unlike earlier magnitude Q. In a selector the contributions can cancel without either being zero. The electric part can change kinetic energy; a magnetic field alone redirects motion.',r'\vec F=q\vec E+q\vec v\times\vec B')
    section('selectors','Massaspektrometrin kolme vaihetta','Three stages of a mass spectrometer',
        'Ionilähde ja kiihdytysjännite U antavat ioneille liike-energiaa. Sen jälkeen ristikkäiset E ja B₁ valitsevat vauhdin; erillinen B₂ kaartaa ionit ilmaisimelle. Alkuperäinen kiihdytysvauhti riippuu m/Q:sta, mutta valitsimen läpäiseville v=E/B₁. Kaikki lähteestä lähteneet ionit eivät siis välttämättä pääse ilmaisimelle. B₁ ja B₂ pidetään laskussa erillisinä.',
        'The ion source and accelerating voltage U supply kinetic energy. Crossed E and B₁ then select speed; a separate B₂ bends ions towards a detector. Acceleration speed depends on m/Q, but transmitted ions satisfy v=E/B₁. Not every source ion necessarily reaches the detector. Keep B₁ and B₂ distinct.',r'\frac mQ=\frac{rB_2}{v}=\frac{rB_1B_2}{E}')
    section('motional-emf','Elektronivaje ja voimien tasapaino','Electron deficit and force balance',
        'Kun v on oikealle ja B paperin sisään, elektronien magneettinen voima on alas. Alapää saa elektroniylimäärän ja yläpää elektronivajeen. Protonit eivät virtaa metallisauvan yläpäähän: positiiviset ionit kuuluvat hilarakenteeseen. Sisäinen E osoittaa alas, joten elektronin sähköinen F_s on ylös ja tasapainottaa alaspäin suuntautuvan F_m:n avoimessa sauvassa.',
        'With v right and B into the page, electrons feel downward magnetic force. The bottom gains electrons and the top has a deficit. Protons do not flow upwards: positive ions belong to the metal lattice. Internal E points down, giving electrons upward electric F_s that balances downward F_m in an open rod.')
    section('motional-emf','Kaksi eri sinikulmaa','Two different sine angles',
        'Ylemmässä diakuvassa v on kohtisuorassa sauvaa ja B:tä vastaan, ja α on sauvan ja B:n kulma. Alemmassa sauva on kohtisuorassa v:tä ja B:tä vastaan, ja α on v:n ja B:n kulma. Mielivaltaisessa kolmiulotteisessa tilanteessa tarkastellaan v×B:n sauvan suuntaista komponenttia. Määrittelemätön kulma ei riitä.',
        'In the upper slide diagram v is perpendicular to rod and B, with α measured between rod and B. In the lower, the rod is perpendicular to v and B, with α between v and B. In arbitrary3D geometry use the component of v×B along the rod; an unspecified angle is insufficient.')
    section('faraday','Vuokytkentä ja rajattu erikoiskaava','Flux linkage and a restricted special case',
        'Dian−NA dB/dt olettaa vakion pinta-alan ja asennon sekä homogeenisen normaalikentän. Sitä ei sovelleta asennon muuttumiseen korvaamalla koko vuon derivaattaa. Toisen kuvan Φ_B=NAB cosθ sisältää jo N:n ja on siis vuokytkentä, täällä Ψ. Sen derivaatassa ei tarvita toista N-kerrointa. Tavallinen Φ tarkoittaa yhden kierroksen vuota.',
        'The slide’s−NA dB/dt assumes fixed area and orientation with uniform normal B. It cannot replace the full flux derivative when orientation changes. Another image’s Φ_B=NAB cosθ already includes N: it is flux linkage, called Ψ here. Do not multiply its derivative by N again. Ordinary Φ means single-turn flux.',
        r'e=-N\frac{\mathrm d\Phi}{\mathrm dt}=-\frac{\mathrm d\Psi}{\mathrm dt},\qquad\Psi=N\Phi')
    section('generator','Kierrostaajuus ja merkintätavat','Rotation rate and notation',
        'Lisädioissa e=e₀sinωt=e₀sin(2πft) ja e₀=NABω. Kuvan θ on sama normaalikulma kuin tekstin α. Yhden napaparin mallissa sähköinen taajuus f on mekaaninen kierrostaajuus n. Moninapainen generaattori tarvitsee napaparikertoimen. Kuvaan N-kertaiseksi merkitty Φ_B on vuokytkentä, ei yhden kierroksen vuo.',
        'The slides use e=e₀sinωt=e₀sin(2πft) and e₀=NABω. Image θ is the same normal angle as α in the notes. For one pole pair, electrical f equals mechanical revolution rate n. Multipole generators need the pole-pair factor. Image Φ_B already multiplied by N is flux linkage, not single-turn flux.')
    section('transformer','Hyötysuhde on tehojen suhde','Efficiency is a power ratio',
        'Dianη=P_tuotto/P_otto vertaa pätötehoja, ei jännitteitä. Jos kuormalle annetaan46W ja hyötysuhde on92%, ensiö ottaa50W ja häviöksi jää4W. Jännitesuhde voi samanaikaisesti olla kymmenesosa. Kuparin resistanssi, sydämen hystereesi ja pyörrevirrat selittävät osan todellisen laitteen häviöistä.',
        'The slide’sη=P_output/P_input compares real powers rather than voltages. Delivering46W at92% efficiency requires50W input and leaves4W loss. Voltage ratio could simultaneously be one tenth. Copper resistance, core hysteresis and eddy currents account for real losses.',
        r'P_{\mathrm{otto}}=\frac{46\,\mathrm W}{0.92}=50\,\mathrm W,\qquad P_h=50-46=4\,\mathrm W')
    section('transmission','Vesivoimalan energiapolku','Hydropower energy conversion',
        'Veden gravitaatiopotentiaalienergia pienenee sen virratessa ylemmästä altaasta alemmas. Virtaus pyörittää turbiinia ja turbiini generaattoria. Generaattori muuntaa mekaanista energiaa sähköenergiaksi; muuntaja nostaa jännitettä siirtoa varten luomatta lisää energiaa. Verkkoon saatava teho on häviöiden vuoksi pienempi kuin vedestä otettava teho.',
        'Water loses gravitational potential energy as it flows from an upper reservoir. Flow drives a turbine and generator. The generator converts mechanical energy into electrical energy; a transformer raises voltage for transmission without creating extra energy. Losses reduce grid output below the extracted water power.')
    section('reflection-refraction','Optisesti tiheä ja taittosuhde','Optically denser media and relative index',
        'Diojen optisesti tiheä tarkoittaa tässä suurempaa taitekerrointa n, ei suurempaa massatiheyttä tai painoa. Se ei yksin kerro absorboitumisen määrää. Taittosuhde n₁₂=n₂/n₁ riippuu molemmista aineista. Normaalitulossa suunta ei käänny, vaikka nopeus muuttuu. Snellin kertolaskumuoto välttää tällöin sinisuhteen0/0-ongelman.',
        'Here “optically denser” means higher refractive index n, not greater mass density or weight. Index alone does not specify absorption. Relative index n₁₂=n₂/n₁ depends on both media. Normal incidence stays straight despite a speed change; multiplicative Snell form avoids a0/0 sine ratio.')

    refs={'rates':'15–16','flux':'18–20,31–32','magnetic-force':'4','electric-motion':'2','selectors':'1–4',
        'motional-emf':'10–14','faraday':'14–16,31–32','lenz':'5–9','generator':'18–21,31–32',
        'ac':'21–23','transformer':'24','transmission':'23–25','eddy-currents':'17','reflection-refraction':'26–29','total-reflection':'30','interference':'33'}
    for short,pages in refs.items():
        lessons[short]['explanationSources'].append(dict(document=SOURCE,pages=pages))
        for f in course['figures']:
            if f['id'] in lessons[short]['figureIds']:
                f['sources'].append(dict(document=SOURCE,pages=pages))
    new_figures=[
        ('selectors','mass-spectrometer','Massaspektrometrin kolme vaihetta','Three stages of a mass spectrometer','B₁ kuuluu valitsimeen ja B₂ analyysiin; samalla vauhdilla säde mittaa m/Q:ta.','B₁ belongs to selection and B₂ to analysis; at equal speed radius measures m/Q.','1–4'),
        ('motional-emf','rod-charge','Liikkuvan sauvan varauksenerottuminen','Charge separation in a moving rod','Yläpään positiivisuus on elektronivajetta, ei liikkuvien protonien kasa.','Positive top charge is an electron deficit, not a pile of mobile protons.','10–11'),
        ('lenz','lenz-magnet','Magneetti lähestyy ja loittonee','A magnet approaches and recedes','Indusoitunut kenttä vastustaa vuon muutosta, ei aina ulkoista kenttää.','Induced B opposes flux change, not always external B.','5–7'),
        ('transmission','hydropower','Vedestä sähköverkkoon','From water to the power grid','Generaattori muuntaa energiaa ja muuntaja sovittaa jännitettä.','The generator converts energy; the transformer adjusts voltage.','25')]
    for short,kind,fi,en,rfi,ren,pages in new_figures:
        s=lessons[short];fid=s['id']+'-'+kind;s['figureIds'].append(fid)
        course['figures'].append(dict(id=fid,kind=kind,title=B(fi,en),lead=B(rfi,ren),readings=[B(rfi,ren)],
            caution=B('Alkuperäinen periaatekuva, ei mittakaavassa. Nuolet ilmaisevat suuntia ja energian muuntumista, eivät mittausdataa.',
                'Original schematic, not to scale. Arrows show directions and energy conversion rather than measured data.'),sources=[dict(document=SOURCE,pages=pages)]))
    lessons['selectors']['example']['steps'].append(dict(text=B('Säde ja valittu vauhti antavat protonin massa–varaussuhteen.','Radius and selected speed recover the proton mass-to-charge ratio.'),formula=r'\[m/Q=rB_2/v\approx1.04\times10^{-8}\,\mathrm{kg/C}\]'))
    course['version']=2;course['sourceFiles'].append(SOURCE)
    course['credits']['changes']=B(
        'Oppikirjan83sivua ja kolmen dia-aineiston79sivua on tarkastettu, myös kuvamuotoiset kaavat. Lisäaineisto FY000777 (1).pdf syventää massaspektrometriä, induktiota, generaattoria, muuntajaa ja optiikkaa.37kaksikielisessä aiheessa on50kaavakorttia ja42alkuperäistä SVG-kuvaa. Diojen merkinnät, käyttöehdot ja sivuviitteet ovat ensisijaisia. Lähteiden virheellisiä yksinkertaistuksia on korjattu; oppikirjan lisätieto on merkitty. Harjoituspankkeja ei ole lisätty.',
        'All83textbook pages and79pages across three slide files were reviewed, including image-only equations. FY000777 (1).pdf deepens spectrometry, induction, generators, transformers and optics.37bilingual topics contain50formula cards and42original SVG figures. Slide notation, conditions and page references are explicit. Source oversimplifications are corrected and textbook enrichment is labelled. Exercise banks are not included.')
    course['equationGuide']=B(
        'Skalaarinen Q tarkoittaa varauksen itseisarvoa; Lorentzin vektorikaavan q on etumerkillinen. B₁ on valitsimen ja B₂ analyysin kenttä. Lisädiojen Φ_B=NAB cosθ on vuokytkentä, täällä Ψ=NΦ, jotta N ei tule kahdesti. Kaavakortit määrittelevät tunnukset ja yksiköt.',
        'Scalar Q is charge magnitude; q in the Lorentz vector equation is signed. B₁ is the selector field and B₂ the analyser field. The additional slides’ Φ_B=NAB cosθ is flux linkage, written Ψ=NΦ here to prevent double-counting N. Cards define symbols and units.')
    assert len(course['lessons'])==37 and len(course['figures'])==42
    assert len({f['id'] for s in course['lessons'] for f in s['formulaCards']})==50
    return course
