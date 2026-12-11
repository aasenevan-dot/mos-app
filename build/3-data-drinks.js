
/* ============ COCKTAILS ============ */
const COCKTAILS = [
 {n:"The Rockefeller",p:"$18",grp:"specialty",base:"Bourbon",
 build:"Chai tea infused Four Roses Single Barrel, sweet vermouth, chai simple syrup, a dash of cream, Angostura bitters and chai bitters, finished with a dusting of allspice.",
 glass:"Coupe glass",garnish:"Charred cinnamon stick",
 desc:"Chai infused Four Roses Single Barrel with sweet vermouth and chai, softened with a dash of cream and finished with allspice.",note:"Dairy: a dash of cream.",
 profile:"Rich and spirit forward. Warm chai spice over bourbon, deepened by sweet vermouth, rounded by a touch of cream, with allspice on the nose. Medium sweet, made for slow sipping.",
 suits:"The bourbon or Manhattan drinker who wants something warm and cozy on a cold night.",
 pair:[["Delmonico Ribeye", "Warm spice and a touch of cream stand up to our most marbled cut."], ["Colossal Carrot Cake", "Chai and allspice next to cream cheese icing is a natural winter finish."]]},
 {n:"White Christmas Cosmo",p:"$15",grp:"specialty",base:"Vodka",
 build:"Vanilla vodka, triple sec, white cranberry juice and lime juice, finished with a drip of rosemary infused oil.",
 glass:"Martini glass",garnish:"Dried lime",
 desc:"Vanilla vodka with triple sec, white cranberry and lime, finished with a drip of rosemary infused oil.",
 profile:"Bright and crisp. Tart white cranberry and fresh lime over soft vanilla, with an herbal lift from the rosemary oil. Light, and more tart than sweet.",
 suits:"The cosmo or martini guest who wants something festive, light and not too sweet.",
 pair:[["Shrimp Cocktail", "Lime and tart cranberry stay clean next to chilled shrimp and a fiery cocktail sauce."], ["Goat Cheese Spread", "The rosemary oil echoes the rosemary whipped into the spread."]]},
 {n:"The Nutcracker Gimlet",p:"$19",grp:"specialty",base:"Gin",
 build:"Hendricks gin, pistachio syrup, lime juice, orange juice and Frangelico.",
 glass:"Coupe glass with a half rim of crushed pistachio",garnish:"Crushed pistachio rim (half)",
 desc:"Hendricks gin with pistachio, lime, orange and Frangelico, served with a half rim of crushed pistachio.",note:"Tree nuts: pistachio syrup, the pistachio rim and Frangelico (hazelnut).",
 profile:"Nutty and citrusy. Hendricks botanicals with pistachio and hazelnut, brightened by lime and orange. Light to medium body, balanced between sweet and tart.",
 suits:"The gin drinker, or the guest who wants something they have never had. Never a tree nut allergy.",
 pair:[["Goat Cheese Spread", "The pistachios on the spread meet the pistachio rim on the glass."], ["Chilean Sea Bass", "Lime and orange cut through the rich, buttery fish and its lemon caper sauce."]]},
 {n:"Little Saint Spritz",p:"$15",grp:"specialty",base:"Green apple liqueur / prosecco",
 build:"Green apple liqueur, lime juice, cane syrup and cranberry bitters, topped with prosecco.",
 glass:"Wine glass over ice",garnish:"Lime and cherry",
 desc:"Green apple liqueur with lime and cranberry bitters, lifted with prosecco and served over ice.",note:"Prosecco is wine, so it carries sulfites.",
 profile:"Light, crisp and sparkling. Green apple and lime with a tart cranberry edge, opened up by prosecco. Lightly sweet, an aperitif to start the night.",
 suits:"The guest who wants something light and bubbly to start, the prosecco and spritz crowd.",
 pair:[["Seasonal Oysters", "Bubbles, green apple and lime are a clean match for a briny oyster."], ["Roasted Pear Salad", "Apple and cranberry sit right beside the roasted pear and dried cherries."]]},
 {n:"Yule Mule",p:"$13",grp:"specialty",base:"Vodka",
 build:"Tito's, Pama liqueur, Grand Marnier and lemon, topped with ginger beer.",
 glass:"Specialty mule mug",garnish:"Dried orange",
 desc:"Tito's with Pama pomegranate liqueur, Grand Marnier and lemon, topped with ginger beer in our specialty mule mug.",
 profile:"Bright and lively. Pomegranate and orange from the Pama and Grand Marnier, fresh lemon, and the spicy fizz of ginger beer. Light, fruity and medium sweet.",
 suits:"The Moscow mule or vodka soda guest, and anyone who wants easy, fruity and fizzy.",
 pair:[["Crispy Ahi Tuna Bites", "Ginger beer and citrus play off the ponzu and jalapeno."], ["Calamari", "A fizzy, citrusy mule keeps a fried starter feeling light."]]},
 {n:"Evening Ember",p:"$18",grp:"specialty",base:"Añejo tequila",
 build:"Don Fulano Añejo, dark crème de cacao, Ancho Reyes, Aztec chocolate bitters and Angostura bitters.",
 glass:"Rocks glass over a large cube",garnish:"Orange peel",
 desc:"Don Fulano Añejo with dark crème de cacao, Ancho Reyes and chocolate bitters, served over a large cube.",note:"Chile: Ancho Reyes is an ancho chile liqueur. Cacao from the crème de cacao and chocolate bitters.",
 profile:"Dark, rich and slow. Aged tequila with cacao, a gentle chile warmth from the Ancho Reyes and layered bitters. Spirit forward and only lightly sweet, built to sip.",
 suits:"The tequila sipper, the old fashioned drinker, or a guest who wants something rich to end the night.",
 pair:[["Filet Mignon", "A slow, spirit forward sipper beside a clean, tender filet."], ["Molten Lava Cake", "Cacao and chocolate bitters next to a chocolate dome is chocolate on chocolate."]]},
 {n:"Snowed In",p:"$16",grp:"specialty",base:"Blanco tequila",
 build:"LALO Blanco tequila, Luxardo liqueur, sweet and sour and fresh mint.",
 glass:"Coupe glass",garnish:"A dropped cherry and cherry juice",
 desc:"LALO Blanco with Luxardo, sweet and sour and fresh mint, finished with a dropped cherry.",note:"Mint and cherry. The sheet just says Luxardo liqueur, so confirm which one with the bar before you name it.",
 profile:"Bright and cool. Blanco tequila with cherry from the Luxardo, sweet and sour, and fresh mint. Light, sweet tart and refreshing.",
 suits:"The margarita guest who wants a winter twist, bright and fruity.",
 pair:[["Wagyu Tacos", "Cherry and mint brighten rich seared wagyu and chimichurri."], ["Crab Cake", "Sweet, sour and mint stay light beside sweet lump crab."]]},
 {n:"Mo's Bloody Mary Martini",p:"$18",grp:"signature",base:"Vodka",
 build:"Jalapeño-infused Tito's, pinch of sea salt, lime, olive juice, muddled cherry tomatoes, topped with fresh cracked pepper & basil oil.",
 glass:"Martini glass, celery-salt half rim — poured by bar",garnish:"Regular olive & cherry-tomato pick",
 desc:"A savory, spicy martini take on a bloody mary — jalapeño Tito's, olive and muddled cherry tomato.",note:"Add A Caviar Bump for $27.",
 kept:"Guests loved it and called it one of the best cocktails they ever had, so it stayed on when the menu changed. Sell it with that."},

 {n:"Smoked Draft Old Fashioned",p:"$17",grp:"signature",base:"Bourbon",
 build:"Buffalo Trace Bourbon, vanilla & orange bitters, on draft — refreshing with slight bubbles.",
 glass:"Rocks glass, large cube",garnish:"Orange slice and a Luxardo cherry in the glass, not muddled",
 desc:"Vanilla, oak, smoke, citrus.",note:"You add the orange slice and the Luxardo cherry yourself, right in the glass. Never muddle them. Smoked tableside for +$3: bartender builds it and hands everything off at the station — you smoke it under the lid on your tray, then lift the lid at the table for the show."},
 {n:"Mo's Signature OF",p:"$16",grp:"signature",base:"Bourbon",
 build:"Buffalo Trace, Angostura & orange bitters, simple syrup, muddled cherry & orange.",
 glass:"Rocks glass",garnish:"Large cube, cherry and orange",
 desc:"Classic, spirit-forward, orange-spice.",note:""},
 {n:"Mo's Manifest Manhattan",p:"$21",grp:"signature",base:"Rye",
 build:"Angel's Envy Rye, sweet vermouth, Angostura bitters & Luxe cherry juice.",
 glass:"Coupe",garnish:"Two Luxardo cherries",
 desc:"Boozy, cherry, rye spice, polished.",note:""},
 {n:"Mo's Cosmo",p:"$15",grp:"signature",base:"Vodka",
 build:"360 Lemon Vodka, triple sec, sweet and sour, splash of cranberry.",
 glass:"Martini glass",garnish:"Orange twist",
 desc:"Citrus, cranberry, tart-sweet.",note:""},
 {n:"Mo Berry",p:"$15",grp:"signature",base:"Rum",
 build:"Diplomatico Rum, Licor 43, berry puree, lemon and lime juice, topped with a vanilla cold foam.",
 glass:"Martini",garnish:"Vanilla cold foam, crushed vanilla wafer if stocked",
 desc:"Berry, vanilla, creamy dessert-fruit.",note:""},
 {n:"HMFIC",p:"$40",grp:"signature",base:"Rye",
 build:"Basil Hayden Rye, Peychaud's bitters, absinthe rinse, simple.",
 glass:"Rocks glass, large cube",garnish:"Lemon twist",
 desc:"High-end, rye spice, anise, smoke.",note:"Smoked tableside Sazerac. The most expensive cocktail on the list."},
 {n:"Mo's Make-A-Mocktail",p:"$12",grp:"signature",base:"Non-alcoholic",
 build:"Custom mocktail built to the guest's flavor lane.",
 glass:"Guest-dependent",garnish:"Garnish cleanly, match the flavor lane",
 desc:"Non-alcoholic, flexible, guest-led.",note:"Ask the guest which lane: citrus, berry, tropical, herbal."},

 {n:"Espresso Martini",p:"$17",grp:"dessert",base:"Vodka / coffee",
 build:"Coffee, vodka, sweet.",glass:"Martini",garnish:"—",
 desc:"Classic after-dinner coffee cocktail.",note:""},
 {n:"DDB Chocolate Espresso Martini",p:"$17",grp:"dessert",base:"Vodka / coffee",
 build:"Chocolate espresso martini.",glass:"Martini",garnish:"—",
 desc:"DDB stands for Dawn Dee Bar. It is the chocolate version of our espresso martini.",note:""},
];

