import sys
from playwright.sync_api import sync_playwright

DIST = "/home/hatch/workspace/projects/fiverr_portfolio/staging/spice-garden-v3/dist"
OUT = "/home/hatch/workspace/projects/fiverr_portfolio/staging/spice-garden-v3/verify-v3"
URL = "http://127.0.0.1:8471/spice-garden-v3/"

errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
                          args=["--no-sandbox", "--disable-dev-shm-usage"])
    pg = b.new_page()
    pg.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    pg.on("requestfailed", lambda r: errors.append(f"reqfail: {r.url}"))
    pg.set_viewport_size({"width": 1440, "height": 900})
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(800)
    pg.screenshot(path=f"{OUT}/v3-desktop-full.png", full_page=True)
    # section slices on desktop
    for name, sel in [("hero", "#top"), ("menu", "#menu"), ("deals", "#deals"),
                      ("reviews", "#reviews"), ("visit", "#visit"), ("footer", "footer")]:
        el = pg.locator(sel)
        el.screenshot(path=f"{OUT}/v3-desk-{name}.png")
    # horizontal overflow check
    ow = pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
    print("desktop horizontal overflow:", ow)
    # mobile
    pg.set_viewport_size({"width": 390, "height": 844})
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(800)
    pg.screenshot(path=f"{OUT}/v3-mobile-full.png", full_page=True)
    for name, sel in [("hero", "#top"), ("menu", "#menu"), ("deals", "#deals"),
                      ("reviews", "#reviews"), ("visit", "#visit"), ("footer", "footer")]:
        pg.locator(sel).screenshot(path=f"{OUT}/v3-mob-{name}.png")
    ow = pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
    print("mobile horizontal overflow:", ow)
    b.close()
print("ERRORS:" if errors else "NO CONSOLE/REQUEST ERRORS")
for e in errors:
    print(" ", e)
