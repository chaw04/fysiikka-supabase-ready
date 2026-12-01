"""Build source-referenced FY7 revision notes in Finnish and English.

Slide equations retain their symbols; textbook supplements are labelled. Worked
examples are explained and recalculated. Student exercise banks are excluded.
"""
from copy import deepcopy
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
BOOK = 'FY7 OPPIKIRJATEKSTI 2021.pdf'
SLIDES = 'FY 071.pdf'
SLIDES2 = 'FY-07 (2).pdf'

def B(fi, en):
    # Human prose only: keep TeX and machine IDs outside this helper.
    def readable(s):
        s=re.sub(r'([A-Za-zÄÖÅäöå]+)(?=\d)',lambda m:m[0] if m[0]=='FY' else m[0]+' ',s)
        s=re.sub(r'([A-Za-zÄÖÅäöå][.!?])(?=\d)',r'\1 ',s)
        return re.sub(r'(?<=\d)(?=[A-Za-zµΩÄÖÅäöå])',' ',s)
    return dict(fi=readable(fi), en=readable(en))

def S(fi, en, body_fi, body_en, tex=''):
    return dict(title=B(fi,en), body=B(body_fi,body_en), formula=r'\['+tex+r'\]' if tex else '')

FORMULAS = {}
def F(id, fi, en, tex, symbols, condition_fi, condition_en, pages, document=BOOK, derived=False):
    FORMULAS[id] = dict(id='fy7-'+id,title=B(fi,en),tex=tex,
        symbols=[dict(symbol=s,meaning=B(a,b),unit=u) for s,a,b,u in symbols],
        conditions=B(condition_fi,condition_en),document=document,pages=pages,
        extension=document==BOOK,derivation=derived)

F('rate','Keskimääräinen ja hetkellinen muutosnopeus','Average and instantaneous rate',
  r'\overline{v}=\frac{\Delta x}{\Delta t},\qquad v(t)=\frac{\mathrm dx}{\mathrm dt}',
  [('x','Paikkakoordinaatti','Position coordinate','m'),('t','Aika','Time','s'),('v','Koordinaatin muutosnopeus','Rate of change of the coordinate','m/s')],
  'Δ merkitsee loppuarvoa miinus alkuarvo. Etumerkillisen paikkakoordinaatin derivaatta on nopeuden komponentti; vauhti on sen itseisarvo yksiulotteisessa liikkeessä.',
  'Δ means final minus initial. The derivative of a signed coordinate is a velocity component; speed is its magnitude in one-dimensional motion.','7–8')
F('wave','Aallon nopeus ja taajuus','Wave speed and frequency',r'v=f\lambda,\qquad c=299\,792\,458\,\mathrm{m/s}',
  [('v','Aallon etenemisnopeus väliaineessa','Wave speed in the medium','m/s'),('f','Taajuus','Frequency','Hz'),(r'\lambda','Aallonpituus kyseisessä väliaineessa','Wavelength in that medium','m'),('c','Valonnopeus tyhjiössä','Vacuum speed of light','m/s')],
  'Tyhjiössä v=c. Rajapinnan yli taajuus säilyy tavallisessa paikallaan olevien aineiden taittumisessa; nopeus ja aallonpituus muuttuvat.',
  'In vacuum v=c. Ordinary refraction between stationary media preserves frequency while speed and wavelength change.','9–12')
F('index','Taitekerroin','Refractive index',r'n=\frac{c}{v},\qquad \lambda=\frac{\lambda_0}{n}',
  [('n','Taitekerroin tietyllä taajuudella','Refractive index at the specified frequency','1'),('v','Vaihenopeus aineessa','Phase speed in the material','m/s'),(r'\lambda_0,\lambda','Tyhjiön ja aineen aallonpituudet','Vacuum and medium wavelengths','m')],
  'Tavanomainen läpinäkyvä optinen aine. Jälkimmäinen yhteys seuraa taajuuden säilymisestä; n voi riippua aallonpituudesta.',
  'Ordinary transparent optical material. The wavelength relation follows from constant frequency; n can depend on wavelength.','16–18')
F('illuminance','Valaistusvoimakkuus','Illuminance',r'E=\frac{\Phi}{A},\qquad 1\,\mathrm{lx}=1\,\mathrm{lm/m^2}',
  [('E','Pinnan keskimääräinen valaistusvoimakkuus','Average illuminance over the surface','lx'),(r'\Phi','Pintaan osuva valovirta','Luminous flux reaching the surface','lm'),('A','Valaistu pinta-ala','Illuminated area','m²')],
  'Tasaisesti valaistu pinta tai pinta-alan keskiarvo. Tässä Φ on valovirta, ei magneettivuo. Fotometria painottaa säteilyä ihmisen näköherkkyyden mukaan.',
  'Uniform illumination or area average. Here Φ is luminous flux, not magnetic flux. Photometry weights radiation by human visual response.','14–15')
F('inverse-square','Valaistus ja etäisyys','Illumination and distance',r'\frac{E_2}{E_1}=\left(\frac{r_1}{r_2}\right)^2',
  [('E_1,E_2','Valaistusvoimakkuudet','Illuminances','lx'),('r_1,r_2','Etäisyydet samasta pistelähteestä','Distances from the same point source','m')],
  'Pistemäinen lähde, sama säteilysuunta ja pinnan asento, ei merkittävää absorptiota tai heijastuksia. Kaukana pienen lampun koko voidaan usein sivuuttaa.',
  'Point source, same emission direction and surface orientation, negligible absorption and reflections. A small lamp can often approximate a point at sufficient distance.','15')
F('reflection','Heijastuslaki','Reflection law',r'\alpha_{\mathrm{tulo}}=\alpha_{\mathrm{heijastus}}',
  [(r'\alpha_{\mathrm{tulo}}','Tulokulma pinnan normaalista','Incidence angle from the normal','°'),(r'\alpha_{\mathrm{heijastus}}','Heijastuskulma normaalista','Reflection angle from the normal','°')],
  'Sädeoptiikka ja paikallinen pinta. Tuleva säde, heijastuva säde ja normaali ovat samassa tasossa. Myös karhean pinnan pienet osat noudattavat lakia.',
  'Ray optics at a local surface. Incident ray, reflected ray and normal are coplanar. Small facets of a rough surface also obey the law.','16')
F('snell','Taittumislaki','Snell law',r'n_1\sin\alpha_1=n_2\sin\alpha_2',
  [('n_1,n_2','Aineiden taitekertoimet samalle taajuudelle','Indices at the same frequency','1'),(r'\alpha_1,\alpha_2','Tulo- ja taittumiskulmat normaalista','Incidence and refraction angles from the normal','°')],
  'Paikallaan oleva rajapinta ja läpinäkyvät aineet. Suurempaan taitekertoimeen siirtyvä säde taittuu kohti normaalia.',
  'Stationary interface between transparent media. Entry into a higher refractive index bends the ray towards the normal.','16–19')
F('critical','Kokonaisheijastuksen rajakulma','Critical angle',r'\sin\alpha_{\mathrm r}=\frac{n_2}{n_1},\qquad n_1>n_2',
  [(r'\alpha_{\mathrm r}','Rajakulma tulopuolen normaalista','Critical angle from the incident-side normal','°'),('n_1,n_2','Tuloaineen ja toisen aineen taitekertoimet','Incident and second medium indices','1')],
  'Rajalla taittumiskulma on 90°. Kokonaisheijastus tapahtuu, kun tulokulma ylittää rajakulman. Yhteys ei anna kokonaisheijastusta suunnassa n₁<n₂.',
  'The limiting refracted angle is 90°. Total internal reflection occurs above the critical incidence angle. It cannot occur in the direction n₁<n₂.','19–20')
F('interference','Kulkumatkaero ja interferenssi','Path difference and interference',r'\Delta s=k\lambda\quad(\mathrm{max}),\qquad \Delta s=(k+\tfrac12)\lambda\quad(\mathrm{min})',
  [(r'\Delta s','Kulkumatkaero','Path difference','m'),('k','Kokonaisluku','Integer','1'),(r'\lambda','Yhteinen aallonpituus','Common wavelength','m')],
  'Samassa vaiheessa olevat koherentit lähteet ja sama väliaine. Täydellinen minimi edellyttää myös samansuuruisia amplitudikomponentteja. Lähteiden alkuvaihe-ero muuttaa ehtoa.',
  'Coherent sources initially in phase and one medium. Complete cancellation also requires equal amplitude components. An initial source phase difference changes the condition.','22–24')
F('grating','Kaksoisraon ja hilan päämaksimit','Double-slit and grating principal maxima',r'd\sin\alpha=k\lambda,\qquad \tan\alpha=\frac{x}{L}',
  [('d','Rakojen keskikohtien väli eli hilavakio','Slit-centre separation or grating spacing','m'),('k','Maksimin kertaluku, 0, ±1, ±2, …','Maximum order, 0, ±1, ±2, …','1'),('x,L','Etäisyys keskimaksimista ja kohtisuora varjostinetäisyys','Offset from central maximum and perpendicular screen distance','m'),(r'\alpha','Suunta tulosuunnasta normaalissa tulossa','Angle from the normal incident direction','°')],
  'Koherentti tasoaalto kohtisuoraan hilaan, kaukokenttä. Käytä tarkkaa tan-geometriaa, ellei pieni kulma ole perusteltu. Mahdollinen kertaluku vaatii |kλ/d|≤1.',
  'Coherent plane wave at normal incidence in the far field. Use exact tangent geometry unless the small-angle approximation is justified. An order requires |kλ/d|≤1.','23–25')
F('grating-spacing','Hilavakio viivatiheydestä','Spacing from line density',r'd=\frac1{\rho},\qquad |k|\le\frac d\lambda',
  [(r'\rho','Rakojen tai viivojen määrä pituusyksikköä kohti','Number of slits or lines per unit length','1/m'),('d','Viereisten rakojen keskikohtien väli','Adjacent slit-centre spacing','m')],
  'Muunna esimerkiksi viivaa/mm yksikköön m⁻¹. Matemaattinen 90°:n rajakertaluku ei välttämättä näy äärellisellä etuvarjostimella.',
  'Convert, for example, lines/mm to m⁻¹. An order at exactly 90° need not be observable on a finite forward screen.','24–25',derived=True)
F('flux','Magneettivuo','Magnetic flux',r'\Phi=A_\perp B=AB\cos\alpha',
  [(r'\Phi','Yhden pinnan etumerkillinen magneettivuo','Signed magnetic flux through one surface','Wb'),('A','Pinnan ala','Surface area','m²'),(r'A_\perp','Etumerkillinen projektio A cosα tässä vuokaavassa','Signed projected area A cosα in this flux equation','m²'),('B','Magneettivuon tiheys','Magnetic flux density','T'),(r'\alpha','Valitun pintanormaalin ja kentän välinen kulma','Angle between chosen surface normal and field','°')],
  'Homogeeninen kenttä ja tasopinta. A_perp on tässä etumerkillinen projektio. Diojen α on normaalin ja B:n kulma; 0–90°:n geometriassa pinnan ja B:n kulma β antaa cosα=sinβ. Normaalin valinta määrää vuon etumerkin.',
  'Uniform field and a plane surface. A_perp is a signed projection here. Slide α is the normal-to-B angle; in the0–90° geometry, plane-to-B angle β gives cosα=sinβ. The chosen normal determines flux sign.','13–14',SLIDES2)
F('earth-components','Maan kentän komponentit','Earth-field components',r'B_h=B\cos i,\qquad B_v=B\sin i',
  [('B','Kentän suuruus','Field magnitude','T'),('i','Inklinaatio vaakatasosta','Inclination from horizontal','°'),('B_h,B_v','Vaaka- ja pystysuora komponentti','Horizontal and vertical components','T')],
  'Johdettu komponenttihajotelma. Tässä i>0 tarkoittaa alaspäin kallistuvaa kenttää, ja B_v:n positiivinen suunta valitaan alaspäin.',
  'Derived component resolution. Here i>0 means downward inclination and B_v is positive downwards.','29–31',derived=True)
F('wire-field','Pitkän suoran virtajohtimen kenttä','Field of a long straight current',r'B=\frac{\mu_0}{2\pi}\frac{I}{r},\qquad \mu_0\approx4\pi\times10^{-7}\,\mathrm{N/A^2}',
  [('I','Virran itseisarvo','Current magnitude','A'),('r','Kohtisuora etäisyys johtimen akselista','Perpendicular distance from wire axis','m'),(r'\mu_0','Tyhjiön permeabiliteetti','Vacuum permeability','N/A²'),('B','Johtimen oman kentän suuruus','Magnitude of the wire field','T')],
  'Hyvin pitkä suora ohut johdin tyhjiössä tai likimain ilmassa, kaukana päistä. Kenttien vektorisumma huomioi muut johtimet. μ₀:n annettu arvo on lukion laskutarkkuudella approksimaatio.',
  'Very long straight thin wire in vacuum or approximately air, far from its ends. Other wires contribute by vector superposition. The stated μ₀ value is a school-level approximation.','8',SLIDES)
F('magnetic-force','Liikkuvan varauksen magneettinen voima','Magnetic force on a moving charge',r'F_m=Qv_\perp B=QvB\sin\alpha',
  [('Q','Varauksen itseisarvo diojen skalaarikaavassa','Charge magnitude in the slide scalar equation','C'),('v','Vauhti','Speed','m/s'),(r'v_\perp','Kenttää vastaan kohtisuora nopeuskomponentti','Velocity component perpendicular to B','m/s'),(r'\alpha','Nopeuden ja kentän kulma','Angle between velocity and field','°')],
  'Q≥0 tässä suuruuskaavassa. Oikea käsi antaa positiivisen varauksen voiman suunnan; negatiivisella varauksella suunta kääntyy. Levossa tai B:n suuntaisesti liikkuvalle F_m=0.',
  'Q≥0 in this magnitude equation. The right hand gives the force direction for a positive charge; a negative charge reverses it. F_m=0 at rest or for motion parallel to B.','2–7',SLIDES)
F('orbit','Magneettinen ympyrärata','Magnetic circular orbit',r'a_n=\frac{v^2}{r},\quad QvB=\frac{mv^2}{r},\quad r=\frac{mv}{QB}',
  [('m','Hiukkasen massa','Particle mass','kg'),('Q','Varauksen itseisarvo','Charge magnitude','C'),('r','Radan kaarevuussäde','Orbit radius','m'),('B','Homogeeninen magneettivuon tiheys','Uniform magnetic flux density','T')],
  'Nopeus on kohtisuorassa homogeenista B:tä vastaan, muu voima sivuutetaan ja v≪c. Vinoon tulevalle hiukkaselle r=mv_perp/(QB) ja reitti on kierre.',
  'Velocity is perpendicular to uniform B, other forces are negligible and v≪c. For oblique entry use r=mv_perp/(QB); the path is helical.','6–7,21',SLIDES)
F('electric-force','Sähkökentän voima ja kiihtyvyys','Electric force and acceleration',r'\vec F=Q\vec E,\qquad \vec a=\frac{Q\vec E}{m}',
  [('Q','Etumerkillinen varaus tässä vektorikaavassa','Signed charge in this vector equation','C'),('E','Sähkökentän voimakkuus','Electric field strength','N/C or V/m'),('m','Massa','Mass','kg')],
  'Toisin kuin diojen F_m-suuruuskaavassa Q on tässä etumerkillinen: elektroni kiihtyy E:tä vastaan. Homogeeninen E antaa vakion kiihtyvyyden klassisessa rajassa.',
  'Unlike the slide F_m magnitude formula, here Q is signed: an electron accelerates opposite E. Uniform E gives constant acceleration in the classical limit.','15–16',SLIDES)
F('electric-work','Kiihdytysjännitteen energiatase','Energy from an accelerating voltage',r'W=QU=\Delta E_k,\qquad QU=\frac12mv^2\quad(v_0\approx0)',
  [('Q','Varauksen itseisarvo kiihdytyksen suuruuslaskussa','Charge magnitude for acceleration magnitudes','C'),('U','Kiihdyttävän jännite-eron itseisarvo','Magnitude of the accelerating voltage','V'),(r'\Delta E_k','Liike-energian kasvu','Kinetic-energy increase','J')],
  'Tässä Q ja U ovat positiivisia kiihdytyksen itseisarvoja. Etumerkillisesti kentän työ on q(V_alku−V_loppu). Elektronille Q=e; klassinen liike-energia vaatii v≪c.',
  'Q and U are positive acceleration magnitudes here. With signed charge, field work is q(V_initial−V_final). For an electron Q=e; classical kinetic energy requires v≪c.','17,20,23',SLIDES)
F('selector','Nopeusvalitsin','Velocity selector',r'QE=QvB\quad\Longrightarrow\quad v=\frac EB',
  [('E,B','Toisiaan vastaan kohtisuorat kentät','Mutually perpendicular fields','V/m; T'),('v','Suoraan läpäisevän hiukkasen vauhti','Speed transmitted without deflection','m/s')],
  'v on kohtisuorassa sekä E:tä että B:tä vastaan ja voimat ovat vastakkaissuuntaiset. Pelkkä E/B ei takaa läpäisyä ilman oikeita suuntia.',
  'v is perpendicular to both E and B and the two forces oppose. E/B alone does not ensure transmission without the correct directions.','39–40')
F('cyclotron','Syklotronin jaksonaika ja taajuus','Cyclotron period and frequency',r'T=\frac{2\pi m}{QB},\qquad f=\frac{QB}{2\pi m},\qquad \omega=\frac{QB}{m}',
  [('Q','Varauksen itseisarvo, kuvan q','Charge magnitude, q in the slide image','C'),('m','Hiukkasen massa','Particle mass','kg'),('f,T','Kierrostaajuus ja jaksonaika','Revolution frequency and period','Hz; s'),(r'\omega','Kulmanopeus','Angular frequency','rad/s')],
  'Homogeeninen B ja epärelativistinen hiukkanen. Jaksonaika ei riipu vauhdista tässä mallissa. RF-jännitteen napaisuus on kiihdyttävä jokaisessa raon ylityksessä; napaisuus kääntyy puolikierroksittain.',
  'Uniform B and a nonrelativistic particle. The period is speed-independent in this model. RF-voltage polarity is appropriate at each gap crossing.','21–24',SLIDES)
F('cyclotron-energy','Syklotronin ulostuloenergia','Cyclotron exit energy',r'E_k=\frac{Q^2B^2R^2}{2m}',
  [('R','Ulostuloradan säde','Exit orbit radius','m'),('Q,m','Varauksen itseisarvo ja massa','Charge magnitude and mass','C; kg')],
  'Diojen kuvan q on kirjoitettu päädiojen Q-muotoon. Johdetaan ympyräradasta ja klassisesta liike-energiasta. Energia tulee sähkökentän työstä, ei B:n tekemästä työstä.',
  'The slide image q is harmonised to the main-slide Q. Follows from circular motion and classical kinetic energy. Energy comes from electric-field work, not magnetic work.','24',SLIDES)
F('wire-force','Magneettinen voima virtajohtimeen','Magnetic force on a current-carrying wire',r'F_m=Il_\perp B=IlB\sin\alpha',
  [('I','Tavanomaisen virran itseisarvo','Conventional-current magnitude','A'),('l','Homogeenisessa kentässä olevan suoran osuuden pituus','Length of straight segment inside uniform field','m'),(r'\alpha','Virran suunnan ja B:n välinen kulma','Angle between current direction and B','°')],
  'Käytä johdinosuuteen vaikuttavaa ulkoista kenttää. Oikea käsi: etusormi I, keskisormi B, peukalo F. Koko johdon pituus ei kelpaa, jos vain osa on kentässä.',
  'Use the external field acting on the segment. Right hand: index I, middle B, thumb F. The total wire length is inappropriate when only part lies in the field.','9–10',SLIDES)
F('parallel','Kahden pitkän rinnakkaisen johtimen voima','Force between long parallel wires',r'F=\frac{\mu_0}{2\pi}\frac{I_1I_2}{r}\,l',
  [('I_1,I_2','Virtojen itseisarvot','Current magnitudes','A'),('r','Johtimien akselien etäisyys','Axis-to-axis distance','m'),('l','Tarkasteltavan rinnakkaisen osuuden pituus','Length of the parallel segment considered','m')],
  'Pitkät ohuet rinnakkaiset johdot ilmassa/tyhjiössä. Samansuuntaiset virrat vetävät puoleensa ja vastakkaiset hylkivät. Kaava antaa suuruuden.',
  'Long thin parallel wires in air/vacuum. Parallel currents attract and antiparallel currents repel. The formula gives magnitude.','11–13',SLIDES)
F('torque','Virtasilmukan vääntömomentti','Torque on a current loop',r'M=NIAB\sin\alpha',
  [('N','Kierrosten lukumäärä','Number of turns','1'),('I,A','Virta ja yhden silmukan pinta-ala','Current and area of one turn','A; m²'),(r'\alpha','Pintanormaalin ja B:n välinen kulma','Angle between surface normal and B','°'),('M','Vääntömomentin suuruus','Torque magnitude','N·m')],
  'Homogeeninen B ja tasomainen N-kierroksinen käämi. Oppikirjan kohtisuoran erikoistapauksen yleistys; α on normaalikulma, ei johdinosuuden voimakaavan kulma.',
  'Uniform B and a plane N-turn coil. Generalises the textbook perpendicular special case; α is the normal angle, not the segment-force angle.','44–46',derived=True)
F('motional','Liikkuvan johtimen induktiojännite','Motional emf',r'e=B\ell v,\qquad I=\frac eR',
  [('e','Induktiojännitteen itseisarvo tässä geometriassa','Emf magnitude in this geometry','V'),(r'\ell','Kentässä olevan sauvan pituus','Rod length in the field','m'),('v','Sauvan vauhti','Rod speed','m/s'),('R','Suljetun virtapiirin kokonaisresistanssi','Total closed-circuit resistance','Ω')],
  'B, liikesuunta ja suora sauva ovat kohtisuorassa toisiaan vastaan. Avoimessa piirissä syntyy jännite mutta ei jatkuvaa virtapiirin virtaa.',
  'B, motion and the straight rod are mutually perpendicular. An open circuit develops voltage but no sustained circuit current.','49–52')
F('faraday-average','Keskimääräinen induktiojännite','Average induced emf',r'\overline e=-N\frac{\Delta\Phi}{\Delta t}',
  [('N','Sarjaan kytketyt samanlaiset kierrokset','Identical series-connected turns','1'),(r'\Phi','Yhden kierroksen magneettivuo','Flux through one turn','Wb'),(r'\overline e','Etumerkillinen keskimääräinen induktiojännite','Signed average induced emf','V')],
  'Sama vuo jokaisessa kierroksessa; valitse pintanormaali ja positiivinen kiertosuunta oikean käden mukaan. Φ ei tässä sisällä N:ää.',
  'Equal flux through each turn; choose surface normal and positive circuit direction by a right-hand convention. Φ does not already include N.','51–54')
F('faraday','Faradayn induktiolaki','Faraday induction law',r'e(t)=-N\frac{\mathrm d\Phi}{\mathrm dt}',
  [('e(t)','Hetkellinen induktiojännite valitussa kiertosuunnassa','Instantaneous emf in the chosen circuit direction','V'),(r'\mathrm d\Phi/\mathrm dt','Yhden kierroksen vuon muutosnopeus','Rate of change of flux through one turn','Wb/s')],
  'Tangentti Φ(t)-kuvaajaan antaa derivaatan. N on mukana kerran. Miinusmerkki toteuttaa Lenzin lain suhteessa valittuun normaaliin; pelkkä suuri vuo ei takaa jännitettä.',
  'The tangent to Φ(t) gives the derivative. Include N once. The minus sign implements Lenz’s law for the chosen normal; large flux alone does not ensure emf.','52–54')
F('generator','Pyörivä käämi ja generaattori','Rotating coil and generator',r'\Phi=AB\cos\omega t,\quad e=NAB\omega\sin\omega t,\quad e_0=NAB\omega',
  [('N,A','Kierrosmäärä ja yhden kierroksen ala','Number of turns and single-turn area','1; m²'),(r'\omega','Vakio kulmanopeus','Constant angular speed','rad/s'),('e_0','Induktiojännitteen huippuarvo','Peak induced emf','V')],
  'Homogeeninen B ja tasaisesti pyörivä käämi. Hetkellä t=0 pintanormaali on B:n suuntainen. Muu alkuasento muuttaa vaihetta, ei amplitudia.',
  'Uniform B and constant rotation. At t=0 the surface normal is parallel to B. Another initial angle changes phase, not amplitude.','55–57')
F('ac','Sinimuotoinen vaihtojännite ja virta','Sinusoidal voltage and current',r'u(t)=u_0\sin\omega t,\quad i(t)=i_0\sin(\omega t-\varphi),\quad \omega=2\pi f=\frac{2\pi}{T}',
  [('u_0,i_0','Jännitteen ja virran huippuarvot','Peak voltage and current','V; A'),(r'\varphi','Jännitteen ja virran vaihe-ero','Voltage–current phase difference','rad or °'),('f,T','Taajuus ja jaksonaika','Frequency and period','Hz; s')],
  'Vaihe-ero on nolla pelkälle ideaalivastukselle. Ajan mukana vaihtelevat pienet kirjaimet ja huippuarvot erotetaan tehollisarvoista U ja I.',
  'Phase difference is zero for an ideal resistor. Lowercase instantaneous quantities and peak values are distinct from rms U and I.','61–65')
F('rms','Teholliset arvot','Root-mean-square values',r'U=\frac{u_0}{\sqrt2},\qquad I=\frac{i_0}{\sqrt2}',
  [('U,I','Teholliset eli RMS-arvot','Rms voltage and current','V; A'),('u_0,i_0','Siniaallon huippuarvot','Sinusoidal peak values','V; A')],
  'Huippuarvon jakaminen √2:lla koskee puhdasta siniaaltoa. Yleinen RMS on hetkellisarvon neliön aikakeskiarvon neliöjuuri, ei itseisarvon keskiarvo.',
  'Dividing the peak by √2 applies to a pure sine wave. General rms is the square root of the time average of the squared instantaneous value, not the mean absolute value.','62–64')
F('resistor-power','Vastuksen keskimääräinen teho','Average resistor power',r'P=UI=I^2R=\frac{U^2}{R},\qquad p(t)=u(t)i(t)',
  [('P','Keskimääräinen pätöteho','Average real power','W'),('U,I','Tehollisarvot','Rms values','V; A'),('R','Resistanssi','Resistance','Ω'),('p(t)','Hetkellinen teho','Instantaneous power','W')],
  'P=UI koskee vaiheessa olevaa jännitettä ja virtaa, kuten ideaalista vastusta. Muulle kuormalle tarvitaan vaihe-ero tai tehokerroin.',
  'P=UI applies to in-phase voltage and current, as for an ideal resistor. Other loads require phase or power-factor information.','62–65')
F('impedance','Impedanssi','Impedance magnitude',r'Z=\frac UI',
  [('Z','Impedanssin suuruus','Impedance magnitude','Ω'),('U,I','Saman taajuuden tehollisarvot','Rms values at the same frequency','V; A')],
  'Sinimuotoinen vakiotila lineaarisessa piirissä. Z yhdistää resistiivisen ja reaktiivisen vaikutuksen; pelkkä Z ei kerro vaihe-eroa tai lämpötehoa.',
  'Sinusoidal steady state in a linear circuit. Z combines resistive and reactive effects; its magnitude alone does not specify phase or heat dissipation.','64–65')
F('power-factor','Vaihe-ero ja pätöteho','Phase and real power',r'P=UI\cos\varphi,\qquad S=UI',
  [('P','Pätöteho','Real power','W'),('S','Näennäisteho','Apparent power','VA'),(r'\cos\varphi','Tehokerroin sinimuotoisessa vakiotilassa','Power factor in sinusoidal steady state','1')],
  'Selittävä täydennys oppikirjan vaihe-erohuomautukseen. Sinimuotoinen jännite ja virta. Yleisille säröytyneille aalloille tehokerroin ei ole pelkkä cosφ.',
  'Explanatory supplement to the textbook phase caveat. Sinusoidal voltage and current. For distorted waveforms the power factor need not equal cosφ.','64–65',derived=True)
F('transformer','Ideaalimuuntajan suhteet','Ideal transformer ratios',r'\frac{U_1}{U_2}=\frac{N_1}{N_2}=\frac{I_2}{I_1},\qquad U_1I_1=U_2I_2',
  [('N_1,N_2','Ensiön ja toision kierrosmäärät','Primary and secondary turns','1'),('U_1,U_2','Jännitteiden tehollisarvot','Rms voltages','V'),('I_1,I_2','Virtojen tehollisarvot ideaalikuormituksessa','Rms currents under the ideal load model','A')],
  'Häviötön muuntaja, yhteinen muuttuva sydänvuo ja resistiivinen kuorma tässä tehomallissa. Kierrosmääräsuhde ei muuta taajuutta; tasainen tasajännite ei ylläpidä toisiojännitettä.',
  'Lossless transformer, shared changing core flux and a resistive load for this power model. Turns ratio does not change frequency; steady dc does not maintain secondary emf.','65–67')
