/* ============================================================
 MO'S CO-WORK — DATA
 Sources: MoS-Training-Transfer-2026-08-02 vault.
 Newest file wins on conflicts (noted inline where they exist).
 ============================================================ */

/* WINE — [name, cat, tier, price, region/story, flavors, tannin, acid, body, finish, pairing, pitch]
 cat: cab | merlot | pinot | old | champ | gred | gwhite tier: Good | Better | Best */
const W = (n,c,t,p,r,f,T,A,B,fin,pair,pitch)=>({n,c,t,p,r,f,T,A,B,fin,pair,pitch});

const WINES = [
 /* ---- PORT (also on the after-dinner shelf in Drinks) ---- */
 W("Quinta do Noval Black Reserve Port","port","Good","$16","Douro, Portugal","Black fruit, chocolate, sweet fortified red","High","Low","Full","Sweet and warming — a dessert in a glass","after dinner, chocolate desserts","Fortified, so it is sweeter and stronger than a table red. Pour it with the chocolate cake or on its own after the plates are cleared."),
 W("Smith Woodhouse 10yr Tawny Port","port","Better","$20","Douro, Portugal","Nutty, caramel, dried fruit","Med-High","Low","Med-Full","Long nutty caramel finish","cheesecake, carrot cake, cheese","Ten years in barrel turns it tawny — nuts and caramel instead of black fruit. The easy step up from the Black Reserve."),
 W("Quinta do Noval 20yr Tawny Port","port","Best","$38","Douro, Portugal","Walnut, caramel, orange peel","High","Low","Full","Rich, layered, very long","the celebration pour","Twenty years. This is the one to suggest when someone says 'something special' after dinner."),
/* ---- CABERNET & RED BLENDS (bottles) ---- */
W("Buehler Estate Cabernet 2021","cab","Good","$105","Napa Valley","Blackberry, cassis, dark cherry, light oak spice","Med-High","Med","Full","Classic Napa finish, firm but not trophy-heavy","NY Strip, Filet Mignon, Steak 47","Strong Napa Cabernet value. Classic structure without trophy pricing."),
W("Cade Estate Howell Mountain 2022","cab","Better","$180","Howell Mountain, Napa — mountain fruit, graphite, firmer tannin","Blackberry, cassis, black plum, dark chocolate, espresso, graphite","High","Med-High","Full","Long, mountain-structured, graphite and cocoa","Delmonico Ribeye, Mo's Tomahawk, Porterhouse, FarBuckle","Howell Mountain gives it elevation, darker fruit, and serious tannin for marbled steak. Wine-of-the-week note: high elevation Howell Mountain means smaller, more concentrated grapes — bolder structure than valley-floor Cabs."),
W("Cain 5 \"Spring Mountain\" 2012","cab","Best","$300","Spring Mountain, Napa — aged Bordeaux-style","Dried cherry, cedar, tobacco, dried herbs, earth","Med","Med-High","Med-Full","Aged, savory, earthy, harmonious","Filet, NY Strip, A5 Wagyu if guest likes mature wine","This is bottle-age and harmony, not just raw Napa power."),
W("Cain 5 \"Spring Mountain\" 2013","cab","Best","$300","Spring Mountain, Napa","Black cherry, cedar, tobacco, cocoa, forest floor","Med-High","Med-High","Med-Full","Savory, layered, evolved","NY Strip, Delmonico, Short Rib Pasta","Bordeaux-style Napa blend with age, more nuanced than a plush Cabernet."),
W("Cain 5 \"Spring Mountain\" 2014","cab","Best","$325","Spring Mountain, Napa","Black cherry, graphite, cedar, dried herbs, tobacco, cocoa","Med-High","Med-High","Med-Full","Long, earthy, savory spice","Mo's Tomahawk, NY Strip, Filet for serious wine guests","Aged Spring Mountain blend; great for guests who like tobacco, cedar, and earth. Training-sheet line: much more about harmony and evolution than sheer Napa power — layered, savory, and it opens up beautifully through the meal."),
W("Cakebread Cellars 2021","cab","Better","$180","Napa — recognizable Napa family name","Blackberry, currant, plum, vanilla, baking spice","Med-High","Med","Full","Polished Napa finish, smooth oak","Filet Mignon, NY Strip, business dinner steak table","A familiar premium Napa name; easy confident steak recommendation."),
W("Caymus \"California\" 2022","cab","Good","$100","Wagner family; plush Caymus style","Ripe blackberry, dark cherry, cocoa, vanilla","Med","Low-Med","Full","Plush, smooth, fruit-forward","Ribeye, Filet, guest who asks for Caymus style","Caymus richness at a friendlier bottle price."),
W("Caymus Napa Valley 2023","cab","Better","$155","Napa — Wagner family","Dark cherry, cassis, blackberry jam, chocolate, vanilla","Med","Low-Med","Full","Plush, rich, recognizable","Delmonico Ribeye, NY Strip, Mo's Tomahawk","The name a lot of Cabernet drinkers recognize; plush and easy with steak."),
W("Caymus Special Select 2019","cab","Best","$525","Napa — Wagner flagship. Only wine ever named Wine Spectator Wine of the Year twice","Black fruit, cassis, mocha, sweet oak, dark chocolate","Med-High","Med","Full","Long, lush, special-occasion Caymus","Mo's Tomahawk, Porterhouse, Wagyu, high-check celebration","If they already like Caymus, this is the special-occasion jump."),
W("Caymus \"Suisun Grand Durif\" 2021","cab","Good","$65","Suisun Valley — Petite Sirah/Durif","Blackberry, blueberry, black pepper, cocoa","High","Med","Full","Dark, grippy, bold","Prime Meatballs, Short Rib Pasta, Delmonico","Petite Sirah/Durif style: dark color, dark fruit, more grip, friendly price."),
W("Far Niente \"Bella Union\" 2021/2023","cab","Good","$105","Rutherford-style, by Far Niente","Black cherry, cassis, cedar, plum, dark chocolate, vanilla","Med","Med","Full","Polished, integrated, smooth","Filet, NY Strip, Steak 47","By Far Niente, polished Rutherford-style Cabernet blend without Far Niente pricing."),
W("Far Niente Napa Valley 2022","cab","Better","$225","Napa — luxury house polish","Cassis, blackberry, plum, cedar, cocoa, polished oak","Med-High","Med","Full","Elegant, long, luxury Napa","Filet, NY Strip, business dinner, anniversary","Classic Napa luxury house; premium and polished without going to Opus-level pricing."),
W("Faust Napa Valley 2022","cab","Good","$100","Napa","Blackberry, dark cherry, cassis, cocoa, spice","Med-High","Med","Full","Structured but approachable","Ribeye, NY Strip, table moving from glasses to bottle","Strong $100 Napa lane; clear step up from glass Cabernet."),
W("Groth Oakville Estate 2022","cab","Better","$150","Oakville, Napa — classic cab power","Blackberry, cassis, dark plum, cocoa, cedar, baking spice","High","Med","Full","Structured, classic Oakville steak finish","Ribeye, Mo's Tomahawk, NY Strip","Classic Oakville Cabernet: dark fruit, cocoa, cedar, and tannin for marbling. Wine-of-the-week note: power with polish — Oakville depth that stays smooth and approachable."),
W("\"Halo\" Trefethen 2015","cab","Best","$550","Napa — Trefethen flagship","Cassis, blackberry, dried plum, cedar, leather, cocoa","High","Med","Full","Long, rare, serious, age-polished","Mo's Tomahawk, Porterhouse, Wagyu, collector table","Trophy-level Napa Cabernet for a table that wants rare and serious."),
W("\"Halo\" Trefethen 2017","cab","Best","$550","Napa — Trefethen flagship","Black currant, dark cherry, graphite, oak spice, cocoa","High","Med","Full","Long, powerful, polished","Delmonico, Mo's Tomahawk, high-end celebration","Not just a familiar label; this is the serious Trefethen flagship."),
W("Justin \"Isosceles\" 2021","cab","Better","$180","Paso Robles — warm, bold, ripe","Black cherry, cassis, plum, dried herbs, vanilla spice","Med-High","Med","Full","Structured, Bordeaux-style, dark fruit","NY Strip, Short Rib Pasta, Delmonico","Bordeaux-style California blend, structured and dark without being standard Napa."),
W("Mt. Veeder Napa Valley 2022","cab","Better","$150","Mt. Veeder, Napa — dark mountain cab","Black currant, blackberry, mountain herbs, cocoa, graphite","High","Med-High","Full","Dark, firm, mountain-style","Ribeye, Mo's Tomahawk, Porterhouse","Mountain Cabernet: darker, more structured, more serious."),
W("Opus \"Overture\" NV/2021","cab","Best","$300","Napa — Mondavi & Rothschild prestige","Blackberry, cassis, dark cherry, cedar, cocoa, espresso","Med-High","Med","Full","Fine tannins, layered, polished","Filet, NY Strip, anniversary/business dinner","From Opus One; prestige and polish without full Opus pricing. Training-sheet line: incredibly layered and polished — it is about elegance and refinement, not just being a huge Napa Cab."),
W("Opus One Napa Valley 2021","cab","Best","$900","Napa — the trophy name","Cassis, blackberry, plum, violet, cedar, baking spice","High","Med-High","Full","Extremely long, refined, trophy Napa","Mo's Tomahawk, A5 Wagyu, milestone anniversary","The Napa trophy name: story, recognition, polish, special occasion."),
W("Orin Swift \"8 Years in the Desert\" 2023","cab","Good","$85","Orin Swift / Dave Phinney bold label","Blackberry jam, raspberry, cherry, vanilla, spice","Med","Med","Full","Big, ripe, crowd-pleasing","Prime Meatballs, Short Rib Pasta, ribeye table sharing a bottle","Bold Orin Swift red blend; great for guests who like Prisoner-style wines."),
W("Orin Swift \"Palermo\" 2022","cab","Better","$130","Orin Swift Cabernet lane","Blackberry, currant, dark plum, chocolate, oak spice","Med-High","Med","Full","Dramatic, rich, fruit-forward Cabernet finish","Delmonico, NY Strip, Mo's Tomahawk","Orin Swift's Cabernet lane: bold packaging, big fruit, steakhouse style."),
W("Patrimony by Daou","cab","Best","$550","Paso Robles — Daou family power","Black cherry, cassis, blackberry, cocoa, graphite, sweet spice","High","Med","Full","Powerful, plush, luxury Paso","Mo's Tomahawk, Porterhouse, high-check Cabernet guest","The high-end Daou bottle: powerful luxury Cabernet experience."),
W("PlumpJack Oakville Estate 2019","cab","Best","$350","Oakville, Napa","Blackberry, cassis, plum, cocoa, vanilla, cedar","High","Med","Full","Deep, polished Oakville finish","Ribeye, NY Strip, special occasion steak table","Premium Oakville Cabernet with a strong reputation and real depth."),
W("Quintessa Napa Valley 2022","cab","Best","$550","Rutherford, Napa — single biodynamic estate","Black cherry, cassis, plum, cocoa, graphite, subtle spice","Med-High","Med-High","Full","Refined, layered, polished tannins","Wagyu, Mo's Tomahawk, anniversary table","Single biodynamic Rutherford estate; powerful but elegant. Training-sheet line: an experience wine — biodynamic single estate in Rutherford, balance over power, built to elevate a premium steak rather than overpower it."),
W("Robert Craig \"Affinity\" 2021","cab","Better","$125","Napa blend","Black cherry, currant, plum, cedar, dried herbs","Med-High","Med","Full","Structured, approachable Napa blend","NY Strip, Filet, Steak 47","Great bridge between value Napa and serious Napa."),
W("Shafer \"Relentless\"","cab","Better","$250","Napa — Syrah/Petite Sirah, NOT Cabernet","Black plum, blackberry, dark chocolate, white pepper, savory meat","Med-High","Med","Full","Plush, peppery, meaty, bold","Delmonico, Short Rib Pasta, Prime Meatballs","Syrah/Petite Sirah, not Cabernet; darker, meatier, peppery curveball."),
W("Silver Oak \"Timeless\" 2021","cab","Best","$350","Napa","Cassis, blackberry, vanilla, cedar, clove, cocoa","Med-High","Med","Full","Long, polished, elevated Silver Oak","Mo's Tomahawk, NY Strip, celebration steak table","For the guest who respects Silver Oak and wants the more special expression."),
W("Silver Oak Napa Valley 2019","cab","Better","$285","Napa","Blackberry, black cherry, cedar, vanilla, baking spice","Med-High","Med","Full","Classic, polished, recognizable","Ribeye, NY Strip, business dinner","Classic luxury steakhouse Cabernet; very safe premium name."),
W("Silver Oak Alexander Valley 2020","cab","Better","$186","Alexander Valley — American oak","Blackberry, black cherry, raspberry, cedar, vanilla, clove","Med","Med","Full","Silky, polished, American oak","Filet, NY Strip, guests who want Silver Oak under Napa price","Approachable Silver Oak with cedar and vanilla from American oak."),
W("The Prisoner California 2023","cab","Good","$75","California red blend","Blackberry, raspberry, cherry, cocoa, vanilla spice","Med","Med","Full","Smooth, ripe, crowd-pleasing","Prime Meatballs, Short Rib Pasta, mixed steak table","Familiar, rich red blend; safe bottle when the whole table wants red."),

/* ---- MERLOT ---- */
W("Advice From John, Orin Swift","merlot","Good","$60","California — Orin Swift (Dave Phinney)","Blackberry pie, black plum, sage, espresso finish","Low-Med","Med","Med-Full","Plush, soft, aromatic modern-California red (77% Merlot with Petite Sirah, Syrah, Grenache)","Filet, Steak 47, guest who finds Cab too dry","Fun story: the label is a real photo of bathroom-stall graffiti — the 'advice' comes from THE john. Phinney's project to make Merlot cool again."),
W("Duckhorn Merlot 2022","merlot","Good","$65","Napa — Duckhorn family","Dark red berries, black cherry, plum, floral notes","Med","Med","Med-Full","Polished, supple, balanced","Filet, NY Strip, smooth-red guest","Classic Napa Merlot name; soft but structured enough for steak."),
W("Duckhorn Paraduxx 2021","merlot","Good","$85","Napa red blend","Black cherry, plum, blackberry, cocoa, sweet spice","Med","Med","Full","Richer, rounder, red-blend finish","Filet, ribeye, Short Rib Pasta","Duckhorn-family richness if they like Merlot softness but want more body."),
W("Emmolo Napa Valley Merlot 2022","merlot","Good","$60","Napa","Plum, black cherry, mocha, soft herbs","Low-Med","Med","Med-Full","Smooth, plush, friendly","Filet, Steak 47, Prime Meatballs","Smooth Napa Merlot at a friendly bottle price."),

/* ---- PINOT NOIR ---- */
W("Belle Glos \"Dairyman\" 2023","pinot","Good","$65","California — richer style","Black currant, cherry pie, plum, cedar, milk chocolate","Low-Med","Med","Med-Full","Smooth, richer California Pinot","Filet, salmon, stuffed chicken, soft-red guests","Pinot Noir, but fuller and richer than Oregon; dark fruit and smoothness."),
W("Domaine Drouhin \"Dundee Hills\" 2023","pinot","Better","$105","Willamette Valley, OR — Burgundy family in Oregon","Rhubarb, sour cherry, dried violets, black tea, white pepper","Low-Med","Med-High","Med","Elegant, earthy, Burgundy-rooted","Filet, Miso Sea Bass, Chilean Sea Bass, A5 if they want elegance","Oregon Pinot with Burgundy roots; elegant, earthy, high-scoring."),
W("Gary Farrell Russian River Valley 2022","pinot","Better","$120","Russian River, CA — Pacific fog slows ripening, keeps acidity","Luxardo cherry, rose petal, fennel, wild raspberry, blood orange","Low-Med","Med-High","Med","Tangy, savory, serious Pinot","Filet, stuffed chicken, salmon/sea bass, meatballs, mushrooms","Russian River Pinot with more depth, savory cherry, and rose."),
W("Landmark \"Overlook\" Pinot Noir 2021","pinot","Good","$55","California","Cherry, raspberry, strawberry, light spice","Low","Med","Med","Clean, soft, easy Pinot finish","Filet, chicken, guest avoiding heavy red","Good value Pinot bottle when they want lighter red."),
W("Roco \"Gravel Road\" 2022","pinot","Good","$75","Oregon","Red cherry, cranberry, raspberry, earth, spice","Low-Med","Med-High","Med","Fresh, earthy Oregon-style finish","Filet, seafood if red is requested, roasted mushrooms","Cooler-climate Pinot feel: fresh, lighter, earthy."),
W("Sea Smoke Estate \"TEN\" 2023","pinot","Best","$250","Sta. Rita Hills, Santa Barbara — coastal power","Dark cherry, blackberry, cola, spice, baking chocolate","Med","Med","Full for Pinot","Long, plush, high-end California Pinot","Filet, Wagyu, special Pinot drinker","Special Pinot bottle; richer, more powerful Santa Rita Hills style."),

/* ---- OLD WORLD ---- */
W("Bodegas Muga Reserva Rioja","old","Good","$84","Rioja, Spain — Tempranillo","Red cherry, plum, vanilla, tobacco, leather","Med","Med-High","Med-Full","Savory, spicy, food-friendly","NY Strip, Prime Meatballs, Short Rib Pasta","Classic Rioja: less jammy than Napa, more savory and food-driven."),
W("Bodegas Penafiel Ribera del Duero Crianza","old","Good","$75","Ribera del Duero, Spain","Blackberry, plum, dark cherry, cocoa, spice","Med-High","Med","Full","Firm, dry, steak-friendly","Ribeye, NY Strip, Delmonico","Spanish Tempranillo with more structure; good if they want steak red without Napa fruit."),
W("Borsao Garnacha","old","Good","$27","Spain — best budget red","Raspberry, strawberry, cherry, pepper","Low-Med","Med","Med","Juicy, simple, easy","Apps, Prime Meatballs, casual red bottle","Best budget red: fruit-forward, easy, not too dry."),
W("Ca'marcanda Tuscany 2023","old","Better","$125","Bolgheri, Tuscany","Black cherry, plum, cassis, Mediterranean herbs, spice","Med-High","Med-High","Full","Polished, Italian, savory","NY Strip, Short Rib Pasta, Delmonico","Tuscan/Bolgheri-style polish with more acidity and food balance than Napa."),
W("Chateau Laffitte-Laujac Medoc","old","Good","$66","Medoc, Bordeaux, France","Black currant, plum, cedar, earth, dried herbs","Med-High","Med-High","Med-Full","Dry, earthy, classic Bordeaux","Filet, NY Strip, roasted mushrooms","Classic Bordeaux feel: drier, earthier, more restrained."),
W("Chateau Larose-Trintaudon Haut-Medoc","old","Good","$75","Haut-Medoc, Bordeaux, France","Cassis, dark cherry, tobacco, cedar, graphite","Med-High","Med-High","Med-Full","Structured, dry, food-driven","NY Strip, Filet, Steak 47","Haut-Medoc Bordeaux, good for guests who do not want big Napa fruit."),
W("Chateau L'eyzer Pomerol 2022","old","Better","$105 / $225","Pomerol, Bordeaux — Merlot-led","Black currant, plum, mint, earth, dark cherry","Med","Med","Med-Full","Richer Merlot-driven Bordeaux","Filet, Steak 47, guest wanting softness","Pomerol is Merlot-led Bordeaux: softer, rounder, still classic."),
W("Chateau Plince Pomerol","old","Better","$90 / $105","Pomerol, Bordeaux","Plum, black cherry, cocoa, cedar, earth","Med","Med","Med-Full","Velvety, earthy, elegant","Filet, NY Strip, special Merlot guest","A softer Bordeaux move for a guest who likes Merlot but wants Old World."),
W("Crocus L'Atier Malbec de Cahors","old","Good","$75","Cahors, France — French Malbec","Black plum, blackberry, violet, cocoa, pepper","High","Med","Full","Dark, rustic, grippy","Delmonico, Short Rib Pasta, Prime Meatballs","French Malbec: darker and more structured than easy Argentine Malbec."),
W("Domaine Michel Magnien Bourgogne Rouge","old","Better","$90","Burgundy, France — true Burgundy Pinot","Red cherry, cranberry, earth, tea, mushroom","Low-Med","High","Light-Med","Elegant, earthy, bright","Filet, sea bass if guest wants red, mushrooms","True Burgundy Pinot: lighter, earthier, more refined."),
W("Domaine du Pegau Chateauneuf-du-Pape","old","Better","$171","Southern Rhone, France","Black cherry, kirsch, raspberry, herbs, pepper, leather","Med","Med","Full","Warm, spicy, savory","Delmonico, Short Rib Pasta, Prime Meatballs","Southern Rhone power; great if they want bold but not Cabernet."),
W("Domaine de la Solitude Cotes du Rhone","old","Good","$36","Rhone, France","Red cherry, raspberry, herbs, pepper","Low-Med","Med","Med","Easy, savory, food-friendly","Apps, Prime Meatballs, chicken, casual bottle","Easy French red: lighter, savory, great value."),
W("Drouhin-Vaudon Chablis","old","Good","$60","Chablis, Burgundy — UNOAKED Chardonnay","Lemon, green apple, pear, chalk, mineral","None","High","Light-Med","Crisp, mineral, clean","Seafood Tower, oysters, Chilean Sea Bass, scallops","Unoaked Chardonnay from Chablis: bright and mineral, not buttery."),
W("El Coto Rioja Crianza","old","Good","$36","Rioja, Spain","Cherry, strawberry, vanilla, light spice","Med","Med","Med","Smooth, lightly savory","Prime Meatballs, apps, casual steak bottle","Easy Rioja value; more food-friendly than big California red."),
W("Guigal Gigondas","old","Good","$75","Rhone, France","Blackberry, black cherry, pepper, garrigue herbs","Med-High","Med","Full","Spicy, savory, dry","Ribeye, Short Rib Pasta, Prime Meatballs","Rhone red with pepper and herbs; great for richer, savory dishes."),
W("Joseph Drouhin Gevry-Chambertin","old","Best","$231","Burgundy, France","Red cherry, black cherry, earth, spice, forest floor","Med","High","Med","Long, elegant, serious Burgundy","Filet, A5 Wagyu, special Pinot guest","Serious Burgundy; elegant, earthy, and built for a wine person."),
W("Joseph Drouhin Macon-Villages","old","Good","$44","Burgundy, France — UNOAKED Chardonnay","Green apple, lemon zest, white peach, flowers","None","High","Light-Med","Crisp, bright, unoaked","Miso Sea Bass, Chilean Sea Bass, scallops, Seafood Tower","Unoaked Burgundy Chardonnay; clean and bright with seafood."),
W("L'Ecole \"Apogee\" 2020","cab","Better","$120","Washington State — Bordeaux-style blend","Black cherry, cassis, plum, cedar, tobacco, spice","Med-High","Med","Full","Structured Washington blend","NY Strip, ribeye, Short Rib Pasta","Washington Bordeaux-style blend; structured and dark without Napa sweetness."),
W("Le Serre Nuove \"Ornellaia\" 3L 2022","old","Best","$400","Bolgheri, Italy — large format","Black cherry, cassis, plum, herbs, graphite","Med-High","Med-High","Full","Polished, large-format, celebratory","Large steak table, Mo's Tomahawk, Porterhouse","Large-format Ornellaia-family Super Tuscan; built for a group celebration."),
W("Marquis de Riscal Reserva Rioja","old","Good","$57 / $70","Rioja, Spain","Cherry, plum, vanilla, cedar, tobacco","Med","Med-High","Med-Full","Classic Rioja spice and oak","NY Strip, Prime Meatballs, Short Rib Pasta","Recognizable Rioja; savory, classic, easy with steak and pasta."),
W("Ornellaia Super Tuscan 2022","old","Best","$600","Bolgheri, Italy — elite Super Tuscan","Black cherry, brambleberry, eucalyptus, milk chocolate, clove, graphite","High","Med-High","Full","Long, elite, Mediterranean luxury","Wagyu, Mo's Tomahawk, high-end Italian wine guest","One of the great Super Tuscans: Bordeaux grapes with Italian character."),
W("Possessioni \"Sergio Alighieri\" 2018","old","Good","$60 / $220","Italy","Cherry, plum, dried herbs, spice, earth","Med","Med-High","Med","Dry, savory, Italian","Prime Meatballs, Short Rib Pasta, NY Strip","Italian red with acidity and savory character; great with tomato/cream pasta."),
W("Tenute \"Lucente\" Tuscany 2022/2023","old","Good","$80","Tuscany — second wine of Luce","Rich cherry, cassis, fresh olive, dark spice","Med","Med-High","Med-Full","Fine tannins, smooth Super Tuscan style","Filet, Short Rib Pasta, Prime Meatballs","Second wine of Luce; Super Tuscan style without luxury pricing."),

/* ---- CHAMPAGNE ---- */
W("Louis Roederer Cristal","champ","Best","$1000","Champagne, France — trophy bottle","Citrus blossom, white peach, lemon curd, almond, brioche, chalk","None","High","Med","Ultra-fine bubbles, long, precise, luxurious","Seafood Tower, oysters, scallops, Wagyu, truffle fries","Statement bottle. Harmony, precision, and a true celebration pairing. Selling line from the training sheet: harmony and precision — layered, refined, it evolves through the whole meal instead of just feeling rich or flashy. Built for the biggest occasions, and yes, it is in the building."),
W("Moet Imperial Brut","champ","Good","$135","Champagne, France","Green apple, pear, citrus, toast","None","High","Light-Med","Crisp, familiar, celebratory","Oysters, Seafood Tower, scallops, celebration toast","Recognizable Champagne name, easy celebration bottle."),
W("Taittinger Brut","champ","Better","$155","Champagne, France — higher Chardonnay","Peach, white flowers, vanilla pod, brioche, honey","None","High","Med","Fine bubbles, elegant, refined","Oysters, Seafood Tower, scallops, rich starters","True Champagne with higher Chardonnay, so it feels elegant and refined."),
W("Beau Joie","champ","Good","$135","Champagne, France","Apple, citrus, pear, toast, light cream","None","High","Med","Clean, celebratory, stylish bottle","Celebration toast, oysters, seafood apps","Great celebration look on the table; crisp enough for seafood."),
W("Veuve Clicquot","champ","Better","$180","Champagne, France","Yellow apple, pear, citrus, biscuit, toasted bread","None","High","Med","Richer Brut finish, recognizable prestige","Seafood Tower, oysters, scallops, truffle fries","Highly recognizable prestige Champagne; easy upgrade from Moet/Beau Joie."),

/* ---- BY THE GLASS: RED ---- */
W("Cloudline Pinot Noir","gred","Good","$16 / $60","Willamette Valley, OR","Raspberry, cherry, strawberry, light earth","Low-Med","Med-High","Med","Fresh, smooth, cooler-climate Pinot","Filet, salmon, stuffed chicken","Lighter Oregon Pinot; great with filet if they do not want a heavy red."),
W("Belle Glos \"Las Alturas\" Pinot Noir","gred","Better","$18 / $62","Central Coast, CA","Dark cherry, plum, berry compote, baking spice","Low-Med","Med","Med-Full","Plush, smooth, richer Pinot","Filet, ribeye guest wanting softer red","Pinot Noir, but richer and fuller than Oregon Pinot."),
W("Hilt Estate Pinot Noir","gred","Best","$25 / $95","Sta. Rita Hills, CA — Andy Erickson (Screaming Eagle / Leviathan)","Red cherry, raspberry, cranberry, spice, subtle earth","Low-Med","Med-High","Med","Elegant, premium Pinot finish","Filet, A5 Wagyu, special Pinot guest","Premium Pinot with serious pedigree; Andy Erickson is tied to Screaming Eagle and Leviathan."),
W("Conundrum Red Blend","gred","Good","$16 / $50","California","Blackberry, cherry, vanilla, sweet spice","Med","Med","Med-Full","Smooth, fruit-forward, easy","Prime Meatballs, Short Rib Pasta, mixed steak table","Safe, smooth red blend for someone who wants easy red without full Cabernet."),
W("Turning Point Red Blend","gred","Good","$14 / $53","Sonoma, CA — by Goldschmidt Vineyards","Black cherry, plum, cocoa, soft spice","Med","Med","Med-Full","Smooth Sonoma value","Apps, filet, steak table on value","Good-value red blend: easy with steak or appetizers."),
W("The Critic Cabernet Sauvignon","gred","Good","$17 / $62","Napa","Bing cherry, currant, caramel, spice","Med-High","Med","Full","Approachable Napa Cabernet","Ribeye, NY Strip, Steak 47","Approachable Napa Cabernet by the glass; dark fruit and spice without being too aggressive."),
W("Caymus Cabernet Sauvignon","gred","Better","$32 / $155","Napa","Dark cherry, blackberry, cassis, cocoa, vanilla","Med","Low-Med","Full","Plush, rich, recognizable","Ribeye, NY Strip, Mo's Tomahawk","Recognizable premium Cabernet; rich, plush, and easy with steak."),
W("Advice From John Merlot","gred","Good","$16 / $60","California — by Orin Swift","Plum, black cherry, mocha, soft spice","Low-Med","Med","Med-Full","Soft, smooth, lower-grip red","Filet, Steak 47, guest who says Cab is too dry","Softer than Cabernet, still red-wine enough for steak. Table story: the label is real bathroom-wall graffiti — advice from THE john."),
W("Ghost Pines Cabernet Sauvignon","gred","Good","$14 / $53","Napa / Sonoma, CA","Blackberry, dark cherry, vanilla, oak spice","Med-High","Med","Full","Value Cabernet finish","Ribeye, NY Strip, Cab value guest","Steak-friendly dark fruit without jumping into the higher-priced Napa bottles."),
W("Pessimist Red Blend","gred","Good","$15 / $58","Paso Robles, CA — by Daou","Blackberry, blueberry, plum, cocoa, spice","Med","Med","Full","Bold, plush, fruit-forward","Ribeye, Short Rib Pasta, Prime Meatballs","Bolder Paso red blend; richer than Pinot, softer than serious Cab."),
W("Dona Paula Malbec","gred","Good","$14 / $52","Mendoza, Argentina (high desert — sun by day, cold nights keep it fresh)","Black plum, blueberry, violet, cocoa","Med","Med","Med-Full","Smooth, fruit-forward Malbec finish","Filet, NY Strip, Prime Meatballs","Easy red for guests who want smooth fruit without Cabernet grip."),

/* ---- BY THE GLASS: WHITE ---- */
W("Ruffino Moscato d'Asti","gwhite","Good","$13 / $48","Piedmont, Italy — sweetest white","Peach, orange blossom, citrus, floral sweetness","None","Med","Light","Sweet, lightly bubbly, soft","Dessert, cotton candy, guest who dislikes dry wine","Sweetest, softest white on the list; floral and lightly bubbly."),
W("Dr. L Riesling","gwhite","Good","$12 / $45","Germany — Dr. Loosen","Green apple, peach, citrus, honeysuckle","None","High","Light-Med","Bright, fruit-driven, touch sweet","Seafood, spicy/creamy dishes, lighter starters","Fresh and fruit-forward with great acidity and a touch of sweetness."),
W("Chateau de Campuget Rose","gwhite","Good","$12 / $45","Rhone, France — dry rose","Strawberry, watermelon, citrus peel, peach, mineral","Low","Med-High","Light-Med","Dry, crisp, refreshing","Seafood Tower, scallops, salmon, sea bass","Clean, dry French rose; light but still flavorful. Training-sheet line: a really clean, dry French rose — super refreshing, great for guests who assume rose is sweet."),
W("Beviamo Pinot Grigio","gwhite","Good","$13 / $49","Venezia, Italy","Lemon, pear, green apple, light floral","None","Med-High","Light","Crisp, clean, simple","Salads, oysters, lighter starters","Lightest, cleanest dry white; safest crisp choice before dinner."),
W("Kim Crawford Sauvignon Blanc","gwhite","Good","$13 / $49","Marlborough, NZ","Grapefruit, lime, green melon, passion fruit, grass","None","High","Light-Med","Zesty, citrusy, refreshing","Oysters, Seafood Tower, Caesar, shellfish","Bright New Zealand Sauvignon Blanc: citrusy, crisp, refreshing."),
W("Auntsfield Single Vineyard Sauvignon Blanc","gwhite","Better","$14 / $53","Marlborough, NZ — single-vineyard step up","Grapefruit, lime, tropical fruit, herbs, minerality","None","High","Light-Med","More refined Sauvignon Blanc finish","Seafood Tower, oysters, scallops, sea bass","The elevated single-vineyard Sauvignon Blanc if they like Kim Crawford but want the nicer version."),
W("Buehler Chardonnay","gwhite","Good","$13 / $50","Russian River Valley, CA","Ripe apple, pear, citrus, light vanilla, toasted oak","None","Med","Med","Smooth, balanced, lightly oaked","Sea bass, scallops, stuffed chicken","Middle-ground Chardonnay: ripe fruit, light vanilla, smooth but balanced."),
W("Freixenet Cava Blanc de Blanc","gwhite","Good","$12 / $45","Spain — bubbles by the glass (confirm in Toast)","Green apple, citrus, toasted bread, clean bubbles","None","High","Light","Crisp, dry, celebratory","Oysters, towers, any toast","Dry Spanish bubbles at an easy price — the default celebration glass."),
W("La Marca Prosecco","gwhite","Good","$13 gl — verify bottle","Italy — bubbles by the glass (confirm in Toast)","Peach, green apple, honeysuckle, soft bubbles","None","Med-High","Light","Softer, fruitier bubbles","Celebrations, spritz drinkers, dessert","The friendly Prosecco — softer and fruitier than the Cava."),
W("Mionetto Rose","gwhite","Good","$14 gl — verify bottle","Italy — pink bubbles by the glass (confirm in Toast)","Strawberry, raspberry, floral, crisp finish","None","Med-High","Light","Pink, pretty, dry-ish","Celebrations, rose drinkers, light desserts","Pink bubbles for the table that wants the pretty glass."),
W("Post & Beam Chardonnay","gwhite","Better","$20 / $78","Napa, CA — by Far Niente","Golden apple, pear, lemon curd, vanilla, polished oak","None","Med","Med-Full","Polished premium Napa Chardonnay","Lobster, scallops, sea bass, chicken","By Far Niente; the premium polished Chardonnay by the glass.")
];

