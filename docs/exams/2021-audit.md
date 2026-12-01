# 2021 source audit

Reviewed complete PDFs: fysyo_k21.pdf (45 PDF pages), fysyo_s21.pdf (52 PDF pages). All eleven numbered tasks in each paper are represented in 2021.json, including every subpart: 22 tasks, 73 parts and 12 interactive multiple-choice items. Each has Finnish and English independently authored explanations and task summaries; publisher wording, ads and page images are not redistributed.

## Coverage and visual checks

- Spring Task 1: ten original-order four-option MCQs. Correct indices (zero based) visually checked against marked solution pages: [3,3,3,3,2,1,0,3,1,0]. Rendered pages 4–11; answer marks on pp.7–11 inspected directly.
- Spring Task 5: force-diagram choices are actual selection questions, not invented quizzes. Cyclist B (index1 of A–F) and carousel child C (index2 of A–E), plus full written force naming in their 9pt and6pt parts. Selection itself is 4pt each in the supplied solution. Diagram letters are useless without original stimulus, so needsOriginal=true.
- Autumn Task1 is ten SHORT COMPLETION questions, each2pt, not multiple choice. These remain parts with written model responses; no artificial answer options.
- Rendered and inspected spring pp.12,21–23,34–35,43 and autumn pp.6–7,15,24,28–29,32,38,41,45,51 as needed for image equations, geometry, graph axes or original choice marks. Working source renders are in 2021-visual/ and are not site assets.
- Complete source text and all continuation pages were read through task excerpts; page ranges in each record preserve PDF page references rather than internal publisher numbering.

## Source dependencies

Original exam links/data are necessary for the sprint table (k2), bridge labels (k4), force-diagram choices(k5), energy-storage article(k10), solar spectral-response graph(k11), shuttle velocity measurements(s2), washing-programme table(s3), balloon drawing(s4), flute/clarinet spectra(s6), motor angle/current direction(s7), radiometric time series(s10) and GRACE text/maps(s11). The schema marks these dependencies. Self-contained calculation givens are retained where recoverable. Other summaries can be solved without the publisher PDF.

## Physics refinements and uncertainties

1. Spring1.9 expected answer is heat capacity. Do not repeat the source's misleading assertion that quantities which stay constant cannot be state variables. Heat capacity is a response coefficient; p,V,T are the simple gas description being tested.
2. Spring1.6/1.7 isolate electric vs magnetic action. Other forces are explicitly ignored. A stationary charge in B alone remains stationary.
3. Spring6: S waves do not cross the liquid outer core. P waves do cross liquid but also have refraction-induced shadow zones; avoid claiming P waves occur everywhere.
4. Spring7 thin film: n_air<n_acetone<n_glass gives TWO π reflection shifts. Constructive reflection is 2nd=kλ0. Minimum positive thickness252nm; higher integer multiples are possible.
5. Spring9 static-rod threshold includes equality: 0<α≤arctanμ≈37.2°. The supplied solution's strict '<37°' is a rounded shorthand. At25°, f=mg/2, not μN.
6. Spring11 photovoltaic loss explanation distinguishes reflection, transmission, thermalisation and recombination. Below-gap light is not necessarily all absorbed as heat.
7. Autumn1.6 expected completion is unchanged temperature. The exact general result is ΔU=0; same temperature requires the course model U=U(T) with fixed composition. This condition is explicit rather than universally asserting ΔU=0 implies ΔT=0.
8. Autumn1.7 explicitly distinguishes fixed standing-wave wavelength on the violin string from decreasing emitted-sound wavelength in air.
9. Autumn6 graph reading is approximately264–266Hz; λ≈1.29–1.30m. State pressure vs displacement node/antinode separately.
10. Autumn7 uses source angleθ: M=Iℓ²Bcosθ. This differs from the standard normal-to-B angle formula M=IABsinφ and is not a contradiction.
11. Autumn8 avoids categorical claims that fusion produces no radioactive waste or has zero proliferation/siting difficulty. Neutron activation and tritium remain relevant.
12. Autumn9 compare electrical energy with useful heat, not boiling time alone; true input power for induction loads is not automatically UrmsIrms. An energy meter avoids this assumption.
13. Autumn10 source notation writes I1−I2 although I1 is minimum. Use positive contrast D=I2−I1. Fractional loss in10years is1.59%. The supplied solution uses contrast12.9cpms to give0.21cpms, but its example plateau values37.9003 and50.3405 differ by12.4402, yielding0.20cpms. Response records this measurement-reading dependence instead of pretending exact agreement.
14. Autumn11 use R+h for Earth's field and h for the local water mass. Independent recomputation gives relative acceleration2.24e−11, or2.24e−9%. Original water-disc approximation is retained and labelled.

Independent numeric recomputations are saved in 2021-numeric-checks.json. No missing subquestion or unverified MCQ key remains.

## Revision-note priorities

- Graph axes and slopes: t(x) slope1/v; t(ΔT) slope mc/P. Interpolation vs extrapolation and fitting a physically appropriate interval.
- Systems and conservation: external impulse assumption, perfect inelasticity, action/reaction on different objects, work–energy proportionality.
- Static friction: inequality, source of forward traction, equilibrium vs impending slip.
- Terminal velocity vs the apex of a throw: a=0 and v=0 are distinct.
- Torque couples and radial force balance; centrifugal force is not an added real force in inertial free-body diagrams.
- Thin-film optical paths and phase reversals; do not reuse a single interference condition without checking both media.
- Thermal-storage energy quality, water's nonlinear density curve, heated mass and process time offsets.
- Spectral response, photon flux vs photon energy, and semiconductor threshold.
- Standing-wave boundary conditions for displacement and pressure.
- Experimental control, measurement repeatability, energy-vs-time comparisons.
- Logarithmic calibration and averaging transformed samples; distinguish absorption and radioactive-source decay.