const COCKTAIL_GRPS = [["all","All drinks"],["specialty","Winter Cocktails"],["signature","Mo's Signatures"],["dessert","Dessert Cocktails"]];

/* Winter cocktails carry three study fields the older cards never had:
   profile = what the guest tastes, suits = the guest it is for,
   pair = suggested food pairings [dish, why], dishes taken from MENU only.
   Pairings are suggestions to sell with, not house policy. */
/* RETIRED_COCKTAILS: drinks that came OFF the menu. To swap the cocktail menu:
   1. delete the old drinks from COCKTAILS and add the new ones,
   2. put the old names here,
   3. point DRINK_PITCH (the recommendation lanes) at the new drinks.
   The greet picks, the book and the slideshow read DRINK_PITCH and COCKTAILS live.
   Any quiz question that still names a retired drink is dropped at load, and qc.py
   fails the build if any shipped text still names one. */
const RETIRED_COCKTAILS = ["Lemon Bay","Cactus Flower","Ruby & Jade","Ruby and Jade",
 "Chilean Sea Breeze","Pittsburghed Peach","Street Treat","Golden Hour","Sweet & Salty",
 "Sweet and Salty","Transfusion","Lychee Icee","Mo's-jito","Sunny Day","Ten Again",
 "Paper Plane","Hugo Empress","Cherry Blossom","Cucumber Kick","Lisa's Delight",
 "Nutty Martinez","Mystery Martini","At The Orchard","Last Summer Sunset",
 "First Fallen Leaf","Newton's Law","Newton’s Law","Forest Blackberry Spritz","Red Rum",
 "The Great Pumpkin","The Herbologist"];

