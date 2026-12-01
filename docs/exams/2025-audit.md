# 2025 physics exam research audit

## Scope and complete coverage

- Spring `fysyo_k25.pdf`: 68 PDF pages. Read all task and solution text on pages 4–68, including continuation pages and alternative solutions. Front matter is not practice content.
- Autumn `fysyo_s25.pdf`: 53 PDF pages. Read all task and solution text on pages 4–53, including continuation pages.
- Output `2025.json`: **22 top-level tasks, 96 leaf parts, 21 multiple-choice/dropdown items**. Original task totals and part-point totals agree.
- Spring: 12 MCQ items (ten in task 1, two in task 7), all worth 2 points. Autumn: nine MCQ items (four in task 1 worth 2 points; five in task 5 worth 3 points).
- Every task has independently authored Finnish/English practice summaries, all requested subparts, answers, equations, model limitations, source pages and concept classifications. No publisher solution prose, logos or complete PDFs are incorporated.

## Visual verification

Rendered spring PDF pages 4–17 as three contact sheets and visually inspected the graphical questions and marked solutions. This verified k1 keys [1,2,2,3,1,1,2,0,1,2] using zero-based original-option indices. Rendered spring p58 at full resolution to inspect the harmonic-order error. Rendered autumn p5, p26 and p27 to verify the dimensional expressions, options and task5 answer labels. Additional rendered pages are retained in `2025-review/` for internal audit only.

## Source errors corrected or qualified

1. **Spring 10.2:** the supplied publisher solution prints 806, 1608 and 2400 Hz, then incorrectly calls the last order 16. Division by the fundamental ~200.82 Hz gives **4, 8, 12**. Parent independently verified the official final HVP at https://tiedostot.ylioppilastutkinto.fi/kokeet/2025-03-21_FY_fi/grading-instructions.html. Corrected output uses 4,8,12. Spring10.3 remains6,12,18, with extension≈2.1cm.
2. Spring9 subpart numbering in the question extract repeats 9.1.1/9.2.2 under several parent headings. Output uses coherent leaf numbering9.1.1–9.4.1, with the original total20points unchanged.
3. Spring11’s article/question introductory date and simplified orbit interpretation are not promoted to astronomical facts. The output gives the exam’s circular-orbit speed difference in magnitude and explicitly does not infer the real instantaneous impact direction from it. It does not claim a real impact occurred in2021.
4. Autumn3’s solar-origin explanation is contextualised to the task’s ordinary shallow ground-source heating, not asserted for all geological heat or deep geothermal systems.
5. Autumn11 answers avoid the supplied solution’s excessive claims that room-temperature superconductivity removes every device loss or allows arbitrarily thin cables. They retain critical current density, distinguish DC resistance from other losses, and explain Meissner screening separately from Faraday induction in changing applied fields.
6. Autumn10 does not treat reactive power itself as an electrical fault. It uses leakage, voltage surges and phase loss as distinct protection cases, and separates an overcurrent breaker from a residual-current device.

## Original-stimulus dependencies

- Spring1 graphical items, spring2–3 tables/video, spring4 velocity graph, spring5 geometry, spring6 circuit/curve, spring8 mass table, spring9 time graphs, spring10 spectra/text, spring11 article require original source material for the complete exam experience.
- Autumn2 video/table; autumn3 energy diagram context; autumn4 force-diagram base; **all autumn5 source figures**; autumn7 magnet/coil diagram; autumn9 fish/echo figures; autumn10 article/logarithmic curve; autumn11 video/reading require original source views.
- Autumn5 stimulus figures are referenced but not reproduced inside these uploaded solution pages. Do not invent those figures or present the letter-only MCQs as standalone. Keep `needsOriginal:true` and link the official exam.
- Spring7 optics, autumn1 estimates/dimensional analysis, autumn6 capacitor calculations and autumn8 conceptual essays are self-contained in the authored prompts (`needsOriginal:false`).

## Revision-note improvements suggested by these exams

- FY3: distinguish heat, internal energy and temperature; use work signs consistently across rapid compression/expansion and fixed-volume thermal equilibration; differentiate heat-pump COP from efficiency; infer useful heat power from a fitted dT/dt; combine absolute hydrostatic pressure, gas law and buoyancy.
- FY4: read a decreasing positive slope correctly; stationary instants versus force equilibrium; distinguish parabola and linear stages in position data; free-body diagrams for ceilings and inclined rails; state equal-end-speed assumptions in work/power calculations.
- FY5: torque stability threshold and nonnegative support reactions; open/open and closed/closed acoustic boundary conditions; physical slope of frequency against mode order; harmonics versus actually excited spectral peaks; phase inversion at a fixed end; net airflow versus oscillatory motion; momentum in an ejecta-producing collision.
- FY6: mAh is charge; interpret slope in mAh/min correctly; derive current division from Kirchhoff rather than memorising a special circuit; fixed-Q versus fixed-U capacitor energy; read logarithmic breaker tolerance bands; distinguish fault-protection functions.
- FY7: negative-charge force directions; frequency conservation at refraction; prism dispersion versus grating interference; Faraday/Lenz energy chain; inverse-R induction power only at fixed instantaneous speed and given flux gradient; Meissner effect as source-based enrichment.
- FY8: wave/particle/quantisation examples must connect observation to a model; distinguish intensity and photon frequency; alpha-decay atomic/nuclear mass consistency and daughter recoil; internal versus external alpha exposure.
- Cross-cutting: SI dimensional analysis, order-of-magnitude estimates, plotting measured points without joining lines, justified fit intervals, assumptions and significant figures.

Independent numerical recalculations are in `2025-review/numerical-checks.json` and agree with rounded output values. No unresolved numeric uncertainty remains after official confirmation of spring10.2. Full original media must remain available by source link for `needsOriginal` tasks.
