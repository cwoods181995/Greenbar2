import asyncio, sys, json
from playwright.async_api import async_playwright
import pathlib
URL = (pathlib.Path(__file__).resolve().parent.parent / "dist/index.html").as_uri()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        errs = []
        for vw in [(1024, 1366), (390, 844)]:
            pg = await b.new_page(viewport={"width": vw[0], "height": vw[1]})
            pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
            pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" and "fonts.g" not in m.text and "ERR_" not in m.text else None)
            await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
            await pg.goto(URL); await pg.wait_for_timeout(300)
            for h in ["plan","learn","sheet","lesson-A1","lesson-D3","lesson-G2","practice","cards","mock","math","math-npv","math-ppa","case","case-0","case-6","glossary","about"]:
                await pg.evaluate(f"location.hash='#{h}'"); await pg.wait_for_timeout(120)
                txt = await pg.inner_text("main")
                if len(txt) < 80: errs.append(f"{h}: thin view")
                ow = await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
                if ow: errs.append(f"{vw[0]} {h}: horizontal overflow")
                if vw[0] == 390 and h in ("plan","lesson-D3","math-ppa"):
                    await pg.screenshot(path=f"/tmp/shot_{h}_{vw[0]}.png", full_page=False)
                if vw[0] == 1024 and h in ("plan","lesson-F2","practice"):
                    await pg.screenshot(path=f"/tmp/shot_{h}_{vw[0]}.png", full_page=False)
            if vw[0] != 1024: continue
            # lesson complete + practice from lesson
            await pg.evaluate("location.hash='#lesson-A1'"); await pg.wait_for_timeout(100)
            await pg.click("#ldone"); await pg.click("#lprac"); await pg.wait_for_timeout(150)
            for i in range(30):
                if await pg.query_selector("#pnext") is None and await pg.query_selector("#qbox .opt:not([disabled])") is None: break
                o = await pg.query_selector("#qbox .opt:not([disabled])")
                if o: await o.click(); await pg.wait_for_timeout(60)
                await pg.screenshot(path="/tmp/shot_q.png") if i == 0 else None
                n = await pg.query_selector("#pnext")
                if n: await n.click(); await pg.wait_for_timeout(60)
            print("practice end:", (await pg.inner_text("main h1")))
            # cards
            await pg.evaluate("location.hash='#cards'"); await pg.wait_for_timeout(100)
            await pg.click("#kgo"); await pg.wait_for_timeout(100)
            for i in range(4):
                await pg.click("#card"); await pg.wait_for_timeout(50)
                await pg.click(".grade button[data-g='2']"); await pg.wait_for_timeout(50)
            print("cards ok:", await pg.inner_text(".tag") if await pg.query_selector(".tag") else "")
            # mock sprint
            await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(100)
            await pg.click("[data-m=sprint]"); await pg.wait_for_timeout(100)
            n = await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1-mock')).ids.length")
            for i in range(n):
                await pg.click("#mbox .opt >> nth=0"); await pg.wait_for_timeout(20)
                if i < n-1: await pg.click("#mnext"); await pg.wait_for_timeout(20)
            await pg.screenshot(path="/tmp/shot_mock.png")
            await pg.click("#msub"); await pg.wait_for_timeout(100); await pg.click("#dlg-ok"); await pg.wait_for_timeout(200)
            print("mock:", n, await pg.inner_text("main h1"))
            await pg.screenshot(path="/tmp/shot_mockres.png")
            # math drill each tool
            tools = await pg.evaluate("CPSM.math.map(t=>t.id)")
            for t in tools:
                await pg.evaluate(f"location.hash='#math-{t}'"); await pg.wait_for_timeout(60)
                big = await pg.inner_text("#mout .big")
                await pg.click("[data-mode=drill]"); await pg.wait_for_timeout(60)
                ans = await pg.evaluate(f"(()=>{{const t=CPSM.math.find(x=>x.id=='{t}');return null}})()")
                await pg.fill("#guess", "1"); await pg.click("#chk"); await pg.wait_for_timeout(60)
                if await pg.query_selector(".out .steps") is None: errs.append("math drill no steps " + t)
            print("math tools:", len(tools))
            # case answer
            await pg.evaluate("location.hash='#case-0'"); await pg.wait_for_timeout(80)
            await pg.click("[data-cq] .opt >> nth=0"); await pg.wait_for_timeout(80)
            print("case expl:", bool(await pg.query_selector("[data-cq] .expl")))
            # report a problem on the answered case question
            await pg.click("[data-rep] >> nth=0"); await pg.wait_for_timeout(80)
            await pg.fill("#dlg-in", "Test note: option wording unclear"); await pg.click("#dlg-ok"); await pg.wait_for_timeout(80)
            await pg.evaluate("location.hash='#about'"); await pg.wait_for_timeout(100)
            print("reports listed:", await pg.evaluate("document.querySelectorAll('#replist li').length"))
            # two full mocks must not repeat questions
            ids = []
            await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('cpsm-blueprint-v1'));s.mocks=[];localStorage.setItem('cpsm-blueprint-v1',JSON.stringify(s));localStorage.removeItem('cpsm-blueprint-v1-mock')})()")
            await pg.reload(); await pg.wait_for_timeout(300)
            for k in range(3):
                await pg.evaluate("location.hash='#mock'"); await pg.wait_for_timeout(80)
                if await pg.query_selector("#mnew"): await pg.click("#mnew"); await pg.wait_for_timeout(80)
                await pg.click("[data-m=full]"); await pg.wait_for_timeout(100)
                cur = await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1-mock')).ids")
                ids.append(set(cur))
                await pg.click("#msub"); await pg.wait_for_timeout(60); await pg.click("#dlg-ok"); await pg.wait_for_timeout(150)
            print("full mock sizes:", [len(x) for x in ids], "overlap 1-2:", len(ids[0] & ids[1]), "| form 3 reuses", len(ids[2] & (ids[0] | ids[1])), "(pool exhausted, expected)")
            st = await pg.evaluate("JSON.parse(localStorage.getItem('cpsm-blueprint-v1'))")
            print("state q:", len(st["q"]), "cards:", len(st["cards"]), "mocks:", len(st["mocks"]))
            await pg.evaluate("location.hash='#plan'"); await pg.wait_for_timeout(100)
            await pg.screenshot(path="/tmp/shot_plan_after.png")
        print("ERRORS:", "\n".join(errs) if errs else "none")
        await b.close()
asyncio.run(main())