/* THE WINE MOVE — the short list you read on the way to a table. Three by-the-glass pours
   that cover the whole room, then the bottles to step them up to. Popular, mainstream
   names in our Better lane, so nobody has to sell something nobody has heard of. */
const WINE_MOVE = {
 glass:[
  ["Post & Beam Chardonnay","$20 glass / $78 bottle","Golden apple and lemon curd over vanilla and polished oak — Far Niente's Napa Chardonnay, and it tastes like the address."],
  ["Belle Glos “Las Alturas” Pinot Noir","$18 / $62","Dark cherry, plum and baking spice with a plush, velvet middle — a Pinot with real weight to it, not a thin one."],
  ["Caymus Cabernet Sauvignon","$32 / $155","Blackberry jam, chocolate and vanilla, rich and soft from the very first sip — the Napa Cabernet everybody already trusts."]
 ],
 bottle:[
  ["Caymus Napa Valley","the Cabernet everyone recognizes","$155"],
  ["Gary Farrell Russian River Pinot Noir","silky, works with fish or filet","$120"],
  ["Auntsfield Single Vineyard Sauvignon Blanc","the step up from Kim Crawford — crisp, for a seafood table","$53"]
 ]
};

/* EASY SELLS (12/1, Evan): the short row at the top of the Wine tab. Wine is where we
   struggle most on sales, so these are the approachable bottles to lead with. Name must be
   the EXACT WINES name (qc.py checks it); the tier and price come from the list itself.
   The wine of the week leads the row; the next three are the step-up bottles from WINE_MOVE,
   in the same words. */
