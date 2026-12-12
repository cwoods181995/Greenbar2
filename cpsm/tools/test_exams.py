"""Headless checks for exam switching and the Integration exam. python3 tools/test_exams.py"""
import asyncio, pathlib
from playwright.async_api import async_playwright
URL = (pathlib.Path(__file__).resolve().parent.parent / "dist/index.html").as_uri()
async def main():
    errs = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for vw in [(1024, 1366), (390, 844)]:
            pg = await b.new_page(viewport={"width": vw[0], "height": vw[1]})
            pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
            pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" and "fonts.g" not in m.text and "ERR_" not in m.text else None)
            await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
            await pg.goto(URL + "#plan"); await pg.wait_for_timeout(300)
            await pg.click("[data-ex=integration]"); await pg.wait_for_timeout(200)
            h1 = await pg.inner_text("main h1"); print(vw[0], "plan h1:", h1)
            if "Integration" not in h1: errs.append("switch failed")
            for h in ["learn", "sheet", "practice", "cards", "mock", "math", "case", "glossary", "lesson-IE2", "lesson-IG1", "math-ssrop", "math-cpm", "practice-IF"]:
                await pg.evaluate(f"location.hash='#{h}'"); await pg.wait_for_timeout(120)
                txt = await pg.inner_text("main")
                if len(txt) < 80: errs.append(f"{h}: thin")
                if await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"): errs.append(f"{vw[0]} {h}: overflow")
                if h == "learn" and "Supply Chain Strategy" not in txt: errs.append("learn not integration")
                if h == "learn" and "Sourcing" in txt.split("\n")[0:5]: errs.append("core leaked")
                if vw[0] == 390 and h in ("lesson-IE2", "math-ssrop"): await pg.screenshot(path=f"/tmp/int_{h}.png")
            if vw[0] != 1024: continue
            await pg.evaluate("location.hash='#plan'"); await pg.wait_for_timeout(150); await pg.screenshot(path="/tmp/int_plan.png")
            # practice session on integration
            await pg.evaluate("location.hash='#practice'"); await pg.wait_for_timeout(100)
            await pg.click("#pgo"); await pg.wait_for_timeout(100)
            secs = set()
            for i in range(10):
                t = await pg.inner_text("#qbox .qmeta .tag >> nth=0"); secs.add(t.split("-")[0])
                await pg.click("#qbox .opt >> nth=0"); await pg.wait_for_timeout(40); await pg.click("#pnext"); await pg.wait_for_timeout(40)
            print("practice task prefixes:", secs)
            if secs != {"2"}: errs.append("practice served non-integration questions")
            # mock full: 150 questions, 165 minutes
            await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(100)
            await pg.click("[data-m=full]"); await pg.wait_for_timeout(150)
            m = await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1-mock'))")
            print("integration full mock:", len(m["ids"]), "q,", m["mins"], "min, exam", m["exam"], "all 2-x:", all(i.startswith("I") for i in m["ids"]))
            if len(m["ids"]) != 150 or m["mins"] != 165: errs.append("mock size/time")
            await pg.click("#msub"); await pg.wait_for_timeout(60); await pg.click("#dlg-ok"); await pg.wait_for_timeout(150)
            # switching back to core keeps core mock history separate
            await pg.click("[data-ex=core]"); await pg.wait_for_timeout(150)
            await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(100)
            hist = await pg.inner_text("main")
            print("core mock page mentions 165-question full:", "165" in hist)
            # math tools work in drill mode for every integration tool
            await pg.click("[data-ex=integration]"); await pg.wait_for_timeout(100)
            for t in await pg.evaluate("CPSM.math.filter(t=>t.sec.startsWith('I')).map(t=>t.id)"):
                await pg.evaluate(f"location.hash='#math-{t}'"); await pg.wait_for_timeout(60)
                await pg.click("[data-mode=drill]"); await pg.wait_for_timeout(40)
                ans = await pg.evaluate(f"(()=>{{return null}})()")
                await pg.fill("#guess", "1"); await pg.click("#chk"); await pg.wait_for_timeout(40)
                if not await pg.query_selector(".out .steps"): errs.append("drill " + t)
            # cards: complete a lesson, then review
            await pg.evaluate("location.hash='#lesson-IE1'"); await pg.wait_for_timeout(100); await pg.click("#ldone"); await pg.wait_for_timeout(60)
            await pg.evaluate("location.hash='#cards'"); await pg.wait_for_timeout(100); await pg.click("#kgo"); await pg.wait_for_timeout(80)
            term = await pg.inner_text("#card"); print("first integration card:", term.split("\n")[0])
            # case chapter
            await pg.evaluate("location.hash='#case'"); await pg.wait_for_timeout(80)
            print("case list:", (await pg.inner_text(".lesson-list")).split("\n")[0])
        # Leadership smoke test
        pg = await b.new_page(viewport={"width": 1024, "height": 1200})
        pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
        await pg.goto(URL + "#plan"); await pg.wait_for_timeout(300)
        await pg.click("[data-ex=leadership]"); await pg.wait_for_timeout(150)
        print("leadership h1:", await pg.inner_text("main h1"))
        for h in ["learn", "sheet", "lesson-LE3", "lesson-LF2", "case", "math", "math-scope3", "math-variance", "cards", "glossary"]:
            await pg.evaluate(f"location.hash='#{h}'"); await pg.wait_for_timeout(100)
            if len(await pg.inner_text("main")) < 80: errs.append("leadership thin " + h)
        await pg.evaluate("location.hash='#practice'"); await pg.wait_for_timeout(100); await pg.click("#pgo"); await pg.wait_for_timeout(100)
        t = await pg.inner_text("#qbox .qmeta .tag >> nth=0")
        if not t.startswith("3-"): errs.append("leadership practice served " + t)
        await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(100); await pg.click("[data-m=full]"); await pg.wait_for_timeout(150)
        m = await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1-mock'))")
        print("leadership full mock:", len(m["ids"]), "q,", m["mins"], "min; all L:", all(i.startswith("L") for i in m["ids"]))
        if len(m["ids"]) != 150: errs.append("leadership mock size")
        for t in await pg.evaluate("CPSM.math.filter(t=>t.sec.startsWith('L')).map(t=>t.id)"):
            await pg.evaluate(f"location.hash='#math-{t}'"); await pg.wait_for_timeout(50)
            if not await pg.query_selector("#mout .big"): errs.append("calc " + t)
        await pg.screenshot(path="/tmp/lead_math.png")
        # v4.0: two consecutive full forms per exam must not repeat questions
        for ex in ["integration", "leadership"]:
            await pg.click(f"[data-ex={ex}]"); await pg.wait_for_timeout(120)
            await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('cpsm-blueprint-v1'));if(s){s.mocks=[];localStorage.setItem('cpsm-blueprint-v1',JSON.stringify(s))}localStorage.removeItem('cpsm-blueprint-v1-mock')})()")
            await pg.reload(); await pg.wait_for_timeout(300)
            forms = []
            for k in range(2):
                await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(80)
                if await pg.query_selector("#mnew"): await pg.click("#mnew"); await pg.wait_for_timeout(80)
                await pg.click("[data-m=full]"); await pg.wait_for_timeout(120)
                forms.append(set(await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1-mock')).ids")))
                await pg.click("#msub"); await pg.wait_for_timeout(60); await pg.click("#dlg-ok"); await pg.wait_for_timeout(150)
            ov = len(forms[0] & forms[1]); print(ex, "two full forms:", [len(f) for f in forms], "overlap:", ov)
            if ov: errs.append(ex + " full forms overlap " + str(ov))
        print("ERRORS:", "\n".join(errs) if errs else "none")
        await b.close()
asyncio.run(main())
