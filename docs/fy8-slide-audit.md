# FY8 slide audit: equations, notation and visual coverage

Reviewed 2026-11-26. Sources are the user's `FY8 luento 1-1.pptx.pptx.pdf` (128 PDF pages) and `8.pdf` (7 PDF pages). Page numbers below mean PDF page numbers, not screenshot/chapter labels. All 128 lecture pages and all 7 summary pages were rendered and reviewed on contact sheets; key formula pages were additionally inspected at full resolution. OCR was run on all 135 pages. The lecture's p41–128 contain substantial image-only content; text extraction alone would miss most nuclear physics and applications.

## Review artefacts

- `slides-ocr.json` and `slides-ocr.txt`: OCR for all 135 pages, supplementary to original extractable text. OCR equations are unreliable; formula transcription below uses visible rendered pages.
- `slides-visuals/lecture-001.png` … `lecture-128.png` and `summary-001.png` … `summary-007.png`: rendered pages.
- `slides-visuals/lecture-contact-1.jpg` … `lecture-contact-8.jpg` and `summary-contact-1.jpg`: visual inventory.
- Do not publish private course access codes or unrelated notebook decorations from original slides.

## Source hierarchy and consistent notation

Use high-school slide equations and symbols as primary. Explain using the open textbook. Correct factual/notation errors explicitly rather than reproducing them, and mark equations absent from the slides as a textbook supplement.

| Quantity | Primary slide notation | Meaning/conditions |
| --- | --- | --- |
| Photon energy | E | E=hf=hc/λ; do not confuse with effective dose E in radiation chapter |
| Frequency | f | f_0 threshold; f_max X-ray cutoff frequency |
| Wavelength | λ | λ_min X-ray short-wavelength cutoff; same Greek symbol is also decay constant in a different chapter |
| Momentum | p | p=h/λ=E/c for photons; λ=h/p for material particles |
| Work function | W_0 | Use W_0 consistently, though `8.pdf` p5 uses plain W |
| Maximum photoelectron kinetic energy | E_k^{max} | E_k^{max}=hf−W_0, for emitted electrons, hf≥W_0 |
| Voltage | U | Positive voltage magnitude; accelerating or stopping voltage according to context |
| Charge magnitude | Q=\lvert-e\rvert=e | Slides14/26 use QU; define Q>0. Avoid using a signed electron charge with positive voltage magnitude |
| Alpha kinetic energy | ½m_αv_α² | Daughter subscripts `tytär` or t on p64; define t if using compact notation |
| Reaction energy | Q | Q=Δmc²; this is energy, unlike Q charge in X-ray/photoelectric chapter |
| Activity | A | Bq=s^{-1}; distinguish activity A from mass number A in isotope labels |
| Number of radioactive parent nuclei | N | N_0 initial number; ΔN=N_loppu−N_alku<0 |
| Decay constant | λ | s^{-1} if time in seconds; constant decay probability per unit time, not a dimensionless probability |
| Half-life | T_{1/2} | Use full subscript 1/2, not e.g. T_12 |
| Attenuation coefficient | μ | inverse length; do not substitute decay λ into attenuation formula |
| Shield thickness | x | d_{1/2} half-value thickness |
| Intensity | I,I_0 | Units W/m² for energy intensity; rate ratios can follow same attenuation model with stated detector geometry |
| Absorbed dose | D | Gy=J/kg |
| Equivalent dose | H, H_T | Sv; tissue-specific H_T when required |
| Effective dose | E | Sv; E=Σ_T w_T H_T |
| Weighting factors | w_R, w_T | radiation weighting and tissue weighting respectively; nonnegative, dimensionless |

Use slide overbars for vector velocities/momenta if displaying vector conservation equations. Scalar one-dimensional versions need signs and an explicitly selected positive direction.

## Primary formula map

