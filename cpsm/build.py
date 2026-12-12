"""Build dist/index.html: one self-contained file (open-source repo copy and Claude artifact)."""
import pathlib
R = pathlib.Path(__file__).parent
EXAMS = ["core", "integration", "leadership"]
def exam_files(ex):
    d = R / "content" / ex
    if not d.exists(): return []
    names = sorted(p.name for p in d.glob("*.js"))
    first = [n for n in names if n == "blueprint.js"]
    rank = lambda n: (0 if n.startswith("lessons") else 1 if n.startswith("case") else 2 if n.startswith("cheat") else 3, n)
    return [f"content/{ex}/{n}" for n in first + sorted((n for n in names if n != "blueprint.js"), key=rank)]
order = [f for ex in EXAMS for f in exam_files(ex)] + sorted(str(p.relative_to(R)) for p in (R / "src").glob("math*.js")) + ["src/app.js"]
js = []
for f in order:
    t = (R / f).read_text()
    assert "</script" not in t.lower(), f
    js.append(f"// ===== {f} =====\n{t}")
css = (R / "src/style.css").read_text()
html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blueprint: CPSM study lab</title>
<meta name="claude:search" content="An interactive study lab for the ISM CPSM exams (Supply Management Core, Integration and Leadership), styled like an engineering drawing. Learners read original lessons, answer blueprint-mapped practice questions, review spaced-repetition flashcards, sit timed mock exams, and drill supply chain, finance and leadership math. Similar to an exam-prep app or flashcard trainer.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans+Condensed:wght@500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<style>
{css}
</style>
<script>new MutationObserver(()=>{{for(const c of document.querySelectorAll('.stack td:not([data-l])')){{let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}}}).observe(document,{{childList:true,subtree:true}})</script>
</head><body>
<noscript><p style="padding:20px">This study lab needs JavaScript.</p></noscript>
<script>
{chr(10).join(js)}
</script>
</body></html>
"""
(R / "dist").mkdir(exist_ok=True)
(R / "dist/index.html").write_text(html)
print("wrote dist/index.html", len(html.encode()) // 1024, "KB;", len(order), "source files")
