
/* ============ FOOD MENU ============ */
/* [name, price, description, tag] */
/* Enhancements left MENU: they render as one table at the top of Entrees,
   the way the steak-temperature table rides along with the cuts. */
const ENHANCE = [
  ["Crab Oscar","$14","Snow crab, asparagus, hollandaise.","GF"],
  ["Steak 47 topping","$25","Shrimp, scallop, lobster meat, asparagus, hollandaise.",""],
  ["Horseradish-Bleu Cheese Crust","$4","Melted bleu cheese crumbles, horseradish, herbs.",""],
  ["Bearnaise Sauce","$2","Egg and butter sauce with a tarragon and shallot reduction. Tarragon and shallot are what make it bearnaise — hollandaise has neither.","GF"],
  ["Add 5 oz Lobster Tail","$50","Add to any entree. Butter tower pre-set before the entree arrives.","GF"],
  ["Add 2 Scallops","$14","Two scallops added to any entree.",""],
  ["Brandy Peppercorn Sauce","$6","Demi-glace and brandy peppercorns.","GF"],
  ["Black Truffle Butter","$6","Truffle butter steak finish. A torch is available to melt it onto the steak at the table.","GF"],
  ["Garlic Butter","$6","Always available even though it is not on the printed enhancements list. A torch is available to melt it onto the steak at the table.",""],
  ["Steak Butter","VERIFY","A piped rosette of our steak butter set beside the steak. Ask the kitchen what goes into it before you describe it to a guest.","VERIFY recipe and price"],
  ["Roasted Mushrooms","$8","Comes in a small soup bowl with a big spoon — confirm with the guest, then scoop it over their steak.",""],
  ["Forest Mushrooms","$14","Serving spoon; the mushrooms are distributed tableside onto the steak. The trainer manual lists this as a live enhancement — confirm whether it and the $8 Roasted Mushrooms are two things or one.","VERIFY vs Roasted Mushrooms"]
];

/* ============ MISE EN PLACE ============ */
/* What has to ride out WITH the plate. Built from the dish descriptions, so it is
   only as right as those are — Evan edits this list directly as the floor corrects it.
   [item, what to set, note] */
/* ============ MISE EN PLACE ============ */
/* What has to ride out WITH the plate. The utensils are a LIST per dish so the
   grab list can count each one properly — an oyster fork IS a cocktail fork, so
   there is only ever one name for a thing. Evan edits this as the floor corrects it.
   [dish, [what to set], note] */
/* ============ FRONT POS NUMBERS ============ */
/* Transcribed from the sheet taped up front. Two rows on that sheet are crossed
   out and are deliberately not here. The asterisk is printed on the original and
   nobody has told us what it means, so it is left as-is rather than guessed at.
   [name, POS #] */
/* Things guests ask for at the table that live on no menu. A list, so the next one —
   a printer, a thermostat, whatever — drops in without new plumbing. The last field is
   pure search bait: it never renders, it just makes the thing findable however you type
   it, since the tokeniser splits "wi-fi" into "wi" and "fi". */
const HOUSE_INFO = [
 ["Guest Wi-Fi", "GreatSteaks",
  "The network guests join. One word for everybody \u2014 you can hand it out at the table.",
  "wifi wi-fi wi fi wireless internet network networks password passwords passcode pw code guest guests customer customers table login log sign signin join access connect connecting connection signal service hotspot ssid name info details restaurant house public free data phone tablet"]
];

const FRONT_POS = [
 ["Morgan B *","450"],
 ["Diana *","452"],
 ["Calista *","453"],
 ["Christian *","454"],
 ["Chad *","455"],
 ["Bar Bar","466"],
 ["Jenny Jenny","467"],
 ["Alexis Alexis","469"],
 ["Lupe *","473"],
 ["Hunter *","475"],
 ["Taylor *","477"],
 ["Nate *","478"],
 ["Fabian *","479"],
 ["AlexB *","480"],
 ["Evan","3690"]
];

const MISE = [
 ["Seasonal Oysters",["Cocktail fork"],"Tabasco and Zesta crackers ride along — no tongs"],
 ["Oysters Rockefeller",["Cocktail fork"],""],
 ["Shrimp Cocktail",["Cocktail fork"],"one per guest"],
 ["King Crab Legs",["Cocktail fork","Tongs"],""],
 ["Iced Seafood Tower",["Cocktail fork","Black shell bowl"],"one fork per guest; bowl for the shells"],
 ["Roasted Seafood Tower",["Cocktail fork","Black shell bowl"],"one fork per guest; bowl for the remains"],
 ["Twin South African Lobster Tails",["Cocktail fork"],""],
 ["Crispy Ahi Tuna Bites",["Chopsticks"],"two Japanese metal chopsticks per person"],
 ["A5 Nigiri",["Chopsticks"],"two Japanese metal chopsticks per person"],
 ["Goat Cheese Spread",["Spreader knife"],"honey drizzle goes on at the table"],
 ["Creamy Spicy Crab Dip",["Big spoon"],""],
 ["Prime Meatballs",["Big spoon"],""],
 ["Wagyu Tacos",["Tongs"],""],
 ["Calamari",["Tongs"],""],
 ["FarBuckle Filet",["Tongs"],"tableside skillet finish"],
 ["Grilled Asparagus",["Tongs","Ramekin"],"hollandaise goes in the ramekin, on the side"],
 ["Truffle Fries",["Tongs","Ketchup"],"house ranch is the pairing to offer"],
 ["All soups",["Soup spoon"],"soup of the day, bisque, French onion"],
 ["Creamed Corn",["Big spoon"],""],
 ["Creamed Spinach with Roasted Butternut Squash",["Big spoon"],""],
 ["Creamy Risotto",["Big spoon"],""],
 ["Truffle Cauliflower",["Big spoon"],""],
 ["Lobster Mac N' Cheese",["Big spoon"],""],
 ["Jalapeno Potatoes Au Gratin",["Big spoon"],""],
 ["Roasted Mushrooms",["Big spoon"],"comes in a small soup bowl"],
 ["White Cheddar Mashed Potatoes",["Big spoon"],""],
 ["Brussels Sprouts",["Big spoon"],"the spoon rides in the bowl"],
 ["Baked Potato",["Bread knife"],"cut down the middle"],
 ["Mo's Cookie / Prime Cookie",["Big spoon"],"baked and served in its own bowl"],
 ["The Mo's Sundae",["Big spoon"],""],
 ["Celebration Sundae",["Big spoon"],"the comped one"],
 ["Bailey's Creme Brulee",["Big spoon"],""],
 ["Molten Lava Cake",["Big spoon"],""],
 ["Celebration Cake",["Spatula"],""],
 ["NY Style Cheesecake",["Spatula"],""],
 ["Colossal Carrot Cake",["Spatula"],""],
 ["Bananas Foster",["Spatula","Big spoon"],"a bowl and a spoon per person"],
 ["Prime Beef Burger",["Ketchup"],"anything with fries gets ketchup"],
 ["Chicken Parm Sandwich",["Ketchup"],"comes with fries"],
 ["Chicken Tenders with Fries",["Ketchup"],""]
];

