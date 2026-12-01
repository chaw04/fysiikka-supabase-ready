"""Build the reviewed bilingual FY8 course. Slides determine notation.

The textbook supplies explanations and adapted worked examples. Its exercise
banks are deliberately excluded. Textbook-only equations carry an explicit label.
"""
from copy import deepcopy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOOK = 'FY8 OPPIKIRJATEKSTI 2021.pdf'
SLIDES = 'FY8 luento 1-1.pptx.pptx.pdf'
SUMMARY = '8.pdf'

def B(fi, en):
    return dict(fi=fi, en=en)

def S(fi, en, body_fi, body_en, tex=''):
    return dict(title=B(fi,en),body=B(body_fi,body_en),formula=r'\['+tex+r'\]' if tex else '')

FORMULAS = {}
def F(id, fi, en, tex, symbols, fi_condition, en_condition, pages, document=SLIDES):
    FORMULAS[id]=dict(id='fy8-'+id,title=B(fi,en),tex=tex,
        symbols=[dict(symbol=s,meaning=B(a,b),unit=u) for s,a,b,u in symbols],
        conditions=B(fi_condition,en_condition),document=document,pages=pages,extension=document==BOOK)

F('intensity','Intensiteetti','Intensity',r'I=\frac{P}{A}=\frac{\Delta E}{A\Delta t}',
 [('I','Intensiteetti','Intensity','W/m²'),('P','Pinnan läpäisevä säteilyteho','Radiant power crossing the area','W'),('A','Tarkasteltava pinta-ala','Area considered','m²'),(r'\Delta E,\Delta t','Siirtynyt energia ja aikaväli','Transferred energy and elapsed time','J; s')],
 'Tasainen keskimääräinen energiavirta valitun pinnan läpi. Spektrinen intensiteetti kertoo lisäksi, miten tämä jakautuu aallonpituuksille tai taajuuksille.',
 'Average energy flow through the specified surface. Spectral intensity additionally describes how this is distributed across wavelength or frequency.','4')
F('photon','Fotonin energia','Photon energy',r'E=hf=\frac{hc}{\lambda},\qquad c=f\lambda',
 [('E','Yhden fotonin energia','Energy of one photon','J or eV'),('h','Planckin vakio','Planck constant','J·s'),('f','Taajuus','Frequency','Hz'),(r'\lambda','Aallonpituus tyhjiössä','Vacuum wavelength','m'),('c','Valonnopeus tyhjiössä','Vacuum speed of light','m/s')],
 'λ on tässä tyhjiöaallonpituus. Fotonin energia riippuu taajuudesta; säteen kokonaisenergia riippuu myös fotonien lukumäärästä.',
 'Here λ is vacuum wavelength. Photon energy depends on frequency; total beam energy also depends on the number of photons.','10–11')
F('ev','Elektronivoltti','Electronvolt',r'1\,\mathrm{eV}=1.602176634\times10^{-19}\,\mathrm J,\qquad E=eU',
 [('e','Alkeisvarauksen suuruus','Elementary-charge magnitude','C'),('U','Kiihdyttävä jännite-ero','Accelerating potential difference','V'),('E','Varauksen e saama energia','Energy gained by charge e','J')],
 'eV on energian yksikkö, ei jännite. E=eU antaa itseisarvon, kun alkeisvaraus kulkee kiihdyttävän jännitteen U läpi.',
 'An eV is an energy unit, not a voltage. E=eU gives the energy magnitude for elementary charge accelerated through voltage U.','14,26')
F('photon-count','Fotonien lukumäärä','Number of photons',r'N=\frac{E_{\mathrm{yht}}}{hf}=\frac{Pt}{hf}',
 [('N','Fotonien lukumäärä','Number of photons','1'),(r'E_{\mathrm{yht}}','Säteilyn kokonaisenergia','Total radiant energy','J'),('P,t','Säteilyteho ja aika','Radiant power and time','W; s'),('hf','Yhden fotonin energia','One-photon energy','J')],
 'Monokromaattinen säteily ja vakio teho. Lämmitysesimerkissä oletetaan kaiken säteilyenergian absorboituvan veteen.',
 'Monochromatic radiation and constant power. The heating example assumes all radiant energy is absorbed by the water.','12–13',BOOK)
F('wien','Wienin siirtymälaki','Wien displacement law',r'\lambda_{\max}T=b,\qquad b\approx2.898\times10^{-3}\,\mathrm{m\,K}',
 [(r'\lambda_{\max}','Aallonpituusspektrin huipun paikka','Peak of the wavelength spectrum','m'),('T','Absoluuttinen lämpötila','Absolute temperature','K'),('b','Wienin vakio','Wien constant','m·K')],
 'Oppikirjan sivun 98 laskusovelluksesta otettu täydennys. Koskee mustan kappaleen aallonpituutta kohti esitettyä spektriä. Ei sekoiteta taajuusspektrin huippuun.',
 'Supplement from the textbook application on p.98. Applies to a blackbody spectrum expressed per wavelength. Do not interchange its peak with a frequency-spectrum peak.','98',BOOK)
F('photoelectric','Einsteinin valosähköyhtälö','Einstein photoelectric equation',r'hf=W_0+E_k^{\max},\qquad E_k^{\max}=hf-W_0',
 [('hf','Saapuvan fotonin energia','Incident photon energy','J or eV'),('W_0','Metallin irrotustyö','Metal work function','J or eV'),(r'E_k^{\max}','Irronneen elektronin suurin liike-energia','Maximum emitted-electron kinetic energy','J or eV')],
 'Yhden fotonin pintaemissio, kun hf≥W₀. Kaikki irtoavat elektronit eivät saavuta maksimienergiaa. Alle kynnyksen ei synny tämän mallin fotoelektroneja.',
 'Single-photon surface emission with hf≥W₀. Not every emitted electron reaches the maximum energy. Below threshold this model emits no photoelectrons.','19–23')
F('threshold','Rajataajuus ja rajaaallonpituus','Threshold frequency and wavelength',r'f_0=\frac{W_0}{h},\qquad \lambda_0=\frac{hc}{W_0}',
 [('f_0','Rajataajuus','Threshold frequency','Hz'),(r'\lambda_0','Suurin irrottamiseen riittävä tyhjiöaallonpituus','Longest vacuum wavelength permitting emission','m'),('W_0','Irrotustyö','Work function','J')],
 'Valosähköisessä pintaemissiossa tarvitaan f≥f₀ eli λ≤λ₀. Suurempi intensiteetti ei yksin korvaa liian pientä fotonienergiaa.',
 'Photoelectric surface emission requires f≥f₀ or λ≤λ₀. Higher intensity alone does not compensate for insufficient photon energy.','22–23')
F('stopping','Pysäytysjännite','Stopping potential',r'eU=E_k^{\max}=hf-W_0',
 [('e','Elektronin varauksen itseisarvo','Electron-charge magnitude','C'),('U','Hidastavan pysäytysjännitteen itseisarvo','Magnitude of the retarding stopping potential','V'),(r'E_k^{\max}','Suurin liike-energia','Maximum kinetic energy','J')],
 'Käytetään diojen U-tunnusta ja positiivista jännitteen itseisarvoa. Jännite on juuri riittävä estämään nopeimpien fotoelektronien pääsyn keräimelle.',
 'Uses the slides’ U and the positive voltage magnitude. The potential just prevents the most energetic photoelectrons from reaching the collector.','25–26')
F('compton','Fotonin liikemäärä ja Compton-siirtymä','Photon momentum and Compton shift',r'p=\frac{h}{\lambda}=\frac{E}{c},\qquad \lambda^{\prime}-\lambda=\frac{h}{m_ec}(1-\cos\theta)',
 [('p','Fotonin liikemäärän suuruus','Photon momentum magnitude','kg·m/s'),(r'\lambda,\lambda\prime','Fotonin alku- ja loppuaallonpituus','Initial and scattered photon wavelength','m'),('m_e','Elektronin lepomassa','Electron rest mass','kg'),(r'\theta','Fotonin sirontakulma','Photon scattering angle','°')],
 'Liikemäärä on dioissa. Siirtymäkaava on oppikirjan täydennys levossa olevalle vapaalle elektronille. Atomiin sitoutuminen voi vaatia tarkemman mallin.',
 'Photon momentum follows the slides. The shift equation supplements them from the textbook for an initially stationary free electron. Bound electrons can require a more detailed model.','16–17',BOOK)
F('debroglie','De Broglien aallonpituus','De Broglie wavelength',r'\lambda=\frac{h}{p},\qquad p=mv\quad(v\ll c)',
 [(r'\lambda','Hiukkasen de Broglie -aallonpituus','Particle de Broglie wavelength','m'),('p','Liikemäärän suuruus','Momentum magnitude','kg·m/s'),('m,v','Massa ja vauhti klassisessa rajassa','Mass and speed in the classical limit','kg; m/s')],
 'λ=h/p on yleinen liikemääräyhteys. p=mv on vain epärelativistinen approksimaatio. Aalto ei ole hiukkasen mekaaninen värähtelyreitti.',
 'λ=h/p is the momentum relation. p=mv is only a nonrelativistic approximation. The wave is not a mechanical oscillation path of the particle.','35–36')
F('electron-wave','Kiihdytetyn elektronin aallonpituus','Wavelength of an accelerated electron',r'eU=\frac12m_ev^2,\qquad \lambda=\frac{h}{\sqrt{2m_eeU}}',
 [('U','Kiihdytysjännitteen itseisarvo','Accelerating-voltage magnitude','V'),('m_e','Elektronin lepomassa','Electron rest mass','kg'),(r'\lambda','Elektronin aallonpituus','Electron wavelength','m')],
 'Elektroni lähtee likimain levosta ja eU on paljon pienempi kuin m_ec². Suurilla mikroskooppijännitteillä tarvitaan suhteellisuusteorian korjaus.',
 'The electron starts approximately at rest and eU≪m_ec². High microscope accelerating voltages require a relativistic correction.','20–21',BOOK)
F('bragg','Braggin ehto','Bragg condition',r'2d\sin\theta=n\lambda',
 [('d','Kidepintojen välinen etäisyys','Crystal-plane spacing','m'),(r'\theta','Säteen ja kidepinnan välinen kulma','Angle between beam and crystal plane','°'),('n','Kertaluku','Diffraction order','1'),(r'\lambda','Aallonpituus','Wavelength','m')],
 'Elastinen sironta yhdensuuntaisista kidepinnoista. Viereisten tasojen kulkumatkaero on 2d sinθ; havaintolaitteen 2θ on eri kulma.',
 'Elastic scattering from parallel crystal planes. Adjacent-plane path difference is 2d sinθ; the instrument scattering angle 2θ is different.','41–43')
F('hydrogen','Vedyn energiatasot','Hydrogen energy levels',r'E_n=-\frac{13.6\,\mathrm{eV}}{n^2},\qquad n=1,2,3,\ldots',
 [('E_n','Vedyn energia suhteessa ionisaatiorajaan','Hydrogen energy relative to ionisation','eV'),('n','Pääkvanttiluku','Principal quantum number','1')],
 'Vedyn likimääräinen yhden elektronin malli. Nollataso on vapaa elektroni ja protoni äärettömän kaukana toisistaan. Ei sellaisenaan monielektroniatomeille.',
 'Approximate one-electron hydrogen model. Zero is a free electron and proton infinitely separated. Not directly valid for multielectron atoms.','27–29',BOOK)
F('transition','Energiatasosiirtymän fotoni','Photon from an energy transition',r'E_\gamma=|E_{\mathrm{loppu}}-E_{\mathrm{alku}}|=hf=\frac{hc}{\lambda}',
 [(r'E_\gamma','Emittoituvan tai absorboituvan fotonin energia','Emitted or absorbed photon energy','J or eV'),(r'E_{\mathrm{alku}},E_{\mathrm{loppu}}','Atomin alku- ja loppuenergia','Initial and final atomic energy','J or eV'),(r'\lambda','Fotonin tyhjiöaallonpituus','Photon vacuum wavelength','m')],
 'Emissiossa atomin energia pienenee ja absorptiossa kasvaa. Itseisarvo tekee fotonienergiasta positiivisen. Sovelletaan myös ytimen tasosiirtymään, kun rekyyli sivuutetaan.',
 'Atomic energy decreases in emission and increases in absorption. The absolute value makes photon energy positive. Also approximates nuclear transitions when recoil is negligible.','5–7,13')
F('rydberg','Vedyn spektriviivan aallonpituus','Hydrogen spectral wavelength',r'\frac1\lambda=R_H\left(\frac1{n_l^2}-\frac1{n_u^2}\right),\qquad n_u>n_l',
 [('R_H','Vedyn Rydbergin vakio','Hydrogen Rydberg constant','1/m'),('n_l,n_u','Alempi ja ylempi pääkvanttiluku','Lower and upper principal quantum numbers','1'),(r'\lambda','Fotonin aallonpituus','Photon wavelength','m')],
 'Vedyn spektrin likimääräinen malli. Kirjan esimerkissä R_H=1,097×10⁷ m⁻¹. Erottele atomien erilliset viivat lämpösäteilyn jatkumosta.',
 'Approximate hydrogen-spectrum model. The textbook example uses R_H=1.097×10⁷ m⁻¹. Distinguish discrete atomic lines from a thermal continuum.','33–34',BOOK)
F('xray','Röntgenputken rajaaallonpituus','X-ray tube cutoff wavelength',r'E_k=eU,\qquad E_{\gamma,\max}=eU,\qquad \lambda_{\min}=\frac{hc}{eU}',
 [('U','Röntgenputken kiihdytysjännite','X-ray tube accelerating voltage','V'),(r'E_{\gamma,\max}','Suurin yhden röntgenfotonin energia','Maximum energy of one X-ray photon','J'),(r'\lambda_{\min}','Jarrutussäteilyn lyhin aallonpituus','Shortest bremsstrahlung wavelength','m')],
 'Elektroni luovuttaa enintään koko saamansa liike-energian yhdelle fotonille. Rajakohta määräytyy U:sta; spektrin muoto ja ominaisviivat riippuvat myös putken materiaalista ja rakenteesta.',
 'An electron transfers at most all acquired kinetic energy to one photon. The cutoff is set by U; spectral shape and characteristic lines also depend on tube material and construction.','14')
F('nucleus','Ytimen merkintä','Nuclear notation',r'{}^A_Z\mathrm X,\qquad A=Z+N,\qquad q_{\mathrm{ydin}}=Ze',
 [('A','Massaluku eli nukleonien määrä','Mass number or number of nucleons','1'),('Z','Järjestysluku eli protonien määrä','Atomic number or proton count','1'),('N','Neutronien määrä tässä kaavassa','Neutron count here','1'),(r'q_{\mathrm{ydin}}','Ytimen sähkövaraus','Nuclear electric charge','C')],
 'Radioaktiivisuuden hajoamislaissa N tarkoittaa näytteen hajoamattomien ydinten määrää. Tässä se tarkoittaa yhden ytimen neutroneja. Massaluku ei ole ytimen massa kilogrammoina.',
 'In the decay law N denotes undecayed nuclei in a sample. Here it counts neutrons in one nucleus. A mass number is not the nuclear mass in kilograms.','49–53')
F('quarks','Protonin ja neutronin kvarkit','Quarks in protons and neutrons',r'p=uud,\qquad n=udd,\qquad q_u=\frac23e,\quad q_d=-\frac13e',
 [('u,d','Ylös- ja alas-kvarkin laji','Up- and down-quark flavours','1'),('q_u,q_d','Kvarkkien sähkövaraukset','Quark electric charges','C')],
 'Merkinnät uud ja udd kuvaavat valenssikvarkkeja. Nukleonissa on myös gluonikenttää ja kvarkki–antikvarkkipareja. Protoni ei ole alkeishiukkanen.',
 'uud and udd describe valence quarks. A nucleon also contains gluon fields and quark–antiquark pairs. A proton is not elementary.','50–53')
F('rest','Lepoenergia ja massa','Rest energy and mass',r'E_0=mc^2,\qquad1\,\mathrm u\,c^2\approx931.5\,\mathrm{MeV}',
 [('E_0','Lepoenergia','Rest energy','J or MeV'),('m','Lepomassa','Rest mass','kg or u'),('c','Valonnopeus tyhjiössä','Vacuum speed of light','m/s'),(r'\mathrm u','Atomimassayksikkö','Unified atomic mass unit','1.66054×10⁻²⁷ kg')],
 'Lepoenergia ei ole liike-energia. 931,5 MeV on pyöristetty massan ja energian muuntokerroin. Laskussa pidetään massayksiköt johdonmukaisina.',
 'Rest energy is distinct from kinetic energy. 931.5 MeV is the rounded mass-energy conversion. Use consistent mass units throughout.','71–74')
F('annihilation','Annihilaation energia','Annihilation energy',r'e^-+e^+\longrightarrow2\gamma,\qquad E_\gamma=m_ec^2\approx511\,\mathrm{keV}',
 [('e^-,e^+','Elektroni ja positroni','Electron and positron','1'),(r'E_\gamma','Yhden kahdesta fotonista energia','Energy of each of the two photons','keV'),('m_e','Elektronin tai positronin lepomassa','Electron or positron rest mass','kg')],
 'Kahden fotonin perustapaus, kun parin kokonaisliikemäärä on nolla ja liike-energia sivuutetaan. Fotonit lähtevät vastakkaisiin suuntiin; myös muita annihilaatiokanavia on olemassa.',
 'The two-photon case with zero total pair momentum and negligible kinetic energy. Photons leave in opposite directions; other annihilation channels also exist.','62–63,106–108')
F('pair','Parinmuodostuksen energiakynnys','Pair-production threshold',r'E_\gamma\gtrsim2m_ec^2\approx1.022\,\mathrm{MeV}',
 [(r'E_\gamma','Saapuvan fotonin energia','Incident photon energy','MeV'),('m_e','Elektronin lepomassa','Electron rest mass','kg')],
 'Ytimen läheisyydessä syntyvän elektroni–positroniparin lepomassakynnys. Ydin tai muu osapuoli ottaa rekyyliliikemäärän; tarkka kynnys sisältää rekyylikorjauksen. Yksittäinen fotoni ei muodosta paria yksin tyhjiössä.',
 'Rest-mass threshold for electron–positron production near a nucleus. A nucleus or other participant takes recoil momentum; the exact threshold includes recoil. One photon cannot create a pair alone in vacuum.','62–63')
F('q','Ydinreaktion energia','Nuclear reaction energy',r'Q=(m_{\mathrm{ennen}}-m_{\mathrm{j\ddot alkeen}})c^2',
 [('Q','Reaktion vapauttama energia','Energy released by the reaction','J or MeV'),(r'm_{\mathrm{ennen}},m_{\mathrm{j\ddot alkeen}}','Kaikkien alku- ja lopputuotteiden lepomassojen summat','Sums of all initial and final rest masses','kg or u')],
 'Q>0 vapauttaa energiaa ja Q<0 vaatii energiaa. Kaikki hiukkaset ja massataulukon elektroni-konventio huomioidaan. Atomimassoja saa käyttää suoraan vain, kun elektronien massat kumoutuvat oikein.',
 'Q>0 releases energy and Q<0 requires it. Include all particles and the electron convention of the mass table. Atomic masses may be used directly only when electron masses cancel correctly.','71–74,116–128')
F('binding','Ytimen sidosenergia','Nuclear binding energy',r'E_b=\Delta mc^2,\qquad\Delta m=Zm_p+(A-Z)m_n-m_{\mathrm{ydin}}',
 [('E_b','Ytimen sidosenergia','Nuclear binding energy','MeV'),(r'\Delta m','Sidotun ytimen massavaje','Bound-nucleus mass defect','u or kg'),('m_p,m_n','Vapaan protonin ja neutronin massat','Free proton and neutron masses','u or kg'),(r'm_{\mathrm{ydin}}','Paljaan ytimen massa','Bare-nucleus mass','u or kg')],
 'Yhtälö käyttää ydinmassoja. Neutraalien atomien massoilla protonimassa korvataan vetyatomin massalla, jolloin elektronit kumoutuvat likimäärin; elektronien sidosenergioiden pieni korjaus yleensä sivuutetaan.',
 'Uses nuclear masses. With neutral-atom masses replace proton mass by hydrogen-atom mass so electron masses approximately cancel; the small electronic binding correction is usually neglected.','71–74')
F('specific-binding','Sidososuus','Binding energy per nucleon',r'b=\frac{E_b}{A}',
 [('b','Sidosenergia nukleonia kohti','Binding energy per nucleon','MeV/nucleon'),('E_b','Koko ytimen sidosenergia','Total nuclear binding energy','MeV'),('A','Massaluku','Mass number','1')],
 'Sidososuuskäyrä selittää energian vapautumisen suunnan: reaktiotuotteiden kokonaisenergia on laskettava myös nukleonimäärät huomioiden. Huippu on rauta–nikkeli-alueella.',
 'The binding curve explains the direction of energy release; quantitative totals must also account for nucleon counts. Its maximum lies in the iron–nickel region.','55–56',BOOK)
F('alpha','Alfahajoaminen','Alpha decay',r'{}^A_Z\mathrm X\longrightarrow{}^{A-4}_{Z-2}\mathrm Y+{}^4_2\mathrm{He}',
 [('A,Z','Emoytimen massaluku ja järjestysluku','Parent mass and atomic numbers','1'),(r'{}^4_2\mathrm{He}','Alfahiukkanen eli heliumydin','Alpha particle or helium nucleus','1')],
 'Massaluku pienenee neljällä ja järjestysluku kahdella. Energia jakautuu alfahiukkaselle ja tytärytimen rekyyliin; virittynyt tytär voi myöhemmin lähettää gammaa.',
 'Mass number decreases by four and atomic number by two. Energy is shared with daughter recoil; an excited daughter can later emit gamma radiation.','54–57')
F('beta','Beetahajoamisen kaksi lajia','The two beta-decay modes',r'n\longrightarrow p+e^-+\bar\nu_e,\qquad p\longrightarrow n+e^++\nu_e',
 [('e^-,e^+','Beetaelektroni ja positroni','Beta electron and positron','1'),(r'\bar\nu_e,\nu_e','Elektronin antineutriino ja neutriino','Electron antineutrino and neutrino','1')],
 'Ensimmäinen muunnos on β⁻, toinen β⁺ sallitussa ytimessä. Vapaa protoni ei voi hajota näin spontaanisti. A säilyy, Z muuttuu β⁻:ssa +1 ja β⁺:ssa −1.',
 'The first conversion is β⁻ and the second β⁺ in an energetically allowed nucleus. A free proton cannot spontaneously decay this way. A stays fixed; Z changes by +1 or −1 respectively.','58–60,64–70')
F('capture','Elektronisieppaus','Electron capture',r'p+e^-\longrightarrow n+\nu_e',
 [('p,n','Ytimen protoni ja neutroni','Nuclear proton and neutron','1'),('e^-','Atomin sisäkuoren elektroni','Atomic inner-shell electron','1'),(r'\nu_e','Elektronin neutriino','Electron neutrino','1')],
 'A säilyy ja Z pienenee yhdellä. Elektronikuoren aukko johtaa tavallisesti ominaisröntgensäteilyyn tai Auger-elektroniin. Ydingammaa tulee vain, jos tytärydin on virittynyt.',
 'A is unchanged and Z falls by one. The shell vacancy usually produces characteristic X-rays or Auger electrons. Nuclear gamma radiation occurs only if the daughter is excited.','60,69')
F('gamma','Gammasiirtymä','Gamma transition',r'{}^A_Z\mathrm X^*\longrightarrow{}^A_Z\mathrm X+\gamma,\qquad E_\gamma\approx E_i-E_f',
 [('E_i,E_f','Ytimen ylempi ja alempi energia','Upper and lower nuclear energies','MeV'),(r'E_\gamma','Fotonin energia','Photon energy','MeV'),('*','Virittynyt ydin','Excited nucleus','1')],
 'A ja Z eivät muutu. Fotonienergia on tasoero likimäärin; täsmällinen energiatase sisältää ytimen rekyylin. Gamma ei tarkoita uutta alkuainetta.',
 'A and Z remain unchanged. Photon energy approximately equals the level gap; exact accounting includes recoil. Gamma emission does not create a new element.','61,69')
F('sample-number','Näytteen ydinten määrä','Number of nuclei in a sample',r'N=\frac{m}{M}N_A',
 [('N','Tutkittavan nuklidin ydinten määrä','Number of nuclei of the nuclide','1'),('m','Tutkittavan nuklidin massa','Mass of the nuclide','g or kg'),('M','Saman nuklidin moolimassa','Molar mass of the same nuclide','g/mol or kg/mol'),('N_A','Avogadron vakio','Avogadro constant','1/mol')],
 'm ja M käyttävät samaa massayksikköä. Seoksesta otetaan vain kyseisen radioaktiivisen isotoopin massa, ei koko näytteen massaa.',
 'Use the same mass unit for m and M. In a mixture include only the isotope’s mass, not the entire sample mass.','68–69',BOOK)
F('decay','Eksponentiaalinen hajoamislaki','Exponential decay law',r'N=N_0e^{-\lambda t}=N_0\left(\frac12\right)^{t/T_{1/2}}',
 [('N,N_0','Hajoamattomat emoytimet nyt ja alussa','Undecayed parent nuclei now and initially','1'),(r'\lambda','Hajoamisvakio','Decay constant','1/s'),('t','Kulunut aika','Elapsed time','s'),('T_{1/2}','Puoliintumisaika','Half-life','s')],
 'Yksi radionuklidi ilman uutta tuotantoa tai merkittävää emoytimistä syöttöä. Laki kuvaa odotusarvoa suuressa joukossa; yksittäisen ytimen hajoamishetkeä ei ennusta.',
 'One radionuclide without new production or significant feeding from a parent. The law describes a large-ensemble expectation, not the decay time of one nucleus.','75–78')
F('activity','Aktiivisuus','Activity',r'A=-\frac{dN}{dt}=\lambda N,\qquad A=A_0e^{-\lambda t}',
 [('A,A_0','Aktiivisuus nyt ja alussa','Current and initial activity','Bq'),('N','Hajoamattomien emoydinten määrä','Undecayed parent nuclei','1'),(r'\lambda','Hajoamisvakio','Decay constant','1/s')],
 '1 Bq tarkoittaa yhtä odotettua ydinmuutosta sekunnissa. Mittarin laskentataajuus ei yleensä ole sama kuin lähteen aktiivisuus, sillä geometria ja havaintotehokkuus vaikuttavat.',
 '1 Bq is one expected nuclear transformation per second. Detector count rate is generally different because geometry and detection efficiency matter.','75–78')
F('half-life','Puoliintumisajan ja hajoamisvakion yhteys','Half-life and decay constant',r'\lambda=\frac{\ln2}{T_{1/2}},\qquad t=\frac{\ln(A_0/A)}{\lambda}',
 [(r'\lambda','Hajoamisvakio','Decay constant','inverse time'),('T_{1/2}','Puoliintumisaika','Half-life','same time unit'),('A_0,A','Saman nuklidin alku- ja loppuaktiivisuus','Initial and final activity of the same nuclide','same activity unit')],
 'Ajan ja λ:n yksiköt sovitetaan yhteen. Suhde A₀/A on yksikötön. Taustasäteily korjataan ennen mitatun laskentataajuuden suhteen käyttämistä.',
 'Match time and λ units. A₀/A is dimensionless. Subtract background before using measured count-rate ratios.','75–78')
F('log-decay','Hajoamiskuvaajan suoristaminen','Linearising a decay graph',r'\ln\!\left(\frac{A}{A_0}\right)=-\lambda t',
 [('A/A_0','Aktiivisuuksien yksikötön suhde','Dimensionless activity ratio','1'),(r'-\lambda','Logaritmikuvaajan kulmakerroin','Slope of the logarithmic plot','inverse time')],
 'Johdettu oppikirjan eksponenttilaista. Samassa mittausgeometriassa myös taustakorjattu laskentataajuussuhde voi korvata aktiivisuussuhteen. Nollaa tai negatiivista arvoa ei logaritmoida.',
 'Derived from the textbook exponential law. With unchanged geometry a background-corrected count-rate ratio can replace the activity ratio. Zero and negative values cannot be logged.','70–72',BOOK)
F('attenuation','Säteilyn vaimeneminen','Radiation attenuation',r'I=I_0e^{-\mu x}=I_0\left(\frac12\right)^{x/d_{1/2}},\qquad d_{1/2}=\frac{\ln2}{\mu}',
 [('I,I_0','Läpäisseen ja saapuvan säteen intensiteetti','Transmitted and incident beam intensity','W/m² or relative'),(r'\mu','Lineaarinen vaimennuskerroin','Linear attenuation coefficient','1/m'),('x','Ainekerroksen paksuus','Material thickness','m'),('d_{1/2}','Puoliintumispaksuus','Half-value thickness','m')],
 'Monokromaattinen kapea fotonisäde homogeenisessa aineessa, kun sironnut säteily rajataan pois. Polykromaattinen kovettuminen ja sironnan kasautuminen rikkovat yksinkertaista mallia.',
 'Monoenergetic narrow photon beam in homogeneous material, excluding scattered radiation. Polychromatic beam hardening and scatter build-up can invalidate this simple model.','82')
F('absorbed','Absorboitunut annos','Absorbed dose',r'D=\frac{E_{\mathrm{abs}}}{m},\qquad1\,\mathrm{Gy}=1\,\mathrm{J/kg}',
 [('D','Absorboitunut annos','Absorbed dose','Gy'),(r'E_{\mathrm{abs}}','Aineeseen jäänyt säteilyenergia','Radiant energy deposited in matter','J'),('m','Säteilytetyn aineen massa','Mass of irradiated material','kg')],
 'D kuvaa energiaa massaa kohti määritellyssä aineessa tai kudoksessa. Se ei yksin huomioi säteilylajin tai eri kudosten erilaista biologista merkitystä.',
 'D is deposited energy per mass in specified matter or tissue. It alone does not account for differences between radiation types or tissues.','86–94')
F('equivalent','Ekvivalenttiannos','Equivalent dose',r'H_T=\sum_R w_R D_{T,R}\quad\text{; single type: }H=w_RD',
 [('H_T','Kudoksen T ekvivalenttiannos','Equivalent dose in tissue T','Sv'),('D_{T,R}','Säteilylajin R absorboitunut annos kudoksessa','Absorbed dose from radiation type R in tissue','Gy'),('w_R','Säteilylajin painotuskerroin','Radiation weighting factor','1')],
 'Diojen H=w_RD koskee yhtä säteilylajia. Eri säteilylajien panokset summataan. Sv ja Gy ovat käsitteellisesti eri suureiden yksiköitä, vaikka molemmilla on dimensio J/kg.',
 'The slide relation H=w_RD is for one radiation type; sum contributions from multiple types. Sv and Gy denote different quantities despite both having dimension J/kg.','94')