F('loss','Siirtojohdon tehohäviö','Transmission-line loss',r'P_{\mathrm h}=I^2R,\qquad I=\frac PU',
  [(r'P_{\mathrm h}','Johtojen kokonaisresistanssin lämpöhäviö','Heating loss in total wire resistance','W'),('R','Mallinnetun virtapiirin johtoresistanssi','Wire resistance of the modelled circuit','Ω'),('P,U','Siirretty teho ja mallin jännite','Transmitted power and model voltage','W; V')],
  'Yksivaiheinen tai tasajännitteinen resistiivinen siirtomalli. Kiinteällä teholla jännitteen k-kertaistus pienentää I²R-häviön 1/k²-osaan, kun R säilyy.',
  'Single-phase resistive ac or dc transmission model. At fixed power, increasing voltage by k reduces I²R losses by 1/k² if R is unchanged.','68–70')
F('wien','Wienin siirtymälaki','Wien displacement law',r'\lambda_{\max}T=b,\qquad b\approx2.8978\times10^{-3}\,\mathrm{m\,K}',
  [(r'\lambda_{\max}','Aallonpituusspektrin huippu','Peak of a wavelength-domain spectrum','m'),('T','Absoluuttinen lämpötila','Absolute temperature','K')],
  'Mustan kappaleen aallonpituusyksikköä kohti esitetty spektri. Taajuusspektrin huippua ei muunneta tähän suoraan c=fλ:lla.',
  'Blackbody spectrum per unit wavelength. A frequency-spectrum peak does not convert directly to this peak with c=fλ.','11')
F('impedance-series','Sarjapiirin impedanssikolmio','Series impedance triangle',r'Z=\sqrt{R^2+X^2},\qquad\cos\varphi=\frac RZ',
  [('R','Sarjapiirin resistanssi','Series resistance','Ω'),('X','Sarjapiirin nettoreaktanssi','Net series reactance','Ω'),('Z','Impedanssin suuruus','Impedance magnitude','Ω')],
  'Sinimuotoinen lineaarinen sarjapiiri; reaktanssit yhdistetään etumerkillisesti. cosφ=R/Z seuraa kolmiosta. Tämä ei tarkoita kaikkien rinnakkaispiirien impedanssin olevan vähintään jokaisen vastuksen arvo.',
  'Linear sinusoidal series circuit; combine reactances with signs. cosφ=R/Z follows from the triangle. This does not imply every parallel circuit’s impedance exceeds each resistance.','64–65')
F('wire-loss','Johtimen resistanssi ja jännitehäviö','Wire resistance and voltage drop',r'R=\rho\frac{\ell}{A},\qquad\Delta U=IR',
  [(r'\rho','Materiaalin resistiivisyys','Material resistivity','Ω·m'),(r'\ell','Virran kulkureitin johdinpituus','Conductor path length','m'),('A','Johtimen poikkipinta-ala','Conductor cross-sectional area','m²')],
  'Tasalaatuinen johdin annetussa lämpötilassa. R:n on sisällettävä mallin koko meno–paluureitti tai se on määriteltävä vaihekohtaisesti kolmivaiheessa.',
  'Uniform conductor at the specified temperature. R must represent the model’s full return path or be explicitly defined per phase in a three-phase model.','68–69')
F('three-phase','Symmetrinen kolmivaihejärjestelmä','Balanced three-phase system',r'U_{\mathrm{line}}=\sqrt3U_{\mathrm{phase}},\quad P=\sqrt3U_{\mathrm{line}}I_{\mathrm{line}}\cos\varphi,\quad P_h=3I_{\mathrm{line}}^2R_{\mathrm{phase}}',
  [(r'U_{\mathrm{line}}','Kahden vaihejohtimen jännite, RMS','Line-to-line rms voltage','V'),(r'U_{\mathrm{phase}}','Vaiheen ja tähtipisteen jännite, RMS','Line-to-neutral rms voltage','V'),(r'R_{\mathrm{phase}}','Yhden vaihejohtimen resistanssi','Resistance of one phase conductor','Ω')],
  'Oppikirjan kolmivaihekäsitteen johdettu täsmennys symmetriseen sinimuotoiseen järjestelmään. Ei lähteen painettu kaavaryhmä. 230/400V-suhteessa on √3, huippu/RMS-suhteessa √2.',
  'Derived clarification of the textbook three-phase concept for a balanced sinusoidal system, not a printed source formula group. The230/400V ratio uses √3; peak/rms uses √2.','69',derived=True)
F('lc','LC-piirin resonanssitaajuus','LC resonant frequency',r'f_0=\frac1{2\pi\sqrt{LC}}',
  [('L','Kelan induktanssi','Inductance','H'),('C','Kondensaattorin kapasitanssi','Capacitance','F'),('f_0','Ideaalinen ominaistaajuus','Ideal natural frequency','Hz')],
  'Oppikirjan opetussuunnitelmaa laajentava lisätieto. Ideaalinen LC-piiri; häviöt, kuormitus ja hajasuureet voivat muuttaa todellisen piirin vastetta.',
  'Textbook enrichment beyond the stated syllabus. Ideal LC circuit; losses, loading and parasitics affect a real response.','74–75')
F('lc-energy','Sähköinen ja magneettinen energia LC-piirissä','Electric and magnetic energy in an LC circuit',r'E_C=\frac12CU^2,\qquad E_L=\frac12LI^2',
  [('E_C,E_L','Kondensaattorin ja kelan kenttäenergiat','Capacitor and inductor field energies','J'),('U,I','Hetkellinen jännite ja virta tässä energiayhtälössä','Instantaneous voltage and current in this energy relation','V; A')],
  'Lineaariset ideaaliosat. Tässä U ja I ovat kyseisen hetken arvot, eivät AC-teholaskun tehollisarvot. Häviöttömän vapaan LC-piirin kokonaisenergia säilyy.',
  'Ideal linear elements. Here U and I are instantaneous values, not rms quantities from ac power calculations. Total energy is constant for a lossless free LC circuit.','75')
F('dipole','Puoliaaltodipolin pituus','Half-wave dipole length',r'\ell\approx\frac{\lambda_0}{2}=\frac c{2f}',
  [(r'\ell','Dipolin kokonaispituus','Total dipole length','m'),(r'\lambda_0','Tyhjiöaallonpituus','Vacuum wavelength','m'),('f','Kantoaallon taajuus','Carrier frequency','Hz')],
  'Oppikirjan lisätiedon ideaalinen ohut dipoli. Todellista pituutta korjaavat päätyvaikutukset, rakenne, ympäristö ja materiaalit.',
  'Ideal thin-dipole model in the textbook enrichment. End effects, construction, surroundings and materials modify practical length.','75–77')
F('em-speed','Kenttävakiot ja aallon nopeus','Field constants and wave speed',r'c=\frac1{\sqrt{\varepsilon_0\mu_0}}',
  [(r'\varepsilon_0','Tyhjiön permittiivisyys','Vacuum permittivity','F/m'),(r'\mu_0','Tyhjiön permeabiliteetti','Vacuum permeability','H/m')],
  'Oppikirjan lisätiedon yhteys tyhjiön tasoaallolle. Aineessa nopeus ja häviöt riippuvat aineen taajuusriippuvasta vasteesta; älä käytä tyhjiövakiota aineen nopeuden selityksenä.',
  'Vacuum-wave relation from textbook enrichment. Material speed and losses depend on frequency-dependent material response; vacuum constants alone do not describe propagation in matter.','77')

LESSONS=[]
def E(fi,en,pfi,pen,steps,afi,aen,pages,adapted=True):
    return dict(title=B(fi,en),prompt=B(pfi,pen),steps=[dict(text=B(a,b),formula=r'\['+tex+r'\]' if tex else '') for a,b,tex in steps],answer=B(afi,aen),document=BOOK,pages=pages,adapted=adapted)

def L(id,group,title,summary,sections,concepts,warning,formulas,kinds,pages,example,extension=False):
    LESSONS.append(dict(id='fy7-'+id,group=group,title=B(*title),summary=B(*summary),sections=sections,
        concepts=[dict(title=B(a,b),body=B(c,d)) for a,b,c,d in concepts],warning=B(*warning),
        formulaCards=[FORMULAS[f] for f in formulas],figureKinds=[kinds] if isinstance(kinds,str) else kinds,
        readingReference=dict(document=BOOK,pages=pages),minutes=9,questions=[],example=example,extension=extension))

# Mathematical reading skills and optics. Examples with new numbers are marked
# authored, rather than attributed to an unsolved textbook exercise.
L('rates',0,('Muutosnopeus ja kuvaajan kulmakerroin','Rates of change and graph slopes'),
 ('Derivaatta kertoo paikallisen muutosnopeuden; induktiossa ratkaisevaa on vuon muutos eikä vuon suuruus.','A derivative gives a local rate; induction depends on changing flux rather than flux magnitude.'),[
 S('Mitä kulmakerroin mittaa?','What a slope measures',
 'Kuvaajan pystysuora muutos jaetaan vastaavalla vaakasuoralla muutoksella. Sekantti yhdistää kaksi pistettä ja antaa välin keskimääräisen muutosnopeuden. Tangentti kuvaa muutosta yhdessä hetkessä. Sama ajatus toimii paikalle, nopeudelle ja magneettivuolle, mutta tuloksen yksikkö muuttuu akselien mukaan.',
 'Divide a vertical change by the corresponding horizontal change. A secant joins two points and gives the average rate over an interval. A tangent describes the rate at one instant. The idea applies to position, velocity and magnetic flux, but the resulting unit depends on the axes.'),
 S('Etumerkki kuuluu tulokseen','The sign is part of the result',
 'Nousevan kuvaajan derivaatta on positiivinen ja laskevan negatiivinen. Vaakasuoran tangentin kohdalla hetkellinen muutosnopeus on nolla, vaikka itse suure olisi suuri. Etumerkillisen paikkakoordinaatin derivaatta on nopeuden komponentti. Se ei aina ole positiivinen vauhti, vaikka oppikirja yksinkertaistaa tätä sanallisesti.',
 'A rising graph has positive derivative and a falling graph negative derivative. A horizontal tangent means zero instantaneous rate even if the quantity itself is large. The derivative of a signed position coordinate is a velocity component. It is not necessarily a positive speed, despite the textbook’s verbal simplification.'),
 S('Yksiköt ja kuvaajasta mittaaminen','Units and graphical measurement',
 'Ajan funktiona esitetyn vuon kulmakertoimen yksikkö on Wb/s eli V. Piirrä tangentille riittävän suuri apukolmio ja lue erot asteikoilta. Asteikkoruudun pituus paperilla ei ole fysikaalinen muutos sellaisenaan. Mittauspisteiden kohina ja tangentin valinta aiheuttavat epävarmuutta.',
 'A flux-versus-time slope has unit Wb/s, equivalent to V. Use a sufficiently large slope triangle on the tangent and read changes from the scales. The physical length of a grid square is not itself a change in the quantity. Noisy measurements and tangent choice introduce uncertainty.'),
 S('Derivoinnista induktioon','From differentiation to induction',
 'Faradayn laissa jännite saadaan vuon derivaatasta ja kierrosmäärästä. Lineaarisesti muuttuva vuo tuottaa vakion jännitteen, vakio vuo nollajännitteen ja sinimuotoinen vuo vaiheeltaan siirtyneen sinijännitteen. Algebraa tärkeämpää on ensin tunnistaa, mikä muuttuu ja mihin suuntaan.',
 'Faraday’s law obtains emf from the flux derivative and number of turns. Linear flux change gives constant emf, constant flux gives zero emf, and sinusoidal flux gives a phase-shifted sinusoidal emf. Before differentiating algebraically, identify what changes and in which direction.')],
 [('Arvo ja muutos','Value and change','Suuri Φ ei tarkoita suurta e:tä: vuon pitää muuttua.','Large Φ does not imply large e: the flux must change.'),('Keskiarvo ja hetki','Interval and instant','ΔΦ/Δt ja dΦ/dt ovat samat vain vakion muutosnopeuden tapauksessa.','ΔΦ/Δt and dΦ/dt agree throughout an interval only for a constant rate.')],
 ('Älä hukkaa etumerkkiä tai akselien yksiköitä kulmakerrointa lukiessa.','Keep the sign and axis units when reading a slope.'),['rate'],'rates','7–8',
 E('Putoavan kappaleen paikkafunktio','Position of a falling object','Oppikirjan malli h(t)=h₀−½gt², g=9,81 m/s². Tarkastellaan hetkeä t=2,0 s ennen osumista maahan.','The textbook model is h(t)=h₀−½gt² with g=9.81 m/s². Consider t=2.0 s before impact.',[
 ('Korkeus pienenee, joten nopeuden komponentti on negatiivinen.','Height decreases, so the velocity component is negative.',r'v_h(t)=\frac{\mathrm dh}{\mathrm dt}=-gt'),
 ('Sijoitetaan aika; vauhti on komponentin itseisarvo.','Insert time; speed is the component magnitude.',r'v_h(2.0\,\mathrm s)=-19.62\,\mathrm{m/s},\quad |v_h|\approx19.6\,\mathrm{m/s}')],
 'Liike on alaspäin noin 19,6 m/s; negatiivinen merkki ei tarkoita negatiivista vauhtia.','The object moves downwards at about 19.6 m/s; the negative sign is a direction.','7–8'))

L('em-waves',1,('Valo sähkömagneettisena aaltona','Light as an electromagnetic wave'),
 ('Valo on poikittaista kenttien aaltoliikettä, joka kuljettaa energiaa ja etenee myös tyhjiössä.','Light is a transverse field wave that transfers energy and propagates through vacuum.'),[
 S('Värähtelevät kentät','Oscillating fields',
 'Etenevässä tasoaallossa sähkökenttä E ja magneettikenttä B ovat kohtisuorassa toisiaan sekä etenemissuuntaa vastaan. Ne eivät ole ainehiukkasten mekaanista poikittaisliikettä. Sähkömagneettinen aalto voi edetä tyhjiössä, kun taas ääni tarvitsee väliaineen. Kuvaan piirretty sinikäyrä esittää kenttäarvoa, ei valonsäteen mutkittelevaa rataa.',
 'In a travelling plane wave, E and B are perpendicular to each other and to propagation. They are not transverse mechanical displacements of material particles. Electromagnetic waves can travel through vacuum, whereas sound needs a medium. A drawn sinusoid represents a field value, not a wavy trajectory followed by a light ray.'),
 S('Taajuus, jaksonaika ja aallonpituus','Frequency, period and wavelength',
 'Taajuus kertoo värähdysten määrän sekunnissa ja jaksonaika yhden värähdyksen keston. Aallonpituus on samanvaiheisten kohtien välimatka yhdessä hetkessä. Kun taajuus kasvaa samassa aineessa ja nopeus säilyy, aallonpituus lyhenee. Rajapinnassa lähde määrää taajuuden, joten aallonpituus mukautuu aineen nopeuteen.',
 'Frequency counts oscillations per second; period is the time for one oscillation. Wavelength is the spacing of equal-phase points at one instant. At fixed speed in one medium, increasing frequency shortens wavelength. Across an interface the source fixes frequency, so wavelength adjusts to the medium’s speed.'),
 S('Yksi spektri, monia sovelluksia','One spectrum, many applications',
 'Radioaallot, mikroaallot, infrapuna, näkyvä valo, ultravioletti, röntgen ja gamma ovat samaa sähkömagneettista aaltoliikettä eri taajuusalueilla. Aluerajat ovat osin sopimuksia. Radio viestii, mikroaaltoja käytetään tutkiin, infrapuna liittyy lämpökuvaukseen ja röntgen läpäisykuvaukseen. Aineen vaste riippuu taajuudesta ja rakenteesta.',
 'Radio, microwave, infrared, visible, ultraviolet, X-ray and gamma radiation are electromagnetic waves in different frequency ranges. Some boundaries are conventional. Applications include radio communication, radar, thermal imaging and transmission imaging. Material response depends on frequency and structure.'),
 S('Aalto- ja sädemallit','Wave and ray models',
 'Sädeoptiikka sopii tilanteeseen, jossa pinnat ja aukot ovat suuria aallonpituuteen nähden. Aaltomallia tarvitaan interferenssiin, diffraktioon ja polarisaatioon. Malli valitaan selitettävän havainnon mukaan. Absorboituva säteily voi lämmittää ainetta; ionisoituminen puolestaan riippuu yksittäisen vuorovaikutuksen energiasta ja kuuluu tarkemmin FY8:aan.',
 'Ray optics works when surfaces and apertures are large compared with wavelength. Wave theory is needed for interference, diffraction and polarisation. Choose a model for the observation being explained. Absorbed radiation can heat matter; ionisation depends on individual interaction energies and is developed further in FY8.')],
 [('Tyhjiössä sama c','Same c in vacuum','Eri spektrialueiden aallot etenevät tyhjiössä samalla nopeudella.','Different spectral ranges propagate at the same vacuum speed.'),('Väliaine muuttaa λ:aa','A medium changes λ','Veden sininen valo ei hidastu siksi, että sen taajuus muuttuisi rajalla.','Blue light slows in water without changing its frequency at the interface.')],
 ('Älä sekoita kentän värähtelysuuntaa aallon etenemissuuntaan.','Separate the field oscillation direction from propagation.'),['wave','index'],['em-waves','spectrum'],'9–12',
 E('Näkyvän valon taajuus','Frequency of visible light','Selittävä laskuesimerkki oppikirjan aaltomallista: tyhjiöaallonpituus on 600 nm.','An authored illustration of the textbook wave model uses vacuum wavelength 600 nm.',[
 ('Muunnetaan nanometrit metreiksi.','Convert nanometres to metres.',r'\lambda_0=600\times10^{-9}\,\mathrm m'),
 ('Jaetaan tyhjiön nopeus aallonpituudella.','Divide vacuum speed by wavelength.',r'f=\frac c{\lambda_0}=4.9965\times10^{14}\,\mathrm{Hz},\quad T=\frac1f\approx2.00\,\mathrm{fs}')],
 'Taajuus on noin 5,00×10¹⁴ Hz. Aineeseen siirryttäessä tämä taajuus säilyy.','The frequency is about 5.00×10¹⁴ Hz and remains the same on entering a stationary medium.','9–12',False))

L('thermal-spectra',1,('Lämpösäteily ja mustan kappaleen spektri','Thermal radiation and blackbody spectra'),
 ('Lämpötila muuttaa säteilyn kokonaismäärää ja siirtää aallonpituusspektrin huippua.','Temperature changes total emission and shifts the wavelength-spectrum peak.'),[
 S('Kaikki lämpimät kappaleet säteilevät','Warm objects radiate',
 'Aineen lämpöliikkeeseen liittyy sähkömagneettista säteilyä. Huoneenlämpöinen kappale säteilee pääasiassa infrapuna-alueella, vaikka se ei hehku näkyvästi. Kappale samalla absorboi ympäristön säteilyä. Nettolämmönsiirto riippuu molemmista suunnista: lämpötasapaino ei tarkoita säteilyn loppumista.',
 'Thermal motion is associated with electromagnetic emission. An object at room temperature emits mainly infrared even without visible glow. It also absorbs environmental radiation. Net heat transfer depends on both directions: thermal equilibrium does not mean radiation has stopped.'),
 S('Ideaalinen musta kappale','The ideal blackbody',
 'Musta kappale absorboi kaiken siihen tulevan säteilyn. Sen lämpötasapainon emissiospektri määräytyy vain lämpötilasta. Todellisen pinnan emissiivisyys voi riippua aallonpituudesta. Musta nimi ei tarkoita, että kuuma kappale näyttäisi aina mustalta: riittävän korkea lämpötila tuottaa näkyvää hehkua.',
 'A blackbody absorbs all incident radiation. Its equilibrium emission spectrum depends only on temperature. Real-surface emissivity can depend on wavelength. “Black” does not mean a hot object always appears black: sufficiently high temperature produces visible glow.'),
 S('Huipun ja pinta-alan tulkinta','Interpreting peak and area',
 'Lämpötilan noustessa aallonpituusspektrin huippu siirtyy lyhyempiin aaltoihin ja käyrän alle jäävä kokonaisala kasvaa. Huippu ei ole ainoa säteilevä aallonpituus. Tarkista, ovatko käyrät samalla asteikolla vai erikseen normitettuja. Taajuuden mukaan esitetyn spektrin huippu ei vastaa suoraan aallonpituusspektrin huippua.',
 'As temperature rises, the wavelength-spectrum peak moves to shorter waves and the total area grows. The peak is not the only emitted wavelength. Check whether curves share a scale or are individually normalised. A frequency-domain peak does not directly map to the wavelength-domain peak.'),
 S('Wienin laki lämpötilan arvioinnissa','Estimating temperature with Wien’s law',
 'Wienin siirtymälaki yhdistää mustan kappaleen aallonpituushuipun absoluuttiseen lämpötilaan. Käytä kelvineitä ja metrejä. Todellisessa mittauksessa aineen absorptio, pinnan emissiivisyys ja laitteen vaste voivat vääristää havaittua huippua. FY7 tarvitsee tämän spektrin tulkinnan; kvanttifysikaalinen selitys syvenee FY8:ssa.',
 'Wien’s law connects a blackbody wavelength peak to absolute temperature. Use kelvin and metres. Absorption, emissivity and detector response can shift the observed peak in a real measurement. FY7 requires this spectral interpretation; FY8 develops its quantum explanation.')],
 [('Jatkumo','Continuum','Lämpösäteily voi olla jatkuvaa spektriä; se ei ole vain kasa erottumattomia atomiviivoja.','Thermal emission can be a continuum, not merely unresolved atomic lines.'),('Lämpötila','Temperature','Celsiusasteiden käyttäminen Wienin laissa antaa väärän tuloksen.','Using Celsius values in Wien’s law gives an incorrect result.')],
 ('Pelkkä spektrin korkein piste ei kuvaa koko säteilytehoa.','The highest spectral point does not represent total radiant power.'),['wien'],'thermal-spectrum','10–12',
 E('Spektrihuippu lämpömittarina','Using a spectral peak as a thermometer','Oppikirjan Wienin mallin selittävä sovellus: huippu on 10 µm.','An authored application of the textbook Wien model has a peak at 10 µm.',[
 ('Muunnetaan mikrometrit metreiksi.','Convert micrometres to metres.',r'T=\frac{2.8978\times10^{-3}\,\mathrm{m\,K}}{10\times10^{-6}\,\mathrm m}=289.78\,\mathrm K'),
 ('Muunnetaan vasta lopuksi Celsiusasteisiin.','Convert to Celsius only at the end.',r't=289.78-273.15=16.63\,{}^\circ\mathrm C')],
 'Mustan kappaleen mallissa lämpötila on noin 290 K eli 17 °C.','The blackbody-model temperature is about 290 K or 17 °C.','11',False))

L('polarisation',1,('Polarisaatio','Polarisation'),
 ('Polarisaatio kuvaa sähkökentän värähtelysuuntaa ja osoittaa valon poikittaisuuden.','Polarisation describes the electric-field oscillation and demonstrates light’s transverse nature.'),[
 S('Sähkökentän suunta','Electric-field direction',
 'Lineaarisesti polarisoidun tasoaallon sähkökenttä värähtelee yhdessä suunnassa etenemissuuntaa vastaan kohtisuorassa tasossa. Polarisoimattomassa valossa suunta vaihtelee epäsäännöllisesti. Polarisaatio ei tarkoita valonsäteen suunnan valintaa eikä positiivisen ja negatiivisen sähkövarauksen erottamista kahdeksi säteeksi.',
 'The electric field of a linearly polarised plane wave oscillates along one direction transverse to propagation. In unpolarised light the direction varies irregularly. Polarisation does not mean selecting the ray direction or separating positive and negative charges into two beams.'),
 S('Polarisaattori ja analysaattori','Polariser and analyser',
 'Ideaalinen lineaarinen polarisaattori läpäisee sähkökentän komponentin läpäisyakselinsa suunnassa. Toinen polarisaattori tutkii syntyneen valon polarisaatiota. Samansuuntaiset akselit läpäisevät enemmän kuin ristikkäiset; kohtisuorat akselit sammuttavat ideaalisen lineaarisen komponentin. Todellisissa kalvoissa on häviöitä ja vuotoa.',
 'An ideal linear polariser transmits the electric-field component along its transmission axis. A second polariser analyses the resulting light. Parallel axes transmit more than crossed axes; perpendicular axes extinguish an ideal linear component. Real films have losses and imperfect extinction.'),
 S('Miksi tämä osoittaa poikittaisuutta?','Why this reveals a transverse wave',
 'Etenemissuuntaa vastaan kohtisuorassa tasossa on eri mahdollisia värähtelysuuntia, joita suodin voi erotella. Pitkittäisessä äänessä aine värähtelee etenemissuunnassa, joten samanlaista poikittaissuunnan suodatusta ei ole. Polarisaatio tukee aaltomallia eikä edellytä tässä fotonien yksityiskohtaista kvanttikuvausta.',
 'The plane transverse to propagation has different oscillation directions a filter can distinguish. In longitudinal sound, material oscillates along propagation, so the same transverse-direction filtering is unavailable. Polarisation supports the wave model without requiring a detailed photon treatment here.'),
 S('Sovellukset','Applications',
 'Heijastunut häikäisy voi olla osittain polarisoitunutta, joten sopivasti suunnattu polarisoiva aurinkolasi vähentää sitä. Nestekidenäytössä sähkökenttä muuttaa optista vaikutusta polarisaattorien välissä. Kaikki heijastunut valo ei ole täydellisesti polarisoitunutta: vaikutus riippuu pinnasta, tulokulmasta ja aineista.',
 'Reflected glare can be partially polarised, so appropriately oriented polarising sunglasses reduce it. In a liquid-crystal display, an electric field changes the optical response between polarisers. Reflected light is not always completely polarised; the effect depends on surface, incidence angle and materials.')],
 [('Akseli ja säde','Axis and ray','Läpäisyakseli on sähkökentän valittu suunta, ei valon etenemisreitti.','A transmission axis selects field orientation, not the ray path.'),('Ristikkäiset kalvot','Crossed filters','Ideaalinen nollatulos edellyttää myös oikeaa polarisaatiotilaa.','Ideal extinction also requires the appropriate polarisation state.')],
 ('Älä sekoita magneetin napaisuutta valon polarisaatioon.','Do not confuse magnetic polarity with optical polarisation.'),[],'polarisation','12–13',
 E('Kahden suotimen tulkinta','Interpreting two filters','Oppikirjan polarisaattorimallissa valo kulkee kahden ideaalisen lineaarisen suotimen läpi.','The textbook polariser model uses two ideal linear filters.',[
 ('Ensimmäinen suodin valitsee sähkökentän komponentin läpäisyakselinsa suunnassa.','The first filter selects the electric-field component along its axis.',''),
 ('Kun toista kierretään kohtisuoraksi, sen läpäisyakselin suuntainen komponentti häviää.','Rotating the second axis perpendicular removes its transmitted component.','')],
 'Ristikkäisillä ideaalisuotimilla läpäisy on nolla. Syynä on kenttäkomponentin suodatus.','Ideal crossed filters transmit zero because the selected field component vanishes.','13'))