const MENU = {
 "Starters":[
  ["Crispy Ahi Tuna Bites","$18","Crispy sushi rice, avocado, ponzu sauce, cilantro, jalapeno. Remoulade or spicy citrus on the side if expected. Two metal Japanese chopsticks per person.",""],
  ["Seasonal Oysters","half dozen $25 / dozen $50","Six on the half shell for $25, or a full dozen for $50. Cocktail sauce, mignonette, Tabasco/hot sauce, raw horseradish. PRESENTATION: they come out on a bed of ice with a dry-ice smoke pouring out of the middle — hot water is what sets the smoke off. Tabasco and Zesta crackers go down with them, and the cocktail forks are already on the table before the plate ever lands. No tongs. WHERE THEY'RE FROM: the menu answer is Blue Point, the classic East Coast oyster — historically out of Blue Point on Long Island, now used across Long Island Sound and Connecticut. Mild and balanced, clean salt with a sweet finish and a crisp bite. What we actually pour most nights is bigger New Jersey stock out of Cape May — thicker, meatier, brinier. Say seasonal, then say what is actually in the box tonight. Know it: warm-water oysters run larger, sweeter, more tender; cold-water run smaller, brinier, firmer.","GF"],
  ["Oysters Rockefeller","$45","The cooked oyster. Same half shell, baked or broiled with butter, breadcrumbs, and a green puree — spinach with soft herbs like parsley and tarragon — finished with Parmesan and a dash of hot sauce. Traditionally a splash of liqueur goes in the puree; confirm with the kitchen before answering an alcohol question. Comes out on a little pan over a bed of salt with fresh lemon, and it gets oyster forks like the raw ones.","Price needs verified in Toast"],
  ["Calamari","$17","Sliced thin, lightly floured, and flash-fried with red bell and banana pepper rings — never frozen, so it never turns chewy. Two sauces: spicy citrus aioli (creamy heat) and kung pao (sweet and savory — treat it as BOTH a peanut and a tree nut risk). Serve with tongs.",""],
  ["Shrimp Cocktail","$26","U-6 tiger shrimp — under six to a pound, that is how big they run — boiled IN the shell in a house boil of mirepoix, garlic, lemon, dill, pickling spice, and Old Bay, then chilled and peeled by hand. The fiery cocktail sauce is fresh-grated horseradish, English mustard, sriracha, and Worcestershire. The shrimp is the star, not the sauce.",""],
  ["Goat Cheese Spread","$17","Goat, cream, and ricotta cheeses whipped with basil, rosemary, and a pinch of cayenne. Topped with pistachios and a honey drizzle finished at the table, with flash-baked crostini and Granny Smith apple wedges. Built to share.",""],
  ["Crab Cake","$18","Maryland style, 95% crab — jumbo lump and special crab held together with a light egg, Dijon, and mayo binder, finished in panko and plated OVER the remoulade. Great selling point: it is almost all crab.",""],
  ["Creamy Spicy Crab Dip","$22","Jumbo lump and colossal crab folded into cream cheese and ricotta with an egg yolk, baked until bubbly. House-made corn tortilla chips with a cajun dusting for scooping.","GF"],
  ["Prime Meatballs","$16","We grind filet, ribeye, and NY strip trim in house every day, then mix it with mozzarella, Parmesan, breadcrumbs, basil, and oregano. Baked, rested, and finished in a hot ceramic dish with house marinara and melted provolone.",""],
  ["Wagyu Tacos","$25","A5 wagyu filet sliced thin and flash-seared, set in a crispy wonton shell over caramelized onions with chimichurri, microgreens, and balsamic pearls — little pearls that pop like caviar. A light balsamic vinegar glaze goes over the top; that glaze is the sauce.",""],
  ["A5 Nigiri","$35","Torched sushi rice, balsamic pearls, Asian pear wine reduction, crispy leeks. Two metal Japanese chopsticks per person.",""],
  ["King Crab Legs","MP","Served with melted butter and cocktail sauce. Setup: cocktail forks, tongs, butter warmer with clarified butter. Recently around $125 a pound — but ALWAYS quote Toast, never memory.",""],
  ["Caprese","Banquets","Sliced tomato and fresh mozzarella with basil and a balsamic glaze drizzle. It mostly goes out with banquets and is rarely sold on its own.","Banquet item"],
  ["Iced Seafood Tower","Semi-Pro $98 / Baller $190","SEMI-PRO: 6 oysters, 3 shrimp, about a half pound of king crab legs, plus the blackened ahi tuna salad and the lobster salad on brioche. BALLER: everything doubled — 12 oysters, 6 shrimp, about a pound of crab. The tuna salad and lobster salad come with both and stay the same size. SERVICE: cocktail forks preset, butter warmer with a tealight, and clear the top tier away once it is finished to open up the table. Set a black shell bowl on the table for the shells and tower remains. On the printed menu these are the Little Tower (half platter, $98) and the Big Tower ($190) — same sizes, guest-facing names.",""],
  ["Roasted Seafood Tower","Semi-Pro $98 / Baller $190","King crab legs, scallops, lobster meat, shrimp, and mussels tossed in diavolo. Same two sizes: the Semi-Pro has half the seafood the Baller does. The seafood-butter sauce pooling at the bottom — garlic butter, lobster stock, parsley, a touch of house marinara — is the good stuff. SERVICE: stacking rack in the base, stack at the table over a black linen, cocktail forks preset, butter warmer with a tealight. HALFWAY through, clear shells and stir the pasta setup into that remaining sauce — the tableside pasta is the value moment, do NOT skip it. Set a black shell bowl on the table for the shells and tower remains. On the printed menu these are the Little Tower (half platter, $98) and the Big Tower ($190) — same sizes, guest-facing names.","Bechamel is the base sauce (Mornay-style once cheese is in). We stir our bechamel cheese-sauce pasta into the tower sauce and the house calls the result CAPAVETTI PASTA — that is exactly how we say it."]
 ],
 "Soup & Salad":[
  ["Soup of the Day","$7 printed / comp with entrees","Comes complimentary with entrees — or the guest can upcharge $4 to lobster bisque or baked French onion.",""],
  ["Prime Beef Chili","OFF the menu right now","When it runs it is a $4 soup-course upcharge from the comp soup of the day. Prime trim ground in house, browned with onion and garlic, deglazed with beer. The house chili paste is guajillo, ancho, and chipotle peppers, built up with veal stock and tomato until rich and thick. Currently pulled — comes back sometimes as the soup of the day or a bonus $4 soup; probably returns for winter.",""],
  ["Lobster Bisque","$11","Lobster stock built into a roux with tomato, white wine, and sherry vinegar. Also the $4 soup-course upcharge from the comp soup of the day.",""],
  ["Baked French Onion","$13","Vidalia onions caramelized with butter, deglazed with red wine, in beef bone stock with mirepoix and herbs 48–72 hours. Brown ceramic crock, herb crouton, provolone melted in the broiler, parsley.","Mirepoix = meer-PWAH = onion, carrot, celery"],
  ["House Salad","$7","Romaine mix with carrots, cucumbers, cherry tomatoes, red cabbage (in the mix — cannot be removed), and croutons. House ranch and house dressing are made IN-HOUSE (the ranch runs mayo + buttermilk — that is egg and dairy — plus a touch of MSG). Other dressings: check before promising labels.",""],
  ["Roasted Pear Salad","$16","Arugula base, roasted pear, Gorgonzola, candied walnuts, dried cherries, maple balsamic.",""],
  ["Caesar / Gem Caesar","$15","Parmesan, croutons, and bonito flakes worked into the dressing. White anchovies are an OPTIONAL side — no upcharge, the guest just asks. The dressing is the story: an egg cooked sous vide for a full hour gets blended in with the yolk still runny, so it comes out extra creamy and rich.",""],
  ["Chopped Wedge Salad","$15","Blue cheese, bacon, marinated tomatoes.",""]
 ],
 "Entrees":[
  ["FarBuckle Filet","6 oz $63 / 10 oz $87","THE SHOW: ring at the guest's temp, bring a sizzling skillet + tongs + gloves + tray + rosemary salt + beef tallow + warm butter. Steaks in, butter while they cook, beef tallow before pulling, finish with rosemary salt, serve. You can FarBuckle ANY cut for roughly a $9 upcharge (the $63 minus $54 difference).","Help run this one"],
  ["Filet Mignon","6 oz $54 / 10 oz $79","Center cut with almost no marbling — you order it for pure tenderness. At medium rare it practically cuts with a fork. Finished with rosemary Maldon salt. Guest wants it well done? Offer to butterfly it — cooks faster, stays juicier. Butter by default; the kitchen CAN cook any steak butter-free for a dairy allergy. Plated with our balsamic glaze \"M\".",""],
  ["The PD — 15 oz Hand-Cut Filet","$115","On the printed menu — house calls it the PD.",""],
  ["Delmonico Ribeye","16 oz $80","Named for Delmonico's, the old New York steakhouse that made this style famous. Our most marbled prime cut — rich, buttery, beefy fat renders between the cap and the eye with every bite. If a guest wants an old-school steakhouse ribeye, this is it.",""],
  ["New York Strip","$75","Locally sourced from a farm in Greenfield, Indiana. A classic steakhouse cut with bold, beefy flavor and a firm but tender bite, and the fat cap along one side renders as it cooks for extra richness.","Confirm price with a manager"],
  ["Australian Wagyu Filet","6 oz $95 / 10 oz $135","Australian cattle crossbred with Japanese wagyu — even one generation of crossbreeding lifts the marbling way up. Wagyu fat melts at a lower temperature, so it runs juicy even at rare. Just as tender as the prime filet with more richness — the easy level-up for a filet person. Serve rare to med-rare — nudge, don't argue.",""],
  ["Japanese A5 Wagyu","$25/oz — 6 oz is a listed $150","From Kagoshima Prefecture. The show: a manager cut, sliced with a Hanzo steel knife on a butcher's block, torch-finished with rosemary salt at the table. Preset the guests with the special Kobe Hanzo steak knives. House serves wagyu RARE to MED-RARE — nudge gently, never argue.","Manager cut"],
  ["Filet & Lobster","$105","A 6 oz filet off the charbroiler (upgrade to 10 oz) with a 5 oz South African lobster tail, steamed gently so it never turns chewy.","GF"],
  ["Filet & Scallops","$82","A 6 oz filet with two U-10 scallops, flash-seared hot and fast — about two minutes — so they stay tender.",""],
  ["Chicken Parmesan","$39","TABLESIDE. Hand-breaded fried chicken breast and linguine go down first, then the provolone and the tomato diavolo are distributed over the chicken and the pasta AT THE TABLE. Clear enough space before it arrives. Garlic bread with it.",""],
  ["Primavera Pasta","$40","Linguine, wild mushrooms, spinach, peeled tomatoes, pesto cream sauce. Add-ons available: chicken, salmon, steak, shrimp (2 scallops are $14 per the enhancements). Add-on PRICES still need a Toast check — do not quote from memory.","Main vegetarian-style entree"],
  ["Miso Seabass","$46","Patagonian toothfish vacuum-sealed with white miso paste, mirin, and sake for 48–72 hours, pan seared and finished in the broiler. Coconut risotto with Brussels sprouts sprinkled over the top — the sweet coconut against the tangy miso is the whole pitch.",""],
  ["Sea Scallops","$48","U-10 scallops seared in a nearly smoking pan for a deep golden crust. The butternut puree leans into the scallop's natural sweetness, crispy prosciutto salts it and cuts through, and the mushrooms ground the whole plate.","GF"],
  ["Chilean Sea Bass","$46","Patagonian toothfish — a rich, buttery white fish — pan seared and set in a lemon-caper white wine butter sauce with asparagus, spinach, and cherry tomato for brightness. The citrus cutting the richness is the whole idea.","GF"],
  ["Blackened Creole Salmon","$42","Faroe Island salmon — raised in cold open water with no antibiotics, richer and firmer than standard salmon. Blackened by default over sweet potato puree with Holy Trinity relish and remoulade. The kitchen can also broil it or pan sear it plain if a guest wants it mild.","Holy Trinity = bell pepper, onion, celery"],
  ["Twin South African Lobster Tails","$100","Two 5 oz cold-water tails, 10 oz total. The why: colder South African water means lobsters shed their shells less often, so the meat stays more tender and sweeter. Old Bay and lemon, steamed, served with a charred lemon. SERVICE: light the butter warmer with the clarified garlic butter and set a cocktail fork to the right of the silverware.","GF"]
 ],
 "Accessories":[
    ["Grilled Asparagus","$15","Marinated with garlic herb butter, grilled, with hollandaise in a ramekin on the side. Grilled to a light char. Comes with tongs.","GF"],
  ["Creamed Corn","$12","Cream, dijon, horseradish, dill. Big spoon.","GF"],
  ["Creamed Spinach with Roasted Butternut Squash","$16","Sauteed spinach in a cream sauce over roasted butternut squash. Big spoon. Marked g on the current menu — it CONTAINS gluten.",""],
  ["Creamy Risotto","$15","Crispy prosciutto and sundried tomatoes. Cooked in chicken stock. Big spoon.",""],
  ["Baked Potato","$11","Salt-crusted russet, par-baked and finished to order so it comes out light and fluffy. Cut it down the middle at the plate and press it apart to show off the steam — it goes out with a butcher knife. Butter and sour cream on it as it comes, and nothing in that has gluten. LOADED upgrade — chives, bacon, cheese — about +$3 (best guess, verify). Loaded adds pork.",""],
  ["White Cheddar Mashed Potatoes","$12","Mashed with nearly equal parts butter — that is the secret — plus cream and white cheddar. Big serving spoon.","GF · upsell truffle or wasabi $3"],
  ["Truffle Cauliflower","$14","Pan-seared with shallots, mixed with Alfredo and truffle oil, topped with Parmesan and parsley. Big spoon.",""],
  ["Lobster Mac N' Cheese","$26","A roux built on lobster stock with onion and garlic, white cheddar and Parmesan, broiled with panko and more cheese on top. Big spoon.",""],
  ["Jalapeno Potatoes Au Gratin","$15","Seedless jalapenos — flavor without much burn — with diced russets, bacon, white cheddar, garlic, and green onion, baked in its own ceramic boat. The bacon is mixed in each morning and cannot be removed. Big spoon."],
  ["Brussels Sprouts","$15","Trimmed, halved, oven roasted, then flash-fried so the outside goes crispy. Balsamic glaze over the top (an older sheet said sriracha hot honey — if both float around, ask which is on tonight). Serving spoon rides in the bowl.",""],
  ["Truffle Fries","$11","Lightly breaded, fried crisp, then tossed right away with flaky salt, shaved Parmesan, parsley, and white truffle oil. A guest can get them PLAIN — no Parm, no truffle — just ask. Comes with ketchup and tongs. Our ranch on these may be the best combination in the restaurant — send it. Gluten and fryer check.","Send the ranch"]
 ],
 "Desserts":[
  ["Mo's Cookie / Prime Cookie","$10","Cookie dough pressed into its own bowl and baked to order — pulled when it is still half-baked so the center stays gooey. Vanilla ice cream on top, Hershey's syrup over everything. Big spoon.",""],
  ["Celebration Cake","$14","Five layers of technicolor vanilla cake layered with white chocolate mousse, served with a strawberry drizzle and gummi bears. Spatula.",""],
  ["The Mo's Sundae","$15","Five to six scoops of ice cream in a chilled bowl with chocolate chip cookie dough, Hershey's syrup, Meyer's dark rum caramel, strawberry sauce, fresh whipped cream. Big spoon.","Name history: Kristen Sundae, then printed as the Celebration Sundae, now the Mo's Sundae — Kristen was a former owner's wife"],
  ["Celebration Sundae","comp with any celebration","The free one, and it is NOT the Mo's Sundae — this is ice cream in a large soup bowl with caramel, dark rum caramel, and hot milk chocolate. The other option is a comp Mo's Cookie with the chocolate poured on BY THE SERVER at the table. We do NOT sing — we light a SPARKLER and make the table feel special. Pull the spent sparkler with a black linen and hold the ice cream down with the serving spoon so it does not come along for the ride. Big spoon. Sing only if you want to.",""],
  ["NY Style Cheesecake","$10","Dense and rich on a graham cracker crust — that density is what makes it New York style. Fresh whipped cream and strawberry sauce to cut through. Spatula.",""],
  ["Bailey's Creme Brulee","$10","Classic custard spiked with Bailey's Irish Cream, topped with raw demerara sugar torched into a glassy shell you crack with the spoon. Whipped cream and fresh berries. Big spoon.",""],
  ["Colossal Carrot Cake","$14","Layered high with cream cheese icing, moist all the way through from pineapple in the batter — that is where the pineapple flag comes from. Powdered sugar and whipped cream. Spatula.",""],
  ["Molten Lava Cake","$13","Chocolate dome filled with chocolate cake and strawberries — no ice cream on this one. THE SHOW: a boat of hot chocolate topped with 99 Oranges gets lit and poured flaming over the dome at the table, melting it away. Large serving spoon. GF-marked and flourless, but it still has eggs, dairy, soy, and that liqueur.","GF"],
  ["Brown Butter Cake","$14","Browned butter and brown sugar are the whole flavor story. Served warm with vanilla ice cream, caramel, and Granny Smith apple slices to cut the richness — and it rolls out with the dry-ice cloud show, hot water poured over dry ice right in the bowl.",""],
  ["Cotton Candy","$12","Spun to order on a light-up stick and set in a black wooden block. Every color of the rainbow, all taste like sugar — tell the table 'pick your color.'","GF"],
  ["Bananas Foster","$12/person — minimum 2 people","Bananas, brown butter, orange, cinnamon, 99 Oranges liqueur, caramel, Nilla wafers and ice cream, flamed tableside. Per person: one scoop of brown butter, half a banana, half an orange, and one scoop of ice cream in its own bowl. The back server runs it. Bring: cinnamon, 99 Oranges liqueur, Nilla wafers, caramel, burner, pan. The show: melt the brown butter, breaking it up with the spatula. Coat the bananas evenly in it. Add the orange citrus so nothing burns. Pour 99 Oranges over the top and light it — big flame. Sprinkle cinnamon into the fire and it sparks up (cinnamon is made of wood, so it burns) — a fantastic show. Pour it all over bowls of ice cream with the caramel and Nilla wafers, serve with spoons. Great upsell: get the whole table in on it.",""]
 ],
 "Lounge":[
  ["Filet Sliders (2)","$18","Provolone, smoked garlic aioli, crispy onion strings, pretzel bun, house-made chips."],
  ["Carne Asada Nachos","$25","Marinated steak, cheese, pico de gallo, avocado, cilantro sour cream."],
  ["Prime Beef Burger","$23","Bacon, cheddar, lettuce, tomato, onions, aioli, French fries. Comes with ketchup — so does anything that comes with fries, chicken tenders included. Offer house ranch for the fries too; it is the move.",""],
  ["French Dip Egg Rolls","$15","Au jus marinated shaved steak, three-cheese blend, caramelized onions, creamy horseradish."],
  ["Chicken Parm Sandwich","$24","Fried chicken breast, provolone, tomato diavolo sauce, grilled garlic toasted bun. Comes with fries and a ramekin of ketchup."],
  ["Tuna Poke","$29","Sushi rice, avocado, mango, seaweed, calamari salad, spicy citrus sauce, wontons."]
 ],
 "Kids Menu":[
  ["4 oz Filet Mignon","$30","Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask.",""],
  ["Chicken Tenders with Fries","$10","Breaded and fried in the shared fryer. Standard breading assumed — flags stay until the kitchen says otherwise.",""],
  ["Buttered Noodles","$10","Pasta plus butter.",""],
  ["Mac N Cheese","$10","Pasta and cheese sauce.",""],
  ["Prime Beef Burger","$23","Bun and condiments drive most allergens.",""],
  ["Chicken Teriyaki","$15","The sauce has soy and wheat.",""]
 ]
};

