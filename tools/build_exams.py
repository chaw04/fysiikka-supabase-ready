"""Build the audited past-paper bank and its independently authored note assets."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'tools' / 'data' / 'exams'
LABELS = {
    'calorimetry': (3, 'Lämpömäärä ja kalorimetria', 'Heat and calorimetry'),
    'phase-changes': (3, 'Olomuodon muutokset', 'Phase changes'),
    'gases': (3, 'Kaasut ja tilanmuutokset', 'Gases and processes'),
    'thermodynamics': (3, 'Termodynamiikka ja hyötysuhde', 'Thermodynamics and efficiency'),
    'heat-transfer': (3, 'Lämmön siirtyminen', 'Heat transfer'),
    'pressure': (3, 'Paine ja hydrostatiikka', 'Pressure and hydrostatics'),
    'thermal-expansion': (3, 'Lämpölaajeneminen', 'Thermal expansion'),
    'density': (3, 'Tiheys ja noste', 'Density and buoyancy'),
    'kinematics': (4, 'Liike ja kuvaajat', 'Motion and motion graphs'),
    'newton': (4, 'Newtonin lait ja voimakuviot', 'Newton’s laws and force diagrams'),
    'friction': (4, 'Kitka ja vastusvoimat', 'Friction and drag'),
    'mechanical-energy': (4, 'Mekaaninen energia', 'Mechanical energy'),
    'momentum': (4, 'Liikemäärä ja impulssi', 'Momentum and impulse'),
    'work-power': (4, 'Työ ja teho', 'Work and power'),
    'circular-motion': (5, 'Ympyräliike', 'Circular motion'),
    'gravitation': (5, 'Gravitaatio ja radat', 'Gravitation and orbits'),
    'torque': (5, 'Momentti ja tasapaino', 'Torque and equilibrium'),
    'oscillation': (5, 'Värähtely ja harmoninen malli', 'Oscillation and harmonic models'),
    'mechanical-waves': (5, 'Mekaaniset aallot', 'Mechanical waves'),
    'sound': (5, 'Ääni ja äänispektrit', 'Sound and acoustic spectra'),
    'resonance': (5, 'Resonanssi ja seisovat aallot', 'Resonance and standing waves'),
    'circuits': (6, 'Virtapiirit ja Kirchhoffin lait', 'Circuits and Kirchhoff’s laws'),
    'electric-power': (6, 'Sähköenergia ja sähköteho', 'Electrical energy and power'),
    'electrostatics': (6, 'Sähköstaattinen voima ja kenttä', 'Electrostatic force and field'),
    'capacitors': (6, 'Kondensaattori ja varautuminen', 'Capacitors and charging'),
    'semiconductors': (6, 'Diodi ja puolijohteet', 'Diodes and semiconductors'),
    'electrical-measurement': (6, 'Sähkömittaukset', 'Electrical measurements'),
    'magnetic-fields': (7, 'Magneettikentät ja voimat', 'Magnetic fields and forces'),
    'charged-particles': (7, 'Varatut hiukkaset kentissä', 'Charged particles in fields'),
    'induction': (7, 'Induktio ja magneettivuo', 'Induction and magnetic flux'),
    'alternating-current': (7, 'Vaihtovirta ja tehollisarvot', 'Alternating current and rms'),
    'transformers': (7, 'Muuntajat ja energiansiirto', 'Transformers and transmission'),
    'refraction': (7, 'Taittuminen ja heijastuminen', 'Refraction and reflection'),
    'interference': (7, 'Interferenssi ja diffraktio', 'Interference and diffraction'),
    'polarisation': (7, 'Polarisaatio', 'Polarisation'),
    'radiation-spectrum': (7, 'Lämpösäteilyn spektri', 'Thermal-radiation spectra'),
    'photons': (8, 'Fotonit ja vuorovaikutukset', 'Photons and radiation interactions'),
    'atomic-levels': (8, 'Atomin energiatasot', 'Atomic energy levels'),
    'nuclear-reactions': (8, 'Ydinreaktiot ja reaktioenergia', 'Nuclear reactions and energy'),
    'radioactive-decay': (8, 'Hajoamislaki ja puoliintumisaika', 'Decay and half-life'),
    'radiation-dose': (8, 'Säteilyannos ja suojaus', 'Radiation dose and protection'),
    'relativity': (8, 'Suhteellisuusteoria', 'Relativity'),
    'particles': (8, 'Hiukkaset ja säilymislait', 'Particles and conservation laws'),
    'cosmology': (8, 'Kosmologia ja maailmankaikkeus', 'Cosmology and the Universe'),
    'units-estimation': (0, 'Yksiköt ja suuruusluokat', 'Units and orders of magnitude'),
    'measurement': (0, 'Mittaaminen ja epävarmuus', 'Measurement and uncertainty'),
    'data-analysis': (0, 'Aineiston käsittely ja sovitus', 'Data analysis and fitting'),
    'experimental-method': (0, 'Kokeellinen menetelmä', 'Experimental method'),
}


def load(name):
    return json.loads((SOURCE / name).read_text())


def build():
    papers = load('papers.json')
    tasks = [q for path in sorted(SOURCE.glob('20*.json')) for q in json.loads(path.read_text())]
    notes = load('focus-345.json') + load('focus-678.json')
    assert len(papers) == 14 and len(tasks) == 154
    assert len({q['id'] for q in tasks}) == 154
    assert len(notes) == len({n['id'] for n in notes}) == 36
    for p in papers:
        questions = [q for q in tasks if q['paper'] == p['id']]
        assert sorted(q['number'] for q in questions) == list(range(1, 12)), p['id']
    for q in tasks:
        assert q['points'] == (20 if q['number'] in [1, 9, 10, 11] else 15), q['id']
        assert sum(p['points'] for p in q['parts']) == q['points'], q['id']
        assert len(q['books']) == len(set(q['books'])) and set(q['books']) <= ({0} | set(range(3, 9))), q['id']
        assert all(c in LABELS for c in q['concepts'])
        for m in q['mcq']:
            assert 0 <= m['correctIndex'] < len(m['options']) and m['points'] > 0
            assert all(0 <= i < len(m['options']) for i in m.get('acceptedIndices', []))
    bank = {'version': 1, 'papers': papers, 'tasks': tasks,
            'method': {'mainTasks': '2–11', 'mixedTask': 1, 'multiLabel': True,
                       'classification': 'Current FY3–FY8, mapped by physical content'}}
    concepts = {id: {'book': b, 'title': {'fi': fi, 'en': en}}
                for id, (b, fi, en) in LABELS.items()}
    for name, value in [('exams.json', bank), ('exam-focus.json', {'version': 1, 'concepts': concepts, 'notes': notes})]:
        (ROOT / 'dist' / name).write_text(json.dumps(value, ensure_ascii=False, separators=(',', ':')))
    print(f"Built {len(papers)} papers, {len(tasks)} tasks, {sum(len(q['parts']) for q in tasks)} parts, "
          f"{sum(len(q['mcq']) for q in tasks)} selectable items and {len(notes)} bilingual revision cards.")


if __name__ == '__main__':
    build()