| Formula | Lecture PDF pages | Transcription and essential restrictions |
| --- | --- | --- |
| Intensity | 4 | I=P/A=ΔE/(AΔt). The A here is illuminated surface area; define separately from activity. W/m². |
| Photon energy | 8,11 | E=hf, f=c/λ, so E=hc/λ in vacuum. |
| Light speed | 11 | c≈2.99792×10^8 m/s in slide; implementation may use exact c=299792458 m/s and state constant accuracy. |
| Photon momentum | 11 | p=h/λ=hf/c=E/c. Massless photons have nonzero momentum, zero rest mass. |
| Electron acceleration | 14 | W=QU, ΔE_k=QU, Q=|−e|=e. For initial rest E_k=eU. |
| X-ray cutoff | 14 | hf_max=QU, f_max=QU/h, λ_min=hc/(QU). Cutoff occurs if an electron's full gained kinetic energy transfers to one photon. |
| Photoelectric energy balance | 20–23 | E_k^{max}=hf−W_0. p20 prose writes E_k without max, but highlighted card and p21 graph correctly use max. Use max to avoid implying all electrons share same energy. |
| Threshold | 22 | hf_0=W_0, f_0=W_0/h. At threshold ideal emitted electron kinetic energy tends to zero; below threshold no photoelectron is emitted. |
| Photoelectric graph | 21,23 | Graph E_k^{max} vs f: slope h, f-intercept f_0, extrapolated E_k intercept −W_0. If E-axis in eV and f in Hz, slope numerical unit eV·s; convert appropriately before reporting h in J·s. |
| Stopping voltage | 26 | QU=E_k^{max}, Q=e; combining eU=hf−W_0. U is magnitude of stopping voltage, opposite to accelerating polarity. |
| Compton photon energy | 29 | E=hf=hc/λ; scattered lower f and larger λ, electron gets recoil kinetic energy. No explicit Compton Δλ angular equation in slides. |
| de Broglie | 35–36 | λ=h/p or p=h/λ. For a slow massive particle p≈mv. E=hf is also presented in slide36, but for massive particles avoid equating its total-energy frequency to f=c/λ or assuming c=fλ for matter waves. |
| Bragg diffraction | 45–46 | 2d sinθ=nλ, n=1,2,… . θ is angle from crystal plane, not from its normal and not full scattering angle 2θ. d lattice-plane spacing. |
| Alpha decay | 50–51 | {}^{A}_{Z}X→{}^{A−4}_{Z−2}Y+{}^4_2He. Daughter may be excited and emit gamma afterward. |
| Beta minus | 53–55 | {}^A_ZX→{}^A_{Z+1}Y+{}^0_{−1}e+\barν_e. Elementary n→p+e^-+\barν_e. A constant, Z+1, N−1. |
| Beta plus | 57–58 | {}^A_ZX→{}^A_{Z−1}Y+{}^0_{+1}e+ν_e. Elementary bound p→n+e^++ν_e. A constant, Z−1, N+1. An isolated free proton cannot undergo this spontaneous decay. |
| Annihilation | 58–59 | e^-+e^+→2γ, typical two-photon annihilation. For pair initially at rest, each photon E_γ=m_ec²≈511 keV, opposite directions. With initial momentum directions/energies need not be exactly symmetric. |
| Electron capture | 59–60,69–70 | {}^A_ZX+{}^0_{−1}e→{}^A_{Z−1}Y+ν_e; elementary p+e^-→n+ν_e. A same, Z−1, N+1. Atomic vacancy produces characteristic X rays or Auger electrons. Gamma is conditional on nuclear excitation, not automatic. |
| Pair production | 62–63 | γ→e^-+e^+ shorthand; physical process needs nearby nucleus/field to conserve momentum (or other multi-body process). E_γ≥2m_ec²≈1.022 MeV, with recoil correction for finite-mass nucleus. |
| Alpha decay energy | 64 | Q=Δmc²=½m_αv_α²+½m_t v_t², and m_α\bar v_α+m_t\bar v_t=\bar0 for initially stationary parent and ground-state daughter/no simultaneous gamma; include daughter excitation/gamma if present. |
| Beta decay energy | 67–68 | Q=Δmc² shared among daughter recoil, electron/positron and (anti)neutrino. Continuous β kinetic-energy spectrum does not violate energy conservation. Atomic-mass beta-plus Q needs −2m_ec² correction. |
| Gamma level energy | 71 | E_γ≈E_i−E_f; recoil often negligible. λ=hc/E_γ. A,Z unchanged. Distinguish electronic-energy X rays and nuclear-energy gamma by origin. |
| Average activity | 75–76 | A_av=|ΔN/Δt|=−ΔN/Δt, ΔN<0 and Δt>0. Use A_av label for clarity, despite slide showing A for both forms. |
| Instant activity | 75–78 | A=λN; A=−dN/dt (latter follows derivative treatment p77). |
| Decay law | 77–78 | N=N_0 e^{−λt}, A=A_0 e^{−λt}. Single parent species, no replenishment; whole chain's combined activity need not follow one exponential. |
| Half-life | 78 | T_{1/2}=ln2/λ, hence N=N_0 2^{−t/T_{1/2}} and A=A_0 2^{−t/T_{1/2}} (power-of-two form natural equivalent, may mark derived). |
| Radioactive dating | 79 | Uses N/N_0 or activity ratio in exponential law; isolated-system and initial C14/C12 assumptions require explanation. Carbon-14 half-life given5730 a. |
| Attenuation | 82 | dI=−μI dx, I=I_0e^{−μx}; fixed-energy narrow beam in homogeneous medium, absent buildup/scatter to detector. |
| Half-value thickness | 82 | d_{1/2}=ln2/μ. x and d must use same length units; μ reciprocal unit. |
| Absorbed dose | 86,94,98 | D=E_abs/m. On94 D formula is obscured but meanings/units visible; worked heating relation D=cΔT on98. Use E_abs to avoid conflict with effective dose. |
| Equivalent dose | 94 | H=w_R D for one radiation type. General H_T=Σ_R w_R D_{T,R}. |
| Effective dose | 94–95,100 | Handwriting94 has E=Σw_T D_T, missing radiation weighting. Correct to E=Σw_T H_T, as text86 explicitly describes sum of tissue equivalent doses. |
| Dose rate | 89 | dose / elapsed time, may write \dot E=ΔE/Δt for constant-average effective dose accumulation; do not confuse ΔE with energy. |
| Reaction mass difference | 116,119–120 | Δm=(m_A+m_B)−(m_C+m_D), Q=Δmc². Negative Q needs input kinetic energy. Consistent nuclear/atomic masses mandatory. |
| Fusion reaction example | 119–120 | {}^{14}_7N+{}^4_2He→{}^{17}_8O+{}^1_1H. This particular reaction Q≈−1.19 MeV is endothermic: not every fusion of light nuclei releases energy. |
| Fission examples | 125 | {}^1_0n+{}^{235}_{92}U→{}^{141}_{56}Ba+{}^{92}_{36}Kr+3{}^1_0n; totals A236/Z92. Alternative Xe/Sr branch also shown. Approximately200MeV per U235 fission is an illustrative typical energy, branch-dependent. |

