# 2023 exam audit

## Coverage and deliverable

- `2023.json`: all 22 numbered tasks from the spring and autumn 2023 uploaded physics papers; 88 written/selection subparts and 35 interactive selectable items.
- Spring source: `fysyo_k23.pdf`, substantive PDF pages 4–64. Autumn source: `fysyo_s23.pdf`, substantive PDF pages 4–63. Source-page arrays include question and solution continuations.
- Both Finnish and English prompts, worked reasoning, equations and pitfalls are independently authored. No ads, publisher solution prose, full PDFs or logos are included.
- Original source points are retained at task, part and MCQ level. Single unnumbered autumn ice problem remains part label `3`, not an invented subdivision.
- Spring task 1 has ten finite dropdown choices, counted as interactive selections. Spring task 3 has eight MCQs. Autumn task 1 has ten MCQs and task 4 has seven circuit MCQs. Total 35. All keys were checked against the answers; image choice order and mathematical fractions were visually checked.

## Visual checks and stimulus dependencies

Rendered spring pp. 15, 18, 52 and 57 and autumn pp. 5, 21–23, 25, 53–54 at readable resolution. This verified image-only heat-flow and cycle choices, fractional circuit options, the apparatus list and an inconsistent fitted parameter.

Original files/data needed for: spring 2 (rocket table), 4 (RC circuit template/graph), 5 (candle measurements/illustrations), 7 (generator simulation), 8 (historical article and images), 9 (detector spectra/interaction chart), 11 (L2 geometry); autumn 2 (flow-rate table), 4 (labelled circuits), 7 (qualitative helix illustration), 8 (iodine source context), 9 (treadwheel geometry/video), 10 (diving data tables), 11 (AC voltage/current samples and Peltier text). The self-contained rewritten prompts include all essential stated numerical givens, but original-stimulus flags remain for dependent calculations or labelled diagrams.

Spring 3.6: correct heat-flow diagram is fourth (index 3), with cold-reservoir heat and work entering, hot-reservoir heat leaving. Spring 3.7: correct p–V graph is second (index 1), a closed counterclockwise cycle. Both items clearly require the original image.

Autumn 4 keys by original option order: 4.1 index1; 4.2 index2; 4.3 index2; 4.4 index0; 4.5 index3; 4.6 index0; 4.7 index2. The original no-answer options are retained; 4.7 carries 3 points and the other six carry 2.

## Source errors and clarification applied

1. **Autumn 10.4 fitted decay constant:** the source graph on PDF p53 shows C≈0.005464 min⁻¹, whereas surrounding prose and the p54 substitution misprint 0.004364. The reported 126.86 min half-time is consistent with the graph's 0.005464 value. The authored solution uses the graph parameter and rounds to 130 min. This was checked visually and numerically.
2. **Spring 9.3 photopeak accounting:** the publisher explanation treats binding energy as universally a few eV and approximates photoelectron energy by the full gamma energy. For a high-Z scintillator this is incomplete. The authored answer identifies full photon absorption including retained atomic-relaxation energy, and correctly uses the 1.022 MeV pair-production threshold.
3. **Autumn 6.1 Mars historical framing:** the publisher says thin atmosphere was previously thought unable to transmit sound. This broad historical claim was not carried into the authored answer. The physics explanation states that sound requires a medium, Mars has a thin but nonzero atmosphere supporting measurable waves, and acoustic observations probe it. Root should compare the exact original task and final official grading wording if they want a stronger historical assertion.
4. **Autumn 6.4 level:** 20 dB is the difference relative to Earth, not the absolute Martian sound level. The authored answer preserves that distinction.
5. **Autumn 7.1 radius comparison:** the printed task only explicitly says both initial velocities are perpendicular to B. A larger deuteron radius follows at equal speeds (or a thermal assumption), not from mass alone for arbitrary speeds. The authored answer gives opposite rotation and the unconditional nonrelativistic period difference, plus the expected radius result with its explicit equal-speed condition.
6. **Autumn 7.2 helix:** E parallel B accelerates axial motion. Pitch increases, unlike a constant-pitch illustrative sketch. This is explicit in the answer and pitfall.
7. **Spring 10 calorimetry:** the selected authored design uses weighed hot-water additions during the melting plateau so unknown kettle power and unknown paraffin heat capacity are not silently assumed. It does not suggest wrapping a powered kettle in insulation or altering mains leads.
8. **Spring 6.1 logarithmic rounding:** computed level is 101.99 dB (about 102 dB). The source's 100 dB is a coarse significant-figure presentation; the authored answer records both while retaining the underlying computed value.

## Revision priorities evidenced by these papers

- Data processing: model selection, showing raw points, area versus slope, daily-rate integration and correct averaging over full periods.
- Heat: COP versus efficiency, heat-flow directions, counterclockwise heat-pump cycles, mixed-phase equilibrium, controlled latent-heat experiments and error analysis.
- Mechanics: force diagrams on the chosen body, buoyancy, fuel-energy differences with the factor two, torque arms and force/speed trade-offs.
- Electricity: charge is conserved, capacitor charge/discharge pathways, voltmeter placement, RC time scale, branch versus total current and power comparisons.
- Electromagnetism: flux versus emf phase, derivative-based generator peak, measured coil frequency rather than driver frequency, charged-particle direction and evolving helix pitch.
- Waves: intensities add but dB levels do not; inverse-square assumptions and absorption limits; frequency-dependent speed and temporal dispersion.
- Modern physics: attenuation contrast, photoelectric/Compton/pair production, interpreting detector spectra, beta decay bookkeeping and two-compartment physical/biological decay.

## Verification

Schema checks pass: 22 unique tasks; all part points sum to original task points; every MCQ has a valid key and points; all concept IDs occur in the agreed taxonomy; all required Finnish/English fields are present. Independent numerical checks reproduce ice mass increase ≈0.616g, fuel excess ≈0.369L, Compton edge ≈477.65keV, nitrogen half-time ≈126.86min, crane angle ≈26.15° and cooler operation ≈14.32h.