/* Straight off the printed menu's temperature guide (photo 8/10). The app had every
   description shifted one step down — "Medium: warm pink" was actually the menu's
   MEDIUM WELL, so a server describing medium off the app was describing the wrong
   steak. Names match the menu too: the second step is CENTER RARE, not "Rare". */
const TEMPS = [
 ["Blue","Very red and very cold"],
 ["Center Rare","Cold red center"],
 ["Medium Rare","Cool red center"],
 ["Medium","Warm to hot red center"],
 ["Medium Well","Hot pink center"],
 ["Well","Hot center, little to no pink — offer to butterfly a well-done filet"]
];

const A5PITCH = [
 "Our A5 Wagyu comes from the Kagoshima prefecture. Japanese farmers can spend their whole life trying to get a steak to A5 grade.",
 "It can take multiple generations of cattle breeding to finally get the variables all correct in order to get cattle that are so high in fat content.",
 "Stories of farmers suspending cows off the ground, farmhands being unable to shout around them for fear of creating stress, playing classical music, and the fact that they are not allowed to roam and graze for fear of fat burning are huge selling points.",
 "But more than that is the diet. Farmers maximize the marbling score by feeding the cattle grain ONLY during the last few months of life, and a diet rich in healthy fats like oleic acid.",
 "The fat is so renderable that even just a swipe of your finger across the steak will render out a puddle of fat on your finger from your body heat. That is why it is best rare to medium rare.",
 "It is more akin to eating bone marrow or butter than actual steak. Expect an extremely soft texture, juices exploding out with every bite, and a beefy richness unmatched by any cut in the city.",
 "A manager always slices it tableside on a wooden board with a Japanese knife and gloves. They talk about the steak and add value to the moment."
];

/* ============ CAPTAIN'S PAD — the shorthand for writing a ticket ============ */
/* The blank pad: TABLE # top-left, # OF GUESTS top-right, then APPETIZERS, a seat
   grid (rows 1-6 down the black band) with S/S | ENTREES | BEVERAGE, and SIDES at
   the bottom. Golden rule: CIRCLE the women's seat numbers so the food runs ladies
   first and every plate lands on the right guest. Abbreviations below are grounded
   in the real menu — anything without a shortcut, just write it in. */