## Full slide coverage inventory

| Lecture pages | Content to retain conceptually; principal diagrams |
| --- | --- |
| 1–7 | Spectra, intensity vs wavelength/frequency, continuous vs line; emission vs absorption bands; heated low-pressure gas and light-through-gas apparatus. Redraw own spectral lines/axes and show absorption matched to allowed transitions. |
| 8–11 | Quantization, Planck h, photons, energy and momentum, eV conversions, step vs continuous analogy. Analogy schematic, not literal spatial staircases for quantum states. |
| 12–14 | X-ray tube, cathode/anode/accelerating voltage; bremsstrahlung continuum + characteristic peaks; same target two U curves with moving short-wavelength cutoff but fixed characteristic-line positions. |
| 15–27 | Photoelectric effect, work function, thresholds, E_k^{max}–f parallel lines for metals, stopping-current vs voltage curves at same f and different intensities, solar-cell absorption. |
| 28–29 | Compton apparatus/scattering sketch, outgoing photon lower energy and longer wavelength, electron recoil. |
| 30–41 | Light/electron double slit with sparse to built-up detections, electron diffraction, deBroglie relation, Davisson–Germer lattice apparatus, wave/particle models and complementary scope. |
| 42–46,48 | Optical/electron/AFM/STM microscopy; atomic/smaller resolution vs wavelength; X-ray crystallography; high-energy scattering; characteristic inner-shell transitions Kα/Kβ; Bragg ray/path-difference diagram; STM current and height scan modes. |
| 47,49 | Unstable/stable nuclides; parent/daughter nuclei; quantum tunneling through alpha Coulomb barrier; spontaneous randomness. Radioactivity can retain same element for gamma—isotope/element distinction required. |
| 50–51 | Alpha nuclear equation, N–Z chart downward-left ΔN−2,ΔZ−2, helium nucleus two protons/two neutrons, short range and ionization. |
| 52–56 | β− conversion, electrons are created (not pre-existing in nucleus), antineutrino, daughter excitation/gamma, N–Z upward-left ΔZ+1,ΔN−1. |
| 57–58 | β+ conversion, positron and neutrino, N–Z down-right ΔZ−1,ΔN+1, free proton energy condition, annihilation. |
| 59–60 | e capture, vacancies and characteristic radiation; annihilation arrows and photons. |
| 61–63 | Photon interactions: photoelectric, Compton, pair production dominance depends E and material Z. Illustrative dominance chart should not present universal boundaries. Pair production nucleus recoil; penetration vs Z/thickness. |
| 64–66 | Alpha Q/recoil, discrete alpha spectral lines and branching decay scheme (Ra226/Rn222 p65–66). Source95%/5% proportions illustrative; diagram Q and alpha kinetic energy are not numerically identical because recoil. |
| 67–72 | Beta energy sharing/continuous spectrum, electron-capture/neutrino, gamma discrete levels and unchanged A/Z; one daughter may have multiple gamma lines. |
| 73–74 | Decay series, nuclide chart, multiple alpha and beta steps, possible spontaneous fission, chain ends in stable nuclide. |
| 75–78 | Activity and probability, sample size, exponential decay, log/half-life law and plots. |
| 79 | Radiocarbon dating, atmospheric production and living exchange, ratio after death, assumptions. |
| 80–83 | α/β/γ/neutron ionization and shielding, photons attenuation law and half-value thickness; distinguish reducing intensity from changing individual transmitted photon energy. |
| 84 | Handworked half-value-layer/attenuation example; no independent concept omitted. |
| 85–89 | External/internal exposures, absorbed/equivalent/effective dose, radon and background, rate, diagnostic exposure. Avoid old/current population-dose statistics as fixed universal constants. |
| 90–103 | Handwritten and model-answer revision, radiation sources, effective-dose worked calculations, attenuation, decay-chain equation, radon atoms per volume. No new independent practice tasks needed. |
| 104–107 | Medical radiography/CT: detector intensity, attenuation contrast, bone/soft tissue/metal, many-angle reconstruction. |
| 108–109 | MRI: nuclear spin magnetic resonance, strong static field plus radiofrequency pulse, relaxation/localization, no ionizing radiation. Slides use simplified single-proton alignment language. |
| 110–112 | Radiotherapy, external photon/electron beams vs brachytherapy, proton depth-energy deposition/Bragg peak, BNCT neutron capture {}^{10}B+n→{}^7Li+α(+γ), short charged-particle ranges. |
| 113–115 | Radiopharmaceutical tracers, gamma camera/collimator, SPECT, PET coincidence of two nearly opposite511keV photons, functional imaging. |
| 116–120 | Spontaneous vs induced nuclear reactions, reaction-energy sign, fusion Coulomb barrier and tunneling, binding-energy/nucleon curve, consistent mass balances. |
| 121–124 | Stellar fusion-shell illustration, Sun4p→He net accounting and mass-energy power examples. Full cosmology absent from slides; book supplies it. |
| 125–127 | Fission fragment spectrum, neutron chain, controlled criticality, control rods vs moderators vs coolant, BWR/PWR heat cycles, breeder principle. |
| 128 | Tokamak/ITER confinement schematic, toroidal/poloidal fields, plasma; all project timeline/performance claims need current official verification or omission. |

