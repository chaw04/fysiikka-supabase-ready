# FY4 textbook coverage audit

Source reviewed: `FY4 OPPIKIRJATEKSTI 2021.pdf`, 62 PDF pages. The PDF identifies Tapio Salminen as the author and states that it was updated in October 2026 despite its filename. PDF page numbers match printed page numbers for the explanatory material.

This is a research checklist for the website implementation, not student exercises. The user explicitly requested no FY4 student practice questions yet. Explanation and figure ideas below are paraphrased. Equation notation must be checked against the user's high-school slides before publication; textbook symbols shown here identify the mathematical idea rather than prescribe website notation.

## Review scope and complete chapter inventory

- [x] Front matter, contents, introduction, licensing: pp. 1–5.
- [x] §0.1 Vector addition: pp. 7–9.
- [x] §1.1.1 Uniform motion: p. 11.
- [x] §1.1.2 Average velocity: pp. 12–13.
- [x] §1.1.3 Instantaneous velocity: p. 13.
- [x] §1.1.4 Position/displacement from velocity graphs: pp. 13–15.
- [x] §1.1.5 Constant acceleration: pp. 15–16.
- [x] §1.1.6 Instantaneous acceleration and velocity change from acceleration graphs: pp. 16–17.
- [x] §1.2 Introduction to force: pp. 19–20.
- [x] §1.2.1 Newton I: p. 20.
- [x] §1.2.2 Newton II: pp. 20–22.
- [x] §1.2.3 Newton III: pp. 22–23.
- [x] §1.2.4 Force addition/components and equilibrium: pp. 23–27.
- [x] §1.3.1 Friction, static/kinetic, direction and inclined plane: pp. 29–34.
- [x] §1.3.2 Fluid drag and terminal speed: pp. 34–36.
- [x] §1.3.3 Buoyancy and hydrostatic pressure: pp. 37–39.
- [x] §2 conservation-law introduction and mechanical energy: pp. 41–42.
- [x] §2.1.1 Kinetic energy, work and work–energy: pp. 42–44.
- [x] §2.1.2 Gravitational potential energy and its zero level: pp. 44–46.
- [x] §2.2 Mechanical-energy conservation, conservative/nonconservative forces: pp. 46–48.
- [x] §2.3 Impulse, momentum and impulse principle: pp. 49–51.
- [x] §2.4 Momentum conservation: pp. 51–52.
- [x] §2.4.1 Elastic/inelastic collisions, recoil and breakup: pp. 53–57.
- [x] End matter/index pp. 59–62 checked for missing concepts; no additional independent theory chapter.

The following regions contain exercises or exercise answers and should not be imported as a practice section: pp. 17–19 (after §1.1.6), pp. 27–29 (after the hanging-picture example), pp. 39–40 (after buoyancy), pp. 48–49 (before §2.3), pp. 57–58 (after breakup), pp. 59–60 (answers). Page 6, page 10 and page 61 have no substantive explanatory content. Explanations continuing onto exercise-start pages are included in the ranges above.

## Detailed source-to-content checklist

