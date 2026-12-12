/* ============ FLOOR MAP ============
   Re-plotted 12/6 from the printed host sheet (Evan: "here is the map perfectly").
   Two drawings share one set of table numbers:
   - FLOOR_WHOLE is the whole floor exactly as the sheet draws it: every table where the
     sheet puts it, in the sheet's own shapes, with the walls, booths and the bar. It is the
     "Whole floor" view and the first thing the plan shows.
   - FLOORMAP is the room by room view. Positions follow the sheet. Shapes and seat counts
     follow what Evan dictated, which is more exact than the sheet's icons (the sheet draws
     21 and 24 as diamonds).
     Exceptions Evan called out after the sheet (12/7 to 12/8): the Vault (100) is one room again,
     21 and 24 are round, 22, 23, 31, 32 stand up as tall boxes, and 11 to 14 lie flat as
     wide booths (the sheet stands them up) so the whole floor matches the Main room view.
   Positions are percentages of each room's stage. They are a faithful arrangement, not a
   survey.

   shape: "d" diamond (rotated square) · "b" booth (wide rectangle)
          "bv" booth stood vertically (tall rectangle) · "sq" square table
          "r" round · "bar" bar stool · "banq" banquette
   seats: how many it sits. seat1: where seat 1 sits, as a compass point.
          Seat 1 usually faces the front door; number clockwise from there.
          Tables 11 to 14 are horizontal booths: seat 1 is the bottom right corner (SE).
          New Lounge 101 to 103: seat 1 is the right side (E).
          Booths 41 to 43 and 101 to 103 seat 3: the wall side has no seat 4.
          Lounge rounds 201 to 203 are six tops. Dec 12 (Evan): Smockton 95 and 96 are round six-tops, same spots, seat 1 NE. 403 is round on the sheet.
          Curry 51 to 53 stand up with the wall end at the bottom: two seats on each long side.
          Dec 12 (Evan, final floor B): seat 1 is the top of the right side (NE), the seat that
          used to be called 3, and the order still runs clockwise from it.
          Dec 12: Curry 61, 71 and 81 are horizontal four tops; the old seat 4 is seat 1 (top right, NE), same clockwise order.
          Curry 65 and 84 are five-tops against one back wall booth. `pos` lists their seats in
          clockwise order (NW/NE/SE/SW are the two spots on a long side, E/W an end).
          Main 21 and 24 are round six-tops, 22 and 23 are rectangles seating two per long side, Curry 73 is a round
          six-top, 31 and 32 are square two-tops. `kind` overrides the table's label.
          Dec 8 (Evan): 22, 23, 31 and 32 stand up as vertical boxes on every drawing, the host sheet
          view included. 22 and 23 seat 1 top right (NE), two per side. 31 and 32 are two-tops,
          seat 1 on the right side (E), seat 2 on the left. 32 pushes onto 23 and 31 onto 22,
          so each pair is the same size box, lined up, chairs on the same sides.
          Smockton 91 is an eight top; 91B is a two top with seat 1 on the right (E).
          Dec 8 (Evan): 93B gets a seat 1 and seat 2. Seat 1 on the right (E) like 91B, seat 2 on the left.
          The Vault (100) is one private room, a 15 seat horseshoe, seat 1 bottom right, door side empty.
          405 is a two top pushed into the corner: seat 1 the open right side, seat 2 the open bottom.
   ============ */