const EASY_SELLS = [
 ["Robert Craig \"Affinity\" 2021","wine of the week, mountain Napa Cabernet blend for the ribeye or strip"],
 ["Caymus Napa Valley 2023","the Cabernet everyone recognizes"],
 ["Gary Farrell Russian River Valley 2022","silky Pinot, works with fish or filet"],
 ["Auntsfield Single Vineyard Sauvignon Blanc","the step up from Kim Crawford, crisp, for a seafood table"],
 ["Caymus \"California\" 2022","the Caymus name for a guest who wants it under $155"]
];

const WINE_CATS = [
 ["all","Everything"],["cab","Cabernet & Red Blends"],["merlot","Merlot"],["pinot","Pinot Noir"],
 ["old","Old World"],["port","Port"],["champ","Champagne"],["gred","By the Glass — Red"],["gwhite","By the Glass — White"]
];

/* PAIRING FINDER — dish -> {line, picks:[Good, Better, Best]} */
const PAIRINGS = [
 {d:"Filet Mignon / FarBuckle Filet", line:"Pinot Noir is lighter than Cabernet and complements the tenderness.",
 good:["Landmark \"Overlook\" Pinot Noir","Belle Glos \"Dairyman\"","Duckhorn Merlot","Emmolo Napa Valley Merlot"],
 better:["Domaine Drouhin \"Dundee Hills\"","Gary Farrell Russian River Valley","Chateau L'eyzer Pomerol"],
 best:["Sea Smoke Estate \"TEN\"","Joseph Drouhin Gevry-Chambertin","Cain 5 \"Spring Mountain\""]},
 {d:"Delmonico Ribeye / Mo's Tomahawk", line:"Cabernet cuts through the marbling and fat.",
 good:["Buehler Estate Cabernet","Faust Napa Valley","Caymus \"California\""],
 better:["Cade Estate Howell Mountain","Groth Oakville Estate","Mt. Veeder Napa Valley"],
 best:["Opus One","\"Halo\" Trefethen","Patrimony by Daou","Caymus Special Select"]},
 {d:"NY Strip", line:"Bold beef and a firm bite — savory Old World reds and structured Napa both work.",
 good:["Buehler Estate Cabernet","Bodegas Muga Reserva Rioja","Chateau Laffitte-Laujac Medoc"],
 better:["Cakebread Cellars","Silver Oak Napa Valley","Ca'marcanda Tuscany"],
 best:["Cain 5 \"Spring Mountain\"","Silver Oak \"Timeless\"","Quintessa Napa Valley"]},
 {d:"48 oz Porterhouse (board service)", line:"Big shared cut wants a big shared bottle — go structured or large format.",
 good:["Bodegas Penafiel Ribera del Duero"],
 better:["Mt. Veeder Napa Valley","Cade Estate Howell Mountain","Orin Swift \"Palermo\""],
 best:["Le Serre Nuove \"Ornellaia\" 3L","\"Halo\" Trefethen","PlumpJack Oakville Estate"]},
 {d:"Japanese A5 Wagyu / A5 Nigiri", line:"Champagne for celebration, or polished power. The fat is the whole story — acid or polish both work.",
 good:["Moet Imperial Brut"],
 better:["Taittinger Brut","Veuve Clicquot","Domaine Drouhin \"Dundee Hills\""],
 best:["Louis Roederer Cristal","Opus One","Quintessa Napa Valley","Ornellaia Super Tuscan"]},
 {d:"Seafood Tower / Oysters", line:"Champagne works beautifully here — the acidity and bubbles keep everything fresh.",
 good:["Joseph Drouhin Macon-Villages","Drouhin-Vaudon Chablis","Kim Crawford Sauvignon Blanc","Moet Imperial Brut"],
 better:["Auntsfield Single Vineyard Sauvignon Blanc","Taittinger Brut","Veuve Clicquot"],
 best:["Louis Roederer Cristal"]},
 {d:"Miso Seabass / Chilean Sea Bass / Scallops", line:"Stay crisp unless they want a richer Chardonnay.",
 good:["Drouhin-Vaudon Chablis","Buehler Chardonnay","Chateau de Campuget Rose"],
 better:["Post & Beam Chardonnay","Auntsfield Single Vineyard Sauvignon Blanc","Domaine Drouhin \"Dundee Hills\""],
 best:["Joseph Drouhin Gevry-Chambertin","Louis Roederer Cristal"]},
 {d:"Blackened Creole Salmon", line:"Blackened spice likes bright acid or a lighter red.",
 good:["Dr. L Riesling","Cloudline Pinot Noir","Chateau de Campuget Rose"],
 better:["Gary Farrell Russian River Valley","Belle Glos \"Las Alturas\""],
 best:["Sea Smoke Estate \"TEN\""]},
 {d:"Short Rib Pasta / Prime Meatballs / Chicken Parm", line:"Savory tomato and cream sauces want acid and spice, not jam.",
 good:["Borsao Garnacha","El Coto Rioja Crianza","The Prisoner","Domaine de la Solitude Cotes du Rhone"],
 better:["Ca'marcanda Tuscany","Marquis de Riscal Reserva","Domaine du Pegau Chateauneuf-du-Pape","Shafer \"Relentless\""],
 best:["Ornellaia Super Tuscan","Le Serre Nuove \"Ornellaia\" 3L"]},
 {d:"Stuffed Chicken / Primavera Pasta", line:"Lighter red or a rounder white — nothing that flattens the dish.",
 good:["Landmark \"Overlook\" Pinot Noir","Buehler Chardonnay","Beviamo Pinot Grigio"],
 better:["Gary Farrell Russian River Valley","Post & Beam Chardonnay"],
 best:["Joseph Drouhin Gevry-Chambertin"]},
 {d:"Guest says Cabernet is too dry", line:"Merlot gives you the red-wine feel with a softer finish.",
 good:["Advice From John Merlot","Emmolo Napa Valley Merlot","Duckhorn Merlot","Conundrum Red Blend"],
 better:["Duckhorn Paraduxx","Chateau Plince Pomerol","Caymus Napa Valley"],
 best:["Caymus Special Select"]},
 {d:"Old World guest — less fruity", line:"Drier, earthier, more restrained than Napa.",
 good:["Bodegas Muga Reserva Rioja","Domaine de la Solitude Cotes du Rhone","Chateau Laffitte-Laujac Medoc"],
 better:["Chateau L'eyzer Pomerol","Domaine du Pegau Chateauneuf-du-Pape","Ca'marcanda Tuscany 2023"],
 best:["Ornellaia Super Tuscan","Joseph Drouhin Gevry-Chambertin","Le Serre Nuove \"Ornellaia\" 3L"]},
 {d:"Celebration / anniversary", line:"Bubbles first, then the trophy bottle.",
 good:["Moet Imperial Brut","Beau Joie"],
 better:["Taittinger Brut","Veuve Clicquot","Far Niente Napa Valley"],
 best:["Louis Roederer Cristal","Opus One","Caymus Special Select","Quintessa Napa Valley"]},
 {d:"Four people ordering glasses", line:"For four glasses, a bottle is usually the better value. Move them up the ladder.",
 good:["The Prisoner","Faust Napa Valley","Caymus \"California\"","Far Niente \"Bella Union\""],
 better:["Groth Oakville Estate","Cakebread Cellars","Silver Oak Alexander Valley"],
 best:["Opus \"Overture\"","PlumpJack Oakville Estate","Quintessa Napa Valley"]}
];