F('effective','Efektiivinen annos','Effective dose',r'E=\sum_Tw_TH_T',
 [('E','Efektiivinen annos; ei tässä fotonienergia','Effective dose, not photon energy here','Sv'),('H_T','Kudoksen ekvivalenttiannos','Tissue equivalent dose','Sv'),('w_T','Kudoksen painotuskerroin','Tissue weighting factor','1')],
 'Diojen E- ja w_T-tunnukset säilytetään, mutta summassa käytetään H_T:tä, jotta säteilylajin painotus ei katoa. Säteilysuojelun vertailusuure; ei yksilön täsmällinen haittaennuste.',
 'Retains the slides’ E and w_T but sums H_T so radiation weighting is not lost. A radiation-protection comparison quantity, not an exact individual harm prediction.','94')
F('dose-rate','Annosnopeus ja annos','Dose rate and dose',r'\dot E=\frac{\Delta E}{\Delta t},\qquad E=\dot E\,t\quad\text{(constant rate)}',
 [('E','Efektiivinen annos','Effective dose','Sv'),(r'\dot E','Efektiivisen annoksen kertymisnopeus','Effective-dose accumulation rate','Sv/h or Sv/s'),('t','Altistumisaika','Exposure time','h or s')],
 'Vakioannosnopeuden malli. Jos nopeus muuttuu, lasketaan eri aikavälien annokset yhteen. Muunnetaan µSv, mSv ja Sv ennen vertaamista; kyse on laskumallista.',
 'Constant-dose-rate model. If the rate changes, add dose contributions over the separate intervals. Convert µSv, mSv and Sv consistently; this is a calculation model.','95–97')
F('reactor','Reaktioteho ja sähköteho','Reaction power and electrical power',r'P_{\mathrm{th}}=RQ,\qquad P_{\mathrm{el}}=\eta P_{\mathrm{th}}',
 [('R','Reaktioiden lukumäärä aikayksikössä','Reaction rate','1/s'),('Q','Yhden reaktion vapauttama energia','Energy per reaction','J'),(r'P_{\mathrm{th}},P_{\mathrm{el}}','Lämpöteho ja sähköteho','Thermal and electrical power','W'),(r'\eta','Lämpökoneen sähköntuotannon hyötysuhde','Thermal-to-electric efficiency','1')],
 'Oppikirjan reaktorilaskun yhteydet. Q muunnetaan jouleiksi. R ei ole sama asia kuin radioaktiivisen näytteen spontaani aktiivisuus A.',
 'Relations from the textbook reactor calculation. Convert Q to joules. R is not the spontaneous activity A of a radioactive sample.','53–54',BOOK)
F('redshift','Kosmologinen punasiirtymä','Cosmological redshift',r'z=\frac{\lambda_{\mathrm{havaittu}}-\lambda_{\mathrm{lahetetty}}}{\lambda_{\mathrm{lahetetty}}},\qquad1+z=\frac{a_{\mathrm{nyt}}}{a_{\mathrm{emit}}}',
 [('z','Punasiirtymä','Redshift','1'),(r'\lambda_{\mathrm{havaittu}},\lambda_{\mathrm{lahetetty}}','Havaittu ja lähetetty aallonpituus','Observed and emitted wavelength','m'),('a','Maailmankaikkeuden mittakaavatekijä','Cosmic scale factor','relative')],
 'Punasiirtymä liittyy oppikirjan selittämään avaruuden laajenemiseen. Mittakaavayhteys on saman tulkinnan täsmällinen matemaattinen muoto, ei suurille etäisyyksille sovellettava klassinen Doppler-kaava.',
 'Redshift describes the expansion explained in the textbook. The scale-factor relation expresses that interpretation; do not apply the classical Doppler formula at arbitrary cosmic distances.','89–91',BOOK)

LESSONS=[]
def E(fi,en,pfi,pen,steps,afi,aen,pages,adapted=True):
    return dict(title=B(fi,en),prompt=B(pfi,pen),steps=[dict(text=B(a,b),formula=r'\['+tex+r'\]' if tex else '') for a,b,tex in steps],answer=B(afi,aen),document=BOOK,pages=pages,adapted=adapted)

def L(id,group,title,summary,sections,concepts,warning,formulas,kind,pages,example,extension=False):
    LESSONS.append(dict(id='fy8-'+id,group=group,title=B(*title),summary=B(*summary),sections=sections,
        concepts=[dict(title=B(a,b),body=B(c,d)) for a,b,c,d in concepts],warning=B(*warning),
        formulaCards=[FORMULAS[f] for f in formulas],figureKinds=[kind],readingReference=dict(document=BOOK,pages=pages),
        pages=pages,minutes=9 if group in (0,2,3) else 7,questions=[],example=example,extension=extension))

# 1. Quantum light and matter. Captions identify a spectrum's horizontal variable.
L('spectra',0,('Spektri on aineen sormenjälki','Spectra identify matter'),
 ('Erota jatkuva spektri, emissio ja absorptio sekä viivan paikka ja voimakkuus.','Distinguish continuous, emission and absorption spectra, and line position from strength.'),[
 S('Spektri kertoo energian jakautumisen','A spectrum describes the energy distribution',
 'Spektrissä esitetään säteilyn voimakkuus aallonpituuden tai taajuuden funktiona. Vaaka-akseli kertoo fotonien energioista ja pystyakseli kyseisen alueen säteilyn määrästä. Näkyvät värit ovat vain pieni osa sähkömagneettista spektriä: radio-, infrapuna-, ultravioletti- ja röntgensäteilylläkin on spektri. Taajuus- ja aallonpituusasteikon välillä muuttuu myös spektrisen tiheyden esitystapa.',
 'A spectrum plots radiation strength against wavelength or frequency. The horizontal axis identifies photon energies; the vertical axis describes the amount in that spectral region. Visible colours occupy only a small part of the electromagnetic spectrum: radio, infrared, ultraviolet and X-rays also have spectra. Converting between wavelength and frequency also changes how spectral density is expressed.'),
 S('Jatkuva ja viivaspektri','Continuous and line spectra',
 'Kuuma tiheä aine lähettää tavallisesti laajan lämpösäteilyn jatkumon. Harva atomikaasu voi tuottaa erillisiä spektriviivoja, koska sen sidottujen elektronien energiatasot ovat diskreettejä. Jatkuva spektri ei ole vain niin tiheä viivajoukko, ettei sitä eroteta. Fotonien lukumäärän kvantittuminen ja mahdollisten fotonitaajuuksien jatkumo sopivat yhteen.',
 'Hot dense matter commonly emits a broad thermal continuum. A dilute atomic gas can produce separate spectral lines because its bound-electron energy levels are discrete. A continuum is not simply an unresolved dense collection of atomic lines. Quantised photon number is compatible with a continuous range of possible photon frequencies.'),
 S('Emissio ja absorptio','Emission and absorption',
 'Emissiossa atomi siirtyy alemmalle energiatasolle ja lähettää fotonin. Kun jatkuva säteily kulkee viileämmän kaasun läpi, kaasu voi absorboida sallittuja energioita ja spektriin syntyy tummia viivoja. Samat tasoerot yhdistävät emissio- ja absorptioviivoja, mutta viivan näkyminen riippuu myös alkuperäisten tilojen miehityksestä ja mittausoloista. Ionisaatio voi lisäksi aiheuttaa jatkuvaa absorptiota.',
 'In emission an atom moves to a lower energy level and emits a photon. A cooler gas in front of a continuum can absorb allowed energies and leave dark lines. The same level gaps connect emission and absorption lines, but visibility also depends on the populations of initial states and experimental conditions. Ionisation can additionally produce continuous absorption.'),
 S('Mitä viivasta päätellään?','What a line reveals',
 'Viivan paikka kertoo energiatilojen erotuksesta ja auttaa tunnistamaan alkuaineen. Viivan korkeus liittyy muun muassa atomien määrään, lämpötilaan, viritykseen ja laitteen vasteeseen. Kahden viivan korkeus ei yksin anna aineiden pitoisuussuhdetta ilman sopivaa mallia tai kalibrointia. Kokonaisintensiteetti kuvaa energian kulkua pinta-alan ja ajan suhteen.',
 'Line position reveals an energy gap and helps identify an element. Line height also depends on atom numbers, temperature, excitation and detector response. The ratio of two peak heights does not by itself give a concentration ratio without a model or calibration. Total intensity measures energy crossing an area per time.')],
 [('Paikka ja korkeus','Position and height','Viivan aallonpituus ja sen intensiteetti vastaavat eri kysymyksiin.','A line’s wavelength and intensity answer different questions.'),('Samat siirtymät','Matching transitions','Absorptio tarvitsee fotonin lisäksi sopivassa alkutilassa olevan atomin.','Absorption requires an atom in an appropriate initial state as well as a photon.')],
 ('Kaikki emissiospektrit eivät ole viivaspektrejä, eikä jokainen mahdollinen viiva näy kaikissa oloissa.','Not every emission spectrum is a line spectrum, and not every possible line is visible under all conditions.'),
 ['intensity','transition'],'spectrum','9–12,32–35',
 E('Vedyn sininen viiva','The blue hydrogen line','Oppikirjan vedyn siirtymä n=4 → n=2 tuottaa yhden Balmerin sarjan viivan.','The textbook hydrogen transition n=4 → n=2 produces a Balmer-series line.',[
 ('Sijoitetaan alempi ja ylempi kvanttiluku.','Insert the lower and upper quantum numbers.',r'\lambda^{-1}=1.097\times10^7\left(\frac14-\frac1{16}\right)\,\mathrm{m^{-1}}'),
 ('Muunnetaan aallonpituus nanometreiksi.','Convert the wavelength to nanometres.',r'\lambda=4.8617\times10^{-7}\,\mathrm m\approx486\,\mathrm{nm}')],
 'Viiva on noin 486 nm. Sama tasoero voi tuottaa absorptiota vastakkaiseen suuntaan, jos alatasolla on atomeja.','The line is about 486 nm. The same gap can absorb in the reverse direction when atoms occupy the lower state.','34'))

L('thermal',0,('Lämpösäteily ja musta kappale','Thermal radiation and blackbodies'),
 ('Lämpötila muuttaa sekä spektrin muotoa että säteilyn kokonaismäärää.','Temperature changes both spectral shape and total emission.'),[
 S('Ideaalinen vertailukappale','An ideal reference emitter',
 'Musta kappale absorboi kaiken siihen tulevan säteilyn ja on lämpötasapainossa ideaalinen lämpösäteilijä. Sen spektri määräytyy lämpötilasta. Todelliset kappaleet voivat poiketa tästä emissiivisyytensä vuoksi. Musta kappale ei tarkoita, että kappale näyttäisi aina mustalta: riittävän kuumana se hehkuu näkyvällä alueella.',
 'A blackbody absorbs all incident radiation and is an ideal thermal emitter in equilibrium. Its spectrum is determined by temperature. Real objects can depart from this through their emissivity. A blackbody need not always look black: at sufficiently high temperature it glows in the visible region.'),
 S('Kuumempi lähettää enemmän','Hotter objects emit more',
 'Lämpötilan noustessa koko spektrin pinta-ala kasvaa ja aallonpituusspektrin huippu siirtyy lyhyempiin aallonpituuksiin. Viileä esine lähettää paljon infrapunasäteilyä, vaikka se ei näyttäisi hehkuvan. Huipun aallonpituus ei ole ainoa emittoitu aallonpituus. Kuvaajan vaaka-akseli ja se, onko käyriä normitettu, on aina tarkistettava.',
 'As temperature rises, the area under the spectrum increases and its wavelength-domain peak moves to shorter wavelengths. A cool object emits infrared radiation even without visible glow. Peak wavelength is not the only emitted wavelength. Always inspect the horizontal variable and whether curves have been normalised.'),
 S('Klassisen mallin ongelma','The classical-model problem',
 'Klassinen tasajako-oletus ennusti liikaa lyhytaaltoista säteilyä ja lopulta rajattoman kokonaisenergian. Tämä ultraviolettikatastrofi osoitti mallin rajallisuuden. Planckin selitys yhdisti aineen ja säteilyn energianvaihdon taajuuteen sidottuihin kvantteihin. Klassinen aaltomalli toimii yhä monissa etenemis-, interferenssi- ja taittumisilmiöissä.',
 'The classical equipartition assumption predicted excessive short-wavelength radiation and ultimately an unbounded total energy. This ultraviolet catastrophe exposed the model’s limits. Planck explained energy exchange between matter and radiation using frequency-dependent quanta. Classical wave theory still describes many propagation, interference and refraction phenomena.'),
 S('Huippu lämpömittarina','Using the peak as a thermometer',
 'Oppikirjan myöhemmässä laskusovelluksessa Wienin laki yhdistää huipun absoluuttiseen lämpötilaan. Aallonpituus ilmoitetaan metreinä ja lämpötila kelvineinä. Laki koskee mustan kappaleen aallonpituusspektriä. Tähtien tai muun todellisen kohteen lämpötilaa arvioitaessa absorptioviivat, emissiivisyys ja mittausalue voivat muuttaa tulkintaa.',
 'The textbook’s later calculation application connects the peak to absolute temperature through Wien’s law. Use metres for wavelength and kelvin for temperature. The law concerns a blackbody wavelength spectrum. Absorption lines, emissivity and instrument range can affect temperature estimates for real stars and other objects.')],
 [('Fotonit ja jatkumo','Photons and a continuum','Yhden taajuuden fotonienergia on määrätty, mutta eri taajuuksia voi olla jatkumo.','Photon energy at a specified frequency is fixed, while frequencies can form a continuum.'),('Ei pelkkä väri','More than visible colour','Huoneenlämpöinenkin kappale lähettää lämpösäteilyä.','An object at room temperature also emits thermal radiation.')],
 ('Taajuusspektrin huippua ei muunneta suoraan aallonpituusspektrin huipuksi kaavalla c=fλ.','A frequency-spectrum peak cannot be converted directly into a wavelength-spectrum peak using c=fλ.'),
 ['wien','photon'],'blackbody','9–12,98',
 E('Auringon kaltainen lämpösäteilijä','A Sun-like thermal emitter','Mukailtu Wienin lain laskusovellus: huippu on 500 nm.','Adapted Wien-law application: the peak wavelength is 500 nm.',[
 ('Muunnetaan aallonpituus metreiksi ja käytetään kelvinasteikkoa.','Convert wavelength to metres and use absolute temperature.',r'T=\frac{2.898\times10^{-3}}{500\times10^{-9}}\,\mathrm K=5796\,\mathrm K')],
 'Mustan kappaleen mallissa lämpötila on noin 5800 K.','The blackbody-model temperature is about 5800 K.','98'))

L('photons',0,('Fotoni, energia ja liikemäärä','Photons, energy and momentum'),
 ('Yhden fotonin energia riippuu taajuudesta; säteen teho riippuu myös fotonivirrasta.','One-photon energy depends on frequency; beam power also depends on photon flux.'),[
 S('Mitä kvantittuminen tarkoittaa?','What quantisation means',
 'Säteily vaihtaa energiaa aineen kanssa fotoneina. Taajuudella f yhden fotonin energia on hf. Planckin vakio h ei itse ole energian pienin palanen, sillä sen yksikkö on joulesekunti. Eri taajuuksilla fotonienergiat ovat erilaiset. Valon kvanttikuvaus täydentää aaltokuvausta tilanteissa, joissa yksittäiset energiansiirrot ovat olennaisia.',
 'Radiation exchanges energy with matter in photons. At frequency f, one photon carries hf. Planck’s constant h is not itself a minimum piece of energy: its unit is joule-second. Photon energies differ between frequencies. The quantum description complements wave theory when individual energy-transfer events matter.'),
 S('Taajuus vai intensiteetti?','Frequency or intensity?',
 'Taajuuden kasvu suurentaa yhden fotonin energiaa ja lyhentää tyhjiöaallonpituutta. Samalla taajuudella suurempi säteilyteho merkitsee enemmän fotoneja aikayksikössä. Siksi himmeässä ultraviolettisäteessä voi olla energisempiä fotoneja kuin kirkkaassa punaisessa säteessä. Kokonaisenergia ja yhden fotonin energia on erotettava laskun alussa.',
 'Increasing frequency raises individual photon energy and shortens vacuum wavelength. At fixed frequency, greater radiant power means more photons per time. A weak ultraviolet beam can therefore contain more energetic photons than a bright red beam. Separate total radiant energy from one-photon energy at the start of a calculation.'),
 S('Massaton mutta liikemäärällinen','Massless with momentum',
 'Fotonin lepomassa on nolla, mutta sillä on energiaa ja liikemäärää. Sen liikemäärä on energian ja valonnopeuden suhde. Fotoni kulkee tyhjiössä valonnopeudella eikä sillä ole lepokoordinaatistoa. Fotonille ei käytetä klassista liike-energiaa ½mv² tai massallisen hiukkasen liikemääräkaavaa mv.',
 'A photon has zero rest mass but nonzero energy and momentum. Its momentum equals energy divided by light speed. In vacuum it travels at c and has no rest frame. Do not use the classical kinetic-energy expression ½mv² or the massive-particle momentum mv for a photon.'),
 S('Energian yksiköt','Energy units',
 'Joule on SI-yksikkö ja elektronivoltti käytännöllinen atomi- ja ydinfysiikassa. Elektronivoltti tarkoittaa energiaa, jonka alkeisvaraus saa yhden voltin jännitteessä. Kilo-, mega- ja gigaetuliitteet kertovat tuhatkertaisista askelista. Kaavan kaikki energiat muunnetaan samaan yksikköön ennen vähennystä tai vertailua.',
 'The joule is the SI energy unit; electronvolts are convenient in atomic and nuclear physics. One electronvolt is the energy acquired by elementary charge through one volt. Kilo-, mega- and giga-prefixes represent successive factors of a thousand. Convert all energies to a common unit before subtraction or comparison.')],
 [('Kaksi lukumäärää','Two different counts','Fotonien lukumäärä N ei ole sama kuin yhden fotonin energia E.','Photon count N is different from one-photon energy E.'),('Valon paine','Radiation pressure','Liikemäärän siirtyminen antaa aineelle voiman myös massattomasta säteilystä.','Momentum transfer lets massless radiation exert force on matter.')],
 ('eV on energiaa. V on jännitettä. h ei ole energiayksikkö.','eV measures energy, V measures voltage, and h is not an energy unit.'),
 ['photon','ev','photon-count'],'photons','11–14',
 E('Punaiset fotonit lämmittävät vettä','Red photons heating water','Oppikirjassa 1,0 kg vettä lämpenee 1,0 K, kun 700 nm:n säteily absorboituu kokonaan. Käytetään c_vesi=4182 J/(kg·K).','In the textbook, 1.0 kg of water warms by 1.0 K with complete absorption of 700 nm radiation. Use c_water=4182 J/(kg·K).',[
 ('Lasketaan yhden fotonin energia.','Calculate one-photon energy.',r'E_\gamma=\frac{hc}{700\times10^{-9}\,\mathrm m}=2.838\times10^{-19}\,\mathrm J\approx1.77\,\mathrm{eV}'),
 ('Lämpöenergia jaetaan yhden fotonin energialla.','Divide thermal energy by one-photon energy.',r'Q=mc\Delta T=4182\,\mathrm J,\qquad N=\frac{Q}{E_\gamma}\approx1.47\times10^{22}')],
 'Tarvitaan noin 1,5×10²² fotonia ideaalisen täyden absorption mallissa.','About 1.5×10²² photons are required in the ideal full-absorption model.','12–13'))

L('photoelectric',0,('Valosähköilmiö ja pysäytysjännite','Photoelectric effect and stopping potential'),
 ('Rajataajuus määrää irtoamisen; taajuus määrää maksimienergian ja intensiteetti pääasiassa virran.','Threshold controls emission; frequency controls maximum energy and intensity mainly controls current.'),[
 S('Yksi fotoni, yksi energiatase','One photon, one energy balance',
 'Metallin pintaelektronin irrottaminen vaatii vähintään irrotustyön W₀. Absorboituva fotoni luovuttaa energiansa elektronille; osa kuluu irrottamiseen ja loppu voi näkyä liike-energiana. Maksimienergia kuvaa edullisimmista lähtötiloista irtoavia elektroneja. Muilla elektroneilla voi olla vähemmän liike-energiaa esimerkiksi energiahäviöiden vuoksi.',
 'Removing an electron from a metal surface requires at least the work function W₀. An absorbed photon transfers its energy; part enables escape and the remainder can become kinetic energy. The maximum describes electrons emitted from the most favourable initial states. Other emitted electrons can have less kinetic energy, for example because of energy losses.'),
 S('Kynnys ei katoa kirkastamalla','Brightness does not remove the threshold',
 'Jos yhden fotonin energia ei riitä irrotustyöhön, tavallinen yhden fotonin valosähköilmiö ei tapahdu. Kirkastaminen lisää liian pienienergisiä fotoneja mutta ei nosta niiden yksittäistä energiaa. Rajataajuuden yläpuolella intensiteetti voi lisätä emittoituvien elektronien määrää ja virtaa. Tässä ei käsitellä poikkeuksellisen voimakkaiden kenttien monifotoni-ilmiöitä.',
 'If one-photon energy is below the work function, ordinary single-photon photoemission does not occur. Increasing brightness supplies more insufficient-energy photons, not more energy per photon. Above threshold, intensity can increase emitted-electron count and current. Extremely intense-field multiphoton processes are outside this model.'),
 S('Kuvaajan tulkinta','Reading the graph',
 'Maksimiliike-energia taajuuden funktiona muodostaa suoran, jonka kulmakerroin on h ja nollakohta f₀. Eri metallien irrotustyöt siirtävät suoria mutta eivät muuta ideaalimallin kulmakerrointa. Suoran jatkeen negatiivinen energialeikkaus on −W₀. Kynnyksen alapuolella tämä on vain matemaattinen jatke, ei mitattu negatiivinen elektronienergia.',
 'Maximum kinetic energy plotted against frequency is a line with slope h and zero at f₀. Different metal work functions shift the lines without changing their ideal slope. The extrapolated energy-axis intercept is −W₀. Below threshold that extrapolation is mathematical, not a measured negative electron energy.'),
 S('Hidastava jännite ja aurinkokenno','Retarding voltage and a solar cell',
 'Tyhjiöputkessa keräimelle pääsyä vastustava jännite voidaan nostaa pysäytysjännitteeseen. Silloin nopeimmatkin fotoelektronit pysähtyvät ennen keräintä ja eU vastaa maksimienergiaa. Aurinkokennossa valo synnyttää puolijohteeseen liikkuvia varauksenkuljettajia, jotka sisäinen sähkökenttä erottaa. Se liittyy fotonien absorptioon, mutta ei ole sama metallista tyhjiöön irtoamisen koe.',
 'A retarding potential in a vacuum tube can be raised until even the most energetic photoelectrons fail to reach the collector. Then eU equals their maximum kinetic energy. A solar cell absorbs light to create mobile carriers in a semiconductor and separates them using an internal electric field. This is related photon physics but differs from metal-to-vacuum photoemission.')],
 [('Sama väri, suurempi virta','Same colour, larger current','Suurempi intensiteetti ei samalla taajuudella muuta pysäytysjännitettä ideaalimallissa.','At fixed frequency, increasing intensity does not change the ideal stopping potential.'),('Kynnyksen alapuolella','Below threshold','Kun elektronia ei irtoa, sen liike-energiaa ei määritellä nollaksi.','When no electron is emitted, its kinetic energy is not defined as zero.')],
 ('Älä sijoita elektronin negatiivista varausta positiivisten jännitemagnitudien kaavaan eU.','Do not insert the electron’s negative signed charge into eU when U is a positive voltage magnitude.'),
 ['photoelectric','threshold','stopping'],'photoelectric','13–16',
 E('Pysäytysjännite energiataseesta','Stopping potential from energy balance','Oppikirjan malliin perustuva havainnollistus: fotonienergia 4,0 eV ja irrotustyö 2,3 eV.','Illustration based on the textbook model: photon energy 4.0 eV and work function 2.3 eV.',[
 ('Vähennetään irrotustyö samassa energiayksikössä.','Subtract the work function in the same energy unit.',r'E_k^{\max}=4.0-2.3=1.7\,\mathrm{eV}'),
 ('Alkeisvarauksen 1,7 eV:n energia vastaa 1,7 voltin pysäytysjännitettä.','For elementary charge, 1.7 eV corresponds to a 1.7 V stopping potential.',r'U=E_k^{\max}/e=1.7\,\mathrm V')],
 'Maksimienergia on 1,7 eV ja pysäytysjännite 1,7 V.','Maximum energy is 1.7 eV and stopping potential is 1.7 V.','13–16',False))

L('compton',0,('Comptonin sironta','Compton scattering'),
 ('Fotonin energia ja liikemäärä muuttuvat sironnassa yhdessä elektronin rekyylin kanssa.','Photon energy and momentum change together with electron recoil.'),[
 S('Koe vaatii fotonin liikemäärän','The experiment requires photon momentum',
 'Comptonin kokeessa röntgensäteilyn sironneessa osassa havaittiin alkuperäistä pidempi aallonpituus. Pelkkä klassisen aallon elastinen sirontamalli ei selitä tätä siirtymää. Fotonin ja elektronin yhteinen energia- ja liikemäärätase selittää tuloksen. Elektroni saa rekyyliliikettä ja fotoni voi luovuttaa osan energiastaan.',
 'Compton observed a longer-wavelength component in scattered X-rays. A purely classical elastic-wave scattering model does not explain this shift. Conservation of the combined photon–electron energy and momentum does. The electron recoils and the photon can transfer part of its energy.'),
 S('Energia, taajuus ja aallonpituus','Energy, frequency and wavelength',
 'Kun aluksi levossa oleva vapaa elektroni saa liike-energiaa, sironneen fotonin energia ja taajuus pienenevät. Sen aallonpituus kasvaa. Tarkalleen eteenpäin sironnan rajatapauksessa siirtymä voi olla nolla. Aineessa voidaan havaita myös siirtymätöntä koherenttia sirontaa, joten jokainen sironnut fotoni ei välttämättä kuulu Compton-komponenttiin.',
 'When an initially stationary free electron gains kinetic energy, the scattered photon has lower energy and frequency and a longer wavelength. Exactly forward scattering can have zero shift. Matter can also produce unshifted coherent scattering, so not every scattered photon must belong to the Compton-shifted component.'),
 S('Kulma liittyy muutokseen','Scattering angle determines the shift',
 'Oppikirjan Compton-kaavassa aallonpituuden muutos riippuu fotonin sirontakulmasta. Takaisinsironta antaa suurimman siirtymän levossa olevan vapaan elektronin mallissa. Kulma mitataan tulevan ja lähtevän fotonin suunnan välillä. Tämä täydentävä kaava erotetaan diojen ensisijaisesta energia- ja liikemääräesityksestä.',
 'The textbook Compton equation relates wavelength change to photon scattering angle. Backscattering gives the largest shift for an initially stationary free electron. The angle is between incoming and outgoing photon directions. This supplementary equation is distinguished from the slides’ primary energy-and-momentum explanation.'),
 S('Ero valosähköilmiöön','Difference from photoelectric absorption',
 'Valosähköisessä absorptiossa alkuperäinen fotoni häviää ja energia siirtyy elektronille sekä atomille tai aineelle. Comptonin sironnassa on myös uloslähtevä fotoni. Aineen vaimeneminen voi sisältää molempia mekanismeja. Niiden suhteellinen merkitys riippuu fotonienergiasta ja materiaalista, eikä yhtä yleistä energiarajaa voi käyttää kaikille aineille.',
 'In photoelectric absorption the original photon disappears and energy transfers to the electron and atom or material. Compton scattering also leaves an outgoing photon. Both processes can contribute to attenuation. Their relative importance depends on photon energy and material rather than one universal energy boundary.')],
 [('Liikemäärä säilyy','Momentum is conserved','Elektronin rekyyli on osa systeemiä, ei energiataseeseen lisättävä jälkiajatus.','Electron recoil is part of the system, not an afterthought in the energy balance.'),('Eteenpäin ja taaksepäin','Forward and backward','Nollakulma ja 180° antavat eri aallonpituussiirtymät.','Zero and 180° scattering give different wavelength shifts.')],
 ('Fotonille ei käytetä p=mv:tä nollan lepomassan avulla.','Do not calculate photon momentum using p=mv with zero rest mass.'),
 ['compton','photon'],'compton','14,16–17',
 E('Takaisinsironnan aallonpituussiirtymä','Backscattering wavelength shift','Oppikirjan kaavan mukainen vapaa elektroni on aluksi levossa ja fotoni siroaa 180°.','Using the textbook relation, a free electron initially at rest scatters a photon through 180°.',[
 ('Kosinin arvo antaa suurimman kulmatekijän.','The cosine gives the maximum angular factor.',r'\Delta\lambda=\frac{h}{m_ec}(1-\cos180^\circ)=\frac{2h}{m_ec}\approx4.85\,\mathrm{pm}')],
 'Aallonpituus kasvaa noin 4,85 pm. Fotonin alkuenergia tarvitaan sen energiahäviön laskemiseen.','The wavelength grows by about 4.85 pm. Initial photon energy is needed to calculate the energy loss.','17',False))