L('colour',1,('Värit: valo ja pigmentit','Colour: light and pigments'),
 ('Valojen yhdistäminen lisää spektrikomponentteja; suotimet ja pigmentit poistavat niitä.','Mixing lights adds spectral components; filters and pigments remove them.'),[
 S('Väri on havainto spektristä','Colour is a response to a spectrum',
 'Näköaisti muodostaa värihavainnon silmään tulevan spektrin ja tappisolujen vasteiden perusteella. Yksi aallonpituus voi tuottaa spektrivärin, mutta sama värihavainto voi syntyä usean aallonpituuden yhdistelmästä. Valkoinen ei tarkoita yhtä erityistä aallonpituutta eikä kaikkien sekoitusten spektrien tarvitse olla identtisiä.',
 'Colour perception depends on the spectrum reaching the eye and cone-cell responses. A single wavelength can produce a spectral colour, but a mixture can produce a similar perception. White is not one special wavelength, and spectra that look alike need not be identical.'),
 S('Additiivinen RGB','Additive RGB',
 'Valonlähteiden punainen, vihreä ja sininen ovat additiivisen sekoituksen perusvärit. Punainen ja vihreä voivat näyttää keltaiselta, vihreä ja sininen syaanilta, punainen ja sininen magentalta. Sopivilla voimakkuuksilla kolme yhdessä näyttää valkoiselta. Näyttö hyödyntää tätä lisäämällä eri kanavien valoa.',
 'Red, green and blue are the additive primaries for light sources. Red plus green can appear yellow, green plus blue cyan, and red plus blue magenta. Appropriate intensities of all three appear white. Displays use this by adding light from separate channels.'),
 S('Subtraktiivinen CMY','Subtractive CMY',
 'Pigmentti tai suodin absorboi osan tulevasta valosta. Ideaalinen syaani poistaa punaista, magenta vihreää ja keltainen sinistä. Kerroksia yhdistämällä spektristä jää vähemmän jäljelle. Todelliset painovärit eivät ole ideaalisia, ja mustaa käytetään kontrastin sekä käytännöllisen painotuloksen parantamiseen.',
 'A pigment or filter absorbs part of the incident light. Ideal cyan removes red, magenta removes green and yellow removes blue. Combining layers leaves less of the original spectrum. Real inks are imperfect, and black is added for contrast and practical print quality.'),
 S('Valaistus muuttaa kappaleen väriä','Illumination changes object colour',
 'Pinta voi heijastaa vain sellaisia komponentteja, joita siihen tulee. Punaiselta valkoisessa valossa näyttävä pinta voi näyttää tummalta sinisessä valossa, jos se absorboi sinistä voimakkaasti. Selityksessä tarvitaan sekä lähteen spektri että materiaalin heijastus- tai läpäisyominaisuus.',
 'A surface can reflect only components present in its illumination. An object that appears red under white light may appear dark under blue light if it strongly absorbs blue. An explanation therefore needs both the source spectrum and material reflectance or transmission.')],
 [('Valo lisää','Light adds','Keltaiselta näyttävä RGB-sekoitus voi sisältää punaista ja vihreää ilman keltaista spektriviivaa.','A yellow-looking RGB mixture can contain red and green without a yellow spectral line.'),('Suodin poistaa','A filter subtracts','Sininen suodin ei luo sinistä valoa lähteeseen, jossa sitä ei ole.','A blue filter does not create blue light absent from the source.')],
 ('Älä käytä maalin sekoitussääntöjä valonlähteiden sekoittamiseen.','Do not apply pigment-mixing rules to light-source mixtures.'),[],'colour','13–14',
 E('Keltainen valo ja keltainen suodin','Yellow light and a yellow filter','Oppikirjan additiivinen ja subtraktiivinen malli yhdistetään selittävässä esimerkissä.','An authored illustration combines the textbook additive and subtractive models.',[
 ('Punainen ja vihreä näyttökanava voivat yhdessä näyttää keltaiselta.','Red and green display channels can together appear yellow.',''),
 ('Ideaalinen keltainen suodin valkoisen valon edessä poistaa sinistä ja läpäisee punaista sekä vihreää.','An ideal yellow filter in white light removes blue while transmitting red and green.','')],
 'Sama värihavainto syntyy eri prosesseilla: valoa lisätään tai sen komponentteja poistetaan.','Similar perceived colour arises by different processes: adding light or removing components.','13–14',False))

L('photometry',1,('Valovirta ja valaistusvoimakkuus','Luminous flux and illuminance'),
 ('Lumen kertoo valovirrasta, luksi pinnan valaistuksesta ja watti säteilytehosta.','Lumens describe luminous flux, lux surface illumination and watts radiant power.'),[
 S('Näköaistin painottama teho','Visually weighted power',
 'Säteilyteho watteina kertoo energiasta aikayksikössä. Valovirta lumeneina painottaa näkyvää säteilyä silmän herkkyyden mukaan. Samat wattimäärät eri spektrialueilla eivät siksi tuota samoja lumenmääriä. Lampun ottama sähköteho ei myöskään ole sen valovirtalukema.',
 'Radiant power in watts measures energy per time. Luminous flux in lumens weights visible radiation by visual sensitivity. Equal radiant watts at different wavelengths need not give equal lumens. A lamp’s electrical input power is also distinct from its luminous-flux rating.'),
 S('Mitä pinnalle saapuu?','What reaches the surface?',
 'Valaistusvoimakkuus saadaan jakamalla pintaan osuva valovirta pinta-alalla. Suureen yksikkö on luksi. Sama valovirta levitettynä kaksinkertaiselle alalle puolittaa keskimääräisen valaistuksen. Epätasaisesti valaistulla pinnalla kaava kuvaa keskiarvoa, ei joka kohdan paikallista arvoa.',
 'Illuminance is luminous flux arriving at a surface divided by its area, measured in lux. Spreading the same flux over twice the area halves average illuminance. On a nonuniform surface the equation gives an average rather than every local value.'),
 S('Etäisyys ja tulokulma','Distance and incidence',
 'Pistemäisestä lähteestä samaan avaruuskulmaan lähtevä valo jakautuu etäisyyden neliön mukana kasvavalle alalle. Siksi valaistus heikkenee kääntäen etäisyyden neliöön, kun muut olot säilyvät. Vinolle pinnalle valo leviää suuremmalle alalle, joten myös pinnan suunta on huomioitava.',
 'Light emitted into a fixed solid angle spreads across an area growing with distance squared. Illuminance therefore falls as inverse distance squared when other conditions are fixed. Oblique incidence spreads light over a larger surface area, so orientation also matters.'),
 S('Mittauksen selittäminen','Explaining a measurement',
 'Kirjaa lähteen ja mittarin välimatka, mittauspinnan asento sekä taustavalaistus. Vähennä mitattu tausta ennen etäisyyslain testaamista. Lähellä laajaa valaisinta pistelähdemalli voi epäonnistua. Valaistusmittarin spektrivaste ja heijastukset voivat myös vaikuttaa havaintoon.',
 'Record source-to-meter distance, detector orientation and background illumination. Subtract measured background before testing the distance law. Close to a large lamp, the point-source model may fail. Detector spectral response and reflections can also affect readings.')],
 [('Kaksi Φ:tä','Two meanings of Φ','Fotometriassa Φ:n yksikkö on lm; magneettivuossa Wb. Asiayhteys ratkaisee.','Photometric Φ has unit lm; magnetic Φ has unit Wb. Context determines the meaning.'),('Nelinkertainen ala','Fourfold area','Etäisyyden kaksinkertaistus antaa pistelähteelle neljäsosan valaistuksesta.','Doubling point-source distance gives one quarter of the illuminance.')],
 ('Älä jaa lampun koko valovirtaa mielivaltaisella pöydän alalla, ellei koko valovirta osu siihen.','Do not divide total lamp flux by a desk area unless all that flux reaches the desk.'),['illuminance','inverse-square'],'photometry','14–15',
 E('Lamppu kauemmaksi','Moving a lamp farther away','Oppikirjassa pistemäisen lampun valaistus on 400 lx yhden metrin etäisyydellä. Etäisyys kasvaa kahteen metriin samassa suunnassa.','The textbook point lamp gives 400 lx at one metre. Distance grows to two metres along the same direction.',[
 ('Suhteutetaan etäisyydet ja korotetaan suhde toiseen potenssiin.','Form and square the distance ratio.',r'E_2=400\,\mathrm{lx}\left(\frac{1.0\,\mathrm m}{2.0\,\mathrm m}\right)^2=100\,\mathrm{lx}')],
 'Valaistus on 100 lx mallin oletuksilla. Se ei puolitu vaan pienenee neljäsosaan.','Illuminance is 100 lx under the model assumptions: one quarter, not one half.','15'))

L('reflection-refraction',1,('Heijastuminen ja taittuminen','Reflection and refraction'),
 ('Mittaa kulmat normaalista; taajuus säilyy rajapinnassa mutta nopeus ja aallonpituus voivat muuttua.','Measure angles from the normal; frequency persists across a boundary while speed and wavelength can change.'),[
 S('Normaali on vertailusuunta','The normal is the reference',
 'Piirrä rajapinnan kohtaamispisteeseen pintaa vastaan kohtisuora normaali. Heijastuskulma on sama kuin tulokulma, molemmat normaalista mitattuina. Tasainen pinta antaa säännöllisen heijastuksen, karhea pinta hajottaa säteitä eri suuntiin. Paikallinen heijastuslaki pätee silti pinnan pienissä osissa.',
 'Draw a normal perpendicular to the interface at the meeting point. Reflection and incidence angles are equal, both measured from that normal. A smooth surface gives specular reflection; a rough surface scatters rays in many directions. The local reflection law still holds at individual small facets.'),
 S('Taittuminen seuraa nopeuden muutoksesta','Refraction follows a speed change',
 'Aineen taitekerroin n=c/v kuvaa valon vaihenopeutta suhteessa tyhjiöön. Kun valo siirtyy suuremman n:n aineeseen, se hidastuu ja taittuu kohti normaalia. Pienempään n:ään siirryttäessä säde taittuu normaalista poispäin. Kohtisuora tulo ei muuta suuntaa, vaikka nopeus muuttuu.',
 'Refractive index n=c/v describes phase speed relative to vacuum. Entering a higher-n medium slows light and bends it towards the normal. Entering a lower-n medium bends it away. Normal incidence does not change direction even though speed can change.'),
 S('Mikä säilyy rajalla?','What stays the same?',
 'Tavanomaisessa paikallaan olevien aineiden rajapinnassa värähtelyjen ajallinen jatkuvuus säilyttää taajuuden. Koska v=fλ, aallonpituus muuttuu nopeuden mukana. Rajapinnassa osa energiasta voi heijastua ja osa läpäistä. Taittumislaki määrää suunnan, ei yksin heijastuneen ja läpäisseen tehon suhdetta.',
 'At an ordinary boundary between stationary media, temporal continuity preserves frequency. Since v=fλ, wavelength changes with speed. Energy can be partly reflected and partly transmitted. Snell’s law gives direction but does not alone give reflected and transmitted power fractions.'),
 S('Laskun ja piirroksen tarkistus','Checking calculation and ray sketch',
 'Valitse n₁ tulopuolelle ja n₂ toiselle puolelle. Ratkaise ensin sinα₂ ja ota vasta sitten käänteissini oikeassa kulmayksikössä. Tarkista piirroksesta, onko taittuminen kohti normaalia vai siitä poispäin. Jos siniarvo ylittää yhden, tavallista taittunutta sädettä ei ole: tutki kokonaisheijastuksen ehdot.',
 'Assign n₁ to the incident medium and n₂ to the second. Solve for sinα₂ before applying inverse sine in the correct angle mode. Check whether the sketch bends towards or away from the normal. If the required sine exceeds one, no ordinary transmitted ray exists: test total internal reflection.')],
 [('Pintaan annettu kulma','Angle given to a surface','Pintaan nähden annettu 20° tarkoittaa normaaliin nähden 70°:ta.','An angle of 20° to the surface is 70° to the normal.'),('Suunnan palautuvuus','Reversible paths','Valon säde voi kulkea saman reitin vastakkaiseen suuntaan samassa ainejärjestelyssä.','A ray can retrace the path in reverse through the same stationary media.')],
 ('Taitekerroin ei ole yksiköllinen nopeus eikä taajuus vaihdu siksi, että n muuttuu.','Index is dimensionless; changing n does not itself change frequency.'),['reflection','snell','index'],'reflection-refraction','15–18',
 E('Sininen valo veteen','Blue light entering water','Oppikirja käyttää n_ilma=1,000278, n_vesi=1,337 ja tulokulmaa 48°.','The textbook uses n_air=1.000278, n_water=1.337 and incidence angle 48°.',[
 ('Lasketaan nopeus veden taitekertoimesta.','Calculate speed from the water index.',r'v=\frac{299792458}{1.337}\,\mathrm{m/s}\approx2.2423\times10^8\,\mathrm{m/s}'),
 ('Sijoitetaan normaalista mitatut kulmat taittumislakiin.','Use normal-referenced angles in Snell’s law.',r'\alpha_2=\arcsin\!\left(\frac{1.000278}{1.337}\sin48^\circ\right)\approx33.78^\circ')],
 'Valo taittuu kohti normaalia kulmaan 33,8°. Taajuus säilyy.','The ray bends towards the normal to 33.8° while retaining its frequency.','17'))

L('dispersion',1,('Dispersio ja prisma','Dispersion and prisms'),
 ('Taitekertoimen taajuusriippuvuus erottaa valkoisen valon komponentit eri suuntiin.','Frequency-dependent refractive index sends components of white light in different directions.'),[
 S('Miksi prisma erottaa värit?','Why a prism separates colours',
 'Tavallisen lasin taitekerroin on näkyvällä alueella yleensä suurempi siniselle kuin punaiselle. Sama tulokulma tuottaa siksi eri taittumiskulmat. Prismassa rajapintoja on kaksi ja ne eivät ole yhdensuuntaiset, joten värien kokonaispoikkeamat eroavat. Tyhjiössä kaikki värit kulkevat samalla nopeudella.',
 'Ordinary glass generally has a larger visible-light index for blue than red. Equal incidence therefore gives different refraction angles. A prism has two nonparallel interfaces, making total deviations different. All colours have the same speed in vacuum.'),
 S('Ratkaise kaksi rajapintaa','Solve both interfaces',
 'Ensimmäisellä pinnalla taittuminen määrää sisäkulman. Prisman kärjen geometria antaa toisen pinnan tulokulman: kolmion avulla sisäkulmien summa on prisman kärjen kulma. Sovella Snellin lakia uudelleen lasista ilmaan. Jokainen väri lasketaan omalla taitekertoimellaan alusta loppuun.',
 'Refraction at the first face sets an internal angle. Prism geometry gives incidence at the second face: the two internal normal-referenced angles sum to the apex angle. Apply Snell’s law again from glass to air. Calculate each colour using its own index at both faces.'),
 S('Ero diffraktiohilaan','Difference from a diffraction grating',
 'Prisma erottaa värit aineen taitekertoimen aallonpituusriippuvuudella. Hila erottaa ne kulkumatkaeroon perustuvalla interferenssillä. Saman ensimmäisen kertaluvun hilassa pidempi aallonpituus yleensä antaa suuremman kulman, kun taas tavallisessa prismassa sininen poikkeaa enemmän. Molemmilla voidaan tutkia spektrejä, mutta malli on eri.',
 'A prism separates colours through material dispersion. A grating separates them through path-difference interference. In a fixed first grating order longer wavelength usually gives a larger angle, whereas blue usually deviates more in ordinary glass. Both analyse spectra through different mechanisms.'),
 S('Aaltojen ja värien rajaukset','Limits of the simple colour model',
 'Taitekertoimessa käytetty aallonpituus ilmoitetaan usein tyhjiöarvona, vaikka nopeus koskee ainetta. Valkoinen valo sisältää laajan spektrin eikä vain kolmea piirrettyä sädettä. Kolmen säteen kuva on valittujen komponenttien periaatekuva, ei osoitus muun spektrin puuttumisesta.',
 'The wavelength used to specify refractive index is often the vacuum wavelength even though speed refers to the material. White light contains a broad spectrum rather than just three drawn rays. A three-ray sketch shows selected components, not an absence of all others.')],
 [('Kaksi normaalia','Two normals','Jokaisella prisman pinnalla on oma normaali ja omat kulmat.','Each prism face has its own normal and angles.'),('Vakio f','Fixed f','Yhden värin taajuus säilyy molemmilla pinnoilla.','Each component retains its frequency at both faces.')],
 ('Älä käytä ensimmäisen pinnan tulokulmaa suoraan toisella pinnalla.','Do not reuse the first incidence angle at the second face.'),['snell','index'],'dispersion','18–19',
 E('Punaisen ja sinisen erkaneminen','Separation of red and blue','Oppikirjan kruunulasiprismassa kärjen kulma on 60° ja tulokulma 70°. Sinisen n_lasi=1,516, n_ilma=1,0002781; punaisen 1,507 ja 1,0002753.','The textbook crown-glass prism has apex angle 60° and incidence70°. Blue indices are1.516 and1.0002781; red indices1.507 and1.0002753.',[
 ('Ratkaistaan sisäkulma erikseen molemmille väreille.','Solve the internal angle for each colour.',r'\beta=\arcsin[(n_{\mathrm{ilma}}/n_{\mathrm{lasi}})\sin70^\circ]'),
 ('Toisen pinnan sisäkulma on 60°−β. Lasketaan lähtökulmat.','Second-face internal incidence is 60°−β. Calculate exit angles.',r'\alpha_{\mathrm{ulos}}=\arcsin[(n_{\mathrm{lasi}}/n_{\mathrm{ilma}})\sin(60^\circ-\beta)]'),
 ('Vähennetään samaan ulkopinnan normaaliin suhteutetut lähtökulmat.','Subtract exit angles referred to the same outgoing normal.',r'\Delta\alpha\approx0.69^\circ')],
 'Säteiden välinen kulma on noin 0,69°. Sininen poikkeaa enemmän tässä lasissa.','The rays separate by about0.69°. Blue is more strongly deviated in this glass.','18–19'))

L('total-reflection',1,('Kokonaisheijastus ja valokuitu','Total internal reflection and optical fibres'),
 ('Kokonaisheijastus tarvitsee suuremmasta taitekertoimesta pienempään kulkevan valon ja riittävän suuren tulokulman.','Total internal reflection requires travel from higher to lower index above the critical angle.'),[
 S('Rajakulman synty','The critical angle',
 'Kun valo tulee suuremman n:n aineesta pienemmän n:n aineeseen, taittunut säde poikkeaa normaalista. Tulokulman kasvaessa taittumiskulma saavuttaa 90°. Tämä määrittää rajakulman. Vielä suuremmalla tulokulmalla Snellin laki vaatisi siniarvon yli yhden, joten etenevää taittunutta sädettä ei synny.',
 'When light enters lower n from higher n, it refracts away from the normal. Increasing incidence eventually brings refraction to90°, defining the critical angle. Above it, Snell’s law would require sine greater than one, so no propagating refracted ray exists.'),
 S('Heijastuksen ehtoja','Conditions for reflection',
 'Kaksi ehtoa tarvitaan yhtä aikaa: n₁>n₂ ja tulokulma suurempi kuin rajakulma. Normaalista mitattu rajakulma on arcsin(n₂/n₁). Rajalla taittunut suunta on pintaa pitkin. Pienemmästä n:stä suurempaan ei synny tämän mekanismin kokonaisheijastusta millään tulokulmalla.',
 'Both n₁>n₂ and incidence above the critical angle are required. The normal-referenced critical angle is arcsin(n₂/n₁). At the limit the refracted direction is along the surface. Entry from lower to higher n cannot produce this mechanism at any incidence angle.'),
 S('Valokuidun toiminta','How a fibre guides light',
 'Kuidun ytimen taitekerroin on kuoren taitekerrointa suurempi. Sopivissa suunnissa etenevä valo heijastuu ydin–kuori-rajalla ja pysyy ohjattuna. Liian jyrkkä taivutus voi lisätä vuotoa. Todellinen kuitu myös vaimentaa ja levittää pulsseja; kokonaisheijastus ei tee viestiyhteydestä häviötöntä.',
 'A fibre core has a higher index than its cladding. Appropriately directed light reflects at the core–cladding boundary and stays guided. Tight bending can increase leakage. Real fibres attenuate and broaden pulses; total internal reflection does not make transmission lossless.'),
 S('Mitä kokonaisuus tarkoittaa?','What “total” means',
 'Sädemallissa kaikki heijastuvaan ja läpäisevään etenemiseen kuuluva energia palautuu heijastuneeseen säteeseen, kun häviöt sivuutetaan. Aaltomallissa rajapinnan ulkopuolella voi silti olla nopeasti vaimeneva evanesentti kenttä. Siksi väite, ettei toisella puolella olisi lainkaan kenttää, olisi liian vahva.',
 'In the lossless ray model, all power associated with propagating reflection and transmission returns in the reflected ray. Wave theory still permits a rapidly decaying evanescent field beyond the boundary. It would therefore be too strong to claim that no field exists on the other side.')],
 [('Suunta ratkaisee','Direction matters','Sama ainepari antaa kokonaisheijastusta vain toisesta suunnasta.','The same pair supports total internal reflection only from one side.'),('Raja ja ylitys','Limit and exceedance','Rajakulmassa taittumiskulma on 90°; sen yläpuolella ei ole etenevää taittunutta sädettä.','At critical incidence refraction is90°; above it no transmitted propagating ray exists.')],
 ('Pinnan ja säteen kulma on rajakulmakaavan kulman komplementti.','An angle to the surface is complementary to the angle in the critical-angle formula.'),['critical','snell'],'total-reflection','19–20',
 E('Kruunulasin rajakulma','Critical angle for crown glass','Oppikirjan ainepari on lasi n₁=1,510 ja ilma n₂=1,00028.','The textbook pair is glass n₁=1.510 and air n₂=1.00028.',[
 ('Varmistetaan, että valo tulee suuremmasta taitekertoimesta.','Check that light starts in the higher-index medium.',r'n_1>n_2'),
 ('Ratkaistaan rajakulma normaalista.','Calculate the angle from the normal.',r'\alpha_{\mathrm r}=\arcsin\!\left(\frac{1.00028}{1.510}\right)\approx41.5^\circ')],
 'Lasista ilmaan tuleva säde kokonaisheijastuu tulokulman ylittäessä noin41,5°.','Light travelling from glass towards air undergoes total internal reflection above about41.5°.','20'))

L('interference',1,('Interferenssi ja diffraktio','Interference and diffraction'),
 ('Aaltojen kentät summautuvat; kulkumatkaero ja vaihe määräävät vahvistumisen tai heikentymisen.','Wave fields superpose; path difference and phase determine reinforcement or cancellation.'),[
 S('Kenttä ennen intensiteettiä','Field before intensity',
 'Superpositiossa samaan kohtaan saapuvien aaltojen sähkökentät summataan etumerkkeineen. Samassa vaiheessa ne vahvistuvat, vastakkaisessa heikentyvät. Intensiteetti liittyy kokonaiskentän amplitudin neliöön, joten sitä ei yleensä saada vain laskemalla koherenttien aaltojen erilliset intensiteetit yhteen.',
 'Superposition adds electric fields with their signs. In-phase components reinforce and opposite-phase components weaken. Intensity depends on the square of the resultant amplitude, so coherent-wave intensities cannot generally be added independently.'),
 S('Pysyvä kuvio tarvitsee koherenssia','A stable pattern needs coherence',
 'Koherenttien lähteiden vaihe-ero säilyy riittävän vakaana mittauksen ajan. Yhden lähteen jakaminen kahteen rakoon voi tuottaa tämän ehdon. Kahden tavallisen erillisen lampun nopea epäsäännöllinen vaiheenvaihtelu hävittää näkyvän pysyvän kuvion aikakeskiarvossa. Lisäksi polarisaatiokomponenttien on voitava interferoida.',
 'Coherent sources maintain a sufficiently stable relative phase during measurement. Splitting one source between two slits can achieve this. Rapid irregular phase variation between ordinary separate lamps washes out a stationary pattern in the time average. Polarisation components must also be able to interfere.'),
 S('Kulkumatkaero','Path difference',
 'Alun perin samassa vaiheessa oleville aalloille kokonainen määrä aallonpituuksia antaa maksimin. Puolikkaalla lisätty kokonaismäärä antaa minimin yhtä suurille amplitudikomponenteille. Jos lähteissä on alkuvaihe-ero tai heijastus muuttaa vaihetta, ehdot muuttuvat. Piirrä kulkureitit ennen kaavan valintaa.',
 'For sources initially in phase, an integer number of wavelengths gives a maximum. An additional half-wavelength gives a minimum for equal amplitude components. Initial source phase or reflection phase shifts change these conditions. Draw the paths before choosing an equation.'),
 S('Diffraktio on aallon leviämistä','Diffraction is wave spreading',
 'Aalto leviää aukon ja esteen reunan jälkeen. Vaikutus korostuu, kun aukon leveys on aallonpituuden luokkaa. Kaksoisraossa kumpikin kapea rako levittää valoa ja niiden aallot interferoivat. Rakojen välin ei tarvitse olla aallonpituuden suuruinen; kapean raon leveys ja rakojen väli ovat eri mittoja.',
 'A wave spreads after an aperture or edge. The effect is pronounced when aperture width is comparable to wavelength. Each narrow double slit spreads light and the two waves interfere. Slit separation need not be comparable to wavelength: slit width and centre spacing are different dimensions.')],
 [('Energia ei häviä','Energy is redistributed','Pimeässä kohdassa ei rikota energian säilymistä: energia jakautuu muualle kuvioon.','Dark fringes do not violate energy conservation: energy is redistributed across the pattern.'),('Vaihe-ero','Phase difference','Sama taajuus on tärkeä mutta ei yksin takaa pysyvää vaihe-eroa.','Matching frequency matters but alone does not guarantee a stable phase difference.')],
 ('Minimikohtien nollaintensiteetti edellyttää ideaalista amplitudien ja polarisaatioiden vastaavuutta.','Zero-intensity minima require appropriate amplitudes and polarisation in the ideal model.'),['interference'],'interference','22–24',
 E('Kaksi kulkumatkaeroa','Comparing two path differences','Oppikirjan interferenssimallia havainnollistetaan samanvaiheisilla 600nm:n aalloilla.','An authored illustration uses the textbook model with in-phase600nm waves.',[
 ('Kokonainen aallonpituus säilyttää suhteellisen vaiheen.','One full wavelength preserves relative phase.',r'\Delta s=600\,\mathrm{nm}=1\lambda\quad\Rightarrow\quad\mathrm{max}'),
 ('Puolikas aallonpituus kääntää suhteellisen vaiheen.','Half a wavelength reverses relative phase.',r'\Delta s=300\,\mathrm{nm}=\tfrac12\lambda\quad\Rightarrow\quad\mathrm{min}')],
 'Ensimmäinen kohta vahvistaa, toinen voi sammua, kun kenttäkomponenttien amplitudit ovat samat.','The first reinforces; the second can cancel when the field-component amplitudes match.','22–24',False))

L('double-slit',1,('Kaksoisrako ja varjostinkuvio','Double slits and the screen pattern'),
 ('Rakojen väli määrää maksimit; varjostingeometria muuttaa kulman mitattavaksi etäisyydeksi.','Slit spacing determines maxima; screen geometry turns angles into measurable offsets.'),[
 S('Kulkumatkaeron geometria','Geometry of path difference',
 'Kahden raon keskikohtien väli on d. Riittävän kaukana raoista samaan havaintosuuntaan kulkevat säteet ovat lähes yhdensuuntaisia, ja kulkumatkaero on d sinα. Kohtisuorassa tulossa keskimaksimi on α=0. Molempiin suuntiin syntyy symmetrisiä kertalukuja, kun koe on symmetrinen.',
 'The slit-centre spacing is d. Far from the slits, rays reaching one observation direction are nearly parallel and their path difference is d sinα. At normal incidence the central maximum is α=0. Symmetric orders appear on either side in a symmetric experiment.'),
 S('Kulmasta paikaksi','From angle to position',
 'Varjostimen etäisyys L mitataan kohtisuoraan rakotasosta ja x keskimaksimista sivulle. Tarkka geometria on tanα=x/L. Pienillä kulmilla sinα≈tanα≈x/L, jolloin maksimien väli on likimain λL/d. Suurilla kulmilla likiarvo vääristää tulosta ja maksimit eivät ole tasavälisiä x-asteikolla.',
 'Screen distance L is perpendicular to the slit plane and x is measured from the central maximum. Exact geometry gives tanα=x/L. At small angles sinα≈tanα≈x/L, giving approximate fringe spacing λL/d. Large angles invalidate that approximation and fringes are not evenly spaced in x.'),
 S('Miten kuvio muuttuu?','How the pattern changes',
 'Suurempi aallonpituus tai kauempana oleva varjostin levittää pienen kulman kuviota. Suurempi rakojen väli tihentää sitä. Raon oma leveys määrää leveämmän diffraktiovaipan ja voi heikentää tai peittää joitakin interferenssihuippuja. Älä tulkitse kaikkia huippuja yhtä korkeiksi todellisessa kokeessa.',
 'Longer wavelength or a more distant screen spreads the small-angle pattern. Greater slit separation brings fringes closer. Individual slit width sets a wider diffraction envelope and can suppress some interference peaks. Real peaks should not all be assumed equally tall.'),
 S('Mittaustulos ja malli','Measurement and model',
 'Kertaluku k lasketaan keskimaksimista, jota vastaa nolla. Etäisyys −k:n ja +k:n välillä jaetaan kahdella ennen yhden x:n käyttöä. Useiden huippujen mittaus vähentää yksittäisen paikkalukeman suhteellista virhettä. Ilmoita pienen kulman oletus, jos käytät sen avulla suoraa sovitusta.',
 'Order k is counted from the central maximum, numbered zero. Half the distance between −k and +k gives a single offset x. Measuring across several fringes reduces relative position-reading error. State the small-angle assumption if using it to linearise a fit.')],
 [('d ja L','d and L','d on rakojen väli, L varjostimen etäisyys. Niillä on eri tehtävät.','d is slit spacing and L screen distance; they play different roles.'),('Kertaluku','Order','Keskimaksimi sisältyy lukumäärään mutta ei ole ensimmäinen sivumaksimi.','The central maximum counts as a spot but is not the first side order.')],
 ('Älä sijoita x/L:ää sinin paikalle ilman pienen kulman perustelua.','Do not replace sinα with x/L without justifying a small angle.'),['grating','interference'],'double-slit','23–24',
 E('Rakenteen väli kuviosta','Finding spacing from the pattern','Oppikirjan saman maksimi-geometrian esimerkissä λ=700nm, L=1,0m ja ensimmäisen maksimin x=0,49m.','The textbook maximum-geometry example uses λ=700nm,L=1.0m and first-order offset x=0.49m.',[
 ('Kulma ei ole kovin pieni, joten käytetään arctan-funktiota.','The angle is not very small; use inverse tangent.',r'\alpha=\arctan(0.49/1.0)\approx26.10^\circ'),
 ('Ensimmäisessä kertaluvussa k=1.','The first order has k=1.',r'd=\frac{700\times10^{-9}}{\sin26.10^\circ}\,\mathrm m\approx1.59\,\mathrm{\mu m}')],
 'Väli on noin1,59µm. Pienen kulman oikopolku ei ole tässä hyvä approksimaatio.','The spacing is about1.59µm. The small-angle shortcut is unsuitable here.','24'))