/* WINE OF THE WEEK — one featured bottle a week. `now` leads the Wine tab, `last` is the
   week before (null when we do not know it), and `past` keeps the older features in
   Reference & Archive. Every line is pulled from the bottle list above or the bottle's own
   server guide (no outside tasting notes). `wine` = the exact WINES name, which links the
   card to its server guide; `key` = the words the daily quiz looks for. */
const WOTW = {
 title:"Wine of the Week",
 now:{n:"Robert Craig \u201cAffinity\u201d 2021",wine:"Robert Craig \"Affinity\" 2021",key:"robert craig",p:"$125 bottle",tag:"THIS WEEK · BOTTLE ONLY",
 what:"Napa Valley Cabernet Sauvignon based Bordeaux-style blend. Most of the fruit comes from the winery’s mountain estate vineyards on Howell Mountain and Mount Veeder.",
 flavor:"Black cherry, currant, plum, cedar, dried herbs.",
 structure:"Full body, medium-high tannin, medium acid. Structured, approachable Napa blend.",
 why:"Better-tier bottle on our list. It’s the bridge between value Napa and serious Napa.",
 pair:"The ribeye and the New York strip first, and it works with the filet and Steak 47 too.",
 pitch:"If you’re looking for a substantial Napa Valley red to go with your steak, I’d recommend the 2021 Robert Craig Affinity. It’s Cabernet Sauvignon-led, with mountain-grown fruit that gives it extra depth and structure. You’ll find dark cassis, spice, lavender and a touch of tobacco and graphite. It’s especially good with our ribeye or New York strip.",
 short:"Our wine of the week is the Robert Craig Affinity, a mountain Napa Cabernet blend, and it’s great with the ribeye or the strip.",
 qa:[["Is this a Cabernet or a blend?", "It’s a Cabernet Sauvignon-based Bordeaux-style blend. Cabernet is the main grape, with smaller amounts of Merlot, Malbec and Petit Verdot. Those supporting grapes add layers of texture, fruit and complexity."], ["Where does the fruit come from?", "Mostly the winery’s mountain estate vineyards on Howell Mountain and Mount Veeder, plus longtime Napa Valley grower partners."], ["Can I get it by the glass?","No, it’s bottle only, $125."],["Should it be decanted?", "It’s structured and opens with air. Decant about 45 to 60 minutes before service when you can, and taste as it opens."]]},
 last:{n:"Sea Smoke Estate \u201cTEN\u201d Pinot Noir 2023",wine:"Sea Smoke Estate \"TEN\" 2023",key:"sea smoke",p:"$250",tag:"LAST WEEK",
 what:"Sta. Rita Hills Pinot Noir from the Santa Barbara coast. A more powerful, structured style of California Pinot \u2014 named for the ten Pinot Noir clones planted on the estate.",
 flavor:"Dark cherry, blackberry, cola, spice, baking chocolate.",
 structure:"Full for a Pinot, medium tannin, medium acid. Long, plush, velvety finish.",
 why:"Best-tier bottle on our list \u2014 the special Pinot for the guest who wants Pinot with more depth and presence.",
 pair:"Filet, the strip, the ribeye and the wagyu \u2014 enough structure for a steak without overpowering it.",
 pitch:"If you like Pinot Noir, our wine of the week is a special one. It’s the Sea Smoke Ten from the Sta. Rita Hills, just north of Santa Barbara. Every evening a marine fog the winery calls sea smoke rolls in from the Pacific and cools the vines. Ten is for the ten different Pinot Noir clones planted on the estate, all in one bottle. It’s their deepest, most structured Pinot, with dark berries, a little spice and a long, velvety finish. It’s beautiful with our 22 ounce bone-in ribeye.",
 short:"Our wine of the week is the Sea Smoke Ten, a deeper, bolder Pinot Noir from the Sta. Rita Hills, and it’s great with the bone-in ribeye.",
 qa:[["What makes it special?","It’s named for the ten Pinot Noir clones on the estate, and it’s the winery’s deepest, most structured Pinot. Cool fog off the Pacific keeps it fresh while the fruit gets ripe."],["Isn’t Pinot usually light?","A lot of Pinot is. This one is fuller on purpose. You still get Pinot’s smoothness, with more depth and grip."],["What should I eat with it?","The 22 ounce bone-in ribeye. The marbling softens the tannins. It also works with the filet or the strip."],["How much is it?","$250 a bottle. A manager opens and pours it, in Bordeaux glasses."]]},
 contrast:[
 ["Napa Cabernet drinker, mid budget","Robert Craig Affinity","Mountain Napa blend, black cherry, currant, cedar."],
 ["Wants the Cabernet everyone recognizes","Caymus Napa Valley","Plush, rich, dark cherry and chocolate."],
 ["Pinot drinker who wants more weight","Sea Smoke Ten","Last week\u2019s feature, full for a Pinot."]
 ],
 past:[{title:"Justin Isosceles and Groth Oakville Estate",
 a:{n:"Justin \u201cIsosceles\u201d 2021",p:"$180",tag:"EARLIER",
 what:"Paso Robles Bordeaux-style California blend \u2014 warm, bold, and ripe. Structured and dark without being another standard Napa Cab.",
 flavor:"Black cherry, cassis, plum, dried herbs, vanilla spice.",
 structure:"Full body, medium-plus tannin, medium acid. A structured Bordeaux-style finish with dark fruit.",
 why:"Better-tier bottle on our list \u2014 the bold red for the guest who wants something other than Napa.",
 pair:"Delmonico Ribeye and the bigger steaks \u2014 our list pairs it with NY strip, short rib, and the Delmonico.",
 pitch:"If you want something bold that isn\u2019t another Napa Cab, Justin Isosceles is the one \u2014 a Paso Robles Bordeaux-style blend with black cherry, cassis, dried herbs, and vanilla spice, and enough structure to stand up to the Delmonico."},
 b:{n:"Groth Oakville Estate 2022",p:"$150",tag:"EARLIER",
 what:"Oakville, Napa \u2014 classic Cabernet power.",
 flavor:"Blackberry, cassis, dark plum, cocoa, cedar, baking spice.",
 structure:"Full body, high tannin, medium acid. Structured, classic Oakville steak finish.",
 why:"Better-tier Oakville Cabernet \u2014 the classic steakhouse Napa bottle.",
 pair:"Ribeye, Mo's Tomahawk, and the dry-aged cuts \u2014 the tannin is built for marbling.",
 pitch:"Classic Oakville Cabernet: dark fruit, cocoa, cedar, and tannin for marbling. Power with polish \u2014 Oakville depth that stays smooth and approachable."},
 contrast:[
 ["Bold red, but not another Napa Cab","Justin Isosceles","Paso Robles Bordeaux-style blend \u2014 black cherry, dried herbs, vanilla spice."],
 ["Classic Napa steakhouse Cab","Groth Oakville Estate","Oakville dark fruit, cocoa, cedar, and tannin for marbling."],
 ["Ribeye or Mo's Tomahawk","Groth Oakville Estate","High tannin cuts through the fat."]
 ]},
 {title:"Power vs Precision",
 a:{n:"Caymus Special Selection Cabernet 2019",p:"$525",tag:"POWER",
 what:"Napa Valley Cabernet. The flagship from Caymus and the top expression of the Wagner family style. Only made when vineyard lots meet the winery's highest standards.",
 flavor:"Blackberry, cassis, dark cherry, cocoa, rich Napa fruit. With age it picks up cedar, tobacco, graphite, and baking spice.",
 structure:"Full-bodied, rich, plush texture, polished tannins, long finish. Power without harshness.",
 why:"Flagship status, limited production, vineyard and barrel selection, aging potential, brand prestige. It is the only wine ever named Wine Spectator's Wine of the Year twice.",
 pair:"Filet, ribeye, Miso Seabass, mushroom dishes, steak enhancements.",
 pitch:"If you want the bigger, richer side of the feature, Caymus Special Selection is the power bottle. It is plush, concentrated, and polished, with dark fruit, cocoa, soft tannin, and a long finish."},
 b:{n:"Gary Farrell Russian River Valley Pinot Noir 2022",p:"$120",tag:"PRECISION",
 what:"Russian River Valley Pinot Noir. A benchmark name for cool-climate Russian River Pinot. The sell is balance, elegance, and vineyard expression, not size.",
 flavor:"Layered red fruit, bright aromatics, freshness, subtle earthy detail.",
 structure:"Medium-bodied, silky, vibrant acidity, elegant structure, long finish. Refined and detailed instead of heavy.",
 why:"Russian River terroir, cool-climate farming, craftsmanship, balance. Morning fog from the Pacific slows ripening and extends the growing season, so the fruit keeps acidity while building flavor.",
 pair:"Seabass, salmon, meatballs, mushroom dishes, filet mignon.",
 pitch:"If you want the more elegant side of the feature, Gary Farrell is the precision bottle. It is silky, bright, aromatic, and food friendly, with more finesse than weight."},
 contrast:[
 ["Big, rich, luxury red","Caymus Special Selection","Full body, plush fruit, polished tannin, prestige."],
 ["Steakhouse statement bottle","Caymus Special Selection","Flagship Napa Cab with ageability and collectability."],
 ["Elegant red that will not overpower food","Gary Farrell","Silky, bright, balanced, versatile."],
 ["Red wine with seafood or lighter entrees","Gary Farrell","Higher acidity and lighter body work with fish, salmon, mushrooms."],
 ["Power","Caymus Special Selection","Concentration, richness, long finish."],
 ["Precision","Gary Farrell","Balance, aromatics, texture, vineyard expression."]
 ]}]
};

