/* ============ FLOOR MAP — hand-plotted from the printed plans ============
   Positions are percentages on a 100x100 grid per room, read off the photographed
   plans (Main, Curry, Smockton, Bar) and cross-checked against the marked-up
   whole-restaurant sheet. They are a faithful arrangement, not a survey — the
   relative layout is right, the inches are not.

   shape: "d" diamond (rotated square) · "b" booth (wide rectangle)
          "bv" booth stood vertically (tall rectangle) · "sq" square table
          "r" round · "bar" bar stool · "banq" banquette
   seats: how many it sits. seat1: where seat 1 sits, as a compass point.
          Seat 1 usually faces the front door; number clockwise from there.
          Tables 11 to 14 are horizontal booths: seat 1 is the bottom right corner (SE).
          New Lounge 101 to 103: seat 1 is the right side (E).
          Booths 41 to 43 and 101 to 103 seat 3: the wall side has no seat 4.
          Lounge rounds 201 to 203 are six tops.
          Curry 51 to 53 stand up with the wall end at the bottom: two seats on each long side,
          seat 1 at the bottom of the left side (SW), seat 2 above it, then 3 and 4 down the right.
          Curry 65 and 84 are five-tops against one back wall booth. `pos` lists their seats in
          clockwise order (NW/NE/SE/SW are the two spots on a long side, E/W an end).
          Main 21 and 24 are round six-tops, 22 and 23 are rectangles seating two per long side, Curry 73 is a round
          six-top, 31 and 32 are square two-tops. `kind` overrides the table's label.
          Smockton 91 is an eight top; 91B is a two top with seat 1 on the right (E).
   ============ */