const FLOORMAP = [
 {room:"Main", sub:"the main dining room and the Vault", tables:[
   {t:"43", x:41, y:12, shape:"b", seats:3, seat1:"W"},
   {t:"42", x:61, y:12, shape:"b", seats:3, seat1:"W"},
   {t:"41", x:80, y:12, shape:"b", seats:3, seat1:"W"},
   {t:"100", lbl:"Vault", x:13.5, y:44, shape:"vault", seats:15, seat1:"SE",
    note:"The private room. Seats horseshoe clockwise from seat 1 at the bottom right — the entrance side is a door, so nobody sits there."},
   {t:"32", x:55, y:37, shape:"bv", kind:"Two-top", seats:2, seat1:"E"},
   {t:"31", x:72, y:37, shape:"bv", kind:"Two-top", seats:2, seat1:"E"},
   {t:"24", x:39, y:49, shape:"r", seats:6, seat1:"NE"},
   {t:"21", x:89, y:49, shape:"r", seats:6, seat1:"NE"},
   {t:"23", x:55, y:58, shape:"bv", kind:"Four-top", seats:4, seat1:"NE"},
   {t:"22", x:72, y:58, shape:"bv", kind:"Four-top", seats:4, seat1:"NE"},
   {t:"14", x:37, y:87, shape:"b", seats:4, seat1:"SE"},
   {t:"13", x:52, y:87, shape:"b", seats:4, seat1:"SE"},
   {t:"12", x:72, y:87, shape:"b", seats:4, seat1:"SE"},
   {t:"11", x:87, y:87, shape:"b", seats:4, seat1:"SE"}
 ]},
 {room:"Bar / Lounge", sub:"the lounge, the bar top and the New Lounge", tables:[
   {t:"405", x:25, y:9, shape:"sq", seats:2, seat1:"E", pos:["E","S"], corner:"NW",
    note:"Two top, usually pushed into the corner. The two wall sides have no seat."},
   {t:"401", x:86, y:14, shape:"d", seats:4, seat1:"NE"},
   {t:"404", x:25, y:28, shape:"d", seats:4, seat1:"NE"},
   {t:"403", x:47, y:28, shape:"r", seats:4, seat1:"NE"},
   {t:"402", x:68, y:28, shape:"d", seats:4, seat1:"NE"},
   {t:"B1", x:10, y:44, shape:"bar", seats:1},{t:"B2", x:16.7, y:44, shape:"bar", seats:1},{t:"B3", x:22.9, y:44, shape:"bar", seats:1},{t:"B4", x:29.2, y:44, shape:"bar", seats:1},
   {t:"B5", x:35.4, y:44, shape:"bar", seats:1},{t:"B6", x:41.9, y:44, shape:"bar", seats:1},{t:"B7", x:48.2, y:44, shape:"bar", seats:1},{t:"B8", x:54.4, y:44, shape:"bar", seats:1},
   {t:"B9", x:60.9, y:44, shape:"bar", seats:1},{t:"B10", x:67.1, y:44, shape:"bar", seats:1},{t:"B11", x:73.4, y:44, shape:"bar", seats:1},
   {t:"B12", x:84, y:50, shape:"bar", seats:1},{t:"B13", x:84, y:56, shape:"bar", seats:1},
   {t:"B14", x:84, y:62, shape:"bar", seats:1},
   {t:"203", x:13, y:71, shape:"r", seats:6, seat1:"NE"},
   {t:"202", x:38, y:71, shape:"r", seats:6, seat1:"NE"},
   {t:"201", x:59, y:71, shape:"r", seats:6, seat1:"NE"},
   {t:"103", x:16, y:88, shape:"b", seats:3, seat1:"E"},
   {t:"102", x:40, y:88, shape:"b", seats:3, seat1:"E"},
   {t:"101", x:62, y:88, shape:"b", seats:3, seat1:"E"}
 ]},
 {room:"The Curry", sub:"semi-private — 72 seated, 125 cocktail", tables:[
   {t:"65", x:50, y:10, shape:"b", seats:5, seat1:"W", pos:["W","NW","NE","SE","SW"],
    note:"Five-top. Seat 1 is the left end, 2 and 3 are on the booth along the back wall, 4 and 5 face them. Nobody sits at the right end."},
   {t:"84", x:71, y:10, shape:"b", seats:5, seat1:"NW", pos:["NW","NE","E","SE","SW"],
    note:"Five-top. Seats 1 and 2 are on the booth along the back wall, 3 is the booth seat on the right end, 4 and 5 face the wall."},
   {t:"74", x:63, y:28, shape:"d", seats:4, seat1:"NE"},
   {t:"83", x:86, y:32, shape:"sq", seats:2, seat1:"N"},
   {t:"64", x:41, y:35, shape:"d", seats:4, seat1:"NE"},
   {t:"53", x:14, y:36, shape:"bv", seats:4, seat1:"NE"},
   {t:"73", x:66, y:46, shape:"r", seats:6, seat1:"NE"},
   {t:"52", x:14, y:52, shape:"bv", seats:4, seat1:"NE"},
   {t:"63", x:41, y:52, shape:"d", seats:4, seat1:"NE"},
   {t:"72", x:67, y:63, shape:"d", seats:4, seat1:"NE"},
   {t:"51", x:14, y:68, shape:"bv", seats:4, seat1:"NE"},
   {t:"82", x:86, y:68, shape:"sq", seats:2, seat1:"N"},
   {t:"62", x:41, y:71, shape:"d", seats:4, seat1:"NE"},
   {t:"61", x:33, y:88, shape:"b", seats:4, seat1:"NE"},
   {t:"71", x:54, y:88, shape:"b", seats:4, seat1:"NE"},
   {t:"81", x:76, y:88, shape:"b", seats:4, seat1:"NE"}
 ]},
 {room:"Smockton", sub:"the big private room — 70 seated, 125 cocktail", tables:[
   {t:"96", x:16, y:24, shape:"r", seats:6, seat1:"NE"},
   {t:"97", x:33, y:24, shape:"d", seats:4, seat1:"NE"},
   {t:"98", x:51, y:24, shape:"d", seats:4, seat1:"NE"},
   {t:"99", x:71, y:24, shape:"d", seats:4, seat1:"NE"},
   {t:"91", x:87, y:48, shape:"banq", seats:8, seat1:"N"},
   {t:"95", x:16, y:51, shape:"r", seats:6, seat1:"NE"},
   {t:"94", x:32, y:51, shape:"d", seats:4, seat1:"NE"},
   {t:"93", x:51, y:51, shape:"d", seats:4, seat1:"NE"},
   {t:"92", x:69, y:51, shape:"d", seats:4, seat1:"NE"},
   {t:"91B", x:26, y:81, shape:"sq", seats:2, seat1:"E"},
   {t:"93B", x:56, y:84, shape:"sq", seats:2, seat1:"E"}
 ]},
];

