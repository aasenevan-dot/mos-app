#!/usr/bin/env python3
"""Data integrity sweep. Catches the class of mistake a blanket find-and-replace makes:
emptied fields, orphaned keys, duplicate rows, tags that leaked provenance back in.
Run any time the data files are edited:  python3 qc.py
"""
import json, re, subprocess, tempfile, pathlib, sys

ROOT = pathlib.Path(__file__).parent
problems, notes = [], []

def js(part, names):
    src = (ROOT/"build"/part).read_text(encoding="utf-8")
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(src + "\nconsole.log(JSON.stringify({" + ",".join(names) + "}));")
        tmp = f.name
    return json.loads(subprocess.check_output(["node", tmp], text=True))

food = js("4-data-food.js", ["MENU","ALLERGENS","LEADS","RECIPES","SPECIALS_ON",
                             "SPECIALS_ROTATION","SPECIALS_PAST","SOTD","SOUPS_STANDING",
                             "OFFMENU","PROTOCOL","DRESSINGS","TEMPS","ALLERGEN_LIST","ENHANCE"])
wine = js("2-data-wine.js", ["WINES","WINE_MOVE","PAIRINGS","WINE_TYPES"])
drink = js("3-data-drinks.js", ["COCKTAILS","BEER"])
photos = json.loads((ROOT/"build/5d-data-photos.js").read_text(encoding="utf-8")
                    .split("const PHOTOS=",1)[1].rstrip().rstrip(";"))

MENU = food["MENU"]
names = [i[0] for items in MENU.values() for i in items]

# 1. no empty required fields
for sec, items in MENU.items():
    for i in items:
        if not i[0]: problems.append(f"menu item with no name in {sec}")
        if not i[1]: problems.append(f"{i[0]}: price is empty")
        if not i[2]: problems.append(f"{i[0]}: description is empty")

# 2. duplicate dish names inside a section
for sec, items in MENU.items():
    seen = {}
    for i in items:
        seen[i[0]] = seen.get(i[0], 0) + 1
    for n, c in seen.items():
        if c > 1: problems.append(f"{sec}: '{n}' listed {c} times")

# 3. every photo and lead must point at a real dish
special_names = {s[0] for s in food["SPECIALS_ON"]} | {s[0] for s in food["SPECIALS_ROTATION"]} \
                | {s[0] for s in food["SPECIALS_PAST"]}
enhance_names = {e[0] for e in food["ENHANCE"]}   # the Enhancements table shows thumbs too
for k in photos:
    if k not in names and k not in special_names and k not in enhance_names:
        problems.append(f"PHOTOS key '{k}' matches no menu item, special or enhancement")
for k in food["LEADS"]:
    if k not in names and k not in special_names:
        problems.append(f"LEADS key '{k}' matches no menu item or special")

# 4. allergen flags must all be in the legend
legend = set(food["ALLERGEN_LIST"])
for r in food["ALLERGENS"]:
    if not r[1]: problems.append(f"allergen row '{r[0]}' has no price")
    for f in r[2]:
        if f not in legend: problems.append(f"'{r[0]}' uses undeclared allergen '{f}'")

# 5. no provenance stamps in anything that renders
stamp = re.compile(r"(confirmed \d|per Evan|Evan \d|photo[- ]confirmed|added \d/\d|"
                   r"updated \d/\d|as of \d/\d|Menu marks)", re.I)
def scan(label, blob):
    for m in set(stamp.findall(json.dumps(blob, ensure_ascii=False))):
        problems.append(f"{label} still contains a provenance stamp: '{m}'")
scan("MENU", MENU); scan("ALLERGENS", food["ALLERGENS"])
scan("SPECIALS_ON", food["SPECIALS_ON"]); scan("LEADS", food["LEADS"])
scan("WINES", wine["WINES"]); scan("COCKTAILS", drink["COCKTAILS"])

# 6. the wine move must point at wines that exist
wnames = [w["n"] for w in wine["WINES"]]
def near(t):
    t = re.sub(r"[^a-z0-9]", "", t.lower())
    return any(t[:18] in re.sub(r"[^a-z0-9]", "", n.lower()) for n in wnames)