L('grating',1,('Diffraktiohila ja spektrit','Diffraction gratings and spectra'),
 ('Moni tasavälinen rako tuottaa teräviä päämaksimeja, joiden suunnista saadaan aallonpituudet.','Many equally spaced slits produce sharp principal maxima whose angles reveal wavelength.'),[
 S('Usean raon yhteinen ehto','The common condition for many slits',
 'Hilassa on suuri määrä samansuuntaisia tasavälisiä rakoja tai uria. Kun viereisten rakojen kulkumatkaero on kokonainen määrä aallonpituuksia, kaikkien rakojen aallot vahvistavat samaan suuntaan. Päämaksimit ovat kapeampia ja selvempiä kuin kahden raon kuviossa. Hila voi olla läpäisevä tai heijastava.',
 'A grating has many parallel equally spaced slits or grooves. When adjacent paths differ by integer wavelengths, all contributions reinforce in that direction. Principal maxima are narrower and sharper than in a two-slit pattern. A grating can work in transmission or reflection.'),
 S('Viivatiheys ei ole hilavakio','Line density is not spacing',
 'Merkintä600viivaa/mm tarkoittaa kuuttasataatuhatta viivaa metrillä. Yhden välin pituus on viivatiheyden käänteisluku. Muunna yksikkö ennen kaavaan sijoittamista. Suurempi viivatiheys antaa pienemmän d:n ja samalle aallonpituudelle suuremman kertalukukulman, jos kyseinen kertaluku on mahdollinen.',
 '600lines/mm means600000lines per metre. The spacing is the reciprocal of line density. Convert units first. Increasing line density reduces d and increases an allowed order’s angle for the same wavelength.'),
 S('Kuinka monta maksimia?','How many maxima?',
 'Ehto |sinα|≤1 rajoittaa kertalukuja. Laske suurin sallittu kokonaisluku k ja huomioi molemmat puolet sekä keskimaksimi. Äärellisellä varjostimella kaikki matemaattisesti sallitut kertaluvut eivät välttämättä näy. Hilan tehokkuus ja raon diffraktiovaippa vaikuttavat lisäksi havaittavaan kirkkauteen.',
 'The bound |sinα|≤1 limits possible orders. Find the largest allowed integer and count both sides plus the central maximum. A finite screen may not capture every mathematical order. Grating efficiency and the slit diffraction envelope also affect observed brightness.'),
 S('Valkoisen valon spektri','White-light spectra',
 'Keskimaksimissa eri aallonpituudet kulkevat samaan suuntaan. Sivumaksimeissa suurempi λ antaa samassa kertaluvussa suuremman kulman. Eri kertalukujen spektrit voivat mennä päällekkäin, joten pelkkä pisteen väri tai paikka ei aina kerro kertalukua. Spektriviivan paikan tunnistus erotetaan intensiteetin tulkinnasta.',
 'All wavelengths share the central direction. Within one side order, longer λ gives a larger angle. Spectra from different orders can overlap, so colour or position alone may not identify order. Determining a spectral-line position is distinct from interpreting its intensity.')],
 [('Kaksi puolta','Two sides','Maksimien kokonaismäärä on usein2k_max+1 symmetrisessä normaalitulossa.','A symmetric normal-incidence pattern often has2k_max+1 maxima.'),('Spektrin tunnistus','Identifying a spectrum','Hilan erotus perustuu interferenssiin, ei lasin värikohtaiseen taitekertoimeen.','Grating dispersion uses interference rather than glass’s colour-dependent index.')],
 ('Älä pyöristä d/λ:aa ylöspäin sallittua kertalukua etsiessä.','Do not round d/λ upwards when finding allowed orders.'),['grating','grating-spacing'],'grating','24–25',
 E('Punaisen laserin sallitut kertaluvut','Allowed orders for a red laser','Oppikirjassa λ=700nm ja hilassa600viivaa/mm.','The textbook uses λ=700nm and a600lines/mm grating.',[
 ('Muunnetaan viivatiheys ja otetaan käänteisluku.','Convert line density and invert it.',r'd=\frac1{600000}\,\mathrm m=1.6667\,\mathrm{\mu m}'),
 ('Suurin kokonaisluku alle d/λ on kaksi.','The greatest integer below d/λ is two.',r'\frac d\lambda=2.381,\quad k=0,\pm1,\pm2'),
 ('Kulmat saadaan suoraan hilaehdosta.','Use the grating condition for the angles.',r'\alpha_1\approx24.8^\circ,\qquad\alpha_2\approx57.1^\circ')],
 'Viisi sallittua päämaksimia: keskimaksimi ja kaksi kummallakin puolella.','Five allowed principal maxima: the centre and two on each side.','25'))

L('magnets',2,('Magneetit ja aineen magneettisuus','Magnets and magnetic materials'),
 ('Magneettiset navat esiintyvät pareina; pysyvä magneettisuus liittyy aineen sisäisten momenttien järjestykseen.','Magnetic poles occur in pairs; permanent magnetism reflects ordered microscopic magnetic moments.'),[
 S('Dipoli ja napojen vuorovaikutus','Dipoles and pole interactions',
 'Kestomagneetilla on pohjois- ja etelänapa. Samanmerkkiset navat hylkivät ja erimerkkiset vetävät puoleensa. Katkaiseminen tuottaa kaksi pienempää dipolia eikä erillistä yksinapaista magneettia. Magneettikenttä on olemassa myös silloin, kun sen vaikutusta ei juuri sillä hetkellä mitata koemagneetilla.',
 'A permanent magnet has north and south poles. Like poles repel and unlike poles attract. Cutting produces two smaller dipoles rather than isolated poles. The magnetic field exists even when no test magnet is present to detect it.'),
 S('Magneettiset alkeisalueet','Magnetic domains',
 'Ferromagneetissa atomien magneettiset momentit voivat järjestyä yhteensuuntaisiksi alkeisalueissa. Magnetoitumattomassa näytteessä alueiden suunnat kumoavat toisiaan makroskooppisesti. Ulkoinen kenttä voi kasvattaa suotuisia alueita ja kääntää momentteja. Elektronien spin on kvanttiominaisuus, ei kirjaimellinen pieni pyörivä varattu pallo.',
 'In a ferromagnet, atomic moments can align within domains. In an unmagnetised specimen differently oriented domains cancel macroscopically. An external field can enlarge favourably aligned domains and rotate moments. Electron spin is a quantum property rather than a literal small spinning charged ball.'),
 S('Kova ja pehmeä magneettinen aine','Hard and soft magnetic materials',
 'Pehmeä magneettinen aine magnetoituu ja menettää magnetoitumistaan helposti, joten se sopii moniin sähkömagneettien sydämiin. Kestomagneettiaine säilyttää jäännösmagnetoitumista. Raudan, nikkelin ja koboltin nimeäminen on esimerkkiluettelo: myös muita ferromagneettisia aineita on, ja muillakin aineilla on heikompia magneettisia vasteita.',
 'Soft magnetic material is readily magnetised and demagnetised, suiting many electromagnet cores. Permanent-magnet material retains remanent magnetisation. Iron, nickel and cobalt are examples rather than an exhaustive list; other ferromagnets exist, and other materials have weaker magnetic responses.'),
 S('Lämpötila ja sähkömagneetti','Temperature and electromagnets',
 'Riittävän suuri lämpöliike hajottaa ferromagneettisen järjestyksen Curien lämpötilan yläpuolella. Jäähtyminen ei takaa alkuperäisen makroskooppisen magnetoituman palautumista. Sähkömagneetissa käämin virta luo säädettävän kentän ja sydän voi vahvistaa sitä. Virran sammuttaminen ei välttämättä poista sydämen jäännösmagnetoitumaa kokonaan.',
 'Above the Curie temperature, thermal agitation destroys ferromagnetic order. Cooling alone need not restore the original macroscopic magnetisation. An electromagnet uses coil current to create a controllable field, often enhanced by a core. Switching off current need not remove all core remanence.')],
 [('Ei yksinäistä napaa','No isolated pole','Katkaistun magneetin kummallakin osalla on N- ja S-pää.','Both pieces of a cut magnet have N and S ends.'),('Virta ja kestomagneetti','Current and permanent magnets','Ulkoinen johtovirta ei ole edellytys kestomagneetin kentälle.','An external wire current is not required for a permanent magnet’s field.')],
 ('Älä väitä, että vain kolme alkuainetta reagoisi magneettikenttään.','Do not claim that only three elements respond to magnetic fields.'),[],'magnets','27–28',
 E('Kestomagneetin katkaiseminen','Cutting a permanent magnet','Oppikirjan dipolimallia sovelletaan sauvamagneetin katkaisemiseen.','The textbook dipole model is applied to cutting a bar magnet.',[
 ('Alkuperäisen magneetin sisäinen järjestys ei muutu yksinapaisiksi kappaleiksi.','Internal magnetic order does not turn into isolated-pole objects.',''),
 ('Molempien uusien kappaleiden kenttä sulkeutuu ja niille muodostuu pohjois- sekä eteläpää.','Each new piece has a closed field pattern and both north and south ends.','')],
 'Saadaan kaksi pienempää magneettista dipolia.','The result is two smaller magnetic dipoles.','27–28'))

L('earth-field',2,('Maan magneettikenttä','Earth’s magnetic field'),
 ('Kompassi seuraa kentän vaakakomponenttia; inklinaatio kertoo kentän kallistuksen vaakatasosta.','A compass follows the horizontal field component; inclination describes its tilt from horizontal.'),[
 S('Maapallo kentän lähteenä','Earth as a field source',
 'Maan ulkoytimen sähköä johtavan aineen liikkeet ylläpitävät geodynamoa. Kenttä muistuttaa karkeasti kallistunutta dipolia, mutta paikalliset erot ovat merkittäviä. Maantieteellinen pohjoisnapa ja magneettinen napa eivät ole sama paikka. Kompassin N-pää suuntautuu pohjoisen alueelle, joka vastaa sauvamagneettimallissa magneettista S-päätä.',
 'Motion of electrically conducting material in Earth’s outer core sustains the geodynamo. The field roughly resembles a tilted dipole but has important local variations. Geographic and magnetic poles differ. A compass N end points towards the northern region that behaves like a magnetic S end in the bar-magnet analogy.'),
 S('Deklinaatio ja inklinaatio','Declination and inclination',
 'Deklinaatio on magneettisen vaakasuunnan poikkeama maantieteellisestä pohjoisesta. Inklinaatio on kentän kulma vaakatasoon nähden. Suomessa kenttä kallistuu voimakkaasti alaspäin. Vaakatasossa pyörivä kompassi näyttää vain vaakakomponentin suunnan, ei koko kolmiulotteisen B-vektorin kallistusta.',
 'Declination is the horizontal magnetic direction’s deviation from geographic north. Inclination is the field’s angle from horizontal. In Finland the field tilts steeply downwards. A compass rotating in a horizontal plane indicates only the horizontal component, not the full three-dimensional B-vector tilt.'),
 S('Kenttä ja varatut hiukkaset','The field and charged particles',
 'Magneettikenttä muuttaa liikkuvien varattujen hiukkasten suuntaa ja vaikuttaa magnetosfääriin. Hiukkaset voivat kiertyä kenttäviivojen ympärillä ja ohjautua napa-alueille; ilmakehän virittyminen liittyy revontuliin. Kenttä ei yksin lisää hiukkasten liike-energiaa. Aurinkotuulen vuorovaikutus sisältää myös sähköisiä kenttiä ja monimutkaista plasmafysiikkaa.',
 'The field redirects moving charged particles and shapes the magnetosphere. Particles can spiral around field lines and reach polar regions, where atmospheric excitation produces aurora. A magnetic field alone does not increase their kinetic energy. Solar-wind interaction also involves electric fields and complex plasma processes.'),
 S('Paikka ja aika on ilmoitettava','Specify place and time',
 'Kentän suuruus ja suunta riippuvat sijainnista ja muuttuvat ajan mukana. Laskuissa käytetään annettuja paikallisia arvoja. Napaisuuden kääntymiset ovat epäsäännöllisiä, eivät määräajoin toistuva kello. Yksittäisestä heikkenemisestä tai viimeisen kääntymisen iästä ei päätellä seuraavan tapahtuman päivämäärää.',
 'Magnitude and direction depend on location and change with time. Use the stated local values in calculations. Polarity reversals are irregular rather than a periodic clock. Weakening alone or time since the last reversal does not determine the next reversal date.')],
 [('Pinta vai normaali?','Plane or normal?','Vaakalattian vuohon käytetään kentän pystysuoraa komponenttia.','Flux through a horizontal floor uses the vertical field component.'),('Kompassin suunta','Compass direction','Deklinaatio koskee vaakasuuntaa, inklinaatio kallistusta.','Declination concerns horizontal direction; inclination concerns tilt.')],
 ('Maantieteellisen pohjoisen nimeäminen suoraan sauvamagneetin N-navaksi kääntää mallin väärin.','Calling geographic north the bar-magnet N end reverses the analogy.'),['earth-components','flux'],'earth-field','29–31',
 E('Maan kenttä luokkahuoneen lattian läpi','Earth-field flux through a classroom floor','Oppikirjan lattia on120m², B=50µT ja inklinaatio73°. Valitaan pintanormaali alaspäin.','The textbook floor is120m² with B=50µT and inclination73°. Choose a downward normal.',[
 ('Kentän pystysuora komponentti on B sin i.','The vertical component is B sin i.',r'B_v=50\,\mathrm{\mu T}\sin73^\circ\approx47.8\,\mathrm{\mu T}'),
 ('Kerrotaan komponentti lattian pinta-alalla.','Multiply by the floor area.',r'\Phi=AB_v=120\times50\times10^{-6}\sin73^\circ\,\mathrm{Wb}\approx5.74\,\mathrm{mWb}')],
 'Vuo on+5,74mWb valitulla alaspäin osoittavalla normaalilla; ylöspäin valittuna merkki vaihtuu.','Flux is+5.74mWb for the downward normal; reversing the normal reverses its sign.','31'))

L('flux',2,('Kenttäviivat, B ja magneettivuo','Field lines, B and magnetic flux'),
 ('B kuvaa paikallista kenttää; magneettivuo kokoaa kentän vaikutuksen valitun pinnan läpi.','B describes a local field; magnetic flux measures its passage through a specified surface.'),[
 S('Kenttävektori ja kenttäviiva','Field vector and field line',
 'Magneettivuon tiheys B on vektorisuure ja sen yksikkö tesla. Kenttäviivan tangentti näyttää paikallisen B:n suunnan. Viivojen tiheys havainnollistaa suhteellista voimakkuutta, jos piirrostapa on yhtenäinen. Viivat eivät ole fyysisiä säikeitä eivätkä liikkuvan hiukkasen oletusratoja.',
 'Magnetic flux density B is a vector measured in tesla. A field-line tangent gives the local B direction. Line density can represent relative strength if the drawing convention is consistent. Lines are not physical threads or automatically the trajectories of moving particles.'),
 S('Homogeeninen kenttä','Uniform field',
 'Homogeenisessa kentässä B:n suuruus ja suunta ovat vakioita. Se piirretään tasavälisin yhdensuuntaisin nuolin. Piste ympyrässä kuvaa paperista ulos tulevaa nuolenkärkeä ja risti sisään menevää nuolen perää. Valitse selkeä koordinaatisto ennen voimien suuntien ratkaisemista.',
 'A uniform field has constant magnitude and direction, drawn as equally spaced parallel arrows. A dot in a circle represents an arrow tip coming out of the page, and a cross an arrow tail going in. Establish coordinates before finding force directions.'),
 S('Vuon normaalikulma','The flux normal angle',
 'Magneettivuossa B:n kanssa kohtisuora projisoitu pinta-ala ratkaisee. Kun pintanormaali on B:n suuntainen, vuo on BA; kentän ollessa pinnan suuntainen vuo on nolla. Diojen cosα käyttää normaalin ja kentän kulmaa. Pinnasta mitattu kulma on sen komplementti ja johtaa siniin.',
 'Flux uses the area projected perpendicular to B. A normal parallel to B gives BA; a field parallel to the surface gives zero. The slides’ cosα uses the angle between field and normal. An angle measured from the plane is complementary and leads to sine.'),
 S('Etumerkki ja kierrosmäärä','Sign and number of turns',
 'Valittu pintanormaali tekee vuosta etumerkillisen. Käämin yhden kierroksen Φ ja kaikkien kierrosten vuokytkentä NΦ ovat eri suureita. Epähomogeenisessa kentässä kentän normaalikomponentti vaihtelee pinnalla ja vaikutukset on summattava pienistä pintaosista. Yksinkertainen BA cosα edellyttää homogeenista kenttää ja tasopintaa.',
 'The chosen normal gives flux a sign. Single-turn Φ and coil flux linkage NΦ are distinct. In a nonuniform field, the normal component varies across the surface and contributions must be summed over small areas. The simple BA cosα expression assumes a uniform field and plane surface.')],
 [('Suuri B, nollavuo','Large B, zero flux','Voimakas kenttä voi antaa nollavuon pinnan suuntaisesti.','Even a strong field gives zero flux when parallel to the surface.'),('Wb ja T','Wb and T','1Wb=1T·m²; Φ ja B eivät ole sama suure.','1Wb=1T·m²; Φ and B are different quantities.')],
 ('Älä kerro N:llä kahdesti induktiossa käyttämällä NΦ:ta yhden kierroksen vuona.','Do not count N twice by treating NΦ as single-turn flux.'),['flux'],'flux','30–31',
 E('Saman silmukan kolme asentoa','Three orientations of one loop','Oppikirjan vuomallin selittävä esimerkki: A=0,020m² ja B=0,10T.','An authored illustration of the textbook flux model uses A=0.020m² and B=0.10T.',[
 ('Normaali on kentän suuntainen.','Normal parallel to the field.',r'\Phi_0=AB=2.0\,\mathrm{mWb}'),
 ('Normaalin60°:n kulma puolittaa vuon.','A60° normal angle halves flux.',r'\Phi_{60}=AB\cos60^\circ=1.0\,\mathrm{mWb}'),
 ('Normaalin90°:n kulmassa kenttä kulkee pinnan suuntaisesti.','At a90° normal angle the field lies along the surface.',r'\Phi_{90}=0')],
 'Pinta-ala ja B säilyvät, mutta pinnan asento muuttaa vuota.','Area and B remain fixed while orientation changes the flux.','30–31',False))

L('wire-field',2,('Suoran virtajohtimen magneettikenttä','Magnetic field of a straight wire'),
 ('Virta luo johtimen ympärille kiertävän kentän, jonka suunta ratkaistaan oikean käden otteella.','Current produces a circulating field around a wire, directed by the right-hand grip rule.'),[
 S('Oikean käden ote','Right-hand grip',
 'Peukalo osoittaa tavanomaisen sähkövirran suuntaan ja taipuneet sormet B:n kiertosuuntaan johtimen ympärillä. Elektronien metallissa kulkema suunta on tavanomaiselle virralle vastakkainen. Johtimen toisella puolella kenttä osoittaa eri suuntaan, vaikka etäisyys ja kentän suuruus olisivat samat.',
 'Point the right thumb along conventional current; curled fingers give the circulation of B. Electron drift in a metal is opposite conventional current. Opposite sides of the wire have different field directions even at equal distance and magnitude.'),
 S('Kentän suuruus','Field magnitude',
 'Pitkän suoran johtimen kenttä on verrannollinen virtaan ja kääntäen verrannollinen kohtisuoraan etäisyyteen. Puolittunut etäisyys kaksinkertaistaa B:n. Malli edellyttää, että johdin on pitkä verrattuna tarkasteluetäisyyteen ja päätyjen vaikutus pieni. Rengasmainen kenttäkuvio ei tarkoita, että kenttä vähenisi etäisyyden neliöön.',
 'A long straight wire’s field is proportional to current and inversely proportional to perpendicular distance. Halving distance doubles B. The wire must be long relative to that distance and end effects small. Circular field lines do not imply inverse-square decay.'),
 S('Miksi juuri1/r?','Why inverse distance?',
 'Ampèren lain mukainen kentän kierto ympyrällä on yhteydessä ympyrän rajaamaan virtaan. Ympyrän pituus kasvaa r:n mukana, jolloin symmetrinen kenttä pienenee1/r. Tätä ei perustella ympyrän läpi kulkevalla vakiomagneettivuolla: kierto ja vuo ovat eri käsitteitä. Tasainenkin virta synnyttää magneettikentän.',
 'Ampère’s circulation law links the field around a circle to enclosed current. The circumference grows with r, so the symmetric field decreases as1/r. This is not conservation of magnetic flux through the circle: circulation and flux are distinct. A steady current also produces a magnetic field.'),
 S('Useita lähteitä','Multiple sources',
 'Kahden johtimen ja Maan kenttä lasketaan vektoreina yhteen. Ensin ratkaistaan jokaisen B:n suunta tarkastelupisteessä ja vasta sitten summataan komponentit. Samassa suunnassa suuruudet summautuvat, vastakkaisessa vähenevät. μ₀≈4π×10⁻⁷N/A² on lukion laskuihin riittävä likiarvo, ei nyky-SI:ssä täsmällisesti määritelty vakio.',
 'Fields from two wires and Earth add as vectors. First find each direction at the point, then sum components. Magnitudes add when aligned and subtract when opposite. μ₀≈4π×10⁻⁷N/A² is sufficient for school calculations but is not an exactly defined constant in current SI.')],
 [('Kierto','Circulation','B:n suunta on ympyrän tangentti, ei kohti johdinta.','B is tangent to circles, not directed radially towards the wire.'),('Etäisyys akselista','Distance from the axis','r ei ole johtimen pituus eikä aina etäisyys eristepinnasta.','r is neither wire length nor necessarily distance from the insulation surface.')],
 ('Älä käytä elektronien nopeussuuntaa tavanomaisen virran paikalla otteessa.','Do not substitute electron drift for conventional current in the grip rule.'),['wire-field'],'wire-field','32–33',
 E('Kentän muutos etäisyyden kasvaessa','Field change with distance','Oppikirjan johtimen kenttä on40µT etäisyydellä0,20m. Virta säilyy ja etäisyydeksi tulee1,0m.','The textbook wire gives40µT at0.20m. Current stays fixed and distance becomes1.0m.',[
 ('Vakio virta antaa B₁r₁=B₂r₂.','Fixed current gives B₁r₁=B₂r₂.',r'B_2=B_1\frac{r_1}{r_2}=40\,\mathrm{\mu T}\frac{0.20}{1.0}=8.0\,\mathrm{\mu T}')],
 'Johtimen oman kentän suuruus on8,0µT; mahdollinen taustakenttä lisätään vektorina.','The wire’s own field is8.0µT; background fields must be added vectorially.','33'))

L('coils',2,('Virtasilmukka, käämi ja sähkömagneetti','Current loops, coils and electromagnets'),
 ('Kierrosten kentät vahvistavat toisiaan käämin sisällä; napaisuus riippuu virran suunnasta.','Turn fields reinforce inside a coil; polarity depends on current direction.'),[
 S('Silmukan kenttä','Field of a loop',
 'Suoran johtimen kenttäsuunnat voidaan yhdistää taivutetun johtimen eri osista. Ympyräsilmukan keskellä osien B-vektorit vahvistavat toisiaan silmukan akselin suunnassa. Oikean käden sormet kiertyvät virran suuntaan ja peukalo osoittaa silmukan sisäisen B:n sekä N-pään suuntaan.',
 'Combine the contributions of different parts of a bent wire. At the centre of a circular loop, their B-vectors reinforce along the loop axis. Curl right-hand fingers along current; the thumb gives the internal B direction and the N-facing side.'),
 S('Moni kierros','Many turns',
 'Solenoidissa useat lähekkäiset kierrokset tuottavat dipolia muistuttavan ulkokentän. Riittävän pitkän käämin keskellä kenttä voi olla likimain homogeeninen. Suurempi virta ja tiheämpi käämitys vahvistavat kenttää saman geometrian mallissa. Päätyjen lähellä ja ulkopuolella kenttä ei ole kaikkialla homogeeninen.',
 'A solenoid’s many nearby turns produce a dipole-like external field. The central region of a sufficiently long solenoid can be nearly uniform. Increasing current and turn density strengthens the field for fixed geometry. Near the ends and outside it is not uniformly homogeneous.'),
 S('Napaisuus ja katselusuunta','Polarity and viewpoint',
 'N-päästä ulospäin katsottuna kenttä tulee ulos ja virta kiertää vastapäivään, kun päätyä katsotaan ulkopuolelta sisäänpäin. Vastakkaisesta päästä sama virta näyttää myötäpäivään kiertävältä. Katselusuunta on siksi ilmoitettava. Diojen peukaloa koskeva sähkökenttä-sana on korjattu magneettikentäksi.',
 'Looking at a coil end from outside, counterclockwise current identifies the N-facing end with B emerging towards the observer. The same current looks clockwise from the other end. Always specify viewpoint. The slides’ reference to an electric field along the thumb is corrected to magnetic field.'),
 S('Sydän ja käytännön laitteet','Cores and devices',
 'Ferromagneettinen sydän voi vahvistaa ja ohjata vuota. Sen vaste ei ole rajatta lineaarinen: kyllästyminen ja hystereesi rajoittavat yksinkertaista mallia. Releet, venttiilit ja nostomagneetit hyödyntävät ohjattavaa kenttää. Oppikirja käsittelee käämin kentän laadullisesti, joten lähteessä painamattomia lisäkaavoja ei esitetä sen yhtälöinä.',
 'A ferromagnetic core can enhance and guide flux. Its response is not indefinitely linear: saturation and hysteresis limit a simple model. Relays, valves and lifting magnets exploit controllable fields. The textbook treats coil fields qualitatively, so unprinted extra formulas are not attributed to it.')],
 [('B sisällä','B inside','Peukalo näyttää magneettikenttää, ei käämin sähköistä jännitettä.','The thumb gives magnetic field, not the coil voltage.'),('Virran vaihto','Reversing current','Virran suunnan vaihto kääntää N- ja S-pään.','Reversing current swaps N and S ends.')],
 ('Vastapäivään ilman katselusuuntaa on puutteellinen napaisuuden perustelu.','“Counterclockwise” without a viewpoint is incomplete polarity reasoning.'),[],'coils','33–34',
 E('Käämin N-pään tunnistaminen','Identifying a coil’s N end','Oppikirjan silmukkamallissa virta nähdään päädystä vastapäivään.','In the textbook loop model current appears counterclockwise when viewed from one end.',[
 ('Kierretään oikean käden sormet havaittuun virran suuntaan.','Curl the right-hand fingers along the observed current.',''),
 ('Peukalo osoittaa katselijaa kohti: kenttä tulee kyseisestä päädystä ulos.','The thumb points towards the observer: B emerges from that end.','')],
 'Katselijaa kohti oleva pää on N-pää; virran kääntäminen tekee siitä S-pään.','The near end is N; reversing current makes it S.','33–34'))

