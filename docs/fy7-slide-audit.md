# FY7 slide audit: notation, directions and source corrections

Reviewed 27 November 2026. All 46 PDF pages were rendered and visually inspected, including image-only equations. Page references below are PDF page numbers, not textbook chapter numbers. Original source files were inspected locally and are not bundled in the website source archive.

## Source roles

- `FY 071.pdf` (28 pages): magnetic forces, wire fields and forces, charged particles in electric fields, cyclotron derivations and an AC illustration.
- `FY-07 (2).pdf` (18 pages): permanent magnets, electromagnets, field-line directions, wire and coil grip rules, magnetic flux and Earth's field.
- The supplied FY7 textbook supplies the optics, induction, AC, transformer, transmission and wireless explanations absent from these slides. Those equations should be labelled textbook supplements rather than attributed to the slides.
- No slide exercise is to be added as a student task. In particular, exclude `FY 071.pdf` pp. 27–28 and `FY-07 (2).pdf` pp. 3 and 17 from the student practice interface.

## Notation map

| Relation | Exact slide notation | Source | Conditions and interpretation |
| --- | --- | --- | --- |
| Magnetic force on a particle | `F_m = Q v_perp B = Q v sin(alpha) B = Q v B sin(alpha)` | `FY 071.pdf`, pp. 3–5 | Page 5 explicitly defines capital `Q` as the absolute value of charge. `v` and `B` are magnitudes. `alpha` is the angle between velocity and magnetic field. The perpendicular special case is `F = QvB`. |
| Right-hand force rule | Thumb = force, index finger = velocity, middle finger = magnetic flux density | `FY 071.pdf`, p. 2 | Gives the force for a positive charge. Reverse the force for a negative charge. The magnitude relation does not itself encode this reversal. |
| Normal acceleration | `a_n = v^2/r`; `sum(F) = m a_n` | `FY 071.pdf`, p. 7 | Uniform circular motion: speed is constant but velocity changes direction. Resultant force is inward. This is not an extra force in addition to the magnetic force. |
| Long straight wire field | `B = (mu_0/(2 pi)) (I/r)` | `FY 071.pdf`, p. 8 | Long isolated straight wire, vacuum/air approximation, far from ends and return conductors. `r` is perpendicular distance from the wire. Direction comes from the grip rule. The slide calls this the Biot–Savart law, although it is the specialised long-wire result. |
| Wire force | `F_m = I l_perp B = I l sin(alpha) B = I l B sin(alpha)` | `FY 071.pdf`, pp. 9–10 | `l` is only the length within the external uniform field. `alpha` is the angle between conventional-current direction and `B`. Thumb = force, index = conventional current, middle = `B`. |
| Parallel-wire force | `F = (mu_0/(2 pi)) (I_1 I_2/r) l` | `FY 071.pdf`, p. 13 | Magnitude for long parallel wires in air/vacuum, neglecting end effects. Equal-direction currents attract; opposite-direction currents repel (pp. 11–12). `r` is separation and `l` the selected parallel length. |
| Electric force | Vector `F = Q E` | `FY 071.pdf`, p. 15 | Here `Q` is signed charge: the force is parallel to `E` for positive charge, antiparallel for negative charge. Explicitly distinguish this signed convention from capital `Q` as magnitude on p. 5. |
| Electric acceleration | Vector `a = Q E/m` | `FY 071.pdf`, p. 16 | Homogeneous electric field and no other important force. Constant acceleration does not mean constant speed. |
| Work and kinetic energy | `W = QU`, `W = Delta KE = (1/2)m v_f^2 - (1/2)m v_i^2` | `FY 071.pdf`, p. 17 | Define the voltage as the signed potential drop along motion, `U = V_initial - V_final`, so `W = Q U`. For an accelerating electron, use positive energy gain `abs(Q) abs(U)` where appropriate. |
| Gap work in a cyclotron | `W = qV`; also `W = qU = Delta E_k` | `FY 071.pdf`, pp. 20 and 23 | Lowercase `q` is used for the positive-ion charge/magnitude in these later slides. State this change or harmonise to the earlier magnitude `Q`. Electric field in the gap does the work. |
| Cyclotron orbit | `mv^2/r = qvB`; `r = mv/(qB)` | `FY 071.pdf`, pp. 21 and 23 | Classical, nonrelativistic ion moving perpendicular to a homogeneous `B`, ignoring losses. Radius and speed are positive, so use charge magnitude for negative particles. |
| Cyclotron period and frequency | `T = 2 pi r/v = 2 pi m/(qB)`; `f = 1/T = qB/(2 pi m)` | `FY 071.pdf`, p. 22 | Same assumptions. Independent of radius and speed only in the nonrelativistic model. Voltage polarity changes after each half orbit; the voltage's full period equals one orbital period. |
| Angular frequency and exit energy | `omega = v/r = qB/m`; `f = omega/(2 pi)`; `E = q^2 B^2 R^2/(2m)` | `FY 071.pdf`, p. 24 | The last `E` means kinetic energy, not electric field. Prefer an explicit `E_k` label when integrating with other lessons. `R` is the largest orbit radius. |
| Homogeneous-field flux | `Phi = AB`, unit Wb | `FY-07 (2).pdf`, p. 13 | Only when the planar surface is perpendicular to the magnetic field; equivalently its normal is parallel to `B`. Flux is not magnetic flux density. |
| Tilted-surface flux | `Phi = A_perp B = A cos(alpha) B` | `FY-07 (2).pdf`, p. 14 | The pictured `alpha` is the tilt between the actual surface and its perpendicular-field projection; equivalently it is the acute angle between a surface normal and `B`. It is **not** the angle between `B` and the surface plane. For oriented signed flux, define a normal explicitly. |