L('duality',0,('Aalto–hiukkasdualismi ja kaksoisrako','Wave–particle duality and the double slit'),
 ('Yksittäiset havainnot ovat paikallisia, mutta niiden jakauma voi interferoida.','Individual detections are localised while their distribution can show interference.'),[
 S('Klassisten mallien rajat','Limits of classical models',
 'Klassinen aalto levittäytyy ja interferoi; klassinen hiukkanen kulkee määrättyä rataa. Kvanttikohteen havaintoja ei kuvaa täydellisesti kumpikaan erikseen. Valon ja elektronien kaksoisrakokokeissa on sekä paikallisia havaintoja että aaltomaisen laskennan ennustamia jakaumia. Mallit ovat tapoja selittää kokeita, eivät kuvia pienistä tutuista esineistä.',
 'A classical wave spreads and interferes; a classical particle follows a definite trajectory. Neither picture alone fully describes quantum observations. Double-slit experiments with light and electrons combine localised detections with distributions predicted by wave-like calculations. These models explain experiments rather than depict tiny familiar objects.'),
 S('Pisteistä syntyy jakauma','A distribution emerges from individual events',
 'Hyvin heikko säde tuottaa erillisiä pisteitä tai ilmaisinpulsseja. Monien toistojen jälkeen tapahtumien jakauma voi näyttää interferenssimaksimit ja -minimit. Yksi havainto ei ole puolikas piste kummankin raon takana. Kuvan pisteet havainnollistavat satunnaisuutta, eikä yksittäisen pisteen sijaintia yleensä ennusteta varmasti.',
 'A very weak beam produces separate spots or detector pulses. Repeating the experiment builds a distribution with interference maxima and minima. One detection is not half a spot behind each slit. The points illustrate randomness; individual detection positions generally cannot be predicted with certainty.'),
 S('Reittitieto muuttaa koejärjestelyä','Path information changes the experiment',
 'Jos koe tuottaa luotettavaa tietoa kuljetusta raosta, interferenssi voi heikentyä tai hävitä. Syynä on kvanttikohteen vuorovaikutus mittauslaitteen ja ympäristön kanssa. Tulkinta ei tarvitse tietoista ihmistä katsomaan koetta. Päätelmät koskevat mittausasetelmaa ja havaintotodennäköisyyksiä, eivät mahdollisuutta viestiä valoa nopeammin.',
 'If an experiment makes reliable which-slit information available, interference can weaken or disappear. Interaction with the apparatus and environment changes the quantum state. A conscious observer is not required. The conclusions concern the measurement arrangement and detection probabilities, not faster-than-light communication.'),
 S('Elektronien diffraktio','Electron diffraction',
 'Elektronisäde voi diffraktoitua kiteestä ja muodostaa renkaita tai huippuja. Tämä ei tarkoita elektronien olevan sähkömagneettista säteilyä. Niiden aaltomainen käyttäytyminen liittyy liikemäärään de Broglien lain kautta. Davissonin ja Germerin koe tuki juuri ainehiukkasten aaltomaista mallia.',
 'An electron beam can diffract from a crystal into rings or peaks. Electrons are not thereby electromagnetic radiation. Their wave behaviour is related to momentum through de Broglie’s law. The Davisson–Germer experiment supported this wave-like description of material particles.')],
 [('Havainto ja ennuste','Observation and prediction','Aaltolaskenta ennustaa pisteiden jakauman eikä klassista piilossa olevaa siksakrataa.','Wave calculations predict the distribution, not an unseen classical zigzag path.'),('Useita ainehiukkasia','Material particles too','Elektronin massa ja varaus säilyvät, vaikka diffraktio näkyy.','An electron retains mass and charge while exhibiting diffraction.')],
 ('Älä piirrä kaksoisrakokuvaan varmaa klassista hiukkasrataa ja esitä sitä kokeen mittaamana.','Do not present a definite classical path through the double slit as experimentally measured.'),
 ['debroglie'],'double-slit','18–20',
 E('Harva ja kertynyt havaintokuva','Sparse and accumulated detections','Oppikirjan kaksoisrakokoe esitetään kahdessa havaintovaiheessa.','The textbook double-slit experiment is interpreted at two stages.',[
 ('Muutama piste ei vielä määritä jakauman muotoa.','A few dots do not yet reveal the distribution shape.',''),
 ('Moni samanlaisissa oloissa tehty havainto paljastaa interferenssijakauman.','Many detections under the same conditions reveal an interference distribution.','')],
 'Yksittäinen tapahtuma on paikallinen; tilastollinen kuvio on aaltomainen.','Each event is localised; the statistical pattern is wave-like.','19–20'))

L('matter-waves',0,('De Broglien aallonpituus','De Broglie wavelength'),
 ('Suurempi liikemäärä merkitsee lyhyempää aallonpituutta ja pienempien rakenteiden tutkimismahdollisuutta.','Greater momentum gives shorter wavelength and access to smaller structures.'),[
 S('Liikemäärä yhdistää aaltoon','Momentum connects to wavelength',
 'De Broglien laki liittää ainehiukkasen liikemäärään aallonpituuden. Hitaalle massalliselle hiukkaselle liikemäärä voidaan laskea klassisesti massan ja nopeuden tulona. Suuri massa tai vauhti pienentää aallonpituutta. Makroskooppisten esineiden aallonpituus on tavallisesti niin pieni ja ympäristövuorovaikutus niin voimakas, ettei niiden interferenssi näy arjessa.',
 'De Broglie’s law associates wavelength with a material particle’s momentum. For a slow massive particle, classical momentum is mass times velocity. Increasing mass or speed shortens the wavelength. Everyday objects usually have extremely short wavelengths and strong environmental interactions, so their interference is not apparent in daily life.'),
 S('Aallonpituus ja rakenteen mittakaava','Wavelength and structural scale',
 'Diffraktio tulee olennaiseksi, kun aallonpituus on samaa suuruusluokkaa kuin aukkojen koko tai kideväli. Siksi pienienergisiä elektroneja voidaan käyttää atomikiteiden tutkimiseen. Lyhyempi aallonpituus voi parantaa erotuskyvyn mahdollisuutta, mutta todellista laitetta rajoittavat myös optiikka, kohina, näytteen vaurioituminen ja mittausmenetelmä.',
 'Diffraction matters when wavelength is comparable to apertures or lattice spacing. This lets relatively low-energy electrons probe atomic crystals. A shorter wavelength can improve the potential resolution, but real instruments also face limitations from optics, noise, specimen damage and the measurement method.'),
 S('Kiihdytysjännite sähköisenä säätönä','Acceleration voltage as a control',
 'Levosta lähtevän elektronin saama energia on eU. Klassisessa rajassa tästä saadaan vauhti ja liikemäärä, ja lopulta aallonpituus. Suurilla jännitteillä liike-energia ei enää ole tarkasti ½mv². Tällöin käytetään suhteellisuusteorian energia–liikemääräyhteyttä, vaikka perusyhteys λ=h/p säilyy.',
 'An electron accelerated from rest gains eU. In the classical limit this gives speed, momentum and then wavelength. At high voltages kinetic energy is no longer accurately ½mv². Relativistic energy–momentum relations are then needed, while λ=h/p remains the relevant wavelength relation.'),
 S('Ei valon etenemisnopeutta aineelle','Matter waves do not use light propagation speed',
 'Yhteys c=fλ kuvaa sähkömagneettista aaltoa tyhjiössä. Sitä ei yhdistetä ainehiukkasen de Broglie -aallonpituuteen olettamalla hiukkasen kulkevan valonnopeudella. Aineaaltojen vaihe- ja ryhmänopeuden käsitteet kuuluvat tarkempaan kvanttikuvaukseen. Tässä kurssissa liikemääräyhteys ja havaittava diffraktio riittävät.',
 'The relation c=fλ describes an electromagnetic wave in vacuum. Do not combine it with a matter wavelength by assuming the particle travels at light speed. Phase and group velocities belong to a more detailed quantum treatment. Here momentum and observed diffraction provide the needed model.')],
 [('Sama vauhti, eri massa','Same speed, different mass','Samalla vauhdilla suuremman massan aallonpituus on lyhyempi.','At the same speed, the more massive particle has the shorter wavelength.'),('Sama liikemäärä','Same momentum','Sama liikemäärän suuruus antaa saman de Broglie -aallonpituuden.','Equal momentum magnitudes give equal de Broglie wavelengths.')],
 ('Älä käytä epärelativistista elektronikaavaa ilman nopeus- tai energiarajan tarkistamista.','Check the speed or energy regime before using the nonrelativistic electron formula.'),
 ['debroglie','electron-wave'],'debroglie','20–22',
 E('Liikkuvan protonin aallonpituus','Wavelength of a moving proton','Oppikirjassa protonin vauhti on 1,0×10⁵ m/s.','The textbook proton speed is 1.0×10⁵ m/s.',[
 ('Vauhti on paljon valonnopeutta pienempi, joten p≈mv.','The speed is far below light speed, so p≈mv.',r'\lambda=\frac{6.62607015\times10^{-34}}{1.6726219\times10^{-27}\times10^5}\,\mathrm m\approx3.96\times10^{-12}\,\mathrm m')],
 'Aallonpituus on noin 4,0 pm, paljon atomien tyypillistä kokoa pienempi.','The wavelength is about 4.0 pm, far smaller than a typical atom.','20–21'))

# 2. Atomic structure and quantum applications.
L('atomic-models',1,('Atomimallien kehitys ja Rutherford','Atomic models and Rutherford scattering'),
 ('Malli muuttuu, kun uusi koe osoittaa aiemman selityksen rajat.','A model changes when experiments expose the limits of an earlier explanation.'),[
 S('Thomsonista ytimeen','From Thomson to a nucleus',
 'Elektronin löytyminen osoitti, ettei atomi ollut jakamaton. Thomsonin mallissa negatiiviset elektronit olivat jakautuneet positiivisen varauksen sisään. Malli kuvasi neutraalia kokonaisvarausta mutta ei sisältänyt pientä tiheää ydintä. Atomimalli arvioidaan sen ennusteiden ja kokeiden perusteella, ei kuvan havainnollisuuden perusteella.',
 'Discovery of the electron showed that atoms were not indivisible. Thomson placed negative electrons within distributed positive charge. This explained overall neutrality but lacked a small dense nucleus. Evaluate a model by experimental predictions, not by how familiar its picture looks.'),
 S('Suuret sirontakulmat','Large scattering angles',
 'Ohuen metallikalvon läpi kulkeneista alfahiukkasista useimmat poikkesivat vähän, mutta pieni osa sirosi suureen kulmaan. Tulos viittasi positiivisen varauksen ja suuren massan keskittymiseen pieneen tilavuuteen. Sironta aiheutuu sähköisestä vuorovaikutuksesta, eikä sitä tarvitse tulkita kiinteän pallon pintaan osumiseksi.',
 'Most alpha particles passing through a thin foil deflected little, while a small fraction scattered through large angles. This indicated that positive charge and most atomic mass occupied a small volume. Electric interaction causes the deflection; it need not represent impact against a solid ball.'),
 S('Ydin ja elektroniverho','Nucleus and electron cloud',
 'Ytimen protonit määräävät alkuaineen ja elektronien lukumäärä atomin tai ionin sähkövarauksen. Atomin koko on paljon ytimen kokoa suurempi. Arkisen aineen tilavuus ja kemia liittyvät elektronirakenteeseen, kun taas massa on pääosin ytimessä. Mittakaavakuva ei siksi voi esittää kaikkia osia samalla suurennoksella luettavasti.',
 'Nuclear protons identify the element, while electron count determines atomic or ionic charge. An atom is much larger than its nucleus. Its volume and chemistry mainly involve electronic structure, whereas most mass resides in the nucleus. A readable scale diagram cannot show every component at one magnification.'),
 S('Klassisen ratamallin puute','The classical orbit problem',
 'Klassisesti ympyräradalla oleva varaus kiihtyy ja säteilee, joten yksinkertainen elektronin planeettarata ei selitä pysyvää atomia. Myös tarkat viivaspektrit vaativat lisäselityksen. Bohrin kvanttiehdot ratkaisivat osan ongelmista vedylle, mutta nykyinen malli kuvaa elektronit kvanttitiloina eikä tarkkoina ratoina.',
 'A classically orbiting charge accelerates and radiates, so a simple planetary electron model does not explain atomic stability. Precise line spectra also require more. Bohr’s quantum conditions addressed part of the problem for hydrogen; the modern model uses quantum states rather than definite trajectories.')],
 [('Mallin näyttö','Evidence for a model','Harvinaiset suuret sirontakulmat olivat erityisen ratkaisevia.','Rare large-angle events were especially decisive.'),('Koko ja massa','Size and mass','Atomin tilavuus ei kerro, missä sen massa sijaitsee.','Atomic volume does not identify where its mass is concentrated.')],
 ('Rutherfordin tai Bohrin kuva ei ole valokuva elektronien todellisista radoista.','A Rutherford or Bohr drawing is not a photograph of actual electron paths.'),
 ['nucleus'],'rutherford','25–29',
 E('Miksi pieni ydin selittää harvinaisen suuren poikkeaman?','Why a tiny nucleus explains rare large deflections',
 'Mukailtu oppikirjan sirontakokeen tulkinta.','Adapted interpretation of the textbook scattering experiment.',[
 ('Useimmat hiukkaset kulkevat kaukaa positiivisesta ytimestä ja poikkeavat vähän.','Most particles pass far from the positive nucleus and deflect little.',''),
 ('Pieni osa kulkee lähellä ydintä, missä sähköinen vuorovaikutus on voimakas.','A small fraction passes near the nucleus where the electric interaction is strong.','')],
 'Laaja heikko taustavaraus ei selitä havaittuja suuria kulmia yhtä hyvin kuin keskittynyt ydin.','A diffuse weak charge does not explain the large angles as well as a concentrated nucleus.','26–27'))

L('hydrogen',1,('Vedyn energiatasot ja spektrisarjat','Hydrogen energy levels and spectral series'),
 ('Siirtymän energia on kahden tilan erotus; negatiivinen tasoenergia kertoo sidotusta tilasta.','Transition energy is the difference between states; negative level energy denotes binding.'),[
 S('Energiat ovat diskreettejä','Discrete bound energies',
 'Bohrin mallin sallituilla tiloilla on tietyt energiat. Vedyn perustila on alin energia ja viritystiloilla energia on suurempi. Atomia ei viritetä siirtämällä elektronia mille tahansa välienergialle. Malli kuvaa vedyn spektrin hyvin, mutta monielektroniatomien vuorovaikutukset vaativat tarkemman kvanttimallin.',
 'Allowed Bohr-model states have particular energies. Hydrogen’s ground state is lowest, and excited states have higher energy. Excitation does not place the electron at any arbitrary intermediate bound energy. The model explains hydrogen spectra well, but multielectron interactions require a more complete quantum model.'),
 S('Miksi energia on negatiivinen?','Why is the energy negative?',
 'Nollatasoksi valitaan toisistaan äärettömän kaukana oleva vapaa protoni ja levossa oleva elektroni. Sidottu atomi on tätä alemmassa energiassa. Vedyn perustilan energia on noin −13,6 eV, joten ionisaatio perustilasta vaatii 13,6 eV. Ionisaatiorajan yläpuolella elektroni voi saada myös jatkuvasti vaihtelevan liike-energian.',
 'Zero is defined as a separated free proton and an electron at rest infinitely far apart. A bound atom has lower energy. Hydrogen’s ground state is about −13.6 eV, so ground-state ionisation requires 13.6 eV. Above the ionisation threshold, the electron can also carry a continuous range of kinetic energies.'),
 S('Absorptio ja emissio tasokuvassa','Absorption and emission on a level diagram',
 'Ylöspäin suuntautuva nuoli kuvaa atomin saamaa energiaa ja alaspäin suuntautuva sen luovuttamaa energiaa. Fotonin energia on tasojen positiivinen erotus. Pudotus voi tapahtua yhtenä siirtymänä tai usean portaan ketjuna. Jälkimmäinen voi tuottaa useita fotoneja, joiden energioiden summa vastaa kokonaismuutosta.',
 'An upward arrow represents energy gained by the atom and a downward arrow energy lost. Photon energy is the positive level difference. A de-excitation can occur directly or through several steps. A cascade can emit multiple photons whose energies sum to the total change.'),
 S('Lyman, Balmer ja muut sarjat','Lyman, Balmer and other series',
 'Sarjan määrää yhteinen alempi kvanttiluku. Lymanin siirtymät päättyvät n=1-tilaan ja Balmerin n=2-tilaan. Kaikki spektrisarjojen viivat eivät ole näkyvää valoa. Tasojen väli pienenee suuren n:n alueella ja viivat lähestyvät sarjarajaa, joka liittyy alemman tilan ionisaatioenergiaan.',
 'A series shares a lower principal quantum number: Lyman ends at n=1 and Balmer at n=2. Not every spectral-series line is visible. Gaps shrink at large n and lines approach a series limit connected to ionisation from the lower state.')],
 [('Energiaero, ei tasoarvo','Gap, not absolute level','Fotonienergia ei ole ylemmän tilan negatiivinen E_n vaan kahden energian erotus.','Photon energy is the gap, not the negative E_n of the upper state.'),('Yksi tai monta fotonia','One or several photons','Kaskadi jakaa kokonaisenergian useaan sallittuun siirtymään.','A cascade distributes energy over several allowed transitions.')],
 ('Bohrin malli ei selitä kaikkia atomeja eikä oikeuta piirtämään moderneille elektroneille tarkkoja ratoja.','Bohr’s model neither describes every atom nor establishes definite modern electron orbits.'),
 ['hydrogen','transition','rydberg'],'bohr','26–29,32–35',
 E('Vedyn ensimmäinen viritys','First excitation of hydrogen','Oppikirjan tasot E₁=−13,6 eV ja E₂=−3,4 eV.','The textbook levels are E₁=−13.6 eV and E₂=−3.4 eV.',[
 ('Energiaero on positiivinen absorboituvan fotonin energia.','The positive level gap is the absorbed-photon energy.',r'\Delta E=-3.4-(-13.6)=10.2\,\mathrm{eV}'),
 ('Lasketaan vastaava tyhjiöaallonpituus.','Calculate the corresponding vacuum wavelength.',r'\lambda=\frac{hc}{10.2\,\mathrm{eV}}\approx121.6\,\mathrm{nm}')],
 'Noin 122 nm:n ultraviolettifotoni virittää atomin. Vastakkainen siirtymä emittoi samanenergisen fotonin.','An ultraviolet photon near 122 nm excites the atom; the reverse transition emits the same photon energy.','27–28,33'))

L('orbitals',1,('Kvanttimekaaninen atomi ja orbitaalit','The quantum atom and orbitals'),
 ('Orbitaali kuvaa tilaa ja paikkatodennäköisyyttä, ei elektronin rataa.','An orbital describes a state and position probability, not an electron orbit.'),[
 S('Aaltofunktio ei ole ainepilven valokuva','The wavefunction is not a cloud photograph',
 'Kvanttimekaniikassa elektronitilaa kuvataan aaltofunktiolla. Sen itseisarvon neliö antaa paikkatodennäköisyystiheyden. Tämä tiheys kertoo, miten toistuvien samanlaisten paikkamittausten tulokset jakautuvat. Se ei tarkoita pientä klassista palloa, jonka tuntematon rata olisi piirretty sumuksi.',
 'Quantum mechanics represents an electron state by a wavefunction. Its squared magnitude gives position probability density: the distribution of repeated equivalent position measurements. This is not a little classical ball whose unknown trajectory has merely been blurred into a cloud.'),
 S('Muoto ja energia','Shape and energy',
 'Orbitaalien muodot, solmupinnat ja energiat seuraavat atomin kvanttimallista. Piirretty rajapinta sisältää valitun osan paikkatodennäköisyydestä eikä ole kova atomiraja. Eri tilat voivat olla samanenergisiä yksinkertaisessa mallissa, mutta elektronien keskinäiset vaikutukset ja ulkoiset kentät voivat erottaa energioita.',
 'Orbital shapes, nodes and energies follow from the atomic quantum model. A drawn boundary encloses a chosen fraction of position probability rather than a hard atomic surface. States can share energy in a simplified model, while electron interactions and external fields can split their energies.'),
 S('Kvanttiluvut ja täyttyminen','Quantum numbers and occupation',
 'Pääkvanttiluku liittyy energian ja koon mittakaavaan, ja muut kvanttiluvut kuvaavat tilan kulmaliikemäärää ja suuntaominaisuuksia. Spin on hiukkasen sisäinen kvanttiominaisuus, ei pieni pyörivä pallo. Elektronit noudattavat Paulin kieltosääntöä; monielektroniatomin rakennetta ei saada sijoittamalla kaikkia elektroneja samaan alimpaan tilaan.',
 'The principal quantum number relates to energy and size, while other quantum numbers describe angular-momentum and orientation properties. Spin is intrinsic, not a tiny spinning ball. Electrons obey the Pauli exclusion principle; a multielectron atom cannot place every electron in the same lowest state.'),
 S('Mihin modernia mallia tarvitaan?','Why the modern model matters',
 'Elektronirakenne selittää atomien kemiallisia ominaisuuksia, jaksollisuutta, spektrien rakennetta ja aineiden sähköisiä ominaisuuksia. Lukion tasolla tärkeintä on erottaa sallitut energiatasot, siirtymät ja todennäköisyyskuvaus. Schrödingerin yhtälön ratkaisemista ei tarvita näiden käsitteiden käyttämiseen.',
 'Electronic structure explains chemistry, periodicity, spectral structure and electrical properties. At upper-secondary level the key distinctions are allowed energies, transitions and probability descriptions. Using these concepts does not require solving the Schrödinger equation.')],
 [('Amplitudi ja todennäköisyys','Amplitude and probability','Aaltofunktio voi olla kompleksinen; itse todennäköisyys on reaalinen ja epänegatiivinen.','A wavefunction can be complex; probability is real and nonnegative.'),('Mallikuvan rajaus','Limits of the picture','Orbitaalin pinta ei ole elektronin kulkureitti tai aineen kuori.','An orbital surface is neither a particle path nor a material shell.')],
 ('Älä sekoita orbitaalia Bohrin ympyrärataan tai todennäköisyystiheyttä sähkömagneettiseen aaltoon.','Do not confuse an orbital with a Bohr orbit or probability density with an electromagnetic wave.'),
 [],'orbitals','29–30',
 E('Mitä elektronipilven tiheä kohta tarkoittaa?','What does a dense region of an electron cloud mean?',
 'Oppikirjan kvanttimallin tulkinta.','Interpretation of the textbook quantum model.',[
 ('Valitaan kaksi yhtä suurta pientä avaruusaluetta.','Compare two equally small volumes of space.',''),
 ('Suurempi todennäköisyystiheys merkitsee suurempaa havaintotodennäköisyyttä saman kokoisessa tilavuudessa.','Greater probability density means greater detection probability in an equal volume.','')],
 'Kuva ennustaa mittausten jakaumaa, ei yksittäisen elektronin valmista klassista rataa.','The picture predicts a measurement distribution, not a pre-existing classical trajectory.','29–30'))

L('particles',1,('Alkeishiukkaset ja perusvuorovaikutukset','Elementary particles and fundamental interactions'),
 ('Tunnista kvarkit, leptonit ja välittäjähiukkaset sekä standardimallin rajat.','Identify quarks, leptons and mediators, and the limits of the Standard Model.'),[
 S('Aineen rakennusosat','Matter constituents',
 'Elektroni kuuluu leptoneihin. Protoni ja neutroni ovat kvarkeista ja vahvan vuorovaikutuksen kentistä koostuvia yhdistelmähiukkasia. Tavallisten atomien rakenne perustuu elektroneihin sekä ylös- ja alas-kvarkkeja sisältäviin nukleoneihin. Raskaampia kvarkkeja ja leptoneja tuotetaan esimerkiksi suurienergiaisissa törmäyksissä.',
 'Electrons are leptons. Protons and neutrons are composite particles involving quarks and strong-interaction fields. Ordinary atoms contain electrons and nucleons with up and down valence quarks. Heavier quarks and leptons can be produced in high-energy collisions.'),
 S('Kolme perhettä','Three families',
 'Kvarkkeja on kuusi lajia ja leptoneja kuusi, joista kolme on varattuja ja kolme neutriinolajeja. Protonin valenssikvarkit ovat uud ja neutronin udd. Kvarkkien murtolukuiset varaukset summautuvat nukleonien havaittuihin varauksiin. Neutriinot vuorovaikuttavat heikosti; niitä ei pidä sekoittaa neutroneihin.',
 'There are six quark flavours and six leptons, including three charged leptons and three neutrino flavours. Proton valence quarks are uud and neutron valence quarks udd. Fractional quark charges sum to the observed nucleon charges. Neutrinos interact weakly and are different from neutrons.'),
 S('Vuorovaikutukset ja välittäjät','Interactions and mediators',
 'Sähkömagneettisen vuorovaikutuksen välittäjä on fotoni, vahvan gluoni ja heikon W- ja Z-bosonit. Heikko vuorovaikutus mahdollistaa beetahajoamisen hiukkasmuunnoksia. Nukleoneja sitova ydinvoima on vahvan vuorovaikutuksen jäännösilmiö. Gravitaatio vaikuttaa massaan ja energiaan, mutta se ei sisälly tähän standardimalliin.',
 'Photons mediate electromagnetism, gluons the strong interaction, and W and Z bosons the weak interaction. Weak interactions enable particle conversions in beta decay. The force binding nucleons is a residual strong-interaction effect. Gravity acts on mass and energy but is not included in this Standard Model.'),
 S('Higgs ja avoimet kysymykset','Higgs and open questions',
 'Higgsin kenttä liittyy useiden alkeishiukkasten lepomassoihin. Se ei tarkoita kaikkien massojen syntyvän samalla tavalla: suuri osa protonin massasta liittyy vahvan vuorovaikutuksen energiaan. Fotonilla ei ole lepomassaa. Standardimalli ei yksin selitä esimerkiksi pimeän aineen koostumusta, eikä kaikkia avoimia kysymyksiä pidä esittää ratkaistuina.',
 'The Higgs field is involved in the rest masses of several elementary particles. Not all mass arises identically: much of proton mass comes from strong-interaction energy. Photons have zero rest mass. The Standard Model does not by itself identify dark matter or settle every open question.')],
 [('Yhdistelmä vai alkeishiukkanen?','Composite or elementary?','Protoni ja neutroni eivät ole nykyisessä mallissa alkeishiukkasia.','Protons and neutrons are not elementary in the current model.'),('Vuorovaikutusten kattavuus','Scope of the model','Standardimalli käsittelee kolmea kvanttivuorovaikutusta, ei täydellistä gravitaatioteoriaa.','The Standard Model covers three quantum interactions, not a complete theory of gravity.')],
 ('Neutroni on ydinhiukkanen; neutriino on leptoni. Nimet eivät tarkoita samaa hiukkasta.','A neutron is a nucleon and a neutrino is a lepton; similar names do not identify the same particle.'),
 ['quarks'],'standard-model','30–32',
 E('Protonin ja neutronin varaus','Charges of a proton and a neutron','Oppikirjan hiukkasrakenteen mukaiset valenssikvarkit.','Valence-quark content from the textbook particle model.',[
 ('Protonin kahden ylös-kvarkin ja yhden alas-kvarkin varaukset summataan.','Add two up-quark charges and one down-quark charge.',r'q_p=\left(\frac23+\frac23-\frac13\right)e=e'),
 ('Neutronilla on yksi ylös-kvarkki ja kaksi alas-kvarkkia.','A neutron has one up and two down valence quarks.',r'q_n=\left(\frac23-\frac13-\frac13\right)e=0')],
 'Protoni on positiivinen ja neutroni kokonaisuutena neutraali.','The proton is positive and the neutron is electrically neutral overall.','30–31'))

L('antimatter',1,('Antiaine, annihilaatio ja parinmuodostus','Antimatter, annihilation and pair production'),
 ('Lepomassa voi muuttua muihin energiamuotoihin, mutta energia ja liikemäärä säilyvät.','Rest mass can change into other energy forms while energy and momentum remain conserved.'),[
 S('Antihiukkanen','An antiparticle',
 'Elektronin antihiukkanen on positroni. Niiden lepomassat ovat yhtä suuret ja sähkövaraukset vastakkaiset. Antiaine ei ole lähtökohtaisesti epävakaata vain siksi, että se on antiainetta. Tavalliseen aineeseen törmääminen voi mahdollistaa annihilaation. Antihiukkasten määrittelyssä myös muut kvanttiluvut ovat merkityksellisiä.',
 'The electron’s antiparticle is the positron. They have equal rest mass and opposite electric charge. Antimatter is not inherently unstable simply because it is antimatter. Contact with ordinary matter can allow annihilation, and other quantum numbers also matter in defining antiparticles.'),
 S('Kaksi fotonia levossa olevasta parista','Two photons from a pair at rest',
 'Lähes levossa oleva elektroni–positronipari voi annihiloitua kahdeksi fotoniksi. Kumpikin saa noin 511 keV energiaa ja fotonit lähtevät vastakkaisiin suuntiin kokonaisliikemäärän säilymiseksi. Jos alkuliikemäärää on, energiat ja kulmat eivät ole täsmälleen symmetrisiä. Kaikkien hiukkaslajien annihilaatio ei rajoitu kahteen fotoniin.',
 'A nearly stationary electron–positron pair can annihilate into two photons, each about 511 keV, moving in opposite directions to conserve total momentum. Initial momentum can alter the symmetry of their energies and directions. Annihilation of arbitrary particle species is not restricted to two photons.'),
 S('Käänteinen prosessi tarvitsee kumppanin','The reverse process needs a partner',
 'Riittävän energinen fotoni voi muodostaa elektroni–positroniparin esimerkiksi ytimen sähkökentän lähellä. Lepomassoihin tarvitaan vähintään noin 1,022 MeV ja ylimäärä voi mennä liike-energioiksi. Rekyylin ottava ydin tai toinen osapuoli tarvitaan liikemäärätaseeseen. Yksi fotoni ei yksin synnytä paria tyhjiössä.',
 'A sufficiently energetic photon can create an electron–positron pair near a nuclear electric field. Rest masses require about 1.022 MeV; excess energy can become kinetic energy. A recoiling nucleus or another participant is necessary for momentum conservation. A lone photon cannot produce the pair by itself in vacuum.'),
 S('Yhteys PET-kuvaukseen','Connection to PET imaging',
 'Beetapluslähteen positroni menettää yleensä ensin liike-energiaansa ympäristöön ja annihiloituu myöhemmin elektronin kanssa. Kahden lähes vastakkaisen fotonin samanaikainen havainto paikantaa tapahtuman yhdelle suoralle. Monista tapahtumista rekonstruoidaan merkkiaineen jakauma. ',
 'A positron from a beta-plus tracer usually loses kinetic energy in the surrounding matter before annihilating with an electron. Coincident detection of two nearly opposite photons places the event on a line. Many events reconstruct tracer distribution. ')],
 [('Massa ja energia','Mass and energy','511 keV on yhden elektronin lepoenergia; massan yksikkö olisi keV/c².','511 keV is electron rest energy; mass could be expressed in keV/c².'),('Varaus säilyy','Charge is conserved','Elektronin ja positronin kokonaisvaraus on nolla ennen annihilaatiota ja sen jälkeen.','Total charge is zero before and after electron–positron annihilation.')],
 ('Älä jätä liikemäärän säilymistä pois parinmuodostuksesta tai annihilaatiosta.','Do not omit momentum conservation from pair production or annihilation.'),
 ['annihilation','pair','rest'],'antimatter','31–32,60–62,81,84',
 E('Elektronin lepoenergia','Electron rest energy','Oppikirjan massa–energiaesimerkissä elektronin massa on noin 9,109×10⁻³¹ kg.','In the textbook mass-energy example the electron mass is approximately 9.109×10⁻³¹ kg.',[
 ('Lasketaan yhden elektronin lepoenergia.','Calculate one electron’s rest energy.',r'E_0=m_ec^2\approx8.187\times10^{-14}\,\mathrm J\approx511\,\mathrm{keV}'),
 ('Lähes levossa oleva pari sisältää tämän energian kahdesti.','A nearly stationary pair contains twice this rest energy.',r'E_{\mathrm{pari}}\approx1.022\,\mathrm{MeV}')],
 'Kahden fotonin tapauksessa kumpikin saa noin 511 keV.','In the two-photon case each receives about 511 keV.','51–52'))

