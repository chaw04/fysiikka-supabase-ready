# FY4 slide notation and visual-source audit

Reviewed 26 November 2026. This is a research note for implementation, not student exercises. Page references are one-based PDF pages. All 25 pages of FY -04-1.pdf and all 22 pages of 04 - mid part (2).pdf were visually inspected using rendered contact sheets. FY -04 (2).pdf was compared page-by-page against FY -04-1.pdf and its added pages inspected. All 10 pages of fysiikka 4.pdf were inspected and are outside FY4 mechanics scope.

## Source roles and exclusions

- **FY -04-1.pdf**: main notation source for motion and Newtonian forces (25 pages).
- **FY -04 (2).pdf**: duplicates the same material on pages 1–25. Its pages 4 and 5 correspond to pages 5 and 4, respectively, of FY -04-1.pdf. Page 7 has minor wording differences. Its page 24 has the same two-string equilibrium content as source 1 p24, with image framing differences. Pages 26–27 are practice/exam exercises and must not be added now.
- **04 - mid part (2).pdf**: main notation source for friction, buoyancy, force components, work, power and mechanical energy (22 pages).
- **fysiikka 4.pdf**: despite its filename, all ten pages concern standing waves, nodes/antinodes, sound reflection/refraction, Doppler and a worked sound problem. These are FY5 content, so exclude from the FY4 implementation.
- The supplied mechanics slides end at mechanical energy conservation. They do **not** provide impulse/momentum/collision equations, a drag law, the explicit kinetic energy formula, or a spring-energy formula. Needed mechanics coverage from the oppikirja must be clearly attributed as textbook supplementation rather than claimed to be checked against a nonexistent slide page.

## Notation policy

Use **x** for one-dimensional position, **x_0** for initial position, and **Δx** for displacement; reserve **s** for travelled distance when explaining the slide's `s = vt`. Average velocity is **v_k** and average acceleration **a_k** (k = keski-). Average power is **P_k**. This differs from many English books' bar notation and should stay the same in FI and EN.

The printed slides often use an **overbar** for vectors (`\bar F`, `\bar v`, `\bar a`, `\bar G`, `\bar N`), and sometimes an arrow. A single vector style can be used consistently, but the scalar symbol choices below should remain unchanged.

Forces: **G** = weight, **N** = surface normal force, **T** = string tension, **F_μ** = sliding friction, **F_{μ0}** = static friction, **F_{μ0,max}** = maximum static friction, **F_i** = air resistance, **F** = applied force. Greek mu-zero is **μ_0**, not μ_s, in the slides. The same **N** is reused for **buoyancy** (noste) on mid-slides pages 7–9; define the meaning explicitly on each topic. A pedagogical subscript such as `N_{\mathrm{noste}}` can disambiguate a combined diagram only if the label explains that the slides abbreviate it N. Do not silently replace it by F_B while calling the notation slide-based.

Energy: **E_k** = kinetic energy, **E_p** = gravitational potential energy. Initial and final subscripts are **a** (alku) and **l** (loppu), e.g. `E_{k,a}`, `E_{k,l}`. The final letter is a lower-case l, not numeral 1. Height follows **h_a**, **h_l**, and `Δh`. Angles are **α**. Source 1 uses **F_{BA} = -F_{AB}** for Newton III; explicitly define who acts on whom because subscript order conventions vary by book.

## Slide-confirmed equations

