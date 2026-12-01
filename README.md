# Fysiikka — bilingual lukio physics revision

The main website opens the approved FY3–FY8 book library. FY3 includes 18 complete topics, 32 formula cards, 26 scientific figure sets, 36 visible core concept/reasoning checks (18 former one-step numeric drills are retired from the main topic view), and 10 extended exam-style application sets. FY4 contains 24 bilingual theory topics, 34 source-referenced formula cards, 27 original illustrated figure sets, and 24 worked examples. FY8 adds 38 bilingual topics, 40 source-referenced formula cards, 38 original illustrated figure sets and 38 explained examples. FY7 adds 37 bilingual topics, 50 source-referenced formula cards, 42 original figure sets and 37 worked-example pages, including all 16 solved textbook example models. A separate audited exam bank now supplies practice for every FY3–FY8 book: 14 papers from 2020–2026, 154 question sets, 613 parts and 203 selectable items. There are 36 substantial bilingual exam-focused revision cards. FY5 now includes nine bilingual concept lessons with worked examples, self-checks and diagrams. FY3’s work lesson includes Joule’s paddle-wheel experiment. FY5 also includes a full oscillation cycle and a signed spring-work graph. FY6 connects 16 bilingual electricity lessons, annotated diagrams, data-reading exercises and original worked problems to relevant past papers.

**Start with [START-HERE.md](START-HERE.md) to copy the code into your GitLab project and open it locally.**

The bilingual practice examples in `dist/exam-lessons.json` connect specific lessons to the relevant past-paper tasks. Diagram prompts include a sketchpad and a model answer. The stopwatch on My study records active intervals across breaks.

## Main experience

- Course library with six original illustrated book covers.
- Topic sidebar with nested explanation, concepts, formulas, diagrams, examples and practice links.
- Complete topic pages with source-based explanations and rendered mathematical notation.
- Finnish/English language switch, bilingual search, bookmarks, notes and a reading view.
- Explicit revision progress, a weekly hours chart, editable weekly goal and a persistent study timer.
- Past-paper practice by book, year, season and concept; verified multiple choice, saved written drafts and explicit self-assessment.
- A separate Exam analysis page with book coverage, concept/skill counts, paper-by-paper heatmap and auditable question links.
- Original multi-part applications, interactive thermal models and the earlier timed exam remain available in the revision tools.

## Application entry points

| Location | Purpose |
| --- | --- |
| `dist/index.html` | Main website: approved book library and topic workspace |
| `/layout/` | Compatibility redirect to the main website, preserving the topic hash |
| `/revision/#applications` | Extended worked examples and self-assessment |
| `/revision/#labs` | Interactive thermal models |
| `/revision/#exam` | Timed original 30-point practice exam |
| `/#exam-practice/0` | All past-paper practice; replace 0 with a book number 3–8 |
| `/#exam-analysis` | Separate historical book, concept and skill analysis |
| `/#exam-focus/3/focus-gas-path` | Example detailed exam-focused concept note |
| `/#resources` | Main source and licence page |

Legacy lesson URLs redirect to the matching main topic. Exam-tool library and lesson navigation also returns to the main experience.

## Files to edit