L('microscopy',1,('Rakenteen tutkiminen ja mikroskoopit','Probing structure and microscopy'),
 ('Säteilyn aallonpituus ja mittausmenetelmä rajaavat näkyvää yksityiskohtaa.','Probe wavelength and measurement method constrain visible detail.'),[
 S('Erotuskyky ei ole sama kuin suurennus','Resolution is different from magnification',
 'Suuri kuva ei automaattisesti paljasta lähekkäisiä rakenteita. Aaltoluonteinen diffraktio rajoittaa optisen laitteen erotuskykyä, ja lyhyempi aallonpituus voi auttaa. Myös aukon koko, poikkeamat ja kohina vaikuttavat. Mittaus kertoo lisäksi siitä suureesta, johon koetin on herkkä, ei aina suoraan kappaleen ulkonäöstä.',
 'A larger image does not automatically resolve adjacent structures. Diffraction limits an optical instrument, and a shorter wavelength can help. Aperture, aberrations and noise also matter. A measurement reveals the quantity sensed by its probe, not necessarily the object’s ordinary appearance.'),
 S('Elektronimikroskopia','Electron microscopy',
 'Elektronien lyhyt de Broglie -aallonpituus mahdollistaa näkyvää valoa pienempien rakenteiden tutkimisen. Sähköiset ja magneettiset linssit ohjaavat sädettä. Läpäisymenetelmä ja pyyhkäisymenetelmä muodostavat kuvan eri vuorovaikutuksista. Näytteen valmistelu, tyhjiö ja säteen aiheuttamat muutokset kuuluvat tuloksen tulkintaan.',
 'Short electron de Broglie wavelengths permit investigation below visible-light scales. Electric and magnetic lenses guide the beam. Transmission and scanning methods form images from different interactions. Specimen preparation, vacuum conditions and beam-induced changes affect interpretation.'),
 S('STM ja AFM','STM and AFM',
 'Tunnelointimikroskooppi mittaa kärjen ja johtavan pinnan välistä kvanttitunnelointivirtaa, joka riippuu herkästi etäisyydestä. Atomivoimamikroskooppi mittaa kärjen ja pinnan välisiä voimia ja soveltuu myös monille eristeille. Tuloksena on mitattuun vasteeseen perustuva pintakartta, ei optinen valokuva atomeista.',
 'A scanning tunnelling microscope measures quantum tunnelling current between a tip and a conducting surface, strongly dependent on separation. An atomic force microscope senses tip–surface forces and can examine many insulators. Their surface maps represent a measured response rather than optical photographs of atoms.'),
 S('Sironta ja kidevälit','Scattering and lattice spacing',
 'Säteily voi sirota säännöllisen kiteen eri tasoilta. Tietyissä suunnissa kulkumatkaerot tuottavat vahvistavaa interferenssiä. Braggin ehdosta voidaan päätellä kideväli, kun aallonpituus ja kulma tunnetaan. Kuvassa säteen kulma kidepinnasta ja kokonainen sirontakulma 2θ pidetään erillään.',
 'Waves scattered from regularly spaced crystal planes interfere constructively in certain directions. Bragg’s condition can determine plane spacing from wavelength and angle. Keep the angle to the crystal plane distinct from the full scattering angle 2θ.')],
 [('Kuva on mittaustulos','An image is a measurement','STM:n kirkkaus voi kuvata sähköistä rakennetta sekä pinnan muotoa.','STM contrast can reflect electronic structure as well as topography.'),('Pinnan kulma','Angle to the plane','Braggin θ ei ole pinnan normaalista mitattu komplementtikulma.','Bragg’s θ is not the complementary angle from the plane normal.')],
 ('Pelkkä suurennus tai pieni aallonpituus ei takaa todellisen laitteen atomierotuskykyä.','Magnification or a short wavelength alone does not guarantee atomic resolution in a real instrument.'),
 ['debroglie','bragg'],'microscope','21–22,36–38',
 E('Kidevälin laskeminen','Calculating lattice spacing','Oppikirjan Braggin mallin havainnollistus: λ=0,154 nm, ensimmäinen kertaluku ja θ=15°.','Illustration of the textbook Bragg model: λ=0.154 nm, first order and θ=15°.',[
 ('Ratkaistaan d ja käytetään kulmaa kidepinnasta.','Solve for d using the angle to the plane.',r'd=\frac{\lambda}{2\sin\theta}=\frac{0.154}{2\sin15^\circ}\,\mathrm{nm}\approx0.298\,\mathrm{nm}')],
 'Kidepintojen väli on noin 0,298 nm.','The plane spacing is about 0.298 nm.','22,38',False),True)

L('xrays',1,('Röntgenputki ja röntgenspektri','X-ray tube and X-ray spectrum'),
 ('Jarrutussäteilyn rajakohta riippuu jännitteestä; ominaisviivat kertovat anodimateriaalista.','The bremsstrahlung cutoff depends on voltage; characteristic lines identify the target material.'),[
 S('Elektronit kiihtyvät anodiin','Electrons accelerate towards the anode',
 'Röntgenputkessa kuumennettu katodi vapauttaa elektroneja ja suuri jännite kiihdyttää ne metallianodiin. Niiden energia muuttuu pääosin lämmöksi ja osin röntgensäteilyksi. Syntyvää säteilyä rajataan ja suodatetaan käyttötarkoituksen mukaan. Elektronien liike-energia saadaan sähköisen voiman tekemästä työstä.',
 'In an X-ray tube a heated cathode supplies electrons, accelerated by a large voltage towards a metal anode. Most electron energy becomes heat and some becomes X-rays. The output beam is collimated and filtered for its application. Electrical work determines the electrons’ gained kinetic energy.'),
 S('Jarrutussäteilyn jatkumo','The bremsstrahlung continuum',
 'Elektronin hidastuminen anodin sähkökentissä voi tuottaa eri energisiä fotoneja. Siksi spektrissä on jatkuva osa. Yhdellä fotonilla voi olla enintään yhden elektronin saama energia eU, mikä määrää lyhimmän aallonpituuden. Jatkumo ei ole tasainen; sen muoto riippuu muun muassa kohteesta, putkesta ja suodatuksesta.',
 'Electron deceleration in the target’s electric fields can produce photons of different energies, giving a continuum. One photon can receive at most the acquired electron energy eU, setting the shortest wavelength. The continuum is not flat; its shape depends on target, tube and filtration.'),
 S('Ominaissäteily ja kuoriaukko','Characteristic emission and shell vacancies',
 'Jos törmäys irrottaa sisäkuoren elektronin, ulomman kuoren elektroni voi täyttää aukon ja lähettää tasoeron mukaisen fotonin. Kα ja Kβ liittyvät eri lähtökuorilta K-kuorelle tapahtuviin siirtymiin. Viivojen paikat ovat ainekohtaisia. Jännitteen on riitettävä kuoriaukon tuottamiseen ennen kuin vastaava viiva voi näkyä.',
 'If impact ejects an inner-shell electron, an outer electron can fill the vacancy and emit a photon matching the level gap. Kα and Kβ involve different initial shells ending in the K shell. Their positions are material-specific. The voltage must first be sufficient to create the required shell vacancy.'),
 S('Kaksi jännitettä, sama anodi','Two voltages, one target',
 'Jännitteen kasvatus siirtää lyhytaaltoista rajakohtaa ja muuttaa säteilymäärää. Saman alkuaineen ominaisviivojen energiat pysyvät likimain samoina, vaikka viivojen voimakkuudet muuttuvat. Röntgen- ja gammasäteilyn nimet erottavat tässä syntytavan, eivät toisensa poissulkevia energia-alueita.',
 'Increasing voltage moves the short-wavelength cutoff and changes output. Characteristic-line energies for the same element remain approximately fixed while strengths can change. In this course X-ray and gamma labels distinguish origin rather than mutually exclusive energy ranges.')],
 [('Rajakohta vai piikki?','Cutoff or peak?','λ_min on suurin mahdollinen fotonienergia, ei välttämättä spektrin voimakkain kohta.','λ_min denotes the maximum possible photon energy, not necessarily the strongest part of the spectrum.'),('Kuvantaminen ja tutkimus','Imaging and analysis','Vaimeneminen tuottaa kuvaa; ominaisviivat tunnistavat alkuainetta.','Attenuation provides imaging contrast; characteristic lines identify elements.')],
 ('Älä siirrä ominaisviivoja jännitteen mukana kuten jarrutussäteilyn rajakohtaa.','Do not move characteristic lines with voltage in the same way as the continuum cutoff.'),
 ['xray','photon','ev'],'xray','37–41',
 E('Raudan ja kuparin Kα-viivat','Iron and copper Kα lines','Oppikirjan ominaisenergiat ovat 6,40 keV raudalle ja 8,04 keV kuparille.','The textbook characteristic energies are 6.40 keV for iron and 8.04 keV for copper.',[
 ('Sama energia–aallonpituusyhteys antaa molemmat viivat.','The same energy–wavelength relation gives both lines.',r'\lambda_{\mathrm{Fe}}=\frac{hc}{6.40\,\mathrm{keV}}\approx194\,\mathrm{pm}'),
 ('Suurempi energia tuottaa lyhyemmän aallonpituuden.','The higher energy gives the shorter wavelength.',r'\lambda_{\mathrm{Cu}}=\frac{hc}{8.04\,\mathrm{keV}}\approx154\,\mathrm{pm}')],
 'Aineet erotetaan viivojen paikoista; kuparin annettu fotoni on energisempi.','Line positions distinguish the elements; the specified copper photon is more energetic.','40–41'))

L('laser',1,('Laser ja kvanttirakenteiden sovellukset','Lasers and quantum-structure applications'),
 ('Stimuloitu emissio, pumppaus ja resonanssi tuottavat hallittua valoa.','Stimulated emission, pumping and resonance produce controlled light.'),[
 S('Spontaani ja stimuloitu emissio','Spontaneous and stimulated emission',
 'Virittynyt atomi voi emittoida fotonin spontaanisti. Sopivan energinen fotoni voi myös stimuloida virittyneen tilan purkautumista samaan säteilymoodiin. Syntyvä säteily vahvistaa tätä moodia. Atomista saatu energia on ensin tuotava systeemiin; laser ei luo energiaa ilman syöttöä.',
 'An excited atom can emit spontaneously. A photon of suitable energy can also stimulate decay into the same radiation mode, amplifying that mode. Energy released by the atoms must first be supplied to the system; a laser does not create energy without input.'),
 S('Populaatioinversio ja pumppaus','Population inversion and pumping',
 'Tavallisessa lämpötasapainossa alempia tiloja on usein enemmän miehitettynä, jolloin absorptio vastustaa vahvistusta. Laserin toiminnassa ylläpidetään sopivien tasojen populaatioinversiota pumppaamalla energiaa esimerkiksi sähköisesti tai optisesti. Pitkäikäinen viritystila voi helpottaa inversion muodostamista. Todelliset laserit käyttävät eri materiaaleja ja tasorakenteita.',
 'In ordinary thermal equilibrium lower states are often more populated, so absorption competes with amplification. Pumping, electrically or optically, maintains an appropriate population inversion. A long-lived excited state can help establish it. Real lasers use different materials and level structures.'),
 S('Peilit ja moodin valinta','Mirrors and mode selection',
 'Resonaattorin peilit palauttavat osan valosta vahvistavaan aineeseen. Osittain läpäisevän peilin kautta saadaan ulostulosäde. Vahvistus ja häviöt määräävät toiminnan kynnyksen ja spektrin. Laservalo on usein kapeakaistaista, suuntautunutta ja koherenttia, mutta nämä ovat eri ominaisuuksia eikä todellisen laserin spektri ole täysin nollaleveä.',
 'Resonator mirrors return part of the light through the gain medium. A partly transmitting mirror provides output. Gain and losses determine threshold and spectrum. Laser light is often narrow-band, directional and coherent; these are different properties, and a real laser does not have exactly zero spectral width.'),
 S('Sovelluksen tarvitsema ominaisuus','The property an application needs',
 'Kuituviestinnässä hyödynnetään ohjattua optista signaalia, mittauksissa hallittua vaihetta ja taajuutta sekä työstössä keskittyvää tehoa. Puolijohteiden LEDit ja laserit liittyvät myös kvanttitiloihin, mutta LED ei tavallisesti tuota laservalon kaltaista koherenssia. Sovelluksen selityksessä nimetään tarvittava ominaisuus yleisen laserkehun sijaan.',
 'Fibre communication uses a controlled optical signal, metrology exploits controlled phase and frequency, and machining uses concentrated power. Semiconductor LEDs also involve quantum states, but do not ordinarily provide laser-like coherence. Explain which specific property the application requires.')],
 [('Energia syötetään ensin','Energy is supplied first','Pumppaus ylläpitää viritystä ja ulostuloon luovutettavaa energiaa.','Pumping maintains excitation and the energy available for output.'),('Koherenssi ja väri','Coherence and colour','Sama taajuus ei yksin tarkoita vakaata vaihe-eroa.','Equal frequency alone does not guarantee a stable phase relation.')],
 ('Stimuloitu emissio ei riko energian säilymistä: lisäfotonin energia tulee virittyneestä aineesta.','Stimulated emission conserves energy: the extra photon obtains energy from the excited medium.'),
 ['transition','photon'],'laser','41–43',
 E('Laserin energiavaihe','A laser energy step','Oppikirjan stimuloidun emission mallissa viritystilan ja alemman tilan ero on esimerkiksi 2,0 eV.','In an illustration of the textbook stimulated-emission model, the relevant gap is 2.0 eV.',[
 ('Fotonin energia tulee tasoerosta.','Photon energy comes from the level gap.',r'\lambda=\frac{hc}{2.0\,\mathrm{eV}}\approx620\,\mathrm{nm}')],
 'Kyseisen siirtymän valo on noin 620 nm. Pumppaus tuo energiaa vahvistavaan aineeseen.','The transition light is about 620 nm; pumping supplies energy to the medium.','41–43',False))

L('quantum-computing',1,('Kubitit, interferenssi ja kvanttilaskenta','Qubits, interference and quantum computing'),
 ('Superpositio ei tarkoita kaikkien klassisten vastausten lukemista yhdellä mittauksella.','Superposition does not let one measurement read every classical answer.'),[
 S('Bitti ja kubitti','Bit and qubit',
 'Klassinen bitti antaa lukutilanteessa arvon 0 tai 1. Kubitin tilaa kuvataan kahden perustilan amplitudien avulla. Amplitudit sisältävät sekä suuruutta että vaihetta; mittaus antaa yhden tuloksen. Pelkät 0:n ja 1:n todennäköisyydet eivät kuvaa kaikkea vaiheeseen liittyvää kvanttitietoa.',
 'A classical bit reads as 0 or 1. A qubit state uses amplitudes for two basis states. Their magnitudes and phases matter, while measurement produces one outcome. The probabilities of 0 and 1 alone do not describe all phase-related quantum information.'),
 S('Portit ja interferenssi','Gates and interference',
 'Kvanttiportit muuttavat amplitudien rakennetta. Algoritmi voi vahvistaa haluttuja ja heikentää muita tuloksia interferenssin avulla. Jokainen yksittäinen portti ei kuitenkaan kasvata oikean vastauksen todennäköisyyttä. Superpositiosta ei lueta kaikkia haaroja erillisinä vastauksina; hyöty riippuu tarkasti suunnitellusta algoritmista ja ongelmasta.',
 'Quantum gates transform amplitudes. An algorithm can use interference to enhance desired outcomes and suppress others. Each individual gate need not increase success probability. A superposition does not provide separately readable answers from every branch; useful advantage depends on the algorithm and problem.'),
 S('Lomittuminen ja mittaus','Entanglement and measurement',
 'Lomittuneen yhdistelmän yhteistilaa ei voida esittää erillisten osatilojen tulona. Mittaustuloksissa voi siksi olla klassisesta mallista poikkeavia korrelaatioita. Lomittuminen ei anna ohjattavaa valoa nopeampaa viestikanavaa. Mittauksen satunnaisuus ei myöskään estä kaikkia kvanttipiirejä tuottamasta joissakin tilanteissa varmaa tulosta.',
 'An entangled joint state cannot be written as a product of separate subsystem states. This allows correlations beyond a classical description, without controllable faster-than-light messaging. Measurement randomness also does not prevent every circuit from producing a deterministic outcome in suitable cases.'),
 S('Laitteisto ja virheet','Hardware and errors',
 'Ympäristön vuorovaikutukset ja epätarkat portit aiheuttavat virheitä ja koherenssin menetystä. Eristys, kalibrointi ja virheenkorjaus ovat siksi keskeisiä. Jotkin laitteistot vaativat erittäin matalia lämpötiloja, mutta kaikki kvanttilaskennan toteutukset eivät perustu samaan jäähdytykseen. Kvanttitietokone ei ole kaikkien tavallisten laskujen yleinen nopeutin.',
 'Environmental interactions and imperfect gates cause errors and loss of coherence. Isolation, calibration and error correction are central. Some hardware requires extremely low temperatures, while other implementations use different conditions. A quantum computer is not a universal accelerator for every ordinary calculation.')],
 [('Vaihe ratkaisee','Phase matters','Samat mittaustodennäköisyydet voivat kätkeä eri interferenssikäyttäytymisen.','Equal measurement probabilities can hide different interference behaviour.'),('Hyöty on ongelmakohtainen','Advantage is problem-specific','Esimerkiksi rakenteellisen lukuteorian ja järjestämättömän haun algoritmit antavat eri tyyppisiä hyötyjä.','Structured number-theory and unstructured-search algorithms offer different kinds of advantages.')],
 ('Älä kuvaa kvanttilaskentaa kaikkien mahdollisten vastausten välittömänä tulostamisena.','Do not describe quantum computing as instantly printing every possible answer.'),
 [],'qubit','43–46',
 E('Miksi pelkkä 50–50-tulos ei määritä tilaa?','Why a 50–50 outcome does not define the state',
 'Oppikirjan superpositiokeskustelun täsmennys: kaksi kubittitilaa voi antaa perustilamittauksessa samat osuudet.','Clarification of the textbook superposition discussion: two qubit states can give equal basis-measurement proportions.',[
 ('Molemmat tilat voivat antaa tulokset 0 ja 1 yhtä usein.','Both states can yield 0 and 1 equally often.',''),
 ('Niiden suhteellinen vaihe voi silti olla eri, jolloin seuraava portti tuottaa erilaisen jakauman.','Their relative phase can still differ, so a later gate can produce different distributions.','')],
 'Kvanttitilan kuvaus tarvitsee amplitudit ja vaiheen, ei vain yhtä todennäköisyyslistaa.','A quantum state requires amplitude and phase information, not just one probability list.','43–46',False),True)

# 3. Nuclear structure, transformations and radioactive decay.
L('nuclei',2,('Ytimet, isotoopit ja ydinvoima','Nuclei, isotopes and nuclear forces'),
 ('Alkuaineen määrää Z; isotoopin määrää protonien ja neutronien yhdistelmä.','Z defines the element; the proton–neutron combination identifies the isotope.'),[
 S('Nuklidin tunnistaminen','Identifying a nuclide',
 'Protoni ja neutroni ovat nukleoneja. Järjestysluku Z on protonien määrä ja massaluku A niiden sekä neutronien yhteismäärä. Saman alkuaineen isotoopeilla on sama Z mutta eri neutronimäärä. Ionin varaus puolestaan muuttuu elektronien lukumäärän mukana ilman, että ydin välttämättä muuttuu.',
 'Protons and neutrons are nucleons. Atomic number Z counts protons; mass number A counts all protons and neutrons. Isotopes share Z but differ in neutron number. Ionic charge changes with electron count without necessarily changing the nucleus.'),
 S('Mikä sitoo ytimen?','What binds a nucleus?',
 'Positiiviset protonit hylkivät sähköisesti. Lyhyen kantaman ydinvoima sitoo nukleoneja ja on vahvan vuorovaikutuksen jäännösilmiö. Ytimen vakaus riippuu protonien ja neutronien yhdistelmästä sekä energiarakenteesta. Raskaammat vakaat ytimet tarvitsevat yleensä suhteessa enemmän neutroneja, mutta yksinkertainen N=Z ei ole yleinen vakaussääntö.',
 'Positive protons repel electrically. A short-range residual strong force binds nucleons. Stability depends on the proton–neutron combination and energy structure. Heavier stable nuclei generally need relatively more neutrons, so N=Z is not a universal stability condition.'),
 S('Nuklidikartta','The nuclide chart',
 'Nuklidikartassa vaaka-akselina voi olla neutronimäärä ja pystyakselina protonimäärä. Tällöin alfahajoaminen siirtää kaksi askelta vasemmalle ja alas, beetamiinus yhden vasemmalle ja ylös. Kartan akselit tarkistetaan ennen nuolten tulkintaa. Vakausvyöhyke auttaa ymmärtämään hajoamisen suuntaa, mutta energiat ratkaisevat mahdolliset kanavat.',
 'A nuclide chart can use neutron number horizontally and proton number vertically. Alpha decay then moves two steps left and down; beta-minus moves one left and one up. Check the axes before interpreting arrows. The stability band helps explain directions, but energetics determines allowed channels.'),
 S('Näytteen määrä ja yhden ytimen rakenne','A sample versus one nucleus',
 'Hajoamislaissa N tarkoittaa näytteen jäljellä olevien emoydinten lukumäärää, ei yhden ytimen neutroneja. Samoin A voi tarkoittaa aktiivisuutta tai massalukua. Isotooppiseoksen laskussa ensin määritetään kiinnostavan nuklidin massa. Vasta siitä lasketaan atomien tai ydinten määrä.',
 'In the decay law N counts surviving parent nuclei in a sample, not neutrons in one nucleus. A can similarly denote activity or mass number. For an isotope mixture first determine the mass of the nuclide of interest, then calculate its atom or nucleus count.')],
 [('Isotooppi ja ioni','Isotope and ion','Neutronin vaihto muuttaa isotooppia, elektronin poisto ionisoi.','Changing a neutron changes isotope; removing an electron ionises.'),('Massaluku ei ole massa','Mass number is not mass','A on kokonaisluku, vaikka atomimassa u-yksiköissä ei yleensä ole täsmälleen A.','A is an integer, although atomic mass in u is not generally exactly A.')],
 ('Määrittele A:n ja N:n merkitys uudelleen aina, kun siirryt ytimen rakenteesta näytteen aktiivisuuteen.','Redefine A and N when moving from nuclear structure to sample activity.'),
 ['nucleus','sample-number'],'nucleus','49–50,68–69',
 E('Uraani-isotoopin ydinten lukumäärä','Counting uranium-isotope nuclei','Oppikirjan 10 g:n näytteessä on 2,0 massaprosenttia uraani-235:tä.','The textbook 10 g sample contains 2.0 mass percent uranium-235.',[
 ('Erotetaan isotoopin massa koko näytteestä.','Separate isotope mass from total sample mass.',r'm=0.020\times10\,\mathrm g=0.20\,\mathrm g'),
 ('Käytetään moolimassaa noin 235,044 g/mol.','Use molar mass about 235.044 g/mol.',r'N=\frac{0.20}{235.044}N_A\approx5.12\times10^{20}')],
 'Näytteessä on noin 5,1×10²⁰ uraani-235-ydintä.','The sample contains about 5.1×10²⁰ uranium-235 nuclei.','68–69'))

L('mass-energy',2,('Massa, energia ja ydinreaktion Q','Mass, energy and reaction Q'),
 ('Energia riippuu kaikkien lähtö- ja lopputuotteiden massataseesta.','Reaction energy depends on the mass balance of all reactants and products.'),[
 S('Lepomassa on energiaa','Rest mass represents energy',
 'Systeemillä on lepomassaan liittyvä lepoenergia mc². Reaktion jälkeen pienempi kokonaislepomassa voi näkyä suurempana liike-energiana tai säteilynä. Kokonaisenergia ei häviä eikä synny tyhjästä. Fotonien lepoenergia on nolla, mutta niiden energia kuuluu silti täydelliseen energiataseeseen.',
 'A system has rest energy mc². A reaction with lower total product rest mass can release energy as motion or radiation. Total energy is conserved. Photons have zero rest mass but their energy still belongs in the full energy balance.'),
 S('Massavaje ja reaktioenergia','Mass difference and reaction energy',
 'Q lasketaan lähtöhiukkasten lepomassojen summasta vähentämällä tuotteiden summa ja kertomalla c²:llä. Positiivinen Q vapauttaa energiaa; negatiivinen vaatii energiaa. Positiivinen arvo ei yksin takaa nopeaa tai spontaania tapahtumaa, sillä esimerkiksi Coulombin este ja sallitut kvanttisiirtymät vaikuttavat.',
 'Q is the initial rest-mass sum minus the final sum, multiplied by c². Positive Q releases energy; negative Q requires input. A positive value alone does not guarantee a fast or spontaneous event because Coulomb barriers and allowed quantum transitions also matter.'),
 S('Säilymislait tarkistetaan','Check conservation laws',
 'Reaktioyhtälö säilyttää sähkövarauksen, kokonaisenergian ja liikemäärän. Tavallisissa ydinreaktioissa nukleonimäärä voidaan tarkistaa massalukujen summasta. Myös vapautuvat neutronit, elektronit, neutriinot ja fotonit huomioidaan. Pelkkä alkuaineiden nimien täsmääminen ei riitä fysikaalisesti täydelliseksi yhtälöksi.',
 'Reaction equations conserve charge, total energy and momentum. For ordinary nuclear reactions, summed mass numbers check nucleon count. Include emitted neutrons, electrons, neutrinos and photons. Matching element names alone does not make an equation physically complete.'),
 S('Mikä massa taulukossa on?','Which mass is tabulated?',
 'Taulukko voi antaa neutraalin atomin massan eikä paljaan ytimen massaa. Elektronien massojen on kumouduttava tai ne on korjattava erikseen. Tämä on erityisen tärkeää beetaplusreaktiossa, jonka Q-arvo atomimassoista sisältää kahden elektronin lepoenergian vähennyksen. Ydinmassoja ja atomimassoja ei sekoiteta huomaamatta.',
 'Tables may list neutral-atom rather than bare-nucleus masses. Electron masses must cancel or be corrected explicitly. This is especially important for beta-plus Q values from atomic masses, which require subtracting two electron rest energies. Do not silently mix nuclear and atomic masses.')],
 [('Q:n merkki','Sign of Q','Q:n positiivisuus kertoo energian vapautumisesta, ei reaktion automaattisesta nopeudesta.','Positive Q indicates energy release, not an automatically rapid reaction.'),('Pieni massa, suuri energia','Small mass, substantial energy','c² on suuri muuntokerroin; massavajeen yksikkö pitää säilyttää laskussa.','c² is a large conversion factor; retain mass units throughout.')],
 ('Massavaje kilogrammoina tai u-yksiköissä ei vielä ole energiaa: tarvitaan c² tai vastaava muuntokerroin.','A mass difference in kg or u is not yet energy; multiply by c² or the corresponding conversion factor.'),
 ['rest','q'],'reaction-energy','49–54',
 E('Lämpöenergian elektronivastaavuus','Electron rest-energy equivalent of heat','Oppikirjassa noin 4180 J vastaa kilogramman veden yhden asteen lämpenemistä.','In the textbook, about 4180 J corresponds to warming one kilogram of water by one degree.',[
 ('Yhden elektronin lepoenergia on noin 8,187×10⁻¹⁴ J.','One electron has rest energy approximately 8.187×10⁻¹⁴ J.',r'N_{\mathrm{vastaava}}=\frac{4180}{8.187\times10^{-14}}\approx5.11\times10^{16}')],
 'Energia vastaa noin 5,1×10¹⁶ elektronin lepoenergiaa. Tavallinen veden lämmitys ei kuitenkaan kuluta elektroneja tällä tavalla.','The energy equals the rest energy of about 5.1×10¹⁶ electrons; ordinary water heating does not consume electrons this way.','51–52'))

L('binding',2,('Sidosenergia ja sidososuuskäyrä','Binding energy and the binding curve'),
 ('Sidottu ydin on erillisiä nukleoneja kevyempi; sidososuus auttaa vertaamaan ytimiä.','A bound nucleus is lighter than its separated nucleons; binding per nucleon enables comparison.'),[
 S('Mitä sidosenergia tarkoittaa?','What binding energy means',
 'Sidosenergia on energia, joka tarvitaan ytimen hajottamiseen vapaiksi nukleoneiksi. Sama energia vapautuu vastakkaisessa ideaaliprosessissa. Sidotun ytimen massa on siksi pienempi kuin sen erillisten nukleonien massojen summa. Tämä positiivinen sidosenergia ei ole sama kuin Bohrin elektronin negatiivinen tasoenergia valitusta nollatasosta.',
 'Binding energy is the energy needed to separate a nucleus into free nucleons; the reverse ideal process releases it. The bound nucleus is therefore lighter than the sum of separated nucleon masses. This positive binding energy is different from a Bohr electron’s negative level energy relative to its chosen zero.'),
 S('Ydinmassa ja atomimassa','Nuclear and atomic masses',
 'Protoni- ja neutronimassoista laskettavaan massavajeeseen tarvitaan paljaan ytimen massa. Jos käytetään neutraalin atomin massaa, voidaan käyttää vetyatomin massaa protonin sijaan tai vähentää elektronit johdonmukaisesti. Elektronien pienten sidosenergioiden sivuuttaminen mainitaan likimääräisen mallin oletuksena.',
 'A mass defect based on proton and neutron masses requires the bare nuclear mass. With neutral-atom masses one can use hydrogen-atom mass instead of proton mass or account for electrons consistently. Neglecting small electronic binding energies is an explicit approximation.'),
 S('Miksi energia jaetaan massaluvulla?','Why divide by mass number?',
 'Sidososuus on energia nukleonia kohti. Se kasvaa kevyistä ytimistä rauta–nikkeli-alueelle ja pienenee hitaasti raskaammilla ytimillä. Käyrä selittää, miksi monien kevyiden ydinten fuusio ja hyvin raskaiden ydinten fissio voivat vapauttaa energiaa. Tarkka Q-arvo vaatii silti kaikkien reaktio-osapuolten massat.',
 'Binding energy per nucleon rises from light nuclei towards the iron–nickel region and gradually falls for heavier nuclei. This explains why many light-nucleus fusion reactions and heavy-nucleus fissions can release energy. Exact Q still requires the masses of every participant.'),
 S('Käyrä ei ole kaikkien reaktioiden sääntö','The curve is not a rule for every reaction',
 'Kaikki kevyiden ydinten yhdistymiset eivät ole eksotermisiä. Mahdolliset tuotteet, neutronit, viritystilat ja tarvittava sisääntuloenergia ratkaisevat. Huippualueen yksittäinen korkein sidososuus ei yksin määrää tähtien alkuainejakaumaa. Reaktioverkot ja eri kanavien nopeudet ovat myös olennaisia.',
 'Not every combination of light nuclei is exothermic. Possible products, neutrons, excited states and input energy determine the result. The single highest point of the binding curve alone does not determine stellar element abundances; reaction networks and rates also matter.')],
 [('Koko ydin vai nukleoni?','Whole nucleus or one nucleon?','E_b on kokonaisenergia, b on energia nukleonia kohti.','E_b is total energy; b is energy per nucleon.'),('Vakauden tarkempi rakenne','Detailed stability','Käyrän yleinen muoto ei korvaa isotooppikohtaista massatietoa.','The broad curve does not replace isotope-specific mass data.')],
 ('Älä kirjoita sidosenergian yksiköksi u tai MeV/c²: ne ovat massan yksiköitä.','Do not express binding energy in u or MeV/c²; those are mass units.'),
 ['binding','specific-binding'],'binding','54–56',
 E('Rauta-56:n sidososuus','Binding per nucleon for iron-56','Oppikirjan massatase antaa massavajeen noin 0,528460 u.','The textbook mass accounting gives a mass defect about 0.528460 u.',[
 ('Muutetaan massavaje sidosenergiaksi.','Convert mass defect to binding energy.',r'E_b=(0.528460\,\mathrm u)c^2\approx492.26\,\mathrm{MeV}'),
 ('Jaetaan 56 nukleonille.','Divide among 56 nucleons.',r'b=\frac{492.26}{56}\approx8.79\,\mathrm{MeV/nucleon}')],
 'Koko ytimen sidosenergia on noin 492 MeV ja sidososuus noin 8,79 MeV/nukleoni.','Total binding is about 492 MeV; binding per nucleon is about 8.79 MeV.','55–56'))

