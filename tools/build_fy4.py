"""Build the bilingual FY4 reading course from reviewed, source-indexed content.

Slide notation is primary. Textbook-only additions are explicitly labelled.
No FY4 student questions or answer-checking keys are generated in this release.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOOK = 'FY4 OPPIKIRJATEKSTI 2021.pdf'
SLIDES = 'FY -04-1.pdf'
MID = '04 - mid part (2).pdf'

def B(fi, en):
    return {'fi': fi, 'en': en}

def S(fi, en, body_fi, body_en, tex=''):
    return {'title': B(fi,en), 'body': B(body_fi,body_en), 'formula': r'\['+tex+r'\]' if tex else ''}

def sym(symbol, fi, en, unit):
    return {'symbol':symbol, 'meaning':B(fi,en), 'unit':unit}

FORMULAS = {}
def F(id, fi, en, tex, symbols, conditions_fi, conditions_en, document, pages, extension=False):
    FORMULAS[id] = dict(id='fy4-'+id,title=B(fi,en),tex=tex,symbols=symbols,
        conditions=B(conditions_fi,conditions_en),document=document,pages=pages,extension=extension)

F('components','Voiman komponentit','Components of a force',r'F_x=F\cos\alpha,\qquad F_y=F\sin\alpha',
  [sym('F','Voiman suuruus','Force magnitude','N'),sym('F_x,F_y','Etumerkilliset komponentit','Signed components','N'),sym(r'\alpha','Kulma positiivisesta x-akselista','Angle from the positive x-axis','°')],
  'Kohtisuorat akselit. Kulman vertailusuunta ratkaisee sinin ja kosinin paikan. Negatiivinen komponentti tarkoittaa akselin vastaista suuntaa.',
  'Perpendicular axes. The angle reference determines which component uses sine or cosine. A negative component points against the chosen axis.',MID,'11')
F('resultant','Kohtisuora resultantti','A perpendicular resultant',r'F=\sqrt{F_x^2+F_y^2},\qquad \tan\alpha=\frac{F_y}{F_x}',
  [sym('F','Resultantin suuruus','Resultant magnitude','N'),sym('F_x,F_y','Resultantin komponentit','Resultant components','N'),sym(r'\alpha','Suuntakulma','Direction angle','°')],
  'Pythagoraan lause koskee kohtisuoria komponentteja. Päättele suuntaneljännes komponenttien merkeistä; pelkkä käänteistangentti ei aina anna oikeaa suuntaa.',
  'Pythagoras applies to perpendicular components. Determine the quadrant from their signs; an inverse tangent alone can give the wrong direction.',MID,'10–11')
F('average-velocity','Keskinopeus','Average velocity',r'v_k=\frac{\Delta x}{\Delta t}=\frac{x_2-x_1}{t_2-t_1}',
  [sym('v_k','Keskinopeus; k = keski-','Average velocity; k denotes average','m/s'),sym('x_1,x_2','Alku- ja loppupaikka','Initial and final positions','m'),sym(r'\Delta t','Kulunut aika','Elapsed time','s')],
  'Suoraviivainen liike valitussa koordinaatistossa. Osoittajassa on siirtymä, ei edestakaisen reitin koko matka.',
  'One-dimensional motion in the chosen coordinates. The numerator is displacement, not the total length of an out-and-back journey.',SLIDES,'1')
F('uniform','Tasainen liike','Constant-velocity motion',r'x=x_0+vt,\qquad \Delta x=v\Delta t,\qquad s=|v|\Delta t',
  [sym('x,x_0','Paikka ja alkupaikka','Position and initial position','m'),sym('v','Etumerkillinen vakionopeus','Constant signed velocity','m/s'),sym('t','Aika alkuhetkestä t = 0','Time from the initial instant t = 0','s'),sym('s','Kuljettu matka','Distance travelled','m')],
  'Nopeus on vakio tarkasteluvälillä. Diojen s = vt käyttää v:tä vauhtina. Etumerkilliselle nopeudelle matka on |v|Δt.',
  'Velocity is constant throughout the interval. The slides’ s = vt uses v as nonnegative speed. With signed velocity, distance is |v|Δt.',SLIDES,'2–5')
F('graph-areas','Kuvaajien etumerkilliset pinta-alat','Signed graph areas',r'\Delta x=A_{v,+}-A_{v,-},\qquad s=A_{v,+}+A_{v,-},\qquad \Delta v=A_{a,+}-A_{a,-}',
  [sym('A_{v,+},A_{v,-}','v–t-kuvaajan positiivisen ja negatiivisen alueen pinta-alojen suuruudet','Magnitudes of positive and negative v–t areas','m'),sym('A_{a,+},A_{a,-}','a–t-kuvaajan vastaavien pinta-alojen suuruudet','Magnitudes of positive and negative a–t areas','m/s')],
  'Pinta-alat lasketaan suhteessa nollatasoon. a–t-kuvaajan pinta-ala antaa nopeuden muutoksen; loppunopeuteen lisätään alkunopeus.',
  'Areas are measured relative to zero. An a–t area gives the change in velocity; add the initial velocity to obtain the final value.',BOOK,'13–17',True)
F('average-acceleration','Keskikiihtyvyys','Average acceleration',r'a_k=\frac{\Delta v}{\Delta t}=\frac{v_2-v_1}{t_2-t_1}',
  [sym('a_k','Keskikiihtyvyys','Average acceleration','m/s²'),sym('v_1,v_2','Etumerkilliset nopeudet','Signed velocities','m/s'),sym(r'\Delta t','Kulunut aika','Elapsed time','s')],
  'Keskikiihtyvyys kuvaa koko aikaväliä. Hetkellinen kiihtyvyys luetaan nopeuskuvaajan tangentin kulmakertoimena.',
  'Average acceleration describes an interval. Instantaneous acceleration is the slope of a tangent to the velocity graph.',SLIDES,'8–10')
F('constant-acceleration','Vakiokiihtyvyyden malli','The constant-acceleration model',r'v=v_0+at,\qquad x=x_0+v_0t+\frac12at^2',
  [sym('v,v_0','Nopeus ja alkunopeus','Velocity and initial velocity','m/s'),sym('x,x_0','Paikka ja alkupaikka','Position and initial position','m'),sym('a','Etumerkillinen vakiokiihtyvyys','Constant signed acceleration','m/s²'),sym('t','Aika alkuhetkestä','Time from the initial instant','s')],
  'Kiihtyvyys on vakio ja t = 0 on valittu alkuhetki. Merkit asetetaan valitun positiivisen suunnan perusteella.',
  'Acceleration is constant and t = 0 is the chosen initial instant. Assign signs from the chosen positive direction.',SLIDES,'12–15')
F('mean-constant-a','Keskinopeus vakiokiihtyvyydessä','Average velocity at constant acceleration',r'v_k=\frac{v_0+v}{2},\qquad x=x_0+\frac{v_0+v}{2}t',
  [sym('v_k','Keskinopeus','Average velocity','m/s'),sym('v_0,v','Alku- ja loppunopeus','Initial and final velocities','m/s'),sym('x,x_0','Paikka ja alkupaikka','Position and initial position','m'),sym('t','Kulunut aika','Elapsed time','s')],
  'Alku- ja loppunopeuden keskiarvo on keskinopeus vain vakiokiihtyvyydessä. Suunnanvaihdos ei riko siirtymäkaavaa, kun nopeuksien merkit säilytetään.',
  'The arithmetic mean of endpoint velocities is the average velocity only at constant acceleration. A reversal is allowed if signs are retained.',SLIDES,'12, 14')
F('weight','Painovoima','Weight',r'G=mg',
  [sym('G','Painovoiman suuruus','Weight magnitude','N'),sym('m','Kappaleen massa','Object mass','kg'),sym('g','Paikallinen putoamiskiihtyvyys','Local gravitational acceleration','m/s²')],
  'Lähellä Maan pintaa g ≈ 9,81 m/s². Painovoima suuntautuu alaspäin; massa ei ole voima. G tarkoittaa tässä painoa, ei gravitaatiovakiota.',
  'Near Earth’s surface g ≈ 9.81 m/s². Weight points downwards; mass is not a force. G denotes weight here, not the gravitational constant.',SLIDES,'17–19')
F('newton2','Newtonin II laki','Newton’s second law',r'\sum\bar F=m\bar a,\qquad \sum F_x=ma_x,\qquad \sum F_y=ma_y',
  [sym(r'\sum\bar F','Kappaleeseen kohdistuva kokonaisvoima','Net force on the selected body','N'),sym('m','Vakiona pysyvä massa','Constant mass','kg'),sym(r'\bar a','Kiihtyvyysvektori','Acceleration vector','m/s²')],
  'Inertiaalikoordinaatisto ja vakiona pysyvä massa. Summaa kaikki valittuun kappaleeseen kohdistuvat ulkoiset voimat etumerkkeineen.',
  'Use an inertial frame and constant mass. Add all external forces on the selected body, including their signs.',SLIDES,'20–24')
F('equilibrium','Voimien tasapaino','Force equilibrium',r'\sum\bar F=\bar 0,\qquad \sum F_x=0,\qquad \sum F_y=0',
  [sym(r'\sum\bar F','Voimien summavektori','Resultant force vector','N'),sym('F_x,F_y','Voimien etumerkilliset komponentit','Signed force components','N')],
  'Kappaleen kiihtyvyys on nolla. Se voi olla levossa tai liikkua vakionopeudella suoraviivaisesti. Kiertymisen tasapainoa käsitellään myöhemmin FY5:ssä.',
  'Acceleration is zero. The body can be at rest or moving with constant velocity along a straight line. Rotational equilibrium is developed later in FY5.',MID,'11')
F('third-law','Voima ja vastavoima','An action–reaction pair',r'\bar F_{BA}=-\bar F_{AB}',
  [sym(r'\bar F_{BA}','B:n A:han kohdistama voima tässä merkintätavassa','Force exerted by B on A in this convention','N'),sym(r'\bar F_{AB}','A:n B:hen kohdistama voima','Force exerted by A on B','N')],
  'Saman vuorovaikutuksen kaksi voimaa vaikuttavat eri kappaleisiin. Niitä ei kumota saman kappaleen voimakuviossa.',
  'The two forces belong to one interaction and act on different bodies. They do not cancel within a single body’s free-body diagram.',SLIDES,'16')
F('sliding-friction','Liukukitka','Kinetic friction',r'F_\mu=\mu N',
  [sym(r'F_\mu','Liukukitkan suuruus','Kinetic-friction magnitude','N'),sym(r'\mu','Liukukitkakerroin','Kinetic-friction coefficient','1'),sym('N','Pinnan tukivoiman suuruus','Normal-force magnitude','N')],
  'Likimääräinen kuivan liukukitkan malli. Kitka vastustaa pintojen suhteellista liukumista. N ratkaistaan voimatasapainosta tai Newtonin laista; se ei aina ole mg.',
  'Approximate dry-sliding model. Friction opposes relative sliding between the surfaces. Find N from the force equations; it is not always mg.',MID,'2–4')
F('static-friction','Lepokitka ja sen yläraja','Static friction and its limit',r'0\le F_{\mu0}\le F_{\mu0,\max}=\mu_0N',
  [sym(r'F_{\mu0}','Todellisen lepokitkan suuruus','Actual static-friction magnitude','N'),sym(r'F_{\mu0,\max}','Suurin lepokitka','Maximum static friction','N'),sym(r'\mu_0','Lepokitkakerroin','Static-friction coefficient','1'),sym('N','Pinnan tukivoima','Normal force','N')],
  'Pinnat eivät liu’u toisiaan vasten. Todellinen lepokitka määräytyy tarvittavasta tasapainottavasta voimasta ja voi olla nollan ja maksimin välillä.',
  'The surfaces do not slide relative to each other. Actual static friction adjusts to the required tangential force and can range from zero to its limit.',MID,'1–6')
F('incline','Painon komponentit rinteessä','Weight components on an incline',r'G_{\parallel}=mg\sin\alpha,\qquad G_{\perp}=mg\cos\alpha,\qquad N=mg\cos\alpha',
  [sym(r'G_{\parallel},G_{\perp}','Painon komponenttien suuruudet','Magnitudes of weight components','N'),sym(r'\alpha','Tason kulma vaakatasosta','Inclination measured from horizontal','°'),sym('N','Tason tukivoiman suuruus','Normal-force magnitude','N'),sym('m,g','Massa ja putoamiskiihtyvyys','Mass and gravitational acceleration','kg; m/s²')],
  'Akselit tason suuntaan ja sitä vastaan kohtisuoraan. N = mg cos α edellyttää, ettei muita kohtisuoria voimia tai kohtisuoraa kiihtyvyyttä ole.',
  'Choose axes parallel and perpendicular to the plane. N = mg cos α requires no other perpendicular forces or perpendicular acceleration.',BOOK,'32–34',True)
F('drag','Ilmanvastuksen neliöllinen malli','A quadratic model of air drag',r'F_i=\frac12c_v\rho A v_{\mathrm{rel}}^2',
  [sym('F_i','Ilmanvastuksen suuruus; diojen tunnus','Air-drag magnitude, using the slide symbol','N'),sym('c_v','Muodosta ja virtauksesta riippuva vastuskerroin','Drag coefficient determined by shape and flow','1'),sym(r'\rho','Ilman tiheys','Air density','kg/m³'),sym('A','Liikettä vastaan kohtisuora otsapinta-ala','Frontal area perpendicular to motion','m²'),sym(r'v_{\mathrm{rel}}','Nopeus suhteessa ilmaan','Speed relative to the air','m/s')],
  'Oppikirjan neliöllinen vastusmalli, kirjoitettu diojen F_i-tunnuksella. c_v ei ole yleispätevä vakio kaikissa virtausoloissa. Voiman suunta vastustaa suhteellista liikettä.',
  'The textbook’s quadratic model written with the slides’ F_i symbol. c_v is not constant in every flow regime. Drag opposes motion relative to the fluid.',BOOK,'34–36',True)
F('terminal','Rajanopeus','Terminal speed',r'F_i=G,\qquad v_{\mathrm{raja}}=\sqrt{\frac{2mg}{c_v\rho A}}',
  [sym('F_i,G','Ilmanvastus ja painovoima','Air drag and weight','N'),sym(r'v_{\mathrm{raja}}','Vakioksi asettuva putoamisvauhti','Limiting falling speed','m/s'),sym(r'm,c_v,\rho,A,g','Edellisen mallin samat suureet','Same quantities as in the drag model','kg; 1; kg/m³; m²; m/s²')],
  'Pystysuora putoaminen vakio-olosuhteissa; noste sivuutetaan. Tasapaino kuvaa saavutettua rajanopeutta, ei varjon avautumishetkeä.',
  'Vertical fall in steady conditions, with buoyancy neglected. The balance describes the attained terminal speed, not the instant a parachute opens.',BOOK,'36',True)
F('buoyancy','Arkhimedeen laki','Archimedes’ principle',r'N=\rho gV',
  [sym('N','Noste tässä aiheessa; ei pinnan tukivoima','Buoyancy in this topic, not a surface normal force','N'),sym(r'\rho','Syrjäytetyn nesteen tai kaasun tiheys','Density of displaced liquid or gas','kg/m³'),sym('V','Syrjäytetyn väliaineen tilavuus','Displaced-fluid volume','m³'),sym('g','Putoamiskiihtyvyys','Gravitational acceleration','m/s²')],
  'Levossa oleva tasatiheyksinen väliaine. Osittain kelluvalla kappaleella V tarkoittaa vain pinnanalaista tilavuutta. Yhteiskuvissa noste merkitään selkeyden vuoksi N_noste.',
  'A hydrostatic fluid of uniform density. For a partly floating body V is only the submerged volume. Combined diagrams use N_noste to distinguish buoyancy.',MID,'7–9')
F('buoyancy-pressure','Nosteen paineperusta','Buoyancy from pressure',r'N=F_2-F_1=(p_2-p_1)A=\rho ghA=\rho gV',
  [sym('N','Noste','Buoyancy','N'),sym('p_2,p_1','Paine ala- ja yläpinnalla','Pressures at bottom and top','Pa'),sym('A','Vaakasuoran pinnan ala','Horizontal-face area','m²'),sym('h','Pintojen pystyetäisyys','Vertical separation of faces','m'),sym('V','Syrjäytetty tilavuus hA','Displaced volume hA','m³')],
  'Havainnollistus pystysivuiselle upotetulle kappaleelle. Sivujen painevoimat kumoutuvat; alapinnan suurempi paine tuottaa ylöspäin suuntautuvan resultantin.',
  'Illustrated for a submerged body with vertical sides. Side-pressure forces cancel; higher bottom pressure produces an upward resultant.',MID,'7–8')
F('work','Vakiovoiman työ','Work by a constant force',r'W=F\Delta x\cos\alpha',
  [sym('W','Voiman tekemä työ','Work done by the force','J'),sym('F','Voiman suuruus','Force magnitude','N'),sym(r'\Delta x','Siirtymän pituus tässä geometrisessa muodossa','Displacement magnitude in this geometric form','m'),sym(r'\alpha','Voiman ja siirtymän välinen kulma','Angle between force and displacement','°')],
  'Voima on vakio. Tässä muodossa Δx on siirtymävektorin pituus. Etumerkillisille yksiulotteisille komponenteille sama laki on W = F_x Δx. Työ on skalaari.',
  'Force is constant. Here Δx is the displacement-vector magnitude. For signed one-dimensional components the same law is W = F_x Δx. Work is a scalar.',MID,'12–15')
F('average-power','Keskimääräinen teho','Average power',r'P_k=\frac{W}{\Delta t}',
  [sym('P_k','Keskimääräinen teho; k = keski-','Average power; k denotes average','W'),sym('W','Tehty työ','Work done','J'),sym(r'\Delta t','Työhön kulunut aika','Elapsed time','s')],
  'Määrittele, minkä voiman tai laitteen työstä puhutaan. Teho kertoo energiansiirron nopeuden. W on sekä työn tunnus että watin yksikkö kontekstin mukaan.',
  'Identify the force or device doing the work. Power is the rate of energy transfer. W denotes work as a symbol and watt as a unit, depending on context.',MID,'16')
F('instant-power','Hetkellinen teho','Instantaneous power',r'P=Fv\quad(\alpha=0^\circ),\qquad P=Fv\cos\alpha\quad\text{(yleinen / general)}',
  [sym('P','Hetkellinen teho','Instantaneous power','W'),sym('F','Voiman suuruus','Force magnitude','N'),sym('v','Vauhti','Speed','m/s'),sym(r'\alpha','Voiman ja nopeuden välinen kulma','Angle between force and velocity','°')],
  'Diojen P = Fv koskee samansuuntaista voimaa ja nopeutta. Yleisemmässä muodossa huomioidaan kulma. Vastakkaissuuntainen voima tekee negatiivista tehoa.',
  'The slides’ P = Fv assumes parallel force and velocity. The general form includes their angle. An opposing force has negative mechanical power.',MID,'16')
F('efficiency','Hyötysuhde','Efficiency',r'\eta=\frac{E_{\mathrm{hy\ddot oty}}}{E_{\mathrm{otto}}}=\frac{P_{\mathrm{hy\ddot oty}}}{P_{\mathrm{otto}}}',
  [sym(r'\eta','Hyötysuhde','Efficiency','1'),sym(r'E_{\mathrm{hy\ddot oty}},E_{\mathrm{otto}}','Hyöty- ja ottoenergia','Useful-output and input energy','J'),sym(r'P_{\mathrm{hy\ddot oty}},P_{\mathrm{otto}}','Vastaavat tehot samalla aikavälillä','Corresponding powers over the same interval','W')],
  'FY3:sta tuttu täydentävä yhteys. Määrittele hyödyllinen energiamuoto ja laitteen rajaus. Loppu energia siirtyy muihin muotoihin; se ei häviä.',
  'A supporting connection to FY3. Define the useful energy output and device boundary. Remaining energy is transferred to other forms, not destroyed.',BOOK,'41–48',True)
F('kinetic','Liike-energia','Kinetic energy',r'E_k=\frac12mv^2',
  [sym('E_k','Liike-energia','Kinetic energy','J'),sym('m','Kappaleen massa','Object mass','kg'),sym('v','Vauhti tarkastelukoordinaatistossa','Speed in the chosen reference frame','m/s')],
  'Klassinen liikkuvan pistemassan malli; nopeus on paljon valonnopeutta pienempi. Tämä täsmällinen lauseke täydentää diojen E_k-merkintää oppikirjan perusteella.',
  'Classical point-mass motion at speeds much lower than light speed. This explicit expression supplements the slides’ E_k symbol from the textbook.',BOOK,'42–44',True)
F('work-kinetic','Työ–liike-energiaperiaate','The work–kinetic energy theorem',r'W=\Delta E_k=E_{k,l}-E_{k,a}',
  [sym('W','Kaikkien voimien yhteensä tekemä työ','Total work by all forces','J'),sym('E_{k,a},E_{k,l}','Alku- ja loppuliike-energia; a = alku, l = loppu','Initial and final kinetic energy; a = initial, l = final','J')],
  'W on kokonaisvoiman työ vakiona pysyvälle massalle. Yksittäisen voiman työ ei yksin välttämättä vastaa liike-energian muutosta.',
  'W is net work for a constant-mass body. Work by one chosen force need not equal the kinetic-energy change.',MID,'17–18')
F('potential','Painovoiman potentiaalienergia','Gravitational potential energy',r'E_p=mgh,\qquad \Delta E_p=mg(h_l-h_a)',
  [sym('E_p','Potentiaalienergia valitusta nollatasosta','Potential energy relative to the chosen zero','J'),sym('m','Kappaleen massa','Object mass','kg'),sym('g','Putoamiskiihtyvyys','Gravitational acceleration','m/s²'),sym('h,h_a,h_l','Korkeudet samasta nollatasosta','Heights measured from the same zero level','m')],
  'Painovoimakenttä on likimäärin tasainen lähellä Maan pintaa. Valitse ja ilmoita nollataso. Energian muutos ei riipu nollatason valinnasta.',
  'Approximately uniform gravity near Earth’s surface. Choose and state the zero level. The energy difference is independent of that choice.',MID,'19–21')
F('gravity-work','Nostotyö ja painovoiman työ','Lifting work and gravitational work',r'W_G=-\Delta E_p,\qquad W_{\mathrm{nosto}}=\Delta E_p\quad(\Delta E_k=0)',
  [sym('W_G','Painovoiman tekemä työ','Work done by gravity','J'),sym(r'W_{\mathrm{nosto}}','Nostavan voiman työ','Work done by the lifting force','J'),sym(r'\Delta E_p,\Delta E_k','Potentiaali- ja liike-energian muutokset','Changes in potential and kinetic energy','J')],
  'Jälkimmäinen yhtälö edellyttää, ettei liike-energia muutu eikä energiaa kulu vastuksiin. Painovoiman työ on ylöspäin nostossa negatiivinen.',
  'The lifting relation requires no kinetic-energy change or dissipative loss. Gravity does negative work during an upward lift.',MID,'20–21')
F('energy-conservation','Mekaanisen energian säilyminen','Conservation of mechanical energy',r'E_{p,a}+E_{k,a}=E_{p,l}+E_{k,l}',
  [sym('E_{p,a},E_{p,l}','Potentiaalienergia alussa ja lopussa','Initial and final potential energy','J'),sym('E_{k,a},E_{k,l}','Liike-energia alussa ja lopussa','Initial and final kinetic energy','J')],
  'Sama systeemi ja nollataso. Ei huomioimatta jätettyä energiansiirtoa eikä merkittävää mekaanisen energian muuttumista sisäenergiaksi.',
  'Use the same system and zero level. There must be no omitted energy transfer or significant conversion of mechanical energy into internal energy.',MID,'22')
F('energy-loss','Vastusvoimien työ energiataseessa','Dissipative work in an energy balance',r'E_{k,a}+E_{p,a}+W_{\mathrm{nc}}=E_{k,l}+E_{p,l}',
  [sym(r'W_{\mathrm{nc}}','Mekaanista energiaa muuttavien voimien työ','Work changing the mechanical-energy store','J'),sym('E_k,E_p','Liike- ja potentiaalienergia','Kinetic and potential energy','J')],
  'Painovoima sisältyy jo potentiaalienergiaan. Liukukitkan työ on tavallisesti negatiivinen. Älä lisää samaa painovoiman työtä uudelleen.',
  'Gravity is already represented by potential energy. Sliding-friction work is normally negative. Do not count gravity’s work a second time.',BOOK,'47–48',True)
F('momentum','Liikemäärä','Momentum',r'\bar p=m\bar v,\qquad E_k=\frac{p^2}{2m}',
  [sym(r'\bar p','Liikemäärävektori','Momentum vector','kg·m/s'),sym('p','Liikemäärän suuruus','Momentum magnitude','kg·m/s'),sym('m','Kappaleen massa','Object mass','kg'),sym(r'\bar v','Nopeusvektori','Velocity vector','m/s'),sym('E_k','Liike-energia','Kinetic energy','J')],
  'Klassinen vakion massan malli. Liikemäärä on vektori; liike-energia skalaari. Oppikirjan täydennys: näitä yhtälöitä ei ole toimitetuissa mekaniikan dioissa.',
  'Classical constant-mass model. Momentum is a vector and kinetic energy a scalar. Textbook supplement: these equations are absent from the supplied mechanics slides.',BOOK,'50–51',True)
F('impulse','Impulssi ja liikemäärän muutos','Impulse and momentum change',r'\bar I=\bar F_k\Delta t=\Delta\bar p=m(\bar v_l-\bar v_a)',
  [sym(r'\bar I','Kokonaisimpulssi','Net impulse','N·s'),sym(r'\bar F_k','Aikavälin keskimääräinen kokonaisvoima','Average net force during the interval','N'),sym(r'\Delta t','Voiman vaikutusaika','Interaction duration','s'),sym(r'\bar v_a,\bar v_l','Alku- ja loppunopeus','Initial and final velocities','m/s')],
  'Vakiona pysyvä massa. Muuttuvalle voimalle käytetään aikakeskiarvoa tai etumerkillistä F–t-pinta-alaa. 1 N·s = 1 kg·m/s.',
  'Constant mass. For a changing force use its time average or the signed F–t area. 1 N·s = 1 kg·m/s.',BOOK,'49–51',True)
F('momentum-conservation','Kokonaisliikemäärän säilyminen','Conservation of total momentum',r'\sum\bar p_a=\sum\bar p_l\quad(\bar I_{\mathrm{ulk}}\approx\bar0)',
  [sym(r'\sum\bar p_a,\sum\bar p_l','Systeemin kokonaisliikemäärä alussa ja lopussa','Initial and final total system momentum','kg·m/s'),sym(r'\bar I_{\mathrm{ulk}}','Systeemiin kohdistuva ulkoinen impulssi','External impulse on the system','N·s')],
  'Valitse koko vuorovaikuttava systeemi. Säilymislakia voi käyttää vain siinä suunnassa, jossa ulkoinen impulssi on merkityksetön. Sisäiset voimat eivät yksin muuta kokonaisliikemäärää.',
  'Select the complete interacting system. Conservation applies in a direction only when external impulse is negligible there. Internal forces alone do not change total momentum.',BOOK,'51–52',True)
F('sticking','Täysin kimmoton törmäys','A perfectly inelastic collision',r'm_1v_{1,a}+m_2v_{2,a}=(m_1+m_2)v_l',
  [sym('m_1,m_2','Kappaleiden massat','Object masses','kg'),sym('v_{1,a},v_{2,a}','Etumerkilliset alkunopeudet','Signed initial velocities','m/s'),sym('v_l','Yhteinen loppunopeus','Common final velocity','m/s')],
  'Kappaleet jäävät yhteen ja ulkoinen impulssi törmäyksen aikana on vähäinen. Nopeuksien vastakkaiset suunnat merkitään vastakkaisilla etumerkeillä. Liike-energia ei yleensä säily.',
  'The bodies stick and external impulse is negligible during impact. Opposite velocity directions need opposite signs. Kinetic energy is generally not conserved.',BOOK,'53–54',True)
F('elastic','Kimmoisan törmäyksen kaksi ehtoa','Two conditions for an elastic collision',r'\sum p_a=\sum p_l,\qquad \sum E_{k,a}=\sum E_{k,l}',
  [sym('p','Etumerkillinen liikemäärä valitulla suoralla','Signed momentum along the chosen line','kg·m/s'),sym('E_k','Kappaleen liike-energia','Object kinetic energy','J')],
  'Eristetty tai törmäysajan yli likimäärin eristetty systeemi. Kimmoisuus tarkoittaa liike-energian säilymistä ennen ja jälkeen törmäyksen; hetkellinen muodonmuutos voi silti tapahtua.',
  'An isolated system, or one approximately isolated over impact. Elasticity means kinetic energy is conserved before and after collision; temporary deformation can still occur.',BOOK,'53',True)
F('recoil','Hajoaminen levosta','Separation from rest',r'\bar p_1+\bar p_2=\bar0,\qquad m_1\bar v_1=-m_2\bar v_2',
  [sym('m_1,m_2','Kahden osan massat','Masses of the two products','kg'),sym(r'\bar v_1,\bar v_2','Loppunopeudet alkuperäisessä lepokoordinaatistossa','Final velocities in the original rest frame','m/s'),sym(r'\bar p_1,\bar p_2','Osien liikemäärät','Product momenta','kg·m/s')],
  'Alussa levossa oleva systeemi hajoaa kahteen osaan ilman merkittävää ulkoista impulssia. Liike-energia voi kasvaa sisäisen energiavaraston pienentyessä.',
  'A system initially at rest separates into two products with negligible external impulse. Kinetic energy can increase as an internal energy store decreases.',BOOK,'56–57',True)

LESSONS=[]
def E(fi,en,pfi,pen,steps,afi,aen):
    return dict(title=B(fi,en),prompt=B(pfi,pen),steps=[dict(text=B(a,b),formula=r'\['+tex+r'\]' if tex else '') for a,b,tex in steps],answer=B(afi,aen))

def L(id,group,fi,en,sfi,sen,pages,sections,concepts,warning,formulas,figure_kinds,example):
    LESSONS.append(dict(id='fy4-'+id,group=group,title=B(fi,en),summary=B(sfi,sen),minutes=max(10,round(sum(len(x['body']['en'].split()) for x in sections)/30)),
        sections=sections,concepts=[{'title':B(a,b),'body':B(c,d)} for a,b,c,d in concepts],warning=B(*warning),example=example,questions=[],
        pages=pages,readingReference={'document':BOOK,'pages':pages},formulaCards=[FORMULAS[f] for f in formulas],figureKinds=figure_kinds))

# The complete lesson catalogue is authored below. Deliberately no quiz helpers.

L('vectors',0,'Vektorit ja komponentit','Vectors and components',
  'Valitse koordinaatisto, laske vektorit yhteen ja erottele suuruus etumerkillisistä komponenteista.',
  'Choose coordinates, add vectors and distinguish a magnitude from signed components.','7–9, 23–25',[
  S('Suunta kuuluu suureeseen','Direction is part of the quantity',
    'Skalaarilla, kuten massalla, on lukuarvo ja yksikkö. Vektorilla, kuten voimalla, nopeudella tai kiihtyvyydellä, on lisäksi suunta. Yhtä suuri vauhti itään ja länteen ei tarkoita samaa nopeusvektoria. Nuolen pituus kuvaa suuruutta ja kärki suuntaa. Vektorin suuruus on aina epänegatiivinen, mutta sen komponentti voi olla negatiivinen.',
    'A scalar such as mass has a value and a unit. A vector such as force, velocity or acceleration also has direction. Equal speeds east and west are different velocity vectors. Arrow length represents magnitude and the tip indicates direction. A vector magnitude is nonnegative, while one of its components can be negative.'),
  S('Yhteenlasku kärjestä kantaan','Addition from tip to tail',
    'Siirrä toinen nuoli ensimmäisen kärkeen muuttamatta sen pituutta tai suuntaa. Summavektori kulkee ensimmäisen kannasta viimeiseen kärkeen. Samansuuntaisten nuolten suuruudet lasketaan yhteen. Vastakkaissuuntaisissa nuolissa valitaan positiivinen suunta ja summataan etumerkilliset komponentit. Vain kohtisuorien nuolten resultantti saadaan suoraan Pythagoraan lauseella.',
    'Move the second arrow to the first arrow’s tip without rotating or resizing it. The resultant runs from the first tail to the final tip. Magnitudes add for parallel arrows pointing the same way. For opposite directions, choose a positive direction and add signed components. Pythagoras applies directly only when the two arrows are perpendicular.'),
  S('Komponentit ovat sama vektori kahdessa suunnassa','Components describe the same vector in two directions',
    'Vinon voiman voi korvata kahdella kohtisuoralla komponentilla. Kun kulma α mitataan positiivisesta x-akselista, viereinen komponentti on F cos α ja vastainen F sin α. Summaa kaikki x-komponentit ja kaikki y-komponentit erikseen. Alkuperäistä voimaa ja sen komponentteja ei lasketa kolmeksi eri voimaksi: komponentit ovat alkuperäisen voiman vaihtoehtoinen esitys.',
    'An oblique force can be replaced by two perpendicular components. With α measured from the positive x-axis, the adjacent component is F cos α and the opposite component F sin α. Add all x-components and all y-components separately. The original force and its components are not three independent forces: components are an alternative description of the original.'),
  S('Suuntakulma ja laskimen tila','Direction angle and calculator mode',
    'Piirros kertoo, missä suuntaneljänneksessä resultantti on. Käänteistangentti antaa usein vain pääarvon, joten tarkista merkit ja lisää tarvittaessa 180°. Ilmoita suunta esimerkiksi 37° itäsuunnasta pohjoiseen. Tarkista myös, käyttääkö laskin asteita vai radiaaneja. Suorakulmaisen kolmion vastainen ja viereinen kateetti määräytyvät aina valitun kulman mukaan.',
    'The sketch identifies the resultant’s quadrant. An inverse tangent often returns only its principal value, so check component signs and adjust the direction when needed. State a direction such as 37° north of east. Check degree versus radian mode. Which side is opposite or adjacent always depends on the angle you selected.')],
  [('Resultantti','Resultant','Voimien summa voi olla nolla, vaikka yksittäiset voimat ovat suuria. Tällöin niiden yhteinen vaikutus kiihtyvyyteen kumoutuu.','A resultant can be zero even when individual forces are large. Their combined effect on acceleration then cancels.'),
   ('Komponentin merkki','Component sign','F_x = −3 N ei tarkoita negatiivista voiman suuruutta. Se tarkoittaa 3 N:n komponenttia negatiivisen x-akselin suuntaan.','F_x = −3 N does not mean a negative force magnitude. It means a 3 N component along the negative x-direction.')],
  ('Älä käytä Pythagoraan lausetta mielivaltaisessa kulmassa olevien voimien suuruuksiin. Jaa voimat ensin yhteisiin kohtisuoriin komponentteihin.','Do not apply Pythagoras directly to forces at an arbitrary angle. Resolve them into common perpendicular components first.'),
  ['components','resultant'],['vectors'],
  E('Kaksi kohtisuoraa vetoa','Two perpendicular pulls','Kappaleeseen vaikuttaa 3,0 N itään ja 4,0 N pohjoiseen.','An object receives a 3.0 N eastward pull and a 4.0 N northward pull.',[
    ('Valitaan x itään ja y pohjoiseen. Komponentit ovat positiivisia.','Choose east as +x and north as +y. Both components are positive.',r'F_x=3.0\,\mathrm N,\quad F_y=4.0\,\mathrm N'),
    ('Lasketaan resultantin suuruus ja suunta.','Find the resultant magnitude and direction.',r'F=\sqrt{3.0^2+4.0^2}\,\mathrm N=5.0\,\mathrm N,\quad \alpha\approx53^\circ')],
    'Yhteisvaikutus on 5,0 N suuntaan 53° itäsuunnasta pohjoiseen.','The combined force is 5.0 N, directed 53° north of east.'))

L('motion',0,'Paikka, siirtymä ja tasainen liike','Position, displacement and uniform motion',
  'Erota paikka, siirtymä, matka, nopeus ja vauhti toisistaan.',
  'Distinguish position, displacement, distance, velocity and speed.','11–14',[
  S('Liike tarvitsee vertailukohdan','Motion needs a reference',
    'Paikka x kertoo sijainnin suhteessa valittuun origoon ja positiiviseen suuntaan. Valitse myös ajan nollakohta. Bussin matkustaja voi olla levossa bussin suhteen mutta liikkua tien suhteen. Nopeus ei siksi ole ominaisuus ilman vertailukoordinaatistoa. FY4:n suoraviivainen liike tapahtuu yhdellä suoralla, ja myös suunnanvaihto samalla suoralla on mahdollinen.',
    'Position x locates an object relative to a chosen origin and positive direction. Choose a time origin too. A passenger can be stationary relative to a bus while moving relative to the road. Velocity therefore needs a reference frame. FY4 straight-line motion takes place along one line; reversing along that same line is still one-dimensional motion.'),
  S('Siirtymä ja kuljettu matka','Displacement and distance travelled',
    'Siirtymä on loppupaikan ja alkupaikan erotus. Se voi olla positiivinen, negatiivinen tai nolla. Matka on koko kuljetun reitin pituus eikä voi olla negatiivinen. Kävellessäsi 10 m eteen ja 10 m takaisin matka on 20 m, mutta siirtymä on nolla. Suunnanvaihdos on juuri se tilanne, jossa näitä suureita ei saa sekoittaa.',
    'Displacement is final position minus initial position. It can be positive, negative or zero. Distance is the length of the entire path and cannot be negative. Walking 10 m out and 10 m back gives 20 m distance but zero displacement. A reversal is the situation in which confusing these quantities causes the most trouble.'),
  S('Keskinopeus ja keskivauhti','Average velocity and average speed',
    'Keskinopeus v_k on siirtymä jaettuna ajalla. Keskivauhti on matka jaettuna ajalla. Edestakaisen matkan keskinopeus voi olla nolla, vaikka henkilö on liikkunut koko ajan. Hetkellisen nopeuden suuruus on vauhti. Säilytä tämä ero englanniksi sanoissa velocity ja speed: käännös ei muuta sitä, mistä suureesta puhutaan.',
    'Average velocity v_k is displacement divided by elapsed time. Average speed is total distance divided by elapsed time. Average velocity on a return trip can be zero even if the person kept moving. The magnitude of instantaneous velocity is speed. The English terms velocity and speed preserve this distinction rather than changing the physics.'),
  S('Tasainen liike näkyy suorana','Constant velocity appears as a straight line',
    'Tasaisessa liikkeessä nopeusvektori pysyy vakiona ja kiihtyvyys on nolla. Paikka–aika-kuvaajan kulmakerroin on nopeus ja pystyakselin leikkaus alkupaikka. Negatiivinen kulmakerroin tarkoittaa liikettä negatiiviseen suuntaan. Vaakasuora tarkoittaa lepoa. Tasaisen liikkeen kaavassa on mukana myös alkupaikka: paikka ei yleensä ole sama asia kuin kuljettu matka.',
    'In uniform motion the velocity vector is constant and acceleration is zero. The position–time slope gives velocity and the vertical intercept gives initial position. A negative slope means motion in the negative direction. A horizontal line means rest. The initial position belongs in the position equation: position is generally not the same thing as distance travelled.')],
  [('Alkupaikka','Initial position','Origon siirtäminen muuttaa kaikkia paikan arvoja samalla vakiolla, mutta siirtymät ja nopeudet pysyvät samoina.','Moving the origin changes all positions by the same constant, while displacements and velocities stay the same.'),
   ('Yksiköt','Units','Muunna km/h metreiksi sekunnissa jakamalla 3,6:lla. Esimerkiksi 54 km/h on 15 m/s.','Convert km/h to m/s by dividing by 3.6. For example, 54 km/h is 15 m/s.')],
  ('Diojen s = vt käyttää v:tä vauhtina. Negatiivisella nopeudella vt on siirtymä; kuljettu matka on |v|t.','The slides’ s = vt uses v as speed. With a negative velocity, vt is displacement; distance is |v|t.'),
  ['average-velocity','uniform'],['motion'],
  E('Sama lähtöpiste lopussa','Returning to the starting point','Kävelijä kulkee 12 m itään ja 12 m takaisin. Matkaan kuluu yhteensä 16 s.','A walker travels 12 m east and 12 m back in a total of 16 s.',[
    ('Alku- ja loppupaikka ovat samat, mutta reitin molemmat osat kuuluvat matkaan.','Initial and final positions coincide, but both legs contribute to distance.',r'\Delta x=0\,\mathrm m,\qquad s=24\,\mathrm m'),
    ('Keskinopeus ja keskivauhti saadaan eri osoittajilla.','Average velocity and average speed have different numerators.',r'v_k=0\,\mathrm{m/s},\qquad \frac{s}{\Delta t}=\frac{24}{16}\,\mathrm{m/s}=1.5\,\mathrm{m/s}')],
    'Keskinopeus on nolla ja keskivauhti 1,5 m/s. Kumpikaan tulos ei tarkoita, että kävelijä oli koko ajan levossa.','Average velocity is zero and average speed is 1.5 m/s. Neither result means the walker was stationary throughout.'))

L('motion-graphs',0,'Liikekuvaajien kulmakertoimet ja pinta-alat','Slopes and areas of motion graphs',
  'Lue hetkellinen ja keskimääräinen muutos sekä erottele siirtymä nopeuden muutoksesta.',
  'Read instantaneous and average rates, and distinguish displacement from velocity change.','12–17',[
  S('Akselit ratkaisevat tulkinnan','The axes determine the interpretation',
    'Samanmuotoinen käyrä voi tarkoittaa eri asiaa eri koordinaatistossa. Paikka–aika-kuvaajan pystyarvo on paikka, nopeus–aika-kuvaajan pystyarvo nopeus ja kiihtyvyys–aika-kuvaajan pystyarvo kiihtyvyys. Älä päättele kappaleen avaruudessa kulkemaa rataa käyrän ulkonäöstä: paikka–aika-kuvaajan paraabeli ei tarkoita paraabelin muotoista lentorataa.',
    'The same curve shape means different things on different axes. Vertical values are position on an x–t graph, velocity on a v–t graph and acceleration on an a–t graph. Do not read a spatial trajectory from a time graph: a parabola on a position–time graph does not mean a parabolic flight path.'),
  S('Sekantti ja tangentti','Secant and tangent',
    'Kahden paikka–aika-pisteen välisen sekantin kulmakerroin antaa keskinopeuden kyseisellä välillä. Hetkellinen nopeus saadaan yhdessä pisteessä piirretyn tangentin kulmakertoimena. Tangentin laskukolmio voi olla suuri, kunhan sen pisteet ovat tangenttisuoralla. Nopeus–aika-kuvaajassa vastaavat kulmakertoimet antavat keskikiihtyvyyden ja hetkellisen kiihtyvyyden.',
    'A secant joining two position–time points gives the average velocity over that interval. The tangent at one point gives instantaneous velocity. A slope triangle can be large provided its points lie on the tangent line. On a velocity–time graph, the corresponding secant and tangent slopes give average and instantaneous acceleration.'),
  S('Nopeuskuvaajan pinta-ala','Area under a velocity graph',
    'Nopeuden ja ajan tulo on pituutta, joten v–t-kuvaajan pinta-ala antaa siirtymän. Nollatason alapuolinen osa vähennetään siirtymästä. Matkaa laskettaessa kaikkien osa-alueiden suuruudet lisätään. Vakionopeudella alue on suorakulmio, vakiokiihtyvyydessä kolmio tai puolisuunnikas. Muuttuvan käyrän voi käsitellä pieninä alueina tai ohjelman integraalitoiminnolla.',
    'Velocity multiplied by time has the unit of length, so a signed v–t area gives displacement. Regions below zero subtract from displacement. For distance, add the magnitudes of all regions. Constant velocity gives a rectangle; constant acceleration gives a triangle or trapezium. A changing curve can be divided into small areas or evaluated with an integration tool.'),
  S('Kiihtyvyyskuvaajan pinta-ala','Area under an acceleration graph',
    'Kiihtyvyyden ja ajan tulo on nopeutta. a–t-kuvaajan etumerkillinen pinta-ala antaa siis Δv:n, ei sellaisenaan loppunopeutta. Lisää alkuperäinen nopeus ja säilytä suunnat. Esimerkiksi +2 m/s² kolmen sekunnin ajan muuttaa nopeutta +6 m/s riippumatta siitä, oliko alkunopeus nolla vai −8 m/s.',
    'Acceleration multiplied by time has the unit of velocity. A signed a–t area therefore gives Δv, not automatically the final velocity. Add the original velocity and retain signs. For example, +2 m/s² for three seconds changes velocity by +6 m/s whether the initial velocity was zero or −8 m/s.')],
  [('Kulmakerroin','Slope','Muutos pystyakselilla jaetaan muutoksella vaaka-akselilla. Yksikkö kertoo tuloksen: m/s on nopeutta ja (m/s)/s kiihtyvyyttä.','Divide the vertical change by the horizontal change. Units identify the result: m/s is velocity and (m/s)/s is acceleration.'),
   ('Graafinen integrointi','Graphical integration','Tarkista ohjelmasta, laskeeko sen työkalu etumerkillisen pinta-alan vai alueiden suuruuksien summan. Ne vastaavat eri fysikaalisia suureita.','Check whether a software tool returns signed area or the sum of area magnitudes. These describe different physical quantities.')],
  ('Käyrän korkeus ei ole sen kulmakerroin. Suuri positiivinen nopeus ei yksin kerro kiihtyvyydestä mitään.','A graph’s height is not its slope. A large positive velocity alone tells you nothing about acceleration.'),
  ['average-velocity','average-acceleration','graph-areas'],['xt-graph','motion-areas'],
  E('Pinta-aloilla kaksi eri vastausta','Two different results from areas','Nopeus on +3 m/s neljän sekunnin ajan ja −2 m/s seuraavien kahden sekunnin ajan.','Velocity is +3 m/s for four seconds, then −2 m/s for two seconds.',[
    ('Etumerkilliset alueet ovat +12 m ja −4 m.','The signed regions are +12 m and −4 m.',r'\Delta x=3\cdot4-2\cdot2=8\,\mathrm m'),
    ('Matkassa suunnanvaihto ei kumoa jo kuljettua reittiä.','Reversing does not cancel distance already travelled.',r's=12\,\mathrm m+4\,\mathrm m=16\,\mathrm m')],
    'Siirtymä on +8 m ja matka 16 m. Jos x_0 = 5 m, loppupaikka on 13 m.','Displacement is +8 m and distance 16 m. With x_0 = 5 m, the final position is 13 m.'))

L('acceleration',0,'Kiihtyvyys ja tasaisesti muuttuva liike','Acceleration and constant-acceleration motion',
  'Yhdistä nopeuden muutos voimiin ja käytä vakiokiihtyvyyden kaavoja oikeilla merkeillä.',
  'Connect changes in velocity with forces and use constant-acceleration equations with consistent signs.','15–17',[
  S('Kiihtyvyys kuvaa nopeuden muutosta','Acceleration describes a change in velocity',
    'Kiihtyvyys kertoo, kuinka nopeasti nopeusvektori muuttuu. Yksikkö 1 m/s² tarkoittaa nopeuden muutosta 1 m/s jokaisessa sekunnissa. Suoraviivaisessa liikkeessä kiihtyvyyden merkki kertoo suunnan suhteessa akseliin. Jos nopeus ja kiihtyvyys ovat samanmerkkisiä, vauhti kasvaa. Erimerkkisinä ne pienentävät vauhtia, kunnes mahdollinen suunnanvaihto tapahtuu.',
    'Acceleration describes how quickly the velocity vector changes. An acceleration of 1 m/s² changes velocity by 1 m/s each second. In one dimension its sign indicates direction relative to the axis. Speed grows when velocity and acceleration have the same sign. Opposite signs reduce speed until a possible reversal occurs.'),
  S('Kolme toisiaan vastaavaa kuvaajaa','Three consistent graphs',
    'Vakiokiihtyvyys näkyy a–t-kuvaajassa vaakasuorana viivana. Nopeus muuttuu tällöin lineaarisesti ja paikka noudattaa toisen asteen mallia. Jos a on nolla, nopeus pysyy vakiona ja paikkakuvaaja on suora. Kiihtyvyyttä ei voi nähdä vain siitä, että paikan arvo kasvaa: paikan muuttumisnopeuden täytyy muuttua.',
    'Constant acceleration is a horizontal line on an a–t graph. Velocity then changes linearly and position follows a quadratic model. With a = 0, velocity stays constant and position is linear. Increasing position alone does not establish acceleration: the rate at which position changes must itself change.'),
  S('Alkuarvot ovat osa mallia','Initial conditions belong to the model',
    'Valitse alkuhetki t = 0 ja merkitse x_0 ja v_0. Niitä ei saa pudottaa pois, elleivät ne todella ole nollia. Vakiokiihtyvyyden kaavoissa t tarkoittaa valitusta alkuhetkestä kulunutta aikaa. Jos kiihtyvyys muuttuu vaiheittain, käsittele jokainen vaihe erikseen ja siirrä edellisen vaiheen loppupaikka ja loppunopeus seuraavan alkuarvoiksi.',
    'Choose t = 0 and record x_0 and v_0. Do not drop them unless they are actually zero. The equations use elapsed time from that initial instant. For piecewise acceleration, model each stage separately and carry the preceding final position and velocity into the next stage as its initial conditions.'),
  S('Jarrutus ja pysähtyminen','Braking and stopping',
    'Pysähtymishetkellä v = 0, mutta kiihtyvyys voi yhä olla nollasta poikkeava. Ratkaise ensin pysähtymisaika valitulla merkkisopimuksella ja laske sitten siirtymä. Suurempi alkunopeus kasvattaa samalla vakiojarrutuksella jarrutusmatkaa nopeuden neliön suhteessa. Pelkkä keskinopeuden kaava (v_0 + v)/2 edellyttää vakiokiihtyvyyttä.',
    'At a stopping instant v = 0, but acceleration need not be zero. Find the stopping time using the chosen signs, then calculate displacement. Under the same constant braking acceleration, stopping distance scales with the square of initial speed. The endpoint-mean formula (v_0 + v)/2 requires constant acceleration.')],
  [('Negatiivinen kiihtyvyys','Negative acceleration','Jos v = −5 m/s ja a = −2 m/s², kappale liikkuu yhä nopeammin negatiiviseen suuntaan. Se ei hidastu.','With v = −5 m/s and a = −2 m/s², the object speeds up in the negative direction. It does not slow down.'),
   ('Mallin rajat','Model limits','Vakiona pidetty jarrutus tai kiihtyvyys on oletus. Ilmanvastus, vaihteenvaihto tai muuttuva vetovoima voi tehdä siitä huonon mallin.','Constant braking or acceleration is an assumption. Drag, gear changes or a varying pull can make it a poor model.')],
  ('Älä päättele vauhdin muutosta pelkästä kiihtyvyyden merkistä. Vertaa kiihtyvyyden suuntaa nopeuteen.','Do not infer speeding up or slowing down from acceleration’s sign alone. Compare its direction with velocity.'),
  ['average-acceleration','constant-acceleration','mean-constant-a'],['acceleration'],
  E('Jarrutus vakiona pysyvällä kiihtyvyydellä','Braking at constant acceleration','Nopeus on aluksi +12 m/s ja kiihtyvyys jarrutuksessa −3,0 m/s².','The initial velocity is +12 m/s and braking acceleration is −3.0 m/s².',[
    ('Pysähtymisessä nopeus on nolla.','At the stopping instant velocity is zero.',r'0=12-3.0t\quad\Rightarrow\quad t=4.0\,\mathrm s'),
    ('Lasketaan siirtymä samoilla merkeillä.','Calculate displacement with the same sign convention.',r'\Delta x=12\cdot4.0+\frac12(-3.0)\cdot4.0^2=24\,\mathrm m')],
    'Pysähtymiseen kuluu 4,0 s ja jarrutusmatka on 24 m tässä mallissa.','The model gives a stopping time of 4.0 s and braking distance of 24 m.'))

L('freefall',0,'Vapaa pudotus ja pystysuora heitto','Free fall and vertical throws',
  'Sovella vakiokiihtyvyyttä painovoimaan ja erottele lakipisteen nopeus kiihtyvyydestä.',
  'Apply constant acceleration to gravity and distinguish velocity from acceleration at the highest point.','15–17, 22–23, 34–36',[
  S('Vapaa pudotus on idealisointi','Free fall is an idealisation',
    'Vapaassa pudotuksessa kappaleeseen vaikuttaa vain painovoima. Lähellä Maan pintaa sen kiihtyvyys on likimäärin vakio g alaspäin. Tämä koskee myös ylöspäin heitettyä kappaletta irtoamishetken jälkeen: nimi ei edellytä alaspäin suuntautuvaa nopeutta. Ilmanvastus ja noste jätetään mallissa huomiotta.',
    'In free fall the only force is gravity. Near Earth’s surface acceleration is approximately constant, g downward. This also describes an object thrown upward after release: the name does not require downward velocity. Air drag and buoyancy are neglected in this model.'),
  S('Sama kiihtyvyys ei aina tarkoita samaa nopeutta','Equal acceleration does not always mean equal velocity',
    'Samassa paikassa eri massaiset kappaleet saavat tyhjiössä saman putoamiskiihtyvyyden. Sama nopeus samalla ajanhetkellä edellyttää lisäksi samoja alkunopeuksia ja samanpituista putoamisaikaa. Painovoima on suuremmalle massalle suurempi, mutta hitaus kasvaa samassa suhteessa. Siksi massa supistuu yhtälöstä G = ma, kun G = mg.',
    'Different masses at the same location have the same gravitational acceleration in vacuum. Equal velocities at a later instant also require equal initial velocities and elapsed times. The heavier body has a larger gravitational force, but proportionally greater inertia. Mass therefore cancels when G = ma and G = mg are combined.'),
  S('Merkit valitaan ennen sijoittamista','Choose signs before substitution',
    'Jos positiivinen suunta valitaan ylöspäin, kiihtyvyys on a = −g sekä nousussa että laskussa. Nousussa v > 0 ja vauhti pienenee; laskussa v < 0 ja vauhti kasvaa. Jos valitset positiivisen suunnan alaspäin, kiihtyvyyden merkki vaihtuu mutta fysikaalinen tulos ei. Muista myös lähtökorkeus paikan yhtälössä.',
    'With upward chosen positive, a = −g during both ascent and descent. During ascent v > 0 and speed decreases; during descent v < 0 and speed increases. Choosing downward positive changes the acceleration sign but not the physical result. Retain the initial height in the position equation.'),
  S('Lakipiste ja todellinen putoaminen','The highest point and real falling motion',
    'Pystysuoran heiton lakipisteessä hetkellinen nopeus on nolla, mutta painovoima ja kiihtyvyys ovat edelleen alaspäin. Kappale ei ole voimatasapainossa. Todellisessa ilmassa vastus riippuu suhteellisesta nopeudesta ja voi lopulta tuottaa rajanopeuden. Pelkkä g-malli ei silloin enää kuvaa koko putoamista.',
    'At the highest point of a vertical throw, instantaneous velocity is zero while gravity and acceleration still point downward. The body is not in force equilibrium. In real air, drag depends on relative speed and can eventually produce terminal speed. A constant-g-only model then no longer describes the whole fall.')],
  [('Paino ja massa','Weight and mass','Massan yksikkö on kg ja painon N. Samalla massalla on eri paino eri planeetoilla, koska paikallinen g on erilainen.','Mass is measured in kg and weight in N. The same mass has different weight on different planets because local g differs.'),
   ('Symmetria','Symmetry','Ilmanvastuksettomassa heitossa vauhti on samalla korkeudella yhtä suuri nousussa ja laskussa, mutta nopeuksien suunnat ovat vastakkaiset.','Without drag, speed at a given height is equal on ascent and descent, but velocity directions are opposite.')],
  ('Lakipisteen v = 0 ei merkitse a = 0. Kiihtyvyys määräytyy voimasta, ei hetkellisestä nopeudesta.','At the highest point v = 0 does not imply a = 0. Acceleration follows from force, not instantaneous velocity.'),
  ['constant-acceleration','weight','newton2'],['freefall'],
  E('Pystysuoran heiton lakipiste','The highest point of a vertical throw','Pallo irtoaa kädestä ylöspäin nopeudella 9,81 m/s. Valitaan ylöspäin positiiviseksi.','A ball leaves the hand upward at 9.81 m/s. Choose upward as positive.',[
    ('Lakipisteessä nopeus on nolla ja kiihtyvyys −g.','At the highest point velocity is zero and acceleration is −g.',r'0=9.81-9.81t\quad\Rightarrow\quad t=1.00\,\mathrm s'),
    ('Korkeuden lisäys saadaan paikan muutoksena.','The height gained is the change in position.',r'\Delta x=9.81\cdot1.00-\frac12\cdot9.81\cdot1.00^2=4.905\,\mathrm m')],
    'Pallo nousee noin 4,91 m ja saavuttaa lakipisteen 1,00 s:ssa. Kiihtyvyys on sielläkin −9,81 m/s².','The ball rises about 4.91 m and reaches the highest point after 1.00 s. Acceleration there is still −9.81 m/s².'))

L('force-diagrams',1,'Vuorovaikutukset ja voimakuvio','Interactions and free-body diagrams',
  'Tunnista voimien aiheuttajat ja piirrä vain valittuun kappaleeseen kohdistuvat voimat.',
  'Identify the source of each force and draw only forces acting on the selected body.','19–20, 23–27',[
  S('Rajaa ensin tarkasteltava kappale','Select the body first',
    'Voima kuvaa kahden kappaleen vuorovaikutusta. Sen vaikutus voi muuttaa liikettä tai muotoa. Kirjoita ennen laskemista, mitä kappaletta tarkastelet ja mitkä ympäristön kappaleet vaikuttavat siihen. Esimerkiksi laatikkoa voivat vetää käsi tai köysi, Maa voi vetää sitä painovoimalla ja lattia kohdistaa siihen tukivoiman sekä kitkan.',
    'A force describes an interaction between two bodies. It can change motion or deform a body. Before calculating, identify the selected body and the surrounding objects interacting with it. A hand or rope may pull a crate, Earth exerts its weight, and the floor can exert normal force and friction.'),
  S('Voimakuvion rakentaminen','Constructing the diagram',
    'Piirrä kappale erilleen ympäristöstään. Lisää jokaiselle tunnistetulle vuorovaikutukselle voima, sen tunnus ja oikea suunta. Painovoima G osoittaa alaspäin, pinnan tukivoima N kohtisuoraan pinnasta ulospäin ja jännitysvoima T köyden suuntaan. Nopeuden tai kiihtyvyyden nuoli piirretään tarvittaessa erikseen, sillä ne eivät ole voimia.',
    'Draw the body isolated from its surroundings. Add a labelled force for each identified interaction with the correct direction. Weight G points down, normal force N is perpendicular outward from the surface, and tension T acts along the rope. Draw velocity or acceleration separately if needed: they are not forces.'),
  S('Todelliset voimat ja komponentit','Actual forces and components',
    'Vinon voiman voi korvata komponenttikuvassa kahdella kohtisuoralla nuolella. Tällöin alkuperäinen nuoli merkitään apunuoleksi tai jätetään laskettavien voimien joukosta pois. Samoin kokonaisvoima on voimien summa, ei niiden lisäksi vaikuttava uusi vuorovaikutus. Tämä estää saman vaikutuksen laskemisen kahdesti.',
    'An oblique force can be replaced by two perpendicular arrows in a component diagram. Mark the original as a construction arrow or omit it from the forces being added. Likewise, net force is the sum of the forces, not another interaction acting in addition to them. This prevents counting the same effect twice.'),
  S('Tukivoima ja jännitys ratkaistaan tilanteesta','Normal force and tension depend on the situation',
    'N = mg pätee vain tietyissä vaakasuoran pinnan tilanteissa. Vinosti ylöspäin vetäminen pienentää tukivoimaa, painaminen kasvattaa sitä ja pystysuora kiihtyvyys voi muuttaa sitä. Kevyen, venymättömän köyden jännitystä voidaan pitää samana saman ihanteellisen köyden osissa, kun myös väkipyörät ovat kitkattomat ja massattomat. Köysi vetää, mutta löysä köysi ei työnnä.',
    'N = mg holds only in particular horizontal-support situations. Pulling upward at an angle reduces normal force, pressing down increases it, and vertical acceleration can alter it. Tension is uniform along an ideal light, taut rope with ideal massless, frictionless pulleys. A rope pulls; a slack rope cannot push.')],
  [('Voiman yksikkö','Force unit','1 N = 1 kg·m/s². Kappaleen massaa ei lisätä voimakuvioon voimanuolena.','1 N = 1 kg·m/s². An object’s mass is not added to its diagram as a force arrow.'),
   ('Vastavoiman paikka','Location of the reaction','Laatikon lattiaan kohdistama voima kuuluu lattian voimakuvioon, ei laatikon omaan kuvaan.','The force the crate exerts on the floor belongs in the floor’s diagram, not the crate’s own diagram.')],
  ('Älä lisää liikkeen suuntaista kuvitteellista voimaa vain siksi, että kappale liikkuu. Tasainen liike ei tarvitse kokonaisvoimaa.','Do not invent a forward force simply because the body is moving. Constant velocity does not require a net force.'),
  ['weight','newton2'],['free-body'],
  E('Vino veto keventää kosketusta','An angled pull reduces contact loading','5,0 kg:n laatikkoa vedetään 20 N:n voimalla 30° vaakatasosta ylöspäin. Pystysuora kiihtyvyys on nolla.','A 5.0 kg crate is pulled with 20 N at 30° above horizontal. Vertical acceleration is zero.',[
    ('Vedon pystysuora komponentti auttaa kannattelemaan laatikkoa.','The vertical pull component helps support the crate.',r'F_y=20\sin30^\circ\,\mathrm N=10\,\mathrm N'),
    ('Kirjoitetaan pystysuuntainen tasapaino.','Write the vertical force balance.',r'N+F_y-G=0\quad\Rightarrow\quad N=5.0\cdot9.81-10=39.05\,\mathrm N')],
    'Tukivoima on noin 39 N, ei painon suuruinen 49 N. Myös kitkan laskenta käyttää tätä tukivoimaa.','Normal force is about 39 N, rather than the 49 N weight. A friction calculation must use this normal force.'))

L('equilibrium',1,'Newton I, tasapaino ja jännitysvoimat','Newton I, equilibrium and tension',
  'Tunnista nollakiihtyvyys ja tasapainota voimat jokaisessa koordinaattisuunnassa.',
  'Recognise zero acceleration and balance forces in each coordinate direction.','20, 23–27',[
  S('Jatkavuuden laki','The law of inertia',
    'Newtonin I lain mukaan kappale pysyy levossa tai jatkaa suoraviivaista liikettä vakionopeudella, jos kokonaisvoima on nolla. Useita voimia voi silti vaikuttaa yhtä aikaa. Liukuva laatikko voi jatkaa vakionopeudella, jos vetävä voima ja vastusvoimat kumoavat toisensa. Olennaista on liikkeen muuttumattomuus, ei yksittäisten voimien puuttuminen.',
    'Newton’s first law states that a body stays at rest or continues with constant velocity along a straight line when net force is zero. Several forces can still act simultaneously. A sliding crate can move steadily when its pull balances resistance. The criterion is unchanged velocity, not the absence of individual forces.'),
  S('Inertiaalikoordinaatisto ja hitaus','Inertial frames and inertia',
    'Newtonin lait esitetään inertiaalikoordinaatistossa, joka ei itse kiihdy tarkasteltavaan likimääräiseen vertailuun nähden. Tavallinen luokkahuonekoordinaatisto on useimmissa FY4-tilanteissa riittävän hyvä. Jarruttavassa bussissa vartalo pyrkii jatkamaan aiempaa liikettään. Turvavyön voima muuttaa sen nopeutta: eteenpäin suuntautuvaa uutta vuorovaikutusta ei tarvita selitykseen.',
    'Newton’s laws use an inertial reference frame, one not accelerating in the relevant approximation. An ordinary classroom frame is sufficiently accurate for most FY4 problems. In a braking bus, your body tends to continue its previous motion. A seat-belt force changes that velocity; a new forward interaction is not needed to explain the tendency.'),
  S('Kaksi komponenttiehtoa','Two component conditions',
    'Tasapaino vaatii, että sekä vaakasuora että pystysuora voimien summa on nolla. Vaakasuorat jännityskomponentit voivat kumota toisensa samalla kun pystysuorat komponentit kannattelevat painoa. Valitse akselit, piirrä voimakuvio ja jaa vinot voimat komponentteihin ennen yhtälöiden kirjoittamista. Tämä on sama vektorien yhteenlasku kuin kirjan alussa.',
    'Equilibrium requires zero force sum both horizontally and vertically. Horizontal tension components can cancel while vertical components support the weight. Choose axes, draw the diagram and resolve oblique forces before writing equations. This is the same vector addition used at the start of the book.'),
  S('Ripustuksen geometria vaikuttaa jännitykseen','Suspension geometry changes tension',
    'Symmetrisessä kaksiköysisessä ripustuksessa jännitysten suuruudet ovat samat. Jos kumpikin köysi tekee kulman α vaakatasosta, yhteinen pystysuora kannatus on 2T sin α. Köysien muuttuessa lähes vaakasuoriksi jännitys kasvaa voimakkaasti, vaikka kuorman paino ei muutu. Kerro aina, mitataanko kulma vaakatasosta vai pystysuorasta.',
    'In a symmetric two-rope suspension the tensions have equal magnitude. If each rope makes angle α above horizontal, their combined vertical support is 2T sin α. Nearly horizontal ropes require a large tension even though the load’s weight is unchanged. Always state whether an angle is measured from horizontal or vertical.')],
  [('Tasainen liike','Constant velocity','Nollakokonaisvoima ei määrää nopeuden arvoa. Se kertoo, ettei nopeus muutu.','Zero net force does not determine the velocity value. It says that velocity does not change.'),
   ('Hetkellinen lepo','Instantaneous rest','Heiton lakipisteessä kappale voi olla hetken levossa ilman voimatasapainoa. Pitkäaikainen paikallaan pysyminen on eri ehto.','At the top of a throw an object can be momentarily stationary without equilibrium. Remaining stationary over time is a different condition.')],
  ('Älä päättele tasapainoa vain yhden ajanhetken nopeudesta v = 0. Tarvitaan tieto kiihtyvyydestä tai liikkeen pysymisestä muuttumattomana.','Do not infer equilibrium from v = 0 at one instant. You need acceleration information or evidence that the motion remains unchanged.'),
  ['equilibrium','components','weight'],['equilibrium'],
  E('Symmetrinen ripustus','Symmetric suspension','2,00 kg:n valaisinta kannattelee kaksi köyttä, joista kumpikin tekee 30,0° kulman vaakatasosta.','A 2.00 kg lamp is supported by two ropes, each 30.0° above horizontal.',[
    ('Vaakakomponentit kumoutuvat ja pystykomponentit kannattelevat painon.','Horizontal components cancel and vertical components support the weight.',r'2T\sin30.0^\circ=mg'),
    ('Ratkaistaan yhden köyden jännitys.','Solve for the tension in one rope.',r'T=\frac{2.00\cdot9.81}{2\sin30.0^\circ}\,\mathrm N=19.62\,\mathrm N')],
    'Kummankin köyden jännitys on noin 19,6 N. Jännityksiä ei jaeta suoraan kahteen ilman kulman huomioimista.','Each tension is about 19.6 N. Simply halving the weight would ignore the rope angles.'))

L('newton2',1,'Newton II ja liikkeen ennustaminen','Newton II and predicting motion',
  'Muodosta kokonaisvoima ennen kiihtyvyyden ratkaisemista ja yhdistä tulos liikkeen malliin.',
  'Find the net force before solving acceleration, then connect it to the motion model.','20–22',[
  S('Massa mittaa hitautta','Mass measures inertia',
    'Massa kuvaa kappaleen kykyä vastustaa nopeuden muutosta. Sama kokonaisvoima antaa suuremmalle massalle pienemmän kiihtyvyyden. Samalle massalle kaksinkertainen kokonaisvoima tuottaa kaksinkertaisen kiihtyvyyden. Kiihtyvyys osoittaa kokonaisvoiman suuntaan, mutta nopeus voi sillä hetkellä osoittaa samaan, vastakkaiseen tai muuhun suuntaan.',
    'Mass measures resistance to changes in velocity. The same net force produces less acceleration for a larger mass. Doubling net force on the same mass doubles acceleration. Acceleration points along net force, while the body’s existing velocity can point in the same, opposite or another direction.'),
  S('Voimasumma tulee ennen jakamista massalla','Sum forces before dividing by mass',
    'Kirjoita ensin valittuun kappaleeseen kohdistuvat todelliset voimat. Vaakasuorassa vedossa eteenpäin voi vaikuttaa F ja taaksepäin F_μ sekä F_i. Tällöin vaakayhtälö on F − F_μ − F_i = ma. Paino ja tukivoima kuuluvat pystyyhtälöön. Jos ilmanvastus jätetään pois, kerro se mallin oletuksena.',
    'First list actual forces on the selected body. A horizontal pull F may oppose kinetic friction F_μ and air drag F_i. The horizontal equation is then F − F_μ − F_i = ma. Weight and normal force belong in the vertical equation. If drag is neglected, state that model assumption.'),
  S('Liikelaki ja alkuarvot','The force law and initial conditions',
    'Kun kokonaisvoima ja massa pysyvät vakioina, kiihtyvyys on vakio. Silloin liikkeen nopeus ja paikka saadaan vakiokiihtyvyyden kaavoista alkuarvojen avulla. Voimista laskettu kiihtyvyys ei yksin kerro kappaleen nopeutta: tarvitaan myös alkunopeus ja vaikutusaika. Muuttuva kokonaisvoima edellyttää muuttuvan kiihtyvyyden mallia tai vaiheittaista tarkastelua.',
    'Constant net force on constant mass gives constant acceleration. The motion equations then determine velocity and position from initial conditions. Acceleration found from forces alone does not determine velocity: initial velocity and interaction duration are also needed. Varying net force requires a varying-acceleration model or a stage-by-stage analysis.'),
  S('Yksi kappale ja usean kappaleen systeemi','One body and a multi-body system',
    'Voit tarkastella yhtä vaunua tai koko vaunujonoa, kunhan voimat ja massa vastaavat samaa rajausta. Koko systeemissä vaunujen väliset köysivoimat ovat sisäisiä ja kumoutuvat summassa. Yhden vaunun tarkastelussa köysivoima on ulkoinen ja on säilytettävä. Tämä tarjoaa tavan ratkaista ensin yhteinen kiihtyvyys ja sitten köyden jännitys.',
    'You may analyse one cart or the entire train provided the forces and mass refer to the same boundary. For the whole system, tensions between carts are internal and cancel in the sum. For one cart, tension is external and must remain. This allows you to find a shared acceleration first and the connecting tension afterwards.')],
  [('F–a-kuvaaja','An F–a graph','Kun pystyakselilla on kokonaisvoima ja vaaka-akselilla kiihtyvyys, suoran kulmakerroin on massa. Akselien vaihto antaa käänteisen kulmakertoimen.','With net force vertical and acceleration horizontal, slope equals mass. Reversing the axes gives its reciprocal.'),
   ('Vakion massan oletus','Constant-mass assumption','Muoto ΣF = ma koskee tässä vakion massan systeemiä. Ainetta ulos työntävä raketti tarvitsee liikemäärän siirtymisen huomioivan tarkastelun.','The form ΣF = ma used here assumes constant system mass. A rocket ejecting matter needs an analysis including momentum transfer.')],
  ('F = ma:n F on kokonaisvoima. Vetovoiman sijoittaminen siihen sellaisenaan unohtaa mahdolliset vastusvoimat.','F in F = ma is net force. Substituting the pull alone can omit resistance.'),
  ['newton2','constant-acceleration'],['newton2'],
  E('Vetävä ja vastustava voima','Pull and resistance','4,0 kg:n vaunuun vaikuttaa 14 N eteenpäin ja 6,0 N taaksepäin. Se lähtee levosta.','A 4.0 kg cart experiences 14 N forward and 6.0 N backward, starting from rest.',[
    ('Valitaan eteenpäin positiiviseksi ja lasketaan voimien erotus.','Choose forward positive and calculate net force.',r'F_{\mathrm{kok}}=14-6.0=8.0\,\mathrm N,\quad a=\frac{8.0}{4.0}=2.0\,\mathrm{m/s^2}'),
    ('Jos voimat pysyvät samoina, nopeus muuttuu tasaisesti.','If the forces stay constant, velocity changes uniformly.',r'v(3.0\,\mathrm s)=0+2.0\cdot3.0=6.0\,\mathrm{m/s}')],
    'Kiihtyvyys on 2,0 m/s² ja nopeus 3,0 s:n jälkeen 6,0 m/s eteenpäin.','Acceleration is 2.0 m/s² and velocity after 3.0 s is 6.0 m/s forward.'))

L('newton3',1,'Newton III: voima ja vastavoima','Newton III: action and reaction',
  'Tunnista saman vuorovaikutuksen voimaparit ja selitä, miksi kiihtyvyydet voivat olla eri suuret.',
  'Identify force pairs from one interaction and explain why the accelerations can differ.','22–23',[
  S('Yksi vuorovaikutus, kaksi voimaa','One interaction, two forces',
    'Kun A vaikuttaa B:hen voimalla, B vaikuttaa samanaikaisesti A:han yhtä suurella vastakkaissuuntaisella voimalla. Tämä pätee kosketuksessa ja etävuorovaikutuksessa. Parin voimat syntyvät yhdessä; toinen ei odota toisen vaikutusta. Tunnista pari nimeämällä molemmat kappaleet sekä se, kumpi kohdistaa voiman kumpaan.',
    'When A exerts a force on B, B simultaneously exerts an equal and opposite force on A. This holds for contact and distance interactions. The pair arises together; one force does not wait for the other. Identify both bodies and state who exerts each force on whom.'),
  S('Voimat vaikuttavat eri kappaleisiin','The forces act on different bodies',
    'Voimaparin molempia nuolia ei piirretä saman kappaleen voimakuvioon. Ihmisen seinään kohdistama voima vaikuttaa seinään ja seinän ihmiseen kohdistama voima ihmiseen. Siksi parin voimat eivät estä yksittäisen kappaleen kiihtymistä. Ne kumoutuvat vasta sellaisessa systeemisummassa, joka sisältää molemmat vuorovaikuttavat kappaleet.',
    'Both arrows of a third-law pair do not belong in one body’s diagram. A person’s force on a wall acts on the wall; the wall’s force on the person acts on the person. The pair therefore does not prevent either body accelerating. Cancellation occurs only in a system sum that includes both interacting bodies.'),
  S('Yhtä suuret voimat, eri kiihtyvyydet','Equal forces, different accelerations',
    'Kevyt ja raskas vaunu voivat työntää toisiaan yhtä suurella voimalla, mutta kevyt vaunu kiihtyy enemmän. Newtonin II laki antaa kummallekin oman kiihtyvyyden sen massan perusteella. Myös Maa ja putoava pallo vetävät toisiaan yhtä suurilla voimilla. Maan valtava massa tekee sen kiihtyvyydestä käytännössä hyvin pienen.',
    'A light and heavy cart can exert equal forces on each other while the light cart accelerates more. Newton’s second law gives each its own acceleration using its own mass. Earth and a falling ball also pull each other with equal forces. Earth’s enormous mass makes its acceleration extremely small.'),
  S('Paino ja tukivoima eivät muodosta paria','Weight and normal force are not a pair',
    'Pöydällä olevan kirjan paino ja pöydän tukivoima voivat olla yhtä suuret ja vastakkaiset, mutta ne vaikuttavat samaan kirjaan ja kuuluvat eri vuorovaikutuksiin. Painon vastavoima on kirjan Maahan kohdistama gravitaatiovoima. Tukivoiman vastavoima on kirjan pöytään kohdistama kosketusvoima. Tasapaino ja Newtonin III laki ovat siis eri väitteitä.',
    'The weight of a book and the table’s normal force can be equal and opposite, but they act on the same book and belong to different interactions. The reaction to weight is the book’s gravitational pull on Earth. The reaction to normal force is the book’s contact force on the table. Equilibrium and Newton’s third law are different statements.')],
  [('Alaindeksit','Subscripts','Tässä F_BA tarkoittaa B:n A:han kohdistamaa voimaa. Kerro merkintätapa, koska kirjoissa indeksien järjestys vaihtelee.','Here F_BA means the force B exerts on A. State the convention because subscript order varies between books.'),
   ('Kävely','Walking','Jalka työntää maata taaksepäin ja maa jalkaa eteenpäin. Eteenpäin kiihdyttävä voima kohdistuu kävelijään maasta.','Your foot pushes the ground backward and the ground pushes the foot forward. The force accelerating the walker forward comes from the ground.')],
  ('Voimien yhtä suuri suuruus ei tarkoita yhtä suurta kiihtyvyyttä eikä samaa liike-energiaa. Massat ja alkuarvot vaikuttavat liikkeeseen.','Equal force magnitudes do not imply equal accelerations or kinetic energies. Masses and initial conditions affect the motion.'),
  ['third-law','newton2'],['newton3'],
  E('Eri massaiset vaunut','Carts of different masses','1,0 kg:n ja 2,0 kg:n vaunu työntävät toisiaan 6,0 N:n voimilla. Muut vaakavoimat sivuutetaan.','A 1.0 kg and a 2.0 kg cart push each other with 6.0 N. Other horizontal forces are neglected.',[
    ('Kumpaankin kohdistuu yhtä suuri, mutta vastakkaissuuntainen voima.','Each experiences the same force magnitude in the opposite direction.',r'|a_1|=\frac{6.0}{1.0}=6.0\,\mathrm{m/s^2},\qquad |a_2|=\frac{6.0}{2.0}=3.0\,\mathrm{m/s^2}')],
    'Kevyemmän vaunun kiihtyvyys on kaksinkertainen. Voimaparin suuruudet ovat silti koko ajan yhtä suuret.','The lighter cart has twice the acceleration, while the force magnitudes remain equal.'))

L('friction',2,'Lepokitka ja liukukitka','Static and kinetic friction',
  'Erota todellinen lepokitka sen maksimiarvosta ja ratkaise kitkan suunta kosketuksessa.',
  'Distinguish actual static friction from its limit and determine its direction at the contact.','29–32',[
  S('Kitka on kosketusvuorovaikutus','Friction is a contact interaction',
    'Kitka vastustaa kosketuspintojen suhteellista liukumista tai sen alkamista. Liukukitkassa pinnat liukuvat toistensa suhteen. Lepokitkassa kosketuskohta ei luista, vaikka koko kappale voisi liikkua: vierivän renkaan kosketus voi olla lepokitkaa. Kitkakerroin kuvaa pintaparin ominaisuuksia ja on yksikötön, epänegatiivinen luku.',
    'Friction opposes relative sliding at contacting surfaces or the tendency to begin sliding. Kinetic friction acts during slipping. With static friction the contact does not slip even if the whole body is moving: the contact of a rolling tyre can involve static friction. A friction coefficient describes the surface pair and is dimensionless and nonnegative.'),
  S('Lepokitka mukautuu tarpeeseen','Static friction adjusts to demand',
    'Pienellä vaakavedolla paikallaan pysyvän laatikon lepokitka on vedon suuruinen vastakkaiseen suuntaan. Vetoa kasvatettaessa lepokitka kasvaa vain maksimiinsa μ_0N asti. Todellinen lepokitka voi olla nolla tai mikä tahansa tarvittava arvo rajan alapuolella. Liukuminen alkaa, kun tasapainoon tarvittava kitka ylittää saatavilla olevan maksimin.',
    'For a stationary crate under a small horizontal pull, static friction balances that pull in the opposite direction. As the pull increases, static friction grows only up to μ_0N. Its actual magnitude can be zero or any required value below the limit. Slipping starts when the friction needed for balance exceeds the available maximum.'),
  S('Liukukitkan yksinkertainen malli','A simple kinetic-friction model',
    'Liukuvan kappaleen kitkan suuruutta arvioidaan mallilla F_μ = μN. Liukukitkakerroin on usein lepokitkakerrointa pienempi, joten liikkeelle saaminen voi vaatia suuremman voiman kuin tasainen liu’uttaminen. Malli ei ole yleispätevä kaikissa nopeuksissa, lämpötiloissa tai pintatiloissa. Muuttuva kuormitus muuttaa N:ää ja siten kitkavoimaa.',
    'For a sliding body the approximate magnitude is F_μ = μN. Kinetic friction is often smaller than limiting static friction, so starting motion can need more force than maintaining a steady slide. This model is not universal across all speeds, temperatures or surface conditions. Changing the normal load changes N and therefore friction.'),
  S('Kitka voi kiihdyttää eteenpäin','Friction can accelerate a body forward',
    'Kävellessä jalka pyrkii työntämään maata taaksepäin. Maa kohdistaa jalkaan eteenpäin suuntautuvan lepokitkan. Vetävän auton renkaassa tien kitka voi myös olla eteenpäin; jarrutuksessa se on tavallisesti taaksepäin. Suunta ratkaistaan kosketuspinnan luistosta tai luistopyrkimyksestä, ei pelkästään massakeskipisteen nopeudesta.',
    'During walking your foot tends to push the ground backward. The ground exerts forward static friction on the foot. A driven tyre can also receive forward road friction, while braking generally requires backward friction. Determine direction from slipping or the tendency to slip at the contact, not just from centre-of-mass velocity.'),
  S('Kitka ja energia','Friction and energy',
    'Liukukitka muuntaa mekaanista energiaa kappaleen ja pinnan sisäenergiaksi. Energia ei häviä, vaikka liike hidastuu. Ideaalisessa vierimisessä ilman luistoa lepokitkaa ei kuitenkaan pidä automaattisesti käsitellä häviötyönä −μNs: kaava on liukuvan kosketuksen malli. Todellinen vierintävastus on erillinen ilmiö, jota voidaan mallintaa vastusvoimana.',
    'Sliding friction converts mechanical energy into internal energy of the body and surface. Energy is not destroyed when motion slows. In ideal rolling without slip, do not automatically assign static friction a dissipative work −μNs: that is a sliding-contact model. Real rolling resistance is a separate effect that can be modelled as a resistance force.')],
  [('Sama veto, kaksi tilannetta','Same pull, two situations','Voima voi olla liian pieni liikkeelle lähtöön mutta riittää jo liukuvan kappaleen kiihdyttämiseen, jos se ylittää liukukitkan.','A pull can be too small to start a stationary body but large enough to accelerate an already sliding one if it exceeds kinetic friction.'),
   ('Tukivoima ensin','Normal force first','Laske tukivoima ennen kitkaa. Vinon vedon pystysuora komponentti muuttaa sitä ja samalla kitkarajaa.','Calculate normal force before friction. The vertical component of an angled pull alters it and changes the friction limit.')],
  ('Paikallaan oleminen ei tarkoita nollakitkaa. Älä myöskään aseta lepokitkaa aina maksimiarvoonsa μ_0N.','Being at rest does not imply zero friction. Do not set static friction equal to μ_0N in every situation.'),
  ['static-friction','sliding-friction'],['friction','friction-direction'],
  E('Veto lepokitkarajan alapuolella','A pull below the static-friction limit','Tukivoima on 100 N, μ_0 = 0,50 ja μ = 0,30. Laatikkoon kohdistuu 40 N:n vaakaveto.','Normal force is 100 N, μ_0 = 0.50 and μ = 0.30. A 40 N horizontal pull is applied.',[
    ('Lepokitka pystyy tasapainottamaan 40 N:n vedon, jos laatikko on aluksi levossa.','Static friction can balance the 40 N pull if the crate is initially at rest.',r'F_{\mu0,\max}=0.50\cdot100=50\,\mathrm N,\qquad F_{\mu0}=40\,\mathrm N'),
    ('Jos laatikko jo liukuu eteenpäin, käytetään liukukitkaa.','If the crate is already sliding forward, use kinetic friction.',r'F_\mu=0.30\cdot100=30\,\mathrm N,\qquad F_{\mathrm{kok}}=40-30=10\,\mathrm N')],
    'Levossa oleva laatikko pysyy levossa. Jo liukuva laatikko kiihtyy tässä mallissa eteenpäin.','The stationary crate remains at rest. The already sliding crate accelerates forward in this model.'))

L('inclines',2,'Kalteva taso ja voimien komponentit','Inclined planes and force components',
  'Käännä koordinaatisto tason suuntaan ja ratkaise painon, tukivoiman ja kitkan yhteisvaikutus.',
  'Align coordinates with the plane and combine weight, normal force and friction.','8–9, 24–25, 32–34',[
  S('Akselit valitaan ilmiön mukaan','Choose axes to suit the situation',
    'Kaltevan tason liike yksinkertaistuu, kun x-akseli on tason suuntainen ja y-akseli sitä vastaan kohtisuora. Painovoima pysyy silti pystysuoraan alaspäin. Sen komponentit ovat tason suunnassa mg sin α ja kohtisuoraan tasoon päin mg cos α, kun α on rinteen kulma vaakatasosta. Tukivoima osoittaa tasosta ulospäin.',
    'Choose x along the plane and y perpendicular to it. Weight still points vertically downward. Its component along the slope is mg sin α and its component into the plane mg cos α when α is the incline angle above horizontal. The normal force points outward from the plane.'),
  S('Kohtisuora yhtälö ratkaisee tukivoiman','The perpendicular equation gives normal force',
    'Jos kappale pysyy tasoa vasten eikä muita kohtisuoria voimia ole, kohtisuora kiihtyvyys on nolla. Silloin N = mg cos α. Tämä ei tarkoita, että painovoima olisi kokonaan kumoutunut: tason suuntainen painon komponentti jää jäljelle. Jos köysi vetää irti tasosta tai pinta on kaareva, sama tukivoimakaava ei välttämättä päde.',
    'When the body remains against a straight plane with no other perpendicular forces, perpendicular acceleration is zero and N = mg cos α. This does not cancel all of gravity: a component remains along the slope. An upward-angled rope or a curved surface can invalidate that particular normal-force expression.'),
  S('Lepotilanne ja liukuminen','Rest versus sliding',
    'Levossa tarvittava lepokitka on yksinkertaisessa tilanteessa mg sin α ylämäkeen. Lepo on mahdollinen vain, jos tämä ei ylitä μ_0N:ää. Alas liukuessa liukukitka osoittaa ylämäkeen ja vähennetään alamäkeen vetävästä komponentista. Ylös liukuessa kitka osoittaa alamäkeen, joten sekä painon tason suuntainen komponentti että kitka hidastavat nousua.',
    'At rest, the required static friction in the simple case is mg sin α uphill. Rest is possible only if this does not exceed μ_0N. While sliding down, kinetic friction points uphill and subtracts from the downhill gravity component. While sliding up, friction points downhill, so both it and the gravity component oppose the ascent.'),
  S('Voimista liikkeeseen','From forces to motion',
    'Alamäkeen liukuvan kappaleen yksinkertainen liikeyhtälö on mg sin α − μmg cos α = ma. Massa supistuu ja saadaan a = g(sin α − μ cos α). Tämä koskee vain kuvattua liikesuuntaa ja vakioparametreja. Liikkeen suunnan vaihtuessa kitkankin suunta on arvioitava uudelleen. Kiihtyvyyden laskun jälkeen voidaan käyttää liikkeen alkuarvoja.',
    'For a body sliding downhill, the simple equation is mg sin α − μmg cos α = ma. Mass cancels, giving a = g(sin α − μ cos α). This assumes that direction of sliding and fixed model parameters. After a reversal, reassess friction’s direction. Once acceleration is known, combine it with the motion’s initial conditions.')],
  [('Paino ei kallistu','Weight stays vertical','Akselin kiertäminen ei muuta todellisen painovoiman suuntaa. Vain painon komponenttien esitystapa vaihtuu.','Rotating coordinates does not rotate the actual gravitational force. Only its component description changes.'),
   ('Liikkeellelähtöraja','Threshold of slipping','Yksinkertaisella levossa olevalla kappaleella ehto mg sin α ≤ μ_0mg cos α voidaan kirjoittaa tan α ≤ μ_0.','For a simple resting block, mg sin α ≤ μ_0mg cos α is equivalent to tan α ≤ μ_0.')],
  ('Piirrä paino tai sen komponentit laskettaviksi voimiksi, älä molempia yhtä aikaa. Kitkan suunta riippuu liukumisesta.','Use either weight or its component replacement in the force sum, not both. Friction’s direction depends on slipping.'),
  ['components','incline','sliding-friction','static-friction'],['incline'],
  E('Alamäen kiihtyvyys','Downhill acceleration','Kappale liukuu alas 30,0° rinnettä. Liukukitkakerroin on 0,20 ja ilmanvastus sivuutetaan.','A body slides down a 30.0° incline with kinetic-friction coefficient 0.20; air drag is neglected.',[
    ('Valitaan alamäki positiiviseksi ja ratkaistaan tukivoima kohtisuorasta yhtälöstä.','Choose downhill positive and find normal force from the perpendicular equation.',r'N=mg\cos30.0^\circ'),
    ('Sijoitetaan kitka tason suuntaiseen Newtonin II lakiin.','Substitute friction into Newton’s second law along the plane.',r'a=g(\sin30.0^\circ-0.20\cos30.0^\circ)\approx3.21\,\mathrm{m/s^2}')],
    'Kiihtyvyys on noin 3,21 m/s² alamäkeen, niin kauan kuin liukuminen ja mallin oletukset pysyvät samoina.','Acceleration is about 3.21 m/s² downhill while the slipping direction and model assumptions remain unchanged.'))

L('drag',2,'Väliaineen vastus ja rajanopeus','Fluid drag and terminal speed',
  'Selitä nopeuden, otsapinta-alan, muodon ja tiheyden vaikutus vastukseen.',
  'Explain how speed, frontal area, shape and fluid density affect drag.','34–36',[
  S('Vastus riippuu liikkeestä väliaineeseen nähden','Drag depends on motion relative to the fluid',
    'Ilma tai vesi kohdistaa liikkuvaan kappaleeseen vastusvoiman. Se vastustaa kappaleen liikettä suhteessa väliaineeseen. Tuuli voi siksi muuttaa vastusta, vaikka nopeus maan suhteen pysyy samana. Nesteen tai kaasun virtaus, pyörteet ja kappaleen pintavuorovaikutukset tekevät vastuksesta monimutkaisen ilmiön, jonka mallia testataan kokeellisesti.',
    'Air or water exerts drag on a moving body. It opposes motion relative to the fluid. Wind can therefore alter drag even at unchanged ground speed. Flow, vortices and interactions at the body surface make drag a complex effect whose model must be tested experimentally.'),
  S('Mitä neliöllinen malli kertoo','What the quadratic model predicts',
    'Oppikirjan malli sisältää väliaineen tiheyden ρ, otsapinta-alan A, muotoa kuvaavan kertoimen c_v sekä suhteellisen vauhdin neliön. Vauhdin kaksinkertaistaminen nelinkertaistaa vastuksen vain, jos muut tekijät pysyvät vakioina ja malli pätee. Virtaviivaisuus pienentää vastuskerrointa. Pienillä nopeuksilla tai erilaisissa virtausoloissa tarvitaan joskus toinen malli.',
    'The textbook model contains fluid density ρ, frontal area A, shape coefficient c_v and squared relative speed. Doubling speed quadruples drag only when other factors stay constant and the model applies. Streamlining can reduce the drag coefficient. Low speeds or different flow regimes can require a different model.'),
  S('Rajanopeus syntyy voimien tasapainosta','Terminal speed comes from force balance',
    'Levosta putoavan kappaleen ilmanvastus on aluksi pieni. Vauhdin kasvaessa vastus kasvaa ja kokonaisvoima pienenee. Lopulta vastus ja paino voivat tasapainottua: kiihtyvyys on nolla mutta nopeus ei. Näin syntyy rajanopeus. Tässä yksinkertaistuksessa noste sivuutetaan; vedessä tai kaasupallossa sitä ei aina voi jättää pois.',
    'A body released from rest initially has little drag. As speed increases, drag grows and net force decreases. Eventually drag can balance weight: acceleration becomes zero while velocity remains nonzero. That is terminal speed. This simple model neglects buoyancy, which cannot always be ignored in water or for a balloon.'),
  S('Laskuvarjon avautuminen on muutosvaihe','Opening a parachute creates a transient',
    'Varjon avautuminen kasvattaa otsapinta-alaa ja muuttaa muotokerrointa. Heti avautumisen jälkeen vastus voi olla painoa suurempi. Hyppääjä liikkuu yhä alaspäin, mutta kiihtyvyys on ylöspäin ja vauhti pienenee. Uusi pienempi rajanopeus saavutetaan vähitellen: vanhaa ja uutta tasapainoa ei saa sekoittaa avautumishetken voimakuvioon.',
    'Opening the canopy increases frontal area and changes the drag coefficient. Immediately afterwards drag may exceed weight. The jumper is still moving down, but acceleration is upward and speed decreases. A new lower terminal speed is approached gradually: neither the old nor the new balance describes every instant during deployment.')],
  [('Neliöllinen riippuvuus','Quadratic dependence','Samoissa oloissa kolminkertainen vauhti antaa yhdeksänkertaisen vastuksen neliöllisen mallin mukaan.','Under otherwise identical conditions, tripling speed gives nine times the drag in the quadratic model.'),
   ('Tehon tarve','Power demand','Tasaisella vauhdilla vastusta vastaan tarvittava teho on F_iv. Neliöllisen vastuksen hallitessa teho kasvaa likimäärin vauhdin kolmanteen potenssiin.','At steady speed the power needed against drag is F_iv. When quadratic drag dominates, required power grows approximately as speed cubed.')],
  ('Rajanopeus ei tarkoita voimien puuttumista. Se tarkoittaa niiden nollasummaa, eikä sitä saavuteta heti varjon avautuessa.','Terminal speed does not mean no forces. It means zero resultant, and a new terminal speed is not reached instantly when the canopy opens.'),
  ['drag','terminal','weight'],['drag'],
  E('Rajanopeudella paino tasapainottuu','Weight balances drag at terminal speed','Hyppääjän ja varjon yhteismassa on 80,0 kg. Putoaminen on asettunut tasaiseksi.','A jumper and canopy have total mass 80.0 kg and have reached steady vertical descent.',[
    ('Tasainen nopeus tarkoittaa nollakiihtyvyyttä. Noste sivuutetaan tässä ilmassa.','Constant velocity means zero acceleration. Buoyancy is neglected here in air.',r'F_i=G=mg=80.0\cdot9.81\,\mathrm N=784.8\,\mathrm N')],
    'Ilmanvastus on noin 785 N ylöspäin. Hyppääjä jatkaa silti liikkumista alaspäin.','Air drag is about 785 N upward, while the jumper continues moving downward.'))

L('buoyancy',2,'Noste ja kelluminen','Buoyancy and floating',
  'Yhdistä nesteen paine-ero syrjäytettyyn tilavuuteen ja kellumisen voimatasapainoon.',
  'Connect fluid pressure differences with displaced volume and floating equilibrium.','37–39',[
  S('Paine kasvaa syvyyden mukana','Pressure increases with depth',
    'Levossa olevassa nesteessä paine on samalla syvyydellä kaikkiin suuntiin sama, mutta syvemmällä suurempi. Upotetun kappaleen alapintaan kohdistuva painevoima on siksi yläpinnan voimaa suurempi. Sivujen vaakasuuntaiset vaikutukset kumoutuvat symmetrisessä tilanteessa. Painevoimien summana syntyy ylöspäin suuntautuva noste.',
    'In a fluid at rest, pressure at a point acts equally in all directions, while pressure is greater deeper down. An immersed object therefore receives more upward pressure force at its bottom than downward force at its top. Horizontal side contributions cancel in the symmetric case. Their net result is upward buoyancy.'),
  S('Arkhimedeen laki ja suureiden merkitys','Archimedes’ principle and its quantities',
    'Noste on syrjäytetyn nesteen tai kaasun painon suuruinen. Kaavassa ρ on väliaineen tiheys, ei kappaleen materiaalin tiheys. V on syrjäytetty tilavuus: kokonaan upoksissa koko ulkoinen tilavuus, osittain kelluvalla kappaleella vain vedenalainen osa. Sama upotettu tilavuus samassa väliaineessa antaa saman nosteen eri materiaaleille.',
    'Buoyancy equals the weight of displaced liquid or gas. In the formula, ρ is fluid density, not the object material’s density. V is displaced volume: the full external volume when submerged, but only the submerged part when partly floating. Equal submerged volumes in the same fluid give equal buoyancy even for different object materials.'),
  S('Kellumisen ehto ja keskitiheys','Floating balance and average density',
    'Levossa kelluessa noste ja paino ovat yhtä suuret, kun muita pystysuoria voimia ei ole. Kevyempi kappale uppoaa vain niin syvälle, että syrjäytetyn veden paino vastaa sen omaa painoa. Ontto metallivene voi kellua, koska veneen ja sen sisään sulkeutuvan ilman yhteinen keskitiheys on veden tiheyttä pienempi. Kokonaan upotetun neutraalin kappaleen keskitiheys vastaa väliaineen tiheyttä.',
    'For floating rest with no other vertical forces, buoyancy equals weight. A lighter body submerges only enough to displace water of equal weight. A hollow metal boat can float because its overall average density, including enclosed air, is below water density. A fully submerged neutrally buoyant body has the same average density as the fluid.'),
  S('Näennäinen keveneminen ei muuta painoa','Apparent lightening does not change weight',
    'Veteen laskettu riippuva kappale vaatii pienemmän kannatusvoiman, koska noste auttaa kannattelemaan sitä. Massa ja painovoima G eivät muutu. Levossa ylöspäin vaikuttavat jännitys T ja noste N_noste yhdessä tasapainottavat G:n. Jos kappale on liikkeessä, myös vastusvoima ja kiihtyvyys voivat kuulua yhtälöön.',
    'A suspended object lowered into water needs less supporting force because buoyancy helps support it. Its mass and weight G do not change. At rest, upward tension T plus buoyancy N_noste balance G. During motion, drag and acceleration may also belong in the equation.'),
  S('Sama N-kirjain kahdessa merkityksessä','The letter N has two meanings in the slides',
    'Diat käyttävät tunnusta N sekä pinnan tukivoimalle että nosteelle. Niiden merkitys määritellään jokaisessa tilanteessa. Tässä aiheessa N tarkoittaa nostetta. Jos samassa kuvassa on myös kosketuksen tukivoima, noste erotetaan tunnuksella N_noste. Voiman yksikkö N eli newton on vielä erillinen yksikkömerkintä.',
    'The slides use N for both normal force and buoyancy. Define its meaning in each situation. In this topic N means buoyancy. When a diagram also needs a contact normal force, buoyancy is labelled N_noste for clarity. The unit N, meaning newton, is a separate use of the same letter.')],
  [('Neste ja kaasu','Liquids and gases','Arkhimedeen laki toimii myös kaasussa. Ilmapallon noste riippuu syrjäytetyn ilman tilavuudesta ja ilman tiheydestä.','Archimedes’ principle also applies in gases. A balloon’s buoyancy depends on displaced air volume and air density.'),
   ('Pinnan alla oleva osuus','Submerged fraction','Vapaasti kelluvan kappaleen vedenalainen tilavuus määräytyy ehdosta ρ_neste V_alla g = mg. Täyttä tilavuutta ei sijoiteta automaattisesti.','A freely floating body’s submerged volume follows ρ_fluid V_submerged g = mg. Do not automatically substitute the full volume.')],
  ('Nosteen kaava käyttää väliaineen tiheyttä ja syrjäytettyä tilavuutta. Kiven paino ei pienene vedessä.','The buoyancy formula uses fluid density and displaced volume. A stone’s weight does not decrease in water.'),
  ['buoyancy','buoyancy-pressure','weight'],['buoyancy'],
  E('Vaa’an lukema vedessä','A spring-scale reading in water','0,500 kg:n kappaleen upotettu tilavuus on 0,000200 m³. Se riippuu levossa vedessä, jonka tiheys on 1000 kg/m³.','A 0.500 kg object displaces 0.000200 m³ while suspended at rest in water of density 1000 kg/m³.',[
    ('Lasketaan paino ja noste erillisinä voimina.','Calculate weight and buoyancy as separate forces.',r'G=4.905\,\mathrm N,\qquad N=1000\cdot9.81\cdot0.000200=1.962\,\mathrm N'),
    ('Jännitys täydentää ylöspäin vaikuttavan kannatuksen.','Tension supplies the remaining upward support.',r'T+N-G=0\quad\Rightarrow\quad T=2.943\,\mathrm N')],
    'Jousivaa’an lukema on noin 2,94 N. Kappaleen paino on edelleen noin 4,91 N.','The spring scale reads about 2.94 N. The object’s weight remains about 4.91 N.'))

L('work',3,'Voiman tekemä työ ja kuvaajan pinta-ala','Work by a force and graph area',
  'Yhdistä voiman suunta, siirtymä ja energiansiirto sekä tulkitse muuttuvan voiman kuvaajaa.',
  'Connect force direction, displacement and energy transfer, and interpret a varying-force graph.','41–43',[
  S('Työ on energiansiirron tapa','Work is a way of transferring energy',
    'Fysikaalista työtä tehdään, kun voiman vaikutuspiste siirtyy ja voimalla on siirtymän suuntainen komponentti. Pelkkä voiman suuruus tai suuri ponnistelu ei vielä kerro työn määrää. Paikallaan kannateltuun laatikkoon kohdistuu voima, mutta laatikon siirtymä on nolla. Ihmisen elimistö voi silti kuluttaa energiaa: kappaleeseen tehty mekaaninen työ ja ihmisen energiankulutus eivät ole sama suure.',
    'Mechanical work is transferred when a force’s point of application moves with a component along the force. Force magnitude or a feeling of effort alone does not determine work. A stationary supported crate experiences a force but has no displacement. A person’s body may still consume energy: mechanical work on the crate and metabolic energy use are different quantities.'),
  S('Kulma määrää työn etumerkin','The angle determines the sign of work',
    'Siirtymän suuntainen voima tekee positiivista työtä, vastakkainen negatiivista ja kohtisuora nollatyötä. Yleinen vakiovoiman kaava käyttää voiman ja siirtymän välistä kulmaa. Työ on skalaari eikä sillä ole omaa avaruussuuntaa, mutta sen etumerkki kertoo kyseisen voiman energiansiirron vaikutuksesta. Valitse sama siirtymä kaikille samaan kappaleeseen vaikuttaville voimille.',
    'A force along displacement does positive work, an opposing force negative work and a perpendicular force zero work. The constant-force formula uses the angle between force and displacement. Work is a scalar with no spatial direction, but its sign describes the energy-transfer effect of that force. Use the same displacement when summing work by forces on one body.'),
  S('Muuttuvan voiman työ','Work by a varying force',
    'Jos voima ei pysy vakiona, yhden hetkellisen voima-arvon kertominen koko matkalla ei riitä. Voima–paikka-kuvaajassa käytetään siirtymän suuntaista komponenttia ja etumerkillistä pinta-alaa. Suorakulmio, kolmio ja puolisuunnikas voidaan laskea geometrisesti; yleinen käyrä graafisella integroinnilla. Akselit N ja m antavat pinta-alan yksiköksi joulen.',
    'If force changes, multiplying one instantaneous force value by the entire distance is insufficient. A force–position graph uses the component along displacement and signed area. Rectangles, triangles and trapezia can be evaluated geometrically; a general curve can be integrated graphically. Axes measured in N and m give an area measured in joules.'),
  S('Yksittäinen työ ja nettotyö','Individual work and net work',
    'Tasaisella nopeudella vedettävässä laatikossa vetävä voima voi tehdä positiivista työtä ja kitka yhtä suuren negatiivisen työn. Nettotyö on silloin nolla, vaikka energiaa siirtyy vetäjästä pintojen sisäenergiaksi. Nettotyö liittyy liike-energian muutokseen. Painovoiman työn voi käsitellä joko työnä tai potentiaalienergian muutoksena, mutta ei molempina samaan taseeseen.',
    'For a crate pulled at constant velocity, the pull can do positive work while friction does equal negative work. Net work is then zero although energy passes from the pulling source to internal energy of the surfaces. Net work determines the kinetic-energy change. Represent gravity either through its work or through potential-energy change, without counting both in the same balance.')],
  [('Yksikkö','Unit','1 J = 1 N·m. Joule on energian ja työn yksikkö. Newton ja joule eivät tarkoita samaa asiaa.','1 J = 1 N·m. Joule measures energy and work. Newton and joule are different quantities.'),
   ('Kantaminen','Carrying','Vaakasuoraan tasaisella korkeudella kannettaessa ylöspäin suuntautuva kannatusvoima on kohtisuorassa laatikon siirtymään nähden. Sen työ on siinä mallissa nolla.','During level horizontal carrying, the upward support force is perpendicular to the crate’s displacement. Its work is zero in that model.')],
  ('Voima–aika-kuvaajan pinta-ala ei ole työ vaan impulssi. Työn pinta-alassa vaaka-akseli on paikka tai siirtymä.','An F–t area is impulse, not work. A work-area graph has position or displacement on the horizontal axis.'),
  ['work','work-kinetic'],['work','work-area'],
  E('Vinon vedon työ','Work by an angled pull','Laatikko siirtyy vaakasuoraan 4,0 m. Vetovoima on 50 N ja sen kulma siirtymään on 60°.','A crate moves 4.0 m horizontally under a 50 N pull at 60° to the displacement.',[
    ('Vain siirtymän suuntainen komponentti tekee työtä.','Only the component along displacement does work.',r'F_x=50\cos60^\circ\,\mathrm N=25\,\mathrm N'),
    ('Kerrotaan tämä komponentti siirtymällä.','Multiply that component by displacement.',r'W=F_x\Delta x=25\cdot4.0\,\mathrm J=100\,\mathrm J')],
    'Vedon tekemä työ on +100 J. Tämä ei yksin kerro nettotyötä, jos mukana on myös kitkaa.','The pull does +100 J of work. This alone does not determine net work if friction also acts.'))

L('power',3,'Teho ja energiansiirron nopeus','Power and the rate of energy transfer',
  'Erota tehty työ sen tekemisen nopeudesta ja yhdistä teho voimaan sekä vauhtiin.',
  'Distinguish work from its rate and connect power with force and speed.','41–43; diojen täydennys / slide-led extension',[
  S('Sama työ eri ajassa','The same work in different times',
    'Teho kertoo, kuinka nopeasti energiaa siirtyy. Saman kuorman nostaminen samaan korkeuteen vaatii ideaalisti saman työn, mutta nopeampi nosto tarvitsee suuremman keskimääräisen tehon. Keskiteho P_k saadaan jakamalla tarkastellun voiman tekemä työ vaikutusajalla. Hetkellinen teho voi vaihdella, vaikka keskiteho olisi sama kahdessa suorituksessa.',
    'Power measures how quickly energy is transferred. Ideally, lifting the same load through the same height requires the same work, but a faster lift needs greater average power. Average power P_k divides work by elapsed time. Instantaneous power can vary even when two operations have the same average power.'),
  S('Hetkellinen teho liikkuvassa kappaleessa','Instantaneous power for a moving body',
    'Kun voima ja nopeus ovat samansuuntaiset, hetkellinen teho on niiden suuruuksien tulo Fv. Yleisessä tilanteessa mukana on kulman kosini tai nopeuden suuntainen voiman komponentti. Jarruttava voima tekee negatiivista mekaanista tehoa kappaleeseen. Samalla laitteen tai jarrujen sisäenergia voi kasvaa.',
    'With parallel force and velocity, instantaneous power is the product Fv. In general include the angle cosine or use the force component along velocity. A braking force delivers negative mechanical power to the moving body. Meanwhile the internal energy of the brake or surroundings can increase.'),
  S('W-kirjaimen kaksi käyttötapaa','Two uses of the letter W',
    'Työn tunnus on W ja yksikkö joule J. Tehon yksikkö on watti W. Yksikkö 1 W tarkoittaa 1 J/s, joten 1 kW on 1000 J/s. Kilowattitunti on sen sijaan energiaa: 1 kWh = 3,6 MJ. Tarkista, onko tehtävässä annettu energia vai teho ennen aikojen tai hyötysuhteiden käsittelyä.',
    'Work has symbol W and unit joule J. Power has unit watt W. One watt is one joule per second, so 1 kW means 1000 J/s. A kilowatt-hour instead measures energy: 1 kWh = 3.6 MJ. Check whether a stated quantity is energy or power before handling durations or efficiency.'),
  S('Hyötyteho ja vastusvoimat','Useful power and resistance',
    'Moottorin ottama teho ei aina ole sama kuin kuorman saama hyötyteho. Osa energiasta lämpenee laitteessa tai siirtyy muihin tarkoituksiin. Hyötysuhde on FY3:sta tuttu hyöty- ja ottoenergian suhde. Tasaisessa liikkeessä vetävän voiman teho voi kulua kokonaan vastuksia vastaan ilman liike-energian kasvua. Pelkkä liike-energian pysyminen vakiona ei tarkoita nollatehoa moottorille.',
    'A motor’s input power need not equal useful power delivered to the load. Some energy heats the device or serves other outputs. Efficiency is the useful-output to input-energy ratio introduced in FY3. At constant velocity all pulling power may oppose resistance without increasing kinetic energy. Constant kinetic energy does not imply zero motor power.')],
  [('Ajallinen keskiarvo','Time average','Keskiteho kuvaa koko aikaväliä. Huipputehoa ei voi kertoa koko ajalla, jos teho vaihtelee.','Average power describes the entire interval. Peak power cannot be multiplied by the whole duration when power varies.'),
   ('Nosto','Lifting','Tasaisella pystynopeudella ideaalinen nostovoima on mg. Tällöin hyötyteho on mgv, kun köysi ja liike ovat yhdensuuntaiset.','At steady vertical velocity an ideal lifting force is mg. Useful power is then mgv when the rope and motion are aligned.')],
  ('Älä sekoita W:tä työn tunnuksena ja W:tä watin yksikkönä. Tarkista aina suureen nimi ja yksikkö.','Do not confuse W as the symbol for work with W as the watt unit. Check the quantity name and unit.'),
  ['average-power','instant-power'],['power'],
  E('Sama nostotyö, kaksi tehoa','The same lifting work, two powers','20,0 kg:n kuorma nostetaan 3,00 m tasaisella nopeudella. Ensimmäinen nosto kestää 5,00 s ja toinen 10,0 s.','A 20.0 kg load is raised 3.00 m at steady speed, first in 5.00 s and then in 10.0 s.',[
    ('Molemmissa nostoissa kuorman potentiaalienergia kasvaa saman verran.','Both lifts give the load the same potential-energy increase.',r'W=mgh=20.0\cdot9.81\cdot3.00=588.6\,\mathrm J'),
    ('Aika muuttaa tarvittavaa keskimääräistä hyötytehoa.','Duration changes the average useful power required.',r'P_{k,1}=117.72\,\mathrm W,\qquad P_{k,2}=58.86\,\mathrm W')],
    'Hyötytehot ovat noin 118 W ja 58,9 W. Moottorin ottoteho olisi häviöiden vuoksi suurempi.','Useful powers are about 118 W and 58.9 W. Losses would make the motor’s input power larger.'))

L('kinetic',3,'Liike-energia ja työ–energiaperiaate','Kinetic energy and the work–energy theorem',
  'Yhdistä nettotyö liike-energian muutokseen ja tulkitse nopeuden neliöllistä vaikutusta.',
  'Connect net work to kinetic-energy change and interpret the squared-speed dependence.','42–44, 49–51',[
  S('Liike-energia kuvaa vauhtiin liittyvää energiavarastoa','Kinetic energy describes an energy store of motion',
    'Kappaleen liike-energia riippuu sen massasta ja vauhdista valitussa koordinaatistossa. Se on skalaari ja epänegatiivinen. Sama kappale samalla vauhdilla vastakkaiseen suuntaan liikkuessaan omaa saman liike-energian. Liikemäärää tarvitaan myöhemmin kertomaan myös liikkeen suunnasta. Lepo ja liike ovat suhteellisia, joten myös liike-energia riippuu vertailukoordinaatistosta.',
    'Kinetic energy depends on mass and speed in the chosen frame. It is a nonnegative scalar. Reversing an object’s direction without changing its speed leaves its kinetic energy unchanged. Momentum will later provide a directional description. Because motion is relative, kinetic energy also depends on the reference frame.'),
  S('Neliöllinen nopeusriippuvuus','The squared-speed dependence',
    'Massan kaksinkertaistaminen kaksinkertaistaa liike-energian, mutta vauhdin kaksinkertaistaminen nelinkertaistaa sen. Tästä seuraa tärkeä yhteys jarrutusmatkaan: jos vastustava voima pysyy samana, nelinkertainen poistettava energia tarvitsee nelinkertaisen matkan. Ajoneuvon nopeuden kasvu on siksi energian kannalta suurempi muutos kuin pelkkä nopeuskertoimen kasvu antaisi ymmärtää.',
    'Doubling mass doubles kinetic energy, while doubling speed quadruples it. This matters for braking: at the same opposing force, four times the energy requires four times the distance to remove. Increasing vehicle speed therefore changes the energy budget more strongly than a simple comparison of speed factors might suggest.'),
  S('Nettotyö määrää muutoksen','Net work determines the change',
    'Kun summataan kaikkien kappaleeseen vaikuttavien voimien työt, saadaan liike-energian muutos. Positiivinen nettotyö kasvattaa vauhtia ja negatiivinen pienentää sitä. Nollanettotyö tarkoittaa samaa alku- ja loppuvauhtia, vaikka liikkeen suunta voisi muuttua. Yksittäisen voiman työ voi silti olla positiivinen tai negatiivinen samalla välillä.',
    'Adding the work done by all forces on the body gives the kinetic-energy change. Positive net work increases speed and negative net work decreases it. Zero net work means equal initial and final speeds even if direction changes. Work by an individual force may still be positive or negative during that interval.'),
  S('Kokeellinen yhteys ja kaavan alkuperä','Experimental connection and the formula’s source',
    'Oppikirjassa liike-energian riippuvuutta tutkitaan pudotuskorkeuden ja loppunopeuden avulla. Kun vastukset sivuutetaan, korkeuden antama energia mgh muuttuu liike-energiaksi ja korkeus on verrannollinen v²:een. v²:n käyttö vaaka-akselina voi suoristaa riippuvuuden. Täsmällinen E_k = ½mv² täydentää diojen liike-energiamerkintää oppikirjan perusteella.',
    'The textbook connects kinetic energy with drop height and final speed. Neglecting losses, the energy mgh supplied by height becomes kinetic energy and height is proportional to v². Plotting against v² can linearise the relationship. The explicit E_k = ½mv² expression supplements the slides’ kinetic-energy notation from the textbook.')],
  [('Suunnanvaihto','A reversal','Sama vauhti ennen ja jälkeen antaa ΔE_k = 0. Nopeusvektori ja liikemäärä voivat silti muuttua paljon.','Equal before-and-after speed gives ΔE_k = 0. Velocity and momentum can nevertheless change substantially.'),
   ('Kokonaisvoiman työ','Work of the net force','Työ–energiaperiaatteen W ei automaattisesti ole moottorin työ. Laske mukaan myös esimerkiksi kitkan ja painovoiman työt.','W in the work–energy theorem is not automatically motor work. Include friction, gravity and other contributing work as appropriate.')],
  ('Liike-energian kaavassa nopeus kerrotaan itsellään. Älä korvaa v²:tä nopeuden muutoksella tai unohda kerrointa ½.','Square the speed in the kinetic-energy expression. Do not replace v² with a velocity change or omit the factor ½.'),
  ['kinetic','work-kinetic'],['kinetic'],
  E('Jarruttavan voiman nettotyö','Net work during braking','1000 kg:n auto hidastuu vauhdista 20,0 m/s vauhtiin 10,0 m/s.','A 1000 kg car slows from 20.0 m/s to 10.0 m/s.',[
    ('Lasketaan liike-energiat samassa vertailukoordinaatistossa.','Find both kinetic energies in the same frame.',r'E_{k,a}=200\,\mathrm{kJ},\qquad E_{k,l}=50.0\,\mathrm{kJ}'),
    ('Nettotyö on loppuenergia miinus alkuenergia.','Net work is final energy minus initial energy.',r'W=50.0-200=-150\,\mathrm{kJ}')],
    'Autoon tehty nettotyö on −150 kJ. Energiaa siirtyy muun muassa jarrujen ja ympäristön sisäenergiaksi.','Net work on the car is −150 kJ. Energy is transferred into internal energy of the brakes and surroundings, among other pathways.'))

L('potential',3,'Potentiaalienergia ja nollataso','Potential energy and the zero level',
  'Valitse energian vertailutaso ja erottele nostavan voiman työ painovoiman työstä.',
  'Choose an energy reference level and distinguish lifting work from gravity’s work.','44–46',[
  S('Energia kuuluu vuorovaikutuksen asetelmaan','Energy belongs to the interaction arrangement',
    'Gravitaatiopotentiaalienergia kuvaa Maan ja kappaleen vuorovaikutuksen asetelmaa. Lähellä Maan pintaa korkeammalla oleva kappale voi pudotessaan luovuttaa enemmän energiaa kuin alempana oleva. Lauseke mgh käyttää likimäärin vakiona pysyvää g:tä. Hyvin suurilla korkeuseroilla painovoiman muuttuminen on huomioitava toisella mallilla.',
    'Gravitational potential energy describes the arrangement of Earth and an object in their interaction. Near Earth’s surface a higher object can release more energy when falling than a lower one. The expression mgh assumes approximately constant g. Very large height differences require a model accounting for gravity changing with distance.'),
  S('Nollataso valitaan tarkoituksenmukaisesti','Choose a useful zero level',
    'Voit valita nollatasoksi lattian, pöydän tai radan alimman pisteen. Valinta muuttaa yksittäisiä potentiaalienergian arvoja mutta ei kahden tilan energiaeroa. Nollatason alapuolella h ja E_p voivat olla negatiivisia ilman ristiriitaa. Ilmoita valinta ratkaisussa ja käytä samaa tasoa sekä alku- että lopputilalle.',
    'The floor, a table or a track’s lowest point can be chosen as zero. That choice changes individual potential-energy values but not the energy difference between two states. Below the selected level, h and E_p may be negative without contradiction. State the choice and use the same reference for initial and final states.'),
  S('Painovoiman työ ja ulkoinen nostotyö','Gravitational work and external lifting work',
    'Nostossa potentiaalienergia kasvaa ja painovoima tekee negatiivista työtä. Tasaisella nopeudella ilman häviöitä nostavan voiman positiivinen työ vastaa potentiaalienergian lisäystä. Nettotyö on silti nolla, koska liike-energia ei muutu. Jos nostossa myös kiihdytetään tai esiintyy vastuksia, nostava työ voi olla suurempi kuin pelkkä mgΔh.',
    'During lifting, potential energy increases while gravity does negative work. For steady-speed lifting without losses, the positive work of the lifting force equals the potential-energy increase. Net work is still zero because kinetic energy does not change. Acceleration or losses can make required lifting work greater than mgΔh alone.'),
  S('Konservatiivinen painovoima','Gravity as a conservative force',
    'Painovoiman tekemä työ riippuu alku- ja loppukorkeudesta, ei niiden välisestä reitistä tässä tasaisessa painovoimakentässä. Sama korkeusmuutos antaa saman potentiaalienergian muutoksen pystysuorassa nostossa ja kaltevaa tasoa pitkin siirrettäessä. Tarvittava ulkoinen työ ei silti ole aina sama: pidemmällä kitkaisella reitillä häviöitä voi kertyä enemmän.',
    'In uniform gravity, gravitational work depends on initial and final height rather than the route between them. The same height change produces the same potential-energy change whether lifting vertically or moving along an incline. External work need not be equal on both routes: a longer route with friction may dissipate more energy.')],
  [('Potentiaalienergian muutos','Potential-energy change','Nollatason siirto lisää molempiin energioihin saman vakion, joka häviää vähennyslaskussa.','Changing zero adds the same constant to both energies, which cancels in their difference.'),
   ('Muut potentiaalit','Other potential stores','Jännitetty jousikin voi varastoida potentiaalienergiaa. Tässä FY4-jaksossa laskennallinen päämalli on painovoiman mgh; jousen tarkempi malli kuuluu myöhempiin opintoihin.','A stretched spring can also store potential energy. This FY4 section centres on gravitational mgh; a detailed spring model is developed later.')],
  ('E_p ei ole sama kuin painovoiman työ. Painovoiman työ on potentiaalienergian muutoksen vastaluku.','Potential energy is not itself gravity’s work. Gravitational work is the negative of the potential-energy change.'),
  ['potential','gravity-work'],['potential'],
  E('Nollatason vaihto','Changing the zero level','2,00 kg:n kappale nostetaan korkeudelta 1,00 m korkeudelle 3,00 m lattian yläpuolella.','A 2.00 kg body is raised from 1.00 m to 3.00 m above the floor.',[
    ('Korkeusero on 2,00 m riippumatta valitusta nollatasosta.','The height difference is 2.00 m regardless of the zero level.',r'\Delta E_p=mg\Delta h=2.00\cdot9.81\cdot2.00=39.24\,\mathrm J'),
    ('Painovoiman työ on lisäyksen vastaluku.','Gravity’s work is the negative of that increase.',r'W_G=-39.24\,\mathrm J')],
    'Potentiaalienergia kasvaa noin 39,2 J. Lattia- tai pöytänollataso antaa saman energiaeron.','Potential energy increases by about 39.2 J. A floor or table reference gives the same difference.'))

L('energy',3,'Mekaanisen energian säilyminen ja häviöt','Mechanical energy conservation and dissipation',
  'Valitse systeemi ja kirjoita energiatase, joka huomioi myös vastusvoimien vaikutuksen.',
  'Choose a system and write an energy balance including resistance when needed.','41–42, 46–48',[
  S('Kaksi mekaanista energiavarastoa','Two mechanical energy stores',
    'Tässä mallissa mekaaninen energia on liike-energian ja painovoiman potentiaalienergian summa. Kappaleen laskiessa potentiaalienergia voi pienentyä ja liike-energia kasvaa. Heilurissa sama vaihtelu tapahtuu edestakaisin: alimmassa pisteessä vauhti on suurimmillaan ja ääriasennossa hetkellisesti nolla. Painovoiman kannalta ratkaisevaa on pystykorkeus, ei kuljetun kaaren pituus.',
    'In this model mechanical energy is kinetic plus gravitational potential energy. During descent, potential energy can decrease as kinetic energy increases. A pendulum exchanges the stores repeatedly: speed is largest at the bottom and momentarily zero at an extreme. Gravity depends on vertical height change, not the length of the curved path.'),
  S('Säilymisen ehdot','Conditions for conservation',
    'Mekaaninen energia säilyy, kun tarkasteltujen energiavarastojen välillä ei ole huomioimattomia siirtoja eikä merkittävää muuttumista sisäenergiaksi. Valitse esimerkiksi kappale ja Maa systeemiksi, jotta painovoima voidaan käsitellä potentiaalienergiana. Köyden kohtisuora jännitys ei ideaalisen heilurin liikkeessä tee työtä. Moottori tai ulkoinen työntö voi sen sijaan lisätä systeemiin energiaa.',
    'Mechanical energy is conserved when there is no omitted transfer or significant conversion into internal energy. Selecting the body and Earth as a system represents gravity using potential energy. The perpendicular tension of an ideal pendulum does no work along its motion. A motor or an external push, however, can add energy to the system.'),
  S('Kitka vähentää mekaanista energiaa','Friction reduces mechanical energy',
    'Liukukitka ja ilmanvastus muuttavat osan mekaanisesta energiasta kappaleen, pinnan ja väliaineen sisäenergiaksi. Kokonaisenergia säilyy edelleen, kun kaikki varastot ja siirrot otetaan mukaan. Mekaanisen energian taseessa vastusvoimien työ on tyypillisesti negatiivinen. Vastus voidaan kirjoittaa joko etumerkillisenä työnä tai erikseen positiivisena häviöenergiana, kun merkit asetetaan johdonmukaisesti.',
    'Sliding friction and drag convert some mechanical energy into internal energy of the body, surface and fluid. Total energy remains conserved when all stores and transfers are included. Resistance generally contributes negative work to a mechanical-energy balance. Represent it either as signed work or as a positive dissipated-energy amount with consistent bookkeeping.'),
  S('Taseen muodostaminen','Constructing the balance',
    'Nimeä alku- ja lopputila, valitse yhteinen nollataso ja kirjoita molempien tilojen energia. Lisää ulkoisen työn tai vastuksen vaikutus kerran. Ratkaise tuntematon ensin symboleilla ja tarkista, antaako tulos pienemmän vauhdin kuin häviötön malli. Jos kokonaisenergia näyttäisi häviävän, jokin energiareitti puuttuu rajauksesta.',
    'Name the initial and final states, choose a common zero and write each state’s energy. Include external or dissipative work once. Rearrange symbolically and check that losses reduce final speed relative to an ideal model. If total energy appears to disappear, an energy store or transfer is missing from the chosen boundary.'),
  S('Irreversiibeli muutos ja yhteys FY3:een','Irreversibility and the connection to FY3',
    'Pintojen lämpeneminen ei palaudu itsestään kokonaan kappaleen järjestäytyneeksi liikkeeksi. Tämä liittyy FY3:n toiseen pääsääntöön: eristetyn systeemin entropia ei pienene. Ideaalisessa palautuvassa prosessissa se voi pysyä vakiona ja todellisessa irreversiibelissä prosessissa kasvaa. Pienen osasysteemin entropia voi pienentyä, jos ympäristön muutos kompensoi sen.',
    'Warmed surfaces do not spontaneously turn all their internal energy back into organised motion of the body. This connects with FY3’s second law: entropy of an isolated system cannot decrease. It can remain constant in an ideal reversible process and increases in an irreversible process. A subsystem’s entropy can decrease if the surroundings compensate.')],
  [('Energia vai voimat','Energy or forces','Energiatase on usein lyhin tapa ratkaista vauhti korkeuden avulla. Voimayhtälöt ovat silti tarpeen, jos halutaan esimerkiksi tukivoima tai jännitys.','Energy is often the shortest route from height to speed. Force equations are still needed for quantities such as normal force or tension.'),
   ('Heilurin korkeus','Pendulum height','Jos langan pituus on L ja kulma pystysuorasta α, ääriasennon korkeusero on L(1 − cos α). Kaavan geometria voidaan johtaa suorakulmaisesta kolmiosta.','For length L and angle α from vertical, the extreme-position height gain is L(1 − cos α), obtained from the geometry of a right triangle.')],
  ('Älä käytä häviötöntä säilymisyhtälöä liikkeeseen, jossa kitkan tekemä työ on merkittävä. Älä myöskään laske painovoiman vaikutusta kahdesti.','Do not use the loss-free conservation equation when friction does significant work, or count gravity’s contribution twice.'),
  ['kinetic','potential','energy-conservation','energy-loss'],['energy'],
  E('Häviö pienentää loppuvauhtia','Dissipation reduces final speed','1,00 kg:n kappale lähtee levosta korkeudelta 2,00 m. Vastusvoimat tekevät matkalla työn −5,00 J.','A 1.00 kg body starts from rest at height 2.00 m. Resistance does −5.00 J of work before the bottom.',[
    ('Valitaan nollatasoksi loppupiste ja lasketaan alun potentiaalienergia.','Choose the bottom as zero and calculate initial potential energy.',r'E_{p,a}=1.00\cdot9.81\cdot2.00=19.62\,\mathrm J'),
    ('Lopussa jäljellä oleva mekaaninen energia on liike-energiaa.','The mechanical energy remaining at the bottom is kinetic.',r'E_{k,l}=19.62-5.00=14.62\,\mathrm J,\qquad v_l=\sqrt{\frac{2E_{k,l}}m}\approx5.41\,\mathrm{m/s}')],
    'Loppuvauhti on noin 5,41 m/s. Energiaa 5,00 J on muuttunut muihin varastoihin, ei kadonnut.','Final speed is about 5.41 m/s. The 5.00 J has entered other energy stores rather than vanished.'))

L('momentum',4,'Liikemäärä ja liikkeen suunta','Momentum and direction of motion',
  'Erota vektorina säilyvä liikemäärä skalaarisesta liike-energiasta.',
  'Distinguish vector momentum from scalar kinetic energy.','49–51',[
  S('Energia ei yksin kerro suunnasta','Energy alone does not describe direction',
    'Pallo voi kääntyä vastakkaiseen suuntaan samalla vauhdilla. Sen liike-energia on silloin alussa ja lopussa sama, mutta nopeusvektori on muuttunut. Liikemäärä p yhdistää massan ja nopeusvektorin, joten se kuvaa myös liikkeen suuntaa. Suoraviivaisessa liikkeessä suunta voidaan esittää etumerkillä. Samansuuntaisille suureille positiivisen suunnan valinta on pidettävä samana koko laskussa.',
    'A ball can reverse at unchanged speed. Its initial and final kinetic energies then match, but the velocity vector has changed. Momentum p combines mass with the velocity vector and retains directional information. In one dimension direction can be represented by a sign. Keep the same positive-direction convention throughout the calculation.'),
  S('Massan ja nopeuden tulo','The product of mass and velocity',
    'Samalla nopeudella raskaammalla kappaleella on suurempi liikemäärä. Samalla massalla liikemäärän suuruus kasvaa suoraan vauhdin suhteessa. Liikemäärän yksikkö on kg·m/s. Nopeuden kaksinkertaistaminen kaksinkertaistaa liikemäärän mutta nelinkertaistaa liike-energian. Nämä suureet kuvaavat siis samaa liikettä eri näkökulmista eivätkä ole keskenään vaihdettavia.',
    'At equal velocity a heavier body has greater momentum. At fixed mass, momentum magnitude grows linearly with speed. Its unit is kg·m/s. Doubling speed doubles momentum but quadruples kinetic energy. These quantities describe the same motion from different perspectives and are not interchangeable.'),
  S('Vektorisumma voi olla nolla','The vector sum can be zero',
    'Kahden vastakkaisiin suuntiin kulkevan kappaleen liikemäärät voivat kumoutua. Kokonaisliikemäärä on silloin nolla, vaikka kumpikin liikkuu ja niiden liike-energioiden summa on positiivinen. Summassa käytetään etumerkillisiä liikemääriä tai vektorikomponentteja, ei pelkkiä suuruuksia. Myös vertailukoordinaatisto on valittava ennen summan tulkintaa.',
    'Momenta of bodies travelling in opposite directions can cancel. Total momentum can then be zero while both bodies move and their total kinetic energy is positive. Add signed momenta or vector components rather than magnitudes alone. Choose the reference frame before interpreting the total.'),
  S('Yhteys liike-energiaan','The connection with kinetic energy',
    'Kun liikemäärän suuruus tunnetaan, liike-energia saadaan suhteesta p²/(2m). Samalla liikemäärän suuruudella pienempi massa liikkuu nopeammin ja sillä on suurempi liike-energia. Tätä tarvitaan erityisesti kahden osan rekyylissä. Impulssin, liikemäärän ja törmäysten täsmälliset yhtälöt tulevat tässä oppikirjan täydentävästä loppuosasta, sillä toimitetut mekaniikan diat päättyvät mekaaniseen energiaan.',
    'For known momentum magnitude, kinetic energy is p²/(2m). At equal momentum magnitude a smaller mass moves faster and has greater kinetic energy. This is useful for two-body recoil. The precise impulse, momentum and collision equations here come from the textbook’s later sections because the supplied mechanics slides end at mechanical energy.')],
  [('Kokonaisliikemäärä','Total momentum','Valitun systeemin kokonaisliikemäärä on sen kaikkien kappaleiden liikemäärien vektorisumma.','Total system momentum is the vector sum of momentum of every body inside its boundary.'),
   ('Vertailukoordinaatisto','Reference frame','Liikkuvassa junassa ja maan suhteen mitatut nopeudet eroavat. Liikemäärä ja liike-energia on siksi laskettava samaa koordinaatistoa käyttäen.','Velocities measured inside a moving train differ from ground-frame velocities. Use the same frame for momentum and kinetic-energy calculations.')],
  ('Kokonaisliikemäärän nolla ei tarkoita, että kaikki kappaleet ovat levossa tai että liike-energia on nolla.','Zero total momentum does not mean every body is at rest or total kinetic energy is zero.'),
  ['momentum'],['momentum'],
  E('Liikemäärät kumoutuvat','Cancelling momenta','1,0 kg:n vaunu liikkuu nopeudella +4,0 m/s ja 2,0 kg:n vaunu nopeudella −2,0 m/s.','A 1.0 kg cart moves at +4.0 m/s and a 2.0 kg cart at −2.0 m/s.',[
    ('Lasketaan liikemäärät merkkeineen.','Calculate each signed momentum.',r'p_1=+4.0\,\mathrm{kg\,m/s},\quad p_2=-4.0\,\mathrm{kg\,m/s},\quad p_{\mathrm{kok}}=0'),
    ('Energiat ovat skalaarisia ja ne lisätään positiivisina.','Energies are scalars and add as nonnegative values.',r'E_{k,1}=8.0\,\mathrm J,\quad E_{k,2}=4.0\,\mathrm J,\quad E_{k,\mathrm{kok}}=12\,\mathrm J')],
    'Kokonaisliikemäärä on nolla, mutta liike-energiaa on yhteensä 12 J.','Total momentum is zero, but total kinetic energy is 12 J.'))

L('impulse',4,'Impulssi ja voima–aika-kuvaaja','Impulse and the force–time graph',
  'Yhdistä voiman vaikutusaika liikemäärän muutokseen ja erottele impulssi työstä.',
  'Connect force duration with momentum change and distinguish impulse from work.','49–51',[
  S('Voiman kertyminen ajan yli','Force accumulated over time',
    'Impulssi kuvaa voiman vaikutusta sen koko vaikutusajan aikana. Vakion voiman impulssi on voiman ja ajan tulo. Muuttuvan voiman tapauksessa käytetään aikakeskiarvoa tai F–t-kuvaajan etumerkillistä pinta-alaa. Impulssi on vektori, jonka suunta määräytyy voimavaikutuksesta. Sen yksikkö N·s on sama kuin kg·m/s.',
    'Impulse describes the accumulated effect of force over its duration. A constant force gives force times time. For a changing force use the time average or signed area under the F–t graph. Impulse is a vector directed by the force contribution. Its unit N·s is equivalent to kg·m/s.'),
  S('Impulssiperiaate','The impulse–momentum theorem',
    'Kaikkien kappaleeseen kohdistuvien voimien yhteisimpulssi on sen liikemäärän muutos. Vakion massan tapauksessa tämä muutos on m(v_l − v_a). Suunnanvaihdossa nopeudet merkitään vastakkaisilla etumerkeillä. Esimerkiksi nopeudesta −10 m/s nopeuteen +10 m/s muutos on +20 m/s, ei nolla. Sama alkunopeus tarvitaan, kun muutoksesta ratkaistaan loppunopeus.',
    'The net impulse of all forces on a body equals its momentum change. At constant mass that change is m(v_l − v_a). A reversal requires opposite velocity signs. Changing from −10 m/s to +10 m/s gives +20 m/s, not zero. Retain the initial velocity when converting the change into a final velocity.'),
  S('Pidempi pysähtymisaika pienentää keskivoimaa','A longer stopping time reduces average force',
    'Saman kappaleen sama pysähtyminen tarkoittaa samaa liikemäärän muutosta. Jos pysähtyminen venyy pidemmälle ajalle, tarvittava keskimääräinen voima pienenee. Turvatyyny, pehmuste ja kiinnioton jousto hyödyntävät tätä yhteyttä. Keskivoima ei kuitenkaan ole huippuvoima: kapea korkea voimapulssi ja leveä matala pulssi voivat antaa saman pinta-alan.',
    'Stopping the same body from the same velocity gives the same momentum change. Increasing stopping time reduces the required average force. Airbags, padding and following through during a catch use this relationship. Average force is not peak force: a narrow tall pulse and a broad low pulse can have equal area.'),
  S('Työ ja impulssi vastaavat eri muutoksia','Work and impulse describe different changes',
    'Työ saadaan voiman kertymänä siirtymän yli ja liittyy liike-energian muutokseen. Impulssi saadaan voiman kertymänä ajan yli ja liittyy liikemäärän muutokseen. Saman vauhdin suunnanvaihdossa nettotyö voi olla nolla, vaikka impulssi on suuri. Tapahtuman eri osissa tehty työ voi silti olla nollasta poikkeava.',
    'Work accumulates force over displacement and relates to kinetic-energy change. Impulse accumulates force over time and relates to momentum change. A reversal at unchanged speed can have zero net work but a large impulse. Work during individual stages of that event can nevertheless be nonzero.')],
  [('Kuvaajan pinta-alan yksikkö','Graph-area unit','F–t-kuvaajan N·s tarkoittaa impulssia. F–x-kuvaajan N·m tarkoittaa työtä eli jouleja.','N·s on an F–t graph means impulse. N·m on an F–x graph means work, measured in joules.'),
   ('Kokonaisvoima','Net force','Jos lyönnin aikana painovoiman impulssi on pieni mailan impulssiin verrattuna, se voidaan perustellusti sivuuttaa lyhyen kontaktin mallissa.','If gravitational impulse during a strike is small compared with the bat’s impulse, it can be neglected in a justified short-contact approximation.')],
  ('Suuntaa vaihtavan kappaleen nopeuden muutos ei ole pelkkä vauhtien erotus. Säilytä etumerkit ennen vähennyslaskua.','For a reversal, velocity change is not simply the difference of speed magnitudes. Assign signs before subtracting.'),
  ['impulse','momentum'],['impulse'],
  E('Pallo vaihtaa suuntaa','A ball reverses direction','0,200 kg:n pallon nopeus vaihtuu arvosta −10,0 m/s arvoon +15,0 m/s. Kontakti kestää 0,0200 s.','A 0.200 kg ball changes velocity from −10.0 m/s to +15.0 m/s during a 0.0200 s contact.',[
    ('Nopeuden muutos sisältää molemmat vastakkaissuuntaiset nopeudet.','The velocity change includes both oppositely directed velocities.',r'I=m(v_l-v_a)=0.200(15.0-(-10.0))=5.00\,\mathrm{N\,s}'),
    ('Keskimääräinen kokonaisvoima saadaan impulssista.','Obtain average net force from impulse.',r'F_k=\frac{5.00}{0.0200}=250\,\mathrm N')],
    'Impulssi on +5,00 N·s ja keskimääräinen kokonaisvoima +250 N valitussa suunnassa.','Impulse is +5.00 N·s and average net force is +250 N in the chosen direction.'))

L('conservation',4,'Systeemin liikemäärän säilyminen','Conservation of system momentum',
  'Rajaa systeemi ja tarkista ulkoinen impulssi ennen säilymislain käyttämistä.',
  'Select a system and check external impulse before applying conservation.','51–52, 55–57',[
  S('Säilymislaki koskee kokonaisuutta','The conservation law applies to a system',
    'Yksittäisen pallon liikemäärä muuttuu mailan lyönnissä. Säilymislakia ei siis voi automaattisesti käyttää pallolle yksin. Valitse sellainen systeemi, jonka ulkoinen impulssi on tarkastelun aikana merkityksetön. Kahden vaunun lyhyt törmäys voidaan usein mallintaa tällaisena vaakasuunnassa, vaikka paino ja radan tukivoima vaikuttavat pystysuunnassa.',
    'A ball’s momentum changes during a bat strike, so conservation cannot automatically be applied to the ball alone. Choose a system with negligible external impulse during the interval. A short collision between two carts can often satisfy this horizontally even while gravity and track support act vertically.'),
  S('Sisäiset voimat kumoutuvat summassa','Internal forces cancel in the sum',
    'Systeemin kappaleiden keskinäiset voimat ovat sisäisiä. Newtonin III lain parit ovat yhtä suuria ja vastakkaisia, joten niiden impulssien summa on nolla, kun molemmat kappaleet sisältyvät systeemiin. Ne voivat silti muuttaa voimakkaasti kunkin kappaleen omaa liikemäärää. Systeemin ulkopuolisen kappaleen voima ei kumoudu samalla tavalla.',
    'Forces between bodies inside the system are internal. Newton’s third-law pairs are equal and opposite, so their impulses sum to zero when both bodies are included. Each body’s own momentum can still change substantially. A force exerted by an object outside the system does not cancel in the same way.'),
  S('Yksi ehto jokaista suuntaa kohti','One condition for each direction',
    'Liikemäärä on vektori, joten sen komponentit säilyvät erikseen niissä suunnissa, joissa ulkoinen impulssi on nolla. Suoraviivaisessa törmäyksessä riittää yksi etumerkillinen yhtälö. Kahdessa ulottuvuudessa käytetään x- ja y-yhtälöitä. Oppikirjan laajempi kaksiulotteinen törmäysesimerkki on syventävää lisätietoa; sama komponenttiperiaate selittää sen ilman uutta säilymislakia.',
    'Momentum is a vector, so components are conserved separately in directions with zero external impulse. A straight-line collision needs one signed equation. Two-dimensional motion needs x- and y-equations. The textbook’s extended two-dimensional collision example is enrichment: the same component principle explains it without introducing a new conservation law.'),
  S('Lyhyt aika voi oikeuttaa likimäärän','A short duration can justify an approximation',
    'Pieni kitkavoima ei ole täsmälleen nolla, mutta hyvin lyhyen törmäysajan aikana sen impulssi voi olla pieni verrattuna kontaktivoimien impulsseihin. Siksi kokonaisliikemäärän säilyminen voi olla hyvä likimäärä törmäyksessä ja huono pitkän jarrutuksen aikana. Mallin perustelu tehdään vertaamalla impulsseja, ei vain toteamalla että törmäys tapahtuu.',
    'A small friction force is not exactly zero, but over a very short collision its impulse can be small compared with contact impulses. Momentum conservation can therefore be a good collision approximation and a poor model of prolonged braking. Justify the model by comparing impulses rather than merely noting that a collision occurs.')],
  [('Systeemin raja','System boundary','Kun kappaleita tarttuu yhteen tai hajoaa, alku- ja loppusummassa voi olla eri määrä termejä. Kaikki systeemin osat on silti huomioitava.','Sticking or breakup can change the number of terms in the initial and final sums. Every part of the system must still be included.'),
   ('Energia ja liikemäärä','Energy and momentum','Liikemäärän säilyminen ei takaa liike-energian säilymistä. Molempien ehtojen voimassaolo on tarkistettava erikseen.','Momentum conservation does not guarantee kinetic-energy conservation. Check the two conditions separately.')],
  ('Väite ”liikemäärä säilyy aina” vaatii oikean systeemin ja ulkoisen impulssin huomioimisen. Pienen osasysteemin liikemäärä voi muuttua.','The statement “momentum is always conserved” requires the appropriate system and external-impulse accounting. A subsystem’s momentum can change.'),
  ['momentum-conservation','third-law'],['conservation'],
  E('Kaksi vaunua, yksi systeemi','Two carts, one system','1,0 kg:n vaunu liikkuu nopeudella +3,0 m/s ja 2,0 kg:n vaunu on levossa. Ne tarttuvat yhteen. Ulkoinen vaakaimpulssi sivuutetaan.','A 1.0 kg cart at +3.0 m/s hits a stationary 2.0 kg cart and sticks. External horizontal impulse is neglected.',[
    ('Systeemin alku- ja loppuliikemäärät asetetaan yhtä suuriksi.','Set initial and final system momenta equal.',r'1.0\cdot3.0+2.0\cdot0=(1.0+2.0)v_l'),
    ('Yhteisen massan avulla saadaan loppunopeus.','Use the combined mass to obtain final velocity.',r'v_l=+1.0\,\mathrm{m/s}')],
    'Kokonaisliikemäärä on sekä alussa että lopussa +3,0 kg·m/s. Kummankin yksittäisen vaunun liikemäärä muuttuu.','Total momentum is +3.0 kg·m/s before and after. Each individual cart’s momentum changes.'))

L('collisions',4,'Kimmoisat ja kimmottomat törmäykset','Elastic and inelastic collisions',
  'Valitse törmäysmalli liikemäärän ja liike-energian ehtojen perusteella.',
  'Choose a collision model using momentum and kinetic-energy conditions.','53–56',[
  S('Törmäysmallin valinta','Choosing a collision model',
    'Tarkista ensin, onko valitun systeemin ulkoinen impulssi vähäinen. Tämän jälkeen törmäyksen kimmoisuus kertoo, säilyykö liike-energia ennen ja jälkeen kontaktin. Kimmoisessa törmäyksessä se säilyy; kimmottomassa osa muuntuu esimerkiksi sisäenergiaksi, ääneksi tai pysyviksi muodonmuutoksiksi. Kokonaisenergia ei katoa kummassakaan tapauksessa.',
    'First check that external impulse on the selected system is negligible. Elasticity then determines whether kinetic energy is conserved before and after contact. It is conserved in an elastic collision; in an inelastic collision some is converted to internal energy, sound or permanent deformation. Total energy is not lost in either case.'),
  S('Kimmoisa ei tarkoita jäykkää koko ajan','Elastic does not mean undeformed throughout',
    'Kimmoisan kontaktin aikana kappaleet voivat hetkellisesti joustaa ja varastoida potentiaalienergiaa. Lopussa tämä energia palautuu liikkeeseen ideaalisen mallin mukaisesti. Esimerkiksi samanmassaisten kappaleiden suorassa kimmoisassa törmäyksessä nopeudet voivat vaihtua. Tätä erityistulosta ei pidä soveltaa kaikkiin massoihin tai vinoihin törmäyksiin.',
    'During elastic contact, bodies may temporarily deform and store potential energy. In the ideal model that energy is restored to motion after contact. Equal masses in a one-dimensional elastic collision can exchange velocities. This special result should not be applied to arbitrary masses or oblique impacts.'),
  S('Täysin kimmoton törmäys','A perfectly inelastic collision',
    'Kun kappaleet tarttuvat yhteen, niillä on kontaktin jälkeen yhteinen nopeus. Liikemääräyhtälön loppumassaksi tulee massojen summa. Vastakkaiset alkunopeudet merkitään vastakkaisilla etumerkeillä. Tällainen törmäys on täysin kimmoton. Kaikki kimmottomat törmäykset eivät kuitenkaan johda yhteen tarttumiseen.',
    'When objects stick, they share a final velocity. The final mass in the momentum equation is the sum of both masses. Opposite initial velocities need opposite signs. This is a perfectly inelastic collision. Other inelastic collisions need not involve sticking.'),
  S('Ratkaisun kaksi tarkistusta','Two checks on a solution',
    'Tarkista ensin etumerkillinen kokonaisliikemäärä ennen ja jälkeen. Laske sitten molempien tilojen liike-energiat. Jos oletit kimmoisuuden, energioiden täytyy vastata toisiaan. Jos kappaleet tarttuvat yhteen, älä käytä liike-energian säilymistä toisena yhtälönä. Energiaero kertoo muihin energiavarastoihin siirtyneestä osuudesta mallin rajoissa.',
    'Check signed total momentum before and after, then calculate kinetic energy in both states. If elasticity was assumed, the energies must match. If objects stick, do not use kinetic-energy conservation as a second equation. Their energy difference gives the amount transferred into other stores within the model.')],
  [('Nollaliikemäärän törmäys','A zero-momentum collision','Vastakkaiset yhtä suuret liikemäärät voivat päätyä yhteen tarttuvien kappaleiden lepoon. Alun liike-energia muuttuu silti muihin muotoihin.','Equal and opposite momenta can lead to rest after sticking. The initial kinetic energy is still transferred into other forms.'),
   ('Syventävä kaksiulotteinen tapaus','Two-dimensional enrichment','Vinossa törmäyksessä kirjoitetaan liikemäärän x- ja y-yhtälöt erikseen. Liike-energia antaa yhden skalaariehdon lisää vain kimmoisassa mallissa.','For oblique collisions write separate x- and y-momentum equations. Kinetic energy adds one scalar condition only in the elastic model.')],
  ('Älä säilytä liike-energiaa automaattisesti törmäyksessä. Törmäysmalli on fysikaalinen oletus, joka tarvitsee perustelun.','Do not automatically conserve kinetic energy in a collision. The collision model is a physical assumption requiring justification.'),
  ['sticking','elastic','kinetic'],['collisions'],
  E('Sama alku, eri lopputila','The same start, different final states','Kaksi 1,0 kg:n vaunua. Ensimmäisen alkunopeus on +4,0 m/s ja toinen on levossa.','Two 1.0 kg carts: the first initially moves at +4.0 m/s and the second is at rest.',[
    ('Täysin kimmottomassa tapauksessa vaunut tarttuvat yhteen.','In the perfectly inelastic case the carts stick.',r'v_l=\frac{1.0\cdot4.0}{2.0}=2.0\,\mathrm{m/s},\quad E_{k,l}=4.0\,\mathrm J'),
    ('Suorassa kimmoisassa samanmassaisten törmäyksessä nopeudet vaihtuvat.','In a one-dimensional elastic collision of equal masses, velocities exchange.',r'v_{1,l}=0,\quad v_{2,l}=+4.0\,\mathrm{m/s},\quad E_{k,l}=8.0\,\mathrm J')],
    'Liikemäärä +4,0 kg·m/s säilyy molemmissa. Vain kimmoisassa tapauksessa säilyy myös alun liike-energia 8,0 J.','Momentum +4.0 kg·m/s is conserved in both. Only the elastic case also preserves the initial 8.0 J kinetic energy.'))

L('recoil',4,'Hajoaminen, rekyyli ja sisäinen energia','Separation, recoil and internal energy',
  'Selitä vastakkaiset liikemäärät ja liike-energian kasvu sisäisen energiavaraston avulla.',
  'Explain opposite momenta and an increase in kinetic energy using an internal energy store.','56–57',[
  S('Liikettä voi syntyä sisäisistä voimista','Internal forces can create individual motion',
    'Kaksi aluksi levossa olevaa vaunua voivat lähteä eri suuntiin niiden välisen puristetun jousen vapautuessa. Vaunujen keskinäiset voimat muuttavat kummankin liikemäärää, mutta koko systeemin liikemäärä pysyy nollana, jos ulkoinen impulssi sivuutetaan. Sama periaate kuvaa rekyyliä ja kahteen osaan hajoamista.',
    'Two initially stationary carts can move apart when a compressed spring between them is released. Internal forces change each cart’s momentum, while total momentum remains zero if external impulse is negligible. The same principle describes recoil and separation into two products.'),
  S('Vastakkaiset liikemäärät, erisuuret nopeudet','Opposite momenta, unequal speeds',
    'Alun nollaliikemäärä antaa lopussa p_1 = −p_2. Suuruudet ovat yhtä suuret, mutta nopeudet riippuvat massoista. Kevyemmän osan täytyy liikkua nopeammin. Tämä yksinkertainen tulos koskee kahden osan systeemiä siinä koordinaatistossa, jossa systeemi oli aluksi levossa. Liikkuvan alkusysteemin liikemäärää ei saa asettaa nollaksi.',
    'Zero initial momentum gives p_1 = −p_2 afterwards. The momentum magnitudes match, but velocities depend on mass: the lighter product moves faster. This simple result concerns two products in the frame where the system was initially at rest. A moving system’s initial momentum must not be set to zero.'),
  S('Liike-energia voi kasvaa säilymislain rikkoutumatta','Kinetic energy can increase without violating conservation',
    'Vaunujen liike-energia voi olla alussa nolla ja lopussa positiivinen. Energia tulee esimerkiksi jousen potentiaalienergiasta tai kemiallisesta energiavarastosta. Kokonaisenergia säilyy, vaikka pelkkä liike-energia kasvaa. Kahden yhtä suuren liikemäärän osan energiat ovat kääntäen verrannolliset massoihin, koska E_k = p²/(2m).',
    'The carts can start with zero kinetic energy and finish with positive kinetic energy. The energy comes from a spring’s potential energy or a chemical store. Total energy remains conserved even while kinetic energy grows. For two products with equal momentum magnitude, kinetic energy is inversely proportional to mass because E_k = p²/(2m).'),
  S('Rajaus ja raketin yhteys','System boundaries and the rocket connection',
    'Rekyyli ei tarvitse ulkopuolista seinää, jota vasten työntää: toinen systeemin osa saa vastakkaisen liikemäärän. Raketissa ulos virtaava kaasu kantaa liikemäärää. Koko raketin ja kaasun systeemin tarkastelu paljastaa säilymislain, mutta pelkän massaa menettävän raketin liikettä ei voi käsitellä huolettomasti vakion massan kaavalla. Tässä jaksossa laskennallinen perusmalli on kahden osan erkaneminen.',
    'Recoil does not require an outside wall to push against: another system part acquires opposite momentum. Exhaust gas carries momentum in a rocket. Including rocket and gas reveals conservation, but a rocket losing mass cannot be treated casually with a constant-mass equation. The calculation model here is simple separation into two products.')],
  [('Alkuperäinen lepo','Initial rest','Yhtälö p_1 + p_2 = 0 sisältää tiedon koko systeemin alkuperäisestä nollaliikemäärästä.','The equation p_1 + p_2 = 0 includes the assumption of zero initial system momentum.'),
   ('Energiat eivät jakaudu tasan','Energy is not shared equally','Yhtä suuret liikemäärän suuruudet eivät tarkoita yhtä suuria liike-energioita. Pienempi massa saa tässä tilanteessa suuremman energian.','Equal momentum magnitudes do not mean equal kinetic energies. In this situation the smaller mass receives more kinetic energy.')],
  ('Hajoamisessa ei yleensä säily pelkkä liike-energia. Sisäisen energiavaraston muutos kuuluu kokonaisenergiataseeseen.','Kinetic energy alone is generally not conserved in breakup. Include the internal-store change in the total energy balance.'),
  ['recoil','momentum','momentum-conservation'],['recoil'],
  E('Jousen erottamat vaunut','Carts separated by a spring','1,0 kg:n ja 2,0 kg:n vaunut ovat aluksi levossa. Vapautumisen jälkeen raskaan vaunun nopeus on +2,0 m/s.','Initially stationary 1.0 kg and 2.0 kg carts separate. The heavier cart finishes at +2.0 m/s.',[
    ('Nollaliikemäärä määrää kevyemmän vaunun nopeuden.','Zero total momentum determines the lighter cart’s velocity.',r'1.0v_1+2.0\cdot2.0=0\quad\Rightarrow\quad v_1=-4.0\,\mathrm{m/s}'),
    ('Liike-energiat tulevat sisäisestä energiavarastosta.','The kinetic energies come from an internal store.',r'E_{k,1}=8.0\,\mathrm J,\quad E_{k,2}=4.0\,\mathrm J,\quad E_{k,\mathrm{kok}}=12\,\mathrm J')],
    'Kevyempi vaunu liikkuu vastakkaiseen suuntaan kaksinkertaisella vauhdilla. Sisäinen energiavarasto pienenee vähintään 12 J tässä ideaalissa mallissa.','The lighter cart moves oppositely at twice the speed. The internal store decreases by at least 12 J in this idealised model.'))

L('experiments',5,'Kokeellisuus, sovittaminen ja mallin arviointi','Experiments, fitting and evaluating models',
  'Käytä kuvaajien kulmakertoimia, vakiotermejä ja yksiköitä fysikaalisen mallin tarkistamiseen.',
  'Use graph slopes, intercepts and units to test a physical model.','11–17, 20–21, 29–36, 42–44',[
  S('Mittaa suureita, joista mallin voi testata','Measure quantities that can test a model',
    'Valitse tutkittava yhteys ja pidä muut olennaiset tekijät hallinnassa. Liikkeessä voidaan mitata paikkoja tasaisin aikavälein tai käyttää liikeanturia. Newtonin II lakia tutkittaessa vaihdellaan voimaa samalla massalla ja mitataan kiihtyvyys. Kokeen kuvauksessa kerrotaan välineet, koordinaatisto, toistot ja mitkä vastusvoimat arvioidaan pieniksi.',
    'Choose the relationship to test and control other relevant factors. Motion can be recorded at equal time intervals or with a motion sensor. To investigate Newton’s second law, vary force at fixed mass and measure acceleration. Describe apparatus, coordinates, repeats and which resistance effects are considered negligible.'),
  S('Sovite käyttää kaikkia pisteitä','A fit uses all the points',
    'Piirrä mittapisteet yksiköineen ja sovita mallin mukainen suora tai käyrä. Suoran kulmakerroin ei yleensä ole yhden pisteen y/x-suhde, jos vakiotermi on nollasta poikkeava. F_kok–a-kuvaajassa kulmakerroin antaa massan; a–F_kok-kuvaajassa sen käänteisluvun. Samoin paikka–aika-sovite voi antaa alkupaikan ja nopeuden, jos liike on tasainen.',
    'Plot measurements with units and fit the line or curve predicted by the model. A line’s slope is generally not one point’s y/x ratio when its intercept is nonzero. An F_net–a slope gives mass, while an a–F_net slope gives its reciprocal. A position–time fit can similarly provide initial position and velocity for uniform motion.'),
  S('Vakiotermi voi paljastaa puuttuvan voiman','An intercept can reveal an omitted force',
    'Jos vaunua vedetään vakiokitkaa vastaan, mitattu vetävä voima ei ole sama kuin kokonaisvoima. Yhtälö on F = ma + F_μ ja F–a-kuvaajan vakiotermi voi kuvata kitkaa tai anturin nollavirhettä. Vakiotermiä ei saa automaattisesti pakottaa nollaksi. Arvioi kokeen avulla, mikä selitys on uskottava, ja erottele mallin voima siitä suureesta, jonka anturi mittaa.',
    'A measured pulling force is not net force when a cart experiences constant friction. Then F = ma + F_μ and an F–a intercept can represent friction or sensor offset. Do not automatically force the line through zero. Use the experiment to assess the explanation and distinguish the model’s force from the quantity the sensor measures.'),
  S('Epävarmuus ja mallin sopivuus','Uncertainty and model suitability',
    'Anturin tarkkuus, ajastuksen resoluutio, nollatason virhe ja satunnainen hajonta vaikuttavat tuloksiin. Toistot paljastavat hajontaa, mutta samaan suuntaan vaikuttava systemaattinen virhe ei häviä vain keskiarvoistamalla. Tarkista mittapisteiden poikkeamat sovitteesta: säännöllinen kaarevuus voi kertoa väärästä mallista. Kuvaajan virhepalkit on määriteltävä eikä niitä saa esittää perusteettomana tarkkuutena.',
    'Sensor precision, timing resolution, offsets and random scatter affect results. Repetition reveals scatter, while averaging alone does not remove a systematic error in the same direction. Examine departures from the fit: a systematic curve can indicate the wrong model. Define error bars rather than presenting them as unsupported precision.'),
  S('Linearisointi ja fysikaalinen johtopäätös','Linearisation and a physical conclusion',
    'Neliöllinen yhteys voidaan joskus muuttaa suoraksi kuvaajaksi valitsemalla v² vaaka-akselille. Oppikirjan putoamiskokeessa h:n ja v²:n yhteys tukee liike-energian neliöllistä vauhtiriippuvuutta. Suora kuvaaja ei yksin todista kaikkia oletuksia: perustele myös mittaustapa, yksiköt, voimien malli ja epävarmuus. Erota laskennallinen havainnollistusaineisto oikeista mittauksista.',
    'A quadratic relationship can sometimes be made linear by plotting against v². In the textbook’s drop experiment, the h–v² relationship supports the squared-speed dependence of kinetic energy. A straight plot alone does not prove every assumption: justify the measurement method, units, force model and uncertainty. Distinguish synthetic demonstration data from real measurements.')],
  [('Tuloksen esittäminen','Reporting a result','Kirjoita suure, lukuarvo, yksikkö, suunta ja kohtuullinen tarkkuus. Säilytä välivaiheissa ylimääräiset numerot, jotta pyöristys ei kasaannu.','Report the quantity, value, unit, direction and reasonable precision. Keep extra digits in intermediate steps to avoid accumulated rounding.'),
   ('Järjestys ratkaisussa','Reasoning order','Tilanne ja oletukset → kuva tai voimakuvio → symbolinen yhtälö → yksiköt ja sijoitus → fysikaalinen tulkinta.','Situation and assumptions → diagram or free-body diagram → symbolic equation → units and substitution → physical interpretation.')],
  ('Kuvaajan sovite ja sen parametrit tarvitsevat fysikaalisen tulkinnan. Pelkkä tietokoneen tulostama yhtälö ei vielä kerro, mikä voima tai massa mitattiin.','A fitted equation and its parameters need physical interpretation. A computer’s equation alone does not identify which force or mass was measured.'),
  ['newton2','average-velocity','average-acceleration','kinetic'],['experiment'],
  E('Kulmakerroin ja vakiotermi','Slope and intercept','Havainnollistava laskennallinen vaunuaineisto noudattaa mallia F = ma + F_μ. Sovitteesta saadaan kulmakerroin 2,0 N/(m/s²) ja vakiotermi 0,40 N.','A synthetic cart dataset follows F = ma + F_μ. Its fit has slope 2.0 N/(m/s²) and intercept 0.40 N.',[
    ('Kulmakertoimen yksikkö supistuu kilogrammaksi.','The slope unit simplifies to kilograms.',r'\frac{\mathrm N}{\mathrm{m/s^2}}=\mathrm{kg}\quad\Rightarrow\quad m=2.0\,\mathrm{kg}'),
    ('Vakiotermi kuvaa mallissa vakiokitkaa, ei lisää massaa.','In this model the intercept describes constant friction, not extra mass.',r'F_\mu=0.40\,\mathrm N')],
    'Havainnollistavan mallin massa on 2,0 kg ja kitka 0,40 N. Oikeassa kokeessa myös anturin nollavirhe olisi tutkittava.','The demonstration model has mass 2.0 kg and friction 0.40 N. A real experiment would also need to investigate sensor offset.'))

# Every visual is an original drawing. Text, axes and captions use both languages.
FIGURE_INFO={
 'vectors':('Vektorien summa ja komponentit','Vector addition and components','Sama fyysinen vektori voidaan esittää nuolena tai kahdella komponentilla.','The same physical vector can be represented by one arrow or two components.'),
 'motion':('Reitti, matka ja siirtymä','Path, distance and displacement','Kuvitettu edestakainen liike erottaa koko reitin päätepisteiden erotuksesta.','An illustrated return journey separates path length from the difference between endpoints.'),
 'xt-graph':('Sekantti ja tangentti paikka–aika-kuvaajassa','Secant and tangent on a position–time graph','Kahden pisteen keskimääräinen kulmakerroin ja yhden hetken tangentti kuvaavat eri nopeuksia.','A two-point average slope and a one-instant tangent describe different velocities.'),
 'motion-areas':('Etumerkillinen siirtymä ja koko matka','Signed displacement and total distance','Pinta-alat +12 m ja −4 m antavat siirtymän 8 m, mutta matkan 16 m.','Areas of +12 m and −4 m give 8 m displacement but 16 m distance.'),
 'acceleration':('Toisiinsa liittyvät x–t-, v–t- ja a–t-kuvaajat','Linked x–t, v–t and a–t graphs','Sama vakiokiihtyvä liike esitetään kolmella eri pystysuureella.','The same constant-acceleration motion is shown using three different vertical quantities.'),
 'freefall':('Pystysuora heitto ja lakipiste','A vertical throw and its highest point','Pallon kuvat havainnollistavat hetkellisen nopeuden ja pysyvän putoamiskiihtyvyyden eroa.','Ball positions illustrate the difference between instantaneous velocity and continuing gravitational acceleration.'),
 'free-body':('Tilannekuvasta voimakuvioksi','From a physical scene to a free-body diagram','Laatikko eristetään ympäristöstään ja kaikki todelliset voimat nimetään.','A crate is isolated from its surroundings and all actual forces are named.'),
 'equilibrium':('Kaksi köyttä kannattelee kuormaa','Two ropes supporting a load','Jännitysten vaakakomponentit kumoutuvat ja pystykomponentit kannattelevat painoa.','Horizontal tension components cancel while their vertical components support the weight.'),
 'newton2':('Kokonaisvoiman ja kiihtyvyyden yhteys','Net force and acceleration','Vakion massan F–a-kuvaaja on suora ja sen kulmakerroin on massa.','At fixed mass the F–a graph is a line whose slope equals mass.'),
 'newton3':('Voimapari vaikuttaa kahteen eri vaunuun','A force pair acts on two different carts','Saman vuorovaikutuksen nuolet ovat yhtä suuret mutta kuuluvat eri kappaleisiin.','The interaction arrows have equal magnitudes but belong to different bodies.'),
 'friction':('Lepokitkarajasta liukukitkaan','From limiting static friction to kinetic friction','Kuvaaja erottaa säätyvän lepokitkan ja liukuvan kosketuksen yksinkertaisen mallin.','The graph distinguishes adjusting static friction from a simple sliding-contact model.'),
 'friction-direction':('Kitkan suunta kävelyssä ja renkaassa','Friction direction in walking and tyres','Havainnekuvat näyttävät, miksi kitka voi olla eteen- tai taaksepäin.','Illustrated contacts show why friction can point forward or backward.'),
 'incline':('Rinne, painon komponentit ja kitka','Incline, weight components and friction','Todellinen paino on pystysuora, vaikka koordinaatisto käännetään tason mukaan.','Actual weight stays vertical even when coordinates are rotated to match the plane.'),
 'drag':('Laskuvarjo ja muuttuva rajanopeus','A parachute and changing terminal speed','Hyppääjän kuva ja laskennallinen nopeuskäyrä erottavat varjon avautumisen uudesta tasapainosta.','A jumper illustration and computed speed curve distinguish canopy opening from the new equilibrium.'),
 'buoyancy':('Painevoimat, noste ja kelluva vene','Pressure forces, buoyancy and a floating boat','Nesteen paineen kasvu syvyyden mukana tuottaa ylöspäin suuntautuvan resultantin.','Increasing hydrostatic pressure with depth produces an upward resultant.'),
 'work':('Voiman siirtymän suuntainen komponentti','The force component along displacement','Työhön osallistuu vain voiman projektio siirtymän suuntaan.','Only the force projection along displacement contributes to work.'),
 'work-area':('Muuttuvan voiman työ pinta-alana','Work of a varying force as area','Positiiviset ja negatiiviset voima–paikka-alueet summataan etumerkkeineen.','Positive and negative force–position regions are added with signs.'),
 'power':('Sama työ kahdessa eri ajassa','The same work in two different times','Nostokuvassa sama energiamuutos voi vaatia eri keskimääräisen tehon.','The lifting illustration shows how the same energy change can require different average powers.'),
 'kinetic':('Liike-energia kasvaa vauhdin neliön suhteessa','Kinetic energy grows with speed squared','Vertaa lineaarista massariippuvuutta ja neliöllistä vauhtiriippuvuutta.','Compare linear dependence on mass with quadratic dependence on speed.'),
 'potential':('Nollatason valinta ja sama energiaero','Different zero levels, the same energy difference','Korkeus ja potentiaalienergian arvo riippuvat nollatasosta; niiden muutos ei.','Height and potential-energy values depend on the zero level; their differences do not.'),
 'energy':('Energiavarastot rinteessä ja häviössä','Energy stores during descent and dissipation','Kuvitettu rinne ja pinotut palkit säilyttävät kokonaisenergian, vaikka mekaaninen osuus pienenee.','An illustrated slope and stacked bars preserve total energy while the mechanical portion decreases.'),
 'momentum':('Vastakkaiset liikemäärät','Opposite momenta','Eri massat ja vauhdit voivat tuottaa yhtä suuret vastakkaiset liikemäärät.','Different masses and speeds can produce equal and opposite momenta.'),
 'impulse':('Sama impulssi kahdesta eri voimapulssista','Equal impulses from different force pulses','Kolmion pinta-ala on ½ × kanta × korkeus molemmissa voima–aika-kuvaajissa.','The area is ½ × base × height in both triangular force–time pulses.'),
 'conservation':('Vaunujen yhteinen systeemi ennen ja jälkeen','The complete cart system before and after','Katkoviiva rajaa molemmat vaunut samaan systeemiin, jonka ulkoinen vaakaimpulssi sivuutetaan.','The dashed boundary includes both carts; external horizontal impulse is neglected.'),
 'collisions':('Kimmoisa ja täysin kimmoton törmäys','Elastic and perfectly inelastic collisions','Sama alkuliikemäärä voi johtaa eri loppunopeuksiin ja liike-energioihin törmäysmallin mukaan.','The same initial momentum can produce different final velocities and kinetic energies under different collision models.'),
 'recoil':('Sisäinen energia erottaa vaunut','Internal energy drives carts apart','Jousen vapauttamat vaunut saavat vastakkaiset liikemäärät ja positiiviset liike-energiat.','Released carts gain opposite momenta and positive kinetic energies from an internal store.'),
 'experiment':('Sovitteen kulmakerroin ja kitkaa kuvaava vakiotermi','Fitted slope and a friction intercept','Havainnollistava aineisto on laskennallinen, ei todellinen mittaussarja.','The demonstration data are synthetic, not an actual measurement series.'),
}

READING_NOTES={
 'motion-areas':[("Nollatason alapuolinen osa vähennetään siirtymästä mutta lisätään matkaan suuruutena.","Below-zero area subtracts from displacement but adds its magnitude to distance.")],
 'acceleration':[("v–t-kuvaajan kulmakerroin antaa a:n. a–t-kuvaajan pinta-ala antaa Δv:n; loppunopeuteen lisätään v_0.","The v–t slope gives a. The a–t area gives Δv; add v_0 to obtain final velocity.")],
 'freefall':[("Nousussa ja laskussa a osoittaa alaspäin. Lakipisteen v = 0 ei poista painovoimaa.","Acceleration is downward on ascent and descent. At the highest point v = 0 does not remove gravity.")],
 'friction':[("Lepokitkan vino osa kuvaa säätyvää todellista kitkaa. Maksimi ei ole jokaisen lepotilanteen kitka.","The rising static branch represents adjusting actual friction. Its maximum is not the friction in every resting case.")],
 'friction-direction':[("Tarkastele kosketuksen suhteellista liukumispyrkimystä. Koko kappaleen liikesuunta ei yksin määrää kitkan suuntaa.","Examine the tendency for relative slipping at contact. Whole-body velocity alone does not determine friction direction.")],
 'incline':[("G ja sen komponentit ovat sama vaikutus eri esityksinä. Älä lisää niitä samaan voimasummaan kahdesti.","G and its components are two representations of the same effect. Do not include both in the force sum.")],
 'drag':[("Käyrä on laskettu mallista m dv/dt = mg − kv²: m = 80 kg, k vaihtuu 0,8:sta 8:aan hetkellä 5 s. Nostetta ei huomioida.","The curve solves m dv/dt = mg − kv² with m = 80 kg; k changes from 0.8 to 8 at 5 s. Buoyancy is neglected."),("Vastus on varjon avautumisen jälkeen aluksi painoa suurempi. Uutta noin 9,9 m/s:n rajanopeutta lähestytään vähitellen.","After deployment drag initially exceeds weight. The new terminal speed of about 9.9 m/s is approached gradually.")],
 'buoyancy':[("N_noste tarkoittaa tässä nostetta; diat lyhentävät sen N:ksi. G on paino ja mahdollinen T erillinen jännitysvoima.","N_noste means buoyancy here; the slides abbreviate it N. G is weight and any T is a separate tension force.")],
 'work-area':[("Positiivista työtä kertyy 8 J + 4 J ja negatiivista −2 J, joten nettotyö on 10 J.","Positive work is 8 J + 4 J and negative work −2 J, so net work is 10 J.")],
 'potential':[("Molemmissa esityksissä käytetään samaa kappaletta. Nollatason vaihto ei muuta fyysistä korkeuseroa.","Both views describe the same object. Changing the zero level does not change the physical height difference.")],
 'energy':[("Tässä havainnekuvassa käytetään g = 10 m/s² lukujen selkeyttämiseksi. Palkkien kokonaismäärä on joka tilanteessa 40 J.","This illustration uses g = 10 m/s² for simple numbers. Each total energy bar is 40 J."),("Violetti palkki on sisäenergian lisäys, ei kadonnutta energiaa.","The purple segment is an increase in internal energy, not missing energy.")],
 'impulse':[("Lyhyen pulssin ½ × 2 s × 8 N ja pitkän pulssin ½ × 4 s × 4 N antavat kumpikin 8 N·s.","The short pulse ½ × 2 s × 8 N and long pulse ½ × 4 s × 4 N both give 8 N·s.")],
 'conservation':[("Yhteen tarttuvien vaunujen yhteinen massa on 3 kg ja yhteinen loppunopeus 1 m/s. p on molemmissa tiloissa 3 kg·m/s.","The sticking carts have combined mass 3 kg and final speed 1 m/s. Momentum is 3 kg·m/s in both states.")],
 'collisions':[("1 kg:n samanmassaiset vaunut: alun vauhdit 4 ja 0 m/s. Kimmoisessa lopputilassa 0 ja 4 m/s; yhteen tartuttaessa molemmat 2 m/s.","For two 1 kg carts, initial speeds are 4 and 0 m/s. Elastic final speeds are 0 and 4 m/s; after sticking both are 2 m/s."),("Yhteen tartuttaessa 4 J alun 8 J:n liike-energiasta muuttuu sisäenergiaksi.","After sticking, 4 J of the initial 8 J kinetic energy has become internal energy.")],
 'recoil':[("Liikemäärät −4 ja +4 kg·m/s summautuvat nollaksi. Energiat 8 ja 4 J summautuvat 12 jouleksi.","Momenta of −4 and +4 kg·m/s add to zero. Kinetic energies 8 and 4 J add to 12 J.")],
 'experiment':[("Vetävän voiman sovite F = 2a + 0,4 antaa massaksi 2 kg ja vakiokitkaksi 0,4 N.","The pulling-force fit F = 2a + 0.4 gives mass 2 kg and constant friction 0.4 N."),("±0,2 N:n virhepalkit havainnollistavat epävarmuutta. Ne eivät ole oikean kokeen tilastollisesti arvioituja luottamusvälejä.","The ±0.2 N error bars illustrate uncertainty. They are not statistically estimated confidence intervals from a real experiment.")],
}

def build():
    figures=[]
    for lesson in LESSONS:
        lesson['figureIds']=[]
        for kind in lesson.pop('figureKinds'):
            fi,en,lead_fi,lead_en=FIGURE_INFO[kind]
            id=lesson['id']+'-'+kind
            lesson['figureIds'].append(id)
            sources=[{'document':BOOK,'pages':lesson['readingReference']['pages']}]
            for formula in lesson['formulaCards']:
                reference={'document':formula['document'],'pages':formula['pages']}
                if reference not in sources:sources.append(reference)
            readings=READING_NOTES.get(kind,[(lesson['summary']['fi'],lesson['summary']['en'])])
            figures.append(dict(id=id,kind=kind,title=B(fi,en),lead=B(lead_fi,lead_en),readings=[B(*pair) for pair in readings],
                caution=B('Alkuperäinen periaatekuva. Nuolten ja kappaleiden mittakaava on havainnollistava, ellei kuvassa ole numeroasteikkoa.','Original schematic illustration. Arrow and object scale is illustrative unless a numerical axis or scale is shown.'),sources=sources))
    course=dict(version=1,courseNumber=4,practiceEnabled=False,revisionDate='2026-11-26',
        groups=[B('Vektorit ja liikkeen kuvaaminen','Vectors and describing motion'),B('Vuorovaikutukset ja Newtonin lait','Interactions and Newton’s laws'),
            B('Kitka, vastus ja noste','Friction, drag and buoyancy'),B('Työ ja mekaaninen energia','Work and mechanical energy'),
            B('Impulssi, liikemäärä ja törmäykset','Impulse, momentum and collisions'),B('Kokeellisuus ja mallin arviointi','Experiments and model evaluation')],
        lessons=LESSONS,figures=figures,applications=[],
        sourceFiles=[SLIDES,'FY -04 (2).pdf',MID,BOOK],
        credits=dict(author='Tapio Salminen',title='FY4 – Voima ja liike',edition='Päivitetty lokakuussa 2026 / updated October 2026',
            url='https://fys.omaantahtiin.com',license='CC BY-SA 4.0',licenseUrl='https://creativecommons.org/licenses/by-sa/4.0/',
            changes=B('Käsitteelliset selitykset mukailtu oppikirjan kaikista selittävistä luvuista ja käännetty englanniksi. Kaavojen ja symbolien ensisijainen lähde ovat käyttäjän mekaniikan diat. Dioista puuttuvat tarpeelliset yhtälöt merkitään oppikirjan täydennyksiksi. Esimerkit ja SVG-kuvat ovat tätä sivustoa varten laadittuja. Alkuperäisiä harjoituspankkeja ei ole lisätty.',
                'Concept explanations adapt all explanatory textbook sections and are translated into English. The user’s mechanics slides are primary for equations and symbols. Needed equations absent from the slides are labelled textbook supplements. Worked examples and SVG illustrations are authored for this site. Original exercise banks have not been added.')),
        equationGuide=B('Merkinnät: x, v_k, a_k, G, N, T, F_μ, μ_0, F_i, P_k, E_k ja E_p. Alaindeksit a ja l tarkoittavat alku- ja lopputilaa. N voi tarkoittaa nostetta tai tukivoimaa; merkitys määritellään aiheessa.',
            'Notation: x, v_k, a_k, G, N, T, F_μ, μ_0, F_i, P_k, E_k and E_p. Subscripts a and l denote initial and final states. N can mean buoyancy or normal force; each topic defines its use.'))
    assert len(LESSONS)==24
    assert len(figures)==27
    target=ROOT/'dist/fy4.json'
    target.write_text(json.dumps(course,ensure_ascii=False,indent=2)+'\n')
    print(f'Built FY4: {len(LESSONS)} bilingual lessons, {len(figures)} illustrated figure sets, {len({f["id"] for l in LESSONS for f in l["formulaCards"]})} formula cards; no student practice questions.')

if __name__=='__main__':
    build()