| File | Responsibility |
| --- | --- |
| `dist/site.js` | Main client, library, course pages, dashboard and notes |
| `dist/exams.js`, `dist/exams.css` | Practice, analysis, revision cards and local exam records |
| `tools/build_exams.py`, `tools/data/exams/` | Audited editable exam/answer metadata, prose and concept notes |
| `docs/exams/` | Per-year coverage, numerical checks and source corrections |
| `dist/site.css` | Main layout and visual styling |
| `dist/study-core.js` | Timestamp accounting and one-time import of previous study records |
| `dist/figures.js`, `dist/figures.css` | Shared scientific SVGs and graph-reading cards |
| `dist/mechanics.js` | FY4 original scientific pictures and enlarge controls |
| `dist/electromagnetism.js` | FY7 original bilingual optics, magnetic-force, induction and AC diagrams |
| `tools/build_fy7.py`, `tools/fy7_additional.py` | FY7 notes and the later 33-page slide supplement |
| `docs/fy7-textbook-audit.md`, `docs/fy7-slide-audit.md` | All 83 textbook pages and all 46 slides: coverage, notation and scientific corrections |
| `dist/quantum.js` | FY8 original bilingual quantum, nuclear and cosmology diagrams |
| `tools/build_fy8.py` | FY8 explanations, equations, captions and explained examples |
| `docs/fy8-textbook-audit.md`, `docs/fy8-slide-audit.md` | Full FY8 source coverage, notation and scientific corrections |
| `tools/build_fy4.py` | Complete bilingual FY4 explanations, equation catalogue and figure captions |
| `docs/fy4-textbook-audit.md`, `docs/fy4-slide-audit.md` | FY4 textbook coverage and slide equation audit |
| `dist/app.js`, `dist/style.css` | Extended revision tools |
| `tools/build_content.py` | Base bilingual course content |
| `tools/revise_course.py` | Source-aligned explanations and equation notation |
| `tools/course_figures.py` | Figure catalogue, interpretation questions and source pages |
| `tools/exam_applications.py` | Original extended exam-style applications |
| `docs/figure-source-audit.md` | Figure-to-source mapping and scientific clarifications |

`dist/content.json` (FY3), `dist/fy4.json`, `dist/fy5.json`, `dist/fy6.json`, `dist/fy7.json` and `dist/fy8.json` are generated. Rebuild the relevant file after changing its Python authoring source.

## Run locally

On Windows, from a terminal in the project folder:

```powershell
py -3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000/>. On Linux/macOS use `python3` instead of `py -3`.
All display assets, fonts and KaTeX are bundled. Original past-paper videos, figures and datasets remain on the linked Yle exam pages and require internet access. The prebuilt static site needs no dependency installation. Use HTTP rather than opening index.html as a local file, because the client fetches course data.

## Rebuild and validate

For content-only changes:

```powershell
py -3 tools/build_content.py
py -3 tools/build_fy4.py
py -3 tools/build_fy5.py
py -3 tools/build_fy6.py
py -3 tools/build_fy7.py
py -3 tools/build_fy8.py
py -3 tools/build_exams.py
```

For the complete developer workflow, install Python and Node.js:

```sh
npm ci
npm run build
npm run check
```

On Windows, the build/check commands require a `python` executable; use `py -3` for the Python commands directly if needed. The math package is pinned to KaTeX 0.19.1.

The checks independently recalculate 18 core numeric keys and 34 application subanswers; compile 3,034 bilingual TeX instances; validate 266 SVG locale renders, source references, mathematical relationships, main asset paths and storage migration. FY4 checks verify all 24 topics, no student questions, source roles, graphic accessibility, and independently recompute collision, recoil, impulse and drag relationships. FY8 checks cover all 38 topics and independently verify photons, Compton shifts, X-ray cutoff, nuclear conservation, alpha recoil, fission rate, decay, dose and CMB relations. FY7 checks verify source roles and no student tasks, all 84 FY7 diagram-language renders, and independent optical angles, magnetic motion, induction signs, AC values and LC relations. Timer checks additionally cover pauses, midnight/week boundaries, countdown completion and duplicate IDs:

```sh
TZ=Europe/Helsinki node tools/check_layout_study.cjs
```

Browser checks covered the main library, topic navigation, graph controls and enlargement, FI/EN switching, source pages, practice feedback, study records, and narrow-screen reflow using browser zoom. Narrow-screen review was not a physical-device test.

## Study records

Topics from different books have distinct IDs and per-book progress. Search, notes, bookmarks, the resume link and timer support FY3, FY4, FY7 and FY8 together. The main client retains the stable `fysiikka-layout-v1` storage key so existing records survive promotion to the main page. A one-time import merges valid completion marks, notes, bookmarked topics and core answers from `fysiikka-fy3-v1`; existing main-client notes and answers take precedence, including intentionally empty notes. The original record remains intact. Revision-tool exam and application records retain their own stable IDs.

Past-paper drafts, selections, saved questions, revealed models and self-assessments use the separate `fysiikka-exams-v1` key. Existing textbook topic IDs and storage keys are preserved.

All records are browser-local, with no account sync. Pauses do not count towards study hours. Saved active intervals are split correctly at midnight, and completed countdown sessions are capped at their deadline. Optional example chart data is labelled and never enters personal statistics. Written reasoning and application scores are self-assessed; practice results are not converted to matriculation grades.

## Source material and content licence

FY3 equations follow `FY -03 (2).pdf` and `FY -03 (3)(1).pdf`. FY4 equations use `FY -04-1.pdf`, `FY -04 (2).pdf` and `04 - mid part (2).pdf` notation. Necessary expressions absent from the slides are explicitly labelled textbook supplements. Explanations adapt Tapio Salminen’s *FY3 – Energia ja lämpö*, *FY4 – Voima ja liike*, *FY7 – Sähkömagnetismi ja valo* and *FY8 – Aine, säteily ja kvantittuminen* under CC BY-SA 4.0. FY8 notation follows the 128-page lecture and 7-page summary; all image-only pages were reviewed. Keep the attribution and licence in [CONTENT-LICENSE.md](CONTENT-LICENSE.md) when reusing the material.

Work in the first law is signed work **on** the system: ΔU = Q + W. Work output is labelled separately. β denotes the area expansion coefficient and γ the volume coefficient. Hot-reservoir quantities use Q₁/T₁ and cold-reservoir quantities Q₂/T₂.

FY7 equations prioritise `FY 071.pdf`, `FY-07 (2).pdf` and `FY000777 (1).pdf`; textbook-only equations are labelled, and signed charge conventions are explicit. Its textbook identifies a November 2026 update. The wireless/LC sections are marked enrichment beyond its stated syllabus.

All 26 FY3, 27 FY4, 42 FY7 and 38 FY8 figure sets are original/redrawn scientific illustrations. FY4 includes illustrated carts, walking/tyre contacts, a parachutist, buoyancy, ramps and collisions. No third-party slide screenshots or unverified photographs are copied. Schematic scales and new numerical examples are labelled. The full phase diagram includes boundaries, triple and critical points, the supercritical region, water’s melting-line exception, and selectable paths. Critical-point wording was checked against IAPWS and OpenStax. See the source audits for exact PDF pages. FY8 adds spectra, photon and electron models, atomic levels, nuclear transformations, radiation, reactors, medical-imaging principles and cosmology. Schematic sky maps, decay branches and synthetic datasets are labelled; the CMB graph uses a per-wavelength Bλ representation.

FY7 preserves the distinction between peak and RMS values, phase and line voltage, and changing flux and flux linkage. Signed flux uses a specified normal, magnetic force does no work, and the current SI magnetic constant is approximate at classroom precision.

The earlier original applications were informed by Yle/YTL guidance. The new past-paper bank uses independently authored bilingual briefs, model explanations and source links after auditing the user-supplied 14-paper Mafy collection. It does not redistribute the original publisher PDFs, adverts or solution prose. Original exam stimuli remain on linked exam pages. These adaptations are not official YTL translations. See `docs/exams/validation.md` and the per-year audit files.

## Portable source export

After committing a revision:

```sh
python tools/export_source.py /absolute/path/fysiikka-website-source.zip
```

The export contains the committed editable project and generated static site. It excludes hosting account identity, Git internals, installed dependencies and browser study records. `SOURCE-VERSION.txt` identifies the exact source commit.

The current hosted site uses `.openai/hosting.json`; that account-specific file is omitted from portable exports. Another static host can publish the included `dist/` directory. Pushing to a Git repository stores the code; publishing the website is a separate operation.

The additional FY7 slide audit is in `docs/fy7-additional-slide-audit.md`. The supplement adds signed Lorentz force, selector/analyser field notation, flux linkage, transformer efficiency and relative refraction. Primary slide references retain textbook references as supporting context. Four extra original diagrams show the spectrometer stages, open-rod charge separation, approaching/receding magnets and hydropower. Existing topic IDs and study storage keys remain unchanged.

The new exam checks validate all154 tasks and613parts,203 keys,36notes,1,768 strict bilingual formula renders, all data-backed templates in both languages, independent frequency counts, source dependencies and the officially accepted alternatives in autumn2024 item1.6. Historical frequency is descriptive, not a forecast.