L('magnetic-force',3,('Liikkuvan varauksen magneettinen voima','Magnetic force on a moving charge'),
 ('Magneettinen voima on kohtisuorassa nopeuteen nähden; varauksen merkki ratkaisee suunnan.','Magnetic force is perpendicular to velocity; charge sign determines its direction.'),[
 S('Voiman ehdot ja suuruus','Conditions and magnitude',
 'Magneettikenttä vaikuttaa liikkuvaan varaukseen, kun nopeudella on kenttää vastaan kohtisuora komponentti. Voima on suurin90°:n kulmassa ja nolla kentän suuntaisessa liikkeessä. Diojen skalaarikaavan Q tarkoittaa varauksen itseisarvoa. Elektronille sijoitetaan suuruuskaavaan e ja suunta ratkaistaan erikseen.',
 'A magnetic field exerts force on a moving charge when velocity has a perpendicular component. Magnitude is largest at90° and zero for parallel motion. Q in the slide scalar equation means charge magnitude. Use e for an electron’s magnitude and determine direction separately.'),
 S('Kolmen sormen sääntö','The three-finger rule',
 'Aseta oikean käden etusormi positiivisen varauksen nopeuden ja keskisormi B:n suuntaan. Peukalo osoittaa voiman. Negatiivisen varauksen voima on vastakkainen. Nuolenkärki pisteenä tarkoittaa ulos paperista ja risti sisään paperiin; niiden vaihtaminen kääntää tuloksen.',
 'Point the right index along positive-charge velocity and middle finger along B; the thumb gives force. A negative charge reverses it. A dot indicates out of the page and a cross into it; interchanging them reverses the result.'),
 S('Ei magneettista työtä','No magnetic work',
 'Voima on aina kohtisuorassa hetkelliseen nopeuteen nähden. Siksi sen tehon F·v arvo on nolla: pelkkä B muuttaa liikemäärän suuntaa mutta ei vauhtia tai liike-energiaa. Jos hiukkanen kiihtyy vauhdiltaan magneettisessa laitteessa, energian lähde on tunnistettava esimerkiksi sähkökentästä.',
 'Force is always perpendicular to instantaneous velocity. Its power F·v is therefore zero: B alone changes momentum direction without changing speed or kinetic energy. If speed increases in a magnetic device, identify the energy source, often an electric field.'),
 S('Sähköinen ja magneettinen osa','Electric and magnetic contributions',
 'Sähkökentän voima qE vaikuttaa myös levossa olevaan varaukseen. Magneettinen osa riippuu nopeudesta. Kun molemmat kentät ovat läsnä, voimat summataan vektoreina. Kentän suunta ei siis yleensä ole sama kuin varatun hiukkasen kokonaisvoiman tai radan suunta.',
 'Electric force qE acts even on a stationary charge. The magnetic contribution depends on velocity. With both fields present, add forces vectorially. A field direction is therefore not generally the direction of total force or the particle path.')],
 [('Q:n merkitys','Meaning of Q','Skalaarikaavan Q≥0; sähköisen vektorikaavan Q voi olla negatiivinen.','Scalar-form Q≥0; electric-vector-form Q can be negative.'),('Nopeus suuntautuu uudelleen','Velocity is redirected','Kiihtyvyys voi olla olemassa, vaikka vauhti säilyy.','Acceleration can exist while speed remains constant.')],
 ('Älä käytä vasenta kättä elektronille ja vaihda merkkiä vielä uudelleen.','Do not reverse the hand convention and then reverse the electron sign a second time.'),['magnetic-force'],'magnetic-force','34–36',
 E('Protonin ja elektronin suunnat','Proton and electron force directions','Oppikirjan oikean käden mallia havainnollistetaan nopeudella oikealle ja B:llä paperin sisään.','An authored illustration uses velocity to the right and B into the page.',[
 ('Positiiviselle protonille oikea käsi antaa voiman ylöspäin.','For a positive proton the right-hand rule gives upward force.',''),
 ('Samaan suuntaan liikkuvan elektronin negatiivinen varaus kääntää voiman alaspäin.','A same-direction electron has downward force because its charge is negative.',''),
 ('Kummankaan magneettinen voima ei muuta hetkellistä liike-energiaa.','Neither magnetic force changes instantaneous kinetic energy.',r'P_m=\vec F_m\cdot\vec v=0')],
 'Sama v ja B mutta vastakkainen varaus tuottavat vastakkaiset poikkeamat.','The same v and B with opposite charges produce opposite deflections.','35–36',False))

L('charged-motion',3,('Ympyrärata ja kierre magneettikentässä','Circular and helical magnetic motion'),
 ('Magneettinen voima toimii keskeisvoimana; radan säde riippuu liikemäärästä ja varauksen itseisarvosta.','Magnetic force supplies centripetal acceleration; radius depends on momentum and charge magnitude.'),[
 S('Ympyrä ilman vauhdin muutosta','A circle at constant speed',
 'Kun v on kohtisuorassa homogeenista B:tä vastaan, voiman suuruus on vakio ja suunta aina kohti radan keskipistettä. Ympyräliikkeen ehto saadaan asettamalla QvB=mv²/r. Suurempi massa tai vauhti kasvattaa sädettä; suurempi varaus tai B pienentää sitä. Varauksen merkki määrää kiertosuunnan.',
 'When v is perpendicular to uniform B, the force has constant magnitude and always points towards the orbit centre. Set QvB=mv²/r. Larger mass or speed increases radius; larger charge magnitude or B decreases it. Charge sign determines the direction of circulation.'),
 S('Vino nopeus muodostaa kierteen','Oblique velocity gives a helix',
 'Jaetaan nopeus kentän suuntaiseen ja kohtisuoraan osaan. Kentän suuntainen osa ei saa magneettista kiihtyvyyttä. Kohtisuora osa tuottaa ympyräliikkeen. Yhdistelmä on kierre, jonka säde määräytyy v_perp-komponentista ja etenemä kierrosta kohti kentän suuntaisesta nopeudesta sekä jaksonajasta.',
 'Resolve velocity into parallel and perpendicular components. The parallel component experiences no magnetic acceleration. The perpendicular component produces circular motion. Together they give a helix, with radius set by v_perp and pitch by parallel speed times the period.'),
 S('Poikkeaman geometria','Deflection geometry',
 'Magneettialueen leveys ei yleensä ole ympyräradan säde. Radan keskipiste ja suorakulmainen kolmio on piirrettävä erikseen. Pieni poikkeama voidaan joskus approksimoida, mutta kaari ja jänne eivät ole sama pituus. Tunnettu sivuttaissiirtymä voi paljastaa säteen ja siitä liikemäärän.',
 'Magnetic-region width is generally not the orbit radius. Draw the centre and a right triangle separately. Small deflections can sometimes be approximated, but arc and chord lengths differ. Measured sideways deflection can reveal radius and therefore momentum.'),
 S('Mallin pätevyys','Model validity',
 'Klassinen mv-liikemäärä ja½mv² vaativat vauhdin olevan paljon valonnopeutta pienempi. Suurella energialla säde liittyy relativistiseen liikemäärään muodossa r=p_perp/(QB). Lukion perusmallissa sivuutetaan törmäykset, säteilyhäviöt, paino ja muut kentät vain silloin, kun niiden vaikutus on tilanteessa pieni.',
 'Classical momentum mv and kinetic energy½mv² require speed well below c. At high energy the radius is r=p_perp/(QB) with relativistic momentum. School models neglect collisions, radiation, gravity and other fields only when their effects are small in the stated situation.')],
 [('Säde ja merkki','Radius and sign','Säde on positiivinen; elektronin merkki näkyy kiertosuunnassa.','Radius is positive; electron sign appears in circulation direction.'),('Keskipiste','Centre','Keskeisvoima ei ole uusi lisävoima vaan magneettisen voiman rooli.','Centripetal force is the role of magnetic force, not an extra force.')],
 ('Älä lisää magneettisen voiman rinnalle erillistä mv²/r-voimaa voimakuvioon.','Do not add mv²/r as a separate force beside the magnetic force.'),['orbit','magnetic-force'],'charged-motion','35–37',
 E('Elektronin pieni ympyrärata','A small electron orbit','Oppikirjassa elektroni saapuu kohtisuoraan kenttään: v=4,7×10⁴m/s ja B=10mT.','The textbook electron enters perpendicularly with v=4.7×10⁴m/s and B=10mT.',[
 ('Valitaan elektronin massa ja varauksen itseisarvo, B=0,010T.','Use electron mass, charge magnitude and B=0.010T.',r'r=\frac{m_ev}{eB}'),
 ('Lasketaan metreinä ja muunnetaan mikrometreiksi.','Calculate in metres and convert to micrometres.',r'r=\frac{9.1094\times10^{-31}\times4.7\times10^4}{1.6022\times10^{-19}\times0.010}\,\mathrm m\approx2.672\times10^{-5}\,\mathrm m')],
 'Säde on noin27µm. Negatiivinen varaus kääntää suunnan mutta ei tee säteestä negatiivista.','The radius is about27µm. Negative charge reverses direction rather than radius sign.','36'))

L('electric-motion',3,('Varatun hiukkasen liike sähkökentässä','Charged-particle motion in an electric field'),
 ('Sähkökenttä voi tehdä työtä ja muuttaa vauhtia; poikittainen kenttä tuottaa klassisessa mallissa paraabeliradan.','An electric field can change speed through work; a transverse field gives a classical parabolic path.'),[
 S('Etumerkillinen voima','Signed force',
 'Sähkökenttä osoittaa positiivisen testivarauksen voiman suuntaan. Protonin voima on E:n suuntainen ja elektronin vastakkainen. Diojen vektorikaavan Q on tässä etumerkillinen, toisin kuin magneettisen voiman suuruuskaavassa. Homogeenisessa kentässä kiihtyvyys qE/m on vakio, kun klassinen malli pätee.',
 'E points along the force on a positive test charge. A proton is forced along E and an electron against it. Q in this slide vector equation is signed, unlike Q in the magnetic-force magnitude equation. Uniform E gives constant acceleration qE/m in the classical model.'),
 S('Pitkittäinen kiihdytys ja hidastus','Longitudinal acceleration and deceleration',
 'Nopeuden suuntainen voima kasvattaa liike-energiaa ja vastakkainen vähentää sitä. Riittävän pitkä hidastava kenttä voi pysäyttää hiukkasen ja kääntää liikkeen; suunta ei siis aina säily. Kiihdytysjännitteen suuruudesta saadaan energian kasvu QU, kun Q ja U määritellään positiivisiksi itseisarvoiksi.',
 'A force along velocity increases kinetic energy; an opposing force decreases it. A sufficiently extended retarding field can stop and reverse a particle, so direction need not remain unchanged. An accelerating-voltage magnitude gives energy gain QU when Q and U are positive magnitudes.'),
 S('Poikittainen kenttä','Transverse field',
 'Valitse x alkunopeuden ja y sähkökentän suuntaan. Ilman muita voimia x-liike on tasaista ja y-liike tasaisesti kiihtyvää. Aika levyjen välillä on L/v_x ja poikkeama½a_y t², jos alkuperäinen v_y=0. Poistumisen jälkeen reitti on suora tangentin suuntaan, jos ulkopuolella ei ole kenttää.',
 'Choose x along initial velocity and y along E. With no other forces, x motion is uniform and y motion uniformly accelerated. Transit time is L/v_x and deflection½a_y t² for initial v_y=0. Beyond the plates the particle travels along the exit tangent if no field remains.'),
 S('Vertailu magneettiseen rataan','Comparison with a magnetic path',
 'Sähkökentän voima ei yleensä pysy kohtisuorassa muuttuvaan nopeuteen, joten se tekee työtä. Homogeeninen poikittainen sähkökenttä tuottaa paraabelin, homogeeninen poikittainen magneettikenttä ympyrän. Kun alkuenergia on suuri, klassisen nopeuden energialasku on tarkistettava ennen ratamallin käyttöä.',
 'Electric force does not generally remain perpendicular to changing velocity, so it does work. A uniform transverse E gives a parabola; a uniform transverse B gives a circle. At high initial energies, verify the classical energy–speed approximation before using these trajectory models.')],
 [('Energia ja potentiaali','Energy and potential','Etumerkillisesti ΔE_k=q(V_alku−V_loppu).','With signed charge, ΔE_k=q(V_initial−V_final).'),('Ajan rooli','The role of time','Sama levypituus antaa hitaammalle hiukkaselle pidemmän vaikutusajan.','The same plate length exposes a slower particle for longer.')],
 ('Pidä kiihdytyksen positiiviset suuruudet erillään etumerkillisestä varauksesta ja potentiaalierosta.','Keep positive acceleration magnitudes distinct from signed potential differences.'),['electric-force','electric-work'],'electric-motion','37–39',
 E('Elektroni kiihdytysjännitteessä','Electron acceleration by a voltage','Diojen ja oppikirjan energiamallin selittävä esimerkki: elektroni lähtee levosta100V:n kiihdyttävään jännitteeseen.','An authored illustration of the source energy model accelerates an electron from rest through100V.',[
 ('Lasketaan saatu energia positiivisena itseisarvona.','Find the positive energy gain.',r'\Delta E_k=eU=1.6022\times10^{-17}\,\mathrm J=100\,\mathrm{eV}'),
 ('Klassinen nopeus saadaan liike-energiasta.','Use classical kinetic energy for speed.',r'v=\sqrt{\frac{2eU}{m_e}}\approx5.93\times10^6\,\mathrm{m/s}'),
 ('Vauhti on noin2% valonnopeudesta, joten klassinen approksimaatio on tässä hyvä.','Speed is about2% of c, making the classical approximation appropriate here.','')],
 'Vauhti on noin5,93×10⁶m/s; kiihtyvyyden suunta on sähkökenttää vastaan.','Speed is about5.93×10⁶m/s and acceleration is opposite E.','37–39',False))

L('selectors',3,('Nopeusvalitsin ja massaspektrometri','Velocity selectors and mass spectrometers'),
 ('Ristikkäiset kentät valitsevat vauhdin; erillinen magneettialue paljastaa massa–varaussuhteen.','Crossed fields select speed; a separate magnetic region reveals mass-to-charge ratio.'),[
 S('Kaksi vastakkaista voimaa','Two opposing forces',
 'Nopeusvalitsimessa E ja B suunnataan niin, että sähköinen ja magneettinen voima ovat valitulle hiukkassuunnalle vastakkaiset. Suora rata toteutuu, kun QE=QvB. Varauksen itseisarvo kumoutuu ja läpäisevä vauhti on E/B. Kenttien suunnat täytyy ratkaista ennen suuruuksien yhtälöä.',
 'A selector arranges E and B so their forces oppose for the intended direction of motion. A straight path requires QE=QvB. Charge magnitude cancels, giving transmitted speed E/B. Resolve directions before equating magnitudes.'),
 S('Liian hidas ja liian nopea','Too slow and too fast',
 'Sähköinen voima ei riipu vauhdista mutta magneettinen riippuu. Liian hitaalle hiukkaselle sähköinen osa hallitsee, liian nopealle magneettinen. Aukot päästävät vain lähellä oikeaa nopeutta olevat radat eteenpäin. Negatiivinen varaus kääntää molemmat voimat, joten tasapainonopeus säilyy samassa liikesuunnassa.',
 'Electric force is speed-independent while magnetic force depends on speed. Electric force dominates for a particle that is too slow, magnetic force for one too fast. Apertures transmit trajectories near the selected speed. Negative charge reverses both forces, preserving the balance speed for the same motion direction.'),
 S('Massa kaarevuudesta','Mass from curvature',
 'Valitun nopeuden hiukkaset ohjataan erilliseen homogeeniseen magneettikenttään. Säde r=mv/(QB) antaa m/Q=rB/v. Sama vauhti ja varaus mutta eri massa tuottavat eri säteet, joten isotooppeja voidaan erottaa. Havaittu halkaisija on2r, jos hiukkanen tekee puoliympyrän.',
 'Selected particles enter a separate uniform magnetic analyser. Radius r=mv/(QB) gives m/Q=rB/v. At equal speed and charge, different masses have different radii, allowing isotope separation. A measured diameter is2r for a semicircular path.'),
 S('Mitä mittaus todella määrittää?','What is actually measured?',
 'Ilman varausasteen tuntemista tulos on massa–varaussuhde. Kaksinkertaisesti ionisoitunut hiukkanen voi käyttäytyä eri tavoin kuin yksinkertaisesti ionisoitunut sama isotooppi. Todellinen erotuskyky riippuu myös nopeusjakaumasta, rakojen leveydestä ja kenttien homogeenisuudesta. Malliratkaisussa nämä oletukset ilmoitetaan.',
 'Without a known ion charge state, the result is mass-to-charge ratio. A doubly charged ion differs from a singly charged ion of the same isotope. Real resolution also depends on speed spread, slit widths and field uniformity; state these assumptions in a solution.')],
 [('Valitsin ei yksin punnitse','A selector does not weigh','E/B valitsee vauhdin eikä yksin anna massaa.','E/B selects speed and does not alone determine mass.'),('Kaksi B:tä','Two magnetic regions','Valitsimen ja analysaattorin kentät voivat olla erisuuria.','Selector and analyser fields can have different magnitudes.')],
 ('Älä tulkitse puoliympyrän päätepisteiden väliä säteeksi.','Do not confuse endpoint separation of a semicircle with its radius.'),['selector','orbit'],'selectors','39–40',
 E('Valittu vauhti ja analyysirata','Selected speed and analyser radius','Oppikirjan malliin laadittu selitetty esimerkki: E=2,0kV/m, B_valitsin=0,020T. Protonit jatkavat B_analyysi=0,10T:n kenttään.','An authored example uses E=2.0kV/m and selector B=0.020T. Protons then enter analyser B=0.10T.',[
 ('Tasapainoehto antaa läpäisevän vauhdin.','Force balance gives the selected speed.',r'v=\frac{2000}{0.020}\,\mathrm{m/s}=1.0\times10^5\,\mathrm{m/s}'),
 ('Analyysikentässä käytetään protonin massaa ja varauksen itseisarvoa.','Use proton mass and charge magnitude in the analyser.',r'r=\frac{m_pv}{eB_{\mathrm{analyysi}}}\approx0.0104\,\mathrm m=1.04\,\mathrm{cm}')],
 'Vauhti on1,0×10⁵m/s ja protoniradan säde noin1,04cm.','The selected speed is1.0×10⁵m/s and proton radius about1.04cm.','39–40',False))

L('cyclotron',3,('Syklotroni','The cyclotron'),
 ('Magneettikenttä kaartaa rataa ja raon vaihtuva sähkökenttä antaa energiaa jokaisella oikea-aikaisella ylityksellä.','B bends the path while an alternating gap electric field adds energy at correctly timed crossings.'),[
 S('D-elektrodit ja kiihdytysrako','Dees and the accelerating gap',
 'Kahden D-muotoisen elektrodin välille kytketään vaihtuva jännite. Elektrodien sisällä sähkökenttä on likimain suojattu ja B kääntää radan puoliympyräksi. Raossa E tekee työtä ja lisää liike-energiaa. Jännitteen napaisuuden on vaihduttava ennen seuraavaa vastakkaissuuntaista raon ylitystä.',
 'An alternating voltage is applied between two D-shaped electrodes. Inside, E is approximately screened while B bends the trajectory into a semicircle. In the gap, E does work and increases kinetic energy. Voltage polarity must reverse before the next oppositely directed gap crossing.'),
 S('Miksi taajuus voi olla vakio?','Why can frequency stay fixed?',
 'Klassisessa mallissa r=mv/(QB), joten suurempi vauhti kasvattaa rataa samassa suhteessa. Kierrosaika2πr/v pysyy vakiona2πm/(QB). Siksi sama RF-taajuus sopii kasvavalle spiraalille. Raossa tapahtuva energialisäys on lyhyt verrattuna kierrokseen idealisoidussa kuvassa.',
 'Classically r=mv/(QB), so greater speed increases radius proportionally. The revolution time2πr/v remains2πm/(QB). A fixed RF frequency can therefore synchronise with the growing spiral. Gap energy changes are treated as brief compared with a revolution in the ideal sketch.'),
 S('Energia ja ulostulosäde','Energy and exit radius',
 'Ulkoreunan säde määrää suurimman klassisen vauhdin v=QBR/m ja liike-energian Q²B²R²/(2m). Jokaisessa raon kiihdyttävässä ylityksessä lisäys on QU. Täysi kierros sisältää tavallisesti kaksi ylitystä. B:n vahvistaminen auttaa kaartamaan energisempiä hiukkasia mutta ei itsessään tee kiihdytystyötä.',
 'The exit radius sets classical speed v=QBR/m and kinetic energy Q²B²R²/(2m). Each accelerating gap crossing adds QU. A full revolution normally includes two crossings. Stronger B can bend more energetic particles but does not itself supply acceleration work.'),
 S('Synkronismin rajat','Limits of synchronism',
 'Kun vauhti lähestyy valonnopeutta, relativistinen liikemäärä kasvaa klassista mallia nopeammin eikä kierrosaika säily samana. Tavallinen vakio-B:n ja vakio-RF:n syklotronimalli menettää synkronismin. Tarkastelu koskee varattuja hiukkasia; neutraalia hiukkasta ei kiihdytetä tällä sähköisellä mekanismilla.',
 'As speed approaches c, relativistic momentum grows beyond the classical relation and revolution time is no longer constant. A simple fixed-B, fixed-RF cyclotron loses synchronism. The mechanism requires charged particles; it does not electrically accelerate neutral particles.')],
 [('Työn tekijä','Source of work','Raon E kiihdyttää, elektrodialueen B kaartaa.','Gap E accelerates; dee-region B bends.'),('Puolikas kierros','Half a revolution','Raon napaisuus vaihtuu puolikierroksessa, vaikka RF:n täysi jakso vastaa kierrosta.','Polarity reverses after half a turn while a full RF cycle matches a revolution.')],
 ('Älä oleta klassista vakiojaksoa relativistisille hiukkasille.','Do not assume a classical constant period for relativistic particles.'),['cyclotron','cyclotron-energy','electric-work'],'cyclotron','38–40',
 E('Klassisen syklotronin taajuus','Classical cyclotron frequency','Diojen ja oppikirjan mallin selittävä esimerkki: protonit homogeenisessa1,0T:n kentässä.','An authored illustration of the source model uses protons in a uniform1.0T field.',[
 ('Sijoitetaan protonin massa ja varauksen itseisarvo.','Insert proton mass and charge magnitude.',r'f=\frac{eB}{2\pi m_p}\approx1.5245\times10^7\,\mathrm{Hz}'),
 ('Kierrosaika ja raon ylitysten väli erotetaan.','Distinguish revolution time from successive gap crossings.',r'T=\frac1f\approx65.6\,\mathrm{ns},\qquad T/2\approx32.8\,\mathrm{ns}')],
 'RF-taajuus on noin15,2MHz; napaisuus vaihtuu noin32,8ns välein ideaalimallissa.','RF frequency is about15.2MHz; polarity reverses at intervals of about32.8ns in the ideal model.','38–40',False))

L('wire-force',4,('Magneettinen voima virtajohtimeen','Magnetic force on a current-carrying wire'),
 ('Liikkuvien varausten voimat välittyvät johtimeen ja antavat makroskooppisen voiman IlB sinα.','Forces on moving charges transfer to the wire, producing macroscopic force IlB sinα.'),[
 S('Hiukkasista johtimen voimaksi','From carriers to wire force',
 'Virtajohtimen liikkuvat varaukset kokevat magneettisen voiman. Voima välittyy johtimen rakenteeseen, joten koko johdinosuus voi liikkua. Suoran osuuden voima riippuu virrasta, kentässä olevasta pituudesta ja ulkoisesta B:stä. Omasta kentästä ei lasketa samaan osuuteen kohdistuvaa voimaa tällä yksinkertaisella kaavalla.',
 'Moving charge carriers experience magnetic force and transfer it to the wire structure. The straight segment’s force depends on current, its length inside the field and external B. This simple formula does not calculate a segment force from that same segment’s own field.'),
 S('Virran suunta ja kulma','Current direction and angle',
 'Oikean käden etusormi osoittaa tavanomaisen virran ja keskisormi B:n suuntaan; peukalo antaa voiman. Kulma α on virran suuntaisen johdon ja B:n välissä. Kohtisuorassa F=IlB, samansuuntaisena F=0. Taipuneen johdon eri osien voimat voidaan joutua laskemaan erikseen.',
 'Right index follows conventional current and middle finger B; thumb gives force. α is the angle between current-carrying segment and B. Perpendicular gives F=IlB and parallel gives zero. Different parts of a bent wire may require separate force calculations.'),
 S('Tasapaino ja liike','Equilibrium and motion',
 'Piirrä magneettisen voiman lisäksi paino, tukivoimat ja mahdolliset kitkavoimat. Leijuvalla vaakasauvalla pystysuuntainen tasapaino voi olla IlB=mg. Jos virran suunta käännetään, magneettinen voima kääntyy mutta paino ei. Liikkeen kiihtyvyys ratkaistaan voimien vektorisummasta, ei yksittäisestä voiman itseisarvosta.',
 'Draw weight, support and any friction as well as magnetic force. A levitated horizontal rod can satisfy IlB=mg vertically. Reversing current reverses magnetic force but not weight. Find acceleration from the vector force sum rather than one force magnitude.'),
 S('Moottorin energiatase','Motor energy balance',
 'Johtimen liike voi muuttaa magneettista vuota ja synnyttää liikkeen vastaista induktiojännitettä. Moottorissa sähköenergian lähde tekee kokonaisuudelle työtä, ja osa energiasta muuttuu lämmöksi. Hiukkasen magneettisen voiman työn nollatulos säilyy: liikkuva johdin ja virtalähde muodostavat laajemman energiasysteemin.',
 'Wire motion can change flux and generate a back emf. In a motor the electrical source supplies work and some energy becomes heat. The zero-work property of particle magnetic force remains valid: the moving conductor and supply form a larger energy-conversion system.')],
 [('Vaikuttava pituus','Active length','l on vain kentässä oleva osuus.','l is the part inside the field.'),('Virta vastaan elektronit','Current versus electrons','Johtokaava käyttää tavanomaista virtaa, joten elektronin merkkiä ei vaihdeta vielä uudelleen.','The wire formula uses conventional current; do not reverse electron sign again.')],
 ('Tasapainon ehto ΣF=0 ei päde virran käännön jälkeen automaattisesti.','The equilibrium condition ΣF=0 need not hold after reversing current.'),['wire-force'],'wire-force','40–42',
 E('Alumiinisauva levitaatiossa','Levitating an aluminium rod','Oppikirjan sauva: m=0,030kg,l=0,50m,B=0,50T. Kenttä ja sauva ovat kohtisuorassa.','The textbook rod has m=0.030kg,l=0.50m and B=0.50T, mutually perpendicular.',[
 ('Valitaan virran suunta niin, että magneettinen voima on ylöspäin.','Choose current to make magnetic force upward.',r'IlB=mg\quad\Rightarrow\quad I=\frac{0.030\times9.81}{0.50\times0.50}\,\mathrm A\approx1.18\,\mathrm A'),
 ('Kun virta käännetään samansuuruisena, molemmat voimat osoittavat alas.','After equal-magnitude current reversal both forces point down.',r'\Sigma F=mg+mg=2mg\quad\Rightarrow\quad a=2g\approx19.6\,\mathrm{m/s^2}')],
 'Tasapainovirta on noin1,2A. Käännetty virta antaa aluksi noin2g:n kiihtyvyyden alaspäin, kun muut voimat sivuutetaan.','Equilibrium current is about1.2A. Reversal initially gives about2g downward when other forces are neglected.','42'))