L('alpha',2,('Alfahajoaminen ja rekyyli','Alpha decay and recoil'),
 ('Alfahiukkanen vie neljä nukleonia; energia jakautuu myös tytärytimen liikkeeseen.','An alpha particle removes four nucleons; the daughter also receives kinetic energy.'),[
 S('Mikä muuttuu?','What changes?',
 'Alfahiukkanen on helium-4-ydin, jossa on kaksi protonia ja kaksi neutronia. Emoytimen massaluku pienenee neljällä ja järjestysluku kahdella. Tytär on siten eri alkuaine. Alfahiukkanen ei ole neutraali heliumatomi heti syntyessään, vaikka se voi myöhemmin siepata elektroneja ympäristöstään.',
 'An alpha particle is a helium-4 nucleus with two protons and two neutrons. Parent mass number drops by four and atomic number by two, producing a different element. The emitted alpha is not initially a neutral helium atom, although it can later acquire environmental electrons.'),
 S('Kvanttitunnelointi','Quantum tunnelling',
 'Ytimen sisäisen sidonnan ja sähköisen hylkimisen yhdistelmä muodostaa potentiaalirakenteen, jonka klassinen este voi estää hiukkasen poistumisen. Kvanttitunnelointi mahdollistaa läpäisyn tietyllä todennäköisyydellä. Se auttaa selittämään, miksi samaa lajia olevat ytimet hajoavat satunnaisesti ja eri nuklidien puoliintumisajat voivat poiketa valtavasti.',
 'Nuclear attraction and electric repulsion create a potential barrier that can prevent classical escape. Quantum tunnelling allows passage with a certain probability. It helps explain random decay of otherwise equivalent nuclei and the enormous differences between nuclide half-lives.'),
 S('Energia ei mene kokonaan alfalle','The alpha does not receive all Q',
 'Aluksi levossa olevan emoytimen kokonaisliikemäärä on nolla. Alfahiukkanen ja tytärydin saavat vastakkaiset liikemäärät. Kevyempi alfahiukkanen saa suuremman osan liike-energiasta, mutta rekyyliytimeen jää myös energiaa. Jos tytär syntyy virittyneenä, osa kokonaisenergiasta jää viritykseen ja voi vapautua myöhemmin gammasäteilynä.',
 'An initially stationary parent has zero total momentum, so alpha and daughter acquire opposite momenta. The lighter alpha receives most kinetic energy, but daughter recoil is nonzero. If the daughter is excited, some energy remains as excitation and may later be emitted as gamma radiation.'),
 S('Viivat ja vuorovaikutus','Lines and interaction with matter',
 'Sallitut tytärytimen tilat antavat erillisiä alfan energiaviivoja. Varattu raskas alfahiukkanen ionisoi tiheästi ja kulkee tavallisesti lyhyen matkan. Ulkoinen läpäisevyys ja sisäisen altistuksen merkitys ovat eri asioita. Suojausta ei päätellä vain hiukkasen nimestä vaan myös energiasta ja altistusreitistä.',
 'Allowed daughter states produce distinct alpha-energy lines. A heavy charged alpha ionises densely and usually travels a short distance. External penetration and internal exposure are different issues. Interpretation depends on energy and exposure route, not just the particle name.')],
 [('Säilyvä liikemäärä','Conserved momentum','Yhtäsuuret liikemäärät eivät tarkoita yhtäsuuria liike-energioita eri massoilla.','Equal momentum magnitudes do not imply equal kinetic energies for unequal masses.'),('Gammasiirtymä myöhemmin','A later gamma transition','Alfan energialinja ja gamman energia eivät yleisesti ole sama suure.','An alpha-energy line and a gamma energy are generally different quantities.')],
 ('Q ei ole suoraan alfahiukkasen energia, jos tytärytimen rekyyliä tai viritystä ei ole huomioitu.','Q is not directly the alpha energy when daughter recoil or excitation matters.'),
 ['alpha','q'],'alpha','58–60,66–67',
 E('Rekyyli pienentää alfan energiaa','Recoil reduces alpha energy','Oppikirjan kanavassa liike-energiaksi on käytettävissä Q=8,54 MeV; massat ovat noin 4,0015 u ja 208,9822 u.','For the textbook channel Q=8.54 MeV is available as kinetic energy; masses are about 4.0015 u and 208.9822 u.',[
 ('Liikemäärän säilyminen yhdistetään epärelativistisiin liike-energioihin.','Combine momentum conservation with nonrelativistic kinetic energies.',r'E_\alpha=Q\frac{m_{\mathrm{tytar}}}{m_{\mathrm{tytar}}+m_\alpha}\approx8.38\,\mathrm{MeV}'),
 ('Loppu on rekyyliytimen liike-energiaa.','The remainder is daughter recoil energy.',r'E_{\mathrm{rekyyli}}\approx8.54-8.38=0.16\,\mathrm{MeV}')],
 'Alfalle tulee noin 8,38 MeV ja rekyyliytimeen noin 0,16 MeV.','The alpha receives about 8.38 MeV and daughter recoil about 0.16 MeV.','66–67'))

L('beta',2,('Beetahajoaminen ja elektronisieppaus','Beta decay and electron capture'),
 ('Heikko vuorovaikutus muuttaa protoni–neutronisuhdetta massalukua muuttamatta.','Weak interactions alter the proton–neutron balance without changing mass number.'),[
 S('Beetamiinus','Beta minus',
 'Beetamiinuksessa ytimen neutroni muuttuu protoniksi sekä syntyvät elektroni ja elektronin antineutriino. Massaluku säilyy, järjestysluku kasvaa yhdellä ja neutronimäärä pienenee yhdellä. Beetaelektroni ei ollut valmiina ytimen elektronina. Tytärydin voi syntyä joko perustilaan tai viritystilaan.',
 'In beta-minus decay a nuclear neutron converts into a proton, creating an electron and electron antineutrino. Mass number stays fixed, atomic number rises by one and neutron count falls by one. The beta electron was not a pre-existing nuclear electron. The daughter can be formed in its ground or an excited state.'),
 S('Beetaplus','Beta plus',
 'Beetaplussassa sallitun ytimen protoni muuttuu neutroniksi ja syntyvät positroni sekä elektronin neutriino. Z pienenee yhdellä. Tämä ei ole vapaan protonin spontaani hajoamiskanava. Atomimassoja käytettäessä positronin muodostuksen energiaehto vaatii huolellisen elektronimassojen kirjanpidon. Positroni hidastuu aineessa ja annihiloituu myöhemmin.',
 'In beta-plus decay an energetically allowed nuclear proton converts to a neutron, emitting a positron and electron neutrino. Z decreases by one. This is not spontaneous decay of a free proton. Atomic-mass energy accounting must handle electron masses carefully. The positron slows in matter before later annihilation.'),
 S('Elektronisieppaus','Electron capture',
 'Ydin voi siepata atomin sisäkuoren elektronin, jolloin protoni muuttuu neutroniksi ja syntyy neutriino. Massaluku säilyy ja Z pienenee yhdellä kuten beetaplussassa. Elektronikuoren aukon täyttyminen voi tuottaa ominaisröntgensäteilyä tai Auger-elektroneja. Ytimen gammasäteily on mahdollinen vain, jos tytär jää virittyneeksi.',
 'A nucleus can capture an inner-shell electron, converting a proton to a neutron and emitting a neutrino. A stays fixed and Z decreases by one, as in beta-plus decay. Filling the atomic vacancy can generate characteristic X-rays or Auger electrons. Nuclear gamma emission occurs only if the daughter is excited.'),
 S('Jatkuva beetaspektri','The continuous beta spectrum',
 'Beetahajoamisen energia jakautuu elektronin tai positronin, neutriinon ja rekyyliytimen kesken. Siksi beetaenergialla on jatkuva jakauma ja kanavalle ominainen päätepiste. Tämä ei riko energian säilymistä. Gamma- ja alfaviivojen diskreetti rakenne sekä beetaspektrin jatkumo pitää erottaa toisistaan.',
 'Beta-decay energy is shared among the electron or positron, neutrino and recoiling daughter. Beta energy therefore has a continuous distribution with a channel-specific endpoint. Energy remains conserved. Distinguish that continuum from discrete gamma and alpha lines.')],
 [('Kolme tapaa muuttaa Z:aa','Three ways to change Z','β⁻ nostaa Z:aa; β⁺ ja elektronisieppaus pienentävät sitä.','β⁻ increases Z; β⁺ and electron capture decrease it.'),('Neutriino tarvitaan','The neutrino matters','Elektroni ei yksin kanna koko vapautuvaa energiaa ja liikemäärää.','The electron alone does not carry all released energy and momentum.')],
 ('Elektronisieppaus ei aina lähetä ydingammaa, eikä beetaelektroni ole irronnut atomin elektronikuoresta.','Electron capture does not always emit nuclear gamma, and a beta electron does not originate from the atomic shell.'),
 ['beta','capture'],'beta','60–63',
 E('Hiili-14 muuttuu typeksi','Carbon-14 becomes nitrogen','Oppikirjan beetamiinusmalli sovelletaan hiili-14:ään.','Apply the textbook beta-minus model to carbon-14.',[
 ('Massaluku 14 säilyy ja järjestysluku kasvaa kuudesta seitsemään.','A remains 14 and Z increases from six to seven.',r'{}^{14}_6\mathrm C\longrightarrow{}^{14}_7\mathrm N+e^-+\bar\nu_e'),
 ('Neutronien määrä muuttuu kahdeksasta seitsemään.','Neutron count changes from eight to seven.',r'N_{\mathrm{ennen}}=14-6=8,\qquad N_{\mathrm{j\ddot alkeen}}=14-7=7')],
 'Tuote on typpi-14; varaus säilyy, koska protonimäärän lisäys vastaa elektronin negatiivista varausta.','The product is nitrogen-14; the extra proton charge is balanced by the emitted electron.','60–63',False))

L('gamma',2,('Gammasäteily ja ytimen energiatasot','Gamma radiation and nuclear levels'),
 ('Gamma muuttaa ytimen energiatilaa mutta ei protoni- tai neutronimäärää.','Gamma emission changes nuclear energy without changing proton or neutron count.'),[
 S('Ydin voi olla virittynyt','A nucleus can be excited',
 'Ytimellä on kvantittuneita energiatiloja kuten atomilla, mutta tyypillinen energiaskaala on erilainen. Virittynyt ydin voi purkautua emittoimalla gammafotonin. Tässä prosessissa A ja Z säilyvät. Viritystila voi syntyä esimerkiksi alfa- tai beetahajoamisen tai neutronisieppauksen jälkeen.',
 'Nuclei have quantised energy levels, with a different typical energy scale from electronic atoms. An excited nucleus can emit a gamma photon while A and Z remain unchanged. Alpha or beta decay and neutron capture can leave such excited states.'),
 S('Tasojen ero ja rekyyli','Level gap and recoil',
 'Gammafotonin energia on likimain ylemmän ja alemman tason erotus. Täsmällinen energiatase sisältää myös rekyyliytimen liike-energian. Lukion tavallisessa laskussa pieni rekyylikorjaus voidaan sivuuttaa ilmoitettuna approksimaationa. Fotonin aallonpituus saadaan samasta hc/E-yhteydestä kuin muullekin sähkömagneettiselle säteilylle.',
 'Gamma energy approximately equals the upper-to-lower level gap. Exact accounting includes nuclear recoil kinetic energy. The small correction is often neglected in an explicitly stated school-level approximation. Wavelength follows the same hc/E relation as other electromagnetic radiation.'),
 S('Yksi purkautuminen tai kaskadi','Direct transition or cascade',
 'Ydin voi siirtyä suoraan perustilaan tai kulkea välitasojen kautta. Kaskadissa syntyy useita fotoneja ja mahdollisesti eri viivoja. Joissakin siirtymissä energia voi siirtyä myös sisäisen konversion elektronille. Gammaspektriä ei siksi tulkita vain laskemalla piirrettyjen tasojen lukumäärää.',
 'A nucleus can decay directly to its ground state or through intermediate levels. Cascades emit several photons and can produce multiple lines. Some transitions can transfer energy through internal conversion electrons instead. Do not interpret a gamma spectrum simply by counting drawn energy levels.'),
 S('Gamma ja röntgensäteily','Gamma rays and X-rays',
 'Tällä kurssilla gammasäteily viittaa ytimen siirtymiin ja röntgensäteily elektroniprosesseihin tai jarrutussäteilyyn. Niiden energiat voivat mennä päällekkäin. Samalla fotonienergialla vuorovaikutus aineen kanssa ei riipu siitä, kumpaa nimeä syntytavan vuoksi käytetään. Gamma ei automaattisesti tarkoita kaikkein energisintä fotonia.',
 'Here gamma rays originate in nuclear transitions, while X-rays arise from electronic processes or bremsstrahlung. Their energies can overlap. At the same photon energy, interaction with matter does not depend on the origin-based name. Gamma is not automatically the highest-energy photon.')],
 [('Energia ilman alkuaineen vaihtoa','Energy change without an element change','Gamma siirtää nuklidin samassa kartan kohdassa toiseen energiatilaan.','Gamma changes the energy state at the same nuclide-chart position.'),('Alkuperä, ei ehdoton energiaraja','Origin, not an absolute boundary','Röntgen ja gamma eivät muodosta erillisiä yleisiä energialaatikoita.','X-rays and gamma rays do not occupy universally separate energy boxes.')],
 ('Gammasiirtymän aikana massaluku tai järjestysluku ei vähene.','Neither mass nor atomic number decreases during a gamma transition.'),
 ['gamma','transition'],'gamma-decay','63–65,81',
 E('0,97 MeV:n mallisiirtymä','A schematic 0.97 MeV transition','Oppikirjan laskun energia säilytetään, mutta kuva tulkitaan yleiseksi malliksi eikä sen virheellisesti nimetyn isotoopin tiedoksi.','The textbook calculation’s energy is retained as a generic teaching model, not as data for the incorrectly named isotope.',[
 ('Rekyyli sivuutetaan ja energia muunnetaan jouleiksi.','Neglect recoil and convert energy to joules.',r'E_\gamma=0.97\,\mathrm{MeV}\approx1.554\times10^{-13}\,\mathrm J'),
 ('Lasketaan fotonin aallonpituus.','Calculate photon wavelength.',r'\lambda=\frac{hc}{E_\gamma}\approx1.28\,\mathrm{pm}')],
 'Mallifotonin aallonpituus on noin 1,28 pm. Tämä ei ole todellisen K-42-hajoamisen viivatieto.','The model photon wavelength is about 1.28 pm. This is not actual K-42 decay-line data.','64–65'))

L('decay-schemes',2,('Hajoamiskaaviot, haarat ja sarjat','Decay schemes, branching and decay chains'),
 ('Kaavio yhdistää nuklidin muutoksen, tytärytimen tasot ja säteilyn energiat.','A decay scheme connects nuclide conversion, daughter levels and radiation energies.'),[
 S('Lue kaavio järjestyksessä','Read the scheme in order',
 'Tunnista emoydin, tytärydin, pystyakselin energia ja nuolten merkitys. Alfa- tai beetanuoli voi viedä tietylle tytärytimen tasolle. Sen jälkeinen gammanuoli kulkee saman tytärytimen energiatasojen välillä. Tasoarvo, tasoero ja emittoituvan hiukkasen energia ovat eri asioita.',
 'Identify parent, daughter, energy axis and arrow meanings. An alpha or beta branch can populate a particular daughter level. A following gamma arrow connects levels of that same daughter. A level value, a level difference and emitted-particle energy are different quantities.'),
 S('Haarautumisosuudet','Branch fractions',
 'Haaran prosenttiosuus kertoo kyseistä reittiä seuraavien hajoamisten osuudesta. Useat haarat ja kaskadit voivat syöttää samaa gammasiirtymää. Havaitun viivan voimakkuuteen vaikuttaa lisäksi ilmaisimen tehokkuus. Siksi suurin suora beetasuunta ei aina anna yksin suurinta mitattua gammaviivaa.',
 'A branch percentage describes the fraction of decays following that route. Several branches and cascades can feed one gamma transition. Detector efficiency also affects observed line intensity. The largest direct beta branch therefore need not alone determine the strongest measured gamma line.'),
 S('Alfan viivat ja beetan päätepiste','Alpha lines and beta endpoints',
 'Kahden kappaleen alfakanava antaa rekyylin huomioiden määrätyt liike-energiat. Beetakanavassa energia jakautuu usealle hiukkaselle ja kaaviosta saadaan elektronin mahdollisen energian yläraja. Tytärytimen viritys vähentää kanavan käytettävissä olevaa liike-energiaa. Myöhempi gamma purkaa viritystä, ei tuota lisäenergiaa tyhjästä.',
 'A two-body alpha channel gives fixed recoil-corrected kinetic energies. A beta channel shares energy among several particles, so its scheme gives an electron endpoint rather than one fixed electron energy. Daughter excitation reduces available kinetic energy. Later gamma emission releases that excitation without creating extra energy.'),
 S('Hajoamissarja ja pitkäikäinen isomeeri','Chains and long-lived excited states',
 'Radioaktiivinen tytär voi hajota edelleen ja muodostaa sarjan, joka voi päättyä vakaaseen nuklidiin. Kokonaisaktiivisuus voi tällöin sisältää monen aineen osuuksia. Pitkäikäinen viritystila on ydinisomeeri, eikä kaikkien gammasiirtymien oleteta tapahtuvan välittömästi. Tässä käytetään nimettömiä havainnekaavioita, jos lähteen tarkat isotooppitiedot eivät ole luotettavia.',
 'A radioactive daughter can continue into a chain ending in a stable nuclide. Total activity can then contain several species. A long-lived excited state is a nuclear isomer, so not every gamma transition is instantaneous. Generic teaching schemes are used where source isotope details are unreliable.')],
 [('Energiaportaiden erot','Differences between levels','Nuolen energia luetaan alku- ja lopputason erotuksena, ei pelkkänä yläpuolen lukuna.','Read an arrow’s energy as the level difference, not merely the upper label.'),('Kaavio ja havaittu spektri','Scheme and measured spectrum','Haaroittuminen, kaskadit ja ilmaisimen vaste yhdistävät kaavion mittaukseen.','Branching, cascades and detector response connect the scheme to measurements.')],
 ('Havainnekaavion prosentteja tai energioita ei esitetä todellisen isotoopin mitattuina arvoina.','Do not present a schematic’s percentages or energies as measured data for an actual isotope.'),
 ['gamma','q'],'decay-scheme','63–67',
 E('Kaskadin energiat','Cascade energies','Yleinen malliydin purkautuu tasolta 2,0 MeV välitason 0,8 MeV kautta perustilaan.','A generic model nucleus descends from 2.0 MeV through 0.8 MeV to its ground state.',[
 ('Ensimmäinen fotoni saa ensimmäisen tasoeron.','The first photon takes the first level gap.',r'E_{\gamma1}=2.0-0.8=1.2\,\mathrm{MeV}'),
 ('Toinen fotoni purkaa jäljellä olevan virityksen.','The second photon releases the remaining excitation.',r'E_{\gamma2}=0.8-0=0.8\,\mathrm{MeV}')],
 'Fotonien yhteisenergia on 2,0 MeV rekyylin sivuutuksessa. Luvut ovat havainnollistavia.','Their total is 2.0 MeV neglecting recoil. The numbers are illustrative.','63–65',False))

L('decay-law',2,('Aktiivisuus ja puoliintumisaika','Activity and half-life'),
 ('Eksponenttilaki kuvaa suuren joukon satunnaisia hajoamisia.','The exponential law describes random decay in a large ensemble.'),[
 S('Satunnaisuus ja vakio todennäköisyystiheys','Randomness and a constant decay rate per nucleus',
 'Yksittäisen ytimen hajoamishetkeä ei yleensä ennusteta, mutta saman nuklidin hajoamistodennäköisyys lyhyessä aikavälissä on verrannollinen aikaväliin. Suuren joukon odotettu hajoamismäärä on verrannollinen jäljellä olevaan emoydinten määrään. Tästä syntyy eksponentiaalinen eikä lineaarinen väheneminen.',
 'An individual nucleus’s decay time is generally unpredictable, but its probability of decay over a short interval is proportional to that interval. For a large ensemble the expected number of decays is proportional to the surviving parent population. This produces exponential, not linear, decrease.'),
 S('Aktiivisuus ei ole säteilyannos','Activity is not dose',
 'Aktiivisuus mittaa ydinmuutosten odotettua määrää sekunnissa ja sen yksikkö on becquerel. Lyhyen havaintovälin todellinen lukumäärä vaihtelee. Samassa nuklidissa suurempi määrä tarkoittaa suurempaa aktiivisuutta. Eri nuklidien vertailussa myös hajoamisvakio vaikuttaa: sama atomimäärä ei tarkoita samaa aktiivisuutta.',
 'Activity is the expected number of nuclear transformations per second, in becquerels. Actual counts in a short interval fluctuate. For the same nuclide, more nuclei mean greater activity. Across different nuclides the decay constant also matters: equal atom counts do not imply equal activity.'),
 S('Puoliintumisaika','Half-life',
 'Yhden puoliintumisajan jälkeen odotettu emoydinten määrä ja aktiivisuus ovat puolet alkuarvosta. Kahden jälkeen jäljellä on neljäsosa ja kolmen jälkeen kahdeksasosa. Kussakin yhtä pitkässä välissä häviää sama osuus, ei sama lukumäärä. Puoliintumisaika ei ole yhden ytimen henkilökohtainen määräaika.',
 'After one half-life, expected surviving parent count and activity are halved; after two they are one quarter and after three one eighth. Equal time intervals remove the same fraction, not the same number. A half-life is not a deadline assigned to each nucleus.'),
 S('Milloin yksinkertainen laki riittää?','When the simple law applies',
 'Malli edellyttää yhtä emonuklidia ilman uutta tuotantoa tai merkittävää syöttöä toisesta hajoavasta aineesta. Kemiallinen tai fysikaalinen poistuma voi muuttaa näytteen mitattua aktiivisuutta ydinhajoamisen lisäksi. Näytteen tytäraktiivisuutta ei automaattisesti lasketa samalla yhdellä eksponentilla. Ajan ja hajoamisvakion yksiköt sovitetaan yhteen.',
 'The model assumes one parent nuclide without replenishment or significant feeding from another species. Physical or chemical removal can change sample activity in addition to decay. Daughter activity is not automatically described by the same single exponential. Match time and decay-constant units.')],
 [('Määrä ja tahti','Population and rate','N on jäljellä oleva määrä; A on muutosnopeuden positiivinen suuruus.','N is the surviving population; A is the positive magnitude of its decay rate.'),('Kuvaajan pinta','Graph shape','Puoliintuminen toistuu samassa ajassa, vaikka käyrä loivenee.','Halving takes the same time even as the curve becomes less steep.')],
 ('Puoliintumisajan kuluminen ei tarkoita, että jäljelle jääneet ytimet muuttuisivat vanhemmiksi ja hajoaisivat seuraavaksi varmasti.','Surviving nuclei do not become aged objects guaranteed to decay next.'),
 ['decay','activity','half-life'],'decay-law','68–72',
 E('Puoliintumisaika kahdesta aktiivisuudesta','Half-life from two activities','Oppikirjassa aktiivisuus muuttuu 560 Bq:stä 492 Bq:iin yhden tunnin aikana.','In the textbook activity falls from 560 Bq to 492 Bq in one hour.',[
 ('Ratkaistaan hajoamisvakio käyttäen sekunteja.','Solve the decay constant using seconds.',r'\lambda=\frac{\ln(560/492)}{3600\,\mathrm s}\approx3.596\times10^{-5}\,\mathrm{s^{-1}}'),
 ('Muutetaan vakio puoliintumisajaksi.','Convert it to half-life.',r'T_{1/2}=\frac{\ln2}{\lambda}\approx19275\,\mathrm s\approx5.35\,\mathrm h')],
 'Puoliintumisaika on noin 5 h 21 min.','The half-life is approximately 5 h 21 min.','71–72'))

L('decay-data',2,('Hajoamisen mittaaminen ja radiohiiliajoitus','Measuring decay and radiocarbon dating'),
 ('Erota lähteen aktiivisuus, taustakorjattu laskentataajuus ja ajoituksen oletukset.','Separate source activity, background-corrected count rate and dating assumptions.'),[
 S('Ilmaisin ei laske kaikkia hajoamisia','The detector misses some decays',
 'Mittarin pulssit riippuvat lähteen aktiivisuudesta, geometriasta, ilmaisimen tehokkuudesta ja taustasäteilystä. Yksi hajoaminen voi myös tuottaa useita säteilyhiukkasia tai fotoneja. Lähteen aktiivisuus ei siksi yleensä ole sama kuin näytön lukema pulsseina sekunnissa. Mittauksen kesto ja satunnaisvaihtelu vaikuttavat epävarmuuteen.',
 'Detector pulses depend on activity, geometry, efficiency and background. One decay can also emit several particles or photons. Source activity is therefore generally different from the displayed count rate. Measurement duration and random fluctuations affect uncertainty.'),
 S('Tausta ennen sovitusta','Background before fitting',
 'Ensin arvioidaan tausta erillisestä mittauksesta ja vähennetään sen odotettu laskentataajuus näytteen lukemasta. Muuttumattomalla geometrialla ja tehokkuudella korjattu laskentataajuus voi olla verrannollinen aktiivisuuteen. Suuret suhteelliset vaihtelut pienillä lukemilla voivat tehdä myöhäisestä mittausosasta epävarman. Negatiiviseksi korjattua arvoa ei logaritmoida.',
 'Estimate background in a separate measurement and subtract its expected count rate. With unchanged geometry and efficiency, corrected rate can be proportional to activity. Small late-time counts can have large relative fluctuations. A nonpositive corrected value cannot be logarithmically transformed.'),
 S('Eksponentti suoraksi','From an exponential to a straight line',
 'Kun aktiivisuussuhteen luonnollinen logaritmi esitetään ajan funktiona, ideaalinen yhden nuklidin malli antaa suoran. Sen kulmakerroin on −λ. Jos kuvaajassa käytetään muuta logaritmikantaa, kerroin muuttuu. Sovituksen poikkeamat voivat paljastaa taustan, useita nuklideja tai muuttuneen mittausgeometrian.',
 'Plotting the natural logarithm of an activity ratio against time gives a straight line for an ideal single-nuclide sample. The slope is −λ. Another logarithm base changes the factor. Deviations can reveal background, mixtures or changing measurement geometry.'),
 S('Radiohiiliajoituksen lähtökohta','Basis of radiocarbon dating',
 'Elävä aine vaihtaa hiiltä ympäristön kanssa. Kuoleman jälkeen vaihdon sulkeutuminen mahdollistaa hiili-14:n suhteellisen määrän vähenemisen käytön ajoitukseen. Tarvitaan arvio alkuperäisestä isotooppisuhteesta sekä oletus näytteen säilymisestä suljettuna. Todelliseen ajoitukseen liittyy kalibrointia, saastumisen arviointia ja mittausepävarmuuksia.',
 'Living material exchanges carbon with its environment. After death and closure of exchange, the decline of carbon-14 relative abundance can indicate elapsed time. This requires an initial-ratio estimate and a sufficiently closed sample. Actual dating includes calibration, contamination assessment and measurement uncertainty.')],
 [('Suhdeluku voi auttaa','Ratios can help','Vakiona pysyvä tehokkuus voi kumoutua aktiivisuussuhteessa, mutta tausta ei kumoudu lisäämällä.','Constant efficiency can cancel in a ratio, while additive background does not.'),('Puoliintumisaika ja ikä','Half-life and age','Pitkä puoliintumisaika ei yksin määrää näytteen ikää; tarvitaan jäljellä oleva osuus.','Half-life alone does not determine age; the remaining fraction is also needed.')],
 ('Ilmaisimen laskentataajuutta ei nimitetä automaattisesti becquerel-aktiivisuudeksi tai sievert-annokseksi.','A detector count rate is not automatically an activity in Bq or a dose in Sv.'),
 ['log-decay','half-life','sample-number'],'decay-data','68–73',
 E('Oppikirjan radiohiilinäyte','The textbook radiocarbon sample','1,0 g hiiltä, alkuperäinen ¹⁴C/¹²C=1,25×10⁻¹² ja ikä 4000 vuotta. Kirjan pyöristetty puoliintumisaika on 5700 vuotta ja vuosi 365 päivää.','1.0 g carbon, initial ¹⁴C/¹²C=1.25×10⁻¹² and age 4000 years. This example retains the book’s rounded half-life 5700 years and 365-day year.',[
 ('Lasketaan alkuperäiset hiili-14-ytimet.','Calculate initial carbon-14 nuclei.',r'N_0=\frac{1.0}{12}N_A(1.25\times10^{-12})\approx6.273\times10^{10}'),
 ('Vähennetään määrä ja käytetään sekunteihin muunnettua hajoamisvakiota.','Decay the population and use a decay constant converted to seconds.',r'N=N_0\,2^{-4000/5700},\qquad A=\frac{\ln2}{5700\times365\times86400}N\approx0.149\,\mathrm{Bq}')],
 'Kirjan oletuksilla aktiivisuus on noin 0,15 Bq. Diojen 5730 vuoden arvoa ei sekoiteta tähän pyöristettyyn laskuun.','Under these assumptions activity is about 0.15 Bq. Do not mix the slides’ 5730-year value into this rounded calculation.','73'))