/* THE WHOLE FLOOR, drawn like the printed host sheet. Every number is in the sheet's own
   frame, 945 wide by 1135 tall (the photo, cropped to the plan), so a new sheet can be
   re-plotted straight off a photo.
   tables: [table, centre x, centre y, shape, width, height, tilt in degrees]
           shape is the sheet's icon: d diamond, r round, sq square or rectangle, bar stool.
   art:    [kind, left, top, width, height]. wall = a drawn line, booth = a booth seat,
           counter = the bar, part = a partition, band = the booth line along Main,
           arcR / arcT = the curved booths around 91 and around 65 and 84.
   labels: [room name, centre x, centre y]. The sheet itself has no room names. */
const FLOOR_WHOLE = {w:945, h:1135,
 tables:[
  ["96",276,52,"r",44,44],["97",348,49,"d",42,42],["98",428,48,"d",42,42],["99",515,48,"d",42,42],
  ["95",276,120,"r",44,44],["94",346,120,"d",42,42],["93",428,120,"d",42,42],["92",505,120,"d",42,42],
  ["91",580,112,"sq",40,72],["91B",318,196,"sq",30,30],["93B",447,203,"sq",30,30],["405",280,248,"sq",30,30],
  ["401",591,297,"d",42,42],["404",285,353,"d",42,42],["403",392,353,"r",44,44],["402",497,353,"d",42,42],
  ["B1",217,446,"bar",27,27],["B2",249,446,"bar",27,27],["B3",279,446,"bar",27,27],["B4",309,446,"bar",27,27],
  ["B5",339,446,"bar",27,27],["B6",370,446,"bar",27,27],["B7",400,446,"bar",27,27],["B8",430,446,"bar",27,27],
  ["B9",461,446,"bar",27,27],["B10",491,446,"bar",27,27],["B11",521,446,"bar",27,27],["B12",570,488,"bar",27,27],
  ["B13",570,522,"bar",27,27],["B14",570,558,"bar",27,27],["203",230,618,"r",40,40],["202",350,618,"r",40,40],
  ["201",452,618,"r",40,40],["103",243,718,"sq",38,38],["102",363,725,"sq",38,38],["101",467,725,"sq",38,38],
  ["43",240,805,"sq",38,38],["42",355,807,"sq",38,38],["41",465,807,"sq",38,38],["100",94,915,"vault",72,122],
  ["32",318,879,"sq",30,62],
  ["31",418,879,"sq",30,62],["24",226,930,"r",44,44],["23",318,960,"sq",30,62],["22",418,960,"sq",30,62],
  ["21",517,930,"r",44,44],["14",213,1063,"sq",56,30],["13",297,1063,"sq",56,30],["12",418,1063,"sq",56,30],
  ["11",507,1063,"sq",56,30],["65",770,632,"sq",46,46],["84",848,632,"sq",46,46],["53",636,778,"sq",34,76],
  ["52",636,862,"sq",34,76],["51",636,950,"sq",34,76],["64",736,771,"d",42,42],["63",736,865,"d",42,42],
  ["62",738,970,"d",42,42],["74",818,732,"d",42,42],["73",830,830,"r",44,44],["72",832,927,"d",42,42],
  ["83",900,755,"sq",28,28],["82",902,956,"sq",28,28],["61",706,1063,"sq",70,34],["71",785,1063,"sq",70,34],
  ["81",865,1063,"sq",70,34]
 ],
 art:[
  ["arcR",565,50,70,130],["wall",632,10,3,245],["wall",262,228,216,3],["wall",530,228,18,3],
  ["wall",232,190,33,3],["wall",262,190,3,40],["part",350,218,75,10],["wall",120,240,3,75],
  ["wall",120,313,25,3],["wall",200,285,3,30],["wall",200,313,15,3],["wall",100,380,2,395],
  ["counter",183,415,11,300],["counter",185,468,368,14],["counter",540,468,13,105],["wall",195,571,358,2],
  ["booth",195,703,98,54],["booth",313,705,97,52],["booth",425,705,90,52],["booth",190,767,100,53],
  ["booth",303,767,102,53],["booth",418,767,92,53],["band",160,1030,385,67],["wall",17,813,160,3],
  ["wall",17,813,3,200],["arcT",705,583,210,70],["wall",555,645,145,3],["wall",916,583,3,545],
  ["booth",578,730,32,265],["wall",555,728,82,5],["wall",555,995,82,5]
 ],
 labels:[
  ["Smockton",150,85],["Lounge",440,280],["Bar",370,522],["New Lounge",340,668],["Main",110,1065],["Curry",700,695]
 ]
};