| Textbook section and pages | Essential explanation | Conditions/interpretation to make explicit | Important visual |
|---|---|---|---|
| §0.1, pp. 7–9: vectors | Scalar versus vector; a vector has magnitude and direction; velocity and force are vectors; vectors in 2D coordinates; tip-to-tail addition; resultant; components and resultant as equivalent descriptions. | Vector magnitude is nonnegative; components are signed. Choose axes and state the positive directions. Adding magnitudes is only valid for collinear/special cases. | Vector arrows on coordinate axes; tip-to-tail addition with resultant; perpendicular-vector right triangle. |
| §0.1, p. 8: collinear/perpendicular vectors | Same-direction vectors add; opposite directions subtract with direction interpreted separately; perpendicular resultant uses Pythagoras; angle from trigonometry. | Taking a tangent inverse alone can lose the quadrant; determine the actual direction from signs/the diagram. Never apply Pythagoras to arbitrary-angle vectors directly. | Three small cases: same direction, opposite directions, perpendicular. |
| §0.1, pp. 8–9: components | Resolve an oblique vector into perpendicular components with sine/cosine; add corresponding signed components, then recover magnitude/direction. | Which function is sine/cosine depends on the angle reference. Components are not additional physical vectors/forces acting independently. Rotating the coordinate system does not change the vector. | Oblique arrow with dashed projections and a clearly marked reference angle. |
| §1.1.1, p. 11: uniform motion | Position versus time; initial position; constant velocity; linear position graph; slope equals signed velocity; negative velocity indicates motion along the negative axis. | Distinguish speed from signed one-dimensional velocity. A steeper absolute slope means greater speed. A stationary body has a horizontal position graph. | Two straight position–time graphs with opposite slopes and labelled intercepts. |
| §1.1.2, pp. 12–13: average velocity | Displacement over elapsed time; secant slope between two points of a curved position graph. | Average velocity is not generally the arithmetic mean of two arbitrary speeds; state interval endpoints. Use displacement, not path length. | Curved position graph, endpoints and secant; horizontal/vertical changes labelled. |
| §1.1.3, p. 13: instantaneous velocity | Tangent slope of the position graph; the limiting idea behind a local rate; magnitude of slope gives speed. | Velocity may vanish at a turning point while acceleration remains nonzero. Tangent slope is different from the line joining a point to the origin. Derivative notation is optional enrichment rather than required calculus. | Same position curve showing a tangent at a selected instant. |
| §1.1.4, pp. 13–15: velocity area | Area under a velocity–time graph gives displacement; add initial position to get final position. Signed areas cancel in displacement; absolute areas add for total distance. Average speed is path length divided by elapsed time. | Axis labels and units are indispensable; area dimensions are metres. The ordinary integral of signed velocity gives displacement, not automatically distance. A return to the initial position can mean zero displacement with a nonzero travelled distance. | A velocity graph crossing zero, positive/negative areas in different colours; separate displacement and distance readouts. |
| §1.1.5, pp. 15–16: constant acceleration | Acceleration is rate of change of velocity; a constant acceleration produces a straight velocity graph and a quadratic position graph; initial position/velocity must be retained. | The constant-acceleration formulas require constant acceleration over the modelled interval. “Acceleration” includes slowing and direction changes; negative acceleration is not synonymous with slowing. | Matched position–time parabola, velocity–time line and acceleration–time horizontal line. |
| §1.1.6, pp. 16–17: changing acceleration | Tangent slope of velocity gives instantaneous acceleration; signed area under acceleration gives change in velocity; add initial velocity; slope/area provide inverse ways of moving between graphs. | Area under acceleration is a change, not the final velocity unless the initial velocity is zero. Use signed areas. For one-dimensional motion, speed increases when velocity and acceleration have the same sign, decreases when opposite. | Three-graph relationship diagram; acceleration graph with signed areas and initial/final velocity. |
| §1.2 introduction, pp. 19–20: interaction and force | Forces quantify interactions between bodies; motion changes because of net force. Identify the body being analysed. | Do not confuse the direction of velocity with the direction of net force or acceleration. A force diagram alone does not determine the existing velocity. | Scene plus isolated-body free-body diagram, with each interacting source named. |
| §1.2.1, p. 20: Newton I | Zero resultant force means constant velocity, including rest; constant-velocity pushing can involve several nonzero forces that balance. | Use the net-force statement, not an assumption that there are no individual forces. Momentary rest alone does not establish equilibrium. Reference frame must be inertial or a good approximation. | Rest and constant-velocity cases with the same balanced force arrows. |
| §1.2.2, pp. 20–22: Newton II/inertia | Mass measures resistance to changes of velocity; acceleration is in the direction of the resultant; for the same force, a larger mass has smaller acceleration; SI newton expressed as kg·m/s²; sum forces first. | Use net external force for the selected body/system; the usual form assumes constant mass. Apply separately to coordinate directions. Constant force at constant mass produces constant acceleration, linking back to kinematics. | Same net force on two different masses; force sum leading to an acceleration arrow. |
| §1.2.3, pp. 22–23: Newton III | One interaction produces equal-and-opposite forces on two different bodies; Earth and a falling object exert equal forces, but have very different accelerations because their masses differ. | Third-law pairs act on different bodies and must not be cancelled within one body's force diagram. Weight and the surface's normal force on the same object are not a third-law pair. Near-Earth `mg` already contains the Earth's influence through g. | Two-body interaction diagram with separate force arrows on each body; two separate free-body diagrams. |
| §1.2.4, pp. 23–27: resultant/components/equilibrium | Add forces as vectors; decompose oblique forces; resultant magnitude/direction; equilibrium requires a zero sum in each direction; symmetric tension components support a load. | Show either original forces or their component replacement, not both as independent forces. Tension depends on geometry; horizontal components may cancel while vertical ones add. State that an ideal light string has the same tension along a continuous segment. | Tension-supported picture with two distinct string forces; side-by-side original force and component diagrams. |
| §1.3.1, pp. 29–31: friction | Dry-contact friction depends on the contacting material pair and normal force; static friction adjusts to the demand up to a maximum; motion starts beyond that threshold; kinetic friction is approximately constant for a simple model and is usually smaller than limiting static friction. | The equality `μN` is not the actual static friction at every instant: use a bound. A coefficient of friction is nonnegative. Normal force need not equal weight. For kinetic friction, direction opposes relative slipping at the contact. | Static-friction ramp up to a maximum, transition to kinetic friction; labels distinguish actual friction from limiting value. |
| §1.3.1, pp. 31–32: friction direction | A stationary object can remain stationary under a subthreshold applied force; an already sliding object responds differently. Driven wheels can receive forward static friction, braking wheels backward friction. | Friction does not universally point opposite the centre-of-mass motion. Ideal rolling without slipping uses static contact friction. Do not claim that static friction must always dissipate mechanical energy at a no-slip contact. | Two wheel sketches for driving/braking, with contact tendency and road-force directions. |
| §1.3.1, pp. 32–34: inclined plane | Choose axes parallel and perpendicular to the plane; resolve weight; normal force balances the perpendicular weight component in the simple no-perpendicular-acceleration case; combine downslope gravity and friction; link resulting constant acceleration to motion. | Which way friction points depends on slipping/tendency, so it can reverse if the block moves uphill. The common normal-force expression requires no other perpendicular forces and no perpendicular acceleration. Constant-acceleration solution also assumes a constant slope and coefficient. | Inclined block with true vertical weight, normal perpendicular to surface, friction along surface; separate weight-component triangle. |
| §1.3.2, pp. 34–36: fluid drag | Drag acts against motion relative to the fluid; effects of fluid density, projected frontal area, shape/drag coefficient and speed; quadratic model in its applicable regime; streamlining; experimental nature of the model. | Use relative speed if fluid moves. Drag coefficients need not remain constant in all flows; the quadratic law is a model, not a universal law at every speed. A body initially accelerates, then drag grows. | Parachutist/cyclist illustrative scene; frontal-area cue; quadratic drag-versus-speed curve. |
| §1.3.2, p. 36: terminal speed | At terminal speed, drag and weight (plus buoyancy if appreciable) balance, so acceleration is zero although velocity is nonzero; parachute opening increases area and reduces the eventual terminal speed. | A newly opened parachute does not set the new terminal speed instantaneously; it first causes a deceleration. State when buoyancy is neglected. | Successive falling-body force diagrams; speed approaching a horizontal asymptote; paired closed/open parachute scenes. |
| §1.3.3, pp. 37–38: buoyancy | Archimedes' principle: buoyancy equals weight of displaced fluid; a submerged body feels lighter because the required supporting/tension force decreases, not because gravity or mass disappears; float/sink/neutral cases. | Density is the fluid's density; volume is the displaced/submerged volume, not always the object's total volume. Buoyancy applies in gases as well as liquids. Floating equilibrium requires buoyancy equal to weight. Avoid the textbook's ambiguous use of `N` for both normal and buoyancy; follow the slides. | Fully submerged stone supported by a string/hand; partially submerged boat/block; three force-balance states. |
| §1.3.3, pp. 38–39: pressure origin of buoyancy | Fluid pressure increases with depth; a body's lower surface receives a larger upward pressure force than the downward pressure force on its upper surface; side forces cancel in a symmetric simple case; pressure difference recovers the displaced-volume law. | Ambient pressure cancels in the force difference if equal on both relevant surfaces. Depth independence of fully submerged-body buoyancy assumes an approximately incompressible fluid of uniform density. A finger inserted without touching the vessel increases a scale reading via the reaction to buoyancy. | Submerged cylinder with pressure arrows increasing with depth and a distinct net buoyancy arrow. |
| §2 and §2.1, pp. 41–42: total versus mechanical energy | Energy can transfer between systems and transform among kinetic, potential and internal forms; total energy conservation requires tracking the full chosen system and transfers; mechanical energy is kinetic plus potential. | A subsystem's energy can change through transfer. Mechanical energy is not generally conserved; absence of a visible temperature rise is not alone a full conservation criterion. State the system boundary. | Energy-flow/balance diagram with kinetic, potential and internal stores; mechanical versus total-energy bars. |
| §2.1.1, pp. 42–44: work and kinetic energy | Work transfers energy via a force acting through displacement; parallel constant-force work; variable-force work as an area under a force–displacement graph; work–energy connection; kinetic energy depends linearly on mass and quadratically on speed; unit joule. | For arbitrary angle, only the displacement-parallel component contributes. The net work on a constant-mass point body equals the change in kinetic energy; distinguish this from individual-force work and from other energy changes. Negative work reduces kinetic energy. | Shaded signed area under F-versus-position/displacement; force and displacement arrows; energy-versus-speed curve. |
| §2.1.1, pp. 43–44: experimental inference | The fall experiment links gravitational work and kinetic energy; plotting height against squared speed linearizes the relationship; slope determines a proportionality constant; data, fitted model and theoretical coefficient are distinct. | Experimental values need not exactly reproduce one-half from a single dataset; uncertainties and repetitions matter. Axes and slope units should be shown. Do not present illustrative/synthetic data as actual measurements. | Labelled measured-data scatter and fitted line for h versus v², or explicitly labelled ideal illustrative relation. |
| §2.1.2, pp. 44–46: potential energy | Potential energy belongs to an interaction; near Earth's surface gravity has approximately constant strength, giving a height-difference dependence; an arbitrary zero reference is chosen for convenience; negative potential energy can occur relative to that chosen zero. | Observable energy differences do not depend on the zero. `mgh` is not the correct global model for arbitrary distances from Earth. The book mentions spring potential conceptually but leaves detailed spring energy for later material. | Same heights with two different zero levels and identical energy difference; Earth–object system schematic. |
| §2.2, pp. 46–47: mechanical-energy conservation | Interchange of kinetic and gravitational potential energy; compare initial/final states; for an ideal pendulum, lowest height gives greatest speed; height difference from pendulum geometry. | Mechanical energy is constant when no nonconservative work changes it for the defined system; normal/tension forces may do zero work in a constrained ideal example. Do not imply the pendulum's circular dynamics are the FY4 core: use it to illustrate energy. | Pendulum or track scene with matched energy bars at high/low points. |
| §2.2, pp. 47–48: dissipation and nonconservative work | Friction converts mechanical energy to internal energy; conservative versus nonconservative force distinction; account for nonconservative work in the mechanical-energy balance; total energy remains conserved. | Define the sign convention: energy-removing work is negative. Total energy is not “lost.” A stronger scientific definition of conservative work is path independence/zero closed-path work. Do not define it solely as “a force that preserves mechanical energy” independent of system boundaries. | Frictional descent with decreasing mechanical energy and increasing internal-energy bar; signed work balance. |
| §2.3, pp. 49–50: impulse | Impulse is accumulated force over time; constant/average force times duration; variable-force impulse as signed area under force–time graph; vector nature; equivalent impulse can come from short strong or long weak interactions. | Use net external force for impulse–momentum of a selected body. A plot of force against displacement gives work; force against time gives impulse. Duration and mean force must refer to the same interaction interval. | Two different force pulses with equal area; force–time and force–displacement axes compared explicitly. |
| §2.3, pp. 50–51: momentum and impulse principle | Momentum equals mass times velocity, points along velocity; impulse equals momentum change; SI units kg·m/s and N·s are equivalent; reversals require signed velocities; energy depends on speed squared so speed-preserving reversal can change momentum without changing kinetic energy. | A rebound is not a small change obtained by subtracting two positive speeds: choose a positive direction first. For constant mass, momentum change equals mass times velocity change. The relation between kinetic energy and momentum magnitude is useful but does not make kinetic energy a vector. | Before/after velocity and momentum arrows for a rebound; Δp vector arrow. |
| §2.4, pp. 51–52: system momentum | The momentum of an isolated system remains constant; internal forces exchange momentum, but cancel in the total; sum all bodies' momenta, and conserve each coordinate component separately. | The external-impulse condition is essential. Zero external impulse during a short collision may justify an approximation even when external forces exist. Individual momenta can change. Total momentum can be zero with nonzero individual kinetic energies. | Two-body system boundary; opposite internal-force arrows; total momentum vector before/after. |
| §2.4.1, pp. 53–54: collisions | Elastic versus inelastic versus perfectly inelastic collisions; total momentum can conserve in all of them for an isolated system; elastic kinetic energy conserves, inelastic kinetic energy converts to other forms; perfectly inelastic bodies share a final velocity. | Elastic bodies can deform temporarily and recover; “no deformation at any time” is false. Sticking is a special perfectly inelastic case, not all inelastic collisions. Total energy always needs full accounting; kinetic energy alone is not always conserved. | Before/after carts for three collision types; conserved momentum bars and changing kinetic/internal-energy bars. |
| §2.4.1, pp. 55–56: 2D example | Resolve initial momenta into components; conserve horizontal/vertical components independently; if pieces stick or split, update each final mass correctly. | The book explicitly labels the asteroid calculation outside the core syllabus. It can be optional enrichment, not essential assessed FY4 content. No need to reproduce the original numeric exercise. | Optional 2D collision/breakup vector sketch; no decorative pseudo-accurate orbit simulation. |
| §2.4.1, pp. 56–57: recoil/breakup | An initially stationary system splitting into two bodies yields equal-and-opposite momenta; lighter product has the larger speed and (for the same momentum magnitude) greater kinetic energy; compare inverse-mass dependence. | Initial rest/zero total momentum is required for the simple equal-and-opposite result; in breakup, kinetic energy may increase at the expense of an internal store. Total energy still conserves. | Two carts driven apart by an internal spring, arrows and energy-store transformation. |