const DRINK_PITCH = [
 ["Light and refreshing","Yule Mule, White Christmas Cosmo"],
 ["Sweet and fruity","Snowed In, Little Saint Spritz, Mo Berry"],
 ["Warm and spiced","The Rockefeller, Evening Ember"],
 ["Nutty","The Nutcracker Gimlet"],
 ["Spicy / savory","Mo's Bloody Mary Martini"],
 ["Whiskey forward","The Rockefeller, Smoked Draft Old Fashioned, Mo's Signature OF"],
 ["Bubbly","Little Saint Spritz"],
 ["Bittersweet / boozy","Evening Ember, Mo's Manifest Manhattan"],
 ["Classic steakhouse","Mo's Signature OF, Smoked Draft Old Fashioned, Mo's Manifest Manhattan"],
 ["Dessert drink","Espresso Martini or DDB Chocolate Espresso Martini"],
 ["Nothing with alcohol","Mo's Make-A-Mocktail ($12) or Bud Zero"]
];

/* ============ SPIRITS ============ */
const SPIRITS = {
 "Bourbon (2 oz unless noted)":[
 ["Angel's Envy","$16","Port-finished bourbon; round, vanilla, dried fruit"],
 ["Angel's Envy Rye","$21","The rye we pour in Mo's Manifest Manhattan"],
 ["Basil Hayden's","$15","Light, easy, softer bourbon"],
 ["Buffalo Trace","$13","Classic house bourbon; caramel, oak, spice"],
 ["Bulleit","$12","High-rye style; spice and orange peel"],
 ["Bulleit Rye","$15","Bulleit's straight rye, spicier and drier"],
 ["Elijah Craig Barrel Proof","$25","Big proof, oak, heat, caramel"],
 ["Elijah Craig Small Batch","$12","Oak, vanilla, balanced"],
 ["Elijah Craig 15","$25","Elijah Craig aged 15 years, deeper oak"],
 ["Elijah Craig 18","$25","Elijah Craig aged 18 years, the oldest Elijah Craig we pour"],
 ["Four Roses Single Barrel","$15","More concentration, spice, fruit"],
 ["Four Roses Small Batch","$12","Soft, balanced, approachable"],
 ["Jefferson's Ocean","$25","Rounded, salted-caramel story"],
 ["Jefferson's Reserve","$19","Smooth, richer oak"],
 ["Jim Beam","$11","Entry bourbon, light oak and vanilla"],
 ["Jim Beam Honey","$11","Jim Beam with honey, sweet and easy"],
 ["Maker's Cask","$15","Printed as Maker's Cask. Bigger, higher proof Maker's. Confirm the bottle with the bar before you describe it."],
 ["Maker's Mark","$12","Wheated, soft, sweet"],
 ["Woodford Reserve","$14","Polished, brown sugar, spice"],
 ["Woodford Reserve Double Oak","$18","Upsell: sweeter oak, vanilla, toasted finish"]],
 "Bardstown & Specialty":[
 ["Origin Series","$15","Entry Bardstown option"],
 ["Silver Oak","$50","Bardstown and Silver Oak collaboration, bourbon finished in Silver Oak Cabernet barrels"],
 ["Prime 47 Blend","$30","Bardstown single barrel picked by OUR people: the Prime 47 Carmel bar manager toured Bardstown, Kentucky, tasted at the source, and bought one exclusive barrel for our restaurants. You are pouring from a barrel our own team chose."]],
 "High-End Whiskey (1 oz unless marked)":[
 ["E.H. Taylor Small Batch","$25","Bottled-in-bond style, spice, caramel"],
 ["E.H. Taylor Straight Rye","$25","E.H. Taylor's bottled in bond rye"],
 ["E.H. Taylor Cured Oak","$25","When available. A limited E.H. Taylor release"],
 ["E.H. Taylor Single Barrel","$75","Collector single barrel, deeper oak"],
 ["E.H. Taylor Barrel Strength","$75","High proof, intense, rare"],
 ["Elmer T. Lee","$30","When available. Soft, collectible, honey and oak"],
 ["Eagle Rare 10","$20","Buffalo Trace's 10 year bourbon"],
 ["Weller Antique 107","$30","When available. Wheated bourbon at 107 proof"],
 ["Weller Full Proof","$30","When available. Wheated bourbon bottled at barrel entry proof"],
 ["Weller Single Barrel","$35","When available. Wheated bourbon from one barrel"],
 ["Weller Special Reserve","$40","When available. Wheated bourbon, softer profile"],
 ["Blanton's","$30","Single barrel, collectible, smooth spice"]],
 "Tennessee, Canadian & Irish":[
 ["Gentleman Jack","$15","Smooth Tennessee whiskey"],
 ["Jack Daniel's","$11","Classic Tennessee whiskey"],
 ["Canadian Club","$9.50","Light Canadian whisky"],
 ["Crown Royal","$11","Smooth Canadian blend"],
 ["Jameson Irish","$11","Irish whiskey, smooth and light"],
 ["Seagram's 7","$9","Light blended whiskey"]],
 "Scotch":[
 ["Aberlour A'bunadh","$26","Sherry cask, rich, powerful"],
 ["Balvenie 12 Doublewood","$21","Honey, vanilla, sherry roundness"],
 ["Dalmore Cigar Malt","$35","Rich, chocolate, orange, cigar-pairing style"],
 ["Dalwhinnie 15","$26","Highland, honey, heather"],
 ["Glenfiddich 12","$15","Light pear, easy single malt"],
 ["Glenfiddich 18","$34","Richer oak, dried fruit"],
 ["Glenfiddich 21","$44","Rum-cask style richness"],
 ["Glenmorangie 12","$19","Soft Highland malt, citrus and vanilla"],
 ["Glenmorangie 14","$21","Richer, port-cask style"],
 ["Lagavulin 16","$22","Islay smoke, peat, savory"],
 ["Laphroaig 10","$22","Big peat, iodine, smoke"],
 ["Macallan 12","$25","Sherry, dried fruit, smooth"],
 ["Oban 14","$25","Coastal Highland, malt, light smoke"],
 ["Chivas Regal 12","$12","Smooth blended Scotch"],
 ["Dewar's White Label","$11","Light blended Scotch"],
 ["Dewar's 18","$20","Richer blended Scotch"],
 ["Johnnie Walker Red","$11","Entry blend, smoke and spice"],
 ["Johnnie Walker Black","$15","More smoke and depth"],
 ["Johnnie Walker Blue","$60","Luxury blend, smooth, polished"]],
 "Cognac":[
 ["Courvoisier VS","$15/oz","Young cognac, fruit and oak"],
 ["Courvoisier VSOP","$15/oz","Smoother cognac"],
 ["Hennessy VS","$15/oz","Classic cognac"],
 ["Hennessy VSOP","$18/oz","Smoother and richer Hennessy"],
 ["Hennessy XO","$40/oz","Deep dried fruit and oak"],
 ["Remy VSOP","$15/oz","Soft cognac, vanilla and fruit"],
 ["Remy XO","$30/oz","Rich XO cognac"],
 ["Louis XIII","$250/oz","Ultra-premium cognac"]],
 "Tequila":[
 ["Straight tequila list","VERIFY","Not captured in the vault photos. Pull the current list from Toast."],
 ["El Charro Reposado","cocktail use","Reposado: light oak, vanilla, cooked agave"],
 ["LALO / El Charro Blanco","cocktail use","Blanco: clean agave, pepper, citrus"]]
};