L('parallel-wires',4,('Rinnakkaisten virtajohtimien vuorovaikutus','Interaction between parallel currents'),
 ('Toisen johtimen kenttä vaikuttaa toisen virtaan: samansuuntaiset virrat vetävät puoleensa.','Each wire’s field acts on the other current: parallel currents attract.'),[
 S('Kaksi vaihetta','Two-stage reasoning',
 'Laske ensin johtimen1 kenttä johtimen2 kohdalla. Käytä sitten tätä ulkoisena B:nä johtimen2 voimakaavassa F=I₂lB₁. Tulos on verrannollinen molempiin virtoihin ja tarkasteltavaan pituuteen sekä kääntäen verrannollinen johtimien etäisyyteen. Sama päättely toimii toiselle johtimelle.',
 'First find wire1’s field at wire2. Then use it as external B in F=I₂lB₁. The result is proportional to both currents and segment length and inversely proportional to separation. The reciprocal calculation gives the force on wire1.'),
 S('Suunta kahdella oikean käden säännöllä','Direction from two right-hand rules',
 'Otesääntö antaa B:n suunnan toisen johtimen kohdalla. Kolmen sormen sääntö antaa tämän kentän ja toisen virran voiman. Samansuuntaiset virrat vetävät johtimia yhteen ja vastakkaiset erilleen. Älä päättele suuntaa pelkästään siitä, että molemmat johdot kuljettavat sähköä.',
 'Use the grip rule for B at the other wire, then the three-finger rule for force on its current. Parallel currents attract and antiparallel currents repel. Direction cannot be inferred merely from both wires carrying electricity.'),
 S('Voima pituusyksikköä kohti','Force per unit length',
 'Hyvin pitkille johdoille luonteva suure on F/l yksikössä N/m. Sama kenttä vaikuttaa tarkasteltavan suoran osuuden joka kohtaan likimain samalla tavalla. Malli sivuuttaa johtojen päät, paksuuden ja muun ympäristön kentät. Suurten virtojen johtimien tukirakenteet voivat siksi joutua merkittävään mekaaniseen rasitukseen.',
 'For very long wires F/l in N/m is natural. Each point of the chosen straight segment experiences approximately the same field. The model neglects ends, wire thickness and other fields. High-current conductors can therefore require substantial mechanical support.'),
 S('Ampeerin vanha ja nykyinen määritelmä','Old and current ampere definitions',
 'Oppikirjan kahden äärettömän pitkän johtimen koe havainnollistaa historiallista ampeerin määritelmää. Nyky-SI määrittelee ampeerin alkeisvarauksen täsmällisen arvon kautta. Vanha voimayhtälö säilyy hyödyllisenä mallina, mutta sen historiallista roolia tai μ₀:n entistä täsmällistä arvoa ei esitetä nykyisenä yksikkömääritelmänä.',
 'The textbook’s infinitely long two-wire construction illustrates the historical ampere definition. Current SI defines the ampere through a fixed elementary charge. The force equation remains useful, but its historical role and formerly exact μ₀ value should not be presented as the current unit definition.')],
 [('Oma kenttä ei tähän','Use the other field','Johtimen2 voimaan käytetään B₁:tä johtimen2 kohdalla.','Force on wire2 uses B₁ evaluated at wire2.'),('Vastavuoroisuus','Reciprocity','Johtimien keskinäiset voimat ovat tässä mallissa yhtä suuret ja vastakkaiset.','Mutual forces are equal and opposite in this model.')],
 ('F/l ja F eroavat yksiköiltään; pituus tarvitaan kokonaisvoimaan.','F/l and F have different units; total force requires length.'),['parallel','wire-field','wire-force'],'parallel-wires','42–44',
 E('Historiallisen ampeerikokeen voima','Force in the historical ampere construction','Oppikirjan pitkät johdot ovat1,0m:n etäisyydellä, ja molemmissa kulkee1,0A.','The textbook long wires are1.0m apart and each carries1.0A.',[
 ('Lasketaan voima yhtä metriä kohti lukion μ₀-likiarvolla.','Use the school μ₀ approximation for force per metre.',r'\frac Fl=\frac{4\pi\times10^{-7}}{2\pi}\frac{1.0\times1.0}{1.0}\,\mathrm{N/m}\approx2.0\times10^{-7}\,\mathrm{N/m}'),
 ('Suunta seuraa virroista: samansuuntaiset vetävät puoleensa.','Direction follows currents: matching directions attract.','')],
 'Voima pituusyksikköä kohti on noin2,0×10⁻⁷N/m. Tämä on historiallinen yksikköesimerkki.','Force per length is about2.0×10⁻⁷N/m, illustrating the historical unit construction.','43–44'))

L('torque',4,('Virtasilmukan momentti ja tasavirtamoottori','Loop torque and the dc motor'),
 ('Homogeeninen kenttä voi antaa silmukalle nollan nettovoiman mutta silti kiertävän voimaparin.','A uniform field can give a loop zero net force while still producing a turning couple.'),[
 S('Voimapari','A force couple',
 'Suorakulmaisen silmukan vastakkaisilla sivuilla virrat kulkevat vastakkaisiin suuntiin. Kenttä antaa sivuille vastakkaiset voimat. Voimien summa voi olla nolla, mutta eri vaikutussuorat tuottavat momentin. Kiertyminen ja massakeskipisteen kiihtyminen ovat eri asioita; pelkkä ΣF=0 ei takaa pyörimistasapainoa.',
 'Currents on opposite sides of a rectangular loop run oppositely. The field gives opposite forces. Their sum can vanish while separated lines of action produce torque. Rotation and centre-of-mass acceleration differ; ΣF=0 alone does not establish rotational equilibrium.'),
 S('Pinta-ala ja normaalikulma','Area and normal angle',
 'Momentin suuruus on NIAB sinα, missä α on silmukan normaalin ja B:n kulma. N kasvattaa momenttia, kun jokainen kierros kokee saman kentän. Suurin momentti saadaan normaalin ollessa kohtisuorassa B:tä vastaan eli silmukan tason ollessa kentän suuntainen. Älä käytä tähän johdinosuuden ja B:n kulmaa.',
 'Torque magnitude is NIAB sinα, with α between loop normal and B. N multiplies torque when all turns share the field. Torque is maximal for normal perpendicular to B, meaning the loop plane lies along B. Do not substitute the segment-to-B angle.'),
 S('Kaksi nollamomentin asentoa','Two zero-torque orientations',
 'Momentti on nolla sekä magneettisen momentin ollessa B:n suuntainen että vastakkainen. Ensimmäinen on vakaa ja toinen epävakaa tasapaino vapaasti kääntyvälle dipolille. Vastakkaisessa asennossa pieni poikkeama kasvaa, kun taas vakaassa asennossa palauttava momentti pyrkii oikaisemaan sen.',
 'Torque vanishes when magnetic moment is either parallel or antiparallel to B. The first is stable and the second unstable for a freely rotating dipole. A small disturbance grows at antialignment but produces restoring torque near alignment.'),
 S('Kommutaattori ylläpitää pyörimistä','A commutator maintains rotation',
 'Tasavirtamoottorin jaettu kommutaattori vaihtaa roottorin virran suuntaa sopivasti puolikierroksittain, jotta momentti tukee samaa pyörimissuuntaa. Monikääminen rakenne tasoittaa momenttia. Moottori muuttaa sähköenergiaa mekaaniseksi työksi; vastajännite, resistanssi ja kitka selittävät kuormituksen vaikutusta sekä häviöitä.',
 'A split-ring dc-motor commutator reverses rotor current appropriately each half-turn so torque continues to support rotation. Multiple coils smooth torque. A motor converts electrical energy into mechanical work; back emf, resistance and friction explain load response and losses.')],
 [('Nettovoima ja momentti','Net force and torque','Nollan nettovoima ei poista voimaparin momenttia.','Zero net force does not remove a couple’s torque.'),('Normaali ratkaisee','Normal angle matters','Maksimivuo ja maksimimomentti eivät synny samassa asennossa.','Maximum flux and maximum torque occur at different orientations.')],
 ('Momentin yksikkö N·m vastaa dimensioltaan joulea, mutta momenttia ei ilmoiteta energiana.','Torque has dimension N·m but is not reported as an energy in joules.'),['torque','wire-force'],'torque','44–46',
 E('Maan kentän kääntämä käämi','Coil torque in Earth’s field','Oppikirjassa N=1200,A=4,0cm²,I=1,0A,B=50µT ja normaalin kulma17°.','The textbook uses N=1200,A=4.0cm²,I=1.0A,B=50µT and normal angle17°.',[
 ('Pinta-alan muunnos tarvitsee etuliitteen neliön.','Area conversion requires squaring the prefix factor.',r'A=4.0\times10^{-4}\,\mathrm{m^2}'),
 ('Sijoitetaan momenttikaavaan normaalikulma.','Insert the normal angle into torque.',r'M=1200\times1.0\times4.0\times10^{-4}\times50\times10^{-6}\sin17^\circ\,\mathrm{N\,m}\approx7.02\,\mathrm{\mu N\,m}')],
 'Momentin suuruus on noin7,0µN·m.','The torque magnitude is about7.0µN·m.','45–46'))

L('motional-emf',5,('Liikkuvan johtimen induktiojännite','Motional emf in a moving conductor'),
 ('Liikkuvat varaukset erottuvat johtimen päihin; avoin jännite ja suljetun piirin virta ovat eri asioita.','Moving charges separate towards conductor ends; open-circuit voltage differs from closed-circuit current.'),[
 S('Varausten erottuminen','Charge separation',
 'Kun metallisauva liikkuu poikittain magneettikentässä, sen mukana kulkevat varaukset kokevat qv×B-voiman. Varausta kertyy vastakkaisiin päihin ja syntyy sisäinen sähkökenttä. Avoimessa sauvassa tasapaino saavutetaan, kun sähköinen ja magneettinen voima kumoavat toisensa. Päiden välillä on silloin jännite.',
 'A metal rod moving transversely through B carries charges that experience qv×B. Opposite charge accumulates at the ends, creating an internal electric field. An open rod reaches equilibrium when electric and magnetic forces balance. A voltage then exists between its ends.'),
 S('Geometria tarvitaan','Geometry is essential',
 'Yhteys e=Bℓv pätee, kun sauva, nopeus ja B ovat keskenään kohtisuorassa. Pelkkä sauvan ja kentän kulma ei määritä kaikkia kolmiulotteisia tilanteita. Napaisuus ratkaistaan positiivisen varauksen v×B-suunnasta: se pää, johon positiivinen varaus pyrkii, on korkeammassa potentiaalissa.',
 'e=Bℓv requires rod, velocity and B to be mutually perpendicular. A rod-to-field angle alone cannot specify all three-dimensional geometries. Determine polarity from positive-charge v×B: the end towards which positive charge is pushed has higher potential.'),
 S('Suljettu reitti mahdollistaa virran','A closed path permits current',
 'Johtavat kiskot ja vastus antavat varauksille paluureitin. Resistanssimallissa I=e/R. Liikkeen aikana sauva kasvattaa silmukan pinta-alaa ℓx, joten sen vuon muutosnopeus on Bℓv. Sama jännite saadaan sekä hiukkasvoimasta että Faradayn laista. Piirin itseinduktanssi sivuutetaan tässä vakiovauhtisessa perusmallissa.',
 'Conducting rails and a resistor provide a return path. In a resistive model I=e/R. As the rod moves, loop area grows asℓx and flux changes at Bℓv. Both carrier-force reasoning and Faraday’s law give the same emf. Self-inductance is neglected in this constant-speed basic model.'),
 S('Mekaaninen työ muuttuu sähköenergiaksi','Mechanical work becomes electrical energy',
 'Suljetun piirin virta kokee sauvassa magneettisen voiman, joka vastustaa liikettä. Vakiovauhdin ylläpito vaatii ulkoista työtä. Ideaalisessa vastusmallissa Fv=eI=I²R, joten mekaaninen teho muuttuu lämpötehoksi. Avoimessa piirissä voi olla jännite ilman tämän kuormavirran aiheuttamaa jarrutusvoimaa.',
 'Circuit current experiences a rod force opposing motion. Maintaining constant speed requires external work. In the ideal resistive model Fv=eI=I²R, converting mechanical input to heat. An open circuit can have voltage without braking from this load current.')],
 [('Avoin piiri','Open circuit','Jännite ei edellytä jatkuvaa virtaa.','A voltage does not require sustained current.'),('Napaisuuden vaihto','Polarity reversal','Nopeuden tai B:n kääntö kääntää jännitteen. Molempien kääntö säilyttää sen.','Reversing v or B reverses emf; reversing both preserves it.')],
 ('Johdinsauvan liikuttaminen B:n suuntaisesti ei anna automaattisesti e=Bℓv:tä.','Moving a rod parallel to B does not automatically give e=Bℓv.'),['motional','flux'],'motional-emf','49–52',
 E('Kiskoilla liikkuva sauva','Rod moving along rails','Oppikirjassa ℓ=1,0m,v=0,50m/s,B=2,5mT ja piirin R=1,0Ω. B, sauva ja liike ovat kohtisuorassa.','The textbook uses ℓ=1.0m,v=0.50m/s,B=2.5mT and circuit R=1.0Ω, mutually perpendicular.',[
 ('Lasketaan induktiojännitteen itseisarvo.','Calculate emf magnitude.',r'e=B\ell v=2.5\times10^{-3}\times1.0\times0.50\,\mathrm V=1.25\,\mathrm{mV}'),
 ('Koko piirin resistanssi määrää virran.','Total circuit resistance sets current.',r'I=\frac eR=\frac{1.25\,\mathrm{mV}}{1.0\,\Omega}=1.25\,\mathrm{mA}')],
 'Virta on noin1,3mA. Liikkeen suunnan vaihto kääntää virran.','Current is about1.3mA. Reversing motion reverses current.','51'))

L('faraday',5,('Faradayn laki ja vuokuvaaja','Faraday’s law and flux graphs'),
 ('Induktiojännite on vuokytkennän negatiivinen muutosnopeus; B, pinta-ala tai asento voivat muuttua.','Emf is the negative rate of change of flux linkage; B, area or orientation can change.'),[
 S('Kolme tapaa muuttaa vuota','Three ways to change flux',
 'Silmukan vuo voi muuttua kentän voimakkuuden, pinta-alan tai normaalin ja kentän kulman muuttuessa. Induktio ei siis edellytä johtimen liikettä: muuttuva kenttä voi indusoida jännitteen paikallaan olevaan käämiin. Vakio kenttä ja paikallaan oleva muuttumaton silmukka eivät tuota jatkuvaa induktiojännitettä.',
 'Flux can change through field strength, surface area or normal angle. Induction therefore does not require conductor motion: changing B can induce emf in a stationary coil. Constant B with an unchanged stationary loop does not produce sustained induced emf.'),
 S('Keskiarvo ja hetkellisarvo','Average and instantaneous emf',
 'Aikavälin keskimääräinen jännite on−NΔΦ/Δt. Hetkellinen arvo on−N dΦ/dt, joka luetaan tangentin kulmakertoimesta. Saman alku- ja loppuvuon välinen kokonaismuutos voi olla nolla, vaikka välissä syntyy ensin positiivinen ja sitten negatiivinen jännite. Siksi keskiarvo ei korvaa koko aikakuvaajaa.',
 'Average emf over an interval is−NΔΦ/Δt; instantaneous emf is−N dΦ/dt, read from a tangent. Equal initial and final flux can give zero net change even when positive and negative emf occur in between. An average cannot replace the full time trace.'),
 S('Käämin kierrosmäärä','Counting turns',
 'Jos jokaisen kierroksen läpi kulkee sama Φ, sarjakierrosten jännitteet summautuvat N-kertaisiksi. Jos lähtösuureeksi on jo annettu vuokytkentä NΦ, sitä ei kerrota N:llä uudelleen. Kierrosten erilaiset vuot on tarvittaessa summattava erikseen. Vuo yksikössä Wb ja sen muutosnopeus yksikössä Wb/s erotetaan.',
 'Equal single-turn flux Φ gives N times the emf for N series turns. If the given quantity is already flux linkage NΦ, do not multiply by N again. Unequal turn fluxes must instead be summed. Distinguish flux in Wb from its rate in Wb/s.'),
 S('Kuvaajan osat','Reading trace segments',
 'Nouseva suora vuossa antaa vakion negatiivisen jännitteen valitulla kiertosuunnalla. Vaakasuora osuus antaa nollan, laskeva suora positiivisen vakion. Jyrkempi kulmakerroin merkitsee suurempaa itseisarvoa. Äkillisen ideaalisen kulman kohdalla derivaatta voi olla määrittelemätön; todelliset muutokset ovat äärellisen nopeita.',
 'A rising straight flux segment gives constant negative emf in the chosen direction. A flat segment gives zero and a falling straight segment positive emf. Steeper slope means larger magnitude. At a sharp ideal corner a derivative may be undefined; real transitions occur over finite times.')],
 [('Mikä muuttuu?','What changes?','Suuri vakio magneetti ei yksin takaa induktiota.','A large stationary constant magnet does not alone guarantee induction.'),('Yksikkötarkistus','Unit check','Wb/s=V tarkistaa kaavan dimension.','Wb/s=V checks the equation dimension.')],
 ('Tangenttia ei piirretä e(t)-kuvaajaan vuon derivaatan sijasta.','Find the slope of Φ(t), not of e(t), when calculating emf.'),['faraday-average','faraday','flux'],'faraday','51–54',
 E('Lineaarisesti muuttuva vuo','Linearly changing flux','Oppikirjan Faraday-mallin selittävä esimerkki:100kierrosta ja yhden kierroksen vuo kasvaa2,0mWb:stä5,0mWb:iin0,20sekunnissa.','An authored example uses100turns with single-turn flux increasing from2.0mWb to5.0mWb in0.20s.',[
 ('Muutoksen etumerkki on positiivinen.','The flux change is positive.',r'\Delta\Phi=(5.0-2.0)\times10^{-3}\,\mathrm{Wb}=3.0\times10^{-3}\,\mathrm{Wb}'),
 ('Kierrosmäärä kerrotaan muutosnopeudella kerran.','Multiply the rate by the turn count once.',r'\overline e=-100\frac{3.0\times10^{-3}}{0.20}\,\mathrm V=-1.5\,\mathrm V')],
 'Keskimääräinen jännite on−1,5V valitussa kiertosuunnassa. Se on myös hetkellisarvo, jos vuo muuttuu lineaarisesti.','Average emf is−1.5V in the chosen direction, also the instantaneous value for linear flux change.','52–53',False))

L('lenz',5,('Lenzin laki ja induktion suunta','Lenz’s law and induction direction'),
 ('Indusoitunut virta vastustaa vuon muutosta, ei aina alkuperäistä magneettikenttää.','Induced current opposes the change in flux, not always the original field.'),[
 S('Muutos on vastustettava asia','The change is what is opposed',
 'Jos pinnan läpi ulospäin suuntautuva vuo kasvaa, indusoituneen virran kenttä suuntautuu sisään. Jos sama ulospäin suuntautuva vuo heikkenee, indusoitunut kenttä suuntautuu ulos ja pyrkii säilyttämään sitä. Lenzin laki ei siis tarkoita aina vastakkaista kenttää.',
 'If outward flux grows, induced-current B points inward. If the same outward flux decreases, induced B points outward to sustain it. Lenz’s law therefore does not always mean a field opposite the original one.'),
 S('Kolmen askeleen suuntapäättely','Three-step direction reasoning',
 'Määritä ensin ulkoisen vuon suunta ja kasvaako vai väheneekö se. Valitse sitten muutosta vastustavan indusoituneen B:n suunta. Ratkaise vasta lopuksi virran kiertosuunta silmukan oikean käden otteella. Tämä erottaa kentän muutoksen ja virran suunnan eikä vaadi miinusmerkin arvaamista.',
 'First identify external flux direction and whether it increases or decreases. Next choose induced B to oppose that change. Finally use the loop grip rule to obtain current circulation. This separates flux change from current direction and avoids guessing the minus sign.'),
 S('Lähestyvä ja loittoneva magneetti','Approaching and receding magnets',
 'Magneetin lähestyessä käämi voi muodostaa lähestyvää napaa hylkivän pään. Loitontuessa virta vaihtuu ja vuorovaikutus pyrkii pitämään magneetin lähellä. Jännitepulssien merkit ovat vastakkaiset. Pulssin korkeus riippuu muutosnopeudesta, ja putoavan magneetin liikkeeseen voi vaikuttaa induktiivinen jarrutus.',
 'An approaching magnet can induce a coil pole that repels it. On recession the current reverses and interaction tends to retain the magnet. The voltage pulses have opposite signs. Pulse height depends on flux-change rate, and a falling magnet can experience inductive braking.'),
 S('Energian säilyminen','Energy conservation',
 'Jos induktiovirta vahvistaisi syynä olevaa muutosta ilman ulkoista energiansyöttöä, liike ja sähköenergia voisivat kasvaa itsestään. Lenzin suunnalla ulkoisen liikuttajan on tehtävä työtä tai magneetin mekaaninen energia vähenee. Tämä energia päätyy esimerkiksi piirin lämpöön. Induktio ei ole energian ilmainen lähde.',
 'If induced current reinforced the initiating change without energy input, motion and electrical energy could grow spontaneously. With Lenz’s direction, an external mover supplies work or the magnet loses mechanical energy. That energy can become circuit heat. Induction is not a free source of energy.')],
 [('Vähenevä B','Decreasing B','Indusoitunut kenttä voi olla ulkoisen kentän suuntainen.','The induced field can align with the external field.'),('Jännite ja virta','Emf and current','Lenzin virtasuunta edellyttää suljettua johtavaa reittiä; jännite voi olla avoimenakin.','A current direction presumes a closed conducting path; open-circuit emf can still exist.')],
 ('Magneetin napaisuus yksin ei riitä: myös liikkeen suunta on tiedettävä.','Magnet polarity alone is insufficient: motion direction also matters.'),['faraday'],'lenz','53–54',
 E('Kasvava kenttä paperin sisään','An increasing field into the page','Oppikirjan Lenz-mallin selittävä suuntatulkinta: suljetun silmukan läpi B kasvaa paperin sisään.','An authored direction example has increasing B into the page through a closed loop.',[
 ('Kasvua vastaan tarvitaan ulospäin suuntautuva indusoitunut kenttä.','Opposing the increase requires induced B out of the page.',''),
 ('Oikean käden peukalo ulos antaa sormien kiertosuunnaksi vastapäivän katselijasta.','A thumb out of the page gives counterclockwise fingers as viewed by the observer.',''),
 ('Jos alkuperäinen sisäänpäin suuntautuva B heikkenee, molemmat päätelmät vaihtuvat.','If the original inward B decreases, both conclusions reverse.','')],
 'Kasvavalle sisäänpäin suuntautuvalle vuolle virta on vastapäivään.','Increasing inward flux gives counterclockwise induced current.','53–54',False))

L('generator',5,('Pyörivä käämi ja vaihtovirtageneraattori','Rotating coils and ac generators'),
 ('Generaattori muuntaa mekaanista energiaa sähköenergiaksi muuttamalla käämin vuota jaksollisesti.','A generator converts mechanical energy to electrical energy through periodic coil-flux change.'),[
 S('Kulma muuttuu tasaisesti','The angle changes uniformly',
 'Homogeenisessa kentässä pyörivän käämin pinta-ala säilyy, mutta normaalikulma kasvaa muodossaωt+α₀. Kun alkuvaiheeksi valitaan nolla, yhden kierroksen vuo on AB cosωt. Faradayn laki antaa N-kierroksiselle käämille sinimuotoisen jännitteen. Muutos syntyy asennosta, ei siitä, että B:n suuruuden pitäisi vaihdella.',
 'A rotating coil keeps its area while its normal angle changes asωt+α₀. Choosing zero initial phase gives single-turn flux AB cosωt. Faraday’s law gives sinusoidal emf for N turns. Orientation changes the flux even when B itself is constant.'),
 S('Vuo ja jännite ovat eri vaiheessa','Flux and emf have different phase',
 'Vuon ollessa suurimmillaan tai pienimmillään sen tangentti on vaakasuora ja jännite nolla. Vuon nollakohdissa muutos on nopein ja jännitteen itseisarvo suurin. Yhden täyden vuojakson aikana jännite vaihtaa merkkiä. Plus- ja miinusvaiheet riippuvat valitusta normaalista ja napojen merkinnöistä.',
 'At flux maxima or minima, the tangent is horizontal and emf zero. At flux zero crossings, change is fastest and emf magnitude greatest. Emf changes sign during a full flux cycle. Positive and negative phases depend on normal and terminal conventions.'),
 S('Amplitudin säätäminen','Changing amplitude',
 'Huippujännite on NABω. Kierrosten, pinta-alan, kentän tai kulmanopeuden kasvu kasvattaa amplitudia ideaalissa mallissa. Pyörimisnopeuden kaksinkertaistus myös kaksinkertaistaa taajuuden, joten jännitekuvaaja muuttuu sekä korkeammaksi että tiheämmäksi. Usean napaparin todellisessa generaattorissa sähköinen taajuus voi olla mekaanista kierrostaajuutta suurempi.',
 'Peak emf is NABω. Increasing turns, area, field or angular speed raises amplitude ideally. Doubling rotation speed also doubles frequency, making the voltage trace taller and more compressed in time. In a multipole real generator, electrical frequency can exceed mechanical revolution frequency.'),
 S('Kuorma ja vastamomentti','Load and opposing torque',
 'Suljetun kuorman virta tuottaa pyörimistä vastustavan momentin, joten turbiinin tai muun pyörittäjän on syötettävä mekaanista tehoa. Avoimessa piirissä voi olla jännite ilman kuormavirtaa. Virta on jännitteen vaiheessa vain resistiivisessä kuormassa; yleiseen kuormaan ei siirretä tätä oletusta automaattisesti.',
 'Load current produces opposing torque, requiring mechanical input from a turbine or another driver. An open circuit can have emf without load current. Current is in phase with voltage only for a resistive load; do not assume that for every load.')],
 [('Maksimiarvot','Extrema','Maksimivuo antaa nollajännitteen, ei maksimijännitettä.','Maximum flux gives zero emf, not maximum emf.'),('Moottori ja generaattori','Motor and generator','Sama sähkömekaaninen vuorovaikutus toimii eri energian siirtosuunnissa.','The same electromechanical interaction supports opposite energy-transfer directions.')],
 ('Kierrostaajuus f ja kulmanopeusω eroavat tekijällä2π.','Rotation frequency f and angular speedω differ by2π.'),['generator','faraday'],'generator','55–57',
 E('Tarvittava pyörimisnopeus','Required rotation speed','Oppikirjan generaattorissa N=1000,A=10,0cm²,B=3,0T ja tavoitehuippu e₀=10V.','The textbook generator has N=1000,A=10.0cm²,B=3.0T and target peak e₀=10V.',[
 ('Muunnetaan yhden kierroksen ala.','Convert single-turn area.',r'A=10.0\times10^{-4}\,\mathrm{m^2}=0.00100\,\mathrm{m^2}'),
 ('Ratkaistaanω amplitudista ja muutetaan kierrostaajuudeksi.','Findω from peak emf and convert to revolutions per second.',r'f=\frac{e_0}{2\pi NAB}=\frac{10}{2\pi\times1000\times0.00100\times3.0}\,\mathrm{Hz}\approx0.531\,\mathrm{Hz}')],
 'Käämin on pyörittävä noin0,53kierrosta sekunnissa eli32kierrosta minuutissa.','The coil must rotate at about0.53revolutions/s, or32rpm.','56–57'))

L('ac',6,('Vaihtovirta, tehollisarvot ja teho','Alternating current, rms and power'),
 ('Siniaallon keskiarvo voi olla nolla samalla kun sen tehollisarvo ja vastuksen lämpöteho ovat positiivisia.','A sine wave can have zero mean while rms and resistor heating are positive.'),[
 S('Hetkellisarvo ja jakso','Instantaneous value and period',
 'Vaihtojännite ja vaihtovirta vaihtavat suuntaa jaksollisesti. Pienet u(t) ja i(t) kuvaavat hetkeä, alaindeksillä0 varustetut arvot huippua. Taajuus on jaksonajan käänteisluku. Suomessa käytetyn verkkosähkön perusmalli on50Hz: jaksonaika20ms. Diojen yhdysvaltalainen60Hz-kuva ei määritä Suomen järjestelmää.',
 'Alternating voltage and current reverse periodically. Lowercase u(t) and i(t) are instantaneous, while subscript0 denotes peaks. Frequency is inverse period. The Finnish mains model is50Hz, giving a20ms period. The slides’ US60Hz illustration does not define Finland’s system.'),
 S('Tehollisarvon merkitys','Meaning of rms',
 'Tehollinen virta lämmittää samaa ideaalivastusta yhtä suurella keskimääräisellä teholla kuin vastaava tasavirta. RMS saadaan neliöimällä hetkellisarvo, laskemalla aikakeskiarvo ja ottamalla neliöjuuri. Puhdas siniaalto antaa huipun jaettuna√2:lla. Pelkkä etumerkillinen keskiarvo tai huippuarvon puolitus ei anna RMS-arvoa.',
 'Rms current produces the same average heating in an ideal resistor as the corresponding dc current. Square the instantaneous value, average in time, then take the square root. A pure sine gives peak divided by√2. Neither the signed mean nor half the peak gives rms.'),
 S('Hetkellinen ja keskimääräinen teho','Instantaneous and average power',
 'Ideaalivastuksessa u ja i ovat samassa vaiheessa, joten niiden tulo on aina ei-negatiivinen. p(t) värähtelee taajuudella2f ja sen keskiarvo on UI=I²R. Jos virta ja jännite ovat eri vaiheessa, osa energiasta voi palautua lähteeseen ja keskimääräiseen tehoon tarvitaan tehokerroin.',
 'For an ideal resistor, u and i are in phase and their product is nonnegative. p(t) oscillates at2f and averages to UI=I²R. With phase shift, some energy can return to the source and average power needs a power factor.'),
 S('230V ei ole huippuarvo','230V is not the peak',
 'Kotitalouden230V on mallissa tehollinen vaihejännite. Siniaallon huippu on noin325V ja huipusta huippuun noin650V. Lukema ei tarkoita, että jännite pysyisi vakiona230V:ssa. Jos aaltomuoto on säröytynyt, huippu/RMS-suhde ei välttämättä ole√2 ja mittarin mittausmenetelmä on huomioitava.',
 'Household230V is the model’s rms phase voltage. A sine has peak about325V and peak-to-peak about650V. The rating does not mean instantaneous voltage stays at230V. Distortion can change peak/rms ratio, and meter response then matters.')],
 [('Nollakeskiarvo','Zero mean','Jännitteen keskiarvo nolla ei merkitse siirtyvän energian olevan nolla.','Zero mean voltage does not imply zero energy transfer.'),('RMS ja huippu','Rms and peak','Teholaskussa käytetään keskenään saman määritelmän mukaisia U- ja I-arvoja.','Use consistently defined voltage and current values in power calculations.')],
 ('P=UI ei ole yleinen kaikkien AC-kuormien pätötehokaava.','P=UI is not the real-power equation for every ac load.'),['ac','rms','resistor-power'],'ac','61–64',
 E('Vedenkeittimen virran huippu','Peak current of a kettle','Oppikirjassa ideaalisen resistiivisen vedenkeittimen keskimääräinen teho on1200W ja jännite230V RMS.','The textbook ideal resistive kettle averages1200W at230V rms.',[
 ('Lasketaan ensin tehollinen virta.','Find rms current first.',r'I=\frac PU=\frac{1200}{230}\,\mathrm A\approx5.217\,\mathrm A'),
 ('Sinimuotoisen virran huippu saadaan kertomalla√2:lla.','Multiply rms current by√2 for a sinusoidal peak.',r'i_0=\sqrt2 I\approx7.38\,\mathrm A')],
 'Tehollinen virta on noin5,2A ja huippu7,4A.','Rms current is about5.2A and peak current7.4A.','64'))