## Recommended explanatory lesson boundaries

These 18–20 units would cover the textbook without making each page unwieldy. Existing UI structure may combine or split them, but the coverage should remain:

1. Vectors, components and coordinate choices.
2. Position, displacement, distance and uniform motion.
3. Average and instantaneous velocity; position graphs.
4. Acceleration, signs and constant-acceleration models.
5. Graph slopes, areas and experimental motion modelling.
6. Interactions, free-body diagrams and inertia/Newton I.
7. Newton II and coordinate equations.
8. Newton III and interaction pairs.
9. Force components, tension and equilibrium.
10. Weight, normal force and inclined planes.
11. Static and kinetic friction; braking/driving direction.
12. Drag and terminal speed.
13. Buoyancy, floating and hydrostatic pressure.
14. Work and kinetic energy.
15. Gravitational potential energy and reference levels.
16. Mechanical energy, energy transfer and dissipation.
17. Impulse and momentum.
18. Momentum conservation, collisions and recoil.
19. Optional separately labelled enrichment: 2D momentum/breakup.
20. Optional slide-led additions such as free fall/vertical throw, gravity, spring force/energy or power if actually present in the user's slides. The textbook mentions or exercises some of these but does not develop all of them as independent core theory sections.

## Complete important-figure checklist

The source captions below identify places to check. Redrawing is preferable to embedding low-resolution screenshots; bilingual labels and meaningful alt text are needed.