const REGIONS = [
 ["Napa Valley","warm and dry","A long, dry growing season ripens Cabernet fully — that is where the dark fruit, the weight and the soft tannin come from. Say: big steak red."],
 ["Mountain Napa","thin soil, high up","Howell Mtn, Spring Mtn, Mt. Veeder. Vines struggle in rocky soil above the fog, so berries come out small and concentrated — darker, firmer, more graphite. Say: best for ribeye or Mo's Tomahawk."],
 ["Russian River","fog-cooled","Pacific fog rolls in nightly and slows ripening, so the grapes keep their acidity while the flavor builds. Say: the red that still works with fish or filet."],
 ["Willamette","cool, volcanic soil","Ancient floods left deep, iron-rich soil, and the cool Oregon season keeps the fruit bright rather than jammy. Say: elegant, not heavy."],
 ["Burgundy / Chablis","cold and chalky","Limestone and a cold climate give mineral and acid instead of ripe fruit and oak. Say: refined and food-driven."],
 ["Bordeaux / Pomerol","maritime, gravel and clay","River-valley gravel drains hard and stresses the vine; Pomerol clay softens the Merlot. Say: classic steakhouse restraint."],
 ["Rhone","hot, stony, windy","Sun-baked stones hold heat overnight and the Mistral wind thickens the skins — pepper, herbs, savory warmth. Say: bold but not Cabernet."],
 ["Rioja / Ribera","high plains, American oak","Altitude keeps the acid, and long aging in oak is what gives it the vanilla and tobacco. Say: food-friendly savory steak red."],
 ["Tuscany / Super Tuscan","Mediterranean hills","Sangiovese keeps its natural acidity even when ripe, so the wine stays fresh no matter how big it gets. Say: powerful, but better with food."],
 ["Champagne","cold and chalky, bubbles from a second ferment","Grapes barely ripen that far north — that high acid plus bubbles is exactly what cuts richness. Oysters, seafood, wagyu, truffle fries."],
 ["Marlborough","cool, sunny, stony river beds","Bright sun with cold nights pushes the aromatics way up — citrus, grass, tropical. Say: crisp seafood white."],
 ["Old World vs New World","place vs grape","Old World labels name the PLACE and drink drier and earthier; New World labels name the GRAPE and drink riper and fruitier. Same grape, two accents."]
];