L('impedance',6,('Impedanssi ja vaihe-ero','Impedance and phase'),
 ('Impedanssi määrää sinimuotoisen virran suuruuden; vaihe-ero kertoo energian varastoinnista ja palautumisesta.','Impedance sets sinusoidal current magnitude; phase describes energy storage and return.'),[
 S('Resistanssia yleisempi vaste','A response broader than resistance',
 'Vaihtovirralla kelan ja kondensaattorin kenttiin varastoituu energiaa, jota voidaan palauttaa lähteelle. Niiden vaikutusta virtaan ei kuvata pelkällä lämpöä tuottavalla resistanssilla. Impedanssin suuruus Z=U/I yhdistää vasteen annetulla taajuudella. Yksikkö on ohmi, mutta sama yksikkö ei tee Z:sta aina resistanssia.',
 'Inductor and capacitor fields store energy that can return to the source. Their current response is not simply heat-producing resistance. Impedance magnitude Z=U/I describes the response at a specified frequency. Its unit is ohm, but that does not make it identical to resistance.'),
 S('Sarjamallin kolmio','The series-model triangle',
 'Sarjapiirissä resistiivinen ja reaktiivinen osa ovat vaihe-esityksessä kohtisuorat. Siksi Z=√(R²+X²), missä X on nettoreaktanssi etumerkkeineen. Induktiivinen ja kapasitiivinen vaikutus voivat osin kumota toisensa. Tavallinen U/I-suoran kulmakerroin antaa Z:n vain, kun taajuus ja piirin ominaisuudet säilyvät.',
 'In a series phasor model, resistive and reactive components are perpendicular, giving Z=√(R²+X²), where X is signed net reactance. Inductive and capacitive effects can partly cancel. A U/I slope gives fixed Z only when frequency and circuit properties stay fixed.'),
 S('Vaihe näkyy aikakuvaajassa','Phase appears in time traces',
 'Induktiivisessa mallissa virta laahaa jännitettä ja kapasitiivisessa voi edistää sitä. Kuvaajien samansuuntaisten nollakohtien aikaeroΔt antaa vaihe-eron2πΔt/T. Jos verrataan väärää huippua tai vastakkaissuuntaista nollakohtaa, syntyy puolen jakson virhe. Akselit ja mittauspolaarisuudet on tarkistettava.',
 'In an inductive model current lags voltage; in a capacitive model it can lead. The separationΔt between corresponding same-direction zero crossings gives phase2πΔt/T. Using the wrong peak or opposite-direction zero crossing introduces a half-cycle error. Check axes and measurement polarities.'),
 S('Pätöteho ja näennäisteho','Real and apparent power',
 'Sinimuotoisessa vakiotilassa P=UI cosφ. Tulo UI on näennäisteho yksikössä VA. Ideaalinen reaktiivinen osa voi vaihtaa energiaa edestakaisin ilman keskimääräistä häviötä, vaikka virtaa kulkee. Todellinen kela sisältää myös resistanssia ja muita häviöitä. Säröytyneelle virralle tarvitaan yleisempi tehokerroin.',
 'In sinusoidal steady state P=UI cosφ. UI is apparent power in VA. An ideal reactive element exchanges energy without average dissipation despite nonzero current. Real coils also have resistance and other losses. Distorted currents require a more general power factor.')],
 [('Suuruus ja vaihe','Magnitude and phase','Z=U/I ei yksin määritäφ:tä.','Z=U/I alone does not determineφ.'),('Sama U ja I','Same U and I','Eri vaihe-eroilla sama UI voi vastata eri pätötehoja.','Equal UI can correspond to different real power for different phases.')],
 ('Älä käytä UI:ta lämpötehona, jos kuorman vaihe-eroa ei tunneta.','Do not interpret UI as heating power without knowing the load phase.'),['impedance','impedance-series','power-factor'],'impedance','64–65',
 E('Sama virta, pienempi pätöteho','Same current, lower real power','Oppikirjan impedanssi- ja vaihekonseptin selittävä esimerkki: U=230V,I=2,0A,cosφ=0,80.','An authored illustration uses U=230V,I=2.0A and cosφ=0.80.',[
 ('Jännitteen ja virran suhde antaa impedanssin suuruuden.','Voltage-to-current ratio gives impedance magnitude.',r'Z=230/2.0\,\Omega=115\,\Omega'),
 ('Näennäisteho ja pätöteho erotetaan.','Separate apparent and real power.',r'S=UI=460\,\mathrm{VA},\qquad P=460\times0.80\,\mathrm W=368\,\mathrm W')],
 'Z=115Ω ja P=368W. Luku460VA ei ole suoraan368W:n kanssa sama suure.','Z=115Ω and P=368W.460VA is not the same quantity as368W.','64–65',False))

L('transformer',6,('Muuntaja ja induktiivinen kytkentä','Transformers and inductive coupling'),
 ('Yhteinen muuttuva vuo yhdistää käämit; jännitesuhde seuraa kierrosmääräsuhteesta.','Shared changing flux links coils; the voltage ratio follows the turns ratio.'),[
 S('Ensiö, toisio ja sydän','Primary, secondary and core',
 'Ensiökäämin muuttuva virta synnyttää muuttuvaa magneettivuota, joka ohjautuu sydämen kautta myös toisioon. Faradayn laki antaa kummallekin käämille jännitteen suhteessa kierrosmäärään. Sähköinen energia voi näin siirtyä ilman galvaanista yhteyttä käämien välillä. Kaikki todelliset muuntajat eivät kuitenkaan ole erotusmuuntajia.',
 'Changing primary current produces changing magnetic flux linked through a core to the secondary. Faraday’s law gives coil voltage proportional to turns. Energy can transfer without a galvanic connection between windings, although not every real transformer is an isolation transformer.'),
 S('Jännite ja virta muuttuvat vastakkaisesti','Voltage and current scale oppositely',
 'Ideaalisti U₂/U₁=N₂/N₁. Suurempi toision kierrosmäärä nostaa jännitettä. Häviöttömässä resistiivisen kuorman mallissa tuloteho ja lähtöteho ovat samat, joten suurempi jännite tarkoittaa pienempää vastaavaa virtaa. Muuntaja ei kasvata tehoa kierrosmäärää lisäämällä eikä muuta syöttötaajuutta.',
 'Ideally U₂/U₁=N₂/N₁. More secondary turns raise voltage. In a lossless resistive-load model input and output powers are equal, so higher voltage corresponds to lower current. Adding turns does not multiply power or change supply frequency.'),
 S('Avoin toisio ja todellinen hyötysuhde','Open secondary and real efficiency',
 'Avoimessa toisiossa voi olla jännite mutta ei kuormavirtaa. Todellisen ensiön magnetointivirta ja sydämen häviöt eivät tällöin välttämättä ole nollia. Kuormitettuna kuparihäviöt, pyörrevirrat, hystereesi ja vuotovuo rajoittavat ideaalista mallia. Hyötysuhteessa verrataan todellisia lähtö- ja tulotehoja.',
 'An open secondary can have voltage without load current. A real primary can still draw magnetising current and supply core losses. Under load, copper loss, eddy currents, hysteresis and leakage limit the ideal model. Efficiency compares actual output and input real powers.'),
 S('Miksi tasainen DC ei riitä?','Why steady dc is insufficient',
 'Tasainen vuo antaa nollan induktiojännitteen. Kytkentähetki tai pulssitettu tasavirta voi silti muuttaa vuota ja indusoida jännitettä. Langaton lataus hyödyntää käämien induktiivista kytkentää muuttuvalla virralla; se ei ole sama kuin kauas säteilevä radioantenni. Lähikentän kytkentä riippuu voimakkaasti geometriasta.',
 'Steady flux gives zero induced emf. Switching or pulsed dc can nevertheless change flux and induce voltage. Wireless charging uses inductive coil coupling with changing current; this differs from a far-field radio antenna. Near-field coupling depends strongly on geometry.')],
 [('Kierrosmäärä','Turn count','Sama vuon muutos vaikuttaa joka kierrokseen, joten jännitteet summautuvat.','The same flux change acts per turn, so winding voltages add.'),('Virran suhde','Current ratio','Ideaalinen virransuhde koskee kuormitettua mallia ja sivuuttaa magnetointivirran.','The ideal current ratio applies to a loaded model neglecting magnetising current.')],
 ('Toision jännite ei tarkoita samaa asiaa kuin toision virta tai hyötyteho.','Secondary voltage is distinct from secondary current or delivered power.'),['transformer','faraday'],'transformer','65–67',
 E('Jännitettä alentava ideaalimuuntaja','An ideal step-down transformer','Tätä sivustoa varten laadittu esimerkki oppikirjan mallista: N₁=500,N₂=50,U₁=230V ja resistiivisen kuorman I₂=2,0A.','An authored example uses N₁=500,N₂=50,U₁=230V and resistive-load I₂=2.0A.',[
 ('Kierrosmääräsuhde antaa toision tehollisjännitteen.','Turns ratio gives secondary rms voltage.',r'U_2=230\frac{50}{500}\,\mathrm V=23\,\mathrm V'),
 ('Teho säilyy ideaalissa mallissa.','Power is conserved ideally.',r'P_2=U_2I_2=46\,\mathrm W,\qquad I_1=\frac{P_2}{U_1}=0.20\,\mathrm A')],
 'Toisio antaa23V ja2,0A; ensiön kuormavirta on0,20A ideaalissa mallissa.','The secondary supplies23V at2.0A; ideal primary load current is0.20A.','65–67',False))

L('rectification',6,('Tasasuuntaus ja jännitteen tasoitus','Rectification and smoothing'),
 ('Tasasuuntaaja tekee virrasta yksisuuntaista; tasainen ja säädetty jännite tarvitsee erillisen käsittelyn.','A rectifier makes current unidirectional; smooth regulated voltage needs further processing.'),[
 S('Diodi suuntavalintana','A diode selects direction',
 'Ideaalinen diodi johtaa yhteen suuntaan ja estää vastakkaiseen. Yhden diodin puoliaaltotasasuuntaaja päästää vastuskuormaan vain toisen puolijakson. Jäljelle jäävät pulssit ovat samansuuntaisia mutta niiden arvo ei ole vakio. Todellisella diodilla on kynnysmäinen jännitehäviö ja häviötehoa.',
 'An ideal diode conducts in one direction and blocks the other. A one-diode half-wave rectifier passes only one half-cycle to a resistor. Pulses have one polarity but are not constant. Real diodes introduce a forward voltage drop and dissipate power.'),
 S('Siltatasasuuntaaja','A bridge rectifier',
 'Neljän diodin sillassa eri diodipari johtaa eri puolijaksolla. Kuorman läpi virta kulkee silti samaan suuntaan. Ideaalisen täysaaltojäännöksen pulssitaajuus on2f, joten50Hz:n sinisyötöstä saadaan100Hz:n pulsseja. Kaksi sarjassa johtavaa diodia aiheuttaa todellisessa sillassa jännitehäviötä.',
 'A four-diode bridge uses a different pair on each half-cycle while current through the load keeps the same direction. Ideal full-wave pulse frequency is2f, giving100Hz pulses from a50Hz sine. Two conducting series diodes introduce voltage loss in a real bridge.'),
 S('Kondensaattori tasoittaa','A capacitor smooths',
 'Kuorman rinnalle lisätty kondensaattori latautuu huippujen lähellä ja purkautuu kuormaan niiden välissä. Jännitteeseen jää aaltoilua, joka riippuu kuormasta, kapasitanssista ja pulssitaajuudesta. Tasoitus ei ole sama kuin tarkka jännitteensäätö: regulaattori tai hakkuriohjaus voi olla erillinen toiminto.',
 'A capacitor across the load charges near peaks and discharges into the load between them. Ripple depends on load, capacitance and pulse frequency. Smoothing is not precise regulation; a regulator or switching controller may provide a separate function.'),
 S('Laitteen toimintoketju','The functions in a power supply',
 'Jännitteen muuntaminen, tasasuuntaus, suodatus ja säätö ovat erillisiä tehtäviä. Kaikki modernit laturit eivät tee niitä samassa järjestyksessä tai käytä verkkotaajuista muuntajaa. Revisiossa tunnista annetusta kytkennästä virran reitti kummallakin puolijaksolla ja kuvaa, minkä osan kukin komponentti hoitaa.',
 'Voltage conversion, rectification, filtering and regulation are separate functions. Modern chargers need not implement them in the same order or use a mains-frequency transformer. In revision, trace each half-cycle’s current path in the given circuit and explain each component’s role.')],
 [('Yksisuuntainen ei vakio','Unidirectional is not constant','Täysaaltotasasuunnattu siniaalto käy yhä nollassa ilman tasoitusta.','An unsmoothed full-wave sine still reaches zero.'),('2f','Twice the frequency','Pulssien toistotaajuus kaksinkertaistuu, vaikka alkuperäinen AC-taajuus ei vaihdu.','Pulse repetition doubles without changing the source’s ac frequency.')],
 ('Älä kutsu pelkkää diodisiltaa tasaisen vakiojännitteen lähteeksi.','Do not describe a diode bridge alone as a constant-voltage source.'),[],'rectification','67–68',
 E('50Hz:n siniaallon tasasuuntaus','Rectifying a50Hz sine','Oppikirjan diodimallissa verrataan puoliaallon ja täysaallon kuormajännitettä.','The textbook diode model compares half-wave and full-wave load voltages.',[
 ('Puoliaallossa vain joka toinen puolijakso säilyy: yksi pulssi20ms:n välein.','Half-wave retains alternate half-cycles: one pulse every20ms.',''),
 ('Sillassa molemmat puolijaksot antavat samanmerkkisen pulssin: väli10ms.','A bridge gives a same-polarity pulse on both half-cycles: interval10ms.',r'f_{\mathrm{pulse}}=2\times50\,\mathrm{Hz}=100\,\mathrm{Hz}'),
 ('Kumpikin aaltoilee ilman kondensaattoria; diodit eivät yksin säädä lähtöjännitettä.','Both ripple without a capacitor; diodes alone do not regulate output.','')],
 'Täysaalto käyttää molemmat puolijaksot, mutta tasoitus ja säätö ovat erillisiä toimintoja.','Full-wave rectification uses both half-cycles, while smoothing and regulation remain separate.','67–68'))

L('transmission',6,('Sähkönsiirto ja kolmivaiheverkko','Power transmission and three-phase supply'),
 ('Suurjännite pienentää saman tehon siirtovirtaa ja johtojen lämpöhäviöitä.','High voltage reduces current and wire heating for a given transmitted power.'),[
 S('Miksi siirtohäviö syntyy?','Why transmission loses power',
 'Johdinten resistanssi muuttaa sähköenergiaa lämmöksi teholla I²R ja aiheuttaa jännitehäviön IR. Resistanssi kasvaa pituuden mukana ja pienenee poikkipinta-alan kasvaessa. Materiaali ja lämpötila vaikuttavat resistiivisyyteen. Laskussa on määriteltävä, sisältääkö R koko meno–paluureitin vai yhden vaihejohtimen.',
 'Conductor resistance converts electrical energy to heat at I²R and causes voltage drop IR. Resistance grows with length and falls with cross-sectional area. Material and temperature affect resistivity. Specify whether R covers the whole return path or one phase conductor.'),
 S('Sama teho suuremmalla jännitteellä','The same power at higher voltage',
 'Yksinkertaisessa resistiivisessä siirtomallissa I=P/U. Kun jännite kymmenkertaistetaan samalla teholla, virta pienenee kymmenesosaan ja I²R-häviö sadasosaan. Generaattorin jännitettä voidaan nostaa muuntajalla siirtoa varten ja laskea kulutuksen lähellä. Eristys ja verkon rakenne rajoittavat toteutusta.',
 'In a simple resistive transfer model I=P/U. Increasing voltage tenfold at fixed power reduces current tenfold and I²R loss hundredfold. Transformers can raise generator voltage for transmission and lower it near users. Insulation and network design limit practical implementation.'),
 S('Kolme vaihetta','Three phases',
 'Symmetrisessä kolmivaihejärjestelmässä samansuuruiset sinijännitteet ovat120°:n vaihe-erossa. Vaiheen ja nollan välinen tehollisjännite on tavallisessa pienjännitemallissa230V; vaiheiden välinen noin400V. Niiden suhde on√3, ei√2. Moottorien pyörivä kenttä ja tasaisempi kokonaisteho ovat järjestelmän hyötyjä.',
 'A balanced three-phase system has equal sinusoidal phase voltages120° apart. In the usual low-voltage model, phase-to-neutral rms voltage is230V and phase-to-phase about400V. Their ratio is√3, not√2. Benefits include rotating motor fields and smoother total power.'),
 S('Älä sekoita kolmea kerrointa','Keep the factors distinct',
 'Sinimuodon huippu/RMS-suhde√2, kolmivaiheen pää-/vaihejännitesuhde√3 ja kolmen johdon häviökerroin3 ovat eri asioita. Kun U on vaiheiden välinen jännite, kokonaisteho on√3UI cosφ ja vaihejohtojen häviö3I²R_vaihe. Oppikirjan yksinkertaista RP²/U²-yhteyttä ei siirretä tähän määrittelemättä suureita uudelleen.',
 'Sine peak/rms√2, line/phase voltage√3 and three-conductor loss factor3 describe different relations. With line-to-line U, total power is√3UI cosφ and conductor loss3I²R_phase. Do not transplant the textbook’s simple RP²/U² expression without redefining quantities.')],
 [('Teho säilyy vain ideaalisti','Only ideal power conservation','Korkea jännite vähentää häviöitä, ei tee niistä automaattisesti nollia.','High voltage reduces losses without making them automatically zero.'),('Laitejännite','Appliance voltage','Kolmivaihelaitteen yksittäisen elementin jännite riippuu kytkennästä.','Voltage across one element of a three-phase appliance depends on its connection.')],
 ('Älä käytä400V:n pääjännitettä ja yksivaiheista P=UI:tä samassa kolmivaihelaskussa.','Do not combine400V line voltage with single-phase P=UI in a three-phase calculation.'),['loss','wire-loss','three-phase'],'transmission','68–70',
 E('Jännitteen nosto pienentää häviötä','Raising voltage reduces loss','Oppikirjan siirtomalliin laadittu esimerkki: lähetyspisteen P=100kW ja koko johdinreitin R=2,0Ω. Verrataan1,0kV ja10kV jännitteitä yksivaiheisessa ideaalissa tehomallissa.','An authored single-phase comparison uses sending-end P=100kW and total wire-path R=2.0Ω at1.0kV and10kV.',[
 ('Pienemmällä jännitteellä virta on100A.','At the lower voltage current is100A.',r'I_1=100000/1000=100\,\mathrm A,\qquad P_{h1}=100^2\times2.0=20000\,\mathrm W'),
 ('Kymmenkertainen jännite antaa kymmenesosan virran.','Tenfold voltage gives one tenth the current.',r'I_2=100000/10000=10\,\mathrm A,\qquad P_{h2}=10^2\times2.0=200\,\mathrm W')],
 'Mallin johtohäviö pienenee20kW:sta0,20kW:iin eli sadasosaan. Vastaanottotehot ovat vastaavasti80kW ja99,8kW, kun muita häviöitä ei ole.','Modelled wire loss falls from20kW to0.20kW, a hundredfold reduction. Delivered powers are80kW and99.8kW respectively when there are no other losses.','68–69',False))

L('eddy-currents',6,('Pyörrevirrat ja niiden sovellukset','Eddy currents and applications'),
 ('Muuttuva vuo synnyttää yhtenäiseen johtimeen virtasilmukoita, jotka voivat jarruttaa ja lämmittää.','Changing flux drives current loops in bulk conductors, producing braking and heating.'),[
 S('Piiri voi syntyä metallin sisään','A circuit can lie within the metal',
 'Ulkoinen johdinsilmukka ei ole induktiovirran edellytys. Johtavan levyn sisällä varaukset voivat muodostaa sulkeutuvia reittejä. Kun niiden läpäisemä vuo muuttuu, syntyy pyörrevirtoja. Virrat eivät aina ole täydellisiä ympyröitä: geometria ja kentän jakauma määräävät reitit.',
 'Induced current does not require an externally wired loop. Charges can follow closed paths inside a conducting plate. Changing flux through those paths creates eddy currents. They need not form perfect circles; geometry and field distribution determine their routes.'),
 S('Lenzin jarrutus','Lenz braking',
 'Kenttäalueelle tulevan tai siitä poistuvan levyn vuo muuttuu ja indusoituneet kentät vastustavat liikettä. Putkessa putoava magneetti voi menettää mekaanista energiaa putken lämmöksi, vaikka putki ei olisi ferromagneettinen. Täysin homogeenisessa äärettömässä kentässä jäykän levyn tasainen siirto ei yksin takaa jatkuvia pyörrevirtoja.',
 'A plate entering or leaving a field region changes flux and experiences motion-opposing induction. A magnet falling in a conducting pipe can transfer mechanical energy into pipe heat even if the pipe is not ferromagnetic. Uniform translation through an everywhere uniform field does not alone guarantee sustained eddy currents.'),
 S('Häviöiden pienentäminen','Reducing losses',
 'Muuntajan yhtenäinen metallisydän voisi kuumentua pyörrevirroista. Toisistaan eristetyt ohuet levyt katkaisevat suuria virtareittejä. Metallilevyn urat voivat samalla periaatteella vähentää jarrutusta. Vastuksen vaikutusta lämpöön ei päätellä irrallaan: on tiedettävä, säilyykö jännite, virta vai muuttuva vuo vertailussa samana.',
 'A solid metal transformer core could heat through eddy currents. Thin mutually insulated laminations interrupt large loops. Slots in a plate can likewise reduce braking. Do not infer heating from resistance alone: specify whether voltage, current or changing flux is held fixed.'),
 S('Hyödyllinen lämpö ja jarrutus','Useful heating and braking',
 'Induktiokuumennus, metallinilmaisimet, materiaalivikojen etsintä ja metallien lajittelu hyödyntävät pyörrevirtoja. Induktioliedessä kattilan pohja lämpenee sähkömagneettisesta vaikutuksesta ja lasi voi lämmetä kuumasta astiasta. Pyörrevirtajarru toimii liikkeessä ja yleensä heikkenee nopeuden pienetessä; se ei yksin pidä paikallaan olevaa kuormaa lukittuna.',
 'Induction heating, metal detection, flaw detection and metal sorting exploit eddy currents. An induction hob heats the pan electromagnetically, while its glass can also warm by contact. Eddy-current braking acts during motion and generally weakens at low speed; it does not alone lock a stationary load.')],
 [('Johtava riittää','Conductivity matters','Alumiiniin ja kupariin voi indusoitua pyörrevirtoja ilman ferromagneettisuutta.','Aluminium and copper can carry eddy currents without ferromagnetism.'),('Energia','Energy','Jarrutuksessa mekaaninen energia siirtyy lämmöksi.','Braking transfers mechanical energy into heat.')],
 ('Kaikki metallin ja magneetin välinen jarrutus ei ole staattista magneettista vetovoimaa.','Metal–magnet braking need not be static magnetic attraction.'),['faraday'],'eddy-currents','70–72',
 E('Yhtenäinen ja uritettu levy','Solid and slotted plates','Oppikirjan pyörrevirtamallissa johtava levy heiluu magneettikentän rajalla.','In the textbook model a conducting plate swings across a magnetic-field boundary.',[
 ('Yhtenäinen levy sallii laajoja sulkeutuvia virtoja ja liikkeen vastaisia kenttiä.','A solid plate permits large closed loops and opposing magnetic interaction.',''),
 ('Urat katkaisevat virtareittejä, joten muuten samanlaisessa asetelmassa vaimennus voi pienentyä.','Slots interrupt loops, reducing damping in an otherwise comparable arrangement.',''),
 ('Energian katoamisen sijasta tarkastellaan levyn ja ympäristön lämpenemistä.','Account for warming of plate and surroundings rather than disappearing energy.','')],
 'Urien vaikutus selittyy induktiovirtojen reiteillä; levyjen massat ja geometriat pidetään vertailussa huomioituina.','Slots alter induced-current paths; a fair comparison accounts for mass and geometry.','70–72'))

L('antennas',7,('Antennit ja langaton tiedonsiirto','Antennas and wireless communication'),
 ('Kiihtyvät varaukset lähettävät aaltoja; vastaanotin muuttaa aallon kentän sähköiseksi signaaliksi.','Accelerating charges emit waves; a receiver converts the wave field into an electrical signal.'),[
 S('Lähikentästä säteilyyn','From near fields to radiation',
 'Antennin ajassa vaihteleva virta liikuttaa varauksia kiihtyvästi ja voi lähettää sähkömagneettista säteilyä. Kaukokentässä E ja B muodostavat etenevän poikittaisen aallon. Paikallaan oleva varaus tai tasainen virta eivät yksin muodosta samanlaista jatkuvaa radioaaltoa. Lähellä antennia kenttien rakenne on kaukokenttämallia monimutkaisempi.',
 'Time-varying antenna current accelerates charges and can emit electromagnetic radiation. In the far field E and B form a travelling transverse wave. A stationary charge or steady current alone does not produce the same continuous radio wave. Near the antenna the field structure is more complex than the far-field model.'),
 S('Vastaanotto ja suunta','Reception and orientation',
 'Saapuvan aallon sähkökenttä vaikuttaa vastaanottoantennin varauksiin ja synnyttää jännitesignaalin. Vaste riippuu antennin suuntakuviosta, polarisaatiosta, koosta ja sovituksesta. Ideaalinen suora dipoli säteilee voimakkaasti sivulle ja heikosti akselinsa suuntaan. Antennin asento ei siksi ole yhdentekevä.',
 'The incident E field acts on charges in a receiving antenna and produces a voltage signal. Response depends on direction pattern, polarisation, size and matching. An ideal straight dipole radiates strongly broadside and weakly along its axis. Orientation therefore matters.'),
 S('Kantoaalto ja informaatio','Carrier and information',
 'Kantoaallon amplitudia, taajuutta tai vaihetta voidaan muuttaa informaation mukaan. Vastaanotin valitsee taajuusalueen ja ilmaisee modulaation takaisin signaaliksi. Kantoaallon taajuus ei ole sama kuin puheen taajuus tai bittinopeus. Taajuuskaista, häiriöt ja signaali–kohinasuhde rajoittavat tiedonsiirtoa.',
 'Information can modulate carrier amplitude, frequency or phase. A receiver selects a band and demodulates the information. Carrier frequency is distinct from speech frequency or bit rate. Bandwidth, interference and signal-to-noise ratio constrain communication.'),
 S('Yhteys opetussuunnitelmaan','Connection to the syllabus',
 'Oppikirja merkitsee tämän osan opetussuunnitelmaa laajentavaksi lisätiedoksi. Se sitoo yhteen FY7:n kentät, aaltomallin, induktion ja taajuusvalinnan. Puoliaaltodipolin kokonaispituus on ideaalisti noinλ/2, mutta käytännön antennin päätyvaikutukset ja ympäristö muuttavat sopivaa pituutta.',
 'The textbook explicitly labels this section as enrichment beyond the syllabus. It connects FY7 fields, waves, induction and frequency selection. An ideal half-wave dipole has total length aboutλ/2, but end effects and surroundings change practical tuning.')],
 [('Säteily ja lataus','Radiation and charging','Induktiivinen lähikenttälataus ja kaukokentän radioyhteys ovat eri toimintatapoja.','Inductive near-field charging and far-field radio transmission use different regimes.'),('Nopeus','Speed','Signaali ei siirrä informaatiota tyhjiön valonnopeutta nopeammin.','A signal does not transmit information faster than vacuum light speed.')],
 ('Staattisten E- ja B-kenttien olemassaolo ei yksin tee niistä etenevää säteilyä.','The presence of static E and B does not alone make a radiating wave.'),['dipole','em-speed','wave'],'antennas','74–77',
 E('100MHz:n puoliaaltodipoli','A100MHz half-wave dipole','Oppikirjan puoliaaltomallin selittävä esimerkki: kantoaallon taajuus100MHz.','An authored illustration of the textbook half-wave model uses a100MHz carrier.',[
 ('Muunnetaan taajuus hertseiksi ja lasketaan tyhjiöaallonpituus.','Convert frequency to hertz and find vacuum wavelength.',r'\lambda_0=\frac{299792458}{100\times10^6}\,\mathrm m\approx3.00\,\mathrm m'),
 ('Ideaalinen dipolin kokonaispituus on puolet aallonpituudesta.','Ideal total dipole length is half a wavelength.',r'\ell\approx\lambda_0/2\approx1.50\,\mathrm m')],
 'Ideaalinen kokonaispituus on noin1,5m; todellisen antennin viritys vaatii rakennekohtaisen tarkennuksen.','Ideal total length is about1.5m; a real antenna requires construction-specific tuning.','75–77',False),True)