const CAPTAIN = {
 rules:[
  ["Fill the header first","TABLE # top-left, # OF GUESTS top-right. Do it before you take a word of the order."],
  ["Number the seats like the floor plan","Seat 1 usually faces the front door; number clockwise from there. The rows 1-6 down the black band ARE the seats."],
  ["Circle the women","Circle every woman's seat number. That is how the runner serves ladies first and drops each plate on the right person — the single most important mark on the pad."],
  ["One row per seat","S/S in the small left box (soup or salad), the entree in the middle with its temp, the drink on the right. Sides go in the SIDES lines at the bottom for the whole table."],
  ["Allergies get written ON the seat and rung in","Note the allergy right on that seat's row, ring it in, and tell the back server, expo, chef, and a manager. Never let it live only on the pad."]
 ],
 ss:[
  ["C","Caesar (comes with no anchovies unless asked)"],
  ["C+","Caesar, ADD the white anchovies"],
  ["C−","Caesar, no anchovies (guest wants it confirmed)"],
  ["W","Chopped Wedge"],
  ["H","House Salad"],
  ["Pear","Roasted Pear Salad"],
  ["FO","Baked French Onion (the “BFO”)"],
  ["Bisq","Lobster Bisque ($4 up from the comp soup)"],
  ["SD","Soup of the Day (the comp soup with entrees)"],
  ["OS","dressing / sauce ON THE SIDE"],
  ["sub","substitute — write the dressing in (e.g. W sub ranch)"],
  ["NC","no croutons (the guest avoiding gluten)"]
 ],
 temps:[
  ["Bl","Blue — very red, very cold"],
  ["CR","Center Rare — cold red center"],
  ["MR","Medium Rare — cool red center (where filet eats best)"],
  ["M","Medium — warm to hot red center"],
  ["MW","Medium Well — hot pink center"],
  ["WD","Well Done — hot, little to no pink"],
  ["bf","butterfly it — offer on any well-done filet"]
 ],
 steaks:[
  ["6 / 10","the size in oz — write it before the cut (6 = 6 oz, 10 = 10 oz)"],
  ["Fil","Filet Mignon (the default steak — “6 Fil MR”)"],
  ["FB","FarBuckle Filet (tableside skillet show)"],
  ["PD","The PD — 15 oz hand-cut filet"],
  ["Delm","Delmonico Ribeye (16 oz)"],
  ["AW","Australian Wagyu Filet (serve rare–MR)"],
  ["A5","Japanese A5 Wagyu (manager cut, by the oz)"],
  ["F+L","Filet & Lobster"],
  ["F+Sc","Filet & Scallops"],
  ["CP","Chicken Parmesan (tableside)"],
  ["Prim","Primavera Pasta (write add-on: +chk/+salm/+steak/+shrimp)"],
  ["Miso","Miso Seabass"],
  ["CSB","Chilean Sea Bass"],
  ["Scal","Sea Scallops"],
  ["Salm","Blackened Creole Salmon (say if broiled/plain)"],
  ["2Lob","Twin South African Lobster Tails"]
 ],
 sides:[
  ["Asp","Grilled Asparagus"],
  ["Corn","Creamed Corn"],
  ["Spin","Creamed Spinach & Butternut"],
  ["Ris","Creamy Risotto"],
  ["BP","Baked Potato (loaded = “BP load”, +$3)"],
  ["Mash","White Cheddar Mashed (+truffle / +wasabi $3)"],
  ["Caul","Truffle Cauliflower"],
  ["Mac","Lobster Mac N’ Cheese"],
  ["Grat","Jalapeno Potatoes Au Gratin"],
  ["Bru","Brussels Sprouts"],
  ["TF","Truffle Fries (plain = “TF plain”)"]
 ],
 addons:[
  ["+Osc","Crab Oscar ($14)"],
  ["+47","Steak 47 topping ($25)"],
  ["+Crust","Horseradish-Bleu Cheese Crust ($4)"],
  ["+Bear","Bearnaise ($2)"],
  ["+LT","Add 5 oz Lobster Tail ($50)"],
  ["+2Sc","Add 2 Scallops ($14)"],
  ["+Pepp","Brandy Peppercorn Sauce ($6)"],
  ["+TrufB","Black Truffle Butter ($6)"],
  ["+GB","Garlic Butter ($6)"],
  ["+Mush","Roasted Mushrooms ($8)"],
  ["+Forest","Forest Mushrooms ($14)"]
 ],
 mods:[
  ["+","add / extra (e.g. C+ = extra anchovies, +LT = add lobster tail)"],
  ["− or “no”","hold it (e.g. Wedge −bacon, W −bleu)"],
  ["sub","swap one thing for another — write both (Mash sub BP)"],
  ["OS","on the side — dressings, sauces, hollandaise"],
  ["bf","butterfly (well-done filets)"],
  ["◯ seat #","circled = a woman at that seat — ladies served first"],
  ["ALLERGY","write the allergy on the seat, ring it in, tell BSVR + expo + chef + MOD"]
 ],
 example:{
  head:"Table 12 · 4 guests",
  lines:[
   ["Seat ◯1","C− · 6 Fil MR +Osc · Cab"],
   ["Seat 2","W sub ranch · 10 Delm M +Pepp · Manhattan"],
   ["Seat ◯3","FO · Salm (broiled) · Chardonnay"],
   ["Seat 4","H OS · A5 6oz · water — NUT ALLERGY, rung in"]
  ],
  sides:"SIDES (table): Asp · Mash +truffle · Bru",
  reads:"Seat 1 is a woman: Caesar no anchovies, 6 oz filet medium rare with crab Oscar, a Cabernet. Seat 3 is a woman: French onion, salmon broiled not blackened, Chardonnay. Seat 4 has a nut allergy written right on the row and already rung in."
 }
};

/* ============ HOUSE RECIPES — straight off the kitchen spec cards ============ */
/* Card allergen lines are not gospel: the ranch card says dairy only, but it is built on
   mayo, so egg belongs there too. Flag what the ingredients actually say. */
const RECIPES = [
 {n:"Ranch Dressing", sub:"made fresh in house", batch:"big-batch card — about two gallons",
  flags:["dairy","egg","allium","MSG","capsaicin"],
  ing:[["Mayo","1 gallon"],["Buttermilk","1 gallon"],["Green onion, minced","1/2 cup"],
       ["Dill, finely minced","1/2 cup"],["Parsley, finely minced","1/2 cup"],
       ["Onion powder","1 Tbsp"],["Garlic powder","1 Tbsp"],["Chipotle powder","1 tsp"],
       ["Mustard powder","1 tsp"],["MSG","1 tsp"],["Rice vinegar","1/4 cup"]],
  steps:["Dice the herbs.","Add everything to the bowl and whisk until it is completely smooth."],
  note:"The card lists dairy as the only allergen — but mayo means EGG, so egg gets flagged too. Chipotle powder is the faint warmth in it, and yes, there is MSG.",
  tip:"Our ranch is almost necessary on our fries — it may be the best combination in the restaurant."}
];

/* BANQUET MENU — one of the set banquet menus (there are others). Transcribed off the
   printed banquet sheet. Rendered as a closed accordion on the Food Menu tab. */
const BANQUET_MENU={
 title:"Banquet menu option",
 courses:[
  ["Salad",[["House Salad","with Peppercorn Ranch"]]],
  ["Entree choices",[["6 oz Filet Mignon",""],["Salmon Filet","with Remoulade & Trinity Relish"],["Grilled Chicken Breast","with Harissa BBQ Sauce"]]],
  ["Served with",[["Mashed Potatoes",""],["Grilled Asparagus",""]]],
  ["Dessert platter",[["Seasonal selections of chef's favorites",""]]]],
 rules:["Vegetarian options always available.","All steaks will be prepared medium rare."]
};
const DRESSINGS = ["House Vinaigrette (whole-grain mustard — the house dressing)","Orange Vinaigrette","Balsamic Vinaigrette","Maple Balsamic","Italian","French","Blue Cheese","Oil & Vinegar","Thousand Island","Caesar","Peppercorn Ranch"];


/* SHORT LEADS — the one line a menu row shows before you open it. Only dishes whose real
   first sentence runs long need one; everything else uses its own opening sentence. */
const LEADS = {
 "Short Rib Pasta":"Prime short rib braised 12 hours, over orecchiette in a light vermouth cream.",
 "Stuffed Chicken Breast":"Four cheeses inside, thyme-rosemary cream over the top.",
 "Calamari":"Never frozen, flash-fried with peppers. Spicy citrus and kung pao sauces.",
 "Shrimp Cocktail":"U-6 tiger shrimp, boiled in the shell and peeled by hand. Fiery cocktail sauce.",
 "Crab Cake":"Maryland style, 95% crab, over spicy remoulade.",
 "Prime Meatballs":"Ground in house from steak trim, baked with marinara and provolone.",
 "Wagyu Tacos":"A5 wagyu in a crispy wonton shell with caramelized onion and balsamic pearls.",
 "Iced Seafood Tower":"Two sizes. Oysters, shrimp, king crab, tuna salad, and lobster salad on brioche.",
 "Roasted Seafood Tower":"Two sizes. Crab, scallops, lobster, shrimp and mussels in diavolo — pasta finished tableside.",
 "Baked French Onion":"Caramelized Vidalias in a long-cooked beef stock, crouton and provolone broiled on top.",
 "House Salad":"Romaine mix, carrots, cucumber, cherry tomato, red cabbage, croutons.",
 "FarBuckle Filet":"The tableside show — finished in a sizzling skillet with butter, tallow and rosemary salt.",
 "Filet Duo":"Two 3 oz medallions, one Crab Oscar and one horseradish bleu cheese crust.",
 "Australian Wagyu Filet":"Wagyu crossbred marbling — juicy even at rare. The easy level-up from a filet.",
 "Filet & Lobster":"A 6 oz filet with a 5 oz South African lobster tail.",
 "Filet & Scallops":"A 6 oz filet with two U-10 scallops.",
 "Miso Seabass":"Toothfish cured in white miso, mirin and sake, over coconut risotto.",
 "Chilean Sea Bass":"Rich, buttery toothfish in a lemon-caper white wine butter sauce.",
 "Lobster Mac N' Cheese":"Lobster-stock cheese sauce, broiled with panko. The biggest side upsell.",
 "Jalapeno Potatoes Au Gratin":"Seedless jalapenos, russets, bacon and white cheddar, baked in its own boat.",
 "Truffle Fries":"Lightly breaded and tossed with Parmesan, parsley and white truffle oil.",
 "Mo's Cookie / Prime Cookie":"Baked to order and pulled half-baked, with vanilla ice cream.",
 "Celebration Cake":"Five technicolor layers with white chocolate mousse and gummi bears.",
 "The Mo's Sundae":"Five or six scoops with cookie dough, dark rum caramel and whipped cream.",
 "Celebration Sundae":"The free one — caramel, dark rum caramel, hot milk chocolate. Not the Mo's Sundae.",
 "Bailey's Creme Brulee":"Bailey's custard under a torched sugar shell you crack with the spoon.",
 "Colossal Carrot Cake":"Layered high with cream cheese icing, kept moist by pineapple in the batter.",
 "Sorbets — lemon and raspberry":"Dairy-free, in the freezer. Archived.",
 "4 oz Filet Mignon":"The kids filet. Butter by default, and it can be cooked butter-free.",
 "Seasonal Oysters":"A half dozen on the half shell, on ice with dry-ice smoke. Cocktail sauce, mignonette, horseradish.",
 "Oysters Rockefeller":"The cooked oyster — baked with butter, breadcrumbs and a green herb puree.",
 "Crispy Ahi Tuna Bites":"Crispy sushi rice, avocado, ponzu, cilantro and jalapeno.",
 "45-Day 22 oz Dry-Aged Bone-In Ribeye":"Forty-five days of aging — deep, nutty, brown-butter richness on the bone.",
 "Tomahawk Tuesday":"Tuesdays: 32 oz wagyu tomahawk for two, soups or salads, a shared side, Brown Butter Cake.",
 "Buffalo Trace Dinner":"A five-course bourbon dinner — proof we run them.",
 "Spinalis Sunday":"The ribeye cap at $10/oz, one day a week.",
 "Spinalis / Ribeye Cap":"The cap of the ribeye — tenderness that rivals a filet, with ribeye richness. Manager cut.",
 "48 oz USDA Choice Porterhouse":"48 oz for two, cut tableside by a manager.",
 "Mo's Tomahawk":"32 oz bone-in wagyu tomahawk, $150, cut tableside by a manager.",
 "Japanese A5 Wagyu":"From Kagoshima. A manager slices it tableside — the best cut in the city."
};