const FASTANSWERS = [
 ["Driest / firmest Cabernet bottle","Cade Howell Mountain, then Mt. Veeder","Mountain structure, darker fruit, graphite, high tannin. Use with ribeye or Mo's Tomahawk."],
 ["Most plush Cabernet bottle","Caymus Napa / Caymus California","Lower acid, softer tannin, rich sweet dark fruit. Easy for guests who dislike dry reds."],
 ["Most trophy Cabernet","Opus One, Caymus Special Select, Halo, Patrimony","Celebration, recognition, prestige, high-check table."],
 ["Driest Cab by the glass","The Critic or Ghost Pines","More Cabernet grip than Caymus by the glass."],
 ["Lightest Pinot by the glass","Cloudline Willamette","Fresh, smooth, cooler climate. Good with filet or salmon."],
 ["Lightest Pinot bottle","Landmark Overlook or Domaine Michel Magnien","Soft and light, or high-acid earthy Burgundy."],
 ["Biggest Pinot","Sea Smoke TEN; Belle Glos by the glass","Fuller, richer, darker-fruited Pinot."],
 ["Sweetest white","Ruffino Moscato d'Asti","Lightly bubbly, peach and floral, dessert-friendly."],
 ["Crispest dry whites","Kim Crawford, Auntsfield, Chablis, Macon-Villages","High acid, seafood and oyster friendly."]
];