| Source pages | Source figure or visual idea | Website treatment |
|---|---|---|
| 7–9 | Scalar/vector directions, vector sum, three angle cases, decomposition | Original arrows with explicit axes, angles and resultants. |
| 11–12 | Uniform-motion position plots, differing slopes/intercepts | Interactive or static correctly scaled x–t plots with units. |
| 12–13 | Secant and tangent of a curved position graph | One shared curve with average/instantaneous overlays. |
| 15 | Areas of v–t graph crossing zero | Signed displacement versus absolute distance, with different area colours. |
| 16–17 | Constant-acceleration x–t/v–t; changing acceleration and area | Three related panels and a slope/area explanatory legend. |
| 20 | Balanced forces for rest and constant velocity | A real scene + clean isolated-body force diagram. |
| 24–25 | Perpendicular resultant, oblique force components | Vector triangle with the same physical directions as scene. |
| 26–27 | Hanging picture, symmetric tension components | Two separate tensions, geometric angle, vertical/horizontal sums. |
| 31 | Static-friction increase, limiting threshold, kinetic plateau | Explain whether horizontal axis is applied force or time in a specified protocol. |
| 32 | Braking versus driven wheel friction | Scene illustration and separate road-force arrows; no universal “friction backwards” rule. |
| 33–34 | Incline weight decomposition, normal and friction | Distinguish actual weight from its components; arrows correctly oriented. |
| 36 | Terminal-fall force balance | Redraw parachutist as a recognizable scene, add a separate quantitative FBD. |
| 37 | Underwater supported object | Object, fluid line, weight, buoyancy and support/tension clearly distinguished. |
| 39 | Submerged cylinder pressure forces | Upper/lower pressure arrows and net buoyancy. |
| 42 | Variable force versus displacement, work area | Axes with N and m; positive/negative work if included. |
| 43–44 | Experiment, h against v², fitted relationship | Label any synthetic/redrawn dataset honestly. |
| 45–46 | Potential-energy zero and pendulum geometry | Energy reference and equal initial/final mechanical energy. |
| 50 | Force–time pulse and impulse area | Units N and s, pulse area in N·s, compare different durations. |
| 52–54 | Total momentum, sticking collision | Two-cart before/after scene with correct relative arrow lengths/labels. |
| 55–56 | Optional 2D collision and momentum components | Mark enrichment outside book's core syllabus. |
| 56–57 | Breakup/recoil and inverse-mass energy sharing | Two products, equal opposite momenta, unequal speeds. |

