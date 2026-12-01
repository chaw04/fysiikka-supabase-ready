# Spring 2026 physics audit

The full supplied `fysyo_k26.pdf` was read through its last page (66 PDF pages). All eleven tasks and their continued solutions were reviewed. The output is `2026-k.json`: 11 tasks, 60 labelled parts and 29 genuine selectable items. Question descriptions, translations and solution prose were independently authored; no publisher advertisements, logos, complete PDF pages or solution wording were reproduced.

## Coverage

| Task | PDF pages | Content | Selectable items |
|---|---:|---|---:|
| 1 | 4–11 | Cross-topic true/false | 20 × 1 point |
| 2 | 12–18 | Turbine scatter plot, power and energy | 0 |
| 3 | 19–22 | CO₂ two-phase capsule and gas law | 1 × 2 points |
| 4 | 23–28 | Lift, takeoff distance, air density | 0 |
| 5 | 29–34 | Harmonic oscillator, parallel/series springs | 6 × 2 points + 1 × 3 points |
| 6 | 35–38 | LED, meters, threshold and resistor slope | 1 × 2 points |
| 7 | 39–42 | Geomagnetic induction, field-rate graph | 0 |
| 8 | 43–46 | Decay constants and population ratio | 0 |
| 9 | 47–52 | Cooling/solidification and heat-flux density | 0 |
| 10 | 53–58 | Gamma simulation, background and attenuation | 0 |
| 11 | 59–66 | Experimental pipe-flow dependence and dimensions | 0 |

Every task's subpart points sum to its original total. All concepts use the shared taxonomy. Original option order and correct indices are retained. Diagram-specific item 6.1 requires the original circuit. Task 5's text fully states its ideal horizontal oscillator and parallel/series connections, so those questions are self-contained. The original diagrams remain available as source material.

## Visual review

Rendered pages 29 and 31 verified square-root placement, the order of spring options and marked correct selections. Pages 36 and 38 verified the LED graph axes, extrapolated threshold and inverse slope. Page 60 verified the outlier in dataset 11.B; it is near 250 cm and 400 Pa, and the authored answer directs students to the table for exact coordinates. The prior render folder also contains every image-critical solution page, including the field tangent, heat-flux chart and gamma fits. Image-dependent tasks are marked `needsOriginal:true`.

## Corrected or qualified source issues

- **1.8:** The expected true answer is retained for low-pressure room-temperature gas. The explanation uses low density and distance from condensation. The publisher's aside referring to low temperature as favourable is not inherited.
- **1.10:** Centripetal force is the inward resultant of real forces in an inertial frame; an outward centrifugal force is a rotating-frame fictitious force.
- **1.11:** Orbital weightlessness does not mean gravity is absent or unexperienced in every sense; the support-force explanation is used.
- **1.17:** A generator induces emf; sustained circuit current also requires a closed circuit.
- **1.19:** The stated mass decrease is explicitly a decrease in summed rest masses, consistent with total-energy conservation.
- **2.2:** First reaching the upper envelope around 9 m/s differs from a consistently saturated plateau above roughly 11.4 m/s. This graph-reading distinction is stated rather than using an exact automatic numeric key.
- **2.4:** Physically clear scatter causes are wind direction, spatial variation over the rotor, density variation and blade icing. A disputed nonlinear-average explanation is not used as a required answer.
- **3:** Saturation pressure at fixed temperature is not proportional to the remaining total mass while both phases persist. The ideal-gas calculation is restricted to the released gas.
- **4.3:** Air molar mass about 0.02896 kg/mol gives density 0.7942 kg/m³ and takeoff distance 2488.7 m. The publisher's small mixture-weight typo is not required for the result.
- **6.3:** Threshold definition is method-dependent. The first visible-current onset is about 1.5 V; extrapolating the conducting segment gives about 1.9 V. These are identified as distinct methods, not contradictory exact answers. No exact automatic score is appropriate.
- **6.4:** The graph is current versus total LED-plus-resistor voltage, so resistor resistance comes from ΔU/ΔI in the conducting region, not total U/I.
- **7:** The disturbance follows the magnitude of dB/dt, not the field magnitude. nT/min is converted to T/s; the graph tangent supports about 0.24 A.
- **9.3:** The publisher's worked sum gives 284 kW/m² and 4.2%, but its final line says 290 kW/m² and 4.1%. The authored answer uses internally consistent readings 260 + 11–12 + 12 ≈ 283–284 kW/m² and about 4.2%, with graphical uncertainty.
- **9.4:** The cool surface crust lowers the actual emitting surface temperature and reduces convection as well as radiative losses; core temperature alone does not set surface loss.
- **10:** All sample rates and attenuation ratios are background-corrected. Simulation counts are identified as example readings, not exact universal constants or source activity. The energy-specific fit uses a narrow window.
- **11.2:** The lack of a temperature trend applies only to this dataset and range. It is not a universal law of pipe flow.
- **11.3:** Dimensional analysis requires a coefficient with density units. It cannot prove all hidden dependencies. The publisher's suggestion of a gravity dependence inferred merely from hydrostatic pressure is not inherited for this horizontal dissipative-flow model.

## Independent numerical checks

`2026-k-numerical-checks.json` independently recomputes energy limits (1.68–2.16 GJ), released CO₂ volume (4.402 L), air density (0.7942 kg/m³), takeoff distances (1581/2489 m), telegraph current (0.23945 A), half-lives (215.906 d and 0.66346 d), initial nucleus ratio (325.425), lava energy/distance (2.168968 GJ and 36149.5 m), conduction share (4.225%), gamma count rate (6.13 s⁻¹), absorbed fraction (75.693%) and a log-linear attenuation fit (0.33305 mm⁻¹).

## Revision priorities

- FY3: saturation pressure versus amount of gas; closed versus isolated systems; latent plus sensible heat; heat flux per area versus total power; net radiation; pressure-loss model versus hydrostatics.
- FY4: force changes versus acceleration; takeoff support-force condition; graphical power variation and energy ranges.
- FY5: displacement versus distance; extrema of speed and acceleration; spring-network stiffness; inertial versus rotating-frame forces.
- FY6: meter loading and placement, total circuit voltage, threshold approximation and inverse I(U) slope.
- FY7: flux-rate rather than flux-value inference; unit conversion from nT/min; generator emf versus current.
- FY8: activity versus nucleus population; rest-mass versus total-energy accounting; background subtraction and energy-dependent attenuation.
- Cross-cutting: scatter without instrument error, fit intervals, real-data outliers, dimensions and limitations of empirical models.

The main numbered sets 2–11 include a wholly multiple-choice set (Task 5). Analysis labels should therefore say “Tasks 2–11” or “main question sets”, not imply every one is written or long-form.