/* DRINKS_OFF: drinks that are NOT on the current printed menu (12/11 printed menu).
   Kept so a server can answer a guest who remembers one. Never offered: they show only in
   Reference & Archive, the quiz does not ask about them, and qc.py fails if a live list names one.
   The Secret Santa menu is NOT here. It is a live verbal sell in DRINK_NOTES. */
const DRINKS_OFF = {
 cocktails:[
 {n:"Coco Caramel Carajillo",p:"$20",grp:"dessert",base:"Rum / coffee",
 build:"Werther's caramel-infused Hard Truth toasted coconut rum, Licor 43 Vanilla, espresso.",
 glass:"Highball",garnish:"Salted vanilla cold foam, coconut flakes",
 desc:"Caramel, coconut, coffee. Rich after-dinner drink.",note:""},
 {n:"Esso Affo",p:"$18",grp:"dessert",base:"Espresso martini style",
 build:"Espresso martini style with no simple syrup, plus 1 scoop of vanilla ice cream.",
 glass:"Martini glass",garnish:"Coffee sea salt",
 desc:"Affogato meets espresso martini. Coffee, cream, and vanilla. Shaken by the bartender — the FRONT SERVER pours it tableside.",note:""},
 ],
 spirits:{
 "Bardstown & Specialty":[
  ["Discovery Series","$30","Premium Bardstown blend; rich and layered"],
  ["Founders Finish","$35","Finished bourbon; deeper dessert notes"],
  ["\"The Prisoner\"","$40","Wine-finished style; dark fruit and oak"],
  ["Foursquare","$40","Rum crossover; rich, molasses, barrel spice"],
  ["West Virginia Great Barrel","$35","Bardstown collab with the WV Great Barrel Co. cooperage — rye blend finished in infrared-toasted cherry-oak barrels, 110 proof. The cooperage was built to help rebuild Greenbrier County, WV after the 2016 flood. Cherry, vanilla, rye spice."],
  ["Goose Island","$35","Bardstown collab — bourbon finished in Goose Island Bourbon County Stout barrels, the beer that invented bourbon-barrel aging. Chocolate, vanilla, roast."]
 ],
 "High-End Whiskey (1 oz unless marked)":[
  ["Pappy Van Winkle 10","$100/oz","The unicorn shelf — per-ounce pricing"],
  ["Pappy Van Winkle 12","$125/oz","Per-ounce pricing"],
  ["Pappy 13 Rye","$200/oz","Per-ounce pricing"],
  ["Pappy Van Winkle 15","$175/oz","Per-ounce pricing"],
  ["Macallan 25","$150/oz","1 oz pours only"],
  ["Thomas Handy Sazerac","$150","Antique Collection rye"],
  ["Blanton's Gold","$75","Higher-proof Blanton's, richer"],
  ["Blanton's SFTB","$100","Straight from the barrel, high proof"],
  ["Wild Turkey Masters Keep","$80","Premium Turkey, oak and spice"],
  ["Midwinter Night's Dram","$50","Rye, port-finished, baking spice"]
 ],
 "Tennessee, Canadian & Irish":[
  ["George Dickel Rye","$14","Rye spice, dry finish"],
  ["Jack Daniel's Single Barrel","$20","Richer Jack, single barrel"],
  ["Seagram's VO","$10","Canadian blend"]
 ],
 "Scotch":[
  ["Famous Grouse","$10","Entry blended Scotch"],
  ["J & B","$11","Light blend"]
 ]
 }
};