## Photographs, illustrations and rights audit

- PDF p. 2 licenses the work CC BY-SA 4.0, except third-party pictures that have their own licences in captions.
- The PDF contains 58 distinct embedded image objects. A full text/caption scan found no individual third-party photo credit, source credit, copyright line or linked third-party image licence beyond the p. 2 general notice.
- Inspection of the embedded visual candidates found no actual photographs: the material uses plots, mathematical drawings, force diagrams and line-art illustrations. The cart-on-incline cover icon has no explicit individual image credit.
- In particular, the p. 36 parachutist is a simple ellipse plus force arrows, not a photograph of a parachutist. The underwater object on p. 37 is an oval and waterline; the pressure illustration on p. 39 is a cylinder; the p. 46 pendulum is a geometry drawing. A recognizable boat/collision/parachute scene is not supplied as a rights-verified photo by this textbook.
- Safest implementation: create original illustrated scenes for those real-world contexts, with separate exact SVG force/graph diagrams. Attribute the adapted conceptual material to Salminen/CC BY-SA and document the redraws. Do not treat the p. 2 general licence as proof that an unidentified third-party cover icon is cleared for standalone use.
- If using actual external photographs, obtain the image from a source with a verified asset-specific licence and retain creator/source/licence metadata. Do not claim an unverified image is public domain. If adding generated illustrative scenes, label them as illustrations when helpful and keep quantitative force/graph information in exact authored diagrams.