for row in wine["WINE_MOVE"]["glass"] + wine["WINE_MOVE"]["bottle"]:
    if not near(row[0]): problems.append(f"WINE_MOVE names a wine not on the list: {row[0]}")

# 7. specials should not repeat between running and past
on = {s[0] for s in food["SPECIALS_ON"]} | {s[0] for s in food["SPECIALS_ROTATION"]}
for s in food["SPECIALS_PAST"]:
    if s[0] in on: problems.append(f"'{s[0]}' is both running and archived")

# 8. soup archive: no duplicates
sn = [s[0] for s in food["SOTD"]]
for n in set(sn):
    if sn.count(n) > 1: problems.append(f"soup '{n}' logged {sn.count(n)} times")

# 9. sanity counts worth eyeballing
notes.append(f"menu items {len(names)} · allergen rows {len(food['ALLERGENS'])} · photos {len(photos)}")
notes.append(f"leads {len(food['LEADS'])} · soups logged {len(food['SOTD'])} · protocol steps {len(food['PROTOCOL'])}")
notes.append(f"wines {len(wnames)} · cocktails {len(drink['COCKTAILS'])} · beers {len(drink['BEER'])}")
missing = [n for n in names if n not in photos]
notes.append(f"dishes without a photo: {len(missing)}")

for n in notes: print("   " + n)
# Retired cocktails stay retired. RETIRED_COCKTAILS (3-data-drinks.js) lists every drink that
# came off the menu; no shipped text may still name one, so a server is never taught or quizzed
# on a drink the bar no longer makes. The list itself is the one allowed mention.
_drk = js("3-data-drinks.js", ["COCKTAILS","DRINK_PITCH","RETIRED_COCKTAILS"])
_retired = _drk["RETIRED_COCKTAILS"]
_live = {c["n"] for c in _drk["COCKTAILS"]}
for n in _retired:
    if n in _live: problems.append(f"{n!r} is both on the menu and in RETIRED_COCKTAILS")
_ret_src = [ROOT/"build"/f for f in ("2-data-wine.js","3-data-drinks.js","4-data-food.js",
            "5-data-quiz.js","5b-data-sched.js","5c-data-book.js","5e-data-deck.js",
            "5g-data-es.js","6-app.js")] + [ROOT/"book.md", ROOT/"mkdeck.js",
            ROOT/"quiz-bank.json", ROOT/"quiz-es.json"]
for path in _ret_src:
    if not path.exists(): continue
    txt = path.read_text(encoding="utf-8")
    txt = re.sub(r"const RETIRED_COCKTAILS = \[.*?\];", "", txt, flags=re.S)
    for n in _retired:
        if n in txt or n.replace("&", "&amp;") in txt:
            problems.append(f"{path.name} still names the retired cocktail {n!r}")
# every drink a recommendation lane names must be on the menu (the lanes feed the greet picks)
for lane, picks in _drk["DRINK_PITCH"]:
    for d in re.split(r",\s*(?:or\s+)?|\s+or\s+", re.sub(r"\(.*?\)|ala mode", "", picks)):
        d = d.strip()
        if d and d not in _live and d not in ("Bud Zero",):
            problems.append(f"DRINK_PITCH lane {lane!r} names {d!r}, which is not in COCKTAILS")

# every suggested pairing on a cocktail card names a dish that is on the food menu
_menu_names = set(names)
for _c in _drk["COCKTAILS"]:
    for _pr in (_c.get("pair") or []):
        if _pr[0] not in _menu_names:
            problems.append(f"{_c['n']} pairs with {_pr[0]!r}, which is not on the food menu")

# easy sells must name exact wines; every rotating special needs an allergen row
_es = js("2-data-wine.js", ["EASY_SELLS"])["EASY_SELLS"]
for _n, _why in _es:
    if _n not in wnames: problems.append(f"EASY_SELLS names {_n!r}, which is not an exact WINES name")
_arows = {r[0] for r in food["ALLERGENS"]}
for _s in food["SPECIALS_ROTATION"]:
    if _s[0] not in _arows: problems.append(f"rotating special {_s[0]!r} has no allergen row")


if problems:
    print(f"\nQC FAILED — {len(problems)} problem(s):")
    for p in problems: print("  - " + p)
    sys.exit(1)