### `8.pdf` inventory

1. atom→nucleus→proton/neutron→quark scales, correct proton uud and neutron udd should be defined using textbook.
2. EM wave transverse field model and c=fλ; free vacuum plane wave E/B perpendicular to each other and propagation.
3. Stationary/moving charge electric/magnetic fields; frame-dependent statement. Uniform motion not synonymous with radiation; acceleration is radiative condition.
4. Continuous/emission/absorption visible spectra with line positions aligned.
5. Photoelectric energy balance, plain W in English summary; harmonize with primary W_0.
6. Threshold three regimes; correct error below threshold (see cautions).
7. Blank page; no content omitted.

## Corrections and pedagogical cautions

1. **Photoelectric lower threshold:** summary6 says "Below f0 no electrons emitted (E_k^{max}=0)." No emitted photoelectron has a kinetic energy to assign. At exact ideal threshold kinetic energy tends to0; below it emission does not occur. Do not draw a fake observed E_k=0 branch below f0. A dashed extrapolated fit can have negative intercept but negative electron kinetic energy is never measured.
2. **Max vs all photoelectrons:** use E_k^{max}; real electron energies form a distribution. Intensity at fixed frequency primarily affects count/current in one-photon regime, not E_k^{max}; detector and saturation conditions matter.
3. **Compton:** for exactly forward scattering, wavelength shift0; for nonzero scattering on initially stationary free electron, outgoing wavelength larger. A material can also show unshifted coherent-scattering component.
4. **Source photoelectric note17 mixes atomic ionization and metallic work function.** No obligatory photon from a metal vacancy after photoemission. Explain metallic surface work function separately from atomic binding-energy relaxation.
5. **X-ray continuum:** p12's "continuous and flat/not material dependent" is oversimplified. It is continuous, not flat. The cutoff λ_min depends on accelerating U, while continuum shape/intensity depend on target and apparatus; target-specific peaks stay at fixed λ when U changes sufficiently above excitation threshold.
6. **Spectra language:** emission spectrum need not be a line spectrum universally—hot dense matter emits broad/continuous spectra. The line-emission statement applies to isolated low-pressure atoms. Absorption line strength depends population/conditions; spectra vs frequency and wavelength require different spectral-density scaling.
7. **deBroglie matter waves:** c=fλ applies electromagnetic vacuum waves, not matter-wave propagation. Use λ=h/p; p≈mv only nonrelativistically, electron acceleration λ≈h/√(2m_e eU) with the same restriction.
8. **Double slit:** individual localized clicks accumulate statistically to an interference distribution. No literal split little classical particle, no observer-consciousness mechanism, no signal faster than light.
9. **Radioactivity element change:** p47 says every decay changes to another element. Gamma changes nuclear state with same A,Z; alpha/beta/EC can change element.
10. **EC:** slides60/69 imply gamma always accompanies capture. Gamma only if daughter excited. Atomic vacancy releases X rays and/or Auger electrons; daughter recoil/neutrino conserve energy.
11. **Nuclide axes:** primary chart uses horizontal neutron N and vertical proton Z; arrows alpha down-left, β− up-left, β+ and EC down-right, γ same coordinate. Do not silently switch axes.
12. **Alpha Q:** Q for transition to excited daughter includes excitation; E_α<Q because recoil. Branch gamma comes from nuclear level difference, not directly the electron shell.
13. **Nuclear vs atomic masses:** electron masses cancel for many alpha/β− reactions with neutral atomic mass tables; positron decay atomic-mass Q includes −2m_e c². Do not blindly use Δm parent−daughter for all reactions. Nuclear mass approximately atom mass−Z m_e, neglecting electronic binding appropriately.
14. **Attenuation:** exponential formula is narrow monoenergetic primary beam in fixed material; μ depends energy and material, scatter buildup can change measured intensity. Half-value thickness reduces intensity by half, not individual photon energy.
15. **Neutron shielding:** neutral neutrons ionize indirectly through nuclear interactions/recoil, can activate material; hydrogenous moderating material plus neutron-absorbing material, not automatically high-Z lead.
16. **Dose symbols:** handwritten94 effective-dose formula omits radiation weighting. Correct E=Σw_T H_T. Factors are protection conventions depending radiation type/energy/tissue, not literal prediction of individual health outcome; no personal medical advice needed.
17. **Dose graph/activity:** Bq is decays/s, Gy absorbed J/kg, Sv weighted dose—none interchangeable. Detector count rate is not directly total activity without geometry/efficiency/background corrections.
18. **Radon:** distinguish gas and short-lived deposited decay products in lung; avoid copying old absolute background-dose percentages without current authoritative verification.
19. **Radiation therapy photon nomenclature:** source110 calls photons from electron-target bremsstrahlung gamma; technically these are high-energy X rays by origin. Use photon beam / high-energy X rays. Nuclear gamma photons have nuclear origin, regardless overlapping energies.
20. **MRI signal:** MRI detects induction from collective precessing magnetization, not just counting spontaneously emitted individual radio photons. Use the level model to explain resonance, then qualify it as simplified.
21. **Fusion:** light nuclei becoming more bound is a useful trend, not every specific light fusion energetically favorable. Source119's N14+alpha→O17+p is explicitly endothermic. It is not a good universal positive-fusion example.
22. **Fission criticality:** k_eff=1 sustained critical, <1 subcritical, >1 supercritical if defined as book supplement. Critical mass depends geometry, moderation, enrichment and reflectors. No claim every neutron must hit another nucleus. Fission fragment kinetic energy dominates heat, not moderator slowdown alone.
23. **Breeder claims:** p127's percentages/waste-reduction ratios are design-specific and should not be generalized. Retain neutron-capture breeding idea without unsupported numerical guarantees.
24. **ITER:** p128 "10× what system consumes" confuses fusion power/plasma heating gain with whole-facility electric efficiency. Q_plasma=P_fusion/P_heating is not electrical net gain. Avoid schedule/milestone predictions unless separately verified from ITER official sources.
25. **Photos/images copyright:** slides include commercial high-school textbook screenshots, external photos and unrelated decorations. For a public website redraw scientific diagrams and create original illustrated equipment, or use independently verified licensed photos. Do not republish slide screenshots as if covered by open-textbook CC licence.