The classroom value `mu_0 approx 4 pi * 10^-7 V s/(A m)` is appropriate to the precision of these examples. It is no longer an exact defining constant in the revised SI. See BIPM Resolution 1 (26th CGPM), Appendix 2.

## Page-by-page visual coverage

### `FY 071.pdf`

| PDF page | Material checked | Use in revision notes |
| --- | --- | --- |
| 1 | Cover: FY7 from chapter 3 | Source identification only. |
| 2 | Three-finger force rule; positive charge and negative-charge reversal | Magnetic force directions with an original vector diagram. |
| 3 | Perpendicular and oblique magnetic-force drawings and scalar equations | Force magnitude; zero at parallel/antiparallel motion, maximum at perpendicular motion. |
| 4 | Vector decomposition into perpendicular velocity | Explain `v_perp = v sin(alpha)` without implying the parallel component disappears. |
| 5 | Textbook image defining `Q` as absolute charge and `B` in the force relation | Main magnitude-notation authority. |
| 6 | Helix and circular trajectory with cross-symbol magnetic field | Circular motion for purely perpendicular velocity; helix for an additional parallel component. Magnetic force does no work in this model. |
| 7 | Normal acceleration and resultant-force equation | Connect FY5 circular-motion mechanics with the magnetic force. |
| 8 | Long-wire `B` equation and circular field lines | Use source notation, specify long-wire approximation and approximate `mu_0`. |
| 9 | U-magnet, current-carrying wire and right-hand rule | Use conventional current, not electron-drift direction, in the wire-force rule. |
| 10 | Wire projection `l_perp`, force magnitude and angle | Distinguish total wire length from field-exposed segment. |
| 11 | Parallel currents attract, field superposition and equal opposite forces | Explain each wire experiences the other wire's field; Newton's third law. |
| 12 | Opposite currents repel | Check direction reversal using the grip and force rules. |
| 13 | Parallel-wire force equation and symbol definitions | Formula authority. |
| 14 | Fully solved equal-current wire example | If used, label a slide example rather than a textbook example. Givens: `l=1.255 m`, `r=0.043 m`, `F=0.17 mN`, resulting current `I approx 5.4 A`. Root should prefer textbook worked examples as requested. |
| 15 | Electric force in a capacitor and signed charge | Force and acceleration reverse with charge sign. |
| 16 | Electric acceleration equation and longitudinal entry | A retarded particle can eventually stop and reverse; the slide's no-direction-change statement applies before that reversal. |
| 17 | Electron accelerated toward positive plate, work and kinetic-energy theorem | Define the voltage sign; distinguish work by electric force from work by all net forces. |
| 18 | Opposite curvatures of positive and negative charge in transverse electric field | Original parabolic-trajectory diagram, constant transverse acceleration. |
| 19 | Cyclotron apparatus, D electrodes and an alternating-current circuit illustration | Separate the ion's circulating path from the AC circuit's changing current. The ion's circulation does not reverse every half cycle. |
| 20 | `W=qV` per accelerating gap crossing, no work inside dees | Emphasise magnetic deflection versus electric acceleration. |
| 21 | Magnetic circular-motion balance and radius | Formula authority for cyclotron/charged motion. |
| 22 | Period and frequency derivation | Timing and nonrelativistic assumptions. |
| 23 | Cyclotron working principle with `W=qU=Delta E_k` | Explain shielded interiors and alternating gap field. |
| 24 | Resonance timing, angular frequency and maximum kinetic energy | Keep kinetic-energy symbol distinct from electric-field `E`; note relativistic limitation. |
| 25 | RF oscillator changes polarity, positive/negative waveform meaning | Full voltage period versus half-orbit switching. Current/voltage sign is relative to a defined direction. |
| 26 | AC graph with 1/60 s period and US voltage labels | Qualitative sign reversal only. Do not reproduce as Finnish mains specifications or confuse amplitude with RMS. |
| 27 | Student questions 1–3, including electric acceleration and crossed fields | Excluded from student practice. Their underlying concepts remain explained. |
| 28 | Student questions 4–6, cyclotron and isotope spectrometer | Excluded from student practice. |