| Equation / meaning | LaTeX preserving slide symbols | Slide page | Conditions and explanation |
| --- | --- | --- | --- |
| Average velocity | `v_k=\frac{\Delta x}{\Delta t}` | FY -04-1 p1; FY -04 (2) p1 | `Δx=x_2-x_1`, `Δt=t_2-t_1`; signed displacement over elapsed time. Round trip can have v_k=0 while travelled distance and average speed are positive. |
| Uniform-motion position | `x=x_0+vt` | FY -04-1 p2–5 (FY -04 (2) p2–5) | Constant signed v, initial time t_0=0; position-time graph slope v. |
| Travelled distance | `s=vt` | FY -04-1 p2 | Here v must mean nonnegative speed. For signed 1D velocity, path length is `s=|v|t`, while `Δx=vt`. Make distinction explicit. |
| Instantaneous velocity from tangent | `v=\frac{\Delta x}{\Delta t}` shown beside tangent triangle | FY -04-1 p6 | The displayed Δx/Δt is slope of a **tangent**, not arbitrary finite secant. Explain derivative/limit conceptually; derivative notation can be a clearly identified elaboration. |
| Average acceleration | `a_k=\frac{\Delta v}{\Delta t}` | FY -04-1 p8 | `Δv=v_2-v_1`. Signed slope of secant in velocity-time graph. |
| Instantaneous acceleration from tangent | `a=\frac{\Delta v}{\Delta t}` shown beside tangent triangle | FY -04-1 p9 | Tangent slope in v(t); not an arbitrary finite interval. |
| Constant-acceleration velocity | `v=v_0+at` | FY -04-1 p12–14 | a constant, t_0=0. Free fall neglecting drag is an important special case with sign of a determined by coordinate direction. |
| Average velocity for constant a | `v_k=\frac{v_0+v}{2}` | FY -04-1 p12 and p14 | Only when acceleration is constant. |
| Constant-acceleration position | `x=x_0+v_0t+\frac12at^2` | FY -04-1 p14–15 | a constant, t_0=0. x(t) parabola. |
| Alternative position formula | `x=x_0+\frac{v_0+v}{2}t` | FY -04-1 p14 | Same constant-a model. |
| Newton III | `\bar F_{BA}=-\bar F_{AB}` | FY -04-1 p16 | Equal/opposite forces act on **different bodies**. Their values match at every instant even if masses/accelerations differ. |
| Weight | `G=mg` | FY -04-1 p17 | Weight magnitude; vector direction is gravitational acceleration. Mass kg versus weight N. Local g matters. Source p18's P=mg is an inconsistent English note: retain G throughout to avoid clash with power P. |
| Newton II | `\sum\bar F=m\bar a` | FY -04-1 p20, p22–24 | Sum all external forces on selected body, inertial frame, constant mass at this level. |
| Complete selected force sum | `\sum\bar F=\bar F+\bar F_i+\bar F_\mu+\bar N+\bar G` | FY -04-1 p22 | Signs come from vector directions. Include air resistance if it is shown; see source inconsistency below. |
| Horizontal net force without drag | `F-F_\mu=ma` | FY -04-1 p22 | Assumes horizontal motion, normal/weight cancel vertically, and air resistance omitted. If F_i included, use `F-F_i-F_\mu=ma`. |
| Horizontal rest equilibrium | `G-N=0`, `N=G` | FY -04-1 p23 | Positive axis drawn downwards; horizontal supporting surface and no other vertical force; a_y=0. N=G is not a universal law. |
| Two-string equilibrium | `\bar G+\bar T_1+\bar T_2=\bar0` | FY -04-1 p24 | Stationary supported body. Tensions along strings, force vector triangle/components close. |
| Sliding friction | `F_\mu=\mu N` | mid p2 and p4 | Ideal dry sliding model, μ is sliding-friction coefficient. Magnitudes; direction opposes relative sliding at contact. |
| Maximum static friction | `F_{\mu0,\max}=\mu_0N` | mid p2 and p4 | Actual static friction is variable, `0\le F_{\mu0}\le\mu_0N`; equality only at limiting slip. |
| Static equilibrium of horizontal pull | `F_{\mu0}=F` | mid p1 | Only before sliding and for the pictured 1D equilibrium. |
| Uniform sliding pull | `F=F_\mu` | mid p1 | Only for zero acceleration and omitted other horizontal forces. |
| Pressure-derived buoyancy | `N=F_2-F_1=(p_2-p_1)A=\rho ghA=\rho gV` | mid p7 | N means buoyancy here. Hydrostatic fluid of constant density, displaced volume V; use fluid density, not object's density. |
| Floating equilibrium | `N=G`, `N=\rho_{\mathrm{water}}gV_{\mathrm{submerged}}` | mid p9 | Floating rest with only weight and buoyancy; immersed volume can be less than full body volume. |
| Neutrally buoyant full immersion | `N=G`, `V_{\mathrm{submerged}}=V_{\mathrm{object}}`, `\rho_{\mathrm{object}}=\rho_{\mathrm{water}}` | mid p9 | Fully immersed homogeneous average body density equal to fluid density; ignore other forces. |
| Two perpendicular forces | `F=\sqrt{F_1^2+F_2^2}`, `\tan\alpha=F_2/F_1` | mid p10 | These two component directions are perpendicular; determine quadrant/signs separately if generalized. |
| Vector components | `\bar F=\bar F_x+\bar F_y`, `F_x=F\cos\alpha`, `F_y=F\sin\alpha`, `F=\sqrt{F_x^2+F_y^2}` | mid p11 | α measured from +x axis; components signed. Source explanatory line misprints cos α=F_y/F, though final equation uses sin correctly. |
| Equilibrium total force | `\sum\bar F=\bar F_1+\bar F_2+\bar G=\bar0` | mid p11 | No resultant external force, hence a=0; can mean rest or uniform translation. |
| Constant-force work | `W=F\Delta x\cos\alpha` | mid p12 | α angle between force and displacement, Δx used as displacement magnitude in this geometric formula. Scalar work; for 1D signed components use W=F_xΔx. |
| Average power | `P_k=\frac{W}{\Delta t}` | mid p16 | Work over elapsed time; J/s = W. P subscript k is essential to follow slides. |
| Instantaneous power (parallel case) | `P=Fv` | mid p16 | As printed, assume force and velocity parallel (or use signed 1D force component). Generalization `P=Fv\cos\alpha` must be explained rather than imply Fv for arbitrary angle. |
| Work–kinetic energy theorem | `W=\Delta E_k=E_{k,l}-E_{k,a}` | mid p17–18 | W is work by **total/net force**, not one arbitrary force. |
| Gravitational potential energy | `E_p=mgh` | mid p19 | Near Earth's surface, approximately constant g; height h measured from chosen zero. E_p can be negative. |
| Change of gravitational potential | `\Delta E_p=mg\Delta h=mg(h_l-h_a)` | mid p19–20 | Reference-level independent difference. |
| Quasistatic raising work | `W=\Delta E_p` | mid p20–21 | W here is lifting/external force's work when no kinetic-energy change and no losses, not gravitational work. Gravity does `W_G=-\Delta E_p`. |
| Mechanical energy conservation | `E_p+E_k=\text{vakio}`; `E_{p,a}+E_{k,a}=E_{p,l}+E_{k,l}` | mid p22 | Only when dissipative forces negligible and no other unaccounted energy transfer; same system/reference levels. |

