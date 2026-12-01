# Save this website in your GitLab project

The approved book-library layout is the main website in `dist/index.html`.
This package contains editable source code, the generated course material,
FY3–FY8 study figures and data tables, local fonts and KaTeX, 14 audited past papers, 36 bilingual revision cards and the content-building tools.

## Update your existing GitLab copy

Open the local folder containing your GitLab project.
Extract this new package and copy everything **inside** `fysiikka-website` into that existing folder. Keep its `.git` folder. Then run each complete line in Git Bash:

```bash
cd ~/fysiikka-site
git add .
git commit -m "Add past-paper lessons, drawing practice and stopwatch"
git push
```

This saves the updates to your existing GitLab project.

## 1. Copy your project URL

1. In the GitLab group shown in your screenshot, click **Chaw-project**.
2. On the project page, click **Code** and copy **Clone with HTTPS**.
3. On your computer, open **Git Bash** in the folder where you keep projects.

Use your copied URL in this command:

```bash
git clone https://gitlab.com/chaw-group1/Chaw-project.git fysiikka-site
```

If GitLab shows an empty-repository message, the clone can still be used for
the first commit. If the project is already cloned on your computer, use that
folder instead of cloning it again.

## 2. Copy the website files

1. Extract this ZIP.
2. Open the extracted `fysiikka-website` folder.
3. Copy its contents into the cloned `fysiikka-site` folder. Include the
   `dist`, `tools`, and `docs` folders and the files beside them.

The package has no Git history folder, so the GitLab project's own history is
retained. Keep any unrelated files already in your project. Review `git status`
before committing if you are adding this to a project with existing work.

## 3. Save and push

From Git Bash:

```bash
cd fysiikka-site
git status
git add .
git commit -m "Add bilingual physics revision website"
git push -u origin HEAD
```

Refresh **Chaw-project** in GitLab. Its repository should now show `dist/`,
`tools/`, `docs/`, and the other website files.

Git uses the credentials configured for your GitLab host. If the first commit
asks for your identity, set `git config user.name` and `git config user.email`
to the name and email you use for your commits, then repeat the commit command.

## 4. Save future edits

```bash
git add .
git commit -m "Update physics revision material"
git push
```

## Supabase preparation

The project now includes a Supabase data adapter and SQL schema, but login/Google OAuth UI is not yet implemented. Follow `docs/SUPABASE-SETUP.md` and run `supabase/migrations/202611300001_fysiikka_schema.sql` in the Supabase SQL Editor. Fill in `dist/supabase-config.js` with the Project URL and Publishable key before deployment. Never put a Supabase Secret/service-role key in browser code.

## Open the website locally on Windows

Open a terminal in `fysiikka-site`, then run:

```powershell
py -3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000/> in your browser. Keep the terminal running while
using the local site. On Linux or macOS, replace `py -3` with `python3`.

Serve the `dist` folder over HTTP: the app loads course data with `fetch`, so
double-clicking `index.html` as a local file is insufficient.

## Where to edit

| File | Purpose |
| --- | --- |
| `dist/site.js` | Main library, topic pages, notes, timer and dashboard |
| `dist/exams.js`, `dist/exams.css` | Past-paper practice, analysis and revision cards |
| `tools/build_exams.py`, `tools/data/exams/` | Exam questions, independent answers, classification and note sources |
| `dist/site.css` | Main website layout and colours |
| `dist/index.html` | Main website entry point |
| `tools/build_content.py` | Base bilingual lessons and exercises |
| `tools/revise_course.py` | Source-aligned explanation and equation revisions |
| `tools/course_figures.py` | Figure captions, graph-reading questions and source pages |
| `tools/build_fy7.py` | FY7 notes, formula cards, source references and fully solved examples |
| `dist/electromagnetism.js` | FY7 original scientific diagrams |
| `tools/build_fy8.py` | FY8 detailed bilingual source content |
| `dist/quantum.js` | FY8 original scientific diagrams |
| `tools/build_fy4.py` | FY4 explanations, equations, worked examples and figure captions |
| `dist/mechanics.js` | FY4 scientific drawings and illustrated pictures |
| `dist/figures.js` | Scientific SVG drawings and diagram controls |
| `tools/exam_applications.py` | Extended exam-style applications |

Rebuild `dist/content.json` after editing the Python content files:

```powershell
py -3 tools/build_content.py
py -3 tools/build_fy4.py
py -3 tools/build_fy7.py
py -3 tools/build_fy8.py
py -3 tools/build_exams.py
```

For the full validation suite, install Node.js and run `npm ci`, then
`npm run check`. The prebuilt website can be served without rebuilding.

GitLab stores and versions the code you push. Website publication is a separate
step. A static host can serve the included `dist/` directory. For a manual Netlify Drop deployment, extract this ZIP, open `fysiikka-website`, then upload the **`dist` folder**. Do not upload the outer source folder. No build command is needed for the prebuilt `dist` output. Students' study
records are browser-local and are not included in the code repository.

Official GitLab instructions:
- <https://docs.gitlab.com/topics/git/clone/>
- <https://docs.gitlab.com/topics/git/commit/>

Keep the textbook attribution and content licence in `CONTENT-LICENSE.md` when
reusing the course material.
