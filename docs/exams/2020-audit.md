# 2020 spring and autumn research audit

## Coverage and deliverable

- Read the complete task and worked-answer content of `fysyo_k20.pdf` (PDF pp. 4–45) and `fysyo_s20.pdf` (PDF pp. 4–48). Front matter contains the contents and publisher material; none is republished.
- Produced `2020.json`: 22 top-level tasks, 70 separately labelled parts, and 25 interactive MCQ items. Each task has Finnish/English authored context, part-by-part answers, equations, concepts, skill tags, source-page references and an exam-specific pitfall.
- Spring Task 1 has ten 2-point MCQ; spring Task 4 adds three 2-point and two 3-point MCQ. Autumn Task 1 has ten 2-point MCQ. Every task's part points add to its original total.
- MCQ selected circles and original option order were visually checked on spring PDF pp. 6–9 and 17–19 and autumn PDF pp. 8–13. Image contact sheets are in `render-2020/` for internal review. All 25 keys are resolved; no silently guessed key.
- Numeric answers were independently recalculated and saved in `2020-numerical-checks.json`.
- Current FY3–FY8 mapping follows tested physics, not the historical course numbering. Thus spring Task 5 is primarily FY6 circuit measurement although the meter contains a magnetic coil. Mixed Task 1 retains primaryBook 0.

## Original-stimulus dependencies

- Spring 1.1–1.5 require the original videos, whose labels are retained; the visible question does not give away the observation. Questions 1.6–1.10 are self-contained.
- Spring 2 needs the simulation to conduct the threshold measurement; the answer gives a concrete bracket (1.500 kg box, 0.510–0.511 kg hanging mass).
- Spring 4 references the initial grating pattern and setup; its interactive changes are described fully in authored text. No publisher image or solution screenshot is copied.
- Spring 5 circuit diagrams, 6 height-time data/article, 7 coil-current data, 8 X-ray spectrum, 10 LIGO article/graph, and 11 phase diagram/nameplate are signposted as original-dependent.
- Autumn 1.7, 1.9, 1.10 need original diagrams; their labels/option order are preserved. Other MCQ are self-contained.
- Autumn 3 uses the original symmetric geometry; the essential dimensions are included. Autumn 4 force-table data, 6 materials image, 7 decay scheme/attenuation table, 10 videos, and 11 press release/redshift graph are original-dependent.
- Remaining written questions contain the needed numeric or conceptual givens directly.

## Cautions and independent clarification

1. **Spring 11 pressure ambiguity:** 0.35 MPa on the nameplate is treated as gauge pressure, giving approximately 0.45 MPa absolute, 150 °C and 340 s. The alternative absolute interpretation gives approximately 140 °C and 310 s. Both branches are stated as assumptions, not silently merged. RMS current is about 7.8 A either way.
2. **Spring 9 q/m:** uses charge magnitude in force/radius equations and distinguishes selector B₁ from analyser B₂. Either charge sign must be handled through the trajectory rather than a negative radius.
3. **Autumn 2 sauna:** the publisher's aside claiming added water vapour increases air density is not included. The answer centres on latent heat released by condensation, which is the required physical explanation. Its latent-heat number is an explicitly stated exercise approximation, not a claim of an exact material constant at 90 °C.
4. **Autumn 3 angle:** authored derivation defines θ from vertical, giving sinθ=d/(2L) and Q=d√(mg tanθ/k). This is equivalent to the source's complementary angle from horizontal and avoids mixing its trigonometric convention.
5. **Autumn 5 harmonicity:** gives F=−ks as the definition. A sinusoidal displacement fit is a practical test; amplitude-independent period is not presented as a universal sufficient criterion for every possible oscillator.
6. **Autumn 6 electromagnet:** preserves the exam's required safety discussion but does not endorse an unprotected near-short across the battery. Material assumption (ferromagnetic pins), current control and heating are explicit. More turns only necessarily strengthen field at a specified current.
7. **Autumn 10 jumping ring:** calls out switch-on flux change, not a continuing induction effect from steady DC. Cooled aluminium at liquid-nitrogen temperature is not superconducting.
8. **Autumn 11 GN-z11:** historical z≈11.025 is read from the supplied 2016 plot. Wavelength≈1460 nm and the task's prescribed Doppler+linear-Hubble model give v≈0.99c and d≈1.3×10²⁶ m. These are exercise-model outputs. They are not represented as a valid general high-z cosmological distance method or as the latest observational GN-z11 parameters.
9. **Autumn 1.5 heat transfer:** the intended exam choice is conduction at the skin-water interface. Authored wording distinguishes this from subsequent convective transport through the water, rather than claiming convection never matters for immersion.

## Revision priorities revealed by these papers

- FY3: multistage heating plus phase changes; energy-balance comparisons and percentage denominator; thermal expansion from a whole-system heat budget; saturation pressure and gauge/absolute pressure.
- FY4: force diagrams with correct body selection; static-friction threshold rather than always μN; graph slope as velocity; work as variable-force area; terminal-speed force balance and precise energy language.
- FY5: harmonic restoring force, small-angle assumptions and experiment design; circular-orbit radius and shared free fall; sound echo round-trip factor, pulse cycles and Kelvin temperature scaling.
- FY6: shunt versus series meter-range design; KCL and node potential; charge-sign reasoning and Coulomb-equilibrium geometry; conductor heating in practical circuits.
- FY7: diffraction angle versus screen spacing; Faraday sign and turn count; charge as current-time area; separate roles of E/B velocity selection and magnetic analysis; ferromagnetic domains and induced ring current.
- FY8: activity versus dose; β⁻ versus γ from nuclide changes; exponential attenuation in thickness versus decay in time; bremsstrahlung versus characteristic lines; redshift definitions and limitations of supplied models.
- Across books: labelled graphs, physical integrals, evaluating original articles, designing measurements and connecting uncertainty to measured quantities.