## Units to display on formula cards

- x, x_0, Δx, s, h, Δh: metre (m).
- t, Δt: second (s).
- v, v_0, v_k, Δv: m/s.
- a, a_k, g: m/s²; g also N/kg.
- m: kg; F, G, N, T, F_i, F_μ: newton (N = kg m/s²).
- μ and μ_0: no unit; α angular degree/radian as stated.
- ρ: kg/m³; V: m³; p: Pa; A: m².
- W, E_k, E_p: joule (J); P, P_k: watt (W = J/s).

## Accuracy corrections required while preserving notation

1. **Acceleration sign versus speed**: source 1 pp7–8 says positive a speeds up, negative a slows down. That is only true for positive velocity. In 1D, speed increases when v and a have the same sign and decreases when their signs differ. Source p13 expresses the correct directional relation. Use it.
2. **Free fall**: p11 says all objects fall at the same speed in a vacuum. Correct statement: they have the same gravitational acceleration at the same place; equal speed also requires equal initial conditions and elapsed time. Air resistance distinguishes real falling objects.
3. **Average versus instantaneous**: p6 and p9 ratios belong to tangent triangles. A generic finite Δ ratio gives an average. Show separate secant and tangent in graphs.
4. **Mass versus weight**: p18 English note uses P=mg while p17 and all force diagrams use G=mg. Use G consistently, reserving P for power.
5. **Newton I**: p20 says no external forces. The essential criterion is zero **resultant** external force; individual forces can cancel.
6. **Newton III pairs**: do not pair normal and weight on one body. Normal reaction acts on the surface, gravitational reaction on Earth. Forces on different bodies cannot cancel in a one-body force diagram.
7. **Force sum p22**: the diagram includes F_i, while the simplified printed horizontal vector/scalar equation later omits it. Include F_i in the equation or explicitly state air resistance is neglected for the simplified model.
8. **Tension p24**: an inextensible string does not by itself imply a stationary object. The pictured hanging configuration is stationary because assumed equilibrium; state the assumption.
9. **Static friction p6 (mid)**: “when an object is not moving its friction is zero” is false. A resting object on an incline can have nonzero static friction. It is zero only when no tangential balancing force is required. Friction opposes the tendency of relative sliding, and can point forwards during walking.
10. **Sliding friction p6 (mid)**: μN is an approximate dry sliding model, not a universal constant force regardless of load/surface/speed. State model assumptions.
11. **Component typo mid p11**: use sin α=F_y/F, not the printed cos α=F_y/F. Fx=Fcosα and Fy=Fsinα are the correct final equations.
12. **Work angular endpoints mid p13**: positive work includes α=0°, negative work includes α=180°, and α=90° gives zero.
13. **Potential energy / lifting**: W=ΔE_p means work by a lifting force under the stated restricted conditions. Weight's work is negative of potential-energy change. Total net work is ΔE_k, so do not conflate the two principles.
14. **Buoyancy and motion**: N>G/ N<G gives instantaneous direction of acceleration if only these forces act. Do not imply all sinking/rising objects keep accelerating indefinitely when drag exists.

