# Blueprint: an open CPSM study lab

A free, self-contained study tool for ISM's **Certified Professional in Supply Management (CPSM)** certification. It covers all three exams: **Supply Management Core**, **Supply Management Integration** and **Supply Management Leadership**. Everything is mapped to the task list and question counts in ISM's Certification Candidate Handbook (last updated August 2026).

| | Core | Integration | Leadership |
|---|---|---|---|
| Exam format | 165 scored q · 180 min | 150 scored q · 165 min | 150 scored q · 165 min |
| Blueprint tasks covered | 47 of 47 | 35 of 35 | 34 of 34 |
| Lessons (reading time) | 25 (~6.4 h) | 18 (~5.0 h) | 17 (~4.4 h) |
| Practice questions | 337 | 300 | 300 |
| Full mock forms with no repeats | 2 | 2 | 2 |
| Flashcards | 179 | 134 | 102 |
| Kestrel case chapters (decisions) | 7 (18) | 6 (14) | 6 (12) |
| Math lab calculators | 14 | 10 | 6 |

Plus a cheat sheet per exam (formulas, frameworks and every exam trap on one scrolling page), a glossary, a study planner that fits the lessons to your exam date, and a combined progress table across all three exams.

## How it teaches
1. **Read a lesson.** Each assumes no prior knowledge and ends with key terms, exam traps and a worked example.
2. **Practice right away** on that lesson's exact blueprint tasks. Every answer shows an explanation, and every question is tagged with its task number (for example `2-E-2`).
3. **Flashcards return on a schedule** (spaced repetition, Leitner boxes at 0, 1, 3, 7, 16, 35 and 80 days).
4. **Timed mocks** once the content is covered: sprint, half or full length, weighted to the blueprint. The builder draws questions you haven't seen in a mock first, so two full forms per exam don't repeat.
5. **The Kestrel case** puts the ideas to work at a fictional electromechanical instrument maker, chapter by chapter.

Scores in the lab are percentages correct. ISM reports a scaled score from 100 to 600, with 400 to pass; the two are not interchangeable.

## Use it
**Live version:** https://cwoods181995.github.io/Greenbar2/cpsm/

Or open `dist/index.html` in any modern browser. It is one file with no server, build step or account. Progress saves in your browser, and the About tab gives a progress code to move it between devices. When opened as a Claude artifact while signed in, progress also syncs to your Claude account.

## Publish it on GitHub
1. Unzip the release at the root of your repository. You get a `cpsm/` folder and `.github/` (a workflow, an issue template and a contributing guide).
2. Commit and push. The workflow validates the content and confirms `dist/index.html` matches the source.
3. In the repository's Settings → Pages, serve from the main branch. The lab is then at `https://<you>.github.io/<repo>/cpsm/dist/`. If your repository already publishes Pages with a workflow (as Greenbar2 does), copy `cpsm/dist/index.html` into the site output instead; Greenbar2's `deploy.yml` serves it at `/cpsm/`.
4. Tag the release: `git tag cpsm-v4.0 && git push --tags`.

## Edit or extend it
Content is plain data in `content/<exam>/` (`core`, `integration`, `leadership`):
- `blueprint.js`: sections, task numbers and weights
- `lessons_*.js`: lessons as blocks (`p`, `h`, `ul`, `ol`, `table`, `trap`, `ex`, `kestrel`, `terms`, `src`)
- `questions*.js`: rows of `[id, task, difficulty, stem, [4 options], answerIndex, explanation]`
- `case.js` and `cheatsheet.js`: Kestrel chapters and the one-page summary

Calculators are in `src/math*.js`; the app is `src/app.js` and `src/style.css`.

```
node tools/check_data.js        # validates ids, tasks, answer keys, quotas, links, math tools
node tools/length_bias.js .     # checks the correct option isn't usually the longest
python3 build.py                # writes dist/index.html
python3 tools/test_ui.py        # optional headless tests (pip install playwright)
python3 tools/test_exams.py
```

See [CONTRIBUTING.md](../.github/CONTRIBUTING.md) for how to report errors and add questions.

## Copyright approach
- No ISM exam questions are used or reconstructed. ISM keeps exam content confidential, and "real question" dumps break its candidate rules.
- From ISM's public handbook, the tool uses only the blueprint structure (section names, task numbers and question counts). Task descriptions are paraphrased.
- Teaching content is original. Facts were checked against primary or public-domain sources such as UCC Article 2 (Cornell LII), the CISG (UNCITRAL), ICC's Incoterms page, BLS index documentation, the U.S. Contract Pricing Reference Guides, the GHG Protocol and the Federal Register.
- Open textbooks with NonCommercial licenses are linked as further reading only. Their text was not copied or used to generate content.
- Kestrel Measurement Co. and everyone in the case are fictional.

CPSM and Certified Professional in Supply Management are registered marks of the Institute for Supply Management. This project is not affiliated with or endorsed by ISM. It is study material, not legal, tax or financial advice.

## License
Content (lessons, questions, cards, case, cheat sheets): CC BY-SA 4.0. Code: MIT. See `LICENSE`.