/* ============ BEER ============ */
SPIRITS["On Draft"]=[
 ["Smoked Draft Old Fashioned","$17","Signature — full build up in the cocktail list."]
];

SPIRITS["Cordials on the rail (after-dinner asks)"]=[
 ["A through C","rail","Amaretto, Apple Schnapps, B&B, Baileys, Benedictine, Blue Curacao, Butterscotch Schnapps, Campari, Chambord, Cocoa Dark, Cocoa White, Cointreau, Creme de Banana, Creme de Cassis"],
 ["D through L","rail","Disaronno, Drambuie, Dry Vermouth, Frangelico, Galliano, Guavaberry, Green Creme de Menthe, Kahlua, Licor 43, Limoncello"],
 ["P through W","rail","Pama Pomegranate, Peach Schnapps, Peppermint Schnapps, Razzmatazz, RumChata, Rumple Minze, Sambuca (regular + black), St-Germain, Triple Sec, Vermouth dry + sweet, White Creme de Menthe"]
];

SPIRITS["Coffee, Tea & Water (no booze)"]=[
 ["Hubbard & Cravens Coffee","reg / decaf","Local Indianapolis roaster. Bring a cream and sugar caddy with it."],
 ["Espresso","$8 — best guess","We DO pour straight espresso — no cappuccino. $8 is the working guess; verify the real price in Toast."],
 ["Iced Tea","unsweet","Suncoast iced tea blend. Unsweet by default — sweet tea can be made on request."],
 ["Filtered Water","free","The busser carries it — default for every table."],
 ["Aquafina","bottle","Bottled still water if the guest wants it — price in Toast."],
 ["Sparkling Water","bottle","Bottled sparkling if the guest wants it — price in Toast."]
];

