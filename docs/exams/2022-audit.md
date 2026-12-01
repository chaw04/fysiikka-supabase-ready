# 2022 exam research audit

## Coverage and deliverable

- Reviewed spring PDF pages 4–61 and autumn PDF pages 4–60 in full, including each task and continuation of its worked answer; pages 1–3 are covers/publisher material and contents, not exam tasks.
- `2022.json` contains 22 numbered tasks, 85 separately labelled subparts and 29 MCQ entries. Point sums are 185 available task points per paper (not the candidate's selectable maximum); every task's subpart points match its stated total.
- Spring: 11 tasks, 44 subparts, 14 MCQ entries. MCQ occurs in task 1 (10 items) and task 6 (4 items, with 6.7 worth 3 points).
- Autumn: 11 tasks, 41 subparts, 15 MCQ entries. MCQ occurs in task 1 (10 items) and task 6 (5 graph selections worth 3 points each).
- Primary book and concept mapping use today's FY3–FY8 subject contents, not historical course numbers. Mixed task 1 has primary book 0. Cross-book tasks keep secondary book tags.
- Both language fields are independently authored revision explanations, not quotations or close paraphrases of publisher commentary. Original titles, physical quantities, question structure and verified physics are retained.

## Visual review and numerical checks

Rendered and inspected the spring marked-choice answer pages, spring rolling-cylinder free-body diagram (PDF 53), spring radiation spectrum and peak conversion (58, 60), autumn marked-choice pages, autumn astronaut fit (15), autumn induction answer key (31) and autumn thin-film equation (49). Images remain local QA material; none are distributed as publisher pages.

Central results independently recalculated with Python: spring final gas pressure 312.34 kPa; lift acceleration 1.52487 m/s²; cloud-chamber mass 9.36985 × 10⁻³¹ kg; electric-car battery mass 1264.62 kg; autumn tensions 9248.97 N and 5679.37 N; surgical heating 20.5925 s; sound transit advantage 0.197446 s; wire/air sound levels 43.988/11.401 dB; radiocarbon age 9397.8 years; evaporative-cooling tube height 297.464 m.

MCQ expected keys (one-based labels but zero-based indices in JSON): spring task 1 indices 1,0,1,0,2,2,0,1,2,1; spring task 6.4–6.7 indices 4,1,1,4 in their original option lists. Autumn task 1 indices 3,2,0,3,0,3,0,1,3,0; autumn task 6.1–6.5 A,H,F,G,C (indices 0,7,5,6,2).

## Source ambiguities and corrections

- Spring 1.4: the exam's stated expected key uses an ideal battery (all lamps equally bright). The original does not specify internal resistance, and the supplied commentary also discusses brighter single-lamp behaviour with significant internal resistance. The revised prompt states the ideal-battery assumption explicitly and includes a bilingual `ambiguity` explanation. Do not quietly accept only one real-battery interpretation without showing the model.
- Spring 1.2: the intended comparison is centripetal acceleration at the given speeds. The question has been expressed as uniform circular motion, avoiding an unstated arbitrary tangential acceleration.
- Spring 1.5: a uniform electric field gives parabolic motion, not a circular orbit. The electron accelerates opposite E; “field-line direction” describes the line orientation, not necessarily the field arrow.
- Spring 6.5: the 20 m lower depth bound depends on the source's intended assumption that typical 40 m waves do not feel the bottom; longest-wave data alone establish only the upper bound. Preserve this limitation.
- Spring 9.4: a source explanation line incorrectly prints an electric-car efficiency of 85%, but the problem gives 89% and the numerical substitution/result use 89%. JSON consistently uses the given 89%.
- Spring 11: the supplied peak formula is the frequency-form Wien relation with α = 2.8214. Do not replace it with the wavelength-peak constant. Wavenumber units cm⁻¹ require conversion before use with c in m/s.
- Spring 11.3: do not mirror the commentary's oversimplified claim that Earth's tilt makes annual maximum emission simply occur away from the equator. The independent explanation includes latitude/solar angle, cloud-top temperature, humidity and surface properties.
- Autumn 1.3: the selected speed decrease concerns immediately after launch while rising, not the full flight including descent. Prompt explicitly says “immediately”.
- Autumn 1.9: photon energy is fundamentally set by frequency. Wavelength determines it only once the medium is fixed; the rewritten prompt makes this scope explicit.
- Autumn 5.2: some intermediate source lines print charge units as µN or N. Correct charge units are µC and C. Both global signs remain possible; output gives both charge pairs.
- Autumn 8.1: beta-minus emission includes an electron antineutrino, not an electron neutrino.
- Autumn 9: source solution recommends a small series resistor, but an actual design must choose an appropriate current-limiting resistance. Output states current limiting and does not invent an unavailable ammeter or dual-voltmeter requirement.
- Autumn 10.2: the source says interference can occur only above a minimum thickness. That is physically inaccurate: interference continues as the film thins and reflected visible light largely cancels. JSON correctly explains fading as destructive interference, not absence of interference.
- Autumn 10.4: floating-film estimate assumes normal pressure, approximately equal inner/outer gas pressures, ideal air and a thin film. Gives 330 nm. Surface-tension overpressure is not part of the provided high-school model.
- Autumn 11.2: avoid a universal statement that every refrigerator has higher humidity and no airflow. The experimental explanation depends on the actual humidity and airflow; the output keeps it conditional.

## Original stimuli needed

Spring tasks 2 (manufacturer table), 4 (LDR simulation/circuit), 6 (article, especially depth assumptions), 7 (track drawing), 8 (BNCT article), 9 (source table), 10 (video/normal-force graph/velocity data), 11 (spectrum/map) are marked `needsOriginal: true`. Essential numeric data recoverable from solutions are included in the revision prompts.

Autumn tasks 2 (video/dataset), 6 (A–H graph sheet and case diagrams) and 11 (article) require the original stimulus. Autumn task 6's letters cannot be meaningfully chosen without the original graph sheet: do not replace A–H with invented descriptions while retaining an “official MCQ” label. Other tasks' essential situations and givens are fully described in the revision text.

## Revision content to strengthen

- FY3: distinguish heat from internal energy and work; rapid adiabatic compression followed by isochoric cooling; heat capacity and latent heat for different participating masses; evaporation depends on humidity and ventilation; energy efficiency versus net process return; buoyancy with gas density; vapour density in volume estimates.
- FY4: action–reaction forces act on different bodies; force can be nonzero at a turning point; velocity and acceleration directions differ; lift apparent weight; driven-pulley unequal tensions; power includes kinetic as well as potential energy; noncircular rolling and N = 0 contact loss.
- FY5: quarter-wave fundamental boundary conditions; dB uses summed intensity rather than summed levels; longitudinal elastic-wave speed differs from transverse-string speed; wave height versus amplitude; fixed frequency during shoaling/refraction.
- FY6: ideal versus real source voltage in parallel lamps; LDR/LED operating-state reasoning; infer current using a voltmeter and known resistor; diode current is nonlinear; charge sharing on identical conductors and sign ambiguity.
- FY7: electric-field parabola versus magnetic-field circle; energy-loss track direction; flux derivative rather than field presence controls induction; exact graph shapes for rotation, translation, sudden field changes and linear B ramps; RMS/peak distinction; optical path plus reflection phase in thin films; frequency/wavelength/wavenumber spectrum conventions.
- FY8: photon frequency changes electron energy whereas intensity changes count; complete decay-system conservation; nuclear reaction bookkeeping and antineutrino; BNCT short-range charged products versus penetrating photons; normalize measured isotope ratios before applying decay law.