# ---------------------------------------------------------------------------
# Cross-file agreement. The menu/allergen data lives in 4-data-food.js, but the
# things servers STUDY from -- the quiz answer key, the Mo's Book, the training
# deck -- carry their own copies. Three of those copies went stale without anyone
# noticing: the Porterhouse was $170 in one place and $150 in three, the Tomahawk
# $140 against $180, and the whole steak-temperature ladder was corrected in the
# menu but left one doneness step off everywhere a server actually revises from.
# A server quoting a price $20 low, or describing the wrong steak, is exactly what
# this app exists to prevent, so it is worth failing the build over.
# ---------------------------------------------------------------------------
import re as _re
def _nocomments(t):
    """Strip JS comments before checking. The comment in 4-data-food.js that EXPLAINS the
    old temperature bug quotes the wrong wording verbatim, and the guard was flagging the
    explanation as the defect."""
    t = _re0.sub(r"/\*.*?\*/", " ", t, flags=_re0.S)
    return _re0.sub(r"(?m)^\s*//.*$", " ", t)

import re as _re0
_files = {n: _nocomments((ROOT / "build" / n).read_text()) for n in
          ["4-data-food.js", "5-data-quiz.js", "5c-data-book.js", "5e-data-deck.js"]}

# (label, regex, the value every file must agree on, files allowed to differ and why)
_AGREE = [
    # the window has to reach past the whole breakdown sentence -- "Porterhouse break down?
    # ... 22 oz NY strip + a 12 oz filet + a 10 oz bone, $150" is 62 chars, and a 40-char
    # window silently matched nothing at all
    # A bounded "." window, not [^"<]: the quiz phrases it as
    #   Porterhouse break down?",o:["USDA Choice: ... a 10 oz bone, $150
    # so the run between the name and the price contains quotes and brackets, and a class
    # that excluded them matched nothing while looking like it worked.
    ("48 oz Porterhouse price", r"Porterhouse.{0,160}?\$(1\d\d)", "180",   # 10/29 Evan: porterhouse is $180
     {"4-data-food.js"}),          # food.js also carries the archive note about the old $180 name
    # food.js is exempt on both: it is the file that carries the history -- the retired
    # "Australian Wagyu Tuesday" $180 package, and the old "Australian Wagyu Porterhouse at $180"
    # name. Those are deliberate archive entries, not stale copies.
    ("Mo's Tomahawk price", r"Mo's Tomahawk(?! Filet).{0,160}?\$(1\d\d)", "150",   # 10/29 Evan: tomahawk $150
     {"4-data-food.js"}),
]
for label, rx, want, skip in _AGREE:
    for name, txt in _files.items():
        if name in skip:
            continue
        for m in _re.finditer(rx, txt):
            if m.group(1) != want:
                problems.append(f"{label}: {name} says ${m.group(1)}, everything else says ${want}")

# the study surfaces must teach the ladder in 4-data-food.js, not the pre-correction one
# The corrected ladder renamed the second step Rare -> "Center Rare" and moved every
# description down one. Guard on BOTH the prose forms AND the deck's HTML-split card form
# ("Medium" as a card title with "warm pink" as its body) -- the deck slipped past a
# prose-only guard once because it splits name and description across <h4>/<p> tags. Also
# scan the Spanish file, since a stale translation of the old ladder is just as wrong.
import re as _reT
_files_es = dict(_files); _files_es["5g-data-es.js"] = (ROOT / "build" / "5g-data-es.js").read_text()
_OLD_TEMPS = [
    "medium warm pink", "Medium is warm pink", "Medium: warm pink",
    "medium well slight pink", "Medium well is slight", "Medium well: slight",
    # the deck renders cards as HTML <h4>name</h4><p>body</p>, so match THAT form -- a
    # prose-only guard slipped past it once
    r'<h4>Medium</h4><p>warm pink', r'<h4>Medium well</h4><p>slight',
    r'<h4>Blue rare</h4>', r'<h4>Rare</h4><p>cool red',
    # the old summary string and any Spanish echo of it
    "medium rare warm red; medium warm pink",
]
for name, txt in _files_es.items():
    for phrase in _OLD_TEMPS:
        if _reT.search(phrase, txt):
            problems.append(f"pre-correction steak temperature wording in {name}: {phrase!r}")

