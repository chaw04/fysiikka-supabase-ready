# FY7 validation — 27 November 2026

The existing approved book-library layout now loads FY3, FY4, FY7 and FY8. FY5–FY6 retain their planned-topic previews. FY7 contains 37 detailed bilingual topics, 50 unique formula cards, 42 original figure sets and a fully explained worked-example page for every topic. Its theory sections contain 12,786 words across Finnish and English, in addition to concepts, formulas, captions and examples. No FY7 learner question bank, answer inputs or scoring was added.

The source audits cover all 83 textbook PDF pages and all 79 slide pages, including image-only equations. All 16 solved textbook example models are represented; the second magnetic-motion example appears in the explanation. Authored calculations are identified separately. Formula cards retain slide symbols where supplied and label textbook supplements or derived clarifications. Wireless/LC enrichment is distinguished from the textbook's core syllabus.

## Automated verification

- `npm run build`: passes; generated static content and bundled local KaTeX assets.
- `npm run check`: passes, including 3,034 Finnish/English strict TeX renders with accessible MathML and every referenced local font.
- FY7 course checks: distinct IDs across 117 topics; bilingual fields and source references; no FY7 practice questions; exact formula provenance and enrichment scope.
- Independent numerical checks: optical angles and prism separation, grating spacing/orders, Earth-field flux, electron/proton paths, wire equilibrium and torque, motional emf, Faraday sign, generator speed, RMS/line-voltage distinction, cyclotron and LC frequency.
- FY7 figures: 84 accessible bilingual SVG renders, valid XML, finite coordinates, optical relations and vector signs. All 42 concepts were visually reviewed in both languages; Inkscape bounds checks found no out-of-canvas figures.
- Existing FY3, FY4 and FY8 checks pass, including their numerical and scientific-figure checks.
- Study accounting checks pass for pause/resume, exact intervals, midnight/week boundaries, countdown caps, duplicate IDs and short sessions.
- `git diff --check`: passes.

## Browser verification

- Library FY7 opens the complete 37-topic syllabus with correct 50-formula/42-figure totals and a working back-to-library option.
- All 37 topic routes render in Finnish and English, with five learning sections, diagrams, no KaTeX error nodes and no practice forms.
- Formula library contains 50 FY7 cards and selectors for FY3/FY4/FY7/FY8. The additional slide source is visible in Finnish and English, with zero KaTeX errors.
- Diagram enlargement creates an accessible dialog without duplicate IDs; Escape closes it.
- Search finds FY7 and opens the selected topic; sources show slides, textbook attribution and scientific cross-checks.
- FY7 completion, bookmark and note persist after reload. Temporary verification records were removed afterwards; existing records were retained.
- Dashboard includes per-book FY7 progress and all 117 topics. Timer context follows FY7.
- Regression sample pages: FY3 heat capacity retains six sections and three questions; FY4 friction and FY8 photoelectric retain five sections and no questions; all have zero math-render errors.
- In the preceding layout validation, at 300% browser zoom (454 CSS-pixel viewport), document width was 449px with no page-wide horizontal overflow. Diagrams and long formulas scrolled within their containers. Desktop zoom was restored. This is reflow testing, not a physical-phone test; the addendum preserves that layout.

Portable source export is generated from the same committed revision used for publication. It excludes hosting identity, Git metadata, dependencies, source PDFs and browser study data.

## Additional 33-page deck revision

`FY000777 (1).pdf` is incorporated through `tools/fy7_additional.py`. FY7 retains 37 topic IDs and now has 50 formula cards, 42 figure sets and 12,786 bilingual theory words. Whole-site checks pass with 3,034 strict FI/EN TeX renders and 266 SVG locale renders, including 84 FY7 SVGs. New checks verify B₁/B₂ provenance, nonduplicated flux-linkage turns and the efficiency calculation. All eight new diagram/locale combinations were visually inspected; text fits the SVG canvas. Source mapping and corrections are recorded in `fy7-additional-slide-audit.md`.

The addendum browser pass revisited all 37 topic routes in both languages (74 renders): each had five learning sections, at least one diagram, no KaTeX error nodes and no learner question forms. The mass-spectrometer and rod-charge enlargement dialogs were checked, including source captions and the revised field-symbol placement. The formula library showed all 50 cards and the new slide references in both languages. Existing storage keys and topic IDs are unchanged.
