(function () {
  'use strict';

  const ink = '#203b33';
  const green = '#246850';
  const rust = '#9a4930';
  const guide = '#94a79c';
  const faint = '#cddad2';
  const number = value => Number(value.toFixed(2));
  const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function label(x, y, text, anchor = 'start', color = ink, size = 14) {
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="system-ui,sans-serif" font-size="${size}" fill="${color}">${escape(text)}</text>`;
  }

  function line(path, color = ink, width = 2, dash = '') {
    const pattern = dash ? ` stroke-dasharray="${dash}"` : '';
    return `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${pattern}/>`;
  }

  function dot(x, y, radius, fill) {
    return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}"/>`;
  }

  // The triangular head uses the same SVG coordinates as its shaft, with no shared DOM IDs.
  function head(x, y, dx, dy, color, length = 8) {
    const norm = Math.hypot(dx, dy);
    const ux = dx / norm, uy = dy / norm;
    const baseX = x - length * ux, baseY = y - length * uy;
    const halfWidth = length * 0.46;
    return `<path d="M${number(x)} ${number(y)}L${number(baseX - halfWidth * uy)} ${number(baseY + halfWidth * ux)}L${number(baseX + halfWidth * uy)} ${number(baseY - halfWidth * ux)}Z" fill="${color}"/>`;
  }

  function arrow(x1, y1, x2, y2, color = ink, width = 2, length = 8) {
    const dx = x2 - x1, dy = y2 - y1, norm = Math.hypot(dx, dy);
    const shaftX = number(x2 - dx / norm * length / 2);
    const shaftY = number(y2 - dy / norm * length / 2);
    return line(`M${x1} ${y1}L${shaftX} ${shaftY}`, color, width) + head(x2, y2, dx, dy, color, length);
  }

  function curve(x0, x1, yAtX, steps = 100) {
    return Array.from({length: steps + 1}, (_, i) => {
      const x = x0 + (x1 - x0) * i / steps;
      return `${i ? 'L' : 'M'}${number(x)} ${number(yAtX(x))}`;
    }).join('');
  }

  function freeBody(t) {
    const graphic =
      line('M135 113H199Q204 113 208 108 M140 109H194V92H140Z', guide, 2) +
      line('M147 110V113 M188 110V113 M97 116H240', faint, 1.3) +
      arrow(167, 101, 167, 45, green, 3, 10) + arrow(167, 101, 167, 157, green, 3, 10) +
      arrow(167, 101, 72, 101, rust, 3, 10) + arrow(167, 101, 280, 101, rust, 3, 10) +
      dot(167, 101, 3.5, ink) +
      label(99, 91, t('Liukukitka', 'Kinetic friction'), 'middle', rust) +
      label(275, 91, t('Veto', 'Pull'), 'middle', rust) +
      label(178, 52, t('Tukivoima N', 'Normal force N'), 'start', green) +
      label(178, 154, t('Painovoima mg', 'Weight mg'), 'start', green) +
      label(201, 23, t('Liikesuunta', 'Direction of motion'), 'end') + arrow(214, 18, 256, 18, ink, 1.6, 7);
    return [173, graphic, t(
      'Kelkka liukuu oikealle vaakasuoralla alustalla. Tukivoima ja painovoima ovat yhtä suuret ja vastakkaissuuntaiset. Veto oikealle on liukukitkaa suurempi, joten kelkka kiihtyy oikealle.',
      'The sled slides right on level ground. Normal force and weight are equal and opposite. The pull to the right exceeds kinetic friction to the left, so the sled accelerates to the right.'
    )];
  }

  function resonance(t) {
    const x0 = 34, fScale = 143, baseline = 154, amplitudeScale = 23;
    // Steady displacement amplitude under a sinusoidal force of constant amplitude.
    const amplitude = (r, zeta) => 1 / Math.hypot(1 - r * r, 2 * zeta * r);
    const response = zeta => curve(x0, 320, x => baseline - amplitudeScale * amplitude((x - x0) / fScale, zeta), 180);
    const peak = zeta => {
      const r = Math.sqrt(1 - 2 * zeta * zeta);
      return [number(x0 + r * fScale), number(baseline - amplitudeScale * amplitude(r, zeta))];
    };
    const weak = 0.12, stronger = 0.35;
    const graphic =
      line('M10 13H31', green, 3) + label(37, 18, t('Heikko vaimennus', 'Weak damping'), 'start', green, 13) +
      line('M173 13H195', rust, 2.5, '5 3') + label(201, 18, t('Vahvempi vaimennus', 'Stronger damping'), 'start', rust, 13) +
      label(13, 46, t('Amplitudi A', 'Amplitude A')) +
      line(`M${x0 + fScale} 52V${baseline + 3}`, guide, 1.2, '3 4') +
      arrow(x0, baseline, x0, 54, ink, 1.6, 7) + arrow(x0, baseline, 329, baseline, ink, 1.6, 7) +
      line(response(weak), green, 2.8) + line(response(stronger), rust, 2.6, '6 4') +
      dot(...peak(weak), 3.5, green) + dot(...peak(stronger), 3.5, rust) +
      label(x0 + fScale, 173, 'f₀', 'middle') + label(329, 184, t('Ajotaajuus f', 'Driving frequency f'), 'end');
    return [194, graphic, t(
      'Sama jaksollinen voima ajaa värähtelijää eri taajuuksilla. Pisteet näyttävät poikkeaman amplitudin huiput. Vahvempi vaimennus madaltaa ja leventää huippua sekä siirtää sitä alemmalle taajuudelle. f₀ on vaimentamattoman värähtelijän ominaistaajuus.',
      'The oscillator is driven at different frequencies with the same force amplitude. Dots mark the peaks in displacement amplitude. Stronger damping lowers and broadens the peak and shifts it to a lower frequency. f₀ is the undamped natural frequency.'
    )];
  }

  function lensRays(t) {
    // Optical centre (171,92), f = 42, object distance 112, image distance 67.2.
    const graphic =
      line('M13 92H332', guide, 1.5) +
      '<path d="M171 23Q154 92 171 151Q188 92 171 23Z" fill="#d5e7e3" stroke="#466d61" stroke-width="1.4"/>' +
      line('M87 88V96 M129 88V96 M213 88V96 M255 88V96', ink, 1.4) +
      line('M59 40H171L253 141.52', green, 2.2) +
      line('M59 40L278 141.68', rust, 2.2) +
      head(113, 40, 1, 0, green, 7) + head(198, 73.43, 42, 52, green, 7) +
      head(119, 67.86, 112, 52, rust, 7) + head(201, 105.93, 112, 52, rust, 7) +
      arrow(59, 92, 59, 40, ink, 3.3, 10) + arrow(238.2, 92, 238.2, 123.2, ink, 3.3, 9) +
      dot(171, 92, 2.8, ink) +
      label(59, 29, t('Esine', 'Object'), 'middle') + label(171, 16, t('Linssi', 'Lens'), 'middle') +
      label(87, 113, '2F', 'middle') + label(129, 113, 'F', 'middle') +
      label(216, 84, 'F') + label(255, 84, '2F', 'middle') +
      label(331, 70, t('Pääakseli', 'Optical axis'), 'end', ink, 13) +
      label(227, 146, t('Kuva', 'Image'), 'end');
    return [161, graphic, t(
      'Kokoavan linssin esine on yli kahden polttovälin päässä. Pääakselin suuntainen säde taittuu oikean polttopisteen F kautta. Optisen keskipisteen kautta kulkeva säde jatkaa suoraan. Säteet kohtaavat oikealla F:n ja 2F:n välissä ja muodostavat todellisen, ylösalaisen ja pienemmän kuvan.',
      'The object is more than two focal lengths from a converging lens. A ray parallel to the optical axis refracts through the right focus F. A ray through the optical centre continues straight. The rays meet on the right between F and 2F, forming a real, inverted and smaller image.'
    )];
  }

  function energyLevels(t) {
    const graphic =
      label(95, 27, t('Absorptio', 'Absorption'), 'middle', green) +
      label(245, 27, t('Emissio', 'Emission'), 'middle', rust) +
      line('M49 51H302 M49 133H302', ink, 2.6) +
      label(37, 56, 'E₂', 'end') + label(37, 138, 'E₁', 'end') +
      arrow(95, 132, 95, 51, green, 3, 10) + arrow(245, 52, 245, 133, rust, 3, 10) +
      label(170, 99, 'ΔE', 'middle') + label(173, 167, 'E₂ − E₁ = hf', 'middle');
    return [178, graphic, t(
      'Absorptiossa atomi siirtyy alemmalta energiatasolta E₁ ylemmälle tasolle E₂. Emissiossa siirtymä tapahtuu alaspäin. Näiden kahden tason välillä absorboituvan tai emittoituvan fotonin taajuus on f = (E₂ − E₁)/h.',
      'In absorption, the atom goes from the lower energy level E₁ to the upper level E₂. In emission it goes down. For this same pair of levels, the absorbed or emitted photon has frequency f = (E₂ − E₁)/h.'
    )];
  }

  function pvCycle(t) {
    const graphic =
      label(13, 21, t('Paine p', 'Pressure p')) +
      arrow(43, 151, 43, 31, ink, 1.6, 7) + arrow(43, 151, 327, 151, ink, 1.6, 7) +
      line('M44 46H84 M44 119H84 M85 121V153 M265 121V153', guide, 1.2, '3 4') +
      '<rect x="85" y="46" width="180" height="73" fill="#dae9df" stroke="#246850" stroke-width="2.4"/>' +
      head(180, 46, 1, 0, green, 11) + head(265, 91, 0, 1, green, 11) +
      head(172, 119, -1, 0, green, 11) + head(85, 80, 0, -1, green, 11) +
      label(33, 51, 'p₂', 'end') + label(33, 124, 'p₁', 'end') +
      label(85, 172, 'V₁', 'middle') + label(265, 172, 'V₂', 'middle') +
      label(175, 88, 'W = Δp ΔV', 'middle', green, 16) +
      label(327, 196, t('Tilavuus V', 'Volume V'), 'end');
    return [204, graphic, t(
      'Myötäpäiväisessä kierrossa kaasu laajenee paineessa p₂ ja puristuu kokoon alemmassa paineessa p₁. Pystysivuilla tilavuus pysyy vakiona. Kaasun tekemä nettotyö on varjostetun suorakulmion pinta-ala W = (p₂ − p₁)(V₂ − V₁) > 0.',
      'In this clockwise cycle, the gas expands at pressure p₂ and is compressed at the lower pressure p₁. Volume is constant on the vertical legs. The net work done by the gas equals the shaded rectangular area, W = (p₂ − p₁)(V₂ − V₁) > 0.'
    )];
  }

  function standingWave(t) {
    const left = 28, right = 316, midY = 82, amplitude = 36;
    const profile = sign => curve(left, right, x => midY - sign * amplitude * Math.sin(2 * Math.PI * (x - left) / (right - left)));
    function diamond(x, y) {
      return `<path d="M${x} ${y - 4}l4 4-4 4-4-4Z" fill="white" stroke="${ink}" stroke-width="1.6"/>`;
    }
    const graphic =
      line('M34 13H60', green, 2.7) + label(66, 18, 't') +
      line('M141 13H167', rust, 2.3, '5 3') + label(173, 18, 't + T/2') +
      line('M28 82H316', guide, 1.3) +
      line('M28 62V102 M316 62V102', ink, 3) +
      line(profile(1), green, 2.7) + line(profile(-1), rust, 2.4, '6 4') +
      dot(left, midY, 3.7, ink) + dot(172, midY, 3.7, ink) + dot(right, midY, 3.7, ink) +
      diamond(100, 46) + diamond(244, 118) +
      line('M28 138V146 M28 142H316 M316 138V146', guide, 1.4) +
      label(172, 161, 'L = λ', 'middle') +
      dot(64, 180, 3.7, ink) + label(74, 185, t('Solmu', 'Node')) +
      diamond(192, 180) + label(203, 185, t('Kupu', 'Antinode'));
    return [196, graphic, t(
      'Kiinteiden päiden välissä värähtelee toinen harmoninen. Solmut ovat päissä ja keskellä, kuvut kohdissa L/4 ja 3L/4. Käyrät näyttävät jousen tai kielen ääriasennot puolen jakson välein. Viereiset kuvut värähtelevät vastakkaisissa vaiheissa. Pituudelle L mahtuu yksi aallonpituus.',
      'The string is fixed at both ends and vibrates in its second harmonic. Nodes are at the ends and centre, antinodes at L/4 and 3L/4. The curves show the two extreme shapes half a period apart. Adjacent antinodes oscillate in opposite phase. One wavelength fits in the length L.'
    )];
  }

  function decayChain(t) {
    const graphic =
      label(13, 18, t('Protoniluku Z', 'Proton number Z')) +
      arrow(57, 170, 57, 26, ink, 1.6, 7) + arrow(57, 170, 328, 170, ink, 1.6, 7) +
      line('M58 47H151V169 M58 82H217V169 M58 152H85V169', faint, 1.3, '3 4') +
      label(50, 52, 'Z+1', 'end') + label(50, 87, 'Z', 'end') + label(50, 157, 'Z−2', 'end') +
      label(85, 189, 'N−2', 'middle') + label(151, 189, 'N−1', 'middle') + label(217, 189, 'N', 'middle') +
      label(328, 213, t('Neutroniluku N', 'Neutron number N'), 'end') +
      arrow(217, 82, 154, 49, rust, 2.7, 10) + arrow(217, 82, 89, 150, green, 2.7, 10) +
      dot(217, 82, 4.7, ink) + dot(151, 47, 3.2, rust) + dot(85, 152, 3.2, green) +
      label(229, 87, t('Emoydin', 'Parent nucleus')) +
      label(183, 53, 'β⁻', 'middle', rust, 17) + label(158, 133, 'α', 'middle', green, 17);
    return [223, graphic, t(
      'Alfahajoamisessa ytimestä poistuu kaksi protonia ja kaksi neutronia heliumin ytimenä. Tytärytimen massaluku A pienenee neljällä. Beeta-miinushajoamisessa neutronista syntyy protoni, elektroni ja elektronin antineutriino. Elektroni ja antineutriino poistuvat ytimestä. Tytärytimen N pienenee yhdellä ja Z kasvaa yhdellä, joten A = N + Z säilyy.',
      'Alpha decay emits a helium nucleus with two protons and two neutrons. The daughter’s mass number A falls by four. In beta-minus decay a neutron turns into a proton, an electron and an electron antineutrino. The electron and antineutrino leave the nucleus. In the daughter, N falls by one and Z rises by one, so A = N + Z stays constant.'
    )];
  }

  const figures = new Map([
    ['free-body', freeBody], ['resonance', resonance], ['lens-rays', lensRays],
    ['energy-levels', energyLevels], ['pv-cycle', pvCycle], ['standing-wave', standingWave],
    ['decay-chain', decayChain]
  ]);

  function draw(id, t) {
    const render = figures.get(id);
    if (!render) return '';
    const [height, graphic, caption] = render(t);
    const description = escape(caption);
    return `<figure class="brief-diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 344 ${height}" role="img" aria-label="${description}">${graphic}</svg><figcaption>${description}</figcaption></figure>`;
  }

  window.ConceptFigures = {draw};
})();