# 4. Nuclear energy. Numerical plant inputs are examples, not live specifications.
L('fission',3,('Fissio, ketjureaktio ja ydinvoimala','Fission, chain reactions and nuclear power'),
 ('Fissio vapauttaa sidosenergiaa; reaktorissa erotetaan neutronien hallinta ja lämmönpoisto.','Fission releases binding energy; neutron control and heat removal serve different roles.'),[
 S('Raskas ydin jakautuu','A heavy nucleus splits',
 'Neutronin absorboinut fissioituva ydin voi jakautua kahdeksi keskiraskaaksi ytimeksi sekä vapauttaa neutroneja ja energiaa. Tuotteet ovat keskimäärin tiukemmin sidottuja nukleonia kohti. Yhtä ainoaa jakautumisparia ei ole, vaan mahdollisia kanavia ja tuotteita on useita. Reaktioyhtälön massaluku- ja varaussummat tarkistetaan.',
 'After absorbing a neutron, a fissile nucleus can split into two medium-mass fragments, releasing neutrons and energy. The products are more tightly bound per nucleon on average. There are many possible channels rather than one unique fragment pair. Check mass-number and charge sums.'),
 S('Ketjureaktion kriittisyys','Chain-reaction criticality',
 'Uudet neutronit voivat aiheuttaa uusia fissioita. Kriittisessä tilassa yksi neutronisukupolvi tuottaa keskimäärin yhtä suuren seuraavan sukupolven. Alikriittinen ketju hiipuu ja ylikriittinen kasvaa. Kriittinen ei tarkoita onnettomuutta vaan hallitun jatkuvan tehon toimintatilaa. Neutronien karkaaminen ja absorptio vaikuttavat tasapainoon.',
 'New neutrons can induce further fissions. A critical reactor produces, on average, an equally large next neutron generation. Subcritical chains decline and supercritical chains grow. Criticality is the operating condition for steady controlled power, not a synonym for an accident. Leakage and absorption affect the balance.'),
 S('Säätösauva, hidastin ja jäähdyte','Control rod, moderator and coolant',
 'Säätösauva absorboi neutroneja. Termisen reaktorin hidastin pienentää neutronien energiaa, mikä voi parantaa fissioiden todennäköisyyttä käytetyssä polttoaineessa. Jäähdyte kuljettaa lämpöä pois. Sama aine voi hoitaa useita rooleja, mutta käsitteet eivät tarkoita samaa tehtävää. Kaikki reaktorityypit eivät tarvitse hidastinta.',
 'A control rod absorbs neutrons. In a thermal reactor a moderator reduces neutron energy, which can increase fission probability in the chosen fuel. Coolant removes heat. One material can serve several roles, but the functions are distinct. Not every reactor type uses a moderator.'),
 S('Lämmöstä sähköksi','From heat to electricity',
 'Fissiotuotteiden energia muuttuu lämmöksi ja lämpökone tuottaa sähköä turbiinin sekä generaattorin avulla. Kiehutusvesireaktorissa höyryä tuotetaan reaktoripiirissä, painevesireaktorissa lämpö siirtyy erilliseen höyrypiiriin lämmönvaihtimessa. Sähköteho on lämpötehoa pienempi. Osa energiasta poistuu ympäristöön hukkalämpönä.',
 'Fragment energy becomes heat, and a turbine–generator heat engine produces electricity. A boiling-water reactor forms steam in the reactor circuit; a pressurised-water reactor transfers heat to a separate steam circuit. Electrical power is lower than thermal power because heat must also be rejected.'),
 S('Pysäytyksen jälkeinen lämpö','Heat after shutdown',
 'Ketjureaktion pysäytys ei poista fissiotuotteiden radioaktiivista jälkilämpöä. Lämmönpoisto ja suojarakenteet ovat siksi tärkeitä myös pysäytyksen jälkeen. Polttoaineen käsittely, käytetty polttoaine ja aktivoituneet materiaalit kuuluvat järjestelmän kokonaisuuteen. Voimalaitoksen ylikuumenemis- tai vetyonnettomuus ei ole ydinaseen kaltainen räjähdys.',
 'Stopping the chain does not eliminate radioactive decay heat from fission products. Cooling and containment remain important after shutdown. Fuel handling, spent fuel and activated materials belong in the system assessment. Overheating, steam or hydrogen accidents are different from a nuclear-weapon detonation.')],
 [('Kaksi energiatehoa','Two power quantities','Reaktion lämpöteho ja verkkoon tuotettava sähköteho erotetaan hyötysuhteella.','Efficiency connects thermal reaction power to electrical output.'),('Neutroni ja lämpö','Neutrons and heat','Neutronien absorptio hallitsee ketjua; jäähdytys poistaa syntyvää energiaa.','Neutron absorption controls the chain; cooling removes generated energy.')],
 ('Kriittisyys ei tarkoita samaa kuin ylikriittisyys, eikä pysäytys tee jälkilämmöstä välittömästi nollaa.','Critical is different from supercritical, and shutdown does not instantly remove decay heat.'),
 ['q','reactor'],'fission','53–54,75–78',
 E('Oppikirjan reaktorin energialasku','The textbook reactor energy calculation','Mallissa sähköteho on 1600 MW, hyötysuhde 0,37 ja yhden fission energia 190 MeV.','Model electrical power is 1600 MW, efficiency 0.37 and energy per fission 190 MeV.',[
 ('Muutetaan sähköteho tarvittavaksi lämpötehoksi.','Convert electrical output to required thermal power.',r'P_{\mathrm{th}}=1600/0.37\,\mathrm{MW}\approx4.32\,\mathrm{GW}'),
 ('Jaetaan energia jouleiksi muutetulla fission energialla.','Divide by the per-fission energy in joules.',r'R=\frac{4.324\times10^9}{190\times10^6\times1.602176634\times10^{-19}}\approx1.42\times10^{20}\,\mathrm{s^{-1}}'),
 ('Lasketaan vuorokaudessa fissioituvan uraani-235:n massa.','Calculate uranium-235 mass fissioned in one day.',r'm\approx R(86400\,\mathrm s)(235.0439\,\mathrm u)\approx4.79\,\mathrm{kg}')],
 'Mallissa fissioituu noin 4,8 kg U-235:tä päivässä; tämä ei ole koko polttoaine-erän kulutus tai ajantasainen laitostieto.','About 4.8 kg of U-235 fissions per day in this model; this is not total fuel-assembly consumption or a live plant specification.','53–54'))

L('fusion',3,('Fuusio, tähdet ja magneettinen suljenta','Fusion, stars and magnetic confinement'),
 ('Fuusio voi vapauttaa energiaa, kun tuotteiden lepomassa on pienempi, mutta sähköinen este on ylitettävä tai läpäistävä.','Fusion can release energy when product rest mass is lower, but the electric barrier must be crossed or tunnelled through.'),[
 S('Miksi ytimet eivät yhdisty helposti?','Why nuclei do not combine easily',
 'Positiiviset ytimet hylkivät toisiaan sähköisesti ennen vahvan ydinvuorovaikutuksen lyhyttä kantamaa. Korkea lämpötila kasvattaa törmäysenergioita ja kvanttitunnelointi mahdollistaa reaktioita myös klassista estettä pienemmillä energioilla. Reaktionopeus riippuu lisäksi tiheydestä ja siitä, kuinka kauan plasma pysyy sopivissa oloissa.',
 'Positive nuclei repel before reaching the short range of nuclear attraction. High temperature increases collision energies, and quantum tunnelling enables reactions below the classical barrier. Reaction rate also depends on density and the time plasma remains under suitable conditions.'),
 S('Energia ja neutroni','Energy and the neutron',
 'Yleinen fuusiotutkimuksen esimerkkireaktio yhdistää deuteriumin ja tritiumin helium-4-ytimeksi sekä neutroniksi. Energia jakautuu tuotteiden liikkeeseen. Varattua heliumydintä voidaan ohjata magneettikentällä, mutta neutraali neutroni poistuu magneettisesta suljennasta ja siirtää energiaa ympäröivään rakenteeseen.',
 'A common research example combines deuterium and tritium into helium-4 and a neutron. Energy appears in product motion. Magnetic fields can guide charged helium nuclei, but neutral neutrons leave magnetic confinement and deposit energy in surrounding structures.'),
 S('Tokamak ja energiatase','Tokamak and energy accounting',
 'Tokamakissa rengasmainen ja kiertävä magneettikenttärakenne auttaa pitämään varatun plasman poissa seinistä. Lämmitys, epävakaudet, materiaalikuormat ja lämmönpoisto ovat osa kokonaisuutta. Plasman fuusiotehon suhde plasman lämmitystehoon ei ole sama kuin koko laitoksen sähköinen hyötysuhde tai verkkoon saatu nettoteho.',
 'A tokamak uses toroidal and twisting magnetic fields to confine charged plasma away from walls. Heating, instabilities, material loads and heat removal all matter. The ratio of fusion power to plasma heating power is different from whole-plant electrical efficiency or net grid output.'),
 S('Ei kaikkien kevyiden ydinten sääntö','Not every light-nucleus reaction releases energy',
 'Sidososuuden yleinen kasvu selittää monien fuusiokanavien energian, mutta Q ratkaistaan aina reaktiokohtaisesti. Esimerkiksi typen ja alfan eräs yhdistymisreaktio vaatii energiaa. Fuusiolaitoksessa neutronit voivat aktivoida rakenteita ja tritium on radioaktiivista. Tähden gravitaatiosuljenta ja laboratorion magneettinen suljenta ovat eri mekanismeja.',
 'The overall binding trend explains many fusion channels, but Q must be calculated for the actual reaction. Some combinations, including a nitrogen–alpha channel, require energy. Neutrons can activate reactor structures, and tritium is radioactive. Stellar gravitational confinement differs from laboratory magnetic confinement.')],
 [('Fuusioenergia ja lämmitys','Fusion energy and heating','Plasman Q-luku ei yksin todista sähköä tuottavaa kokonaista voimalaa.','A plasma gain Q does not alone establish a net electricity-producing plant.'),('Coulombin este','Coulomb barrier','Energiaa vapauttava lopputila ei poista sisääntulon estettä.','An energy-releasing final state does not remove the entrance barrier.')],
 ('Älä esitä jokaista fuusioreaktiota eksotermisenä tai kaikkia fuusiotuotteita magneettisesti suljettuina.','Do not assume every fusion is exothermic or every product is magnetically confined.'),
 ['q','binding'],'fusion','53–54,78–79,92–94',
 E('Oppikirjan deuteriumin massatase','The textbook deuterium mass balance','Havainnollistava harvinainen säteilykanava on D+D → ⁴He+γ. Atomimassat ovat 2,0141018 u ja 4,0026033 u.','An illustrative rare radiative channel is D+D → ⁴He+γ. Atomic masses are 2.0141018 u and 4.0026033 u.',[
 ('Elektronimassat kumoutuvat näillä neutraalien atomien massoilla.','Electron masses cancel with these neutral-atom masses.',r'\Delta m=2(2.0141018)-4.0026033=0.0256003\,\mathrm u'),
 ('Massavaje muutetaan energiaksi.','Convert mass difference to energy.',r'Q=0.0256003\times931.5\,\mathrm{MeV}\approx23.85\,\mathrm{MeV}')],
 'Energiaa vapautuu noin 23,8 MeV. Tämä ei ole Auringon pääasiallinen protoniketju eikä tavallisin D+D-kanava.','About 23.8 MeV is released. This is neither the Sun’s main proton chain nor the dominant D+D channel.','53–54'))

# 5. Radiation, matter and applications. These are educational models, not personal exposure limits.
L('radiation',4,('Ionisoiva säteily ja vuorovaikutus','Ionising radiation and interaction with matter'),
 ('Säteilyn laji, energia ja materiaali määräävät vuorovaikutuksen ja kantaman.','Radiation type, energy and material determine interaction and range.'),[
 S('Ionisaatio ja viritys','Ionisation and excitation',
 'Ionisoiva säteily voi irrottaa elektroneja aineesta; viritys siirtää elektronin korkeampaan sidottuun tilaan. Yhden hiukkasen energia ja kokonaisannos ovat eri suureita. Fotonin ionisoivuuden kynnys riippuu kohteesta. Sähkömagneettinen säteily kuljettaa energiaa myös ionisoimattomalla alueella.',
 'Ionising radiation can remove electrons; excitation raises an electron to a higher bound state. Individual-particle energy and total dose are different quantities. Photon ionisation thresholds depend on the target. Electromagnetic radiation also transfers energy in non-ionising ranges.'),
 S('Varatut hiukkaset','Charged particles',
 'Alfa- ja beetahiukkaset siirtävät energiaa sähköisten vuorovaikutusten avulla. Raskas alfa ionisoi tiheästi ja pysähtyy lyhyellä matkalla. Kevyempi beeta siroaa ja sen kantama riippuu energiasta. Elektronin hidastuminen voi tuottaa jarrutussäteilyä, joten materiaali vaikuttaa myös syntyvään toissijaiseen säteilyyn.',
 'Alpha and beta particles transfer energy through electric interactions. Heavy alpha particles ionise densely over short ranges. Lighter beta particles scatter, with energy-dependent range. Electron deceleration can generate bremsstrahlung, so shielding material affects secondary radiation too.'),
 S('Fotonit ja neutronit','Photons and neutrons',
 'Gamma- ja röntgenfotonit siirtävät energiaa muun muassa valosähköisen absorption, Comptonin sironnan ja parinmuodostuksen kautta. Neutronit ovat varauksettomia ja vaikuttavat ydinreaktioiden sekä rekyyliytimien kautta. Ne voivat myös aktivoida materiaalia. Neutronien hidastus ja sieppaus ovat eri vaiheita kuin fotonisäteen vaimentaminen.',
 'Gamma and X-ray photons transfer energy through photoelectric absorption, Compton scattering and pair production. Uncharged neutrons interact through nuclear collisions and reactions, including recoil nuclei. They can activate material. Neutron moderation and capture differ from photon-beam attenuation.'),
 S('Ulkoinen ja sisäinen lähde','External and internal sources',
 'Lyhyt kantama voi rajoittaa ulkoista läpäisyä, mutta kehon sisällä lähde voi olla lähellä herkkiä kudoksia. Sisään päätyminen, lähteen sijainti ja aineen biologinen poistuminen vaikuttavat energiakertymään. Aikaa, etäisyyttä, suojaa ja kontaminaation hallintaa tarkastellaan erillisinä fysikaalisina tekijöinä; yhtä universaalia materiaalinimeä ei pidä käyttää kaikkeen säteilyyn.',
 'Short range can limit external penetration, while an internal source can lie close to sensitive tissues. Uptake, location and biological clearance affect energy deposition. Time, distance, shielding and contamination control are distinct factors; one shielding material does not suit every radiation type.')],
 [('Suora ja välillinen ionisaatio','Direct and indirect ionisation','Neutraali neutroni voi tuottaa ionisoivia rekyylihiukkasia.','An uncharged neutron can create ionising recoil particles.'),('Ei yleistä haitallisuusjärjestystä','No universal harm ranking','Hiukkasen nimi ei yksin määrää annosta tai biologista merkitystä.','The particle name alone does not determine dose or biological significance.')],
 ('Heikko ulkoinen läpäisevyys ei tarkoita lähteen olevan merkityksetön kaikissa sijainneissa.','Low external penetration does not make a source irrelevant in every location.'),
 ['absorbed'],'radiation','79–83',
 E('Miksi lyijy ei ole kaikkien säteilyjen yleissuoja?','Why lead is not universal shielding',
 'Oppikirjan eri säteilylajien vuorovaikutuksia verrataan.','Compare the textbook radiation interactions.',[
 ('Fotonit vaimenevat vuorovaikutustodennäköisyyden mukaan.','Photon attenuation depends on interaction probability.',''),
 ('Neutroneilla tarvitaan usein hidastavia ja sieppaavia aineita; beetalla huomioidaan jarrutussäteily.','Neutrons often need moderation and capture materials; beta shielding must also consider bremsstrahlung.','')],
 'Materiaali valitaan mekanismin, energian ja geometrian mukaan.','Material choice depends on mechanism, energy and geometry.','79–82'))

L('photon-interactions',4,('Fotonin kolme keskeistä vuorovaikutusta','Three principal photon interactions'),
 ('Erota täydellinen absorptio, sironta ja parinmuodostus.','Distinguish full absorption, scattering and pair production.'),[
 S('Valosähköinen absorptio','Photoelectric absorption',
 'Fotoni absorboituu ja sidottu elektroni saa energiaa irtoamiseen sekä liikkeeseen. Atomin kuoriaukko voi purkautua ominaisröntgensäteilyn tai Auger-elektronin kautta. Tämä atomiprosessi ja metallipinnan irrotustyökoe liittyvät samaan kvantti-ideaan, mutta irrotusenergian ympäristö ja lopputila ovat erilaiset.',
 'A photon is absorbed and a bound electron receives energy for escape and motion. The vacancy can relax through characteristic X-rays or Auger emission. This atomic process and the metal-surface work-function experiment share the photon-energy principle but have different binding environments and final states.'),
 S('Comptonin sironta','Compton scattering',
 'Fotoni luovuttaa osan energiastaan elektronin rekyyliin ja lähtee uuteen suuntaan pienemmällä energialla. Näin sironnut fotoni voi päätyä ilmaisimeen eri suunnasta ja muuttaa mittausta tai kuvan kontrastia. Primäärisäteen vaimenemista laskettaessa tällainen sironnut osuus usein rajataan pois.',
 'A photon transfers part of its energy to electron recoil and leaves in a different direction at lower energy. Scattered photons can reach a detector from elsewhere and affect measurements or image contrast. Narrow-primary-beam attenuation excludes that scattered contribution.'),
 S('Parinmuodostus','Pair production',
 'Riittävän suuri fotonienergia voi tuottaa elektronin ja positronin ytimen lähellä. Kynnys liittyy kahteen lepomassaan ja rekyyliosapuoli huolehtii liikemäärän säilymisestä. Syntyneet varatut hiukkaset ionisoivat ympäristöä, ja positroni voi lopulta tuottaa annihilaatiofotoneja. Tämä yhdistää useita peräkkäisiä energiansiirtoja.',
 'A sufficiently energetic photon can create an electron and positron near a nucleus. The threshold involves two rest masses; a recoil participant ensures momentum conservation. The charged products ionise their surroundings, and the positron can later generate annihilation photons, creating a sequence of energy transfers.'),
 S('Mikä mekanismi hallitsee?','Which mechanism dominates?',
 'Suhteelliset todennäköisyydet riippuvat fotonienergiasta ja aineen koostumuksesta. Piirretyt hallitsevuusalueet ovat mallikohtaisia eikä niiden rajoja pidä tulkita kaikille aineille samoiksi. Myös koherentti sironta voi vaikuttaa, vaikka tässä keskitytään kolmeen energiansiirron päämekanismiin. Vaimentuminen ei automaattisesti tarkoita kaiken energian jäämistä samaan kohtaan.',
 'Relative probabilities depend on photon energy and material composition. Dominance regions are model-dependent rather than universal boundaries. Coherent scattering can also matter, although these three processes are central for energy transfer. Removal from the primary beam does not mean all energy is deposited locally.')],
 [('Säilyvä alkuperäinen fotoni','Survival of the incoming photon','Comptonin tapauksessa lähtee fotoni; valosähköisessä absorptiossa alkuperäinen fotoni häviää.','Compton leaves an outgoing photon; photoelectric absorption removes the original one.'),('Toissijainen säteily','Secondary radiation','Yksi tapahtuma voi käynnistää elektronien ja uusien fotonien ketjun.','One interaction can initiate a chain of electrons and new photons.')],
 ('Parinmuodostuksen energiaehto ei yksin riitä ilman liikemäärän säilyttävää osapuolta.','The pair-energy threshold alone is insufficient without a momentum-conserving participant.'),
 ['compton','pair'],'photon-interactions','14–17,80–82',
 E('Mitä 2,0 MeV:n fotonista jää parin liikkeeseen?','How much of a 2.0 MeV photon remains for pair motion?',
 'Diojen parinmuodostuksen energiaperiaate sovelletaan ytimen läheiseen prosessiin.','Apply the slides’ pair-energy model near a nucleus.',[
 ('Vähennetään kahden lepomassan energia.','Subtract the two rest-mass energies.',r'E_{k,\mathrm{pari}}\approx2.0-1.022=0.978\,\mathrm{MeV}')],
 'Noin 0,978 MeV voi jakautua parin liike-energioiksi, kun pieni ydinrekyyli sivuutetaan.','About 0.978 MeV can become pair kinetic energy, neglecting small nuclear recoil.','80–82',False))

L('attenuation',4,('Vaimeneminen ja puoliintumispaksuus','Attenuation and half-value thickness'),
 ('Paksuus pienentää läpäisevien primäärifotonien määrää, ei puolita jokaisen fotonin energiaa.','Thickness reduces transmitted primary-photon number, not each photon’s energy by half.'),[
 S('Vakio osuus kerroksessa','A constant fraction in each layer',
 'Homogeenisessa aineessa kiinteäenergisen fotonin vuorovaikutustodennäköisyys matkaa kohti voidaan kuvata vaimennuskertoimella μ. Samanpaksuinen lisäkerros poistaa saman osuuden jäljellä olevasta primäärisäteestä. Tästä syntyy eksponenttilaki, joka muistuttaa radioaktiivista hajoamista mutta käyttää ajan sijaan paksuutta.',
 'In homogeneous material an attenuation coefficient μ describes interaction probability per path length for fixed-energy photons. Equal added layers remove the same fraction of the surviving primary beam. This produces an exponential law resembling decay, but with thickness instead of time.'),
 S('Puoliintumispaksuus','Half-value thickness',
 'Yksi puoliintumispaksuus jättää puolet intensiteetistä, kaksi neljäsosan ja kolme kahdeksasosan. Paksuus riippuu materiaalista ja fotonienergiasta. Se ei ole sama suure kuin nuklidin puoliintumisaika. Jos x ilmoitetaan senttimetreinä, myös μ:n yksikkö on vastaavasti 1/cm.',
 'One half-value layer transmits half the intensity, two one quarter and three one eighth. Thickness depends on material and photon energy. It is different from radioactive half-life. If x is measured in centimetres, μ must use inverse centimetres.'),
 S('Mallin mittausgeometria','Measurement geometry of the model',
 'Yksinkertainen laki koskee kapeaa primäärisädettä, jonka sironneet fotonit eivät päädy tarkasteltuun intensiteettiin. Leveässä säteessä sironnan kasautuminen voi muuttaa mitattua tulosta. Usean energian röntgensäde voi kovettua, kun pienienergiset fotonit poistuvat tehokkaammin. Tällöin yksi vakio μ ei kuvaa kaikkia paksuuksia.',
 'The simple law concerns a narrow primary beam excluding scattered photons from the measured intensity. Broad-beam scatter build-up can alter results. A polychromatic X-ray beam can harden as lower-energy photons are removed preferentially, so one constant μ need not describe every thickness.'),
 S('Mitä ilmaisimella verrataan?','What the detector compares',
 'Sama geometria ja ilmaisimen vaste on säilytettävä alku- ja loppumittauksessa. Taustasäteily vähennetään ennen suhteiden tulkintaa. Fotonien lukumäärävirta ja energiaintensiteetti voivat noudattaa samaa suhteellista lakia monokromaattisessa säteessä, mutta eri energioiden seoksessa ne eivät ole automaattisesti sama painotus.',
 'Keep geometry and detector response consistent between measurements and subtract background before interpreting ratios. Photon flux and energy intensity can follow the same relative law for a monoenergetic beam, but weight a mixture of energies differently.')],
 [('Aika vai matka?','Time or distance?','Hajoamisessa λt, vaimenemisessa μx: kummankin eksponentti on yksikötön.','Decay uses λt and attenuation μx; both exponents are dimensionless.'),('Energia ei puolitu','Energy is not halved','Primäärisäteen läpäisseet vuorovaikuttamattomat fotonit säilyttävät alkuenergiansa.','Uninteracted transmitted primary photons retain their original energy.')],
 ('Puoliintumispaksuus ei ole aineen yleinen vakio kaikille säteilyspektreille tai geometrioille.','Half-value thickness is not one material constant valid for every spectrum and geometry.'),
 ['attenuation'],'attenuation','81–82',
 E('Kolme puoliintumiskerrosta','Three half-value layers','Oppikirjan vaimenemismallissa tavoitellaan kahdeksasosaa alkuintensiteetistä.','Using the textbook attenuation model, aim for one eighth of the initial intensity.',[
 ('Kirjoitetaan suhde kahden potenssina.','Express the ratio as a power of two.',r'\frac I{I_0}=\frac18=2^{-3}'),
 ('Tarvittava paksuus on kolme puoliintumispaksuutta.','The required thickness is three half-value layers.',r'x=3d_{1/2}')],
 'Mallissa läpäisevä intensiteetti on 12,5 % alkuperäisestä; yksittäisen primäärifotonin energia ei ole kahdeksasosa.','Transmission is 12.5% in this model; individual primary-photon energy is not reduced to one eighth.','81–82',False))

L('dose',4,('Aktiivisuus, annos ja annosnopeus','Activity, dose and dose rate'),
 ('Bq, Gy ja Sv vastaavat eri kysymyksiin eivätkä muunnu toisikseen ilman lisätietoja.','Bq, Gy and Sv describe different quantities and need additional information to relate them.'),[
 S('Becquerel kertoo lähteen tahdin','Becquerels describe source transformations',
 'Aktiivisuus A ilmoittaa ydinmuutosten määrän aikayksikössä. Se ei yksin kerro säteilyn energioita, suuntia, absorboitunutta osuutta tai altistuneen kudoksen massaa. Siksi sama Bq-lukema voi johtaa erilaisiin energiakertymiin. Mittarin pulssitaajuus tarvitsee lisäksi geometria- ja tehokkuustulkinnan.',
 'Activity A measures nuclear transformations per time. Alone it specifies neither emitted energies, directions, absorbed fraction nor exposed tissue mass. Equal Bq can therefore correspond to different energy deposits. Detector count rate additionally needs geometry and efficiency interpretation.'),
 S('Absorboitunut annos D','Absorbed dose D',
 'Absorboitunut annos on aineeseen jäänyt energia massaa kohti ja sen yksikkö on gray. D=1 Gy merkitsee yhtä joulea kilogrammaa kohti kyseisessä aineessa. Annos voi jakautua epätasaisesti kudoksiin. Kokonaisen henkilön massaa ei käytetä automaattisesti, jos energia on jäänyt vain rajattuun kudokseen.',
 'Absorbed dose is deposited energy per mass, in gray. D=1 Gy means one joule per kilogram in that material. Dose can be nonuniform between tissues. Do not automatically use whole-body mass when energy is confined to a particular tissue.'),
 S('Ekvivalentti ja efektiivinen annos','Equivalent and effective dose',
 'Säteilylajin painotus muuttaa kudoksen absorboituneet annokset ekvivalenttiannokseksi H. Kudospainotukset yhdistävät H_T-arvot efektiiviseksi annokseksi E. Kummankin yksikkö on sievert. Efektiivinen annos on säteilysuojelun vertailusuure eikä yksilön tarkan terveysvaikutuksen mitta. Diojen puuttuva säteilylajipainotus korjataan käyttämällä summassa H_T:tä.',
 'Radiation weighting converts tissue absorbed doses into equivalent dose H. Tissue weights combine H_T values into effective dose E, both measured in sievert. Effective dose is a protection comparison quantity rather than an exact individual health-effect measurement. The missing radiation weighting in one slide is corrected by summing H_T.'),
 S('Annosnopeus ja taustalähteet','Dose rate and background sources',
 'Annosnopeus kertoo annoksen kertymisestä aikayksikössä. Vakionopeudella annos on nopeuden ja ajan tulo. Luonnollisiin lähteisiin kuuluvat esimerkiksi kosminen säteily, maaperän aineet, radon ja kehon radionuklidit. Arvot riippuvat paikasta ja olosuhteista; yhtä vanhaa väestökeskiarvoa ei esitetä kaikkialla pätevänä vakiona.',
 'Dose rate describes dose accumulation per time; constant rate gives dose as rate times duration. Natural sources include cosmic radiation, terrestrial radionuclides, radon and internal radionuclides. Values depend on place and conditions, so an old population average should not be treated as universal.')],
 [('Painotukset eri kohdissa','Different weighting stages','w_R huomioi säteilylajia ja w_T kudosta; ne eivät ole samoja kertoimia.','w_R weights radiation type and w_T tissue; they are different factors.'),('Sama kirjain E','The reused symbol E','Tässä E on efektiivinen annos Sv-yksiköissä, fotoniluvussa energia J- tai eV-yksiköissä.','Here E is effective dose in Sv; in the photon chapter it is energy in J or eV.')],
 ('Efektiivinen annos on Σw_T H_T, ei pelkkä kudospainotettujen D-annosten summa ilman säteilylajipainotusta.','Effective dose sums w_T H_T, not tissue-weighted D without radiation weighting.'),
 ['absorbed','equivalent','effective','dose-rate'],'dose','79–83',
 E('Kolme annoskäsitettä samassa laskussa','Three dose quantities in one calculation',
 'Diojen annosmallin havainnollistus: kudoksen D=2,0 mGy, w_R=1 ja sen w_T=0,12.','Illustration of the slides’ dose model: a tissue has D=2.0 mGy, w_R=1 and w_T=0.12.',[
 ('Lasketaan kudoksen ekvivalenttiannos.','Calculate tissue equivalent dose.',r'H_T=w_RD=2.0\,\mathrm{mSv}'),
 ('Lasketaan tämän kudoksen osuus efektiivisestä annoksesta.','Calculate this tissue’s contribution to effective dose.',r'E_T=w_TH_T=0.12\times2.0=0.24\,\mathrm{mSv}')],
 'Tämän kudoksen osuus on 0,24 mSv; koko E tarvitsee muidenkin altistuneiden kudosten osuudet.','This tissue contributes 0.24 mSv; total E also requires contributions from other exposed tissues.','82–83',False))