## Equations needing a clearly marked textbook supplement

Slides do not show an explicit blackbody spectral law/Wien/Stefan–Boltzmann formula; full Compton angular wavelength-shift law; Bohr hydrogen energy/radius/Rydberg relations; modern quantum model mathematical notation; Heisenberg inequality; standard-model charge table; nuclear binding-energy definition from separate nucleon masses; exact u→MeV conversion; cosmology redshift/Hubble/expansion relations. Use textbook section scope to decide which belong in core and which should be enrichment. Do not claim these equations came from slides.

The following simple derived forms are consistent with slide equations but should be labelled as derived when first introduced: λ_0=hc/W_0; photoelectric U=(h/e)f−W_0/e; nonrelativistic λ=h/√(2m_e eU); A/A_0=N/N_0=2^{-t/T_{1/2}}; x=d_{1/2}log_2(I_0/I); alpha recoil partition E_α=Q m_t/(m_t+m_α), E_t=Q m_α/(m_t+m_α); dose heating D=cΔT.

## Priority visual set to redraw for the website

1. Continuous/emission/absorption spectra sharing calibrated λ scale and hydrogen transition arrows.
2. Blackbody spectra with correct wavelength-density peaks (book-based addition).
3. Photoelectric apparatus and E_k^{max}–f graph; stopping-current curves and threshold labels.
4. X-ray tube and same-target two-voltage spectrum/cutoffs with fixed characteristic peaks.
5. Compton momentum/scattering geometry; photon energy/color is schematic.
6. Double-slit equipment with accumulated point detections and interference distribution (clearly synthetic visualization).
7. Crystal planes, θ,d and path difference2d sinθ, match Bragg relation.
8. Atom/nucleus/nucleon/quark scale scene and modern probability cloud; actual sizes not to scale.
9. Hydrogen/nuclear energy-level diagrams kept distinct, emission/absorption arrows.
10. STM tip/surface current/height map; wavefunction barrier/tunneling diagram as quantum model.
11. N–Z decay chart and alpha/β−/β+/EC/gamma conservation labels.
12. Alpha discrete lines vs β continuous energy distribution; neutrino missing-energy accounting.
13. Exponential N/N0 or A/A0 vs t/T1/2, half-life marked; activity vs counts correction.
14. Photon attenuation vs x/d1/2 and cartoon shielding (α/β/γ/neutrons), caution about energy/material.
15. Dose chain E_abs→D→H_T→E; Gy/Sv/Bq units separated.
16. X-ray projection/CT angles vs MRI coil/field vs PET opposite photons: show different information/ionization.
17. Binding-energy/nucleon vs mass-number curve, fusion/fission arrows towards higher binding; note iron/nickel region.
18. Fission chain, fuel/moderator/control rods/coolant, BWR/PWR heat-flow illustration.
19. Tokamak confinement scene, plasma-heating gain distinguished from electrical output.
20. Stellar fusion shells and cosmic timeline/redshift evidence from book as supplements.