# A dish the menu marks GF must not also carry a gluten allergen flag -- the two surfaces
# would tell a celiac opposite things. Molten Lava Cake did exactly that.
import re as _reG
_food = _files["4-data-food.js"]
_gf_menu = set(_reG.findall(r'\["([^"]+)","[^"]*","[^"]*","GF"\]', _food))
for m in _reG.finditer(r'\["([^"]+)","[^"]*",\[([^\]]*)\],"[^"]*"\]', _food):
    dish, tags = m.group(1), m.group(2)
    if dish in _gf_menu and '"gluten"' in tags:
        problems.append(f"{dish!r} is tagged GF on the menu but its allergen flags include gluten")


# Evan 12/7: every wine names its grape, region, producer and year, every time.
# WINE_ID carries the four facts and the opening line the pitch is said with.
_wid = js("2-data-wine.js", ["WINES","WINE_ID"])
_wn = {w["n"] for w in _wid["WINES"]}
for _w in _wid["WINES"]:
    _d = _wid["WINE_ID"].get(_w["n"])
    if not _d:
        problems.append(f"{_w['n']!r} has no WINE_ID entry (grape, region, producer, year)"); continue
    for _k in ("g","r","p","y","say"):
        if not (_d.get(_k) or "").strip():
            problems.append(f"{_w['n']!r} WINE_ID is missing {_k}")
    _yr = re.findall(r"(?:19|20)\d\d", _d.get("y",""))
    _say = _d.get("say","").lower()
    if not _d.get("chk"):
        if _yr and not any(y in _say for y in _yr):
            problems.append(f"{_w['n']!r} opening line does not say the year")
        # an aged tawny has no vintage; its age statement ("ten years old") is the year
        if not _yr and "non vintage" not in _say and "nonvintage" not in _say and "years old" not in _say:
            problems.append(f"{_w['n']!r} opening line does not say the year or non vintage")
# Drinks off the printed menu (12/11) live only in DRINKS_OFF / WINES_OFF, shown in the
# Reference & Archive accordion. No live list may carry one, and no lesson, quiz or pitch may
# teach one. "Goose Island" and "The Prisoner" are skipped in the text scan because a beer
# (Goose Island 312) and a wine (The Prisoner) on the menu share those names.
_off = js("3-data-drinks.js", ["COCKTAILS","SPIRITS","DRINKS_OFF"])
_offw = js("2-data-wine.js", ["WINES","WINES_OFF","WINE_ID"])
_offn = ([c["n"] for c in _off["DRINKS_OFF"]["cocktails"]] + [w["n"] for w in _offw["WINES_OFF"]]
         + [r[0] for rows in _off["DRINKS_OFF"]["spirits"].values() for r in rows])
_livenames = ({c["n"] for c in _off["COCKTAILS"]} | {w["n"] for w in _offw["WINES"]}
              | {r[0] for rows in _off["SPIRITS"].values() for r in rows})
for _n in _offn:
    if _n in _livenames: problems.append(f"{_n!r} is both on a live list and in the off-menu archive")
for _w in _offw["WINES_OFF"]:
    if _w["n"] not in _offw["WINE_ID"]: problems.append(f"archived wine {_w['n']!r} has no WINE_ID entry")
_scan = [n for n in _offn if n not in ("Goose Island", '"The Prisoner"')]
for path in [ROOT/"build"/f for f in ("4-data-food.js","5-data-quiz.js","5c-data-book.js",
             "5e-data-deck.js","5k-data-tonight.js","6-app.js")] + [ROOT/"book.md", ROOT/"mkdeck.js"]:
    if not path.exists(): continue
    txt = path.read_text(encoding="utf-8")
    for n in _scan:
        if n in txt or n.replace("&", "&amp;") in txt:
            problems.append(f"{path.name} still names {n!r}, which is off the printed menu")
_wn |= {w["n"] for w in _offw["WINES_OFF"]}
for _n in _wid["WINE_ID"]:
    if _n not in _wn:
        problems.append(f"WINE_ID names {_n!r}, which is not an exact WINES name")

if problems:
    print(f"\nQC FAILED — {len(problems)} problem(s):")
    for p in problems: print("  - " + p)
    sys.exit(1)

print("\nQC CLEAN — no empty fields, no orphans, no duplicates, no stamps.")
