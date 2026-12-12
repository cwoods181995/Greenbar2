# Contributing to the CPSM study lab

Thanks for helping. The lab lives in `cpsm/`, and everything a learner sees is built from plain data files there.

## Report an error
Open an issue with the **Errata** template. Include the question or lesson id (for example `IE20` or lesson `LB2`), what is wrong, and a public source that shows the right answer. Inside the app, "Report a problem" under any answered question collects notes you can copy from the About tab.

## Ground rules
- **No ISM exam content.** Don't submit real or remembered exam questions, brain dumps, or close rewrites of them. ISM keeps its exams confidential, and candidates agree not to share them. Pull requests that look like this will be closed.
- **Original writing only.** Don't paste text from textbooks, ISM materials or paid courses. Link to them instead. Open textbooks under NonCommercial licenses may be linked but not copied.
- **Cite facts that can change** (laws, regulations, rates, standards) with a primary or official source in the lesson's `src` block.
- **Fictional companies and people.** Case material uses Kestrel Measurement Co. Don't name real employers, suppliers or colleagues.
- Contributions are accepted under the project's licenses: CC BY-SA 4.0 for content and MIT for code.

## Writing a good question
- One clearly best answer, three plausible wrong ones of similar length and style. The correct option should not be the longest or the most detailed by habit.
- Tag the exact blueprint task (`[id, task, difficulty 1-3, stem, [4 options], answerIndex, explanation]`).
- Put the reasoning in the explanation, and show the arithmetic for any calculation.
- Use the next free id in that section. Answer positions are spread automatically by `node tools/apply_patch.js ./patch_none.js`.

## Before you open a pull request
```
cd cpsm
node tools/check_data.js     # must print OK on the last line
node tools/length_bias.js .  # correct option longest should stay under 25%
python3 build.py             # commit the rebuilt dist/index.html
```
The GitHub workflow runs the same checks and fails if `dist/index.html` doesn't match the source.