const FLOORMAP = [
 {room:"Main", sub:"the room you are in most nights", tables:[
   {t:"43", x:33, y:13, shape:"b", seats:3, seat1:"W"},
   {t:"42", x:55, y:13, shape:"b", seats:3, seat1:"W"},
   {t:"41", x:77, y:13, shape:"b", seats:3, seat1:"W"},
   {t:"32", x:47, y:37, shape:"sq", seats:2, seat1:"N"},
   {t:"31", x:66, y:37, shape:"sq", seats:2, seat1:"N"},
   {t:"100", lbl:"Vault", x:13.5, y:57, shape:"vault", seats:15, seat1:"SE",
    note:"The private room. Seats horseshoe clockwise from seat 1 at the bottom right — the entrance side is a door, so nobody sits there."},
   {t:"24", x:31, y:57, shape:"r", seats:6, seat1:"NE"},
   {t:"23", x:47, y:57, shape:"b", kind:"Four-top", seats:4, seat1:"NE"},
   {t:"22", x:66, y:57, shape:"b", kind:"Four-top", seats:4, seat1:"NE"},
   {t:"21", x:85, y:57, shape:"r", seats:6, seat1:"NE"},
   {t:"14", x:28, y:82, shape:"b", seats:4, seat1:"SE"},
   {t:"13", x:47, y:82, shape:"b", seats:4, seat1:"SE"},
   {t:"12", x:66, y:82, shape:"b", seats:4, seat1:"SE"},
   {t:"11", x:85, y:82, shape:"b", seats:4, seat1:"SE"}
 ]},
 {room:"Bar / Lounge", sub:"25 seated, plus the bar top", tables:[
   {t:"404", x:24, y:11, shape:"d", seats:4, seat1:"NE"},
   {t:"403", x:42, y:11, shape:"d", seats:4, seat1:"NE"},
   {t:"402", x:60, y:11, shape:"d", seats:4, seat1:"NE"},
   {t:"401", x:78, y:11, shape:"d", seats:4, seat1:"NE"},
   {t:"302", x:38, y:27, shape:"d", seats:4, seat1:"NE"},
   {t:"301", x:56, y:27, shape:"d", seats:4, seat1:"NE"},
   {t:"B1", x:14, y:44, shape:"bar", seats:1},{t:"B2", x:20, y:44, shape:"bar", seats:1},
   {t:"B3", x:26, y:44, shape:"bar", seats:1},{t:"B4", x:32, y:44, shape:"bar", seats:1},
   {t:"B5", x:38, y:44, shape:"bar", seats:1},{t:"B6", x:44, y:44, shape:"bar", seats:1},
   {t:"B7", x:50, y:44, shape:"bar", seats:1},{t:"B8", x:56, y:44, shape:"bar", seats:1},
   {t:"B9", x:62, y:44, shape:"bar", seats:1},{t:"B10", x:68, y:44, shape:"bar", seats:1},
   {t:"B11", x:74, y:44, shape:"bar", seats:1},
   {t:"B12", x:81, y:50, shape:"bar", seats:1},{t:"B13", x:81, y:56, shape:"bar", seats:1},
   {t:"B14", x:81, y:62, shape:"bar", seats:1},
   {t:"203", x:26, y:63, shape:"r", seats:6, seat1:"NE"},
   {t:"202", x:44, y:63, shape:"r", seats:6, seat1:"NE"},
   {t:"201", x:62, y:63, shape:"r", seats:6, seat1:"NE"},
   {t:"103", x:26, y:84, shape:"b", seats:3, seat1:"E"},
   {t:"102", x:48, y:84, shape:"b", seats:3, seat1:"E"},
   {t:"101", x:70, y:84, shape:"b", seats:3, seat1:"E"}
 ]},
 {room:"The Curry", sub:"semi-private — 72 seated, 125 cocktail", tables:[
   {t:"65", x:44, y:10, shape:"b", seats:5, seat1:"W", pos:["W","NW","NE","SE","SW"],
    note:"Five-top. Seat 1 is the left end, 2 and 3 are on the booth along the back wall, 4 and 5 face them. Nobody sits at the right end."},
   {t:"84", x:62, y:10, shape:"b", seats:5, seat1:"NW", pos:["NW","NE","E","SE","SW"],
    note:"Five-top. Seats 1 and 2 are on the booth along the back wall, 3 is the booth seat on the right end, 4 and 5 face the wall."},
   {t:"53", x:14, y:34, shape:"bv", seats:4, seat1:"SW"},
   {t:"52", x:14, y:52, shape:"bv", seats:4, seat1:"SW"},
   {t:"51", x:14, y:70, shape:"bv", seats:4, seat1:"SW"},
   {t:"64", x:40, y:34, shape:"d", seats:4, seat1:"NE"},
   {t:"63", x:40, y:52, shape:"d", seats:4, seat1:"NE"},
   {t:"62", x:40, y:70, shape:"d", seats:4, seat1:"NE"},
   {t:"74", x:63, y:31, shape:"d", seats:4, seat1:"NE"},
   {t:"73", x:63, y:50, shape:"r", seats:6, seat1:"NE"},
   {t:"72", x:63, y:69, shape:"d", seats:4, seat1:"NE"},
   {t:"83", x:84, y:32, shape:"sq", seats:2, seat1:"N"},
   {t:"82", x:84, y:68, shape:"sq", seats:2, seat1:"N"},
   {t:"61", x:34, y:86, shape:"bv", seats:4, seat1:"SE"},
   {t:"71", x:53, y:86, shape:"bv", seats:4, seat1:"SE"},
   {t:"81", x:72, y:86, shape:"bv", seats:4, seat1:"SE"}
 ]},
 {room:"Smockton", sub:"the big private room — 70 seated, 125 cocktail", tables:[
   {t:"91", x:87, y:46, shape:"banq", seats:8, seat1:"N"},
   {t:"96", x:18, y:33, shape:"d", seats:4, seat1:"NE"},
   {t:"97", x:35, y:33, shape:"d", seats:4, seat1:"NE"},
   {t:"98", x:52, y:33, shape:"d", seats:4, seat1:"NE"},
   {t:"99", x:69, y:33, shape:"d", seats:4, seat1:"NE"},
   {t:"95", x:18, y:60, shape:"d", seats:4, seat1:"NE"},
   {t:"94", x:35, y:60, shape:"d", seats:4, seat1:"NE"},
   {t:"93", x:52, y:60, shape:"d", seats:4, seat1:"NE"},
   {t:"92", x:69, y:60, shape:"d", seats:4, seat1:"NE"},
   {t:"91B", x:18, y:85, shape:"sq", seats:2, seat1:"E"}
 ]},
];

/* THE SECTIONS, as the floor actually splits. `name` is the section itself and does not
   change; `who` is whoever has it tonight and is what the Money tab lets you retype.
   Main always runs as two teams. The Vault belongs to the back. */
const SECTIONS = [
 {name:"Back of Main",  who:"", tables:["100","43","32","24","23","14","13"]},
 {name:"Front of Main", who:"", tables:["42","41","31","22","21","12","11"]},
 {name:"Smockton",      who:"", tables:["91","99","98","97","96","95"]},
 {name:"Smockton cocktail", who:"", tables:["94","93","92","91B"]},
 {name:"Curry — 65/84", who:"", tables:["65","84","53","64","74","83"]},
 {name:"Curry — 51/52", who:"", tables:["51","52","61","62","63"]},
 {name:"Curry — 71/81", who:"", tables:["81","71","72","73","82"]},
 {name:"New Lounge",    who:"", tables:["203","202","201","103","102","101"]},
 {name:"Lounge",        who:"", tables:["404","403","402","401","302","301"]},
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