## Original diagrams to create, tied to source pages

- Displacement versus travelled path, including an out-and-back motion (source 1 p1).
- Consistent linked x(t), v(t), a(t) graphs for uniform and constant-a motion (p3–5, p10, p12–15). Label axes correctly and include positive/negative velocities.
- Secant versus tangent slopes on x(t) and v(t) (p6, p8–9).
- Free-fall equal acceleration plus drag contrast, labelled as ideal and real cases (p11 and p19 force notation).
- Newton III pair split across two objects with explicit force origin/recipient (p16).
- Free-body diagram on horizontal surface and incline: G vertical, N perpendicular, F_μ tangential, T along string, omit velocity arrows from force sum (p19, p22–25).
- Equilibrium hanging two strings (p24), with components and resultant zero.
- Static-friction growth up to μ_0N followed by ideal sliding μN, with clear region labels (mid p1–6).
- Walking contact force: foot pushes ground backwards, ground's static friction pushes foot forwards (mid p5).
- Hydrostatic pressure arrows on immersed cylinder and force difference leading to N=ρgV (mid p7–8).
- Floating, sinking, rising and neutral buoyancy comparison with **relative arrow lengths** correct (mid p9).
- Vector tip-to-tail sum, parallelogram and resolved x/y triangle (mid p10–11).
- Work projection, positive/negative/zero work angles, including a person carrying a box horizontally while supporting it vertically (mid p12–15).
- Power as same work in different time or force × speed with aligned directions (mid p16).
- Work/kinetic-energy balance bar diagram (mid p17–18).
- Chosen potential reference level, two heights and equivalent straight/ramp raising paths (mid p19–21), with losses explicitly excluded for path-independence.
- Mechanical E_k/E_p exchange with total constant in ideal case (mid p22).

These should be redrawn in the existing site's visual style, with bilingual labels and source references. Diagrams and graph-reading guidance are explanatory, not student practice questions. Third-party textbook images embedded in user slides should not be assumed independently reusable; original redraws preserve the instructional information with cleaner typography.