## Authored formula catalogue review (initial version)

Reviewed current `tools/build_fy8.py` formula calls without importing/executing the module. All mathematical forms and scientific conditions are sound after fixing the Compton Python raw-string apostrophe. Required source/provenance corrections:

| Card ID | Correct source / change |
| --- | --- |
| bragg | SLIDES45–46 |
| nucleus | BOOK49,52; A=Z+N and Ze are derived from definitions; not SLIDES49–53 explicitly |
| quarks | BOOK31–32; particle diagram31 and exercise32 explicitly contain charges/composition; not SLIDES50–53 |
| rest | BOOK51–53, extension true; not SLIDES71–74 |
| binding | BOOK54–56, extension true; not SLIDES71–74 |
| alpha | SLIDES50–51 |
| beta | SLIDES53–58 |
| annihilation | SLIDES58–59,115 |
| gamma | SLIDES71 |
| q | SLIDES64,67,116,119 |
| dose-rate | SLIDES89,98 definition and illustration;95–97 handwriting additionally relevant |
| ev | SLIDES8,14; conversion constant8, acceleration14 |
| electron-wave | Explicit λ=h/√(2m_e eU) is derived from slide14 acceleration +35–36 deBroglie. BOOK20–22 supplies λ=h/(mv), not that explicit derived expression. Mark derivation clearly. |
| redshift | Neither exact z equation nor scale factor equation is explicitly in book89–91 or slides. Label original mathematical enrichment with book89–91 conceptual background; avoid claiming it is a book equation. |
| transition | SLIDES5–7,13 implicitly support level transitions; add71 for explicit energy-gap/gamma relation. |