### `FY-07 (2).pdf`

| PDF page | Material checked | Use in revision notes |
| --- | --- | --- |
| 1 | Cover | Source identification only. |
| 2 | Coil/permanent-magnet experiment and current-generated magnetism | Explain an electromagnet and qualify the claim that no current means no magnetism: a core may retain magnetisation and permanent magnets have their own field. |
| 3 | A textbook task screenshot showing direction choices and answers | Exclude task and answer interface. Its field-direction concepts can be redrawn as explanatory diagrams. |
| 4 | Current, electron drift and moving-charge fields | Conventional current is opposite electron drift in a metal. The electric/magnetic field split is reference-frame dependent; no need for an advanced relativity derivation. |
| 5 | Bar magnet N/S poles and field lines | Outside magnet, `B` goes N to S; complete lines close through the magnet, where they go S to N. |
| 6 | Electromagnet, turns, current and iron core | More current/turn density can increase the field under fixed geometry; an iron core is nonlinear and can saturate. |
| 7 | Nail magnetisation and iron/cobalt/nickel | Treat these as familiar ferromagnetic examples, not the only materials with magnetic responses. |
| 8 | Iron-filings photograph, attraction pattern and field-line density | Tangent gives local direction; line density is a representation of field magnitude. Lines do not begin or end at poles. |
| 9 | Straight-wire grip rule and weakening with distance | Thumb = conventional current, curled fingers = `B`. |
| 10 | Crosses and dots for field into/out of page | Cross = away from viewer; dot = toward viewer. Do not confuse current markers and field markers without labelling. |
| 11 | Wire and loop field drawings | A loop's central `B` is perpendicular to its plane. Clockwise/anticlockwise must specify the viewpoint. |
| 12 | Solenoid field pattern and grip rule | Curled fingers follow current; thumb gives interior **magnetic** field direction and the N end. Correct the phrase "electric field aka north pole". |
| 13 | Field magnitude, homogeneous field and flux | `B` is magnetic flux density, unit tesla; `Phi` is flux, unit weber. Area is a scalar; a surface and a vector are not literally two vectors being perpendicular. |
| 14 | Projected surface area and coil pole/current prompt | Flux projection formula authority. Pole prompt is not added as practice. |
| 15 | Worked current/polarity hand demonstration | Use as an explanatory grip-rule diagram, not a question. |
| 16 | Magnetosphere, solar wind, Van Allen belts and tilted Earth dipole | Explain approximate dipole and compass. Near geographic north the Earth's field enters the Earth (south-pole behaviour in bar-magnet terminology); avoid mixing this with geographical naming of the north magnetic pole. Drawing is schematic, not a current pole-location map. |
| 17 | Charged/neutral trajectory questions | Exclude as student tasks. Use sign and neutrality concepts in an explanation with labelled, solved paths. |
| 18 | Blank | No content omitted. |