L('resonance',7,('LC-värähtelypiiri ja taajuusvalinta','LC oscillation and frequency selection'),
 ('Energia vaihtuu kondensaattorin sähköisen ja kelan magneettisen kentän välillä.','Energy oscillates between capacitor electric and inductor magnetic fields.'),[
 S('Vapaa sähkömagneettinen värähtely','Free electromagnetic oscillation',
 'Ladattu kondensaattori alkaa purkautua kelan kautta. Kasvava virta varastoi energiaa kelan magneettikenttään. Kun kondensaattorin varaus on hetkellisesti nolla, virta on suurimmillaan ideaalissa piirissä. Kelan induktio ylläpitää virtaa, joka lataa kondensaattorin vastakkaismerkkiseksi; sykli jatkuu.',
 'A charged capacitor discharges through an inductor. Rising current stores magnetic energy. When capacitor charge is momentarily zero, current is maximal ideally. Induction sustains current and charges the capacitor with opposite polarity; the cycle continues.'),
 S('Energiat ja vaihe','Energy and phase',
 'Kondensaattorin energia on½CU² ja kelan½LI². Näissä U ja I tarkoittavat saman hetken arvoja, eivät AC-teholaskun RMS-arvoja. Jännitteen ja virran ääriarvot eivät osu samaan hetkeen. Häviöttömässä vapaassa LC-piirissä energioiden summa säilyy, vaikka niiden jakautuminen muuttuu.',
 'Capacitor energy is½CU² and inductor energy½LI². Here U and I are instantaneous, not rms values from ac power calculations. Voltage and current extrema occur at different times. A lossless free LC circuit conserves their total energy while its distribution changes.'),
 S('Ominaistaajuus ja resonanssi','Natural frequency and resonance',
 'Ideaalinen ominaistaajuus on1/(2π√LC). Suurempi L tai C pienentää sitä. Todellisen piirin resistanssi vaimentaa värähtelyä, joten jatkuva vaste tarvitsee energiansyöttöä. Lähellä resonanssia vaste voi kasvaa, mutta huipun korkeus ja leveys riippuvat häviöistä sekä kytkennästä.',
 'The ideal natural frequency is1/(2π√LC); increasing L or C lowers it. Resistance damps real oscillations, so sustained response requires input. Near resonance response can grow, but peak height and width depend on losses and circuit coupling.'),
 S('Viritys ja kaistanleveys','Tuning and bandwidth',
 'Vastaanottimen virityspiiri valitsee halutun taajuusalueen esimerkiksi kapasitanssia muuttamalla. Ääretön valikoivuus ei ole realistinen: vastaanotettavan modulaation tarvitsema kaista täytyy päästää läpi. Prosentin taajuuspoikkeama ei siksi yleisesti sammuta vastaanottoa. Tämä oppikirjan lisätieto syventää FY7:n kokonaisuutta opetussuunnitelman yli.',
 'A receiver tunes a band, for example by changing capacitance. Infinite selectivity is unrealistic: the required modulation bandwidth must pass. A one-percent detuning does not universally eliminate reception. This textbook enrichment extends the FY7 core syllabus.')],
 [('Energia ei virta','Energy is not current','Virran suurimmalla hetkellä kondensaattorin energia voi olla nolla ja kelan suurin.','At maximum current, capacitor energy can vanish while inductor energy is greatest.'),('Viritys','Tuning','Nelinkertainen kapasitanssi puolittaa ideaalisen ominaistaajuuden.','Quadrupling capacitance halves the ideal natural frequency.')],
 ('Älä laske ideaalisen LC-piirin kokonaisenergiaa yhtäaikaisista U_max- ja I_max-arvoista.','Do not sum energies from U_max and I_max as if both maxima occur simultaneously.'),['lc','lc-energy'],'resonance','74–77',
 E('Ominaistaajuuden laskeminen','Calculating the natural frequency','Oppikirjan LC-mallin selittävä esimerkki: L=1,0mH ja C=100nF.','An authored illustration of the textbook LC model uses L=1.0mH and C=100nF.',[
 ('Etuliitteet muunnetaan ennen tuloa.','Convert prefixes before multiplying.',r'LC=(1.0\times10^{-3})(100\times10^{-9})\,\mathrm{s^2}=1.0\times10^{-10}\,\mathrm{s^2}'),
 ('Lasketaan 2π√LC:n käänteisluku.','Take the square root and divide1 by2π times that result.',r'f_0=\frac1{2\pi\sqrt{1.0\times10^{-10}}}\,\mathrm{Hz}\approx1.59\times10^4\,\mathrm{Hz}')],
 'Ideaalinen ominaistaajuus on noin15,9kHz.','The ideal natural frequency is about15.9kHz.','75',False),True)

# Complete the smaller textbook connections without making extra task pages.
def lesson(short):
    return next(x for x in LESSONS if x['id']=='fy7-'+short)

lesson('photometry')['sections'].insert(1,S('Valovoima ja suunta','Luminous intensity and direction',
 'Valovoima kuvaa, kuinka paljon valovirtaa lähde lähettää tiettyyn suuntaan avaruuskulmaa kohti. Sen yksikkö on kandela, cd. Suuntaava valaisin voi antaa suuren valovoiman yhdessä suunnassa ilman suurta kokonaisvalovirtaa. Älä sekoita valovoimaa valaistusvoimakkuuteen: jälkimmäinen koskee vastaanottavaa pintaa ja ilmoitetaan lukseina.',
 'Luminous intensity describes luminous flux per solid angle in a particular direction and is measured in candela, cd. A directional lamp can have large intensity in one direction without a large total luminous flux. Distinguish it from illuminance, which concerns a receiving surface and is measured in lux.'))
lesson('thermal-spectra')['sections'].append(S('Auringon spektri ja kosminen tausta','The solar spectrum and cosmic background',
 'Kuuma tiheä lähde antaa laajan lämpösäteilyn jatkumon. Viileämmän kaasun atomit absorboivat valittuja aallonpituuksia, jolloin jatkuvaan spektriin tulee tunnistettavia tummia viivoja. Siten spektri voi kertoa sekä lämpötilasta että koostumuksesta. Mustan kappaleen500nm:n huippu vastaa noin5800K:ä. Noin2,7K:n kosminen mikroaaltotausta on hyvin kylmän lämpöspektrin esimerkki, jota käsitellään lisää FY8:ssa.',
 'A hot dense source gives a broad thermal continuum. Atoms in cooler gas absorb selected wavelengths, leaving identifiable dark lines in that continuum. Spectra can therefore reveal both temperature and composition. A blackbody500nm peak corresponds to about5800K. The roughly2.7K cosmic microwave background illustrates a much colder thermal spectrum and is developed further in FY8.'))
lesson('ac')['sections'][2]['formula']=r'\[p(t)=u_0i_0\sin^2\omega t,\qquad P=\frac12u_0i_0=\frac12p_{\max}=UI\]'
lesson('ac')['sections'][2]['body']=B(
 'Ideaalivastuksessa u ja i ovat samassa vaiheessa, joten niiden tulo on ei-negatiivinen. p(t) värähtelee taajuudella2f ja sinimuodon neliön keskiarvo on½. Siksi keskimääräinen teho on puolet hetkellisen tehon maksimista ja yhtä suuri kuin UI=I²R. Vaihe-erossa osa energiasta voi palautua lähteeseen ja tarvitaan tehokerroin.',
 'For an ideal resistor, u and i are in phase and their product is nonnegative. p(t) oscillates at2f, while mean sine squared is½. Average power is therefore half the instantaneous maximum and equals UI=I²R. With phase shift, some energy can return to the source and a power factor is required.')
lesson('reflection-refraction')['sections'].append(S('Tasapaksu levy','A parallel-sided slab',
 'Yhdensuuntaisten pintojen lasilevyssä valo taittuu sisään ja uudelleen ulos. Jos lähtö- ja paluuaine ovat samat, ulostuleva säde on alkuperäisen suuntainen mutta voi olla sivusuunnassa siirtynyt. Levyn paksuus ja tulokulma vaikuttavat siirtymään. Tämä eroaa prismasta, jonka pinnat eivät ole yhdensuuntaiset.',
 'Light refracts into and out of a parallel-sided glass slab. With the same external medium on both sides, the exiting ray is parallel to the original but can be laterally displaced. Thickness and incidence affect the shift. A prism differs because its faces are not parallel.'))
lesson('dispersion')['sections'].append(S('Sateenkaaren synty','Formation of a rainbow',
 'Vesipisara taittaa valoa sisään tullessa ja ulos lähdettäessä sekä heijastaa sitä sisällään. Dispersio erottaa värien havaintosuunnat. Ensisijaisessa kaaressa punainen näkyy ulkoreunalla ja violetti sisäreunalla. Yksittäinen pisara ei yleensä lähetä kaikkia värejä samaan havaintosuuntaan; eri suunnissa olevat pisarat muodostavat havaitun kaaren.',
 'A water drop refracts light on entry and exit and reflects it internally. Dispersion separates the observed colour directions. The primary bow has red outside and violet inside. One drop does not generally send every colour towards the same observer direction; differently located drops form the visible bow.'))
lesson('interference')['sections'].append(S('Ohutkalvojen värit','Thin-film colours',
 'Ohuen kalvon etu- ja takapinnalta heijastuneet aallot voivat interferoida. Kulkumatkaero riippuu kalvon paksuudesta, taitekertoimesta ja kulmasta; myös heijastuksen mahdollinen vaihemuutos vaikuttaa. Saippuakalvon väri voi siksi vaihtua katselukulmalla tai paksuudella. Pelkkää kaksoisraon d sinα-kaavaa ei käytetä tähän eri geometriaan.',
 'Reflections from a thin film’s front and rear surfaces can interfere. Path difference depends on thickness, index and angle, and reflection can add a phase shift. Soap-film colour can therefore change with angle or thickness. The double-slit d sinα formula does not apply directly to this geometry.'))
lesson('magnets')['sections'].append(S('Sulkeutuvat kenttäviivat','Closed field lines',
 'Sauvamagneetin ulkopuolella kenttäviivat kulkevat N-päästä S-päähän ja sisällä takaisin S:stä N:ään. Ne muodostavat sulkeutuvia käyriä eivätkä ala tai lopu magneettiseen napaan sähköisen kentän varausten tavoin. Nykyisen klassisen mallin magneettisia yksinapoja ei ole havaittu.',
 'Outside a bar magnet, field lines run N to S and inside return S to N. They form closed curves rather than starting or ending on poles as electric field lines can on charges. Isolated magnetic monopoles have not been observed.'))
lesson('charged-motion')['sections'].append(S('Oppikirjan toinen esimerkki: protonin poikkeama','Second textbook example: proton deflection',
 'Sivuilla36–37 protoni kulkee aluksi1,0×10⁵m/s kohtisuorasti50µT:n kenttään ja vastakkainen seinä on15m:n päässä alkuperäiseen liikesuuntaan. Oppikirjan vakioilla r≈20,87m. Ympyrägeometria antaa sivusiirtymän r−√(r²−15²)≈6,36m. Kenttäalueen leveys15m ei siis ole radan säde; muita voimia ja törmäyksiä ei tässä ideaalissa tyhjiömallissa ole.',
 'On pp36–37 a proton initially travels at1.0×10⁵m/s perpendicular to50µT, with the opposite wall15m along its original direction. Using the textbook constants gives r≈20.87m. Circle geometry gives sideways shift r−√(r²−15²)≈6.36m. The15m region width is not the radius; other forces and collisions are excluded in this ideal vacuum model.',
 r'r=\frac{mv}{QB}\approx20.87\,\mathrm m,\qquad \Delta x=r-\sqrt{r^2-(15\,\mathrm m)^2}\approx6.36\,\mathrm m'))
lesson('electric-motion')['sections'].append(S('Lineaarikiihdytin','The linear accelerator',
 'Peräkkäiset kiihdytysraot voivat kasvattaa varatun hiukkasen energiaa vaiheistetulla jännitteellä. Suojattujen elektrodialueiden läpi kulkemisen ajoitus sovitetaan jännitteen vaihteluun. Jokaisen kiihdyttävän raon työ lisätään energiataseeseen. Magneetteja voidaan käyttää ohjaukseen, mutta varsinainen energialisäys tulee sähkökentistä.',
 'A sequence of gaps can accelerate a charged particle with correctly phased voltages. Transit through screened electrode regions is timed to the changing voltage. Add the work of each accelerating gap to the energy balance. Magnets can steer the beam, but electric fields supply its energy gain.'))
# Correct a source-viewpoint ambiguity and keep printed torque provenance exact.
lesson('coils')['sections'][2]['body']=B(
 'Kun silmukan päätyä katsotaan ulkopuolelta ja virta kiertää vastapäivään, B tulee kohti katselijaa ja pääty on N-pää. Vastakkaiselta puolelta sama virta näyttää myötäpäivään kiertävältä. Katselusuunta on siksi ilmoitettava. Diojen peukaloa koskeva sähkökenttä-sana on korjattu magneettikentäksi.',
 'Viewed at a loop end from outside, counterclockwise current gives B towards the observer and identifies the N-facing end. From the opposite side the same current looks clockwise. Always state viewpoint. The slides’ reference to an electric field along the thumb is corrected to magnetic field.')
FORMULAS['torque']['derivation']=False
FORMULAS['torque']['conditions']=B(
 'Homogeeninen B ja tasomainen N-kierroksinen käämi. Oppikirjan painettu momenttikaava; α on normaalin ja B:n kulma, eri kulma kuin yksittäisen johdinosuuden voimakaavassa.',
 'Uniform B and a plane N-turn coil. Printed textbook torque relation; α is the normal-to-B angle, different from the angle in a single segment’s force equation.')

SLIDE_REFS={
 'magnets':[(SLIDES2,'2,4–8')], 'earth-field':[(SLIDES2,'13–14')],
 'flux':[(SLIDES2,'8,10,13–14')], 'wire-field':[(SLIDES,'8'),(SLIDES2,'2,9–10')],
 'coils':[(SLIDES2,'11–12,15–16')], 'magnetic-force':[(SLIDES,'2–7'),(SLIDES2,'10')],
 'charged-motion':[(SLIDES,'6–7,21–22')], 'electric-motion':[(SLIDES,'15–18,23')],
 'selectors':[(SLIDES,'2–7,15–18')], 'cyclotron':[(SLIDES,'19–25')],
 'wire-force':[(SLIDES,'9–10')], 'parallel-wires':[(SLIDES,'11–13')],
 'torque':[(SLIDES,'9–10')], 'ac':[(SLIDES,'26')],
}
READINGS={
 'rates':('Kulmakerroin kuvaa muutosnopeutta, ei pystyakselin arvoa. Tarkista Wb/s=V.','Slope measures rate, not the vertical value. Check Wb/s=V.'),
 'em-waves':('E, B ja etenemissuunta ovat keskenään kohtisuorassa. Kentän amplitudit eivät ole samassa yksikköasteikossa.','E, B and propagation are mutually perpendicular. Field amplitudes do not share a unit scale.'),
 'spectrum':('Aallonpituus ja taajuus kasvavat vastakkaisiin suuntiin. Rajat ovat likimääräisiä.','Wavelength and frequency increase in opposite directions; boundaries are approximate.'),
 'thermal-spectrum':('Mallikäyrät esittävät lämpötilan vaikutuksen spektriin, eivät mitattua aurinkospektriä.','Model curves show temperature effects, not a measured solar spectrum.'),
 'polarisation':('Suotimen akseli valitsee sähkökentän komponentin. Ristikkäisyyden ideaalinen sammutus ei ole tavallista varjostusta.','A filter axis selects a field component; ideal crossed extinction differs from simple blocking.'),
 'colour':('Valojen lisääminen ja spektrikomponenttien poistaminen ovat eri prosesseja.','Adding lights and removing spectral components are different processes.'),
 'photometry':('Sama valovirta jakautuu etäisyyden neliön mukana kasvavalle alalle.','The same flux spreads over area growing with distance squared.'),
 'reflection-refraction':('Kaikki sädeoptiikan kulmat luetaan paikallisesta normaalista.','All ray angles are measured from the local normal.'),
 'dispersion':('Prisman kummassakin pinnassa on oma normaali. Värien eroa voidaan korostaa selkeyden vuoksi.','Each prism face has its own normal. Colour separation may be exaggerated for clarity.'),
 'total-reflection':('Kokonaisheijastus vaatii n₁>n₂ ja rajakulman ylityksen.','Total internal reflection requires n₁>n₂ and incidence above critical.'),
 'interference':('Kentät summautuvat ensin; intensiteetti määräytyy kokonaisamplitudista.','Fields add first; resultant amplitude determines intensity.'),
 'double-slit':('Rakojen leveys ja keskikohtien väli d ovat eri mittoja.','Slit width differs from centre spacing d.'),
 'grating':('Kertalukujen lukumäärään sisältyy keskimaksimi ja molemmat puolet.','Count the centre and both sides among allowed orders.'),
 'magnets':('Kenttäviivat sulkeutuvat. Magneetin ulkopuolella suunta on N:stä S:ään.','Field lines close. Outside a magnet they run from N to S.'),
 'earth-field':('Maantieteelliset ja magneettiset navat erotetaan. Inklinaatio mitataan vaakatasosta.','Distinguish geographic and magnetic poles. Inclination is measured from horizontal.'),
 'flux':('Kulma on B:n ja normaalin välissä. Pinnan suuntainen kenttä antaa nollavuon.','The angle lies between B and the normal; a field along the plane gives zero flux.'),
 'wire-field':('Oikean käden peukalo seuraa tavanomaista virtaa ja sormet kentän kiertoa.','The right thumb follows conventional current and fingers the field circulation.'),
 'coils':('Kenttä tulee N-päästä ulos. Oikean käden peukalo näyttää sisäisen B:n suunnan.','B emerges from N; the grip-rule thumb gives internal B.'),
 'magnetic-force':('Piste on ulos paperista ja risti sisään. Negatiivinen varaus kääntää positiivisen varauksen voimansuunnan.','Dot means out of the page and cross into it; negative charge reverses positive-charge force.'),
 'charged-motion':('v_perp kaartuu, v_parallel säilyy. Magneettinen voima ei tee työtä.','v_perp curves and v_parallel persists; magnetic force does no work.'),
 'electric-motion':('Poikittainen E antaa klassisen paraabelin. Poistuessa nopeus on radan tangentin suuntainen.','Transverse E gives a classical parabola; exit velocity is tangent to the path.'),
 'selectors':('Valitsimen ja analysaattorin kentillä on eri tehtävät ja mahdollisesti eri suuruudet.','Selector and analyser fields have different roles and may have different magnitudes.'),
 'cyclotron':('Energia kasvaa vain kiihdytysraoissa; klassinen kierrosaika säilyy vauhdin kasvaessa.','Energy rises in accelerating gaps; the classical period stays constant as speed grows.'),
 'wire-force':('Johtimen voima seuraa tavanomaista virtaa ja ulkoista kenttää.','Wire force follows conventional current and external B.'),
 'parallel-wires':('Johdon1 kenttä ratkaistaan johdon2 kohdalla ennen voimaa.','Find wire1’s field at wire2 before finding force.'),
 'torque':('Voimaparin momentti voi olla suuri, vaikka nettovoima on nolla.','A couple can produce large torque despite zero net force.'),
 'motional-emf':('Suljetun piirin virta tuottaa liikettä vastustavan voiman; avoin sauva voi silti olla jännitteinen.','Closed-circuit current gives opposing force; an open rod can still have voltage.'),
 'faraday':('Jännitteen etumerkki ja itseisarvo seuraavat vuokuvaajan negatiivisesta kulmakertoimesta.','Emf sign and magnitude follow the negative flux-graph slope.'),
 'lenz':('Indusoitunut B vastustaa muutosta: heikkenevää kenttää voidaan vahvistaa.','Induced B opposes change: it can reinforce a decreasing external field.'),
 'generator':('Vuon ääriarvossa e=0; vuon nollakohdassa |e| on suurin.','At flux extrema e=0; at flux zero crossings |e| is maximal.'),
 'ac':('Tehollisarvo liittyy neliön keskiarvoon. Vastuksen teho värähtelee taajuudella2f.','Rms involves mean square; resistor power oscillates at2f.'),
 'impedance':('Vaihe-erossa osa energiasta voi palautua lähteeseen.','With phase difference, some energy can return to the source.'),
 'transformer':('Jännitesuhde on kierrosmääräsuhde; ideaalinen virransuhde on käänteinen.','Voltage follows turns ratio; the ideal current ratio is inverse.'),
 'rectification':('Täysaalto muuttaa molemmat puolijaksot samanmerkkisiksi mutta ei yksin tasaisiksi.','Full-wave rectification gives both half-cycles one polarity, not a flat output.'),
 'transmission':('Sama siirtoteho suuremmalla jännitteellä tarkoittaa pienempää I²R-häviötä.','At equal transmitted power, higher voltage reduces I²R loss.'),
 'eddy-currents':('Urat ja eristetyt levyt katkaisevat laajoja virtareittejä.','Slots and insulated laminations interrupt large current loops.'),
 'antennas':('Suunta ja polarisaatio vaikuttavat vastaanottoon; kantoaalto ja informaatio erotetaan.','Orientation and polarisation affect reception; distinguish carrier from information.'),
 'resonance':('Kondensaattorin ja kelan energiamaksimit ovat eri hetkissä.','Capacitor and inductor energy maxima occur at different times.'),
}

def build():
    lessons=deepcopy(LESSONS)
    figures=[]
    for item in lessons:
        short=item['id'].removeprefix('fy7-')
        refs=[deepcopy(item['readingReference'])]+[dict(document=d,pages=p) for d,p in SLIDE_REFS.get(short,[])]
        item['explanationSources']=refs
        item['formulaCards']=[deepcopy(FORMULAS[f['id'].removeprefix('fy7-')]) for f in item['formulaCards']]
        item['minutes']=max(7,round(len(' '.join(p['body']['en'] for p in item['sections']).split())/100)+5)
        item['figureIds']=[]
        for kind in item.pop('figureKinds'):
            fid=item['id']+'-'+kind
            item['figureIds'].append(fid)
            figures.append(dict(id=fid,kind=kind,title=item['title'],lead=item['summary'],readings=[B(*READINGS[kind])],
                caution=B('Alkuperäinen tieteellinen havainnollistus. Periaatekuvat eivät ole mittakaavassa. Kuvaan merkityt laskennalliset esimerkkiarvot voivat poiketa erillisen malliratkaisun arvoista; niitä ei esitetä lähteen mittausaineistona.',
                    'Original scientific illustration. Schematics are not to scale. Labelled calculated example values may differ from the separate worked solution; they are not presented as source measurement data.'),sources=deepcopy(refs)))
    course=dict(version=1,courseNumber=7,practiceEnabled=False,sampleTopic='fy7-faraday',revisionDate='2026-11-27',
        groups=[B('Muutosnopeus ja kuvaajat','Rates and graph skills'),B('Valo ja optiikka','Light and optics'),B('Magneettikentän lähteet','Sources of magnetic fields'),
            B('Varatut hiukkaset ja kiihdyttimet','Charged particles and accelerators'),B('Virtojen voimat ja moottori','Current forces and motors'),
            B('Sähkömagneettinen induktio','Electromagnetic induction'),B('Vaihtovirta ja sähköenergia','Alternating current and electrical energy'),B('Langaton tiedonsiirto · lisätietoa','Wireless communication · enrichment')],
        lessons=lessons,figures=figures,applications=[],sourceFiles=[SLIDES,SLIDES2,BOOK],
        credits=dict(author='Tapio Salminen',title='FY7 – Sähkömagnetismi ja valo',edition='Päivitetty marraskuussa 2026 / updated November 2026',
            url='https://fys.omaantahtiin.com',license='CC BY-SA 4.0',licenseUrl='https://creativecommons.org/licenses/by-sa/4.0/',
            changes=B('Oppikirjan83sivua ja molempien dia-aineistojen46sivua on käyty läpi, myös kuvamuotoiset kaavat. Kaavat noudattavat ensisijaisesti diojen merkintöjä ja oppikirjan täydennykset merkitään.37aihetta on mukailtu ja käännetty englanniksi. Esimerkit on laskettu uudelleen; omat selittävät esimerkit erotetaan oppikirjan ratkaistuista esimerkeistä.38SVG-havainnollistusta ovat alkuperäisiä. Lähteiden virheellisiä yksinkertaistuksia on korjattu. Oppikirjan opetussuunnitelmaa laajentavat langattoman tiedonsiirron osat on merkitty lisätiedoksi. Harjoituspankkeja ei ole lisätty.',
                'All83textbook pages and46pages across both slide files were reviewed, including image-only equations. Equations prioritise slide notation; textbook supplements are labelled.37topics are adapted and translated into English. Examples were recalculated, with authored illustrations distinguished from solved textbook examples.38SVG figure sets are original. Scientific source oversimplifications were corrected. The textbook’s wireless sections beyond the syllabus are labelled enrichment. Exercise banks are not included.')),
        equationGuide=B('Diojen skalaarinen Q tarkoittaa varauksen itseisarvoa magneettisen voiman ja säteen kaavoissa; sähköisessä vektorikaavassa Q on etumerkillinen. Syklotronikuvien pieni q on yhdenmukaistettu Q:ksi. Φ:n magneettinen normaalikulma erotetaan pinnan kulmasta. Kaavakortit kertovat paikalliset merkitykset, yksiköt, lähdesivut ja käyttöehdot.',
            'Slide scalar Q is charge magnitude in magnetic force and radius equations, while Q is signed in electric vector equations. Cyclotron-image q is harmonised to Q. Magnetic-flux normal angle is distinguished from plane angle. Formula cards define local meanings, units, source pages and conditions.'),
        verificationSources=[
            dict(title=B('NIST: nykyinen SI ja magneettivakio','NIST: current SI and magnetic constant'),url='https://www.nist.gov/pml/special-publication-330/sp-330-section-2'),
            dict(title=B('OpenStax: induktio ja energia','OpenStax: induction and energy'),url='https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf'),
            dict(title=B('OpenStax: AC-pätöteho','OpenStax: ac real power'),url='https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit'),
            dict(title=B('OpenStax: kaksoisraon diffraktio','OpenStax: double-slit diffraction'),url='https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction'),
            dict(title=B('USGS: Maan kentän kääntymiset','USGS: geomagnetic reversals'),url='https://www.usgs.gov/faqs/it-true-earths-magnetic-field-occasionally-reverses-its-polarity'),
            dict(title=B('Fingrid: Suomen sähköjärjestelmä','Fingrid: Finnish power system'),url='https://www.fingrid.fi/kantaverkko/kehittaminen/suomen-sahkojarjestelma/')])
    assert len(lessons)==37,len(lessons)
    assert len(figures)==38,len(figures)
    assert len({item['id'] for item in lessons})==37
    from fy7_additional import extend
    course=extend(course,B)
    (ROOT/'dist/fy7.json').write_text(json.dumps(course,ensure_ascii=False,indent=2)+'\n')
    print(f'Built FY7: {len(course["lessons"])} bilingual topics, {len(course["figures"])} figure sets, 50 source-referenced formula cards; no student tasks.')

if __name__=='__main__':
    build()