Other formula source pages are appropriate. Keep photon/Compton momentum provenance distinct if combined card has only BOOK source: momentum appears SLIDES11, angular shift BOOK17. Source labels should state which component is the textbook supplement.

## Final generated FY8 review (38 lessons, 40 formula cards)

Reviewed the generated `dist/fy8.json` after source-reference corrections. All40 used formula cards have appropriate sources, local symbol definitions and explicit conditions. Textbook extensions are correctly flagged; accelerated-electron wavelength and redshift formulas are explained as derivation/enrichment. Beta-minus uses electron antineutrino, beta-plus/electron capture electron neutrino. Nuclear/atomic mass conventions, dose-weighting correction, Higgs mass distinction, reactor criticality, shutdown heat and plasma-vs-electrical fusion gain are explained accurately.

Independent numerical recalculation:

- 560→492 Bq over1h: λ=3.596057423×10⁻⁵s⁻¹; T₁/₂=19275.1978s.
- Carbon14 example with5700-year half-life: A=0.14872177Bq.
- Reactor190MeV/fission,1600MWe,η=.37: U235 fissioned=4.790337kg/day.
- Alpha8.54MeV withmα4.0015u,mt208.9822u: Eα8.37955199MeV; recoil≈.160448MeV.
- Fe56 .528460u mass defect:492.26049MeV;8.79037MeV/nucleon.
- Quark charges, elementary particle reactions, the dose worked example and PET coincidence explanation are consistent.

Needed dimensional correction: gamma conversion step `Eγ=0.97×10⁶e J` should instead read `Eγ=0.97MeV≈1.554×10⁻¹³J` (the elementary charge e has unitsC, not a dimensionless joule-conversion factor).

Remaining substantive slide coverage to include in existing lessons: radon gas/daughter inhalation mechanism (slides87/103); explicit primary alpha energy and momentum equations (slide64); one balanced fission reaction (slide125). Smaller additional points: STM constant-current vs constant-height modes (slide48), and neutron-capture breeding principle (slide127) without source-specific numerical waste promises. These were sent to the owner for implementation.

## Resolved in this release

The final course includes the coverage additions identified in the review: light-years, Paschen series, Bohr standing waves, balanced stellar reactions, explicit alpha energy/momentum and fission equations, STM scanning modes, breeding and radon daughter interactions. Gamma conversion has correct energy dimensions. JSON generation, strict bilingual TeX and source-role checks pass. No practice task bank was added.
