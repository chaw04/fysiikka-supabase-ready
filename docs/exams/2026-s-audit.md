# Autumn 2026 source audit

Source: `fysyo_s26.pdf` (66 PDF pages). All task and solution pages 4–66 were read, including continuation pages. Cover/advertising pages are excluded from publication. The existing four-task checkpoint was reviewed and extended to all 11 tasks. No publisher solution prose, logos, adverts or full PDFs are intended as website assets.

## Output and checks

- `2026-s.json`: 11 top-level tasks, 53 labelled subparts, 25 genuine selectable items.
- Task 1: ten 2-point MCQs. Task 3: fifteen 1-point dropdown/yes-no items. No invented MCQ distractors.
- Original option order and every key match the source answers. Options and critical equations/figures were also visually inspected in rendered PDF pages.
- All part-point sums equal their parent task points: offered task total 185 points. This is the sum of offered tasks, NOT a candidate exam maximum (the exam permits task selection).
- All book/concept/skill tags use the shared taxonomy and current FY3–FY8 content mapping.
- Independent numerical verification is saved in `2026-s-numerical-checks.json`.
- Both Finnish and English prompts, explanations and model answers are independently authored, not copied publisher wording.

## Source caveats and modelling decisions

1. **Task 2.2:** Uploaded graphical fit gives about 81 days and its commentary reports official guidance around 83 days. The authored answer uses approximately 81–83 days and explains last-four-weeks fitting/interval dependence. This is graph/self-assessment practice, not an exact numerical auto-grade. Actual points and original table remain necessary.
2. **Task 3:** Heat and work are process transfers, not stored state variables. Work by the gas uses ΔU = Q − W_by; source prose alternates work-on/work-by conventions, so the authored reasoning explicitly chooses one and keeps it consistent. AB is isochoric heating; BC is isothermal expansion.
3. **Task 4:** Just-maintained contact permits N = 0. Unknown plank-versus-contact-force arrow lengths are not over-specified. Separate free-body diagrams avoid placing a third-law pair on one object.
4. **Task 6:** Neglecting one electron mass in Xe+ is appropriate at the requested precision. Power is beam electrical power under the ideal acceleration model, not a claim about whole thruster efficiency. Independent values: v ≈ 43,712 m/s; expelled mass in one second ≈ 2.105×10^-6 kg = 2.105 mg; beam power ≈ 2.011 kW. The JSON uses the unambiguous kg value.
5. **Task 7:** The 0.4 microtesla comparison threshold is used only as the exercise stipulation. It is NOT presented as a verified real-world dc magnetic-field safety recommendation. Opposing wire currents give partially cancelling fields outside the pair, reinforcing fields between them. Pair distance ≈30.64 m is measured from the nearer wire; the source also accepts 30 m or 31 m rounding.
6. **Task 8:** Finite four-hour windows require Δn = pN0(1−exp(−lambda tau))exp(−lambda t). Fit amplitude is not activity. Converting 0.089% to p = 0.00089 is essential. With a ≈6598 and lambda≈0.01027/h, T_half≈67 h and N0≈1.84×10^8. One relevant gamma photon per decay is the stated calculation model; geometry/detection efficiency explains low detected fraction.
7. **Task 9:** Use water-vapour partial pressure, not total pressure, and conserve dry-air amount while the parcel volume changes. Results: dew point≈20°C, initial vapour17.3g per original cubic metre, final volume≈0.943m³, condensate7.8g, latent cooling load≈290W. Source debates rounding17g versus17.3g; authored result uses17.3g. The290W is latent load only, not total air-conditioning load or electricity consumption.
8. **Task 10:** B is normal to the rail plane, so e=Blv has no extra sin10° factor; sin10° enters gravitational projection. Neglect other resistance, mechanical loss and self-inductance as the source model does. Results R≈0.0354 ohm, t≈0.452s for1J. At terminal speed kinetic energy is constant while gravitational work becomes resistor heat.
9. **Task 11:** The27° angle is measured from vertical. Upward tension reduces N before computing limiting friction; T_slip≈21.3N. In the supplied wind-flow model, unchanged speed still permits vector velocity change2v sin(beta/2). String stress capacity≈45.22N and wind threshold≈21.43m/s. The T=F model neglects kite weight; its simplified aerodynamic assumptions are stated rather than presented as a general kite-design model.

## Stimulus dependencies

- Task1.4 uses the original conical-pendulum figure labels; source-required checkbox is needed. Other Task1 items are self-contained descriptions.
- Task2 requires original four-ball data/graph.
- Task3.2–3.3 require original p–V cycle; state-variable items do not.
- Task4 requires original string/pulley geometry and force-diagram template.
- Task5 requires original coastal photographs for5.3–5.4.
- Tasks6 and7 are self-contained numeric/model descriptions.
- Task8 needs original isotope and count tables for independent fitting.
- Task9 needs original saturation table/plot; derived numerical model values are provided in reasoning.
- Task10 uses the original cart/rail schematic to establish geometry.
- Task11 needs original chair drawing for force application points.

## Recommended revision additions

- **FY3:** State functions versus process quantities; work-on/work-by signs; partial pressure, relative humidity and dew point; dry-air conservation during condensation; latent versus total cooling power.
- **FY4:** Separate-body force diagrams, contact threshold N>=0, sloped tension reducing friction, momentum flow and velocity-vector change.
- **FY5:** Mechanical-wave diffraction around gaps/edges, reflected-wave interference, string wavelength versus frequency.
- **FY6:** P=UI and charge flow in ion beams, fuse current/voltage ratings and real clearing-time interpretation.
- **FY7:** Superposition of wire magnetic fields, definitions of wire-pair distance, motional emf plus magnetic drag, mechanical/electrical power consistency.
- **FY8:** Neutron activation, finite-window decay counts, fit-parameter units, detection efficiency versus activity.
- **Across books:** Data mean versus individual measurements, justified fit intervals, extrapolation uncertainty and controlled variables.