/* THE SECTIONS, as the floor actually splits. `name` is the section itself and does not
   change; `who` is whoever has it tonight and is what the Money tab lets you retype.
   Main always runs as two teams. The Vault (100) belongs to the back. */
const SECTIONS = [
 {name:"Back of Main",  who:"", tables:["100","43","32","24","23","14","13"]},
 {name:"Front of Main", who:"", tables:["42","41","31","22","21","12","11"]},
 {name:"Smockton",      who:"", tables:["91","99","98","97","96","95"]},
 {name:"Smockton cocktail", who:"", tables:["94","93","92","91B","93B"]},
 {name:"Curry — 65/84", who:"", tables:["65","84","53","64","74","83"]},
 {name:"Curry — 51/52", who:"", tables:["51","52","61","62","63"]},
 {name:"Curry — 71/81", who:"", tables:["81","71","72","73","82"]},
 {name:"New Lounge",    who:"", tables:["203","202","201","103","102","101"]},
 {name:"Lounge",        who:"", tables:["405","404","403","402","401"]},
 {name:"Bar",           who:"", tables:["B1","B2","B3","B4","B5","B6","B7","B8","B9","B10","B11","B12","B13","B14"]}
];

/* Who else is on, off the same sheet. */
const FLOOR_CREW = [
 ["Host","Mackenzie, Leila"],
 ["Busser","Carter, Dalton, Conner"],
 ["Expo","Jackson, Rodrigo"]
];

/* Pairs the floor actually pushes together for a big party. Only these combinations —
   they are the ones that physically line up — and each is a straight neighbour of the
   other, so the merged table is drawn as one shape spanning both positions. */
const MERGEABLE = [
 {id:"23+32", a:"23", b:"32"},
 {id:"31+22", a:"31", b:"22"},
 {id:"65+84", a:"65", b:"84"},
 {id:"51+52", a:"51", b:"52"}
];

/* Live sync with the rest of the floor. BLANK ON PURPOSE — with url or key empty the
   client never starts, never touches the network, and the app behaves exactly as it did
   before any of this existed. Fill both in after deploying server/ to turn it on. */
const FLOOR_SYNC = { url: "", key: "" };
