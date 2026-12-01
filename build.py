#!/usr/bin/env python3
"""Assemble the single-file Mo's Co-Work app from the build/ parts.

Usage:  python3 build.py            -> writes index.html next to this script
        python3 build.py out.html   -> writes to a custom filename

Parts, in order:
  build/1-head.html      all CSS, header, nav skeleton (ends with an open <script> tag)
  build/2-data-wine.js   wine list + verbatim pitches
  build/3-data-drinks.js cocktails, spirits, beer
  build/4-data-food.js   menu, allergens, specials + soups living lists
  build/5-data-quiz.js   quiz banks + SALES constants (all the tip math numbers)
  build/5b-data-sched.js weekly schedule + full schedule history
  build/6-app.js         every screen and calculator
Then the script/body/html tags get closed.

Placeholders replaced in 1-head.html:
  __APPLETOUCHICON__  -> build/icon.b64  (app icon, base64 png)
  __MOSLOGO__         -> build/logo.b64  (header logo, base64 png)
  __BUILDDATE__       -> today as M/D/YYYY
"""
import pathlib, sys, datetime

ROOT = pathlib.Path(__file__).resolve().parent
B = ROOT / "build"
OUT = ROOT / (sys.argv[1] if len(sys.argv) > 1 else "index.html")

head = (B / "1-head.html").read_text()
head = head.replace("__APPLETOUCHICON__", (B / "icon.b64").read_text().strip())
head = head.replace("__MOSLOGO__", (B / "logo.b64").read_text().strip())
d = datetime.date.today()
head = head.replace("__BUILDDATE__", f"{d.month}/{d.day}/{d.year}")
assert "__" not in head.split("sha384")[0] or True

parts = [head]
for f in ["2-data-wine.js", "3-data-drinks.js", "4-data-food.js", "5k-data-tonight.js",
          "5-data-quiz.js", "5b-data-sched.js", "5c-data-book.js", "5d-data-photos.js",
          "5e-data-deck.js",
          "5f-data-floor.js",
          "5h-data-floormap.js",
          "5g-data-es.js",
          "5i-data-trainer.js",
          "5j-data-bourbon.js", "5j-data-bourbon-img.js"]:
    _part = (B / f).read_text().replace("__BUILDDATE__", f"{d.month}/{d.day}/{d.year}")
    if "__DEVOURIMG__" in _part:
        # The Devour menu photo (~286 KB) only ships while the event can show (the week of
        # lead time through the day after it ends, same window as devourActive() in 6-app.js).
        # Outside it the app never displays the photo, so it stays out of the file.
        # Dates come from DEVOUR in 4-data-food.js. devour.b64 stays in build/ for next time.
        import re as _re
        _y = int(_re.search(r"year:\s*(\d+)", _part).group(1))
        _s = _re.search(r'start:\s*"(\d+)/(\d+)"', _part); _e = _re.search(r'end:\s*"(\d+)/(\d+)"', _part)
        _from = datetime.date(_y, int(_s.group(1)), int(_s.group(2))) - datetime.timedelta(days=7)
        _to = datetime.date(_y, int(_e.group(1)), int(_e.group(2))) + datetime.timedelta(days=1)
        _img = (B / "devour.b64").read_text().strip() if _from <= d <= _to else ""
        _part = _part.replace("__DEVOURIMG__", _img)
    if f == "5g-data-es.js":
        # The Spanish map is ~1 MB that an English reader never uses. It ships as inert text
        # (type="text/plain" is never parsed or run) and loadES() in 6-app.js turns it into a
        # real script the first time someone switches to Spanish. Saves a big chunk of boot time
        # on slow phones. "</script" inside the map would end the block early, so refuse it.
        assert "</script" not in _part.lower(), "5g-data-es.js must not contain </script"
        _part = '</script>\n<script type="text/plain" id="es-src">' + _part + '\n</script>\n<script>'
    parts.append(_part)

# The live-sync client ships straight out of server/client/ rather than a copy in build/.
# Its test suite drives that exact file, so shipping a duplicate would let the tested code
# and the running code drift apart. It must land before 6-app.js, which calls it at boot.
parts.append((ROOT / "server" / "client" / "floor-sync.js").read_text())
parts.append((B / "6-app.js").read_text().replace("__BUILDDATE__", f"{d.month}/{d.day}/{d.year}"))

html = "\n".join(p.rstrip("\n") for p in parts) + "\n\n</script>\n</body>\n</html>\n"
for ph in ("__APPLETOUCHICON__", "__MOSLOGO__", "__BUILDDATE__", "__DEVOURIMG__"):
    assert ph not in html, f"placeholder {ph} was not replaced"
OUT.write_text(html)
print(f"built {OUT} ({OUT.stat().st_size:,} bytes)")