## Scientific corrections and qualifications required in the adaptation

The user asked for professional revision material. Faithful conceptual coverage does not mean reproducing every textbook shortcut. The following should be corrected or made precise:

1. **p. 11 “straight-line motion has no direction change”:** motion along a fixed line can reverse direction. Define it by a one-dimensional path; distinguish sign changes of velocity from a curved path.
2. **pp. 13–15 velocity area language:** explicitly distinguish signed displacement from total distance; positive and negative parts cancel only for displacement.
3. **p. 17 “negative acceleration = slowing”:** deceleration of speed occurs when acceleration opposes velocity; a negative acceleration can increase the speed of a body moving in the negative direction.
4. **p. 20 “body is at rest so forces balance”:** sustained rest/equilibrium implies balance; instantaneous rest alone does not, e.g. the top of a vertical throw.
5. **p. 30 coefficient of friction calculation:** use signed force equations consistently and keep μ ≥ 0 from the start. Do not derive a negative coefficient and then repair it by taking its absolute value without explaining the sign error.
6. **pp. 29–31 friction equality:** actual static friction is demand-driven and bounded by its maximum; kinetic friction uses its own approximate coefficient. State the contact-relative direction rule.
7. **p. 32 “all friction produces heat”:** ideal static rolling contact can transfer mechanical energy without dissipative sliding work. Avoid this absolute claim.
8. **pp. 35–36 quadratic drag:** state the model's applicable flow regime, use velocity relative to the fluid and distinguish transient deceleration after parachute opening from eventual terminal speed.
9. **p. 37 symbol ambiguity:** the book uses N for both normal force and buoyancy. Follow the user's slide notation and explicitly distinguish those physical forces in labels.
10. **pp. 41–42, 46 energy criteria:** state system boundaries and transfers. Mechanical-energy conservation is not guaranteed merely by an unmeasurably small temperature change; use appropriate nonconservative-work assumptions.
11. **pp. 42–43 work:** a general constant force uses its component along displacement. For a constant-mass point body, net work equals ΔEk; an individual force's work can be nonzero even when net work is zero.
12. **p. 45 potential energy:** when a body falls, gravitational work equals the decrease in potential energy, not the potential energy independent of the chosen zero.
13. **p. 48 entropy:** total entropy of an isolated system cannot decrease; it is constant in an ideal reversible process and increases in irreversible processes. Do not claim strict growth in every possible process or every subsystem.
14. **p. 49 speed-preserving reversal:** the kinetic-energy change and net work are zero, but individual forces may do work during different parts of the interaction. A nonzero impulse is fully compatible with zero net work.
15. **pp. 51–52 momentum conservation:** require zero/negligible net external impulse for the selected system. Internal third-law pairs cancel within the system; a subsystem's momentum need not be conserved.
16. **p. 53 elastic collision:** kinetic energy is recovered before/after an elastic collision; temporary elastic deformation can occur. Not all inelastic collisions involve sticking; sticking is perfectly inelastic.
17. **pp. 56–57 breakup energy ratio:** the simple inverse-mass ratio follows from two products with equal momentum magnitude (especially an initially stationary parent). Do not apply it indiscriminately in another reference frame.

