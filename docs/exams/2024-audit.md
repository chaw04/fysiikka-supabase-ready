# 2024 physics exam audit

## Coverage

- Source files: `fysyo_k24.pdf` (80 PDF pages), `fysyo_s24.pdf` (73 PDF pages).
- All substantive task/solution pages reviewed: spring PDF pp. 4–80, autumn PDF pp. 4–73. Covers/advertisements were excluded from educational content.
- Output: `2024.json`, 22 top-level tasks, 88 numbered subparts, 27 interactive MCQs, independently authored Finnish and English prompts, reasoning and answer summaries.
- MCQs comprise 20 mixed Task-1 items, three spring force-diagram selections (Task 4), one autumn induction-graph selection (7.4) and three autumn trampoline choices (9.2–9.4).
- Choice order and keys were checked against explicit source solutions. Force-option diagrams, induction phase curves, numerical graphs, Bragg geometry, oil-drop signs and image equations were rendered and inspected. No publisher screenshots, PDF files, logos or ads are included in the JSON.
- Source page numbers always refer to PDF page numbers, not printed footer numbers.

## Key handling and source corrections

1. **Autumn 1.6, resistor ambiguity.** The original resistor remains directly across the battery: in the ideal-source model its voltage remains 1.5 V (index 3). A resistor in the added series branch has 0.75 V. Parent independently checked the current final YTL HVP: all four options were accepted because the wording was ambiguous. JSON retains `correctIndex: 3`, `acceptedIndices: [0,1,2,3]` and bilingual ambiguity explanation. No learner should lose marks for another option on this historical item.
2. **Spring 10.2, work sign.** The publisher calls +55 mJ resistance work while using that quantity as an energy-loss magnitude. Signed work done *on the car* is approximately **−55 mJ**. JSON distinguishes this from the positive dissipated-energy amount.
3. **Spring 9.3, solar plateau.** Peak interval depends on the graphical threshold. Publisher uses about 15:40–17:00; initial official guidance used 15:00–16:30. The bank explains a broad afternoon plateau and gives graphical tolerance, with no exact auto-grade.
4. **Autumn 8.4, ratio convention.** Parent checked the current final official HVP and graph normalisation. Use the supplied hydrogen-normalised graph: **He/H≈0.2–0.25**; inverse H/He≈4–5. The official explanation still reverses ratio direction in its numerical expression. JSON states both directions and explicitly avoids replacing the supplied graph by generic cosmological mass fractions. This is written/self-assessed, not an exact numerical key.
5. **Autumn 10.3, compression work units.** Independent ideal-gas arithmetic yields **2.7503559 J**, about **2.8 J**, not kJ. The source’s alternate solution also has an intermediate 2.70535 arithmetic typo. JSON uses the correct value and distinguishes work on the air from pressure-difference work on the shell.
6. **Autumn 7.2, model scope.** The exam treats the coil as an ideal induced-voltage source with negligible internal drop and imposed flux. The 1.2 V prediction after changing load resistance is labelled as that model; it is not generalised to all real high-frequency coupled circuits.
7. **Spring 1.6, historical energy data.** The wind-power answer is explicitly tied to the 2024 exam context, avoiding an unqualified current-events claim.
8. **Beta decay and nuclear chains.** Electron antineutrino notation is preserved despite lost overbars in text extraction. Independently written synthesis reactions include emitted photons where appropriate for energy-momentum conservation.

## Scoring conventions

- Mixed Task-1 MCQs: 2 points each.
- Spring Task-4 choice portion: 2 auto-scored points for choosing the diagram; the full written subparts have 4/5/6 points because force names must also be supplied and self-assessed.
- Autumn 7.4 graph selection: 3 points.
- Autumn 9.2, 9.3, 9.4: 1 point each.
- `mcq.points` is explicit throughout. Named written-part point totals match every original task total.
- The original exam’s “En vastaa” control is treated as leaving the practice question unanswered, rather than an extra physics distractor. Remaining original option order is preserved.

## Numerical checks recomputed independently

| Check | Recalculated result |
| --- | --- |
| Spring sugar warming + melting | 8211.507 J |
| Spring charged dust field / force / travel time | 13846.154 V/m; 7.89231×10⁻⁸ N; 0.466291 s |
| Spring reactor fission rate | 1.33152×10²⁰ s⁻¹ |
| Spring annual mass defect | 1.35355 kg |
| Spring signed resistance work | −0.0552543 J |
| Spring third-loop top speed | 1.46889 m/s, exceeding 1.10736 m/s threshold |
| Autumn landslide acceleration | 1.14083 m/s² |
| Autumn oil-drop electron count | 10.1803 before integer interpretation |
| Autumn bottle compression work | 2.75036 J |

Schema validation checked unique IDs, all bilingual fields, allowed taxonomy IDs, all MCQ indices, explicit score values, ambiguous-item acceptance and exact sums of original subpart points.

## Original stimulus dependencies

- Spring 2: measurement table; spring 3: melting video (numeric givens are reproduced independently); spring 4: A–D force diagrams; spring 5: transit light curve; spring 7: hoverboard photograph; spring 9: original time-series table; spring 10: track/jump geometry video/images; spring 11: Bragg drawing and diffraction plot.
- Autumn 2: runners’ speed datasets; autumn 5: orbit table/animation; autumn 7.4: six phase-curve options; autumn 8: cosmology text/graph; autumn 9: position dataset and spring-model text; autumn 10: warming dataset; autumn 11: flawed lab report.
- These records flag `needsOriginal: true`. A link to the actual original exam must be visible before attempting source-dependent items. Brief bilingual summaries do not claim to replace missing videos or measurement tables.

## Revision-note improvements suggested by these papers

- **Across books:** resolution versus uncertainty, relative error, model validation and limits of extrapolation; avoid fabricated origin points; use all valid data in a fit; units on graph axes; distinguish a graph slope from its area; recognise when a measured quantity is a ratio, fraction, or normalised value.
- **FY3:** molar versus mass heat capacity, warming-plus-melting budgets, granules/air gaps and conductivity; COP versus efficiency; cooling/heating energy balances; temperature differences in proportional reasoning; exponential approach to equilibrium versus measurement tolerance; ideal-gas isochoric then isobaric stages; absolute pressure in compression work.
- **FY4:** external-force identification after contact ends, weight/normal/buoyancy distinction, scalar kinetic energy versus vector momentum, relative position as integrated relative speed, slope friction, signed nonconservative work.
- **FY5:** fixed-end nodes, medium-determined sound speed, limits of Hooke’s law, gravity as the centripetal resultant, orbital periods from repeated transits, loop contact threshold N=0, equal resistance versus unequal arc lengths, gravity-shifted spring equilibrium, piecewise flight/contact models, differentiation noise.
- **FY6:** parallel branch voltage, conventional current versus electron drift, field/force/charge sign, E=U/d, Millikan equilibrium and integer charge, power-time integration, semiconductor photovoltaic loss channels.
- **FY7:** infrared greenhouse mechanism, Faraday derivative and quarter-cycle phase relation, stationary-coil induction, eddy-current levitation and Joule heating, flux variation versus field magnitude, Bragg angle conventions.
- **FY8:** ordinary matter fraction, strong interaction and binding energy, nuclear versus chemical energy scale, mass defect versus spent-fuel mass, pair production versus electron-hole excitation, neutron/proton ratio versus neutron fraction, beta-minus antineutrinos, matter-wave/photon wavelength equality without equal energies.