const BEER = [
 ["Bud Zero","0.0%","Non-alcoholic lager","Light malt, no alcohol"],
 ["Bud Light","4.2%","Light lager","Clean, light, easy domestic"],
 ["Michelob Ultra","4.2%","Light lager","Very light, crisp, low-carb style"],
 ["Miller Lite","4.2%","Light lager","Classic light domestic"],
 ["Goose Island 312","4.2%","American wheat ale","Soft wheat, easy, lightly fruity"],
 ["NUTRL Watermelon","4.5%","Vodka seltzer","Light watermelon"],
 ["NUTRL Orange","4.5%","Vodka seltzer","Light orange citrus"],
 ["NUTRL Strawberry","4.5%","Vodka seltzer","Light strawberry"],
 ["NUTRL Pineapple","4.5%","Vodka seltzer","Light pineapple and tropical"],
 ["Corona Extra","4.6%","Mexican lager","Light and crisp, the beer people order with lime"],
 ["Metazoa Nap in the Hammock","~4.8%","Cream ale","Local, smooth, light malt"],
 ["Budweiser","5.0%","American lager","Classic domestic lager"],
 ["Stella Artois","5.0%","Belgian-style lager","Crisp, slightly floral, polished"],
 ["Austin Eastciders Original Dry","5.0%","Dry hard cider","Crisp apple, gluten-free style, dry"],
 ["Centerpoint Blood Orange IPA","5.2%","Local American IPA","Blood orange, Amarillo/Simcoe, intro IPA"],
 ["Metazoa Hoppopotamus IPA","7.0%","Local American IPA","Bigger IPA, hop-forward, bitter"],
 ["Metazoa Puppy Slumber Party","—","Local Metazoa beer","On the menu with no style listed. Ask the bar what it is before you describe it."],
 ["Elysian Space Dust","8.2%","India Pale Ale","Strongest beer on the list; grapefruit, mango, pine"]
];
