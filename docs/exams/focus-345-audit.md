# Focused revision notes for FY3, FY4 and FY5

The asset `focus-345.json` contains 18 independently authored bilingual notes, six per book. Each Finnish and English body has 140–220 words in three paragraphs, followed by three practical reasoning steps, a specific pitfall and strict KaTeX equations. All 61 equation strings were rendered in both language modes: 122 strict renders passed.

All completed 2020–2025 audit reports were read, including source caveats. Selected question records were consulted for the corresponding problem-solving models. The notes explain those models rather than quoting or closely paraphrasing publisher solutions. No original publisher figures, pages, advertisements or PDFs are included.

## Content and evidence

| Note | Example task evidence |
| --- | --- |
| Heat balance and calorimetry | 2020-s-2; 2021-s-3; 2021-s-9; 2025-k-3 |
| Melting interval and latent energy | 2020-k-11; 2023-k-10; 2023-s-3; 2024-k-3 |
| Gas state, absolute pressure and process path | 2021-k-3; 2022-k-3; 2024-s-10; 2025-k-9 |
| COP versus heat-engine efficiency | 2023-k-3; 2024-s-3; 2025-s-3 |
| Hydrostatic pressure, gas volume and buoyancy | 2023-k-5; 2023-s-10; 2025-k-4; 2025-s-9 |
| Expansion and thermal-transfer response | 2020-k-3; 2021-k-10; 2022-s-11 |
| Graph axes, slope and area | 2021-k-2; 2024-s-2; 2025-s-2 |
| Selected-body force diagrams | 2021-k-5; 2024-k-4; 2025-s-4 |
| Static-friction range | 2020-k-2; 2021-k-9; 2024-s-4 |
| Work, energy and momentum | 2020-s-4; 2022-s-3; 2023-s-5; 2025-k-11 |
| Terminal speed versus apex | 2020-k-6; 2021-s-2; 2022-s-2 |
| Experimental fitting and uncertainty | 2021-k-2; 2022-k-10; 2024-s-9 |
| Torque lever arms and support thresholds | 2021-k-9; 2023-s-9; 2025-k-5 |
| Circular motion, orbital radius and contact | 2020-s-8; 2021-s-5; 2024-k-5; 2024-k-10 |
| Harmonic versus piecewise motion | 2020-s-5; 2022-k-5; 2024-s-9 |
| Standing-wave boundaries and mode orders | 2021-s-6; 2025-k-10; 2025-s-5 |
| Decibels and intensity addition | 2022-s-7; 2023-k-6; 2023-s-6 |
| Spatial/temporal wave profiles and echo | 2020-s-9; 2022-k-6; 2025-s-9 |

## Specific accuracy choices

- Gas work as the area under an internal pressure–volume path is qualified as quasi-static. Rapid adiabatic compression and later thermal relaxation remain distinct stages.
- Static friction uses an inequality; equality only describes impending slip. A rolling contact may have static friction.
- A third-law pair acts on different bodies. Motion direction is not an additional force, and a zero velocity does not imply zero acceleration.
- Signed resistance work is distinguished from a positive dissipated-energy amount.
- Circular-motion resultant is not added as another interaction. Radius is measured from the central body's centre; support/contact constraints are checked.
- The harmonic-spring model is restricted to contact stages where appropriate. Small-angle pendulum assumptions and equilibrium displacement are explicit.
- Pressure and air-displacement nodes are distinguished. Allowed modes are distinguished from actually excited peaks. The 4,8,12 harmonic pattern uses the independently verified correction to spring 2025 task 10.
- Decibel levels are not added directly; intensity addition is limited to independent sources. Echo distance includes the return-trip factor.
- Optional figure keys are `pump`, `graphs` and `pipe`; these refer to original instructional schematics supplied by the site, not source measurement plots.

JSON checks passed for exact book counts, unique IDs, valid concept taxonomy, required bilingual fields, three steps, body lengths, paragraph counts and empty FY5 lesson links. FY3/FY4 lesson links use the existing approved IDs. No website code was modified by this task.