L('applications',4,('Säteilyn kuvantamis- ja hoitosovellukset','Radiation imaging and treatment applications'),
 ('Tunnista kussakin menetelmässä lähde, vuorovaikutus, havaittava suure ja kuvan merkitys.','Identify source, interaction, measured quantity and image meaning for each method.'),[
 S('Röntgenkuva ja tietokonetomografia','Radiography and computed tomography',
 'Röntgenkuvassa ilmaisin mittaa kehon läpi tulevan säteilyn vaihtelua. Kontrasti syntyy kudosten energiasta riippuvista vaimennuseroista. CT mittaa monista suunnista ja rekonstruoi poikkileikkauksia. Kuva ei synny siksi, että kaikki kudokset vain heijastaisivat fotoneja eri väreillä; kyse on pääosin vaimenemisesta ja sen mittaamisesta.',
 'Radiography detects differences in transmitted X-ray intensity due to energy-dependent attenuation in tissues. CT measures from multiple directions to reconstruct cross-sections. The image is primarily an attenuation measurement, not tissues simply reflecting photons in different colours.'),
 S('Gammakamera, SPECT ja PET','Gamma cameras, SPECT and PET',
 'Radioaktiivinen merkkiaine kulkeutuu elimistössä ja lähettää havaittavaa säteilyä. Gammakamera käyttää suuntavalintaa, SPECT muodostaa tomografisen jakauman. PET havaitsee positronin annihilaation lähes vastakkaiset 511 keV:n fotonit yhdessä. Nämä menetelmät kuvaavat merkkiaineen toimintajakaumaa, kun CT painottaa anatomista rakennetta.',
 'A radioactive tracer distributes through the body and emits detectable radiation. Gamma cameras select directions, while SPECT reconstructs a tomographic distribution. PET detects coincident nearly opposite 511 keV annihilation photons. These reveal tracer function, whereas CT primarily describes anatomical structure.'),
 S('MRI käyttää ydinspiniä','MRI uses nuclear spin',
 'Magneettikuvauksessa vahva magneettikenttä, radiotaajuiset pulssit ja kenttägradientit ohjaavat ydinspinien vasteen mittausta ja paikannusta. Kudosten erilaiset relaksaatio-ominaisuudet antavat kontrastia. MRI ei käytä ionisoivaa säteilyä. Se ei kuitenkaan tarkoita, että voimakas magneettikenttä tai radiotaajuinen energiansiirto olisi sama kuin kentätön ympäristö.',
 'MRI uses a strong magnetic field, radiofrequency pulses and gradients to excite, detect and localise nuclear-spin response. Tissue relaxation differences provide contrast. MRI does not use ionising radiation, but strong fields and RF energy transfer still differ from a field-free environment.'),
 S('Sädehoidon fysikaalinen tavoite','Physical aim of radiotherapy',
 'Sädehoidossa pyritään kohdistamaan energiaa hoitokohteeseen ja rajaamaan muun kudoksen altistusta. Ulkoiset suurienergiaiset fotonit voivat olla elektronikiihdyttimen tuottamia röntgensäteitä; kaikki hoitofotonit eivät ole ydinperäistä gammaa. Elektronisäteillä ja lähelle viedyllä lähteellä on omat syvyys- ja geometriapiirteensä.',
 'Radiotherapy aims to deposit energy in a target while limiting other tissue exposure. High-energy treatment photons can be X-rays from an electron accelerator; they are not all nuclear gamma rays. Electron beams and brachytherapy sources have their own depth and geometric properties.'),
 S('Protonit ja neutronisieppaus','Protons and neutron capture',
 'Protonien energiakertymä kasvaa jarrutuksen loppuvaiheessa Braggin huipuksi. Myös sisääntuloreitillä kertyy annosta, eikä kantama ole täydellisen epävarmuudeton. Boorineutronikaappaushoidon ideassa neutroni siepataan boori-10:een ja syntyy lyhytkantamaisia varattuja tuotteita. Tämä Braggin huippu ei ole sama asia kuin kiteen Braggin diffraktioehto.',
 'Proton energy deposition rises near the end of range into a Bragg peak. Entrance dose remains and range has uncertainties. Boron neutron-capture therapy uses neutron capture in boron-10 to produce short-range charged products. This Bragg peak is distinct from the Bragg diffraction condition.'),
 S('Muita hyötykäyttöjä','Other useful applications',
 'Säteilyä käytetään myös merkkiaineena, materiaalitutkimuksessa, paksuusmittauksissa ja steriloinnissa. Menetelmän selitys lähtee mitattavan tai muutettavan suureen tunnistamisesta. Kohteen säteilyttäminen ja radioaktiivisen aineen päätyminen siihen ovat eri ilmiöitä. Neutronien aiheuttama aktivaatio erotetaan tavallisesta fotonisäteilyn vaimenemisesta.',
 'Radiation also supports tracing, material analysis, thickness measurements and sterilisation. Explain each application by identifying the measured or changed quantity. Irradiation differs from contamination by radioactive material, and neutron activation differs from ordinary photon attenuation.')],
 [('Rakennetta vai toimintaa?','Structure or function?','CT ja PET voivat täydentää toisiaan, koska ne mittaavat eri asioita.','CT and PET complement one another because they measure different quantities.'),('Kaksi Braggia','Two Bragg concepts','Kideinterferenssin ehto ja protonien syvyysannoshuippu liittyvät eri mekanismeihin.','Crystal diffraction and proton depth-dose peaks involve different mechanisms.')],
 ('Älä kutsu MRI:tä radioaktiiviseksi menetelmäksi tai jokaista suurienergiaista hoitofotonia gammasäteeksi.','MRI is not a radioactive-tracer technique, and not every high-energy therapy photon is a gamma ray.'),
 ['annihilation','attenuation'],'imaging','83–85',
 E('PET:n havaintosuora','PET line of response','Oppikirjan PET-periaatteessa kaksi vastakkaista annihilaatiofotonia havaitaan samanaikaisesti.','In the textbook PET principle, opposite annihilation photons are detected in coincidence.',[
 ('Kahden ilmaisimen sijainnit määräävät suoran, jolla tapahtuma likimain sijaitsee.','The detector pair defines a line on which the event approximately lies.',''),
 ('Yksi pari ei vielä määrää täsmällistä pistettä; moni tapahtuma ja rekonstruktio tuottavat jakauman.','One pair does not determine an exact point; many events and reconstruction produce the distribution.','')],
 'PET kuvaa merkkiaineen jakaumaa useista 511 keV:n fotonipareista.','PET reconstructs tracer distribution from many pairs of 511 keV photons.','84'))

# 6. Cosmology is supplied mainly by the textbook; the lecture does not cover all of it.
L('universe',5,('Alkuräjähdys ja laajeneva avaruus','The Big Bang and expanding space'),
 ('Alkuräjähdysmalli kuvaa kuumaa tiheää alkuvaihetta ja avaruuden laajenemista.','The Big Bang model describes a hot dense early state and expansion of space.'),[
 S('Ei räjähdys avaruuden keskellä','Not an explosion at a central point',
 'Alkuräjähdysmallissa havaittava maailmankaikkeus on kehittynyt kuumasta ja tiheästä tilasta. Malli ei kuvaa aineen räjähtämistä yhdestä keskuksesta valmiiseen tyhjään tilaan. Laajeneminen koskee avaruuden suurimittakaavaista geometriaa. Aurinkokunnan tai atomin kaltaiset sidotut rakenteet eivät kasva samalla kosmisella mittakaavatekijällä.',
 'The Big Bang model traces the observable universe back to a hot dense state. It is not matter exploding from one centre into pre-existing empty space. Expansion concerns large-scale geometry; bound systems such as atoms and the Solar System do not simply grow with the cosmic scale factor.'),
 S('Punasiirtymä havaintona','Redshift as an observation',
 'Kaukana olevan aineen tunnetut spektriviivat voivat näkyä pidemmillä aallonpituuksilla. Kosmologinen tulkinta liittää tämän valon aallonpituuden venymiseen avaruuden laajetessa. Pienillä punasiirtymillä etäisyyden ja loittonemisen likimääräinen suhde on hyödyllinen. Suurissa punasiirtymissä tarvitaan kosmologista mallia eikä pelkkää klassista Doppler-kaavaa.',
 'Known lines from distant matter can be observed at longer wavelengths. Cosmological redshift interprets this as wavelength stretching during expansion. A distance–recession approximation is useful at small redshifts. Large redshifts require a cosmological model rather than a classical Doppler formula alone.'),
 S('Eri aikakausilla eri rakenteet','Different structures at different epochs',
 'Varhaisessa kuumassa ympäristössä muodostuivat hiukkaset ja myöhemmin kevyet ytimet. Neutraalit atomit syntyivät paljon myöhemmin, kun säteily ei enää jatkuvasti ionisoinut ainetta. Ensimmäiset tähdet ja galaksit kehittyivät tämän jälkeen gravitaation kasvattamista rakenteista. Aikajanassa näitä tapahtumia ei tiivistetä yhdeksi samanaikaiseksi hetkeksi.',
 'Particles and later light nuclei formed in the early hot environment. Neutral atoms appeared much later when radiation no longer kept matter ionised. Stars and galaxies subsequently developed from gravitationally growing structure. These epochs should not be collapsed into one simultaneous event.'),
 S('Näyttö ja mallin rajat','Evidence and model limits',
 'Laajenemishavainnot, kosminen taustasäteily ja kevyiden alkuaineiden runsaudet tukevat kuuman alkuvaiheen mallia yhdessä. Noin 13,8 miljardin vuoden ikä on kosmologiseen malliin perustuva arvio. Malli ei yksin vastaa kaikkiin kaikkein varhaisinta tilaa tai aine–antiaine-epäsymmetrian alkuperää koskeviin kysymyksiin.',
 'Expansion observations, the cosmic microwave background and light-element abundances jointly support the hot early-universe model. An age near 13.8 billion years is a cosmological-model estimate. The model does not by itself settle every question about the earliest state or the origin of matter–antimatter asymmetry.')],
 [('Aika ja etäisyys','Time and distance','Valon kulkuaika ei ole automaattisesti sama kuin nykyinen etäisyys jaettuna c:llä laajenevassa avaruudessa.','Light travel time is not automatically present distance divided by c in expanding space.'),('Useita havaintoja','Several observations','Yksi spektriviiva ei yksin sisällä koko kosmologista historiaa.','One spectral line does not by itself contain the whole cosmic history.')],
 ('Älä piirrä maailmankaikkeudelle räjähdyskeskusta tai oleta kaikkien sidottujen esineiden laajenevan mukana.','Do not assign expansion a central explosion point or assume every bound object expands with it.'),
 ['redshift'],'universe','89–91',
 E('Viivan venyminen','A stretched spectral line','Oppikirjan punasiirtymän käsitteen matemaattinen havainnollistus: 400 nm:n viiva havaitaan 600 nm:ssä.','Mathematical illustration of the textbook redshift concept: a 400 nm line is observed at 600 nm.',[
 ('Muodostetaan aallonpituuksien suhteellinen muutos.','Calculate the relative wavelength change.',r'z=\frac{600-400}{400}=0.50'),
 ('Mittakaavatekijöiden suhde on 1+z.','The scale-factor ratio is 1+z.',r'\frac{a_{\mathrm{nyt}}}{a_{\mathrm{emit}}}=1.50')],
 'Valon matkan aikana kosminen mittakaava on kasvanut tässä mallissa kertoimella 1,5. Tästä ei suoraan päätellä klassista nopeutta 0,5c.','The scale factor grew by 1.5 in this model; this does not directly imply a classical velocity of 0.5c.','89–91',False))

L('cmb',5,('Kosminen mikroaaltotausta','The cosmic microwave background'),
 ('Taustasäteily on varhaisen kuuman säteilyn jäähtynyt jälki, joka vapautui kulkemaan atomien muodostuessa.','The background is cooled early thermal radiation that decoupled as neutral atoms formed.'),[
 S('Miksi varhainen avaruus oli läpinäkymätön?','Why the early universe was opaque',
 'Kuumassa varhaisessa plasmassa vapaat elektronit sirottivat fotoneja tehokkaasti. Fotonit olivat yhteydessä aineeseen eikä valo kulkenut pitkää matkaa siroamatta. Kyse ei ollut nykyisten tähtien säteilyn kertymisestä tyhjään avaruuteen. Varhaisen säteilyn lämpötasapaino tuotti lähes mustan kappaleen spektrin.',
 'Free electrons in the hot early plasma scattered photons efficiently, coupling radiation to matter. Light could not travel far without scattering. This was not accumulated light from today’s stars. Early thermal equilibrium produced a nearly blackbody spectrum.'),
 S('Rekombinaatio ja irtikytkeytyminen','Recombination and decoupling',
 'Noin 380 000 vuoden kohdalla lämpötila oli laskenut niin, että neutraalit atomit saattoivat säilyä. Vapaita elektroneja oli vähemmän ja fotonit pääsivät kulkemaan pitkiä matkoja. CMB-fotonit olivat pääosin olemassa jo aikaisemmassa säteilykentässä; ne eivät ole pelkästään vasta rekombinaatiossa syntyneitä fotoneja.',
 'Around 380,000 years after the early hot phase, cooling allowed neutral atoms to persist. Fewer free electrons let photons travel freely. Most CMB photons already belonged to the earlier radiation field; they were not all newly emitted during recombination.'),
 S('Miksi nyt mikroaaltoja?','Why microwaves today?',
 'Avaruuden myöhempi laajeneminen on venyttänyt aallonpituuksia ja pienentänyt fotonienergioita. Nykyinen spektri vastaa noin 2,725 K:n mustaa kappaletta. Tämä on säteilykentän lämpötila eikä väite kaiken avaruuden kaasun samasta lämpötilasta. Aallonpituutta kohti ja taajuutta kohti esitettyjen spektrien huiput ovat eri kohdissa.',
 'Later expansion stretched wavelengths and lowered photon energies. The present spectrum corresponds to a blackbody near 2.725 K. This is the radiation-field temperature, not the temperature of every cosmic gas. Per-wavelength and per-frequency spectra have different peak positions.'),
 S('Pienet erot sisältävät tietoa','Small variations carry information',
 'Taustasäteily on hyvin samanlaista eri suunnissa, mutta siinä on pieniä vaihteluja. Ne liittyvät varhaisen aine–säteilyjärjestelmän rakenteisiin ja auttavat rajaamaan kosmologisia malleja. Tässä sivuston väritetty taivaskuva on havainnollistava eikä aito satelliittiaineisto. Väriasteikko ei tarkoita lämpötilojen suuria arkisia eroja.',
 'The background is highly uniform across directions, with small variations related to early matter–radiation structure. They constrain cosmological models. The coloured sky illustration here is schematic rather than satellite measurement data; its exaggerated colours do not indicate large everyday temperature differences.')],
 [('Ytimet ennen atomeja','Nuclei before atoms','Varhaiset ytimet muodostuivat minuuttien kuluessa, neutraalit atomit satojatuhansia vuosia myöhemmin.','Light nuclei formed within minutes, neutral atoms hundreds of thousands of years later.'),('Kaksi spektriakselia','Two spectral representations','Bλ-huippu ja Bν-huippu eivät muunnu toisikseen pelkällä c=fλ-vaihdolla.','Bλ and Bν peaks do not interconvert by simply applying c=fλ.')],
 ('2,725 K kuvaa CMB:n spektriä; se ei poista kaasujen erilaisia lämpötiloja eikä kaikkea kvanttista liikettä.','2.725 K describes the CMB spectrum, not every gas temperature or an absence of all quantum motion.'),
 ['wien','photon'],'cmb','90–92',
 E('CMB:n aallonpituusspektrin huippu','Peak of the CMB wavelength spectrum','Yhdistetään oppikirjan noin 2,725 K:n tausta ja sen myöhempi Wienin lain sovellus.','Combine the textbook’s roughly 2.725 K background with its later Wien-law application.',[
 ('Lasketaan nimenomaan aallonpituutta kohti esitetyn spektrin huippu.','Calculate the peak specifically for a per-wavelength spectrum.',r'\lambda_{\max}=\frac{2.898\times10^{-3}}{2.725}\,\mathrm m\approx1.06\,\mathrm{mm}')],
 'Bλ-esityksen huippu on noin 1,06 mm. Taajuusesityksen huippuun liitetty aallonpituus on eri luku.','The Bλ peak is about 1.06 mm; the wavelength associated with a Bν peak is different.','90–91,98',False))

L('primordial',5,('Alkuydinsynteesi ja kevyet alkuaineet','Primordial nucleosynthesis and light elements'),
 ('Varhainen ydinsynteesi tuotti lähinnä vetyä ja heliumia, ei koko jaksollista järjestelmää.','Early nucleosynthesis mainly produced hydrogen and helium, not the entire periodic table.'),[
 S('Protonit, neutronit ja jäähtyminen','Protons, neutrons and cooling',
 'Varhaisessa kuumassa maailmankaikkeudessa hiukkasten muunnokset ja laajeneminen muuttivat protonien ja neutronien suhteita. Vapaat neutronit voivat hajota heikosti. Kun lämpötila laski riittävästi, kevyet ytimet pystyivät säilymään niitä hajottavilta fotoneilta. Laajenemisen nopeus ja reaktioiden nopeudet kilpailivat.',
 'Particle conversions and expansion shaped proton–neutron proportions in the hot early universe. Free neutrons can decay weakly. Cooling eventually allowed light nuclei to survive destructive photons. Expansion and nuclear reaction rates competed.'),
 S('Deuteriumista heliumiin','From deuterium to helium',
 'Deuterium sisältää protonin ja neutronin ja toimii tärkeänä välivaiheena. Sen jälkeen reaktiot voivat tuottaa helium-3:a ja helium-4:ää. Osa deuteriumista ja muista kevyistä ytimistä jää jäljelle. Ei pidä kirjoittaa pelkkää kahden protonin yhdistymistä helium-4:ksi ilman tarvittavia välivaiheita ja hiukkasmuunnoksia.',
 'Deuterium contains a proton and neutron and serves as an important intermediate. Further reactions form helium-3 and helium-4, with traces of deuterium and other light nuclei remaining. Two protons alone do not simply combine into helium-4 without the required steps and particle conversions.'),
 S('Mitä runsausprosentti tarkoittaa?','What an abundance percentage means',
 'Yksinkertaistettu alkuperäisen tavallisen aineen koostumus on noin 75 massaprosenttia vetyä ja 25 prosenttia heliumia sekä pieniä jälkiä muista kevyistä isotoopeista. Tämä ei ole koko maailmankaikkeuden energiaosuuksien jako. Massaprosentti ja atomien lukumääräprosentti eroavat, koska heliumydin on noin neljä kertaa vety-ydintä raskaampi.',
 'A simplified primordial ordinary-matter composition is roughly 75% hydrogen and 25% helium by mass, plus traces of other light isotopes. These are not fractions of the total cosmic energy budget. Mass and atom-number percentages differ because helium nuclei are about four times as massive as hydrogen nuclei.'),
 S('Miksi raskaat alkuaineet puuttuvat?','Why heavy elements are scarce',
 'Nopea laajeneminen, jäähtyminen ja reaktioverkon pullonkaulat rajoittivat raskaiden ydinten syntyä. Suuri osa myöhemmistä raskaista alkuaineista muodostui tähdissä ja niiden ympäristöissä. Alkuydinsynteesi muodosti ytimiä; neutraalien atomien muodostuminen on paljon myöhempi vaihe. Kevyiden alkuaineiden havainnot testaavat varhaisen maailmankaikkeuden mallia.',
 'Rapid expansion, cooling and reaction bottlenecks limited heavy-nucleus formation. Most heavier elements formed later in stars and related environments. Primordial nucleosynthesis formed nuclei; neutral atoms came much later. Observed light-element abundances test the early-universe model.')],
 [('Tavallinen aine','Ordinary matter','Heliumin 25 massaprosenttia ei tarkoita 25 % pimeästä aineesta ja energiasta.','25% helium by mass does not refer to dark matter and dark energy.'),('Jäljelle jäävät välituotteet','Surviving intermediates','Deuteriumin pieni nykyinen runsaus on myös havaintorajoite.','The small surviving deuterium abundance is also an observational constraint.')],
 ('Älä sekoita minuutteja kestänyttä ydinsynteesiä paljon myöhempään elektronien sitoutumiseen atomeiksi.','Do not confuse early nucleosynthesis within minutes with much later electron binding into atoms.'),
 ['nucleus'],'nucleosynthesis','91–92',
 E('Massaprosentista ydinmäärien suhteeseen','From mass fraction to nucleus count ratio',
 'Oppikirjan 75 % vetyä ja 25 % heliumia tulkitaan yksinkertaistetuksi massajaoksi.','Interpret the textbook 75% hydrogen and 25% helium as a simplified mass split.',[
 ('Heliumydin on likimain neljä atomimassayksikköä ja vety-ydin yksi.','A helium nucleus is approximately four mass units and hydrogen one.',r'\frac{N_{\mathrm{He}}}{N_{\mathrm H}}\approx\frac{0.25/4}{0.75/1}=\frac1{12}')],
 'Heliumytimiä on tässä mallissa noin yksi jokaista kahtatoista vety-ydintä kohti, ei joka neljäs ydin.','There is about one helium nucleus per twelve hydrogen nuclei, not one in every four nuclei.','91–92',False))

L('stars',5,('Tähtien fuusio ja elinkaari','Stellar fusion and evolution'),
 ('Tähden massa ohjaa polttoainevaiheita, elinikää ja lopputilaa.','Stellar mass influences fuel stages, lifetime and final remnant.'),[
 S('Gravitaatio ja paine','Gravity and pressure',
 'Kaasupilven gravitaatiokutistuminen nostaa sisäosan lämpötilaa ja tiheyttä. Vakaan tähden sisäisen painegradientin voima vastustaa gravitaatiota. Fuusio korvaa avaruuteen säteilevää energiaa ja ylläpitää olosuhteita, ei lisää erillistä mekaanista ulospäin vaikuttavaa fuusiovoimaa. Tasapaino muuttuu polttoaineen ja rakenteen kehittyessä.',
 'Gravitational contraction heats and compresses a gas cloud. In a stable star the pressure-gradient force opposes gravity. Fusion replaces radiated energy and sustains conditions; it is not an additional mechanical outward fusion force. Equilibrium changes as fuel and structure evolve.'),
 S('Vedystä heliumia','Hydrogen to helium',
 'Auringon kaltaisessa tähdessä protoni–protoniketju muuntaa nettoa neljästä protonista helium-4:ksi ja sisältää positroneja sekä neutriinoja. Joissakin tähdissä CNO-kierto käyttää hiili-, typpi- ja happiytimiä katalyyttisessä ketjussa. Pääasiallinen polttoaine on silti vety eikä katalyyttien tavallinen kemiallinen palaminen.',
 'In a Sun-like star the proton–proton chain ultimately converts four protons into helium-4, including positrons and neutrinos. Other stars can use the CNO cycle, with carbon, nitrogen and oxygen nuclei acting in a catalytic chain. Hydrogen remains the main fuel; this is nuclear fusion, not chemical burning.'),
 S('Helium ja raskaammat polttovaiheet','Helium and later burning stages',
 'Vedyn vähentyessä ytimessä rakenne muuttuu ja ympäröivissä kuorissa voi jatkua fuusiota. Heliumista syntyy kolmoisalfaprosessissa hiiltä ja alfakaappauksilla myös happea. Riittävän massiiviset tähdet etenevät useisiin raskaampiin polttovaiheisiin. Ytimen rauta-ryhmän rakenne liittyy sidososuuskäyrään ja energian saannin muuttumiseen.',
 'After core hydrogen depletion, structure changes and fusion can continue in surrounding shells. Triple-alpha burning makes carbon from helium, and alpha capture can make oxygen. Sufficiently massive stars undergo further burning stages. Iron-group core formation connects to the binding curve and changing nuclear energy supply.'),
 S('Eri massat, eri loppu','Different masses, different endings',
 'Auringon kaltainen tähti päätyy lopulta pääosin hiili–happi-valkoiseksi kääpiöksi ulkoisten kerrosten poistuttua. Massiivisemman tähden ydin voi romahtaa ja jättää neutronitähden tai mustan aukon sekä osallistua supernovaan. Kaikki tähdet eivät räjähdä supernovina. Tähtien poistama aine rikastaa seuraavien tähtien ja planeettojen lähtöainetta.',
 'A Sun-like star ultimately leaves a mainly carbon–oxygen white dwarf after shedding outer layers. A massive star can undergo core collapse and leave a neutron star or black hole with a supernova. Not every star explodes. Ejected material enriches the ingredients of later stars and planets.')],
 [('Ydinreaktio, ei palaminen','Nuclear reaction, not combustion','Tähden energialähde ei tarvitse happea kemiallisen palamisen tapaan.','Stellar energy production does not require chemical combustion with oxygen.'),('Massa ohjaa elinkaarta','Mass shapes evolution','Suurempi polttoainemäärä ei automaattisesti tarkoita pidempää elinikää, koska kulutustahti voi kasvaa paljon.','More fuel does not automatically mean longer life because consumption can rise much faster.')],
 ('Älä anna kaikille tähdille samaa fuusioketjua, lopputilaa tai elinikää.','Do not assign every star the same fusion chain, remnant or lifetime.'),
 ['binding','q'],'stars','92–94',
 E('Sama polttoaineperiaate, eri reitti','Same fuel principle, different pathway',
 'Oppikirjan protoniketjua ja CNO-kiertoa verrataan.','Compare the textbook proton chain and CNO cycle.',[
 ('Molemmissa nettovaikutus on vedyn muuttuminen heliumiksi.','Both ultimately convert hydrogen to helium.',''),
 ('CNO-ytimet voivat palautua ketjun lopussa eivätkä ole kuluvan energian yksinkertainen pääpolttoaine.','CNO nuclei can be regenerated and are not simply the main consumed fuel.','')],
 'Reaktion välivaiheet eroavat, mutta energia saadaan ydinmassojen kokonaiserosta.','The intermediate steps differ, while energy comes from the overall nuclear mass difference.','92–94'))

L('heavy-elements',5,('Raskaiden alkuaineiden synty','Origins of heavy elements'),
 ('Neutronisieppaus ja beetahajoaminen rakentavat monia raskaita ytimiä.','Neutron capture and beta decay build many heavy nuclei.'),[
 S('Rauta-alueen jälkeen','Beyond the iron group',
 'Raskaampien ydinten tavallinen fuusio ei yleisesti tuota energiaa samalla tavalla kuin kevyiden ydinten fuusio. Raskaita alkuaineita voi silti muodostua energiakkaissa ja neutronirikkaissa ympäristöissä. Neutroni ei kohtaa positiivisen ytimen sähköistä Coulombin estettä, vaikka sieppaustodennäköisyys riippuu ytimestä ja neutronienergiasta.',
 'Ordinary fusion of heavier nuclei does not generally release energy like light-nucleus fusion. Heavy elements can nevertheless form in energetic neutron-rich environments. A neutron has no electric Coulomb barrier against a positive nucleus, although capture probability depends on the nucleus and neutron energy.'),
 S('Neutronisieppaus kasvattaa A:ta','Neutron capture raises A',
 'Sieppauksessa massaluku kasvaa yhdellä ja järjestysluku säilyy. Muodostuva ydin voi olla virittynyt ja purkaa energiaa esimerkiksi gammasäteilyllä. Jos uusi isotooppi on epävakaa beetamiinukselle, neutroni voi muuttua protoniksi ja Z kasvaa. Näiden vaiheiden yhdistelmä siirtää ainetta uusiksi alkuaineiksi.',
 'Capture raises mass number by one without changing atomic number. The product can be excited and release energy through gamma emission. If unstable to beta minus, a neutron can become a proton and raise Z. Repeated capture and beta steps produce new elements.'),
 S('Hidas ja nopea prosessi','Slow and rapid processes',
 'Hitaassa s-prosessissa seuraavan neutronin sieppaus on usein hitaampaa kuin epävakaan välituotteen beetahajoaminen. Nopeassa r-prosessissa sieppauksia tapahtuu ennen kuin monet välituotteet ehtivät hajota. Nimet vertaavat aikaskaaloja, eivät yhden yleisen ydinkellon absoluuttista nopeutta. Reitti riippuu neutronivuosta ja ydinominaisuuksista.',
 'In the slow s-process, an unstable intermediate often beta-decays before another neutron is captured. In the rapid r-process, many captures occur before beta decay. These names compare competing timescales rather than refer to one universal nuclear clock. Neutron flux and nuclear properties determine the path.'),
 S('Mistä aine kulkeutuu meille?','How the material reaches us',
 'Kehittyneet tähdet tuottavat s-prosessin aineita ja neutronitähtien yhdistymiset sekä eräät räjähdysympäristöt voivat tuottaa r-prosessin aineita. Kaikkia raskaita alkuaineita ei pidä selittää vain yhdellä supernovatyypillä. Tähtituulet, purkaukset ja räjähdykset levittävät aineen tähtienväliseen avaruuteen, josta syntyy myöhempiä planeettajärjestelmiä.',
 'Evolved stars contribute s-process material, while neutron-star mergers and some explosive environments can produce r-process material. One supernova type does not explain all heavy elements. Winds, outflows and explosions distribute these products into material for later planetary systems.')],
 [('Kaksi eri askelta','Two different steps','Neutronin sieppaus muuttaa A:ta; beetamiinus muuttaa Z:aa samalla A:lla.','Neutron capture changes A; beta-minus changes Z at fixed A.'),('Aikaskaalojen kilpailu','Competing timescales','Sama ydinverkko voi kulkea eri reittiä eri neutronivuossa.','The same nuclear network can follow different paths at different neutron fluxes.')],
 ('Älä esitä neutronisieppausta alkuaineen automaattisena vaihtumisena: ensin Z pysyy samana.','Neutron capture does not immediately change the element: Z initially stays fixed.'),
 ['nucleus','beta'],'heavy-elements','94–95',
 E('Sieppaus ja beetamiinus peräkkäin','Capture followed by beta minus',
 'Oppikirjan raskaan ytimen muodostuksen yleinen askelpari.','A generic two-step sequence from the textbook heavy-element model.',[
 ('Neutronisieppaus kasvattaa massalukua ja voi emittoida gamman.','Neutron capture increases A and can emit gamma.',r'{}^A_Z\mathrm X+n\longrightarrow{}^{A+1}_Z\mathrm X+\gamma'),
 ('Mahdollinen beetamiinus kasvattaa järjestyslukua.','A possible beta-minus step raises Z.',r'{}^{A+1}_Z\mathrm X\longrightarrow{}^{A+1}_{Z+1}\mathrm Y+e^-+\bar\nu_e')],
 'Askelpari lisää yhden nukleonin ja voi lopulta tuottaa seuraavan alkuaineen. Kaikkien kanavien pitää olla energeettisesti sallittuja.','The pair adds a nucleon and can lead to the next element; each channel must be energetically allowed.','94–95'))

