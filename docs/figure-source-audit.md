# FY3 figure review

Reviewed the 22-page equation deck, 35-page second deck, and 64-page textbook. Uploaded phase-diagram screenshots correspond to the first deck, PDF pages 16–17. Figures are original SVG redraws with bilingual explanations and interpretation checks. Source page numbers below refer to PDF pages.

| Figure | Topics | Source pages |
| --- | --- | --- |
| system-boundaries | systems | FY -03 (2).pdf pp. 2–4; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 8–11, 20–21 |
| force-work | work | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 13–15, 21–23 |
| hydrostatic-pressure | pressure | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 16–20 |
| heat-transfer-modes | transfer | FY -03 (2).pdf pp. 7–8; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 23–25 |
| first-law-signs | first-law | FY -03 (3)(1).pdf pp. 1–11; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 26–27, 40–42 |
| entropy-mixing | second-law | FY -03 (3)(1).pdf pp. 20–22; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 27–29 |
| thermal-equilibrium | calorimetry, systems, second-law | FY -03 (2).pdf pp. 7, 12–13; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 37–39 |
| expansion-dimensions | expansion | FY -03 (2).pdf pp. 9–11; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 31–35 |
| expansion-slope | expansion, experiments | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 35–36 |
| water-density-maximum | expansion | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 35–36 |
| capacity-slope | capacity | FY -03 (2).pdf pp. 12–13, 20; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 36–39 |
| heating-rate | capacity, experiments | FY -03 (2).pdf pp. 12–13, 20; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 36–43 |
| phase-transitions | phase | FY -03 (2).pdf pp. 14–15, 18–21; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 50–54 |
| five-stage-heating | phase | FY -03 (2).pdf pp. 15, 18–21; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 53–56 |
| phase-map | phase-diagram | FY -03 (2).pdf pp. 16–17; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 51–52, 55 |
| boiling-pressure | phase-diagram | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 51–55; IAPWS: FAQs About Water and Steam pp. vapour-pressure table |
| isotherm-family | ideal-gas, gas-processes | FY -03 (3)(1).pdf pp. 23, 28–30; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 44–49 |
| isobar-family | gas-processes | FY -03 (3)(1).pdf pp. 24, 26; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 46–49 |
| isochore-family | gas-processes | FY -03 (3)(1).pdf pp. 25; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 46–49 |
| piston-work | gas-work, first-law | FY -03 (3)(1).pdf pp. 3, 5–7, 10–11; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 26–27, 40–42 |
| pv-work-area | gas-work | FY -03 (3)(1).pdf pp. 5–7; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 40–42 |
| three-process-cycle | gas-work, engines, gas-processes | FY -03 (3)(1).pdf pp. 13, 23–27; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 40–42, 56–58 |
| heat-engine-flows | engines | FY -03 (3)(1).pdf pp. 12–19; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 56–58, 60 |
| heat-pump-flows | heat-pump | FY -03 (3)(1).pdf pp. 12–13, 17; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 58–60 |
| stefan-boltzmann-graph | radiation | FY -03 (3)(1).pdf pp. 34–35; FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 23–25 |
| measurement-fit | experiments | FY3 OPPIKIRJATEKSTI 2021(1).pdf pp. 35–43; FY -03 (2).pdf pp. 12–13 |

## Scientific clarifications

- The phase diagram and a heating curve answer different questions. The phase-diagram topic now has a p–T map, not a T–Q substitute.
- The critical-pressure sentence on deck page 17 is corrected: pressure above the critical value alone does not preclude liquid. Above the critical temperature, compression alone cannot create liquid–vapour coexistence; both critical thresholds specify the supercritical region. Checked against IAPWS and OpenStax (links in the course figure review).
- Ordinary ice has a negative melting-curve slope; most substances have a positive one. High-pressure ice polymorphs are outside this schematic.
- Phase-map axes and the five-stage heating graphic are explicitly schematic. Numerical heating energies have a separate calculation table. Water’s density graph is qualitative; it is not presented as sampled data.
- Gas-family graphs declare fixed amount, absolute pressure and kelvin. Low-temperature extrapolations are dashed.
- Work on the system follows ΔU = Q + W. Work output is labelled W_by or W_out.
- Every graph states units and modelling conditions. The cycle, pressure, expansion-slope, heating-energy and radiation claims are independently recalculated in tools/check_figures.cjs.