## Terminology pairs for the bilingual adaptation

| Finnish | English |
|---|---|
| paikka | position |
| siirtymä | displacement |
| kuljettu matka | distance travelled |
| nopeus (signed/vector context) | velocity |
| vauhti / nopeuden suuruus | speed |
| keskinopeus | average velocity |
| keskivauhti | average speed |
| hetkellinen nopeus | instantaneous velocity |
| kiihtyvyys | acceleration |
| tasainen liike | uniform motion / constant-velocity motion |
| tasaisesti kiihtyvä liike | constant-acceleration motion |
| kokonaisvoima | net force / resultant force |
| voimakuvio | free-body diagram |
| hitaus / inertia | inertia |
| voima ja vastavoima | action–reaction force pair |
| painovoima | gravitational force / weight (in near-Earth context) |
| pinnan tukivoima | normal force |
| jännitysvoima | tension |
| lepokitka | static friction |
| lähtökitka | limiting static friction / maximum static friction |
| liukukitka / liikekitka | kinetic friction / sliding friction |
| väliaineen vastus | fluid drag |
| rajanopeus | terminal speed |
| noste | buoyancy / buoyant force |
| syrjäytetty tilavuus | displaced volume |
| liike-energia | kinetic energy |
| potentiaalienergia | potential energy |
| mekaaninen energia | mechanical energy |
| työ-energiaperiaate | work–energy theorem |
| impulssi | impulse |
| liikemäärä | momentum |
| impulssiperiaate | impulse–momentum theorem |
| kimmoisa törmäys | elastic collision |
| kimmoton törmäys | inelastic collision |
| täysin kimmoton törmäys | perfectly inelastic collision |
| hajoaminen | breakup / separation |

## Implementation acceptance checks

- Every explanatory subsection in the complete chapter inventory maps to at least one FY4 topic.
- Each topic contains a clear physical explanation, symbol/unit definitions, assumptions, a meaningful diagram or scene, and source-page references.
- Source equations/symbols are checked against the slides; textbook notation is not silently substituted.
- Finnish and English use the same underlying physics and visuals, with translated axis labels/alt text.
- No FY4 practice bank, quizzes, numeric answer inputs, scoring, or misleading exercise counts are published at this stage.
- Examples, if the owner chooses to include them as explanations, are clearly labelled worked illustrations and do not masquerade as student practice questions.
- Optional outside-syllabus 2D material is marked enrichment.
- Graph axes, units, positive directions, arrow directions and energy/momentum balances are internally consistent.
- Credits retain author, CC BY-SA 4.0 and adaptation/translation/redraw information. No unverified photo rights are asserted.
