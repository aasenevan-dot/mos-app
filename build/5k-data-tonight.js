
/* ============ TONIGHT — every pre-shift sheet, newest FIRST ============
   TONIGHT[0] is the Tonight card at the top of Home and the "This week at pre-shift"
   accordion in How We Work (HOUSE.emphasis points at it). Everything after it is the
   "Past sheets" history, so nothing is ever thrown away.

   ADDING A NEW SHEET (Evan sends a photo of the pre-shift sheet):
     1. Copy the template below, fill it from the sheet, paste it at the TOP of TONIGHT.
     2. python3 qc.py && python3 build.py && python3 test-sched.py
   Fields (leave out any the sheet does not have):
     date    "YYYY-MM-DD" (the day of the sheet; history shows it, the live card does not
             need it unless the sheet is from an earlier day)
     popnn   the Point of Passion / Non-Negotiable it names (matched to HOUSE.points)
     motto   the line printed across the top, if there is one
     soup    soup of the day
     wine    wine of the week, as printed
     item    menu item of the week, as printed
     offmenu ["cut $price", ...] as printed, counts like "(9 left)" included
     out     ["item", ...] anything 86'd on the sheet
     points  ["point of emphasis", ...] as printed
     note    anything else on the sheet, one line
   NO MOD names on purpose. Template:
   {date:"2026-12-05", popnn:"", soup:"", wine:"", item:"", offmenu:[], points:[]},
*/
const TONIGHT=[
 {date:"2026-12-11",
  popnn:"Every Table, Every Time · Present in your Section · Table Turns",
  soup:"Chicken Pot Pie",
  wine:"Bourgogne Côte d’Or Pinot Noir, Burgundy, France $90 (producer and vintage not on the sheet)",
  item:"22oz Bone-in Ribeye",
  offmenu:["48 Oz Porterhouse $180","14oz Bone-In Filet with Shrimp Scampi $83.45 (7)"],
  points:["Take care of your health","No shift drinks before side work","Focus Through the SHIFT, NO PHONES!!","You are the Guide","Teams will leave as a team"]},
 {date:"2026-12-01",
  wine:"Robert Craig Affinity 2021, bottle only"},
 {date:"2026-11-21",
  popnn:"1% less is the new standard",
  soup:"Butternut Squash Soup",
  wine:"Sea Smoke Ten Pinot Noir",
  item:"22oz Bone-in Ribeye",
  offmenu:["48 Oz Porterhouse $180","MS10 Diamonte Ribeye $167 (9 left)"],
  points:["Take care of your health","November/ December Limited/No RO’S","Focus Through the SHIFT, NO PHONES!!","You are the Guide","Smile"]},
 {date:"2026-11-20",
  popnn:"1% less is the new standard",
  soup:"Chicken Pot Pie",
  wine:"Sea Smoke Ten Pinot Noir",
  item:"22oz Bone-in Ribeye",
  offmenu:["48 Oz Porterhouse $180","MS10 Diamonte Ribeye $167"],
  points:["Take care of your health","November/ December Limited/No RO’S","Focus Through the SHIFT, NO PHONES!!","You are the Guide","Smile"]},
 {date:"2026-10-30",
  popnn:"Every Table, Every Time",
  motto:"Prepare with purpose. Lead with knowledge. Deliver exceptional service.",
  soup:"Pasta e Fagioli",
  wine:"Justin Cabernet Sauvignon $105",
  item:"45-Day 22 oz Dry-Aged Bone-In Ribeye",
  offmenu:["Grass-Fed NY Strip $75","48 oz Porterhouse $180","16 oz French Bone-In Pork Chop $65"],
  points:["Take care of your health","Limited requests off in November and December","Stay focused throughout the shift, no phones","You are the guide","Smile"]}
];