/* ============ ALLERGENS ============ */
/* [dish, price, flags[], note] */
const ALLERGENS = [
 ["Goat Cheese Spread","$17",["dairy","gluten","tree nuts","capsaicin"],"Goat, cream, and ricotta cheeses with a pinch of cayenne — that is the capsaicin. Crostini (gluten), pistachios (tree nuts)."],
 ["Creamy Spicy Crab Dip","$22",["crab","shellfish","dairy","egg","capsaicin","allium","cross-contact"],"GF, but the corn tortilla chips take a cajun dusting and come out of the SHARED fryer. An egg yolk is baked into the cheese base — that is the egg flag."],
 ["Seared Blackened Scallops","$26",["shellfish","dairy","capsaicin","nightshade"],"Off the menu. Truffle creamed corn carried dairy; blackening spice is paprika/cayenne — nightshade."],
 ["Prime Meatballs","$16",["beef","dairy","gluten","egg","allium","nightshade"],"Breadcrumb binder — gluten. Made from steak trim with egg in the mix."],
 ["Crab Cake","$18",["crab","shellfish","egg","gluten","capsaicin","allium"],"95% crab, 5% filler — breadcrumbs (gluten), mayo typical (egg). Remoulade on the side."],
 ["Wagyu Tacos","$25",["beef","gluten","soy","allium","egg"],"Wonton shell has egg. Sauce is a balsamic glaze; soy still unconfirmed, keep the flag."],
 /* "peanuts" as its own tag on purpose. Peanuts ARE legumes, so botanically the legume
    tag covers it — but a guest says "peanut allergy", not "legume allergy", and there was
    no peanuts chip to tap. The dish already reads as a peanut risk in the note; this makes
    it FILTERABLE too. Chili keeps plain legumes — those are beans. */
 ["Calamari","$17",["shellfish","gluten","soy","sesame","capsaicin","cross-contact","legumes","peanuts","tree nuts","nightshade","egg"],"Fried in the SHARED fryer. Kung pao is a nut sauce — we treat it as BOTH peanut and tree nut until the chef pins down which one it really is. ANY nut allergy is a full stop. Egg in the breading still unconfirmed."],
 ["Shrimp Cocktail","$26",["shellfish","capsaicin","nightshade","allium","fin fish"],"The fiery cocktail sauce carries Worcestershire — that means anchovy, and that is the fin fish flag. Plus English mustard and fresh horseradish."],
 ["Seasonal Oysters","half dozen $25 / dozen $50",["shellfish","allium","nightshade","capsaicin"],"GF. Cocktail sauce and mignonette add tomato, pepper, shallot. Zesta crackers ride on the setup — that is gluten next to the plate, pull them for a gluten allergy."],
 ["Oysters Rockefeller","$45",["shellfish","dairy","gluten","allium","capsaicin","alcohol"],"NOT the same allergen answer as the raw oysters. Butter and Parmesan are dairy, the breadcrumb topping is gluten, the green puree carries allium, and the hot sauce is the capsaicin. Alcohol is flagged because the classic recipe finishes the puree with a liqueur — VERIFY with the kitchen whether ours does before you promise either way."],
 ["Crispy Ahi Tuna Bites","$18",["fin fish","sesame","soy","egg","capsaicin","gluten","nightshade"],"Formerly listed as Seared Blackened Tuna. Ponzu is made with REGULAR soy sauce — NOT gluten-free."],
 ["King Crab Legs","MP",["crab","shellfish","dairy","nightshade","capsaicin"],"Melted butter and cocktail sauce."],
 ["Roasted Seafood Tower","Semi-Pro $98 / Baller $190",["crab","shellfish","dairy","egg","gluten","allium","nightshade","capsaicin"],"Pasta cooked tableside."],
 ["Iced Seafood Tower","Semi-Pro $98 / Baller $190",["crab","shellfish","fin fish","egg","dairy","allium","nightshade","capsaicin","gluten"],"CAN go gluten-free: the Zesta crackers, brioche, and wonton chips all ride on the side — hold those three and the tower itself is GF."],
 ["Soup of the Day","$7",["dairy","gluten","allium"],"Changes daily — verify the exact soup before answering."],
 ["Prime Beef Chili","off menu",["beef","allium","capsaicin","nightshade","legumes","alcohol","gluten"],"Currently OFF the menu — reappears as a SOTD or bonus $4 soup. Beer deglaze means gluten — alcohol cooks off, gluten stays."],
 ["Lobster Bisque","$11",["shellfish","gluten","alcohol","dairy","nightshade"],"Roux, tomato, white wine, sherry vinegar."],
 ["Baked French Onion","$13",["dairy","allium","MSG","gluten","alcohol","beef"],"Beef stock, crouton, provolone."],
 ["House Salad","$7",["gluten","nightshade"],"Croutons are the only gluten — hold the croutons and it is gluten-free (that is how the Devour house salad comes). Tomatoes are the nightshade; dressing changes the allergens."],
 ["Roasted Pear Salad","$16",["dairy","tree nuts"],"Gorgonzola and walnuts, maple balsamic."],
 ["Caesar / Gem Caesar","$15",["dairy","egg","gluten","fin fish"],"Sous-vide egg dressing with bonito flakes — the fin fish flag stays even if the guest skips the optional anchovies."],
 ["Chopped Wedge Salad","$15",["dairy","pork","nightshade","egg"],"Blue cheese, bacon, marinated tomatoes. Blue cheese dressing is usually mayo-based — that is egg, ask the chef."],
 ["Filet & Lobster","$105",["beef","shellfish","dairy"],"GF. Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Ahi Tuna & Wagyu Beef","$68",["fin fish","beef","sesame","soy","dairy","allium","gluten"],"Off the menu. Hoisin, wasabi mashed, beurre blanc."],
 ["Steak 47","$58",["beef","shellfish","allium","dairy","egg"],"Filet, shrimp, scallop, lobster, hollandaise. Topping +$25."],
 ["Filet & Scallops","$82",["beef","shellfish","dairy"],"Two U-10 scallops."],
 ["Filet Duo","$47",["beef","crab","shellfish","dairy","egg","allium"],"Crab Oscar and horseradish bleu cheese crust."],
 ["FarBuckle Filet","6/10 oz",["beef","dairy"],"Chef sizzling butter, beef tallow, rosemary salt."],
 ["Filet Mignon","6 oz $54 / 10 oz $79",["beef","dairy"],"Plain steak allergen is beef. Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["NY Strip","$75",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Delmonico Ribeye","$80",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Australian Wagyu Filet","6 oz $95 / 10 oz $135",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Japanese A5 Wagyu","$25/oz",["beef","dairy"],"Manager slices tableside. Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Denver Cut","$58",["beef","dairy"],"Chuck cut. Cooked with butter by default — the kitchen can go butter-free for a dairy allergy if the guest asks."],
 ["48 oz USDA Choice Porterhouse","$180",["beef","dairy"],"NOT wagyu. Board service, manager slices."],
 ["MS10 Diamonte Ribeye","$167",["beef","dairy"],"Off-menu cut. Cooked with butter by default, like every steak, unless the guest asks for butter-free. VERIFY the full build with the kitchen."],
 ["The PD — 15 oz Hand-Cut Filet","$115",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["4 oz Filet Mignon","$30",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Spinalis / Ribeye Cap","$14/oz",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Mo's Tomahawk","$150",["beef","dairy"],"32 oz bone-in manager-cut special (the tomahawk). Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["45-Day 22 oz Dry-Aged Bone-In Ribeye","$110",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Filet Sliders (2)","$18",["beef","gluten","dairy","egg","allium","cross-contact"],"Slider buns (gluten), provolone (dairy), smoked garlic aioli (egg, allium), crispy onion strings. Same slider as the lounge listing."],
 ["Add 2 Scallops","$14",["shellfish"],"Scallops are shellfish."],
 ["Garlic Butter","$6",["dairy","allium"],"Butter (dairy) and garlic (allium)."],
 ["Roasted Mushrooms","$8",["dairy"],"Finished in butter (dairy)."],
 ["Steak Butter","VERIFY",["dairy"],"Butter based (dairy). The rest of the recipe is not confirmed, so ask the kitchen for any other allergy."],
 ["Caprese","Banquets",["dairy"],"Fresh mozzarella (dairy). Balsamic glaze on top."],
 ["Crab Oscar","$14",["crab","shellfish","dairy","egg","allium"],"GF."],
 ["Horseradish-Bleu Cheese Crust","$4",["dairy","allium"],""],
 ["Add 5 oz Lobster Tail","$50",["shellfish","dairy"],"GF. Dairy if served with butter."],
 ["Brandy Peppercorn Sauce","$6",["alcohol","beef","allium","dairy"],"GF. Verify dairy, and ask if the demi starts with a flour roux before promising GF."],
 ["Black Truffle Butter","$6",["dairy"],"GF."],
 ["Bearnaise Sauce","$2",["egg","dairy","allium","alcohol"],"GF. Verify the vinegar/wine/shallot base."],
 ["Stuffed Chicken Breast","$38",["dairy","chicken","allium","alcohol"],"Off the menu. Halal option was noted when it ran."],
 ["Primavera Pasta","$40",["gluten","dairy","allium","nightshade","tree nuts"],"Verify pesto nut content."],
 ["Miso Sea Bass","$46",["white fish","fin fish","soy","alcohol","gluten","cross-contact"],"Miso, mirin, sake, coconut risotto, with fried Brussels sprouts on top — those come out of the SHARED fryer, so they are the gluten (cross-contact). The Devour build drops the Brussels sprouts (coconut risotto only) and is gluten-free."],
 ["Short Rib Pasta","$52",["beef","gluten","dairy","alcohol","allium"],"Off the menu. Orecchiette, vermouth cream sauce."],
 ["Sea Scallops","$48",["shellfish","pork","dairy","allium"],"GF. Prosciutto, mushrooms, squash puree."],
 ["Chilean Sea Bass","$46",["white fish","fin fish","dairy","alcohol","allium","nightshade"],"GF. Lemon-caper white wine butter sauce."],
 ["Blackened Creole Salmon","$42",["fin fish","egg","capsaicin","nightshade","allium","dairy"],"Blackened spice, Holy Trinity relish, remoulade."],
 ["Bourbon-Glazed Salmon","$45",["fin fish","alcohol","dairy","allium"],"Rotating special. Buffalo Trace bourbon glaze (alcohol), served with truffle cauliflower (Alfredo, Parmesan, shallots). Confirm the rest of the plate with the chef."],
 ["Cajun Butter Salmon","$45",["fin fish","dairy","allium","capsaicin","nightshade"],"Rotating special. Cajun butter (butter, plus the cayenne and paprika in cajun seasoning) over squash, zucchini and shallots. Confirm the seasoning with the chef."],
 ["Twin South African Lobster Tails","$100",["shellfish","dairy","allium"],"Steamed with clarified garlic butter."],
 ["Chicken Parmesan (entree)","$39",["gluten","dairy","chicken","nightshade","egg","cross-contact"],"REAL — newly added on the updated menu, Hand-breaded fried chicken, linguine, diavolo, provolone, garlic bread."],
 ["Chicken Parm Sandwich (lounge)","$24",["gluten","dairy","chicken","nightshade","egg","cross-contact"],"Fried breaded chicken out of the shared fryer, provolone, tomato diavolo, garlic toasted bun."],
 ["Filet Sliders (lounge)","$18",["beef","gluten","dairy","egg","allium","cross-contact"],"Pretzel bun and crispy onion strings (gluten), provolone, smoked garlic aioli (egg), house chips from the shared fryer. Standard assumed."],
 ["Carne Asada Nachos (lounge)","$25",["beef","dairy","nightshade","allium","capsaicin","cross-contact"],"Fried chips (shared fryer), cheese, pico de gallo, cilantro sour cream. Standard assumed."],
 ["French Dip Egg Rolls (lounge)","$15",["beef","gluten","egg","dairy","allium","cross-contact"],"Egg roll wrappers carry gluten AND egg, three-cheese blend, creamy horseradish, fried. Standard assumed."],
 ["Tuna Poke (lounge)","$29",["fin fish","shellfish","soy","sesame","gluten","egg","cross-contact"],"Ahi plus CALAMARI SALAD — that is shellfish. Sushi rice, seaweed, spicy citrus sauce (mayo-style, egg), wontons (gluten). Standard assumed."],
 ["A5 Nigiri","$35",["beef","alcohol","cross-contact","allium"],"Torched rice, balsamic pearls, Asian pear WINE reduction (trace alcohol), crispy leeks likely from the shared fryer. Standard assumed."],
 ["Grilled Asparagus","$15",["egg","dairy","allium"],"Hollandaise. GF."],
 ["Truffle Mashed / Cheddar Mashed","$12 + $3 add",["dairy"],"Butter, cream, white cheddar. $12 base, +$3 truffle or wasabi. GF."],
 ["Truffle Cauliflower","$14",["dairy","allium"],"Alfredo, truffle oil, Parmesan, shallots."],
 ["Creamed Spinach w/ Butternut Squash","$16",["dairy","gluten"],"Cream sauce over roasted butternut squash. Marked g on the current menu — contains gluten."],
 ["Roasted Green Beans","$14",["sesame","allium","nightshade"],"Off the menu. Sesame oil, red bell pepper, white onion."],
 ["Lobster Mac N' Cheese","$26",["shellfish","gluten","dairy","allium"],"Lobster stock, roux, pasta, cheese, panko."],
 ["Forest Mushrooms","$14",["dairy","allium"],"Live enhancement per the trainer manual. Garlic herb butter."],
 ["Jalapeno Potatoes Au Gratin","$15",["dairy","pork","allium","capsaicin","nightshade","egg"],"Bacon is mixed in — it cannot be removed. Mayo in the build is the egg flag. Ask if the cheese sauce starts with flour."],
 ["Creamed Corn","$12",["dairy","allium"],"Cream, dijon, horseradish, dill. GF."],
 ["Brussels Sprouts","$15",["capsaicin","soy","cross-contact"],"Deep fried in the SHARED fryer — cross-contact. Balsamic glaze is the standard finish; if the sriracha hot honey version shows up, that is the capsaicin and soy — ask which is on tonight."],
 ["Creamy Risotto","$15",["dairy","pork","chicken","allium","nightshade"],"Chicken stock and crispy prosciutto — not vegetarian. Risotto is usually finished with wine — ask if alcohol matters to the guest."],
 ["Truffle Fries","$11",["gluten","dairy","cross-contact"],"Lightly breaded, fried in the SHARED fryer — cross-contact."],
 ["Baked Potato","$11",["dairy","nightshade"],"Base is butter + sour cream (GF-marked). The LOADED upgrade adds chives, bacon, cheese — that adds PORK. About +$3 (best guess, verify)."],
 ["Bananas Foster","$12/person",["dairy","alcohol","cinnamon","gluten"],"Tableside, minimum 2 people. The back server runs the show."],
 ["Mo's Cookie","$10",["dairy","egg","gluten"],""],
 ["Celebration Cake","$14",["egg","dairy","gluten"],"Vanilla cake, white chocolate mousse, strawberry drizzle, gummi bears — gelatin, worth flagging for vegetarians."],
 ["The Mo's Sundae","$15",["dairy","egg","gluten","alcohol"],"Cookie dough, ice cream, Hershey's syrup, Meyer's DARK RUM caramel (that's the alcohol), strawberry sauce, whipped cream."],
 ["Celebration drop","comp",["dairy","gluten","egg"],"Free with any celebration — their pick: Celebration Sundae (ice cream, chocolate, caramel, sprinkles — dairy) or comp Mo's Cookie (cookie dough + ice cream + drizzle — dairy, egg, gluten). Flags cover both options."],
 ["NY Style Cheesecake","$10",["dairy","egg","gluten"],""],
 ["Bailey's Creme Brulee","$10",["alcohol","egg","dairy"],""],
 ["Colossal Carrot Cake","$14",["egg","dairy","soy","tree nuts","gluten","pineapple"],""],
 ["Molten Lava Cake","$13",["egg","dairy","soy","alcohol"],"Flourless — genuinely gluten-free (shared kitchen aside) — still has egg, dairy, soy, and the flaming orange liqueur poured over the dome tableside is the alcohol."],
 ["Brown Butter Cake","$14",["egg","dairy","soy","gluten"],""],
 ["Cotton Candy","$12",[],"GF. Flavors run every color of the rainbow and they all taste like sugar — just say 'pick your color.'"],
 ["Pistachio Gelato","varies",["dairy","tree nuts"],""],
 ["Sorbets (off menu)","freezer",[],"Dairy-free — lemon (and maybe pistachio) in the freezer, but off the menu and not really sold."],
 ["Kids 4 oz Filet","$30",["beef","dairy"],"Cooked with butter by default — but the kitchen CAN cook any steak fully butter-free for a dairy allergy, the guest just has to ask."],
 ["Kids Chicken Tenders","$10",["gluten","egg","dairy","cross-contact"],"Breaded and fried in the SHARED fryer. Standard breading assumed — egg flag stays."],
 ["Kids Buttered Noodles","$10",["gluten","dairy","egg"],"Standard pasta assumed — egg flag stays until the kitchen says otherwise."],
 ["Kids Mac N Cheese","$10",["gluten","dairy"],""],
 ["Prime Beef Burger","$23",["beef","gluten","dairy","egg","soy","allium","nightshade","pork"],"Comes with BACON (pork). Bun and condiments drive the rest."],
 ["Chicken Teriyaki","$15",["soy","gluten","sesame","allium"],"Soy and wheat."]
];

/* "peanuts" sits next to "tree nuts" because that is how a guest says it. Peanuts are
   legumes, so the legume tag is botanically right, but nobody announces a legume allergy
   — and with no peanuts chip to tap, the most common severe allergy on the floor came
   back empty. */
const ALLERGEN_LIST = ["allium","gluten","dairy","egg","soy","sesame","peanuts","tree nuts","nightshade","crab","shellfish","fin fish","white fish","legumes","capsaicin","pineapple","alcohol","pork","beef","chicken","MSG","cross-contact","cinnamon"];

const ALLERGEN_MEANING = [
 ["Allium","Onion, garlic, shallot, chive, leek"],
 ["Gluten","Wheat and flour, breading, pasta, croutons, buns, wontons"],
 ["Dairy","Milk, cream, butter, cheese"],
 ["Egg","Mayo, Caesar, hollandaise, bearnaise, breading"],
 ["Tree nuts","Walnuts, pistachios, pesto risks"],
 ["Nightshade","Tomato, peppers, potatoes, paprika and chile"],
 ["Shellfish","Shrimp, scallops, lobster, oysters, mussels, crab"],
 ["Legumes","Beans, peas, peanuts"],
 ["Soy","Soy sauce, ponzu, related sauces"],
 ["Sesame","Sesame seeds and oil"],
 ["Fin fish / white fish","Salmon, tuna, seabass / toothfish"],
 ["Alcohol","Wine, brandy, sherry, beer, liquor reductions"],
 ["Other test terms","Crab, pineapple, capsaicin, MSG, pork, beef"]
];

const PROTOCOL = [
 "Ask what kind of allergy it is.",
 "Ring the allergy in Toast.",
 "Tell your back server, expo, the chef, and a manager."
];

const DIET = [
 ["Gluten — high risk","Goat cheese spread, crab cake, calamari, prime meatballs, wagyu tacos, roasted tower pasta, iced tower wonton and brioche, lobster bisque, French onion crouton, house and Caesar croutons, chicken parmesan, primavera, short rib pasta, lobster mac, truffle fries, kids pasta/tenders/burger, lounge sliders/egg rolls/chicken parm/tuna poke wontons, most cakes, cookies, and cheesecake. Shared fryer. NO gluten-free bread or crackers in house. LEGEND CHANGE: the current printed menu marks gluten-CONTAINING items with a small g — older menus marked GF instead, so never mix the two up."],
 ["Halal","Filet-family cuts and chicken are halal: filet mignon, filet duo/end cuts, FarBuckle filet, Australian Wagyu filet, Japanese A5. Do not promise non-filet steaks as halal without manager confirmation. Watch bacon and prosciutto sides."],
 ["Vegetarian","Primavera Pasta is the main vegetarian-style entree. Risotto is NOT vegetarian — chicken stock and crispy prosciutto. Baked potato, cheddar mashed, asparagus, cauliflower, creamed corn and spinach can often be adjusted, but verify butter, stock, and bacon."],
 ["Vegan","Very limited. A custom salad or vegetable with oil and vinegar only, after chef confirmation. Butter, cheese, honey, stock, and fryer contact are everywhere."],
 ["Seed-oil-free","Steaks and chicken are seed-oil-free. Mo's cooks with beef tallow, olive oil, avocado oil, and butter. The shared FRYER runs avocado oil — not tallow — so fried items stay vegetarian on the oil itself. Cross-contact flags still apply."]
];

/* ============ SPECIALS, SOUP OF THE DAY, OFF-MENU — living lists. Updates come through Claude. ============ */
/* Current 8/4/26: only these four cut specials are running. */
/* Specials that only run on ONE day. 0=Sun … 6=Sat. Anything listed here shows under
   "running right now" only on its day and drops to "not running right now" the rest of
   the week, so nobody pitches a Sunday cut on a Thursday. Spinalis is Sunday-only and
   Ladies Night is Thursday-only. */
/* Day gating. A number means "only on that weekday". A negative number means
   A string like "!0" means "every day EXCEPT that weekday" — the Spinalis runs all
   week at $14/oz and
   drops to $10/oz on Sundays, so the two entries must never show together. */
const SPECIAL_DAYS={
 "Spinalis / Ribeye Cap":"!0",
 "Spinalis Sunday":0,
 "Tomahawk Tuesday":2,
 "Ladies Night — every Thursday":4
};
/* ============ DEVOUR INDY SUMMERFEST — the prix-fixe, Aug 24 – Sep 6 ============
   A limited-time three-course menu with Prime 47 Carmel. Transcribed from the posted
   Devour menu. start/end are M/D; the app shows it only inside that window (plus a week of
   lead time to study) and drops it on its own afterward. NOTE: several enhancement prices
   here are DEVOUR-EVENT prices and differ from the a-la-carte enhancements (Scallops $24
   vs $14, Lobster Mac $10 vs $26) — pitch the Devour numbers during the event. ============ */
const DEVOUR = {
 year: 2026, start: "8/24", end: "9/6",
 title: "DEVOUR Indy Summerfest",
 window: "August 24 \u2013 September 6",
 img: "__DEVOURIMG__",
 blurb: "Our three-course prix-fixe with Prime 47 Carmel, part of DEVOUR Indy Summerfest. Starts at $45 per person \u2014 tax and gratuity NOT included. The entree they pick sets the per-person price.",
 /* Plain-English "what is this deal" — the version to actually say to a guest or a new hire. */
 plain: [
  "DEVOUR Indy is a citywide restaurant-week deal. Ours runs Aug 24 \u2013 Sep 6 with Prime 47 Carmel.",
  "It is a SET three-course menu: they choose a soup or salad, an entree, one accessory (side), and a dessert.",
  "The price per person is whatever ENTREE they pick \u2014 from $45 (Vegan Stuffed Tomatoes) up to $65 (6 oz Spinalis). Tax and gratuity are on top.",
  "Enhancements (lobster tail, scallops, filet upgrade, etc.) are add-ons ON TOP of the per-person price.",
  "Nearly everything is gluten-free; there is a vegan entree and a GF/vegan sorbet, so a mixed-needs table is easy. The Devour builds drop the two gluten sources the a-la-carte plates have — the house salad comes without croutons, and the seabass without the fried Brussels sprouts — so the Devour menu is gluten-free."
 ],
 /* The upsell blueprint — how we actually maximize a Devour check, step by step. */
 blueprint: [
  ["Frame the value first", "Lead with what they GET: \"It is a full three-course experience \u2014 soup or salad, your entree, a side, and dessert \u2014 starting at $45.\" Let them feel the deal before you trade them up."],
  ["Steer the entree up \u2014 it IS the check", "The per-person price is the entree. Guide to the 6 oz Spinalis ($65) and the Filet ($55): \"If you are doing Devour, the Spinalis is the one people come back for.\" Same menu, $20 more a head."],
  ["Always plant an enhancement \u2014 this is the money", "Right after they pick the entree: \"Want to make it an occasion \u2014 add a lobster tail or a couple of scallops?\" Lead with the Lobster Tail ($50), then Scallops ($24), the 10 oz filet upgrade ($22), Crab Oscar ($14), Lobster Mac ($10). One add-on a head can beat the base price."],
  ["Sell the wine \u2014 Devour tables are celebrating", "A prix-fixe crowd came out to spend. Pair a bottle to the table\u2019s entrees; it is the fastest lift to the check and your tip."],
  ["Set the number up front", "Say tax and gratuity are not in the per-person price, so the check lands clean and there is no friction at the end."],
  ["Own the dietary table", "Nearly everything is GF, and the Vegan Stuffed Tomatoes plus the sorbet cover vegan \u2014 so a mixed-needs group books without hesitation."],
  ["Create urgency", "\"We are only doing Devour through September 6.\" A limited window is a reason to come THIS week and to bring people."]
 ],
 mathLine: "Base Devour is $45. A Spinalis Devour with a lobster tail is $65 + $50 = $115 a head before wine \u2014 steering up plus one enhancement more than doubles the per-person check.",
 courses: [
  ["Soup or Salad \u2014 choose one", [
   ["House Salad", "GF", "Ranch or House Italian"],
   ["Watermelon Salad", "GF", "Feta, cucumbers, mint"]
  ]],
  ["Entree \u2014 choose one (sets the per-person price)", [
   ["6 oz Spinalis", "$65 / person \u00b7 GF", "The top check \u2014 steer here."],
   ["Filet Mignon", "$55 / person \u00b7 GF", "The classic upsell from the $45 floor."],
   ["Miso Glazed Seabass", "$50 / person \u00b7 GF", "Coconut risotto \u2014 no fried Brussels sprouts, so this Devour build is gluten-free."],
   ["Chicken Alfredo Pasta", "$47 / person", "Grilled chicken, creamy Alfredo."],
   ["Chicken Parmesan", "$47 / person", "Fried chicken breast, linguine, tomato diavolo, melted cheese pour-over."],
   ["Vegan Stuffed Tomatoes", "$45 / person \u00b7 GF \u00b7 vegan", "The vegan option and the $45 floor."]
  ]],
  ["Accessory \u2014 choose one \u00b7 ALL GF", [
   ["Creamed Corn", "", ""], ["Roasted Mushrooms", "", ""],
   ["Green Beans", "", ""], ["Cheddar Mashed Potatoes", "", ""]
  ]],
  ["Dessert \u2014 choose one", [
   ["Strawberry Cheesecake", "", "Whipped cream."],
   ["Chocolate Brownie", "", "Caramel sauce & whipped cream."]
  ]]
 ],
 dessertNote: "GF & vegan sorbet available on request.",
 enhancements: [
  ["Lobster Tail", "$50"], ["(2) Scallops", "$24"], ["Upgrade filet to 10 oz", "$22"],
  ["Crab Oscar", "$14"], ["Lobster Mac N Cheese", "$10"], ["Brandy Peppercorn", "$6"]
 ]
};

const SPECIALS_ON=[
 ["Mo's Tomahawk","$150","32 oz wagyu tomahawk — ribeye on the whole rib bone — cut tableside by a manager. $150 any night on its own; on Tuesdays it is Tomahawk Tuesday (dinner for two, same $150). The bone lets marrow render during cooking, and the heavy marbling makes it the richest cut after Japanese A5. Wagyu rule: serve rare to med-rare — nudge, don't argue.","Manager cut"],
 ["Denver Cut","$58","Off the printed menu. It only runs some nights. A chuck cut — prime, fattier and heartier through the belly, with less marbling than the strip. Serve it rare, medium-rare or medium; past that it turns gamey.","Off menu"],
 ["48 oz USDA Choice Porterhouse","$180 when it runs","NOT wagyu — USDA Choice. 48 oz total: roughly a 22 oz NY strip, a 12 oz filet, and about a 10 oz bone — it varies a little with the cut. A manager slices it tableside off the board. The pitch: two people split it for a high-class manager-cut steak experience at a serious value — and there's no split-plate charge.","Manager cut"],
 ["MS10 Diamonte Ribeye","$167","Off the printed menu. Ask a manager for the ounces, the grade and the plate before you pitch it.","Off menu"],
 ["Spinalis / Ribeye Cap","$14/oz","Minimum 6 oz. The cap of the ribeye — it rivals filet tenderness while keeping ribeye richness. It is not quite as tender as a filet, so never say it is. A manager cuts it tableside.","Manager cut"],
 ["Spinalis Sunday","$10/oz every Sunday","The same ribeye cap, four dollars an ounce cheaper, one day a week. Minimum 6 oz. It is on the restaurant's own weekly-features page — the easiest upsell we have on a Sunday.","weekly feature"],
 ["45-Day 22 oz Dry-Aged Bone-In Ribeye","$110","Menu item of the week. Forty-five days of cold, moving air pulls the moisture out and concentrates the beef, while the meat's own enzymes break proteins down into amino acids and soften the connective tissue. That is where the deep, nutty, brown-butter richness comes from — savory and profound rather than just beefy, with the bone adding even more depth.",""],
 ["Tomahawk Tuesday","$150 dinner for two","Every Tuesday: the 32 oz Mo's Tomahawk for two with two soups or salads, one side to share, and our signature Brown Butter Cake — $150. Any other night the same 32 oz tomahawk is $150 on its own, with no sides or cake. Mo's is seed-oil free — cooked with 100% beef tallow and grass-fed butter.","weekly feature"],
 ["Ladies Night — every Thursday","$10 martinis + \u00bd-off apps","Ladies get $10 martinis and half-price appetizers in the lounge, every Thursday night.","weekly feature"],
 ["DEVOUR Indy — 3-course prix-fixe","Aug 24 – Sep 6 · from $45/pp","Menu picture, the deal in plain terms, and the upsell blueprint are in the Devour section at the top of this tab — and you can open the picture from Events too. Per-person price is the entrée — steer to Spinalis $65 / Filet $55, and always add an enhancement.","Limited time"],
];
/* Rotating entree specials seen before — ask a manager if one is running tonight. */
const SPECIALS_ROTATION=[
 ["Bourbon-Glazed Salmon","$45","Buffalo Trace bourbon glaze, with gb and truffle cauliflower."],
 ["Cajun Butter Salmon","$45","Squash, zucchini and shallots in cajun butter."]
];
const SPECIALS_PAST=[
 ["Filet Duo","$47","Off the current menu. Two 3 oz medallions, one Crab Oscar and one horseradish bleu cheese crust.","off the current menu"],
 ["Steak 47 (as an entree)","$58","Off the current menu — pitch the Steak 47 TOPPING at $25 instead. Any filet goes 47 style for its price plus $25.","off the current menu"],
 ["Sorbets — lemon and raspberry","in the freezer","Dairy-free, and they have lived in the freezer for a long time. Archived — ask before promising one.","off the current menu"],
 ["Pistachio Gelato","in the freezer","Dairy and tree nuts. Archived — ask before promising one.","off the current menu"],
 ["Short Rib Pasta","$52","Prime short rib braised 12 hours in veal demi-glace, pressed clean, and laid over orecchiette in a light vermouth cream — shallot, fennel, garlic, thyme.","off the current menu"],
 ["Stuffed Chicken Breast","$38","Stuffed with cream cheese, goat cheese, Parmesan, and white cheddar under a creamy thyme-rosemary herb sauce.","off the current menu"],
 ["Ahi Tuna & Wagyu Beef","$68","4 oz Hawaiian ahi crusted in black and white sesame with hoisin glaze, plus a 4 oz Australian wagyu filet, sliced. Eight ounces of surf and turf on one plate.","off the current menu"],
 ["Australian Wagyu Porterhouse (old name)","now the USDA Choice Porterhouse","For a while the 48 oz porterhouse was called an Australian Wagyu Porterhouse. Same cut, right name now: USDA CHOICE, $180 — roughly a 22 oz NY strip, a 12 oz filet, and about a 10 oz bone, built for two to split.","renamed"],
 ["Heart of Ribeye Skewers","$45","Bourbon glaze mixed with onions and peppers. One of the most underrated things we ever ran.","not running"],
 ["Flank Steak with Chimichurri","was ~$35","Ran earlier this summer. Not on the current list.","not running"],
 ["14 oz Bone-In Filet","past special","Bone marrow add-on was +$25; sometimes came with roasted red potatoes.","not running"],
 ["Chicken Marsala","$35 when it ran","White cheddar mash and asparagus with an au jus gravy over the top of all of it. Off the rotation for now — it may well come back.","archive"],
 ["Buffalo Trace Dinner","past event","Five-course bourbon dinner with Buffalo Trace: salmon cucumber canape, strawberry salad, BT-glazed chicken with truffled cauliflower, eye of ribeye with marsala mash, berry verrine — with tastings of Weller Special Reserve, Eagle Rare 10, EH Taylor Small Batch, and Blanton's. Proof we run bourbon dinners.","archive"],
 ["Seared Blackened Ahi Tuna (appetizer)","$26","Replaced by Crispy Ahi Tuna Bites on the current menu — menu test Q2 changed with it.","ended 7/3/26"],
 ["Seared Blackened Scallops (starter)","$26","Two cajun-seared U10 scallops over creamed corn with white truffle oil. Gone from the current menu.","archive"],
 ["Roasted Green Beans (side)","$14","Green beans with red bell pepper and onion in sesame oil, oven roasted. Gone from the current menu.","archive"],
];
const SOUPS_STANDING=[
 ["How soups run","one per day","One soup of the day per shift, trading daily — and it comes COMPLIMENTARY with entrees. Guests can upcharge $4 to lobster bisque or baked French onion. Bisque is on every day. Most soups get a parsley garnish. Chili is off the menu right now and floats back in as a SOTD or bonus soup."],
 ["Soups seen in the rotation","varies","Jalapeño beer cheese, tomato basil bisque, buffalo chicken, loaded baked potato, cream of mushroom, cream of broccoli, potato leek, roasted poblano, corn chowder — all of these have run as the soup of the day before."],
 ["Baked French Onion","$13","Vidalia onions caramelized with butter, red wine deglaze, beef bone stock with mirepoix 48-72 hours. Brown crock, herb crouton, provolone, broiled."],
 ["Lobster Bisque","$11","Lobster stock, roux, white wine, sherry vinegar. Runs every day."],
 ["Prime Beef Chili","OFF the menu","Pulled from the printed menu for now. Comes back sometimes as the soup of the day or a bonus $4 soup — probably returns for winter."]
];
/* soup-of-the-day archive: [logged, name, what is in it, notes] — every soup stays here forever */
const SOTD=[
 ["Chicken Tortilla","Chicken tortilla soup with crispy tortilla strips dropped in right before it goes out.","nightshade + capsaicin + gluten (strips) — VERIFY rest"],
 ["Chicken Pot Pie Soup","Creamy chicken pot pie in soup form. VERIFY full build with the kitchen.","VERIFY allergens"],
 ["Butternut Squash Soup","Smooth, slightly sweet butternut squash soup. VERIFY full build and garnish with the kitchen.","VERIFY allergens"],
 ["Chicken Noodle","Classic chicken noodle. VERIFY build.","gluten (noodles) — VERIFY rest"],
 ["Clam Chowder","Clam chowder. VERIFY build.","shellfish + dairy — VERIFY rest"],
 ["Pasta e Fagioli","Beef, noodles, celery, carrot — Italian bean-and-pasta soup. House just calls it 'fagioli.'","gluten + beef — VERIFY rest"],
 ["Italian Wedding","Cream, sausage, and noodles. Very good — an easy sell.","gluten + dairy + pork — VERIFY rest"],
 ["Chicken Gnocchi","Creamy chicken with gnocchi — dumpling-style potato pasta.","gluten + dairy — VERIFY rest"],
 ["Roasted Poblano","Roasted poblano pepper soup, served with croutons.","nightshade + gluten (croutons) — VERIFY rest"],
 ["Prime Beef Chili (as SOTD)","The standing chili sometimes runs as the soup of the day.","beef + nightshade + alcohol (beer deglaze)"],
 ["Jalapeño Beer Cheese","Beer cheese soup with jalapeño.","dairy + alcohol + gluten (beer) + nightshade — VERIFY rest"],
 ["Tomato Basil Bisque","Creamy tomato bisque finished with basil.","dairy + nightshade — VERIFY rest"],
 ["Buffalo Chicken","Creamy buffalo chicken.","dairy + chicken + capsaicin — VERIFY rest"],
 ["Loaded Baked Potato","Potato soup loaded the way the potato is — cheese, bacon, chives.","dairy + pork — VERIFY rest"],
 ["Cream of Mushroom","Creamy mushroom soup.","dairy — VERIFY rest"],
 ["Cream of Broccoli","Creamy broccoli soup.","dairy — VERIFY rest"],
 ["Cheddar Broccoli","Broccoli and cheddar.","dairy — VERIFY rest"],
 ["Potato Leek","Potato and leek, creamy.","dairy + allium — VERIFY rest"],
 ["Corn Chowder","Sweet corn chowder.","dairy — VERIFY rest"]
];
const OFFMENU=[
 ["This week's off-menu cuts","see Specials","The 48 oz Porterhouse $180 and the MS10 Diamonte Ribeye $167. Their cards sit with the specials above. The PD (15 oz hand-cut filet, $115) lives on the printed menu now."]
];