/* wine TYPE (varietal) for the type filter — every kind gets a chip, and by-the-glass works with the types */
const WINE_TYPES=[["all","All types"],["cab","Cabernet"],["blend","Red Blends"],["pinot","Pinot Noir"],["merlot","Merlot"],["otherred","Other Reds"],["chard","Chardonnay"],["sauvblanc","Sauv Blanc"],["pgrigio","Pinot Grigio"],["riesling","Riesling & Moscato"],["rose","Ros\u00e9"],["port","Port"],["bubbles","Bubbles & Champagne"]];
const WINE_V={
"Quinta do Noval Black Reserve Port": "port",
"Smith Woodhouse 10yr Tawny Port": "port",
"Quinta do Noval 20yr Tawny Port": "port",
"Buehler Estate Cabernet 2021": "cab",
"Cade Estate Howell Mountain 2022": "cab",
"Cain 5 \"Spring Mountain\" 2012": "blend",
"Cain 5 \"Spring Mountain\" 2013": "blend",
"Cain 5 \"Spring Mountain\" 2014": "blend",
"Cakebread Cellars 2021": "cab",
"Caymus \"California\" 2022": "cab",
"Caymus Napa Valley 2023": "cab",
"Caymus Special Select 2019": "cab",
"Caymus \"Suisun Grand Durif\" 2021": "otherred",
"Far Niente \"Bella Union\" 2021/2023": "blend",
"Far Niente Napa Valley 2022": "cab",
"Faust Napa Valley 2022": "cab",
"Groth Oakville Estate 2022": "cab",
"\"Halo\" Trefethen 2015": "cab",
"\"Halo\" Trefethen 2017": "cab",
"Justin \"Isosceles\" 2021": "blend",
"Mt. Veeder Napa Valley 2022": "cab",
"Opus \"Overture\" NV/2021": "blend",
"Opus One Napa Valley 2021": "blend",
"Orin Swift \"8 Years in the Desert\" 2023": "blend",
"Orin Swift \"Palermo\" 2022": "cab",
"Patrimony by Daou": "cab",
"PlumpJack Oakville Estate 2019": "cab",
"Quintessa Napa Valley 2022": "blend",
"Robert Craig \"Affinity\" 2021": "blend",
"Shafer \"Relentless\"": "otherred",
"Silver Oak \"Timeless\" 2021": "cab",
"Silver Oak Napa Valley 2019": "cab",
"Silver Oak Alexander Valley 2020": "cab",
"The Prisoner California 2023": "blend",
"Advice From John, Orin Swift": "merlot",
"Duckhorn Merlot 2022": "merlot",
"Duckhorn Paraduxx 2021": "blend",
"Emmolo Napa Valley Merlot 2022": "merlot",
"Belle Glos \"Dairyman\" 2023": "pinot",
"Domaine Drouhin \"Dundee Hills\" 2023": "pinot",
"Gary Farrell Russian River Valley 2022": "pinot",
"Landmark \"Overlook\" Pinot Noir 2021": "pinot",
"Roco \"Gravel Road\" 2022": "pinot",
"Sea Smoke Estate \"TEN\" 2023": "pinot",
"Bodegas Muga Reserva Rioja": "otherred",
"Bodegas Penafiel Ribera del Duero Crianza": "otherred",
"Borsao Garnacha": "otherred",
"Ca'marcanda Tuscany 2023": "blend",
"Chateau Laffitte-Laujac Medoc": "blend",
"Chateau Larose-Trintaudon Haut-Medoc": "blend",
"Chateau L'eyzer Pomerol 2022": "merlot",
"Chateau Plince Pomerol": "merlot",
"Crocus L'Atier Malbec de Cahors": "otherred",
"Domaine Michel Magnien Bourgogne Rouge": "pinot",
"Domaine du Pegau Chateauneuf-du-Pape": "blend",
"Domaine de la Solitude Cotes du Rhone": "blend",
"Drouhin-Vaudon Chablis": "chard",
"El Coto Rioja Crianza": "otherred",
"Guigal Gigondas": "blend",
"Joseph Drouhin Gevry-Chambertin": "pinot",
"Joseph Drouhin Macon-Villages": "chard",
"L'Ecole \"Apogee\" 2020": "blend",
"Le Serre Nuove \"Ornellaia\" 3L 2022": "blend",
"Marquis de Riscal Reserva Rioja": "otherred",
"Ornellaia Super Tuscan 2022": "blend",
"Possessioni \"Sergio Alighieri\" 2018": "otherred",
"Tenute \"Lucente\" Tuscany 2022/2023": "blend",
"Louis Roederer Cristal": "bubbles",
"Moet Imperial Brut": "bubbles",
"Taittinger Brut": "bubbles",
"Beau Joie": "bubbles",
"Veuve Clicquot": "bubbles",
"Cloudline Pinot Noir": "pinot",
"Belle Glos \"Las Alturas\" Pinot Noir": "pinot",
"Hilt Estate Pinot Noir": "pinot",
"Conundrum Red Blend": "blend",
"Turning Point Red Blend": "blend",
"The Critic Cabernet Sauvignon": "cab",
"Caymus Cabernet Sauvignon": "cab",
"Advice From John Merlot": "merlot",
"Ghost Pines Cabernet Sauvignon": "cab",
"Pessimist Red Blend": "blend",
"Dona Paula Malbec": "otherred",
"Ruffino Moscato d'Asti": "riesling",
"Dr. L Riesling": "riesling",
"Chateau de Campuget Rose": "rose",
"Beviamo Pinot Grigio": "pgrigio",
"Kim Crawford Sauvignon Blanc": "sauvblanc",
"Auntsfield Single Vineyard Sauvignon Blanc": "sauvblanc",
"Buehler Chardonnay": "chard",
"Freixenet Cava Blanc de Blanc": "bubbles",
"La Marca Prosecco": "bubbles",
"Mionetto Rose": "bubbles",
"Post & Beam Chardonnay": "chard"
};
/* ports are poured by the glass even though they sit in their own category */
WINES.forEach(w=>{w.v=WINE_V[w.n]; w.btg=(w.c==="gred"||w.c==="gwhite"||w.c==="port");});