## Required scientific corrections and limits

1. **Charge signs:** The early scalar magnetic-force slides define `Q=abs(q)`; later electric-force slides need signed charge. Every integrated card must state which is used. The vector Lorentz relation can be written `F_m=q(v cross B)` with signed `q`; its magnitude is `abs(q)vB sin(alpha)`. Do not use a negative "force magnitude" or negative radius.
2. **Work and speed:** A purely magnetic force has zero instantaneous power `F_m dot v=0`. It bends a trajectory and cannot alone increase kinetic energy. "Constant velocity" should read "constant speed" for circular motion. In a cyclotron, the electric field in the gap increases the speed.
3. **Cyclotron direction:** Voltage polarity reverses every half orbit; the ion's turning sense in a fixed `B` does not reverse. The later slide equations assume positive ions/nonrelativistic motion. Negative charges reverse turning sense; relativistic particles lose the simple fixed-frequency synchronism.
4. **Flux geometry:** Explicitly show the surface normal and the projected area. Use cosine for normal/B angle; sine only if the angle has instead been defined between field and plane. The field itself does not have an "area".
5. **Current and grip rules:** Use conventional current in both grip and wire-force rules. A clockwise field viewed from one end becomes anticlockwise from the opposite end.
6. **Field terminology:** `B` is magnetic flux density (tesla). A textbook's informal magnetic "field strength" is not the distinct material-field quantity `H`, whose SI unit is A/m. The website need not introduce `H`, but must not assign tesla to `H`.
7. **Electromagnet after switching off:** The coil's current-generated contribution vanishes with current, but a ferromagnetic core can retain remanence. Permanent magnets also exist without an external conducting current source. The simple "no current, no magnetism" statement is limited.
8. **Magnetic materials:** Iron, cobalt and nickel are common ferromagnetic examples. The claim they are the only materials that can be magnetised is false; ferromagnetic alloys and other magnetic responses exist.
9. **SI constant:** Use `mu_0 approx 4 pi * 10^-7 H/m` at school precision. BIPM ended its exact defining status on 20 May 2019. Do not describe the historical parallel-wire ampere definition as the present SI definition.
10. **AC graph:** Slide 26 is an illustrative 60 Hz graph with US-style labels. Finnish-mains values, if included, need independent sourcing and must be distinguished from peak values. The general AC/RMS treatment should come from the supplied textbook.
11. **Copyright/figures:** Slides contain third-party textbook screenshots, photographs and outside diagrams. Use original, accurately labelled scientific SVG drawings rather than copying those images into the public website.

## Primary verification references

- BIPM, [Resolution 1 of the 26th CGPM](https://www.bipm.org/en/-/resolution-cgpm-26-1), adopted 2018/effective 20 May 2019: exact elementary charge, replaced ampere definition and experimentally determined vacuum permeability (Appendices 1–3).
- OpenStax, [University Physics Volume 2, 11.7 Applications of Magnetic Forces and Fields](https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields): gap acceleration, shielded dees, period, half-orbit polarity change, exit energy and relativistic limitations.
- OpenStax, [University Physics Volume 2, 12.7 Magnetism in Matter](https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter): different magnetic material responses and retained ferromagnetic magnetisation.

These sources verify corrections and model limits; the user-supplied slides remain the primary notation reference.