L('dark-universe',5,('Pimeä aine ja pimeä energia','Dark matter and dark energy'),
 ('Pimeän aineen gravitaationäyttö ja laajenemisen kiihtymistä kuvaava pimeä energia ovat eri kysymyksiä.','Evidence for gravitating dark matter differs from dark energy associated with accelerated expansion.'),[
 S('Näkyvä aine ei selitä kaikkea gravitaatiota','Visible matter does not explain all gravity',
 'Galaksien ulko-osien kiertonopeudet voivat pysyä suurempina kuin pelkän havaitun tähdistön perusteella odotetaan. Myös gravitaatiolinssit, galaksijoukot ja rakenteen kasvu antavat gravitaatiotietoa. Pimeä aine on näiden yhteensopivaa tulkintaa kuvaava ainekomponentti, joka ei säteile tavallisen tähdistön tapaan. Pelkkä pimeä kaasu tai sammuneet tähdet eivät riitä koko tarvittavaksi komponentiksi.',
 'Outer galaxy rotation speeds can exceed predictions based on visible stars alone. Lensing, clusters and structure growth provide additional gravitational evidence. Dark matter describes a matter component consistent with these observations without shining like ordinary stars. Dark gas or extinguished stars alone do not supply the entire required component.'),
 S('Koostumus on avoin','Its identity remains open',
 'Pimeän aineen vaikutuksia päätellään gravitaatiosta, mutta sen mikroskooppista koostumusta ei tunneta varmasti. Tiettyä ehdokashiukkasta ei esitetä jo löydettynä. Havainnon ja teoreettisen tulkinnan ero on tieteellisen vastauksen osa. Standardimalli ei nykyisessä muodossaan yksin anna varmistettua koostumusta.',
 'Its gravitational effects can be inferred, while its microscopic composition remains uncertain. Do not present a proposed particle candidate as already discovered. Separating observation from theoretical interpretation is part of a scientific explanation. The present Standard Model does not supply a confirmed identity.'),
 S('Pimeä energia ja kiihtyminen','Dark energy and acceleration',
 'Laajenemisen aikakehitystä koskevat havainnot tukevat nykyisen standardikosmologian kiihtyvää laajenemista. Pimeä energia on tätä kuvaavan komponentin nimi; kosmologinen vakio on yksi mallimuoto. Tämä ei ole sama gravitaatioselitys kuin galaksien pimeä aine, eikä havainto tarkoita pimeän aineen muuttumista pimeäksi energiaksi.',
 'Observations of expansion history support accelerated expansion in standard cosmology. Dark energy names the associated component, with a cosmological constant as one model. This is different from dark matter inferred in galaxies and does not mean dark matter turns into dark energy.'),
 S('Kosminen budjetti on malliriippuvainen','The cosmic budget is model-dependent',
 'Tavallisen aineen, pimeän aineen ja pimeän energian usein esitetyt osuudet noin 5 %, 27 % ja 68 % ovat likimääräisiä standardimallin energiaosuuksia. Ne eivät ole tarkkoja universaaleja vakioita tai atomien lukumääräosuuksia. Todisteet tulevat useista havainnoista ja mallin oletukset vaikuttavat tulkintaan.',
 'Commonly quoted ordinary-matter, dark-matter and dark-energy fractions near 5%, 27% and 68% are approximate standard-model energy fractions. They are not exact constants or atom-count fractions. Several observations support the inference, whose interpretation also depends on model assumptions.')],
 [('Aine ja energia erikseen','Separate the components','Galaksin kiertokäyrä ja kosmisen laajenemisen kiihtyminen ovat eri havaintotyyppejä.','A galaxy rotation curve and cosmic acceleration are different kinds of observation.'),('Vahva näyttö, avoin identiteetti','Strong evidence, open identity','Gravitaatiohavainnot eivät vielä kerro pimeän aineen hiukkasen nimeä.','Gravitational evidence does not yet name a dark-matter particle.')],
 ('Älä yhdistä pimeää ainetta ja pimeää energiaa yhdeksi tunnetuksi aineeksi tai esitä prosentteja täsmällisinä vakioina.','Do not merge dark matter and dark energy into one known substance or present the fractions as exact constants.'),
 [],'dark-universe','95–97',
 E('Mitä likimääräiset osuudet tarkoittavat?','Interpreting approximate fractions',
 'Oppikirjan standardikosmologian esimerkkiosuudet ovat 5, 27 ja 68 prosenttia.','The textbook’s illustrative standard-cosmology fractions are 5, 27 and 68 percent.',[
 ('Tarkistetaan, että esimerkkibudjetti summautuu sataan.','Check that the illustrative budget sums to a hundred.',r'5+27+68=100'),
 ('Pimeän energian ja pimeän aineen suhde on likimääräinen.','The dark-energy to dark-matter ratio is approximate.',r'68/27\approx2.52')],
 'Luvut ovat malliriippuvainen energiajakauma, eivät 5 % atomeja ja 95 % tyhjää.','These are model-dependent energy shares, not 5% atoms and 95% empty space.','95–97',False))


# Keep the full source coverage explicit without adding learner tasks.
def add_section(topic, section):
    next(l for l in LESSONS if l['id']=='fy8-'+topic)['sections'].append(section)

add_section('hydrogen', S('Bohrin säteet ja seisovan aallon tulkinta','Bohr radii and the standing-wave interpretation',
 'Historiallisessa vetymallissa sallitut säteet kasvavat pääkvanttiluvun neliön suhteessa. De Broglien seisovan aallon tulkinnassa kehälle mahtuu kokonaisluku aallonpituuksia. Tämä auttaa yhdistämään kvanttiehdot aineaaltoon, mutta ei tee Bohrin ympyrästä nykyisen kvanttimekaniikan tarkkaa elektronirataa. Paschenin spektrisarjan alempi tila on n=3.',
 'In the historical hydrogen model, allowed radii grow as principal quantum number squared. A de Broglie standing-wave interpretation fits an integer number of wavelengths around the circumference. It links the quantum condition to matter waves without establishing a definite modern electron trajectory. The Paschen series has lower state n=3.',
 r'r_n=a_0n^2,\quad a_0\approx0.0529\,\mathrm{nm},\qquad2\pi r_n=n\lambda'))

add_section('alpha', S('Diojen energia- ja liikemäärätase','The slide energy and momentum balances',
 'Kun emoydin on levossa ja valitussa kanavassa ei jää viritysenergiaa eikä synny muuta hiukkasta, Q jakautuu kahden tuotteen liike-energioihin. Merkintä t tarkoittaa tässä tytärydintä, ei aikaa. Vastakkaiset liikemäärät määräävät energian jakautumisen. Jos valitaan virittynyt tytär, käytettävissä olevaan Q-arvoon tehdään sitä vastaava korjaus.',
 'For a stationary parent and a channel without retained excitation or another emitted particle, Q becomes the two product kinetic energies. Subscript t denotes the daughter here, not time. Opposite momenta determine the partition. An excited daughter requires the corresponding correction to the available Q value.',
 r'Q=\frac12m_\alpha v_\alpha^2+\frac12m_tv_t^2,\qquad m_\alpha\bar v_\alpha+m_t\bar v_t=\bar0'))

add_section('fission', S('Tasapainotettu esimerkkikanava ja hyötöperiaate','A balanced fission channel and breeding',
 'Diojen kanavassa massalukujen summa on 236 ja järjestyslukujen 92 molemmin puolin. Uraani-238 voi lisäksi siepata neutronin, jolloin syntyvä uraani-239 muuttuu beetahajoamisilla neptunium-239:n kautta plutonium-239:ksi. Näin hedelmällisestä lähtönuklidista voidaan muodostaa fissioituvaa ainetta. Tätä kutsutaan hyötöperiaatteeksi, eikä se tarkoita jokaisen neutronin päätyvän hyödylliseen tuotteeseen.',
 'The slide example conserves summed mass number 236 and atomic number 92. Uranium-238 can also capture a neutron; uranium-239 can beta-decay through neptunium-239 to plutonium-239, producing fissile material from a fertile nuclide. This is the breeding principle, not a claim that every neutron becomes useful fuel.',
 r'{}^1_0n+{}^{235}_{92}\mathrm U\longrightarrow{}^{141}_{56}\mathrm{Ba}+{}^{92}_{36}\mathrm{Kr}+3\,{}^1_0n'))

add_section('microscopy', S('STM:n kaksi pyyhkäisytapaa','Two STM scanning modes',
 'Vakiovirtatilassa säätö muuttaa kärjen korkeutta, jotta tunnelointivirta pysyy valittuna; korkeuden muutos muodostaa kartan. Vakiokorkeustilassa kärjen korkeus pidetään likimain samana ja virran muutoksia mitataan. Virta riippuu etäisyyden lisäksi paikallisesta elektronirakenteesta. Siksi kuvan kirkkaus ei ole aina pelkkä geometrinen korkeus.',
 'In constant-current mode feedback adjusts tip height to maintain the selected tunnelling current, giving a height map. In constant-height mode the tip remains approximately level and current variations are measured. Current also depends on local electronic structure, so image brightness is not always purely geometric height.'))

add_section('radiation', S('Radon ja sisäinen altistus','Radon and internal exposure',
 'Radon on uraani–radium-hajoamisketjuihin kuuluva radioaktiivinen kaasu, joka voi kulkeutua maaperästä rakennusten sisäilmaan. Hengitetyt lyhytikäiset hajoamistuotteet voivat kiinnittyä hengitysteihin. Niiden alfahajoamiset siirtävät energiaa lähellä olevaa kudosta ionisoimalla. Tämä havainnollistaa, miksi lyhyt ulkoinen kantama ei poista sisäisen lähteen merkitystä.',
 'Radon is a radioactive gas in uranium–radium decay chains that can enter buildings from the ground. Inhaled short-lived decay products can deposit in the airways. Their alpha decays transfer energy through ionisation close to tissue. This illustrates why short external range does not remove the significance of an internal source.'))

add_section('universe', S('Valovuosi ja menneisyyteen katsominen','Light-years and looking back in time',
 'Valovuosi on matkan yksikkö: matka, jonka valo kulkee tyhjiössä vuodessa, noin 9,46×10¹⁵ m. Valon rajallinen nopeus tarkoittaa, että havaitsemme kaukaisen kohteen sen aiemmassa tilassa. Auringon valo saapuu Maahan noin kahdeksassa minuutissa. Kosmisilla etäisyyksillä nykyetäisyys, valon kulkuaika ja laajeneminen erotetaan tarkemmassa mallissa.',
 'A light-year is a distance: the distance light travels in vacuum in one year, about 9.46×10¹⁵ m. Finite light speed means we see a distant source as it was earlier. Sunlight reaches Earth in about eight minutes. Over cosmic distances, present distance, light-travel time and expansion must be distinguished in a cosmological model.',
 r'1\,\mathrm{ly}\approx9.46\times10^{15}\,\mathrm m'))

stars=next(l for l in LESSONS if l['id']=='fy8-stars')
stars['sections'][1]['formula']=r'\[4\,{}^1_1\mathrm H\longrightarrow{}^4_2\mathrm{He}+2e^++2\nu_e+2\gamma\]'
stars['sections'][1]['body']['fi']+=' Tämä on protoni–protoniketjun yhden päähaaran nettomuoto; positronien myöhempi annihilaatio lisää säteilyenergiaa erillisenä vaiheena.'
stars['sections'][1]['body']['en']+=' This is the net form of a main proton–proton branch; later positron annihilation adds radiation in a separate step.'
stars['sections'][2]['formula']=r'\[3\,{}^4_2\mathrm{He}\longrightarrow{}^{12}_6\mathrm C+\gamma\]'
stars['sections'][2]['body']['fi']+=' Kolmoisalfan nettomuoto sisältää lyhytikäisen beryllium-8-välivaiheen, eikä se vaadi kolmen ytimen samanaikaista suoraa törmäystä.'
stars['sections'][2]['body']['en']+=' The triple-alpha net process involves a short-lived beryllium-8 intermediate, rather than requiring one direct simultaneous collision of three nuclei.'
quantum=next(l for l in LESSONS if l['id']=='fy8-quantum-computing')
quantum['sections'][-1]['body']['fi']+=' Konkreettisia esimerkkejä ovat Groverin neliöllinen hakunopeutus ihanteellisessa kyselymallissa ja Shorin kokonaislukujen tekijöihinjakoalgoritmi.'
quantum['sections'][-1]['body']['en']+=' Examples include Grover’s quadratic search improvement in the ideal query model and Shor’s integer-factoring algorithm.'
universe=next(l for l in LESSONS if l['id']=='fy8-universe')
universe['readingReference']['pages']='89–91,97'
universe['pages']='89–91,97'
universe['example']['pages']='89–91,97'

# Exact slide pages were visually transcribed, including the image-only pages.
SLIDE_PAGES={
 'spectra':'1–7','photons':'8–11','photoelectric':'15–27','compton':'28–29','duality':'30–40',
 'matter-waves':'35–37','microscopy':'41–46,48','xrays':'12–14,43–46','antimatter':'58–63,115',
 'nuclei':'47,49–53','mass-energy':'64,67,116,119–120','binding':'116–120','alpha':'50–51,64–66',
 'beta':'52–60,67–70','gamma':'61,71–72','decay-schemes':'64–74','decay-law':'75–78','decay-data':'75–79',
 'fission':'125–127','fusion':'116–124,128','radiation':'80–89','photon-interactions':'61–63',
 'attenuation':'80–84','dose':'85–103','applications':'104–115','stars':'121–124',
}
REFERENCE_FIXES={
 'ev':(SLIDES,'8,14'),'bragg':(SLIDES,'45–46'),'nucleus':(BOOK,'49,52'),'quarks':(BOOK,'31–32'),
 'rest':(BOOK,'51–53'),'binding':(BOOK,'54–56'),'alpha':(SLIDES,'50–51'),'beta':(SLIDES,'53–58'),
 'annihilation':(SLIDES,'58–59,115'),'gamma':(SLIDES,'71'),'q':(SLIDES,'64,67,116,119'),
 'dose-rate':(SLIDES,'89,98'),'transition':(SLIDES,'5–7,13,71'),
 'electron-wave':(SLIDES,'14,35–36'),
}
for key,(document,pages) in REFERENCE_FIXES.items():
    FORMULAS[key].update(document=document,pages=pages,extension=document==BOOK)
FORMULAS['electron-wave']['derivation']=True
FORMULAS['electron-wave']['conditions']=B(
 'Johdettu diojen eU=½m_ev²- ja λ=h/p-yhteyksistä; ei erikseen painettu oppikirjan kaava. Elektroni lähtee likimain levosta ja eU≪m_ec². Suurilla jännitteillä tarvitaan relativistinen korjaus.',
 'Derived from the slides’ eU=½m_ev² and λ=h/p, rather than quoted as a separately printed textbook equation. Initial speed is negligible and eU≪m_ec²; high voltages require relativistic correction.')
FORMULAS['redshift']['derivation']=True
FORMULAS['redshift']['conditions']=B(
 'Matemaattinen lisäys oppikirjan punasiirtymän käsitteeseen, ei lähteen painettu yhtälö. Mittakaavayhteys koskee kosmologista laajenemista. Klassista Doppler-kaavaa ei sovelleta mielivaltaisiin kosmisiin etäisyyksiin.',
 'Mathematical enrichment of the textbook redshift concept, not a printed source equation. The scale-factor relation concerns cosmic expansion; do not use a classical Doppler formula at arbitrary cosmic distances.')

READINGS={
 'spectrum':('Viivojen paikat vastaavat tasoeroja; korkeus riippuu myös virityksestä ja mittauksesta.','Line positions reflect gaps; heights also depend on excitation and measurement.'),
 'blackbody':('Kaikki käyrät käyttävät samaa Bλ-asteikkoa. Ne on laskettu Planckin laista, ei normitettu erikseen.','All curves use the same Bλ scale and are computed from Planck’s law, not separately normalised.'),
 'photons':('Taajuuden kaksinkertaistus muuttaa yhden fotonin energiaa; fotonivirran kaksinkertaistus muuttaa tehoa.','Doubling frequency changes one-photon energy; doubling photon flux changes power.'),
 'photoelectric':('Esimerkkimetallin f₀=5×10¹⁴ Hz ja W₀≈2,07 eV. Kynnyksen alla ei ole nollaenergisten elektronien haaraa.','The example metal has f₀=5×10¹⁴ Hz and W₀≈2.07 eV. There is no below-threshold branch of zero-energy emitted electrons.'),
 'compton':('Tässä 50 pm:n fotoni siroaa 90° ja lähtee noin 52,426 pm:n aallonpituudella. Nuolet eivät esitä liikemääräasteikkoa.','A 50 pm photon scatters through 90° to about 52.426 pm. Arrows do not provide a momentum scale.'),
 'double-slit':('Pisteet ovat laskennallinen havainnollistus; jokainen osuma on paikallinen mutta kertynyt jakauma interferoi.','Dots are a synthetic illustration: each detection is localised while the accumulated distribution interferes.'),
 'debroglie':('Liikemäärän kasvu lyhentää aallonpituutta. Kuvan aallot eivät ole hiukkasen mekaanisia ratoja.','Greater momentum means shorter wavelength. The drawn waves are not mechanical particle trajectories.'),
 'rutherford':('Harvinaiset suuret poikkeamat tukevat keskittynyttä positiivista ydintä. Mittakaava on havainnollistava.','Rare large deflections support a concentrated positive nucleus. Scale is illustrative.'),
 'bohr':('Kuvassa on vedyn n=3 → n=2 -siirtymä; energiatasot ovat kvanttimallia, eivät tarkkoja ratoja.','The figure shows hydrogen n=3 → n=2. Energy levels are model states, not definite trajectories.'),
 'orbitals':('Pilvi havainnollistaa paikkatodennäköisyyttä. Sen ulkoraja on valittu esitystapa, ei kova kuori.','The cloud illustrates position probability; its boundary is a display choice, not a hard shell.'),
 'standard-model':('Kvarkit ja leptonit erotetaan välittäjistä. Gravitaatio jää standardimallin ulkopuolelle.','Quarks and leptons are distinct from mediators. Gravity lies outside the Standard Model.'),
 'antimatter':('511 keV:n vastakkaiset fotonit koskevat lähes levossa olevaa paria. Parinmuodostus tarvitsee rekyyliosapuolen.','Opposite 511 keV photons describe a nearly stationary pair; pair production needs a recoil participant.'),
 'microscope':('Eri koettimet mittaavat eri vasteita. Pelkkä suurennus ei määrää erotuskykyä.','Different probes measure different responses; magnification alone does not determine resolution.'),
 'xray':('Esimerkkiputken U=40 kV antaa λ_min≈0,0310 nm. Spektrin muu muoto on havainnollistava.','The example 40 kV tube has λ_min≈0.0310 nm. The remaining spectral shape is schematic.'),
 'laser':('Pumppaus tuo energian; stimuloitu emissio ja resonaattori vahvistavat valittua moodia.','Pumping supplies energy; stimulated emission and the resonator amplify selected modes.'),
 'qubit':('Kuva erottaa amplitudit ja mittaustuloksen. Superpositiosta ei lueta kaikkia tuloksia yhtä aikaa.','The picture separates amplitudes from a measurement outcome; superposition does not reveal every answer at once.'),
 'nucleus':('Ydinklusterit ovat symboleja. A ja Z luetaan merkinnöistä, ei yleiskuvan pallojen lukumäärästä.','Nucleus clusters are symbolic. Read A and Z from labels rather than counting generic drawn spheres.'),
 'reaction-energy':('Energiaan verrataan kaikkien tuotteiden lepomassojen summaa, ei vain yhtä tytärydintä.','Compare the sum of all product rest masses, not just one daughter nucleus.'),
 'binding':('Pisteet kuvaavat valittuja ytimiä. Rauta–nikkeli-alue on huippua; käyrä ei anna joka reaktion tarkkaa Q-arvoa.','Points represent selected nuclei. The iron–nickel region is near the peak; the curve does not give every exact Q.'),
 'alpha':('Alfa sisältää kaksi protonia ja kaksi neutronia. Myös tytär rekyloi.','An alpha has two protons and two neutrons. The daughter also recoils.'),
 'beta':('β⁻ nostaa Z:aa ja β⁺ tai sieppaus pienentää sitä, A:n säilyessä. Neutriinot kuuluvat energiataseeseen.','β⁻ raises Z; β⁺ and capture lower it at fixed A. Neutrinos belong in energy accounting.'),
 'gamma-decay':('A ja Z säilyvät. Tasoero antaa fotonienergian likimäärin, kun pieni rekyyli sivuutetaan.','A and Z remain fixed. A level gap approximately gives photon energy when small recoil is neglected.'),
 'decay-scheme':('Tasot ja 70/30-haarat ovat nimenomaisesti kuvitteellinen opetusmalli, eivät minkään nimetyn isotoopin mittausdataa.','Levels and 70/30 branches are explicitly fictional teaching data, not measurements of any named isotope.'),
 'decay-law':('Havainnollistavan näytteen T₁/₂=6 h. Samassa ajassa vähenee sama osuus, ei sama ydinmäärä.','The illustrative sample has T₁/₂=6 h. Equal intervals remove equal fractions, not equal nucleus counts.'),
 'decay-data':('Kuvaajan aineisto on laskennallinen. Logaritmisuoran kulmakerroin on −λ; tausta korjataan ensin.','The dataset is synthetic. The logarithmic slope is −λ; subtract background first.'),
 'fission':('Esimerkkikanava ²³⁵U+n → ¹⁴¹Ba+⁹²Kr+3n säilyttää A-summan 236 ja Z-summan 92.','The example ²³⁵U+n → ¹⁴¹Ba+⁹²Kr+3n conserves summed A=236 and Z=92.'),
 'fusion':('D+T tuottaa ⁴He:n ja neutronin. Havainnollistavat energiat 3,5 ja 14,1 MeV summautuvat 17,6 MeV:iin.','D+T produces ⁴He and a neutron. Illustrative 3.5 and 14.1 MeV add to 17.6 MeV.'),
 'radiation':('Kantama ja suojamateriaali riippuvat lajista ja energiasta. Piirros ei ole yleinen suojauspaksuustaulukko.','Range and shielding depend on type and energy. This is not a universal shield-thickness table.'),
 'photon-interactions':('Täydellinen absorptio, sironta ja parinmuodostus ovat eri tapahtumia ja tuottavat eri toissijaisia hiukkasia.','Absorption, scattering and pair production are different events with different secondary particles.'),
 'attenuation':('Kapean yksienergisen säteen mallissa μ=0,7 cm⁻¹ ja d₁/₂≈0,990 cm. Ei yleinen materiaalivakio.','The narrow monoenergetic example uses μ=0.7 cm⁻¹ and d₁/₂≈0.990 cm, not a universal material constant.'),
 'dose':('D=2 mGy ja w_R=1 antavat H=2 mSv. w_T=0,12 antaa yhden kudoksen osuuden 0,24 mSv.','D=2 mGy and w_R=1 give H=2 mSv. w_T=0.12 gives one tissue contribution of 0.24 mSv.'),
 'imaging':('CT mittaa läpäisyä, PET merkkiaineen tapahtumia ja MRI spinien radiotaajuista vastetta.','CT measures transmission, PET tracer events, and MRI radiofrequency spin response.'),
 'universe':('Aikajana on kaavamainen ja eri aikakaudet esitetään eri aikaskaaloilla, ei tasavälisinä päivämäärinä.','The timeline is schematic with different time scales, not equally spaced dates.'),
 'cmb':('Taivaskuva on synteettinen. Spektri on Bλ-esitys: 2,725 K:n huippu on noin 1,06 mm.','The sky map is synthetic. The Bλ spectrum at 2.725 K peaks near 1.06 mm.'),
 'nucleosynthesis':('75/25 kuvaa vedyn ja heliumin likimääräisiä massaosuuksia tavallisesta aineesta; jälkiaineet jätetään palkista pois.','75/25 represents approximate hydrogen/helium mass fractions of ordinary matter; trace species are omitted from the bars.'),
 'stars':('Tähden alkuperäinen massa vaikuttaa mahdollisiin polttovaiheisiin ja lopputilaan. Kaikki eivät päädy supernoviksi.','Initial stellar mass affects burning stages and remnants. Not every star becomes a supernova.'),
 'heavy-elements':('n-sieppaus kasvattaa A:ta; β⁻ nostaa Z:aa samalla A:lla. Hidas/nopea viittaa kilpaileviin aikaskaaloihin.','Neutron capture raises A; β⁻ raises Z at fixed A. Slow/rapid compares competing timescales.'),
 'dark-universe':('Kiertokäyrä ja kiihtyvä laajeneminen kuvaavat eri havaintoja. Käyrät ovat havainnollistavia, eivät todellisia havaintosarjoja.','Rotation and accelerated expansion are different observations. Curves are illustrative, not actual datasets.'),
}

def build():
    lessons=deepcopy(LESSONS)
    figures=[]
    for lesson in lessons:
        short=lesson['id'].removeprefix('fy8-')
        refs=[lesson['readingReference'].copy()]
        if short in SLIDE_PAGES:
            refs.append(dict(document=SLIDES,pages=SLIDE_PAGES[short]))
        if short in ('spectra','photons','photoelectric','particles'):
            refs.append(dict(document=SUMMARY,pages={'spectra':'4','photons':'2–3','photoelectric':'5–6','particles':'1'}[short]))
        lesson['explanationSources']=refs
        lesson['formulaCards']=[deepcopy(FORMULAS[f['id'].removeprefix('fy8-')]) for f in lesson['formulaCards']]
        lesson['figureIds']=[]
        for kind in lesson.pop('figureKinds'):
            fid=lesson['id']+'-'+kind
            lesson['figureIds'].append(fid)
            sources=deepcopy(refs)
            figures.append(dict(id=fid,kind=kind,title=lesson['title'],lead=lesson['summary'],readings=[B(*READINGS[kind])],
                caution=B('Alkuperäinen periaatekuva. Kappaleet, atomit ja yleiset ydinklusterit eivät ole mittakaavassa tai kirjaimellisia hiukkasmäärän esityksiä. Kaaviomaiset tai laskennalliset aineistot on merkitty.',
                    'Original schematic illustration. Objects, atoms and generic nucleus clusters are not to scale or literal particle counts. Schematic and synthetic data are labelled.'),sources=sources))
    for lesson in lessons:
        if lesson['id'] in ('fy8-dose','fy8-photon-interactions'):
            lesson['example'].update(document=SLIDES,pages='94' if lesson['id']=='fy8-dose' else '62–63')
    course=dict(version=1,courseNumber=8,practiceEnabled=False,sampleTopic='fy8-photoelectric',revisionDate='2026-11-26',
        groups=[B('Valon kvanttiluonne ja aineen aallot','Quantum light and matter waves'),B('Atomit ja kvanttisovellukset','Atoms and quantum applications'),
            B('Ytimet ja radioaktiivisuus','Nuclei and radioactivity'),B('Ydinenergia','Nuclear energy'),B('Säteily ja sovellukset','Radiation and applications'),B('Maailmankaikkeus','The universe')],
        lessons=lessons,figures=figures,applications=[],sourceFiles=[SLIDES,SUMMARY,BOOK],
        credits=dict(author='Tapio Salminen',title='FY8 – Aine, säteily ja kvantittuminen',edition='Päivitetty lokakuussa 2026 / updated October 2026',url='https://fys.omaantahtiin.com',license='CC BY-SA 4.0',licenseUrl='https://creativecommons.org/licenses/by-sa/4.0/',
            changes=B('Kaikki oppikirjan selittävät luvut on tarkastettu, mukailtu ja käännetty englanniksi. Kaavat käyttävät ensisijaisesti käyttäjän 128-sivuisen luentoaineiston merkintöjä; kaikki kuvamuotoisetkin sivut on tarkastettu. Oppikirjan täydennykset ja johdetut yhteydet merkitään. Esimerkit on laskettu uudelleen; osa on mukailtu oppikirjasta ja osa laadittu tätä sivustoa varten. Lähteiden virheellisiä yksinkertaistuksia on korjattu. 38 SVG-kuvaa ovat alkuperäisiä. Harjoituspankkeja ei ole lisätty.',
                'All explanatory textbook chapters were reviewed, adapted and translated into English. Equations primarily use notation from the user’s 128-page lecture material, including the image-only pages. Textbook supplements and derived relations are labelled. Examples were recalculated; some adapt the textbook and others are authored for this site. Scientific source errors were corrected. The 38 SVG figure sets are original. Exercise banks are not included.')),
        verificationSources=[
            dict(title=B('NIST: SI-vakiot','NIST: SI constants'),url='https://www.nist.gov/si-redefinition/meet-constants'),
            dict(title=B('CERN: standardimalli','CERN: Standard Model'),url='https://home.web.cern.ch/science/physics/standard-model'),
            dict(title=B('IBM: kvanttilaskennan peruskäsitteet','IBM: quantum-computing foundations'),url='https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits'),
            dict(title=B('IAEA: annoskäsitteet','IAEA: dose concepts'),url='https://nucleus.iaea.org/sites/nss-oui/Published%20Chunks/m_76287e92-e1c2-4d80-bc8a-a02e1b5a2131/c_1fee40b0-d5ec-42fc-beb7-4dd5348f8eda__5_0.Html'),
            dict(title=B('NASA: kosmologian käsitteet','NASA: cosmology glossary'),url='https://science.nasa.gov/universe/glossary/')],
        equationGuide=B('Diojen merkinnät: W₀, E_k^max, f₀, U, A, λ, T₁/₂, μ, d₁/₂, D, H ja E. Symbolien merkitys ja yksiköt määritellään kaavakorteissa. Efektiivisen annoksen summassa käytetään H_T:tä, jotta säteilylajipainotus säilyy.',
            'Slide notation: W₀, E_k^max, f₀, U, A, λ, T₁/₂, μ, d₁/₂, D, H and E. Cards define their local meanings and units. Effective dose sums H_T to retain radiation weighting.'))
    assert len(lessons)==38,len(lessons)
    assert len(figures)==38,len(figures)
    (ROOT/'dist/fy8.json').write_text(json.dumps(course,ensure_ascii=False,indent=2)+'\n')
    print(f'Built FY8: {len(lessons)} bilingual topics, {len(figures)} figure sets, {len({f["id"] for l in lessons for f in l["formulaCards"]})} formula cards; no student tasks.')

if __name__=='__main__':
    build()