/* Bottle guides: the printed server wine training handouts, one deep guide per bottle.
   wine = the exact WINES name the guide belongs to (its card gets a link down to it).
   Page 2 of the Sea Smoke handout has not been transcribed yet.
   Robert Craig Affinity: only page 3 (Service & Tableside Selling) has been sent; add pages 1 and 2 when they come. */
const WINE_GUIDES=[
 {id:"seasmoke",wine:"Sea Smoke Estate \"TEN\" 2023",
  title:"Sea Smoke Ten Pinot Noir",sub:"Server wine guide · Sta. Rita Hills, California",
  quick:"Sea Smoke Ten is a more powerful, structured style of California Pinot Noir. It has concentrated dark-berry fruit, savory spice and a smooth, velvety finish. It’s a great choice for someone who enjoys Pinot Noir but wants a little more depth and presence with dinner.",
  story:"Sea Smoke is a highly regarded estate winery in California’s Sta. Rita Hills, north of Santa Barbara. The winery was founded in 1999, and its first vintage was released in 2001. The estate focuses on Pinot Noir and Chardonnay, farming organically and using biodynamic practices on parts of the property. Ten is named for the ten Pinot Noir clones planted on the estate vineyard; the wine is blended to express the character of that site.",
  region:"AVA stands for American Viticultural Area, a federally recognized, geographically defined wine-growing region in the United States. It is an appellation of origin, not a quality grade. Sta. Rita Hills sits near the Pacific coast, where cool ocean air and marine fog help preserve acidity while the growing season allows grapes to develop ripe flavors. Sea Smoke describes the evening marine fog moving through the Santa Ynez River canyon as an important cooling influence on its estate vineyard.",
  describe:[
   ["Appearance","Deep ruby to garnet; color can vary with vintage and bottle age."],
   ["Aromas","Dark berries, blueberry and cassis, with floral lavender and savory notes of herbs and spice."],
   ["Palate","Concentrated fruit, noticeable structure, firm but polished tannins, and a rounded texture."],
   ["Finish","Long and velvety, with lingering dark fruit and spice."],
   ["Style","A deeper, more structured expression of Pinot Noir. Not the lightest or most delicate style."]],
  pairings:[
   ["Filet mignon","The tender texture and restrained richness let the wine’s fruit and silky texture shine.","A lovely match if you want a refined red with your filet."],
   ["New York strip","Beef flavor and moderate marbling stand up to the wine’s concentration and tannin.","The wine has enough structure for the strip without overpowering it."],
   ["Ribeye","Rich marbling softens the wine’s tannins; savory char echoes its spice and earthy notes.","For a richer steak, the ribeye is a strong pairing with this fuller Pinot."],
   ["Lamb","Herbal, savory flavors complement the wine’s dark fruit and spice.","Try it with lamb. The savory notes in the wine work beautifully."]],
  serving:[
   ["Temperature","Serve slightly cool, around 58–62°F. If the bottle is at room temperature, a brief chill can help the fruit and freshness show."],
   ["Glassware","Use a large-bowled red-wine glass to give the aromas room to open."],
   ["Opening","Present the label, confirm the vintage, open cleanly, and offer the host a taste."],
   ["Air","A young or initially reserved bottle may benefit from 20–30 minutes of air. Taste first; older vintages may need gentler handling rather than extended decanting."],
   ["Vintage awareness","Sea Smoke’s blend, oak percentage, alcohol and tasting details can vary by vintage. Do not quote technical figures unless they match the bottle being served."]],
  script:"If you’re in the mood for Pinot Noir but would like something with a little more richness and structure, I’d recommend the Sea Smoke Ten. It comes from California’s Sta. Rita Hills and is known for its dark-berry character, savory spice and polished tannins. It pairs especially well with our strip or ribeye.",
  lighterQ:"Isn’t Pinot Noir usually lighter?",
  lighterA:"Many Pinot Noirs are lighter and more delicate, but the style can vary by site and winemaking. Sea Smoke Ten is intentionally one of the winery’s deeper, more structured Pinot Noirs. You still get Pinot’s aromatic character and freshness, with more concentration and grip.",
  check:[
   ["What does AVA mean?","A defined American wine-growing region; it identifies origin, not a quality ranking."],
   ["Why is it called Ten?","It refers to the ten Pinot Noir clones planted on the Sea Smoke estate."],
   ["What makes the site distinctive?","Cool Pacific influence and marine fog help retain natural acidity while fruit ripens."],
   ["How would you describe the style?","Dark-fruited, savory, concentrated and structured, with firm polished tannins."]],
  vintage:{year:"2024",text:"The winery’s published 2024 technical information lists 14.6% alcohol and 16 months in French oak, with 56% new oak. Its tasting notes include blueberry, cassis, lavender, exotic spice, hazelnut, thyme and licorice, followed by firm mature tannins and a long, velvety finish. These figures and notes apply to the 2024 vintage only; check the bottle label before using them at the table."},
  sources:[
   "Sea Smoke, “Estate Vineyards”: winery history, Sta. Rita Hills AVA, estate farming, marine influence and ten Pinot Noir clones. seasmoke.com/pages/estate-vineyards",
   "Sea Smoke, “2024 ‘Ten’ Pinot Noir”: vintage-specific technical details and tasting notes. seasmoke.com/products/2024-sea-smoke-ten-pinot-noir-750ml"]},
 {id:"robertcraig",wine:"Robert Craig \"Affinity\" 2021",
  title:"Robert Craig Affinity 2021",sub:"Server wine guide · Service & tableside selling",
  note:"From page 3 of the server wine training handout. Pages 1 and 2 are not in the app yet and get added when they come in.",
  serving:[
   ["Temperature","Serve slightly cool for a full-bodied red, around 60–65°F. Avoid serving overly warm, which can emphasize alcohol and mute freshness."],
   ["Glassware","Use a large-bowled Bordeaux-style red-wine glass to give the Cabernet blend room to open."],
   ["Decanting","The 2021 is notably structured and can benefit from air. Decant about 45–60 minutes before service when practical; taste as it opens. For a guest ordering by the glass, allow time in the glass."],
   ["Opening","Present the label and confirm the 2021 vintage, open cleanly, and offer the host a taste."],
   ["Vintage details","The winery’s 2021 technical sheet lists 14.8% alcohol and 18 months in French oak, with 55% new oak. Use these figures only for the 2021 vintage."]],
  script:"If you’re looking for a substantial Napa Valley red to go with your steak, I’d recommend the 2021 Robert Craig Affinity. It’s Cabernet Sauvignon-led, with mountain-grown fruit that gives it extra depth and structure. You’ll find dark cassis, spice, lavender and a touch of tobacco and graphite. It’s especially good with our ribeye or New York strip.",
  askQ:"Is this a Cabernet or a blend?",
  askA:"It’s a Cabernet Sauvignon-based Bordeaux-style blend. Cabernet is the main grape, with smaller amounts of Merlot, Malbec and Petit Verdot. Those supporting grapes add layers of texture, fruit and complexity.",
  check:[
   ["What does AVA mean?","American Viticultural Area—a defined wine-growing region that identifies origin, not a quality ranking."],
   ["Where does the 2021 fruit come from?","Primarily the winery’s mountain estate vineyards on Howell Mountain and Mount Veeder, supplemented by longtime Napa Valley grower partners."],
   ["What grapes are in the official winery blend?","75% Cabernet Sauvignon, 18% Merlot, 4% Malbec and 3% Petit Verdot."],
   ["How would you describe the style?","Full-bodied, dark-fruited, savory and structured, with a broad mouthfeel."]],
  vintage:{year:"2021",head:"2021 vintage technical details",text:"Robert Craig’s official 2021 wine note lists the blend as 75% Cabernet Sauvignon, 18% Merlot, 4% Malbec and 3% Petit Verdot; 18 months in French oak (55% new); 14.8% alcohol; pH 3.72; and total acidity 6.0 g/L. The wine was bottled May 24–25, 2023, and 1,332 cases were produced. [1]"},
  sources:[
   "Robert Craig Winery, “2021 Affinity Cabernet Sauvignon” official wine note / technical sheet. robertcraigwine.com/wp-content/uploads/2024/02/2021_Affinity_Cabernet-Sauvignon_WineNote.pdf",
   "Robert Craig Winery, Spring 2024 release notes. robertcraigwine.com/spring-2024-release-elton-slone/",
   "Antonio Galloni, Vinous, December 2023 tasting note, reproduced in Robert Craig Winery’s 2021 review PDF."]}
];
