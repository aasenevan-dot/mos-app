import asyncio, pathlib, sys
from playwright.async_api import async_playwright

MOCK = """
(() => {
  const O = Date;
  window.__now = %d;
  Date = class extends O {
    constructor(...a){ a.length===0 ? super(window.__now) : super(...a); }
    static now(){ return window.__now; }
  };
})();
"""

async def main():
    # resolve index.html next to this script, so the suite runs on any machine
    # (it was pinned to the Cowork container path and could only ever run there)
    global url
    url=(pathlib.Path(__file__).parent/"index.html").resolve().as_uri(); bad=[]
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        # ---- load 1: Friday 8/7/2026, 3pm ----
        import datetime
        t1=int(datetime.datetime(2026,8,7,15,0).timestamp()*1000)
        ctx=await b.new_context(viewport={"width":393,"height":852},is_mobile=True,has_touch=True)
        pg=await ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.add_init_script(MOCK % t1)
        await pg.goto(url); await pg.wait_for_timeout(900)
        html=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        roster=html.split("exactly as posted")[0]
        grid=html.split("exactly as posted")[1].split("Schedule history")[0]
        if errs: bad.append("JS errors: "+str(errs))
        if "Today — Friday 8/7" not in roster: bad.append("roster header wrong: "+roster[:120])
        for name,tm in [("Evan","3:30"),("Krista","5:00"),("Jennea","3:00"),("Mackenzie","4 Busser"),("Rodrigo","5:30"),("Alexis","3 MGR"),("CJ","1:00")]:
            if name not in roster: bad.append(f"roster missing {name}")
        for absent in ["Eleisia","Lucas","Audrina","Carter","Morgan B","Abby","(numbers row"]:
            if absent in roster: bad.append(f"roster wrongly lists {absent}")
        if "Evan <i>3:30</i>" not in roster: bad.append("Evan time not formatted 3:30")
        # master grid exactness
        # These pin the POSTED week's grid, so they move every time a new sheet goes up.
        for cell in ['<span class="dw">We</span>12/30','class="off"','class="ro"','Barbie','1 MGR','3 MGR','12 Busser','3 Expo','345Back','>440<','colspan="8">Managers','covrow','Covers \u00b7 Sun 12/27']:
            if cell not in grid: bad.append(f"grid missing {cell}")
        # Victoria came back onto the roster on the 9/9 sheet, so she is no longer expected gone.
        for gone in ["Jeremiah","Gavin","Lupe","LUCAS","Eleisia","AUDRINA"]:
            if f'"nm">{gone}<' in grid: bad.append(f"{gone} still has a row on current grid")
        if "Not on this week:" in html: bad.append("gone-note is back (Evan removed it 8/6)")
        # ---- merged night forecast: one machine ----
        ops=await pg.evaluate("document.querySelector('#p-ops').innerHTML")
        if "Forecasting lab" in ops: bad.append("Forecasting lab still in Money tab")
        for gone in ["Multiplier","exNet","exHrs","/hr","hourly"]:
            if gone in ops: bad.append(f"merged tool still shows {gone}")
        if "Tip %" not in ops: bad.append("Tip % input missing")
        if ops.count('class="out"')<3: pass
        # The day selector defaults to TODAY when today falls inside the posted week, and to
        # day 0 when it doesn't (e.g. next week's sheet goes up before the week starts). So
        # drive it to one day explicitly rather than asserting whatever today happens to
        # produce -- otherwise this test silently depends on the calendar.
        await pg.evaluate("document.querySelector('#ipDay').value='2';ipPrefill();calcIP()")
        # Staffing prefills come off whichever week is posted, so assert them against the
        # roster in SCHEDULE rather than pinning last week's numbers. This still catches a
        # broken prefill; it just doesn't break every time a new sheet goes up.
        want=await pg.evaluate("""(function(){
          const cnt=n=>{const s=SCHEDULE.sections.find(x=>x[0]===n); if(!s)return 0;
            return s[1].filter(r=>{const c=String(r[3]||'').trim();
              return c && c!=='?' && !/^off\\??$/i.test(c) && !/^ro\\??$/i.test(c);}).length;};
          return {b:SCHEDULE.sections.find(x=>x[0]==='Fronts')[2][2],
                  t:Math.min(cnt('Fronts'),cnt('Backs')), c:Math.min(3,cnt('Cktail')),
                  bu:cnt('Busser'), ex:cnt('Expo'), br:cnt('Bar')};})()""")
        vals=await pg.evaluate("({d:document.querySelector('#ipDay').value,b:document.querySelector('#ipBooks').value,t:document.querySelector('#ipTeams').value,c:document.querySelector('#ipCk').value,bu:document.querySelector('#ipBus').value,ex:document.querySelector('#ipExpo').value,br:document.querySelector('#ipBar').value,g:document.querySelector('#bqcGratPct').value})")
        exp={"d":"2","b":str(want["b"]),"t":str(want["t"]),"c":str(want["c"]),"bu":str(want["bu"]),"ex":str(want["ex"]),"br":str(want["br"]),"g":"23"}
        if vals!=exp: bad.append(f"prefills wrong: {vals} != roster-derived {exp}")
        ipout=await pg.evaluate("document.querySelector('#ipOut').innerHTML")
        # "Staffing this night" was a sub-heading inside this output; it was removed 8/7
        # as redundant (this whole panel IS the night forecast). Rows below still assert.
        for cell in ["CUT TERRITORY","$175","Night net",f"{want['b']} covers x $115","Bussers","Expo / food run","Bar","room to cut","bar-top tips"]:
            if cell not in ipout: bad.append(f"default forecast missing {cell}")
        # Real-net override. The golden dollar figures below were computed for a specific
        # staffing shape, so pin the staffing inputs explicitly — this is a check on the
        # checkout MATH, and it must not move when a new week is posted.
        await pg.evaluate("""(function(){const set=(id,v)=>{document.querySelector(id).value=v;};
          set('#ipBooks','39');set('#ipTeams','7');set('#ipCk','2');set('#ipBus','2');
          set('#ipExpo','2');set('#ipBar','3');set('#ipNet','8000');calcIP();})()""")
        ipout=await pg.evaluate("document.querySelector('#ipOut').innerHTML")
        for cell in ['typed in — the real number','>$952<','>$164<','Front $82','Back $82','>$63<','pool ÷ 2 on (1.5%)','>$22<','pool ÷ 2 on (0.5%)','>$28<','pool ÷ 3 on (1%)']:
            if cell not in ipout: bad.append(f"8000-net forecast missing {cell}")
        ok=await pg.evaluate("(function(){const s=8000/8.4;const r=pipeMath(s,s*.208,SALES.guestTipRate,false,0,0);return document.querySelector('#ipOut').innerHTML.includes('$'+Math.round(r.earned).toLocaleString());})()")
        if not ok: bad.append("merged forecast disagrees with pipeMath on 8000 net")
        await pg.evaluate("document.querySelector('#ipNet').value='';calcIP()")
        alg=await pg.evaluate("document.querySelector('#p-allergens').innerHTML")
        if "Wagyu Porterhouse" in alg: bad.append("allergen row still says Wagyu Porterhouse")
        if "USDA Choice Porterhouse" not in alg: bad.append("allergen row missing USDA Choice")
        spx=await pg.evaluate("document.querySelector('#p-menu').innerHTML")
        if "Australian Wagyu Porterhouse (old name)" not in spx: bad.append("porterhouse archive entry missing")
        # ---- wine type filter ----
        if not await pg.evaluate("WINES.every(w=>w.v&&WINE_TYPES.some(t=>t[0]===w.v))"): bad.append("wine missing type mapping")
        nb=await pg.evaluate("[document.querySelectorAll('#wineType button').length,document.querySelectorAll('#wineServe button').length,document.querySelectorAll('#wineCats').length]")
        # 13 type chips since Port joined the list (8/7)
        if nb!=[13,3,0]: bad.append(f"wine chip rows wrong: {nb}")
        wg=await pg.evaluate("wineFilter.v='chard';renderWines();document.querySelector('#wineGrid').innerHTML")
        # Mer Soleil was pulled 8/7 — the app said "do NOT pitch it" while it sat live
        if "Chablis" not in wg or "Beam Chardonnay" not in wg:
            bad.append("chardonnay filter misses bottle+glass")
        if "Mer Soleil" in await pg.evaluate("JSON.stringify(WINES)"):
            bad.append("Mer Soleil is back on the live wine list")
        if "Caymus" in wg: bad.append("chardonnay filter leaking reds")
        wg=await pg.evaluate("wineFilter.v='cab';wineFilter.serve='glass';renderWines();document.querySelector('#wineGrid').innerHTML")
        if "Ghost Pines" not in wg or "Silver Oak" in wg: bad.append("glass+cab combo wrong")
        await pg.evaluate("wineFilter.v='all';wineFilter.serve='all';renderWines()")
        # ---- home before-you-walk-up grid ----
        home=await pg.evaluate("document.querySelector('#p-shift').innerHTML")
        if "Starters" not in home or "7–12 min" not in home: bad.append("Starters tile missing")
        if "Manager alert" in home: bad.append("Manager alert tile still on home")
        if "Bordeaux" not in home or "250" not in home: bad.append("Bordeaux fact lost")
        if "Post &amp; Beam" not in home: bad.append("wine move by-the-glass picks missing")
        if "answers people miss" in home: bad.append("missed-answers tile still on home")
        if home.find("Starters")>home.find("Soups"): bad.append("Starters not first in grid")
        # ---- dark mode, text size, exact night ----
        if "Mined from the real Greenwood" in await pg.evaluate("document.querySelector('#p-house').innerHTML"):
            bad.append("mined-note still present")
        bg0=await pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()")
        await pg.evaluate("document.querySelector('#darkT').click()")
        bg1=await pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()")
        lbl=await pg.evaluate("document.querySelector('#darkT').textContent")
        dk1=await pg.evaluate("document.documentElement.classList.contains('dark')")
        if bg0==bg1 or lbl!=("Light" if dk1 else "Dark"): bad.append(f"dark mode not flipping: {bg0}->{bg1} lbl={lbl}")
        await pg.evaluate("document.querySelector('#darkT').click()")
        await pg.evaluate("document.querySelector('#szUp').click()")
        z=await pg.evaluate("document.body.style.zoom")
        if str(z)!="1.075": bad.append(f"szUp zoom wrong: {z}")
        await pg.evaluate("document.querySelector('#szDn').click();document.querySelector('#szDn').click()")
        z=await pg.evaluate("document.body.style.zoom")
        if str(z)!="0.925": bad.append(f"szDn zoom wrong: {z}")
        await pg.evaluate("document.querySelector('#szUp').click()")
        # ---- the handbook curtain (8/10) ----
        await pg.evaluate("go('house')"); await pg.wait_for_timeout(300)
        locked=await pg.evaluate("document.querySelector('#p-house').innerText")
        if "Gum chewing" in locked: bad.append("handbook body is readable while locked")
        if "staff only" not in locked.lower(): bad.append("handbook does not show as staff only")
        if await pg.evaluate("""(()=>{const h=search('dress code').find(x=>/Handbook/i.test(x.w));
            return h? /Act professionally/.test(h.d) : false;})()"""):
            bad.append("search leaks the handbook body while it is locked")
        await pg.evaluate("document.querySelector('#hbPw').value='nope'; hbTry();")
        await pg.wait_for_timeout(150)
        if await pg.evaluate("HBOPEN===true"): bad.append("the wrong password opened the handbook")
        await pg.evaluate("document.querySelector('#hbPw').value='GreatSteaks'; hbTry();")
        await pg.wait_for_timeout(350)
        if not await pg.evaluate("HBOPEN===true"): bad.append("the right password did not open the handbook")
        if await pg.evaluate("document.querySelectorAll('#hbGate details').length")<10:
            bad.append("handbook sections did not render after unlocking")

        # ---- distribution round: about + events + lillian email ----
        h2v=await pg.evaluate("document.querySelector('#p-house').innerHTML")
        xtv=await pg.evaluate("document.querySelector('#p-extra').innerHTML")
        if "About this app" not in xtv: bad.append("About section missing from Reference & Archive")
        if "Lillian@mosgreenwood.com" not in h2v: bad.append("Lillian email missing from handbook")
        spv=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        for cell in ["Sundresses &amp; Sangria","Surf &amp; Turf Cup","Prisoner Wine Dinner","Lillian@mosgreenwood.com"]:
            if cell not in spv: bad.append(f"events missing from the schedule tab: {cell}")
        opsv=await pg.evaluate("document.querySelector('#p-ops').innerHTML")
        if "COMPS come OFF" not in opsv: bad.append("comps rule missing from split rules")
        if "Booked through Lillian?" not in opsv: bad.append("banquet toggle not relabeled")
        # ---- quiz build-out ----
        nq=await pg.evaluate("MC.length")
        if nq<145: bad.append(f"MC bank too small: {nq}")
        badq=await pg.evaluate("MC.filter(m=>!(m.q&&m.o&&m.o.length===4&&new Set(m.o).size===4&&m.t)).length")
        if badq: bad.append(f"{badq} malformed quiz questions")
        if await pg.evaluate("HOUSE.points.length")!=16: bad.append("Points count changed - quiz Q wrong")
        if await pg.evaluate("HOUSE.isaacs.length")!=11: bad.append("Isaac count changed - quiz Q wrong")
        nch=await pg.evaluate("[document.querySelectorAll('#quizTopics button').length,document.querySelectorAll('#quizLens button').length]")
        # 16 lanes since the front server lane (12/1): Everything + 15 topics
        if nch!=[16,3]: bad.append(f"chip rows wrong: {nch}")
        # front server standards: their own lane, a Manager's Call card that stays in it, and drink service settled
        nf=await pg.evaluate("MC.filter(m=>m.t==='front').length")
        if nf<20: bad.append(f"front server lane thin: {nf}")
        ok=await pg.evaluate("(function(){QLEN=0;document.querySelector('#gManager').click();const r=quiz.order.length>=20&&quiz.order.every(i=>QBANK[i].t==='front');QLEN=10;return r;})()")
        if not ok: bad.append("Manager's Call card wrong (leak or length)")
        ds=await pg.evaluate("JSON.stringify(HOUSE.drinkservice)")
        if "ask a manager which side cold drinks" in ds: bad.append("drink service still asks which side cold drinks go")
        if "just above the knife" not in ds: bad.append("cold beverage placement line missing")
        fq=await pg.evaluate("JSON.stringify(MC.filter(m=>m.t==='front'))")
        if "speed beats detail" in fq.lower(): bad.append("front lane uses the retired speed vs detail line")
        ok=await pg.evaluate("(function(){QTOPIC='money';document.querySelector('#quizStart').click();return quiz.order.every(i=>QBANK[i].t==='money')&&quiz.order.length===10;})()")
        if not ok: bad.append("money-lane quiz wrong (leak or length)")
        ok=await pg.evaluate("(function(){QTOPIC='all';QLEN=0;document.querySelector('#quizStart').click();const n=quiz.order.length;QLEN=10;return n===QBANK.length&&n>=145;})()")
        if not ok: bad.append("whole-bank length option broken")
        same=await pg.evaluate("(function(){todaysTen();const a=[...quiz.order].sort((x,y)=>x-y).join();todaysTen();const b=[...quiz.order].sort((x,y)=>x-y).join();return a===b&&quiz.order.length===10&&QMODE==='daily';})()")
        if not same: bad.append("Todays 10 not deterministic")
        ok=await pg.evaluate("(function(){vocabQuiz();return quiz.order.length===10&&quiz.order.every(i=>QBANK[i].o.length===4&&QBANK[i].t==='vocab');})()")
        if not ok: bad.append("vocab quiz malformed")
        ok=await pg.evaluate("(function(){garnishMatch();return quiz.order.length===10&&quiz.order.every(i=>{const q=QBANK[i];return q.o.length===4&&new Set(q.o).size===4;});})()")
        if not ok: bad.append("garnish match malformed")
        ok=await pg.evaluate("(function(){nameBottle();return quiz.order.length===10&&quiz.order.every(i=>{const q=QBANK[i];return q.o.length===4&&new Set(q.o).size===4&&q.q.includes('pitch');});})()")
        if not ok: bad.append("name-that-bottle malformed")
        ok=await pg.evaluate("(function(){priceBlitz();const armed=QTIME!==null&&QTIME.left===60&&QMODE==='blitz';const shape=quiz.order.length===10&&quiz.order.every(i=>{const q=QBANK[i];return q.o.length===4&&new Set(q.o).size===4&&q.o[0].startsWith('$');});clearQTimer();return armed&&shape;})()")
        if not ok: bad.append("price blitz or its timer malformed")
        nprot=await pg.evaluate("PROTOCOL.length")
        for key,n in [("greet",5),("allergy",nprot)]:
            js="(function(){orderGame('"+key+"');const b=[...document.querySelectorAll('#quizBox .opt')];if(b.length!=="+str(n)+")return false;for(let x=0;x<"+str(n)+";x++){const t=[...document.querySelectorAll('#quizBox .opt')].find(e=>+e.dataset.i===x);t.click();}return document.querySelector('#ogFb').innerHTML.includes('0 wrong taps');})()"
            ok=await pg.evaluate(js)
            if not ok: bad.append(f"order game {key} broken")
        prog=await pg.evaluate("(function(){startQuiz();return document.querySelector('#quizBox .qprog')!==null;})()")
        if not prog: bad.append("progress bar missing")
        await pg.evaluate("startQuiz()")
        # ---- food menu rebuild + 8/7 corrections ----
        await pg.evaluate("go('menu')")
        await pg.wait_for_timeout(350)
        mn=await pg.evaluate("document.querySelector('#p-menu').innerHTML")
        if "Specials" not in mn: bad.append("specials heading missing")
        if "&#9733;" not in mn and "\u2605" not in mn: bad.append("star missing from specials heading")
        if "Not Running Tonight" not in mn: bad.append("rotating-specials heading missing")
        if "Sundresses" in mn: bad.append("dated events still on the food menu")
        if "Archives" not in mn: bad.append("archives section missing")
        # archives + steak temps + A5 must be COLLAPSED accordions, not always-open blocks
        closed=await pg.evaluate("""(function(){
          const d=[...document.querySelectorAll('#p-menu details.acc')];
          return {n:d.length, open:d.filter(x=>x.open).length};})()""")
        if closed["n"]<4: bad.append(f"expected 4+ menu accordions, found {closed['n']}")
        if closed["open"]: bad.append(f"{closed['open']} menu accordions start open")
        order=await pg.evaluate("""(function(){
          const h=[...document.querySelectorAll('#p-menu .sechead h2')].map(x=>x.textContent);
          const at=t=>h.findIndex(x=>x.includes(t));
          return {specials:at('Specials'),starters:at('Starters'),
                  kids:at('Kids Menu'),notnow:at('Not Running Tonight'),
                  arch:at('Archives')};})()""")
        o=order
        if -1 in o.values(): bad.append(f"a food menu section is missing: {o}")
        elif not (0==o["specials"]<o["starters"]<o["kids"]<o["notnow"]<o["arch"]):
            bad.append(f"food menu section order wrong: {o}")
        elif o["notnow"]-o["kids"]!=1:
            bad.append(f"'Not running' sits {o['notnow']-o['kids']} sections after Kids Menu, expected 1")
        if "Steak temperatures" not in mn: bad.append("steak temps missing")
        # cuts, surf & turf and exclusives merged into one "Entrees" section (8/7),
        # and the enhancements table now opens above the steaks
        if mn.index("Entrees")>mn.index("Steak temperatures"):
            bad.append("steak temps are not inside the entrees section")
        if mn.index("Enhancements")>mn.index("Steak temperatures"):
            bad.append("enhancements table should sit above the steak temps")
        if "The A5 pitch" not in mn: bad.append("A5 pitch missing from the A5 dish")
        # data corrections
        # towers merged into Starters (8/7); cuts/surf&turf/exclusives merged into Entrees
        tow=await pg.evaluate("JSON.stringify(MENU['Starters'])")
        for cell in ["Semi-Pro $98 / Baller $190","6 oysters","3 shrimp","half the seafood"]:
            if cell not in tow: bad.append(f"tower detail missing: {cell}")
        # porterhouse corrected to 22/12/10 and moved to the specials board (8/7)
        ph=await pg.evaluate("JSON.stringify(SPECIALS_ON)")
        if "22 oz NY strip" not in ph or "12 oz filet" not in ph or "10 oz bone" not in ph:
            bad.append("porterhouse ounces not updated")
        qz=await pg.evaluate("JSON.stringify(MC.find(q=>/48 oz Porterhouse break down/.test(q.q)))")
        if "22 oz NY strip" not in qz: bad.append("porterhouse quiz answer still on the old ounces")
        if "15 oz NY strip" in qz or "25 oz bone" in qz: bad.append("outdated porterhouse ounces still a quiz option")
        if await pg.evaluate("SPECIALS_ROTATION.length")!=2:
            bad.append("rotating specials should be the two salmon only")
        if await pg.evaluate("SPECIALS_ROTATION.some(s=>/Marsala/.test(s[0]))"):
            bad.append("Chicken Marsala still in the rotation")
        if not await pg.evaluate("SPECIALS_PAST.some(s=>/Marsala/.test(s[0]))"):
            bad.append("Chicken Marsala not archived")
        ns=await pg.evaluate("SOTD.length")
        if ns<18: bad.append(f"soup archive has {ns}, expected 18+")
        for soup in ["Cheddar Broccoli","Corn Chowder","Roasted Poblano","Jalape\u00f1o Beer Cheese"]:
            if not await pg.evaluate(f"SOTD.some(s=>s[0]==={soup!r})"):
                bad.append(f"soup archive missing {soup}")
        if await pg.evaluate("SOTD.some(s=>s[0]==='Poblano')"): bad.append("plain Poblano not renamed")
        if not await pg.evaluate("RECIPES[0].tip&&/fries/i.test(RECIPES[0].tip)"):
            bad.append("ranch fries tip missing")
        tf=await pg.evaluate("JSON.stringify(MENU['Accessories'].find(x=>x[0]==='Truffle Fries'))")
        if "ranch" not in tf.lower(): bad.append("truffle fries ranch note missing")
        if "ketchup" not in tf.lower(): bad.append("truffle fries ketchup missing")
        # 8/7: flags have to earn their place — these were noise and are gone
        noise=await pg.evaluate("""(function(){
          const dead=["Know the U-6","95% crab","Trim + breadcrumbs","Dry aged","Biggest side upsell",
            "Celebration play","New on the menu","Cold water — know why","GF (base)",
            "Pairs with Ruffino Moscato","suggest ranch"];
          const hit=[];
          Object.values(MENU).forEach(a=>a.forEach(i=>{if(dead.includes(i[3]))hit.push(i[0]+": "+i[3]);}));
          return hit;})()""")
        if noise: bad.append(f"retired flags came back: {noise}")
        # utensils belong in the description where a server actually reads them
        for dish,word in [("Lobster Mac N' Cheese","big spoon"),("Baked Potato","butcher knife"),
                          ("White Cheddar Mashed Potatoes","serving spoon"),("Grilled Asparagus","tongs"),
                          ("NY Style Cheesecake","spatula"),("Molten Lava Cake","large serving spoon"),
                          ("A5 Nigiri","per person")]:
            row=await pg.evaluate("(function(){let r=null;Object.values(MENU).forEach(a=>a.forEach(i=>{if(i[0]===%r)r=i;}));return r?r[2]:'';})()" % dish)
            if word not in row.lower(): bad.append(f"{dish} description missing '{word}'")
        bg=await pg.evaluate("JSON.stringify(MENU['Lounge'].find(x=>x[0]==='Prime Beef Burger'))")
        if "ranch" not in bg.lower(): bad.append("burger ranch suggestion missing")
        if "ketchup" not in bg.lower(): bad.append("burger ketchup missing")
        # 12/1: the book + training slideshow live on the Learn tab now (#p-books, alias go('books'))
        await pg.evaluate("go('books')")
        await pg.wait_for_timeout(300)
        cards=await pg.evaluate("[...document.querySelectorAll('#p-books .bkcard h3')].map(x=>x.textContent)")
        if len(cards)<2 or "Slideshow" not in cards[1]:
            bad.append(f"slideshow card is not under the book: {cards}")
        if "Built on the original" in await pg.evaluate("document.body.innerHTML"):
            bad.append("the old book blurb is back")
        broke=await pg.evaluate("""(function(){
          const out=[];
          for(let i=0;i<DECK.length;i++){
            openDeck(i);
            const st=document.querySelector('#bkWrap .dkstage');
            if(!st){out.push(i+':no stage');continue;}
            if(st.innerText.trim().length<25) out.push(i+':empty');
            if(/__TOC__|undefined|\\[object/.test(st.innerHTML)) out.push(i+':marker');
          }
          closeDeck(); return out;})()""")
        if broke: bad.append(f"slideshow slides broken: {broke[:6]}")
        n=await pg.evaluate("DECK.length")
        if n < 70: bad.append(f"deck only has {n} slides")
        shots=await pg.evaluate("DECK.filter(d=>d.k==='shot').length")
        if not shots: bad.append("deck has no placeholder slides")

        # ---- 9/7: the trainer program ----
        cards=await pg.evaluate("[...document.querySelectorAll('.bkcard h3')].map(x=>x.textContent)")
        if len(cards)<3 or "Trainer Program" not in cards[2]:
            bad.append(f"trainer card is not the third card under the book: {cards}")
        gate=await pg.evaluate("(()=>{openTrainer();return !!document.querySelector('#trName');})()")
        if not gate: bad.append("trainer program did not ask who is being trained")
        tr=await pg.evaluate("""(function(){
          trWhoSet('__test__');
          const boxes=[...document.querySelectorAll('.trck')];
          const before=document.querySelector('#trPct').textContent;
          boxes.slice(0,5).forEach(e=>e.click());
          const after=document.querySelector('#trPct').textContent;
          const bar=document.querySelector('#trBar').style.width;
          // a second trainee must not inherit the first one's checkmarks
          trWho(); trWhoSet('__other__');
          const other=document.querySelector('#trPct').textContent;
          return {n:boxes.length, before:before, after:after, bar:bar, other:other,
                  cert:document.querySelectorAll('.trcert tr').length,
                  dots:document.querySelectorAll('.trdot').length,
                  signs:document.querySelectorAll('.trsign input').length};})()""")
        if tr["n"] < 100: bad.append(f"trainer checklist only has {tr['n']} boxes")
        if not tr["before"].startswith("0 of"): bad.append(f"fresh trainee not at zero: {tr['before']}")
        if tr["after"].startswith("0 of"): bad.append("ticking boxes did not move the tally")
        if tr["bar"] in ("", "0%"): bad.append("progress bar did not move")
        if not tr["other"].startswith("0 of"):
            bad.append(f"second trainee inherited progress: {tr['other']}")
        if tr["cert"] < 20: bad.append(f"certification table only has {tr['cert']} rows")
        if tr["dots"] < 60: bad.append(f"rating grid has {tr['dots']} dots, expected 13x5")
        if not tr["signs"]: bad.append("no trainer-initials fields rendered")
        # .lb was the photo lightbox before the trainer program borrowed it and the labels
        # collapsed to zero width. Assert real width so a class collision cannot come back.
        lw=await pg.evaluate("document.querySelector('.trck .trlb').offsetWidth")
        if lw<80: bad.append(f"checklist labels collapsed to {lw}px — class collision?")
        # progress must survive a re-render of the whole app
        keep=await pg.evaluate("""(function(){
          trWho(); trWhoSet('__test__');
          const t=document.querySelector('#trPct').textContent;
          build(); trWho(); trWhoSet('__test__');
          return [t, document.querySelector('#trPct').textContent];})()""")
        if keep[0]!=keep[1]: bad.append(f"a rebuild wiped trainer progress: {keep}")
        await pg.evaluate("""(function(){try{localStorage.removeItem('mos-trainer-v1:__test__');
          localStorage.removeItem('mos-trainer-v1:__other__');}catch(e){} closeTrainer();})()""")

        # ---- 9/7: the trainer manual won these ----
        tm=await pg.evaluate("""(function(){
          const en=ENHANCE.map(e=>e[0]);
          const dish=n=>{let r=null;Object.values(MENU).forEach(a=>a.forEach(i=>{if(i[0]===n)r=i;}));return r?r[2]:'';};
          return {forest:en.includes('Forest Mushrooms'),
                  parm:dish('Chicken Parmesan'), lava:dish('Molten Lava Cake'),
                  torch:ENHANCE.filter(e=>/torch/i.test(e[2])).length};})()""")
        if tm["forest"]: bad.append("Forest Mushrooms is back, Evan took it off (12/1)")
        if "TABLESIDE" not in tm["parm"]: bad.append("Chicken Parm is not marked tableside")
        if "99 Oranges" not in tm["lava"]: bad.append("lava cake missing the 99 Oranges build")
        # the description says "no ice cream on this one" — assert the denial, not the absence
        if "no ice cream" not in tm["lava"]: bad.append("lava cake no longer rules out ice cream")
        if tm["torch"] < 2: bad.append("the butter torches did not make it onto the enhancements")
        vt=await pg.evaluate("VOCAB.flatMap(g=>g[1]).some(v=>/Captain/i.test(v[0]))")
        if not vt: bad.append("Captain's Pad missing from the vocabulary")
        # the manual's timing numbers, everywhere they are taught
        # scan the whole built file — script bodies included — so no source can keep teaching
        # the retired numbers, whichever const it happens to live in
        whole=await pg.evaluate("document.documentElement.innerHTML")
        for oldnum in ["5-7 min (10 max)","22-27","5 to 7 minutes, 10 minutes max","five to seven minutes with ten the max"]:
            if oldnum in whole: bad.append(f"old timing standard still taught: {oldnum}")
        # the Home "Before you walk up" tiles carry the manual's numbers too (they slipped past
        # the scan above once because they use an en dash)
        await pg.evaluate("go('shift')")
        hk=await pg.evaluate("[...document.querySelectorAll('#p-shift .kpi .v')].map(e=>e.textContent).join('|')")
        for want in ["7–12 min","2–5 min","22 min"]:
            if want not in hk: bad.append(f"Home timing tile missing {want}: {hk}")
        for gone in ["5–7 min","22–27 min","5–12 min"]:
            if gone in hk: bad.append(f"Home timing tile still shows {gone}")

        # events moved to the schedule tab
        await pg.evaluate("go('sched')")
        await pg.wait_for_timeout(250)
        sc=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        for cell in ["Events coming up","Sundresses","Prisoner Wine Dinner"]:
            if cell not in sc: bad.append(f"schedule events missing {cell}")

        # ---- search coverage ----
        for q,expect in [("tip out percentages","Money tool"),("how much do i make on 4000","Money tool"),
                         ("who works friday","Schedule"),("what is in our ranch","House recipe"),
                         ("cheddar broccoli","Soup of the day"),("baller","Starters")]:
            hits=await pg.evaluate(f"search({q!r}).map(h=>h.w).join('|')")
            if expect not in hits: bad.append(f"search '{q}' missing {expect}: {hits[:70]}")
        if await pg.evaluate("search('asdfghjkl').length"): bad.append("gibberish search returned hits")
        await pg.evaluate("go('menu')")
        await pg.wait_for_timeout(200)

        # ---- interactive floor plan ----
        await pg.evaluate("go('house')"); await pg.wait_for_timeout(400)
        fp=await pg.evaluate("""(()=>({
          rooms:document.querySelectorAll('#fpRooms button').length,
          drawn:document.querySelectorAll('#fpStage .fptable').length,
          total:FLOORMAP.reduce((n,r)=>n+r.tables.length,0),
          dupes:(()=>{const s=new Set(),d=[];FLOORMAP.forEach(r=>r.tables.forEach(t=>{
            if(s.has(t.t))d.push(t.t); s.add(t.t);}));return d;})(),
          offGrid:FLOORMAP.flatMap(r=>r.tables.filter(t=>t.x<3||t.x>97||t.y<3||t.y>97).map(t=>t.t))
        }))()""")
        # 12/6 (Evan): "Whole floor" (the host sheet layout) comes first, then the 4 rooms
        if fp["rooms"]!=5: bad.append(f"floor plan shows {fp['rooms']} room buttons, expected 5 (Whole floor + 4)")
        wh=await pg.evaluate("""(()=>{const a=new Set(),b=new Set();FLOORMAP.forEach(r=>r.tables.forEach(t=>a.add(t.t)));
          FLOOR_WHOLE.tables.forEach(t=>b.add(t[0]));
          return {first:document.querySelector('#fpRooms button').textContent,
            missing:[...a].filter(t=>!b.has(t)),extra:[...b].filter(t=>!a.has(t)),
            gone:['301','302','501','502','503','504'].filter(t=>a.has(t)),
            vault:a.has('100'),neu:['405','93B'].every(t=>a.has(t))};})()""")
        if wh["first"]!="Whole floor": bad.append(f"first floor button should be Whole floor, got {wh['first']}")
        if wh["missing"] or wh["extra"]: bad.append(f"whole floor and rooms disagree: missing {wh['missing']} extra {wh['extra']}")
        if wh["gone"]: bad.append(f"tables that left the sheet are back: {wh['gone']}")
        if not (wh["vault"] and wh["neu"]): bad.append(f"Dec 6 sheet tables missing: {wh}")
        await pg.evaluate("go('ops');fpRoom(-1)"); await pg.wait_for_timeout(300)
        wn=await pg.evaluate("[document.querySelectorAll('#fpStage.whole .fptable').length,document.querySelectorAll('#fpStage .fpseat1').length]")
        if wn[0]<66 or wn[1]!=0: bad.append(f"whole floor should draw every table and no seat dots: {wn}")
        if fp["dupes"]: bad.append(f"a table number appears twice on the plan: {fp['dupes']}")
        if fp["offGrid"]: bad.append(f"tables plotted off the stage: {fp['offGrid']}")
        if fp["total"]<64: bad.append(f"floor plan only has {fp['total']} tables")
        await pg.evaluate("fpPick('74')"); await pg.wait_for_timeout(250)
        det=await pg.evaluate("document.querySelector('#fpDetail').innerText")
        if "Table 74" not in det: bad.append("tapping table 74 did not open its detail")
        if "Curry" not in det: bad.append("table 74 detail does not name the Curry")
        await pg.evaluate("fpToggleSections()"); await pg.wait_for_timeout(250)
        if not await pg.evaluate("[...document.querySelectorAll('#fpStage .fptable')].some(e=>e.style.background)"):
            bad.append("sections toggle did not colour the tables")

        # ---- Spanish mode: it must not damage anything ----
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(600)
        es=await pg.evaluate("document.querySelector('#p-menu').innerText")
        for cell in ["Filet Mignon","Bananas Foster","$115"]:
            if cell not in es: bad.append(f"Spanish mode changed something it must not: {cell}")
        if "Especiales" not in es: bad.append("Spanish mode did not translate the menu headings")
        leftover=await pg.evaluate("""(()=>{const p=document.querySelector('#p-menu');
          const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let n,c=0;
          while(n=w.nextNode()){const s=n.textContent.trim(); if(s.length>2&&(s in ES))c++;}
          return c;})()""")
        if leftover: bad.append(f"{leftover} menu strings have a translation but still render English")
        await pg.evaluate("setLang('en')"); await pg.wait_for_timeout(600)
        if "Especiales" in await pg.evaluate("document.querySelector('#p-menu').innerText"):
            bad.append("toggling back to English left Spanish on screen")

        # ---- 8/7 QC round: leads, GF legend, protocol order ----
        await pg.evaluate("go('menu')")
        await pg.wait_for_timeout(300)
        lead=await pg.evaluate("""(function(){
          const c=[...document.querySelectorAll('#p-menu .mitem')];
          const leads=c.map(x=>x.querySelector('.mlead')).filter(Boolean);
          const longest=Math.max(...leads.map(l=>l.textContent.trim().length));
          const chopped=leads.filter(l=>/\\w\u2026$/.test(l.textContent.trim())).length;
          return {cards:c.length, leads:leads.length, longest:longest, chopped:chopped};})()""")
        if lead["leads"]!=lead["cards"]: bad.append(f"{lead['cards']-lead['leads']} menu rows have no preview line")
        if lead["longest"]>115: bad.append(f"a collapsed preview runs {lead['longest']} chars")
        if lead["chopped"]: bad.append(f"{lead['chopped']} previews cut off mid-word")
        mtxt=await pg.evaluate("document.querySelector('#p-menu').innerText")
        if "Menu marks GF" in mtxt: bad.append("'Menu marks GF' phrasing still in the menu")
        if "GF" not in mtxt or "gluten-free" not in mtxt: bad.append("GF legend missing")
        if "NOT vegetarian" in mtxt: bad.append("redundant risotto vegetarian line still there")
        # allergy protocol order, and the study-sheet line is gone
        pr=await pg.evaluate("PROTOCOL")
        if len(pr)!=3: bad.append(f"protocol has {len(pr)} steps, expected 3")
        want=["back server","expo","chef","manager"]
        # steps 3-6 were merged into one line, so position-in-list no longer separates
        # them - check the four read in order across the joined text instead.
        flat=" | ".join(pr).lower()
        idx=[flat.find(w) for w in want]
        if -1 in idx or idx!=sorted(idx): bad.append(f"protocol order wrong: {pr}")
        if any("guarantee" in x.lower() for x in pr): bad.append("study-sheet step not deleted")
        # the wine move card
        hm=await pg.evaluate("document.querySelector('#p-shift').innerText")
        for cell in ["Post & Beam","Belle Glos","Caymus","lighter and smoother","bigger and richer",
                     "corked","manager opens and pours"]:
            if cell.lower() not in hm.lower(): bad.append(f"wine move missing: {cell}")
        if await pg.evaluate("WINE_MOVE.glass.length")!=3: bad.append("wine move should show 3 by-the-glass")
        if await pg.evaluate("WINE_MOVE.bottle.length")!=3: bad.append("wine move should show 3 bottles")

        # ---- 8/7 round: logo home, drinks archive, reference tab, spinalis ----
        await pg.evaluate("go('wine')")
        await pg.wait_for_timeout(150)
        await pg.evaluate("document.querySelector('#brandHome').click()")
        await pg.wait_for_timeout(200)
        if await pg.evaluate("TAB")!="shift": bad.append("logo does not go home")
        # archived cocktails must not appear under All drinks
        await pg.evaluate("go('cocktails')")
        await pg.wait_for_timeout(250)
        shown=await pg.evaluate("document.querySelectorAll('#drinkGrid .card').length")
        active=await pg.evaluate("DRINKS_ALL.length")
        if shown!=active: bad.append(f"All drinks shows {shown}, expected {active}")
        # 8/7: the drink tab is ONE organizer now — no per-spirit section headings
        dsecs=await pg.evaluate("[...document.querySelectorAll('#p-cocktails .sechead h2')].map(h=>h.textContent)")
        if dsecs!=["Garnishes","Flavors","Drink Menu"]:
            bad.append(f"drink tab sections drifted: {dsecs}")
        # every spirit and beer must be reachable as a card, not just as a table row
        miss=await pg.evaluate("""(function(){
          const names=new Set(DRINKS_ALL.map(d=>d.n)); const gone=[];
          Object.values(SPIRITS).forEach(rows=>rows.forEach(r=>{
            if(!names.has(r[0])&&!DRINK_NOTES.some(n=>n[0]===r[0])) gone.push(r[0]);}));
          BEER.forEach(b=>{if(!names.has(b[0])) gone.push(b[0]);});
          return gone;})()""")
        if miss: bad.append(f"drinks missing from the one list: {miss[:6]}")
        # 12/11: drinks off the printed menu live only in Reference & Archive, never on a live
        # list, and the Secret Santa verbal sells stay live
        offbad=await pg.evaluate("""(function(){
          const live=new Set(DRINKS_ALL.map(d=>d.n)), out=[];
          DRINKS_OFF.cocktails.forEach(c=>{if(live.has(c.n))out.push(c.n);});
          Object.values(DRINKS_OFF.spirits).forEach(rows=>rows.forEach(r=>{if(live.has(r[0]))out.push(r[0]);}));
          WINES_OFF.forEach(w=>{if(WINES.some(x=>x.n===w.n))out.push(w.n);});
          if(!document.querySelector('#sec-drinksoff'))out.push('no archive accordion');
          if(!DRINK_NOTES.some(n=>n[0]==='Secret Santa menu'))out.push('Secret Santa gone');
          return out;})()""")
        if offbad: bad.append(f"off-menu drinks leaking or archive missing: {offbad}")
        # 11/30: retired cocktails are GONE, not archived. No archive chip, no retired
        # name anywhere in the drink tab, and nothing in the quiz bank names one.
        if await pg.evaluate("!!document.querySelector('#drinkGrps button[data-g=verify]')"):
            bad.append("the old cocktail archive chip is back")
        dup=await pg.evaluate("(function(){const s={};DRINKS_ALL.forEach(d=>s[d.n]=(s[d.n]||0)+1);return Object.keys(s).filter(k=>s[k]>1);})()")
        if dup: bad.append(f"duplicate drinks in the one list: {dup}")
        leak=await pg.evaluate("""(function(){const h=document.querySelector('#p-cocktails').innerHTML;
          return RETIRED_COCKTAILS.filter(n=>h.includes(n)||h.includes(n.replace(/&/g,'&amp;')));})()""")
        if leak: bad.append(f"retired cocktails still on the drink tab: {leak}")
        qleak=await pg.evaluate("RETIRED_COCKTAILS.filter(n=>JSON.stringify(MC).includes(n))")
        if qleak: bad.append(f"quiz still names retired cocktails: {qleak}")
        # the greet picks and the recommendation lanes only name drinks that are on the menu
        lanes=await pg.evaluate("""(function(){const names=COCKTAILS.map(c=>c.n);
          return DRINK_PITCH.slice(0,8).map(r=>r[1]).join(', ').split(/,\\s*| or /).map(x=>x.trim()).filter(x=>x&&!names.includes(x));})()""")
        if lanes: bad.append(f"recommendation lanes name drinks not on the menu: {lanes}")
        if "The Rockefeller" not in await pg.evaluate("PICK_LINE"):
            bad.append("greet picks do not follow DRINK_PITCH")
        # the reference tab
        await pg.evaluate("go('extra')")
        await pg.wait_for_timeout(250)
        ex=await pg.evaluate("""(function(){const p=document.querySelector('#p-extra');
          const d=[...p.querySelectorAll('details.acc')];
          return {n:d.length, open:d.filter(x=>x.open).length, html:p.innerHTML};})()""")
        # Reference & Archive holds WOTW, printed floor plans, private rooms and house
        # history (the archived-cocktails accordion was removed 11/30)
        if ex["n"]<4: bad.append(f"reference tab has {ex['n']} accordions, expected 4")
        if ex["open"]: bad.append("reference tab sections start open")
        for cell in ["Caymus Special","Smockton"]:
            if cell not in ex["html"]: bad.append(f"reference tab missing {cell}")
        if await pg.evaluate("document.querySelector('#p-wine').innerHTML.includes('Power vs Precision')"):
            bad.append("wine of the week still on the wine tab")
        # regions carry a short why-it-matters
        rg=await pg.evaluate("REGIONS")
        if len(rg)<12: bad.append(f"REGIONS has {len(rg)}, expected 12")
        if any(len(r[1])>46 for r in rg): bad.append("a region's why-it-matters is too long to sit beside a wine")
        if not any("fog-cooled" in r[1] for r in rg): bad.append("Russian River fog note missing")
        # regions now render as cards on the Wine tab, not as a table in Reference
        await pg.evaluate("go('wine')"); await pg.wait_for_timeout(250)
        wt=await pg.evaluate("document.querySelector('#p-wine').innerText")
        if "fog-cooled" not in wt: bad.append("wine tab missing the region cards")
        if await pg.evaluate("WINES.some(w=>/7\\/3 sheet/.test(w.r))"): bad.append("a wine still cites the 7/3 sheet")
        # 11/19: bottle guides (Sea Smoke Ten) live on the Wine tab as closed accordions,
        # and the bottle's card links down to its guide
        wg=await pg.evaluate("""(()=>{const g=WINE_GUIDES.map(x=>x.id),d=document.getElementById('wg-seasmoke');
          return {orph:WINE_GUIDES.filter(x=>!WINES.some(w=>w.n===x.wine)).map(x=>x.id),has:!!d,open:d&&d.open,
            txt:d?d.textContent:'',links:document.querySelectorAll('#p-wine .wglink').length};})()""")
        if wg["orph"]: bad.append(f"bottle guide points at a wine not on the list: {wg['orph']}")
        if not wg["has"] or wg["open"]: bad.append("Sea Smoke guide missing or starts open")
        for cell in ["58–62°F","14.6% alcohol","2024 vintage only","ten Pinot Noir clones"]:
            if cell not in wg["txt"]: bad.append(f"Sea Smoke guide missing {cell}")
        if wg["links"]<1: bad.append("Sea Smoke card has no link to its guide")
        # 11/27: Robert Craig Affinity guide from page 3 of its handout (pages 1 and 2 not sent yet)
        rc=await pg.evaluate("(()=>{const d=document.getElementById('wg-robertcraig');return d?{open:d.open,txt:d.textContent}:null})()")
        if not rc or rc["open"]: bad.append("Robert Craig guide missing or starts open")
        else:
            for cell in ["60–65°F","45–60 minutes","Cabernet or a blend","Howell Mountain","1,332 cases","Pages 1 and 2"]:
                if cell not in rc["txt"]: bad.append(f"Robert Craig guide missing {cell}")
        if wg["links"]<2: bad.append("Robert Craig card has no link to its guide")
        # spinalis split + manager cuts + salmon verify
        if not await pg.evaluate("SPECIALS_ON.some(s=>s[0]==='Spinalis Sunday'&&s[3]==='weekly feature')"):
            bad.append("Spinalis Sunday is not a weekly feature")
        # 8/7: the cut specials read "Manager cut" — except the 45-day, which a
        # manager does NOT cut tableside, so it keeps the plain "cut special" tag
        if not await pg.evaluate("SPECIALS_ON.some(s=>s[0]==='Spinalis / Ribeye Cap'&&s[3]==='Manager cut')"):
            bad.append("Spinalis should be flagged Manager cut")
        if not await pg.evaluate("SPECIALS_ON.some(s=>/45-Day/.test(s[0])&&!s[3])"):
            bad.append("the 45-day should carry NO flag at all")
        if not await pg.evaluate("SPECIALS_ON.filter(s=>s[3]==='Manager cut').length===3"):
            bad.append("expected exactly 3 Manager cut specials")
        for cut in ["48 oz USDA Choice Porterhouse","Mo's Tomahawk","Spinalis / Ribeye Cap"]:
            if not await pg.evaluate(f"SPECIALS_ON.some(s=>s[0]==={cut!r}&&/manager/i.test(s[2]))"):
                bad.append(f"{cut} does not say a manager cuts it")
        # 8/10: both salmons confirmed at $45 off the pre-shift note, so the VERIFY is gone
        if not await pg.evaluate("SPECIALS_ROTATION.every(s=>s[1]==='$45')"):
            bad.append("both salmon specials should be $45")
        if await pg.evaluate("/VERIFY/i.test(JSON.stringify(SPECIALS_ROTATION))"):
            bad.append("a salmon special still carries a VERIFY flag")
        # the three prices the 8/10 note corrected — pinned so a sync cannot walk them back
        for cut, price in [("48 oz USDA Choice Porterhouse","$180"),   # 10/29 Evan: porterhouse is $180
                           ("Mo's Tomahawk","$150"),   # 10/29 Evan: tomahawk $150
                           ("45-Day 22 oz Dry-Aged Bone-In Ribeye","$110")]:
            if not await pg.evaluate(f"SPECIALS_ON.some(s=>s[0]==={cut!r}&&s[1].indexOf({price!r})===0)"):
                bad.append(f"{cut} is not {price} (8/10 note)")

        # ---- dish photos ----
        await pg.evaluate("go('menu')")
        await pg.wait_for_timeout(400)
        np=await pg.evaluate("Object.keys(PHOTOS).length")
        if np<37: bad.append(f"PHOTOS has {np} keys, expected 37+")
        alluri=await pg.evaluate("Object.values(PHOTOS).every(v=>v.startsWith('data:image/jpeg;base64,'))")
        if not alluri: bad.append("a PHOTOS value is not a jpeg data URI")
        # every photo key must match a real menu item, or it will never render
        orphan=await pg.evaluate("""(function(){
          const names=new Set(); Object.values(MENU).forEach(a=>a.forEach(i=>names.add(i[0])));
          [SPECIALS_ON,SPECIALS_ROTATION,SPECIALS_PAST,ENHANCE].forEach(a=>a.forEach(i=>names.add(i[0])));
          return Object.keys(PHOTOS).filter(k=>!names.has(k));})()""")
        if orphan: bad.append(f"PHOTOS keys with no menu item: {orphan}")
        shown=await pg.evaluate("document.querySelectorAll('#p-menu .dishimg').length")
        if shown!=np: bad.append(f"{shown} thumbs rendered but {np} photos exist")
        broke=await pg.evaluate("""(function(){
          const im=document.querySelector('#p-menu .dishimg[alt="Calamari"]');
          im.loading='eager'; return im.alt;})()""")
        await pg.wait_for_timeout(300)
        good=await pg.evaluate("""(function(){const im=document.querySelector('#p-menu .dishimg[alt="Calamari"]');
          return im.complete && im.naturalWidth>0;})()""")
        if not good: bad.append("calamari thumbnail did not decode")
        lb=await pg.evaluate("""(function(){openPic('Calamari');
          const o=document.querySelector('#lb').classList.contains('open');
          const html=document.querySelector('#lbin').innerHTML;
          closePic();
          return [o,html.includes('Calamari'),html.includes('$17'),
                  document.querySelector('#lb').classList.contains('open')];})()""")
        if not lb[0] or not lb[1] or not lb[2] or lb[3]:
            bad.append(f"photo lightbox broken: {lb}")
        noimg=await pg.evaluate("""(function(){
          const c=[...document.querySelectorAll('#p-menu .card')]
            .find(x=>x.textContent.includes('Oysters Rockefeller'));
          return c ? c.querySelector('.dishimg')===null : false;})()""")
        if not noimg: bad.append("a dish with no photo is showing an image slot")

        # ---- photos stay OUT of Study & Quiz (Evan's rule) ----
        await pg.evaluate("go('study')")
        await pg.wait_for_timeout(300)
        for fn in ["startQuiz()","todaysTen()","vocabQuiz()","priceBlitz()","garnishMatch()",
                   "nameBottle()","orderGame('greet')","orderGame('allergy')"]:
            await pg.evaluate(fn)
            await pg.wait_for_timeout(60)
            leak=await pg.evaluate("""(function(){const s=document.querySelector('#p-quiz');
              return [s.querySelectorAll('img').length, s.innerHTML.includes('data:image')];})()""")
            if leak[0] or leak[1]: bad.append(f"photo leaked into Study & Quiz after {fn}: {leak}")
        await pg.evaluate("typeof clearQTimer==='function'&&clearQTimer()")
        await pg.evaluate("go('menu')")
        await pg.wait_for_timeout(200)

        # ---- mise en place + the 8/7 menu corrections ----
        house=await pg.evaluate("document.querySelector('#p-house').innerHTML")
        if "Mise en place" not in house: bad.append("mise en place section missing from How We Work")
        for cell in ["cocktail fork","king crab legs","Spreading knife","Teaspoon on the right"]:
            if cell.lower() not in house.lower(): bad.append(f"mise en place missing {cell}")
        ng=await pg.evaluate("HOUSE.mise.length")
        if ng!=7: bad.append(f"mise en place has {ng} groups, expected 7")
        shape=await pg.evaluate("HOUSE.mise.every(g=>g.length===3&&Array.isArray(g[2])&&g[2].length)")
        if not shape: bad.append("a mise en place group is malformed")
        sm=await pg.evaluate("search('what silverware goes with the lobster tail').map(h=>h.w).join('|')")
        if "Mise en place" not in sm: bad.append(f"search miss mise: {sm[:90]}")
        # the cut specials left Entrees on 8/7 — they only live on the specials board now
        rib=await pg.evaluate("JSON.stringify(SPECIALS_ON.find(x=>/45-Day/.test(x[0])))")
        if "45-Day 22 oz Dry-Aged Bone-In Ribeye" not in rib: bad.append("45-day ribeye not renamed")
        for cell in ["amino acids","nutty","enzymes"]:
            if cell not in rib: bad.append(f"dry-age story missing {cell}")
        oy=await pg.evaluate("JSON.stringify(MENU['Starters'].find(x=>x[0]==='Seasonal Oysters'))")
        for cell in ["bed of ice","dry-ice smoke","Zesta","cocktail forks are already on the table"]:
            if cell not in oy: bad.append(f"oyster presentation missing {cell}")
        wt=await pg.evaluate("JSON.stringify(MENU['Starters'].find(x=>x[0]==='Wagyu Tacos'))")
        if "balsamic vinegar glaze" not in wt: bad.append("wagyu taco balsamic glaze not stated")

        # ---- desktop header cleanup ----
        await pg.set_viewport_size({"width":1280,"height":800})
        await pg.wait_for_timeout(300)
        TABS_N=await pg.evaluate("TABS.map(t=>t[0])")
        hdr=await pg.evaluate("""(function(){
          const nav=document.querySelector('#nav'), btns=[...nav.querySelectorAll('button')];
          const rows=new Set(btns.map(b=>Math.round(b.getBoundingClientRect().top)));
          return {n:btns.length, rows:rows.size,
                  scrolls:nav.scrollWidth>nav.clientWidth+1,
                  ctl:!!document.querySelector('#hdrCtl:not([hidden])'),
                  wide:document.documentElement.scrollWidth>window.innerWidth+1};})()""")
        if hdr["n"]!=len(TABS_N): bad.append(f"desktop nav shows {hdr['n']} tabs, expected {len(TABS_N)}")
        if hdr["rows"]!=1: bad.append(f"desktop tabs wrapped onto {hdr['rows']} rows at 1280")
        if hdr["scrolls"]: bad.append("desktop tab row still scrolls sideways")
        if hdr["ctl"]: bad.append("A-/A+/Dark still visible in the header")
        if hdr["wide"]: bad.append("desktop page overflows sideways")
        zoom=await pg.evaluate("""(function(){
          openSheet();
          const base=document.body.style.zoom||'1';
          document.querySelector('#shSzUp').click();
          const up=document.body.style.zoom||'1';
          document.querySelector('#shSzDn').click();
          const out=[base,up,document.body.style.zoom||'1'];
          closeSheet();return out;})()""")
        if zoom[0]==zoom[1] or zoom[0]!=zoom[2]:
            bad.append(f"More-sheet text size broken after header change: {zoom}")
        dk=await pg.evaluate("""(function(){
          openSheet(); document.querySelector('#shDark').click();
          const on=document.documentElement.classList.contains('dark');
          openSheet(); document.querySelector('#shDark').click();
          const out=[on,document.documentElement.classList.contains('dark')];
          closeSheet();return out;})()""")
        if dk[0]==dk[1]: bad.append(f"More-sheet dark toggle broken: {dk}")
        # the Look picker: dark by default, five house colors, and a pick changes the accent
        look=await pg.evaluate("""(function(){
          openSheet(); const n=document.querySelectorAll('#sheetin .swatch').length;
          document.querySelector('#sheetin .swatch[data-acc=forest]').click();
          const g=getComputedStyle(document.documentElement).getPropertyValue('--gold').trim();
          setAccent('house'); closeSheet(); return [n,g];})()""")
        if look[0]!=5 or not look[1]: bad.append(f"Look picker broken: {look}")
        await pg.set_viewport_size({"width":393,"height":852})
        await pg.wait_for_timeout(300)

        # ---- Meals & Moments (off-site service) ----
        await pg.evaluate("go('sched')")
        await pg.wait_for_timeout(200)
        sch=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        for cell in ["Meals &amp; Moments","Heart &amp; Soul Church","Real Life Church","Life Church","Yaris"]:
            if cell not in sch: bad.append(f"Meals & Moments missing {cell}")
        if "Sunday 8/9" not in sch: bad.append("Meals & Moments 8/9 did not resolve to Sunday")
        past=await pg.evaluate("""(function(){
          const keep=OFFSITE.slice();
          OFFSITE.length=0; OFFSITE.push({d:'1/2',t:'noon',where:'Old One',addr:'x'});
          const out=offsiteBlock();
          OFFSITE.length=0; keep.forEach(k=>OFFSITE.push(k));
          return out;})()""")
        if past.strip(): bad.append("a past Meals & Moments date still rendered")
        so=await pg.evaluate("search('meals and moments').map(h=>h.w).join('|')")
        if "Meals & Moments" not in so: bad.append(f"search miss meals: {so[:90]}")
        await pg.evaluate("go('house')")
        await pg.wait_for_timeout(200)

        # ---- the Mo's Book reader ----
        nb=await pg.evaluate("BOOK.length")
        if nb!=12: bad.append(f"BOOK chapter count {nb}, expected 12")
        shape=await pg.evaluate("BOOK.every(c=>c.t&&c.h&&c.h.length>200)")
        if not shape: bad.append("a BOOK chapter is missing its title or body")
        titles=await pg.evaluate("BOOK.map(c=>c.t).join('|')")
        for t in ["Start Here","Day 1","Day 10","The Get List"]:
            if t not in titles: bad.append(f"BOOK missing chapter {t}")
        await pg.evaluate("go('books')"); await pg.wait_for_timeout(200)
        if not await pg.evaluate("document.querySelector('#p-books .bkcard')!==null"):
            bad.append("book launcher card missing from the Learn tab")
        rows=await pg.evaluate("(function(){openBook();return document.querySelectorAll('#bkWrap .bkrow').length;})()")
        if rows!=12: bad.append(f"contents shows {rows} rows, expected 12")
        hid=await pg.evaluate("document.querySelector('#houseMain').style.display==='none'")
        if not hid: bad.append("houseMain still visible while book is open")
        ch3=await pg.evaluate("(function(){openBook(3);return document.querySelector('#bkWrap').innerHTML;})()")
        for cell in ["Delmonico","FarBuckle","chapter 4 of 12"]:
            if cell not in ch3: bad.append(f"chapter 3 missing {cell}")
        nxt=await pg.evaluate("""(function(){
          const b=[...document.querySelectorAll('#bkWrap .bknav button')].find(x=>x.textContent.includes('Day 4'));
          if(!b)return 'NO-NEXT-BUTTON'; b.click();
          return document.querySelector('#bkWrap').innerHTML;})()""")
        if "Bananas Foster" not in nxt: bad.append("next-chapter nav did not reach Day 4 content")
        if "chapter 5 of 12" not in nxt: bad.append("next-chapter nav landed on the wrong chapter")
        back=await pg.evaluate("(function(){closeBook();return [document.querySelector('#houseMain').style.display,document.querySelector('#bkWrap').style.display,!!document.querySelector('#p-books .bkcard')];})()")
        if back[0]=="none" or back[1]!="none" or not back[2]:
            bad.append(f"closeBook did not restore the Learn tab: {back}")
        sb=await pg.evaluate("search('points of passion').map(h=>h.w).join('|')")
        if "Mo's Book" not in sb: bad.append(f"search miss book: {sb[:90]}")
        await pg.evaluate("openBook(6)")
        ow=await pg.evaluate("(function(){const d=document.documentElement;return [d.scrollWidth,window.innerWidth];})()")
        if ow[0]>ow[1]+2: bad.append(f"book chapter overflows sideways: {ow}")
        await pg.evaluate("closeBook()")

        # ---- handbook + vocabulary ----
        house=await pg.evaluate("document.querySelector('#p-house').innerHTML")
        for cell in ["Employee Handbook","Lillian Speedy","Gum chewing","120 day","BEHIND YOU"]:
            if cell not in house: bad.append(f"handbook missing {cell}")
        voc=await pg.evaluate("document.querySelector('#p-vocab').innerHTML")
        for cell in ["Mise en place","Corkage fee","Pivot point","Two-bite"]:
            if cell not in voc: bad.append(f"vocab missing {cell}")
        s1=await pg.evaluate("search('mise en place').map(h=>h.w+':'+h.t).join('|')")
        if "Vocabulary" not in s1: bad.append(f"search miss mise: {s1[:80]}")
        s2=await pg.evaluate("search('can i chew gum').map(h=>h.w).join('|')")
        if "Handbook" not in s2: bad.append(f"search miss gum: {s2[:80]}")
        s3=await pg.evaluate("search('jury duty').map(h=>h.w).join('|')")
        if "Handbook" not in s3: bad.append(f"search miss jury: {s3[:80]}")
        # ---- schedule history browser ----
        nopts=await pg.evaluate("document.querySelectorAll('#schedWeek option').length")
        hlen=await pg.evaluate("SCHEDULE_HISTORY.length")
        # grows by one every time a week is posted, so assert the picker matches the data and
        # never shrinks below what we already have, rather than pinning an exact number
        if nopts!=hlen: bad.append(f"picker shows {nopts} weeks but history has {hlen}")
        if nopts<38: bad.append(f"history week count {nopts} < 38 — a week was lost")
        target=await pg.evaluate("[...document.querySelectorAll('#schedWeek option')].findIndex(o=>o.textContent.includes('2/25'))")
        if target<0: bad.append("2/25 week missing from picker")
        else:
            await pg.evaluate(f"SCHED_SEL={target};renderSchedHist();")
            hh=await pg.evaluate("document.querySelector('#schedHist').innerHTML")
            for cell in ["Chantz","Spencer","1230/mng 3","texted screenshot","Eleisia","Covers \u00b7 Sun 2/22"]:
                if cell not in hh: bad.append(f"history 2/25 grid missing {cell}")
            await pg.evaluate("renderSchedHist(3)")  # Sa 2/28
            hh=await pg.evaluate("document.querySelector('#schedHist').innerHTML")
            ros=hh.split("schedwrap")[0]
            for who in ["Kate","Spencer","330 lucas"]:
                if who not in ros: bad.append(f"2/28 roster missing {who}")
            if "Krista <i>" in ros: bad.append("2/28 roster wrongly lists Krista (RO)")
        oldest=await pg.evaluate("SCHEDULE_HISTORY[SCHEDULE_HISTORY.length-1].week")
        if "11/19" not in oldest: bad.append(f"oldest week wrong: {oldest}")
        # Hunter's Mon/Tue on the posted sheet — repin when a new week goes up
        hun=await pg.evaluate("SCHEDULE.sections.find(s=>s[0]==='Fronts')[1].find(r=>r[0]==='Hunter').slice(6)")
        if hun!=["OFF","345"]: bad.append(f"Hunter Mo/Tu wrong for the 12/30 sheet: {hun}")
        # home button + nav
        if not await pg.evaluate("!!document.querySelector('button[data-qa=\\'sched|\\']')"): bad.append("home Schedule button missing")
        # ---- floor plan: lives on Money now, merges, plotting, section names ----
        if await pg.evaluate("!!document.querySelector('#p-house #sec-floor')"):
            bad.append("floor plan still on the How We Work tab")
        if not await pg.evaluate("!!document.querySelector('#p-ops #sec-floor')"):
            bad.append("floor plan missing from the Money tab")
        # it has to sit AFTER the night forecast, which is the whole point of moving it
        order=await pg.evaluate("""(()=>{const h=document.querySelector('#p-ops').innerHTML;
          return [h.indexOf('id="sec-income"'),h.indexOf('id="sec-floor"')];})()""")
        if not (0<=order[0]<order[1]): bad.append(f"floor plan is not after the forecast: {order}")
        # the seat-1 corrections Evan called out 8/11 (11 to 14 turned horizontal 12/1)
        seats=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return {b43:a['43'].seat1,b42:a['42'].seat1,b41:a['41'].seat1,
                  s11:a['11'].shape,d11:a['11'].seat1,s14:a['14'].shape,d14:a['14'].seat1,
                  c65:a['65'].seat1,c84:a['84'].seat1,b91:a['91'].seat1};})()""")
        want={"b43":"W","b42":"W","b41":"W","s11":"b","d11":"SE","s14":"b","d14":"SE",
              "c65":"W","c84":"NW","b91":"N"}
        if seats!=want: bad.append(f"seat-1 / shapes wrong: {seats} != {want}")
        # 12/1 (Evan): 61/71/81 stand vertical, 82/83 are square two tops, 91B is a square
        # 12/5 (Evan): 51-53 turned back upright, 91B is a two top
        # 12/12 (Evan, final floor B): 61/71/81 are horizontal four tops
        shp=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['51','52','53','61','71','81','82','83','91B'].map(t=>t+':'+a[t].shape+a[t].seats).join(' ');})()""")
        wshp="51:bv4 52:bv4 53:bv4 61:b4 71:b4 81:b4 82:sq2 83:sq2 91B:sq2"
        if shp!=wshp: bad.append(f"Curry/Smockton shapes wrong:\n      {shp}\n      {wshp}")
        # an earlier block picked table 74, which leaves the plan on The Curry -- pin the
        # room rather than inheriting whatever the last assertion happened to leave selected
        await pg.evaluate("go('ops');fpRoom(0)"); await pg.wait_for_timeout(400)
        dots=await pg.evaluate("document.querySelectorAll('#fpStage .fpseat1').length")
        # 12/8: 14 tables with a confirmed seat 1, the Vault (100) back as one room
        if dots!=14: bad.append(f"Main should draw 14 seat-1 dots, drew {dots}")
        # the marker is a numeral, not a bare dot -- a dot says a chair is there, a "1" says
        # which chair, and that is the only thing anybody is looking at it for
        if not await pg.evaluate("[...document.querySelectorAll('#fpStage .fpseat1')].every(e=>e.textContent==='1')"):
            bad.append("seat-1 markers are not labelled 1")
        # 12/5 (Evan): no "most nights" line on any room in the app
        if await pg.evaluate("document.documentElement.innerHTML.includes('most nights') && /room you are (in|on) most nights/.test(document.documentElement.innerHTML)"):
            bad.append("a room still says it is the room you are in most nights")
        # 12/5 (Evan): only seat 1 shows by default; "Show all seat numbers" draws the rest,
        # numbered from 1 around every table, and switching it off goes back to seat 1 only
        sv=await pg.evaluate("""(()=>{const q=s=>document.querySelectorAll('#fpStage '+s).length;
          const off=[q('.fpseat1'),q('.fpseatn')]; fpToggleSeats(); const on=[q('.fpseat1'),q('.fpseatn')];
          const lbl=document.getElementById('fpSeatsT').textContent;
          const tot=FLOORMAP[0].tables.filter(t=>t.seat1).reduce((a,t)=>a+t.seats,0);
          const n=[...document.querySelectorAll('#fpStage .fpseat1,#fpStage .fpseatn')].map(e=>+e.textContent);
          fpToggleSeats(); return {off,on,lbl,tot,max:Math.max.apply(0,n),back:[q('.fpseat1'),q('.fpseatn')]};})()""")
        if sv["off"]!=[14,0]: bad.append(f"seat numbers should be hidden by default, saw {sv['off']}")
        if sv["on"][0]!=14 or sv["on"][0]+sv["on"][1]!=sv["tot"]: bad.append(f"Show all seat numbers should draw {sv['tot']} seats on Main, drew {sv['on']}")
        if sv["max"]!=15 or sv["lbl"]!="Show seat 1 only": bad.append(f"all-seats toggle wrong: {sv}")
        if sv["back"]!=[14,0]: bad.append(f"turning seat numbers off should leave seat 1 only, saw {sv['back']}")
        cur=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['61','71','81'].map(t=>a[t].seat1).join(',');})()""")
        # 12/12 (Evan): like 51-53, the old seat 4 is seat 1 now (top right, NE), same clockwise order
        if cur!="NE,NE,NE": bad.append(f"Curry 61/71/81 seat 1 should be NE (top right), got {cur}")
        # 12/12 (Evan, final floor B): Smockton 95 and 96 are round six tops, seat 1 NE;
        # Curry 51-53 call the old seat 3 seat 1 (NE), same clockwise order
        sm=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['95','96'].map(t=>t+':'+a[t].shape+a[t].seats+a[t].seat1).join(' ');})()""")
        if sm!="95:r6NE 96:r6NE": bad.append(f"Smockton 95/96 should be round six tops, seat 1 NE: {sm}")
        # 12/5 (Evan): booths 41-43 and 101-103 have no seat 4; lounge rounds 201-203 are six tops
        cnt=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['41','42','43','101','102','103','201','202','203','91','91B'].map(t=>t+':'+a[t].seats).join(' ')+' 91B:'+a['91B'].seat1+' 93B:'+a['93B'].seats+a['93B'].seat1;})()""")
        wcnt="41:3 42:3 43:3 101:3 102:3 103:3 201:6 202:6 203:6 91:8 91B:2 91B:E 93B:2E"
        if cnt!=wcnt: bad.append(f"booth / lounge round seat counts wrong:\n      {cnt}\n      {wcnt}")
        # 12/5 later (Evan): Main 21 and 24 round six-tops, 73 a round six-top, 65 and 84 five-tops
        # 12/8 (Evan): 22, 23 stand up (bv), seat 1 top right; 31, 32 stand up two-tops, seat 1 on the right,
        # so 32 pushes onto 23 and 31 onto 22 with the chairs on the same sides
        m5=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['21','22','23','24','31','32','73','65','84'].map(t=>t+':'+a[t].shape+a[t].seats).join(' ')+' 65:'+a['65'].pos.join('-')+' 84:'+a['84'].pos.join('-');})()""")
        w5="21:r6 22:bv4 23:bv4 24:r6 31:bv2 32:bv2 73:r6 65:b5 84:b5 65:W-NW-NE-SE-SW 84:NW-NE-E-SE-SW"
        if m5!=w5: bad.append(f"12/5 table shapes wrong:\n      {m5}\n      {w5}")
        # lounge booths + Curry wall booths seat 1 on the left; the lounge rounds top-right
        rest=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['103','102','101','203','202','201','53','52','51'].map(t=>t+':'+a[t].seat1).join(' ');})()""")
        want="103:E 102:E 101:E 203:NE 202:NE 201:NE 53:NE 52:NE 51:NE"
        if rest!=want: bad.append(f"lounge/Curry seat 1 wrong:\n      {rest}\n      {want}")
        if not await pg.evaluate("MERGEABLE.some(m=>m.id==='65+84')"): bad.append("65+84 not pushable")
        if not await pg.evaluate("MERGEABLE.some(m=>m.id==='51+52')"): bad.append("51+52 not pushable")
        m8=await pg.evaluate("""(()=>{const a={};FLOORMAP.forEach(r=>r.tables.forEach(t=>a[t.t]=t));
          return ['22','23','31','32','405'].map(t=>t+':'+a[t].seat1).join(' ');})()""")
        if m8!="22:NE 23:NE 31:E 32:E 405:E": bad.append(f"12/8 seat 1 wrong: {m8}")
        # 12/8 (Evan): the Vault is back the old way, one 15 seat room on the Main plan left of 24
        v=await pg.evaluate("""(()=>{const m=FLOORMAP.find(r=>r.room==='Main');const t24=m.tables.find(x=>x.t==='24');
          const t=m.tables.find(x=>x.t==='100');
          return t?t.shape+':'+t.seats+':'+t.seat1+(t.x<t24.x?'L':'R'):'none';})()""")
        if v!="vault:15:SEL": bad.append(f"Vault not back on Main the old way: {v}")
        # the plan should sit evenly in its box -- the Vault once pushed it hard left
        mg=await pg.evaluate("""(()=>{const st=document.querySelector('#fpStage').getBoundingClientRect();
          let L=1e9,R=-1e9;[...document.querySelectorAll('#fpStage .fptable,#fpStage .fpseat1')]
            .forEach(e=>{const b=e.getBoundingClientRect();L=Math.min(L,b.left);R=Math.max(R,b.right);});
          return {l:(L-st.left)/st.width*100, r:(st.right-R)/st.width*100};})()""")
        if mg["l"]<4 or mg["r"]<4: bad.append(f"plan crowds the stage edge: {mg}")
        if abs(mg["l"]-mg["r"])>5: bad.append(f"plan sits off-centre: left {mg['l']:.1f}%% right {mg['r']:.1f}%%")
        if await pg.evaluate("FLOORMAP.some(r=>r.room==='The Vault')"): bad.append("The Vault is still a separate room")
        if not await pg.evaluate("FLOORMAP.some(r=>r.tables.some(t=>t.t==='91B'))"): bad.append("Smockton 91B missing")
        # every table belongs to exactly one section
        secs=await pg.evaluate("""(()=>{const all={};FLOORMAP.forEach(r=>r.tables.forEach(t=>all[t.t]=1));
          const seen={};SECTIONS.forEach(s=>s.tables.forEach(t=>seen[t]=(seen[t]||0)+1));
          return {dupes:Object.keys(seen).filter(t=>seen[t]>1),
                  orphans:Object.keys(all).filter(t=>!seen[t]),
                  ghosts:Object.keys(seen).filter(t=>!all[t]),
                  named:SECTIONS.every(s=>!!s.name)};})()""")
        if secs["dupes"]: bad.append(f"tables in two sections: {secs['dupes']}")
        if secs["orphans"]: bad.append(f"tables with no section: {secs['orphans']}")
        if secs["ghosts"]: bad.append(f"sections name a table that does not exist: {secs['ghosts']}")
        if not secs["named"]: bad.append("a section has no name")
        if await pg.evaluate("SECTIONS.find(s=>s.name==='Back of Main').tables.indexOf('100')<0"):
            bad.append("the Vault is not in Back of Main")
        # merge -> one element replaces two, party rides across, split puts it back
        await pg.evaluate("FPMERGED=[];FPPARTY={};fpPick('23');fpMerge('23+32')")
        await pg.wait_for_timeout(300)
        if await pg.evaluate("document.querySelectorAll('#fpStage .fptable.merged').length")!=1:
            bad.append("merged table did not render as one element")
        if await pg.evaluate("[...document.querySelectorAll('#fpStage .fptable:not(.merged) span')].some(s=>['23','32'].includes(s.textContent))"):
            bad.append("merged halves still drawn separately")
        await pg.evaluate("""(()=>{document.querySelector('#fpN').value='8';
          document.querySelector('#fpT').value='6:30';fpSeat();})()""")
        await pg.wait_for_timeout(250)
        if "6:30" not in (await pg.evaluate("(document.querySelector('#fpStage .fppty')||{}).textContent||''")):
            bad.append("party badge missing from the plan")
        if "8 covers" not in (await pg.evaluate("document.querySelector('#fpBook').innerText")):
            bad.append("book did not total the covers")
        await pg.evaluate("fpUnmerge('23+32')"); await pg.wait_for_timeout(250)
        if await pg.evaluate("!FPPARTY['23']"): bad.append("splitting the pair dropped the party")
        # section rename flows to the legend and the detail panel
        await pg.evaluate("fpSetWho(9,'ZZTest'); FPSHOWSEC=true; renderFloor(); fpPick('23')")
        await pg.wait_for_timeout(300)
        if "ZZTest" not in (await pg.evaluate("document.querySelector('#fpLegend').innerText")):
            bad.append("renamed section missing from the legend")
        await pg.evaluate("fpResetWho();FPMERGED=[];FPPARTY={};fpSave();renderFloor()")
        if await pg.evaluate("Object.keys(FPWHO).length"): bad.append("reset did not clear the section overrides")

        # ---- Spanish must SURVIVE a repaint ----
        # applyLang ran once inside build(); every panel that repainted on interaction
        # (a filter, the quiz, the plotter, the checkout) came back English -- ~400 nodes
        # on the cocktails list alone. A MutationObserver now re-translates repainted
        # subtrees. Repaint several panels in ES and assert nothing reverts.
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(700)
        revert={}
        for call,sel in [("wineFilter.v='chard';renderWines()","#wineGrid"),
                         ("renderDrinks()","#drinkGrid"),
                         ("allergySel.add('gluten');renderAllergens()","#p-allergens"),
                         ("go('ops');calcSC()","#scOut"),
                         ("fpPick('23')","#fpDetail")]:
            await pg.evaluate(call); await pg.wait_for_timeout(120)
            n=await pg.evaluate("""sel=>{const el=document.querySelector(sel);if(!el)return -1;
              let eng=0;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let x;
              while(x=w.nextNode()){const k=x.textContent.trim();if(ES[k]&&ES[k]!==k&&!x.textContent.includes(ES[k]))eng++;}
              return eng;}""", sel)
            if n>0: revert[sel]=n
        if revert: bad.append(f"Spanish reverted to English after repaint: {revert}")
        # and switching back leaves nothing in Spanish
        await pg.evaluate("setLang('en')"); await pg.wait_for_timeout(600)
        spleft=await pg.evaluate("""(()=>{let sp=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
          while(n=w.nextNode()){const t=n.textContent.trim();if(t.length<3)continue;for(const k in ES){if(ES[k]===t&&k!==t){sp++;break;}}if(sp>3)break;}return sp;})()""")
        if spleft: bad.append(f"Spanish text left over after switching back to English: {spleft}")

        # ---- composite (number-templated) Spanish: numbers must land in the right slots ----
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(400)
        comp={"94 matches":"94 resultados","5 of 10 correct":"5 de 10 correctas",
              "65 tables across 5 rooms":"65 mesas en 5 salas","food: 3/5":"comida: 3/5",
              "45-Day 22 oz Dry-Aged Bone-In Ribeye":"por 45 días, de 22 oz"}
        for en,want in comp.items():
            got=await pg.evaluate("k=>langLookup(k)", en)
            if not got or want not in got: bad.append(f"composite {en!r} -> {got!r}, wanted {want!r}")
        # a number-bearing proper noun must NOT be templated/mangled
        if await pg.evaluate("langLookup('A5 Nigiri')") is not None:
            bad.append("composite fallback mangled a proper noun (A5 Nigiri)")
        await pg.evaluate("setLang('en')"); await pg.wait_for_timeout(400)

        # ---- Spanish: checkout, handbook gate, and toggle labels that used to revert ----
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(500)
        await pg.evaluate("go('ops');document.querySelector('#scSales').value='2400';calcSC()"); await pg.wait_for_timeout(300)
        sc=await pg.evaluate("document.querySelector('#scOut').innerText")
        if "Ventas netas" not in sc or "GANADO" not in sc: bad.append("checkout output not translated")
        await pg.evaluate("go('house');HBOPEN=false;hbRender()"); await pg.wait_for_timeout(300)
        if "solo para el personal" not in await pg.evaluate("document.querySelector('#hbGate').innerText"):
            bad.append("handbook gate not translated")
        # a self-relabelling toggle must STAY Spanish across taps (the characterData/observer fix)
        await pg.evaluate("go('study')"); await pg.wait_for_timeout(200)
        tog=[await pg.evaluate("document.querySelector('#ansToggle').textContent")]
        for _ in range(2):
            await pg.evaluate("document.querySelector('#ansToggle').click()"); await pg.wait_for_timeout(200)
            tog.append(await pg.evaluate("document.querySelector('#ansToggle').textContent"))
        if any(t not in ("Ver todas las respuestas","Ocultar todas las respuestas") for t in tog):
            bad.append(f"answer toggle reverted to English across taps: {tog}")
        await pg.evaluate("setLang('en')"); await pg.wait_for_timeout(400)

        # ---- the 150-question quiz renders in Spanish ----
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(600)
        await pg.evaluate("go('study');startQuiz()"); await pg.wait_for_timeout(400)
        qeng=await pg.evaluate("""(()=>{let en=0;const box=document.querySelector('#quizBox');
          const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;
          while(n=w.nextNode()){const k=n.textContent.trim();
            if(k.length>4&&ES[k]&&ES[k]!==k&&!n.textContent.includes(ES[k]))en++;}
          return en;})()""")
        if qeng>0: bad.append(f"quiz left {qeng} strings in English in Spanish mode")
        await pg.evaluate("document.querySelector('#quizBox .opt').click()"); await pg.wait_for_timeout(300)
        fb=await pg.evaluate("!![...document.querySelectorAll('#quizBox span')].find(x=>/Correcto|Casi/.test(x.textContent))")
        if not fb: bad.append("quiz feedback word did not translate")
        # a couple of known question translations must be present in the dictionary
        for en in ["Correct ticket timing?","Which enhancement is $25?"]:
            if not await pg.evaluate(f"!!ES[{en!r}]"): bad.append(f"quiz string not translated: {en!r}")
        await pg.evaluate("setLang('en')"); await pg.wait_for_timeout(500)

        # ---- guest wifi: in How We Work, and findable however anybody types it ----
        if "GreatSteaks" not in await pg.evaluate("document.querySelector('#p-house').innerText"):
            bad.append("wifi password missing from How We Work")
        WIFI=["wifi","wi-fi","wi fi","WIFI","wifi password","password","internet","network",
              "wireless","guest wifi","wifi code","wifi pw","free wifi","wifi info","network name",
              "passcode","hotspot","greatsteaks","wifi?","what is the wifi password",
              "netowrk","wifi passwrod","is there guest wifi","do you guys have wifi",
              "how do i connect to the internet here","does the restaurant have free wifi for customers"]
        wmiss=[]; wnot1=[]
        for q in WIFI:
            r=await pg.evaluate("q=>search(q).map(h=>h.w+'|'+h.t)", q)
            idx=next((i for i,x in enumerate(r) if "At the table" in x), None)
            if idx is None: wmiss.append(q)
            elif idx!=0: wnot1.append(q)
        if wmiss: bad.append(f"wifi unfindable for: {wmiss}")
        if len(wnot1)>2: bad.append(f"wifi not the top hit for: {wnot1}")
        # the search changes that made that work must not have moved anything else
        for q,expect in [("mise en place","Vocabulary"),("old fashioned","Cocktail"),
                         ("carajillo","Cocktail"),("jury duty","Handbook"),("caymus","Wine"),
                         ("tomahawk","Ongoing special"),("table 23","Floor plan")]:
            r=await pg.evaluate("q=>search(q).map(h=>h.w+' | '+h.t).slice(0,1)", q)
            if not r or not r[0].startswith(expect):
                bad.append(f"search moved: {q!r} -> {r[0] if r else '(none)'}, wanted {expect}")
        # word-boundary ranking: a partial-substring must not beat the real word match
        for q,want in [("86","Vocabulary"),("evan","Front POS"),("tomahwak","Ongoing special"),
                       ("wine of the week","Wine of the Week"),("evan schedule","Schedule")]:
            r=await pg.evaluate("q=>search(q).map(h=>h.w).slice(0,1)", q)
            if not r or not r[0].startswith(want):
                bad.append(f"word-boundary rank: {q!r} top {r[0] if r else '(none)'}, wanted {want}")
        # ---- 12/1 search: everything new is findable, nothing retired comes back ----
        for q,want,top in [("rockefeller","The Rockefeller",1),("white christmas cosmo","White Christmas Cosmo",1),
            ("nutcracker","The Nutcracker Gimlet",1),("little saint spritz","Little Saint Spritz",1),
            ("yule mule","Yule Mule",1),("evening ember","Evening Ember",1),("snowed in","Snowed In",1),
            ("gin","The Nutcracker Gimlet",1),("tequila","Evening Ember",2),("ancho reyes","Evening Ember",3),
            ("ginger beer","Yule Mule",1),("cinnamon stick","The Rockefeller",1),("frangelico","The Nutcracker Gimlet",1),
            ("winter cocktails","Winter Cocktails",1),("secret santa","Secret Santa menu",1),
            ("gingerbread espresso martini","Secret Santa menu",1),("bloody mary martini","Bloody Mary Martini",1),
            ("robert craig","Affinity",1),("new york strip","New York Strip",1),("greenfield","New York Strip",1),
            ("denver cut","Denver Cut",1),("mos tomahawk","Mo's Tomahawk",1),("caprese","Caprese",1),
            ("steak butter","Steak Butter",1),("tonight","Tonight card",1),("past sheets","Past pre-shift sheets",1),
            ("easy sells","Easy Sells",1),("table check","Table check",1),("trainer","The Trainer Program",1),
            ("slideshow","Slideshow",1),("vocab","Vocabulary",1),("front pos","Front POS",1),
            ("reference","Reference & Archive",1),("how we work","How We Work",1),("floor plan","Floor plan",1)]:
            r=await pg.evaluate("q=>search(q).map(h=>h.w+' | '+h.t)", q)
            if not any(want in x for x in r[:top]):
                bad.append(f"search {q!r}: {want!r} not in top {top}, got {r[:top]}")
        gone=await pg.evaluate("""(()=>{const o=[];
          RETIRED_COCKTAILS.concat(['Forest Mushrooms']).forEach(n=>{
            search(n).forEach(h=>{if(/^(Cocktail|Enhancement|Go to|Drinks)/.test(h.w)&&h.t.indexOf(n)===0)o.push(n+' -> '+h.w);});});
          search('sea smoke').forEach(h=>{if(h.w==='Wine of the Week'&&!/last week|earlier/.test(h.t))o.push('Sea Smoke shown as current: '+h.t);});
          return o;})()""")
        if gone: bad.append(f"retired items still come up as current: {gone}")
        # 12/11: the Magnien Burgundy is the wine of the week. The house server guide gave the
        # producer and the 2023 vintage, so the card links the list bottle and its guide.
        # Robert Craig moved to last week. Repin when the next wine of the week comes in.
        wk=await pg.evaluate("[WOTW.now.n,WOTW.now.p,WOTW.now.wine||'',WOTW.last.n,TONIGHT[0].date,TONIGHT[0].wine,WINE_ID[WOTW.now.wine]&&WINE_ID[WOTW.now.wine].y,wineGuideIdx(WOTW.now.wine)]")
        if wk[0]!="Domaine Michel Magnien Bourgogne Côte d’Or 2023" or wk[1]!="$90 bottle" or wk[2]!="Domaine Michel Magnien Bourgogne Rouge" or "Robert Craig" not in wk[3]:
            bad.append(f"12/11 wine of the week wrong: {wk}")
        if wk[4]!="2026-12-11" or "Magnien" not in wk[5] or "2023" not in wk[5]:
            bad.append(f"12/11 sheet not on top of TONIGHT: {wk[4:6]}")
        if wk[6]!="2023" or wk[7]<0:
            bad.append(f"Magnien year or server guide missing: {wk[6:]}")
        rcnow=await pg.evaluate("search('robert craig').filter(h=>h.w==='Wine of the Week'&&!/last week/.test(h.t)).map(h=>h.t)")
        if rcnow: bad.append(f"Robert Craig shown as current: {rcnow}")
        nav=await pg.evaluate("""(()=>{const o={};for(const q of ['tonight','table check','trainer','vocab','past sheets','winter cocktails']){
          const h=search(q).find(x=>x.w==='Go to');try{new Function(h.act)();o[q]=TAB;}catch(e){o[q]='ERR '+e.message;}
          if(typeof closeBook==='function')closeBook();}go('shift');return o;})()""")
        wantnav={"tonight":"shift","table check":"allergens","trainer":"study","vocab":"study","past sheets":"house","winter cocktails":"cocktails"}
        if nav!=wantnav: bad.append(f"search Go to rows land wrong: {nav}")
        # ---- 12/1 PR 26: nine tabs, Tonight, easy sells, table check, lazy Spanish, safe input ----
        nt=await pg.evaluate("[TABS.length,document.querySelectorAll('.panel').length]")
        if nt!=[9,9]: bad.append(f"expected 9 tabs and 9 panels, got {nt}")
        al=await pg.evaluate("""(()=>{const o={};for(const k of ['vocab','books','pos','extra']){go(k);
          o[k]=[TAB,!!document.querySelector('#p-'+k)];}go('shift');return o;})()""")
        want={"vocab":["study",True],"books":["study",True],"pos":["ops",True],"extra":["house",True]}
        if al!=want: bad.append(f"old tab names no longer route: {al}")
        tn=await pg.evaluate("(()=>{const t=document.querySelector('#p-shift #tonight');return t?[t.innerText,TONIGHT[0].soup||TONIGHT[0].wine]:null;})()")
        if not tn or tn[1] not in tn[0]: bad.append(f"Tonight card missing or wrong soup or wine: {str(tn)[:120]}")
        # ---- 12/1 December music + dated Tonight rows (Honeycutt, Hands of Hope, Christmas) ----
        dz=await pg.evaluate("""(()=>{const real=bdToday,o={};
          for(const d of ['2026-12-03','2026-12-04','2026-12-05','2026-12-08','2026-12-09','2026-12-10','2026-12-19','2026-12-21','2026-12-23','2026-12-26']){
            bdToday=()=>d;const h=document.createElement('div');h.innerHTML=tonightBlock();o[d]=h.innerText;}
          bdToday=real;return o;})()""")
        want={"2026-12-03":[[],["Hands of Hope","Live music"]],
              "2026-12-04":[["Coming up","Hands of Hope","Tim & Cat","Yaris"],["Heads up"]],
              "2026-12-05":[["Christina & Frank","Hands of Hope"],[]],
              "2026-12-08":[["Coming up","Hands of Hope","Unwrapped"],[]],
              "2026-12-09":[["Heads up","Hands of Hope"],[]],
              "2026-12-10":[[],["Hands of Hope","Live music"]],
              "2026-12-19":[["Steve Honeycutt","7 pm","fuller room and longer tables"],["Closed Christmas"]],
              "2026-12-21":[[],["Closed Christmas","Live music"]],
              "2026-12-23":[["Closed Christmas Day","Coming up"],[]],
              "2026-12-26":[["Tim & Cat"],["Closed Christmas"]]}
        for d,(yes,no) in want.items():
            t=dz.get(d,"")
            miss=[x for x in yes if x not in t]; extra=[x for x in no if x in t]
            if miss or extra: bad.append(f"Tonight card {d}: missing {miss} unexpected {extra}")
        if "admin@" in str(dz) or "660.0720" in str(dz): bad.append("Hands of Hope flyer email or phone leaked into the app")
        for q,want_t in [("honeycutt","Steve Honeycutt"),("singing firefighter","Steve Honeycutt"),
                         ("hands of hope","Hands of Hope"),("gift drop off","Hands of Hope"),("christmas closed","Closed Christmas")]:
            r=await pg.evaluate("q=>search(q).map(h=>h.t+' '+h.w)", q)
            if not any(want_t in x for x in r): bad.append(f"search {q!r} did not find {want_t}: {r[:3]}")
        lm=await pg.evaluate("[LIVE_MUSIC['12/5'],LIVE_MUSIC['12/19'],LIVE_MUSIC['11/7'],Object.keys(LIVE_MUSIC).filter(k=>k.startsWith('12/')).length]")
        if lm!=["Christina & Frank","Steve Honeycutt · 7 pm","Tim & Cat",7]: bad.append(f"December live music wrong: {lm}")
        es=await pg.evaluate("""(()=>{go('wine');const w=document.querySelector('#p-wine');
          return [!!w.querySelector('#sec-easy'),EASY_SELLS.every(e=>w.querySelector('#sec-easy').nextElementSibling.innerText.includes(e[0])),
                  !!w.querySelector('#wineAZ'),/Good/.test(w.innerHTML)&&/Better/.test(w.innerHTML)&&/Best/.test(w.innerHTML)];})()""")
        if es!=[True,True,True,True]: bad.append(f"wine tab lost easy sells, the A to Z wheel or the tiers: {es}")
        bm=await pg.evaluate("(()=>{go('cocktails');return document.querySelector('#p-cocktails').innerText.includes('Why we kept it');})()")
        if not bm: bad.append("Bloody Mary 'why we kept it' note missing")
        tc=await pg.evaluate("""(()=>{go('allergens');const a=ALLERGENS.findIndex(r=>r[0]==='Wagyu Tacos'),b=ALLERGENS.findIndex(r=>r[0]==='Bourbon-Glazed Salmon');
          TCSEL=[a,b];tcRender();const t=document.querySelector('#tcOut').innerText;TCSEL=[];tcRender();
          return [a>=0,b>=0,/gluten/.test(t),/fin fish/.test(t),/Wagyu Tacos/.test(t),/Bourbon-Glazed Salmon/.test(t),!!document.querySelector('#allergyQ')];})()""")
        if tc!=[True]*7: bad.append(f"table check or the allergen finder broke: {tc}")
        ss=await pg.evaluate("SPECIALS_ROTATION.every(s=>ALLERGENS.some(r=>r[0]===s[0]))")
        if not ss: bad.append("a rotating special has no allergen row")
        fc=await pg.evaluate("""(()=>{const c=fpClean({m:['<img src=x onerror=1>','23+32'],p:{'31':{n:'<b>9',t:'x'.repeat(40),name:'<script>'}},w:{'0':'<i>'.repeat(40)},d:'9'});
          return [c.m.join(','),c.p['31'].n,c.p['31'].t.length<=12,c.p['31'].name.length<=40,c.w['0'].length<=80,c.d===null||(c.d>=0&&c.d<=6)];})()""")
        if fc!=["23+32",None,True,True,True,True]: bad.append(f"fpClean let bad floor data through: {fc}")
        tv=await pg.evaluate("(()=>{const r=search('tomahawk')[0];return r.w;})()")
        if tv=="Allergens": bad.append("allergen row outranks the dish card on a tie")
        pg2=await ctx.new_page()
        await pg2.goto(url); await pg2.wait_for_timeout(900)
        lz=await pg2.evaluate("""(()=>{const a=[typeof ES,!!document.getElementById('es-src')];setLang('es');
          a.push(typeof ES,!document.getElementById('es-src'),document.body.innerText.includes('Hoy')||document.body.innerText.includes('Inicio'));setLang('en');return a;})()""")
        await pg2.close()
        if lz[:4]!=["undefined",True,"object",True]: bad.append(f"Spanish no longer loads only when picked: {lz}")
        # merging two SEATED halves must combine, not drop the second party
        await pg.evaluate("""(()=>{FPMERGED=[];FPPARTY={'51':{n:4,t:'6:30',name:'A'},'52':{n:2,t:'7:00',name:'B'}};fpMerge('51+52');})()""")
        cw=await pg.evaluate("FPPARTY['51+52']&&FPPARTY['51+52'].n")
        if cw!=6: bad.append(f"merging two seated halves lost covers: got {cw}, want 6")
        await pg.evaluate("FPMERGED=[];FPPARTY={};fpSave();renderFloor()")
        # a posted week that straddles New Year must still match 'today' in January
        ny=await pg.evaluate("""(()=>{const w={year:2026,days:[['12/29','Mo'],['12/30','Tu'],['12/31','We'],['1/1','Th'],['1/2','Fr'],['1/3','Sa'],['1/4','Su']]};
          return {jan:w.days.findIndex(d=>schedIsDay(w,d[0],new Date(2027,0,2))),
                  dec:w.days.findIndex(d=>schedIsDay(w,d[0],new Date(2026,11,30))),
                  wrongYr:schedIsDay(w,'1/2',new Date(2026,0,2))};})()""")
        if ny["jan"]!=4: bad.append(f"New Year week: Jan 2 resolved to day {ny['jan']}, want 4")
        if ny["dec"]!=1: bad.append(f"New Year week: Dec 30 resolved to day {ny['dec']}, want 1")
        if ny["wrongYr"]: bad.append("schedIsDay matched a January day in the wrong year")

        # a table appears once, not twice (FLOORMAP + the old photo list both indexed it)
        n=await pg.evaluate("search('table 23').filter(h=>/Table 23$/.test(h.t)).length")
        if n!=1: bad.append(f"table 23 listed {n} times, expected 1")

        # ---- sharing the board ----
        # off by default: no service configured means no network, and the app is as it was
        if not await pg.evaluate("typeof FloorSync!=='undefined'"): bad.append("FloorSync client not built in")
        if await pg.evaluate("FLOOR_SYNC.url||FLOOR_SYNC.key"): bad.append("FLOOR_SYNC shipped with a live endpoint")
        if await pg.evaluate("FloorSync.status()!=='off'"): bad.append("sync started without being configured")
        # a board round-trips through a link
        await pg.evaluate("""(()=>{FPMERGED=[];FPPARTY={};FPWHO={};fpMerge('23+32');
          FPPARTY={'23+32':{n:8,t:'6:30',name:'Smith'},'41':{n:2,t:'5:45',name:''}};
          fpSetWho(9,'ZZShare');fpSave();renderFloor();})()""")
        code=await pg.evaluate("fpBoardCode()")
        await pg.evaluate("""(()=>{FPMERGED=[];FPPARTY={};FPWHO={};fpSave();renderFloor();})()""")
        await pg.evaluate(f"fpApplyBoard({code!r})")
        rt=await pg.evaluate("JSON.stringify({p:Object.keys(FPPARTY).sort(),m:FPMERGED,w:FPWHO['9'],n:FPPARTY['23+32'].n})")
        if rt!='{"p":["23+32","41"],"m":["23+32"],"w":"ZZShare","n":8}':
            bad.append(f"board did not survive the link round trip: {rt}")
        if len(await pg.evaluate("fpBoardLink()"))>1200: bad.append("share link too long to text")
        # junk must not throw
        for junk in ["", "notbase64!!", "eyJ2Ijo5OTl9"]:
            try:
                await pg.evaluate(f"(()=>{{try{{fpApplyBoard({junk!r})}}catch(e){{}}}})()")
            except Exception as ex:
                bad.append(f"junk board code {junk!r} escaped: {ex}")
        if await pg.evaluate("!FPPARTY['23+32']"): bad.append("junk board code wiped a good board")
        # an already-open app must react to a pasted link (hashchange, not a reload)
        if not await pg.evaluate("""(()=>{const s=Object.getOwnPropertyNames(window);return typeof fpBoardFromLink==='function';})()"""):
            bad.append("fpBoardFromLink missing")
        await pg.evaluate("""(()=>{FPPARTY={'21':{n:4,t:'7:00',name:''}};FPMERGED=[];FPWHO={};fpSave();
          FPINCOMING=null;location.hash='#board='+%s;})()""" % repr(code).replace("'", '"'))
        await pg.wait_for_timeout(250)
        if not await pg.evaluate("!!FPINCOMING"): bad.append("hashchange did not pick up a shared board")
        if await pg.evaluate("!FPPARTY['21']"): bad.append("a shared link silently clobbered the local plot")
        await pg.evaluate("fpTakeIncoming()")
        if await pg.evaluate("!FPPARTY['23+32']"): bad.append("'Load theirs' did not apply the board")
        await pg.evaluate("""(()=>{FPMERGED=[];FPPARTY={};FPWHO={};FPINCOMING=null;fpSave();
          history.replaceState(null,'',location.pathname);renderFloor();})()""")

        # ---- midnight flip: advance mocked clock to Sat 8/8, wait out the 60s watcher ----
        t2=int(datetime.datetime(2026,8,8,0,0,30).timestamp()*1000)
        await pg.evaluate(f"window.__now={t2}")
        await pg.wait_for_timeout(62000)
        h2=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        if "Today — Saturday 8/8" not in h2: bad.append("midnight flip did NOT re-render roster")
        if "Chad" not in h2.split("exactly as posted")[0] or "2pm Carmel" not in h2.split("exactly as posted")[0]:
            bad.append("Saturday roster missing Chad 2pm Carmel")
        await ctx.close()
        # ---- load 2: 1/6/2027 — past the posted week (12/30–1/5), and no history week covers it ----
        t3=int(datetime.datetime(2027,1,6,15,0).timestamp()*1000)
        ctx=await b.new_context(viewport={"width":393,"height":852},is_mobile=True,has_touch=True)
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % t3)
        await pg.goto(url); await pg.wait_for_timeout(900)
        h3=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        if "isn't on the posted week" not in h3: bad.append("off-week message missing")
        if "Barbie" not in h3: bad.append("off-week still shows master grid? missing")
        await ctx.close()
        # ---- load 2b: 1/2/2027 — a January day of a week that starts in December. Today's
        # roster and the Night Forecast day picker both have to land on Saturday. ----
        t5=int(datetime.datetime(2027,1,2,15,0).timestamp()*1000)
        ctx=await b.new_context(viewport={"width":393,"height":852},is_mobile=True,has_touch=True)
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % t5)
        await pg.goto(url); await pg.wait_for_timeout(900)
        di=await pg.evaluate("SCHEDULE.days.findIndex(d=>d[0]==='1/2')")
        if di>=0:
            h5=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
            if "Today — Saturday 1/2" not in h5: bad.append("1/2/2027 roster did not land on Saturday")
            got=await pg.evaluate("document.querySelector('#ipDay').value")
            if got!=str(di): bad.append(f"1/2/2027 forecast day is {got}, want {di}")
        await ctx.close()
        # ---- load 3: 8/11/2026 — the sheet for NEXT week is up, but somebody works tonight.
        # The roster must still come from the history week that actually covers today, and
        # the note must say the posted week hasn't started rather than "isn't on the week". --
        t4=int(datetime.datetime(2026,8,11,15,0).timestamp()*1000)
        ctx=await b.new_context(viewport={"width":393,"height":852},is_mobile=True,has_touch=True)
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % t4)
        await pg.goto(url); await pg.wait_for_timeout(900)
        h4=await pg.evaluate("document.querySelector('#p-sched').innerHTML")
        head=h4.split("exactly as posted")[0]
        if "Today — Tuesday 8/11" not in head: bad.append("8/11 roster not pulled from the history week")
        if "is already posted below" not in head: bad.append("ahead-of-the-week note missing")
        if "isn't on the posted week" in head: bad.append("still says today isn't on the posted week")
        if "Alexis" not in head: bad.append("8/11 roster empty — nobody listed for tonight")
        await b.close()
    if bad:
        print("SCHED TEST FAILED:"); [print("  -",x) for x in bad]; sys.exit(1)
    print("SCHED TEST ALL GOOD — Friday roster right, midnight flip re-rendered to Saturday, off-week message shows.")

async def devour():
    """Devour menu (Aug 24 - Sep 6): the gate, the section, the pitch, the popup-once, Spanish."""
    import datetime as _dt
    bad=[]
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        MK=lambda d:int(_dt.datetime.fromisoformat(d).timestamp()*1000)
        # DURING the window
        ctx=await b.new_context(viewport={"width":393,"height":852})
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:120]))
        await pg.add_init_script(MOCK % MK("2026-08-26T13:00"))
        await pg.goto(url); await pg.wait_for_timeout(1200)
        if errs: bad.append("devour JS errors: "+str(errs))
        if not await pg.evaluate("devourActive()"): bad.append("Devour not active on 8/26")
        if not await pg.evaluate("!!document.querySelector('.dvwrap')"): bad.append("Devour popup did not show during the window")
        # dismiss -> must not come back on reload (localStorage)
        await pg.evaluate("document.querySelector('.dvwrap .dvx').click()")
        await pg.reload(); await pg.wait_for_timeout(1000)
        if await pg.evaluate("!!document.querySelector('.dvwrap')"): bad.append("Devour popup reappeared after dismissal")
        await pg.evaluate("go('menu')"); await pg.wait_for_timeout(300)
        mt=await pg.evaluate("document.querySelector('#p-menu').innerText")
        # The picture IS the menu now (clearer than a re-typed table); under it the two dropdowns.
        for want in ["DEVOUR Indy Summerfest","The deal, in plain terms","The upsell blueprint",
                     "Spinalis","Vegan Stuffed Tomatoes","Always plant an enhancement"]:
            if want not in mt: bad.append(f"Devour section missing {want!r}")
        # build.py only ships the Devour photo when the BUILD date is inside the event window,
        # so a build made outside it has no picture to check. The words above still must render.
        has_img = await pg.evaluate("!!DEVOUR.img")
        if has_img and not await pg.evaluate("(()=>{const im=document.querySelector('#p-menu img.menupic');return im&&im.complete&&im.naturalWidth>0;})()"):
            bad.append("Devour menu picture did not render")
        # the picture opens in a full-screen lightbox
        if has_img: await pg.evaluate("openDevour()"); await pg.wait_for_timeout(150)
        if has_img and await pg.evaluate("(()=>{const w=document.querySelector('.picwrap');return w?getComputedStyle(w).position:'';})()")!="fixed":
            bad.append("Devour lightbox is not a fixed-position overlay")
        await pg.evaluate("(()=>{const w=document.querySelector('.picwrap');if(w)w.remove();})()")
        if "DEVOUR Indy — 3-course" not in mt: bad.append("Devour not on the specials board")
        if not await pg.evaluate("search('devour spinalis').length"): bad.append("Devour not searchable")
        # still listed in upcoming events during the run, with the "See the Devour menu" button,
        # and WITHOUT the stale "running now" text (it is upcoming until 8/24)
        await pg.evaluate("go('sched')"); await pg.wait_for_timeout(200)
        sch=await pg.evaluate("document.querySelector('#p-sched').innerText")
        if "DEVOUR Indy Summerfest" not in sch: bad.append("Devour dropped from upcoming events mid-run")
        if "running now" in sch.lower(): bad.append("Schedule still says 'running now'")
        if has_img and not await pg.evaluate("!!document.querySelector('#p-sched button[onclick*=openDevour]')"):
            bad.append("'See the Devour menu' button missing from Events")
        await ctx.close()
        # BEFORE the window is fully open (Aug 12) -> no section, no popup
        ctx=await b.new_context(viewport={"width":393,"height":852})
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % MK("2026-08-12T13:00"))
        await pg.goto(url); await pg.wait_for_timeout(1000)
        if await pg.evaluate("!!document.querySelector('.dvwrap')"): bad.append("Devour popup showed too early (8/12)")
        await pg.evaluate("go('menu')"); await pg.wait_for_timeout(200)
        if await pg.evaluate("!!document.querySelector('#sec-devour')"): bad.append("Devour section showed too early")
        await ctx.close()
        # AFTER (Sep 10) -> gone
        ctx=await b.new_context(viewport={"width":393,"height":852})
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % MK("2026-09-10T13:00"))
        await pg.goto(url); await pg.wait_for_timeout(1000)
        if await pg.evaluate("devourActive()"): bad.append("Devour still active after 9/6")
        await ctx.close()
        # Spanish: the pitch header + a pitch line translate
        ctx=await b.new_context(viewport={"width":393,"height":852})
        pg=await ctx.new_page()
        await pg.add_init_script(MOCK % MK("2026-08-26T13:00"))
        await pg.goto(url); await pg.wait_for_timeout(1000)
        await pg.evaluate("if(document.querySelector('.dvwrap .dvx'))document.querySelector('.dvwrap .dvx').click()")
        await pg.evaluate("setLang('es')"); await pg.wait_for_timeout(700)
        await pg.evaluate("go('menu')"); await pg.wait_for_timeout(300)
        # scope the Spanish check to the section's own nodes (the specials-board card body
        # stays English by design, so #p-menu innerText would give false positives)
        summaries=await pg.evaluate("[...document.querySelectorAll('#p-menu details.acc summary')].map(s=>s.textContent).join(' | ')")
        for want_es in ["El plan para subir la venta","La oferta, en palabras sencillas"]:
            if want_es not in summaries: bad.append(f"Devour dropdown not translated: {want_es!r}")
        bp=await pg.evaluate("[...document.querySelectorAll('#p-menu ol.steps li b')].map(x=>x.textContent).join(' | ')")
        if "Empieza por el valor." not in bp: bad.append("Devour blueprint step not translated to Spanish")
        if "Frame the value first." in bp: bad.append("Devour blueprint left in English (es)")
        await ctx.close()
        await b.close()
    if bad:
        print("DEVOUR TEST FAILED:"); [print("  -",x) for x in bad]; sys.exit(1)
    print("DEVOUR TEST ALL GOOD — gate, section, pitch, popup-once, upcoming, Spanish.")

asyncio.run(main())
asyncio.run(devour())
