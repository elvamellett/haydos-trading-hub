/* =====================================================================
   THE SILHOUETTE SOCIETY — WARDROBE GUIDE (edit the wording here)
   ---------------------------------------------------------------------
   This powers the "Your tops / bottoms / coats / shoes" sections on the
   results page. Every piece gets one of three ratings for each person:

     "wear" — this works for you
     "try"  — this can work, with the tip shown
     "skip" — stay away from this

   HOW A RATING IS CHOSEN
   Each piece has a list of rules. They are checked from the top and the
   FIRST one that matches wins. If none match, "base" is used.
   So put the most specific rules first.

   CONDITIONS you can use in "when" (all must be true):
     playDownAny / showOffAny / fitAny: [...]  — picked any of these
     playDownNone / showOffNone: [...]         — picked none of these
     shapeIn:  rectangle, pear, hourglass, inverted-triangle, round
     bandIn:   petite, regular, tall
     torsoIn:  shorter, balanced, longer   ("longer torso" = shorter legs)
     sideIn:   flat, tummy, bum, both, even
     bottomIn: wide, flare, straight, slim, skirt  (their outfit bottom)

   "draw" picks the drawing. Leave it as it is unless you add a drawing.
   ===================================================================== */

window.SS = window.SS || {};

window.SS.WARDROBE = {

  ratingLabels: { wear: "Wear", try: "Try", skip: "Skip" },

  /* ================================================================ TOPS */
  tops: {
    title: "Your tops",
    intro: "Necklines and cuts, from best to skip.",
    items: [
      { id: "vneck", name: "V-neck", draw: "top-vneck",
        rules: [
          { when: { playDownAny: ["bust"] }, rating: "wear", why: "Breaks up the bust and draws the eye up." },
          { when: { playDownAny: ["neck"] }, rating: "wear", why: "Lengthens your neck." }
        ],
        base: { rating: "wear", why: "Lengthens your neck and draws the eye up." } },

      { id: "crew", name: "Crew neck", draw: "top-crew",
        rules: [
          { when: { playDownAny: ["bust"] }, rating: "try", why: "Fine in a thin knit; add a long necklace to break up the bust." },
          { when: { shapeIn: ["round"] }, rating: "try", why: "An open neckline draws the eye up more." }
        ],
        base: { rating: "wear", why: "A clean, simple neckline that goes with everything." } },

      { id: "scoop", name: "Scoop neck", draw: "top-scoop",
        rules: [
          { when: { playDownAny: ["bust"] }, rating: "try", why: "Keep the scoop shallow." }
        ],
        base: { rating: "wear", why: "Soft and open. Shows off your collarbone." } },

      { id: "square", name: "Square neck", draw: "top-square",
        rules: [
          { when: { playDownAny: ["bust"] }, rating: "try", why: "Pick a narrow, high square." }
        ],
        base: { rating: "wear", why: "A neat frame for your collarbone." } },

      { id: "turtleneck", name: "Turtleneck", draw: "top-turtle",
        rules: [
          { when: { playDownAny: ["bust"] }, rating: "skip", why: "A high neck makes the bust look fuller. An open neckline works better." },
          { when: { playDownAny: ["neck"] }, rating: "wear", why: "A fine-knit high neck makes one smooth line from chin to shoulder." },
          { when: { shapeIn: ["round"] }, rating: "try", why: "Only in a fine knit, under an open jacket." }
        ],
        base: { rating: "try", why: "Best in a fine knit, tucked in." } },

      { id: "boat", name: "Boat neck", draw: "top-boat",
        rules: [
          { when: { shapeIn: ["inverted-triangle"] }, rating: "skip", why: "Widens shoulders that are already your widest part." },
          { when: { playDownAny: ["shoulders"] }, rating: "skip", why: "Draws the eye across your shoulders." },
          { when: { shapeIn: ["pear"] }, rating: "wear", why: "Widens your shoulders to balance your hips." },
          { when: { showOffAny: ["shoulders"] }, rating: "wear", why: "Shows off your shoulders." }
        ],
        base: { rating: "try", why: "Widens the shoulders. Good if you want more width up top." } },

      { id: "offshoulder", name: "Off-the-shoulder", draw: "top-off",
        rules: [
          { when: { shapeIn: ["inverted-triangle"] }, rating: "skip", why: "Draws attention across your widest part." },
          { when: { playDownAny: ["shoulders"] }, rating: "skip", why: "Puts your shoulders centre stage." },
          { when: { playDownAny: ["arms"] }, rating: "try", why: "Choose one with a long sleeve." },
          { when: { shapeIn: ["pear"] }, rating: "wear", why: "Brings width up top to balance your hips." },
          { when: { showOffAny: ["shoulders", "collarbone"] }, rating: "wear", why: "Shows off your shoulders and collarbone." }
        ],
        base: { rating: "try", why: "Shows off your shoulders. Keep the rest of the outfit simple." } },

      { id: "wrap", name: "Wrap top", draw: "top-wrap",
        rules: [
          { when: { playDownAny: ["tummy"] }, rating: "wear", why: "Crosses over your tummy and marks your waist." },
          { when: { shapeIn: ["rectangle"] }, rating: "wear", why: "Makes a waist." },
          { when: { shapeIn: ["round"] }, rating: "try", why: "Pick a soft fabric that skims rather than clings." }
        ],
        base: { rating: "wear", why: "Marks your waist and suits most shapes." } },

      { id: "cropped", name: "Cropped top", draw: "top-crop",
        rules: [
          { when: { playDownAny: ["tummy"] }, rating: "skip", why: "Shows your middle. Tuck a longer top into high-waisted bottoms instead." },
          { when: { shapeIn: ["round"] }, rating: "skip", why: "Cuts across your middle." }
        ],
        base: { rating: "try", why: "Only with high-waisted bottoms, so no skin shows." } },

      { id: "oversized", name: "Oversized top", draw: "top-over",
        rules: [
          { when: { shapeIn: ["hourglass"] }, rating: "skip", why: "Covers your waist, your best feature." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "Half-tuck it so it doesn't swamp you." }
        ],
        base: { rating: "try", why: "Half-tuck it so your waist still shows." } }
    ]
  },

  /* ================================================================ BOTTOMS */
  bottoms: {
    title: "Your bottoms",
    intro: "Leg shapes, from best to skip.",
    items: [
      { id: "flare", name: "Flared / bootcut", draw: "btm-flare",
        rules: [
          { when: { playDownAny: ["hips", "thighs"] }, rating: "wear", why: "Fitted at the top and wider at the hem, so it balances your hips and lengthens your legs." },
          { when: { playDownAny: ["calves"] }, rating: "wear", why: "Skims past your calves." },
          { when: { shapeIn: ["inverted-triangle"] }, rating: "wear", why: "Adds width below to balance your shoulders." }
        ],
        base: { rating: "wear", why: "Lengthens your legs. Hem it to nearly touch the floor in heels." } },

      { id: "wide", name: "Wide-leg", draw: "btm-wide",
        rules: [
          { when: { playDownAny: ["hips", "thighs", "calves"] }, rating: "wear", why: "Falls straight from the hip and makes one long line." },
          { when: { showOffAny: ["ankles"] }, rating: "try", why: "Covers your ankles. A cropped straight leg shows them off." }
        ],
        base: { rating: "wear", why: "High-waisted and long, it makes your legs look longer." } },

      { id: "straight", name: "Straight leg", draw: "btm-straight",
        rules: [
          { when: { playDownAny: ["hips"], torsoIn: ["longer"] }, rating: "skip", why: "With hips and shorter legs, a straight leg can look boxy. A flare balances you better." },
          { when: { playDownAny: ["hips"], fitAny: ["short-legs"] }, rating: "skip", why: "With hips and shorter legs, a straight leg can look boxy. A flare balances you better." },
          { when: { playDownAny: ["hips"] }, rating: "try", why: "Only in a high rise with a heel. A flare balances hips better." },
          { when: { playDownAny: ["thighs"] }, rating: "try", why: "Pick a fabric with some weight so it falls cleanly." },
          { when: { showOffAny: ["ankles"] }, rating: "wear", why: "End it just above the ankle to show them off." }
        ],
        base: { rating: "wear", why: "An easy classic. End it at the ankle, or longer with a heel." } },

      { id: "slim", name: "Slim / skinny", draw: "btm-slim",
        rules: [
          { when: { playDownAny: ["hips", "thighs", "calves"] }, rating: "skip", why: "Clings where you'd rather play down." },
          { when: { showOffAny: ["legs"] }, rating: "wear", why: "Shows off your legs. Wear with a longer top." }
        ],
        base: { rating: "try", why: "Pair with a top that covers the hip." } },

      { id: "barrel", name: "Barrel leg", draw: "btm-barrel",
        rules: [
          { when: { bandIn: ["petite"] }, rating: "skip", why: "The volume at the knee shortens a petite leg." }
        ],
        base: { rating: "try", why: "A fashion shape; the curve adds width at the knee." } },

      { id: "cropped", name: "Cropped / culottes", draw: "btm-cropped",
        rules: [
          { when: { playDownAny: ["ankles"] }, rating: "skip", why: "Shows your ankles and cuts your leg line." },
          { when: { torsoIn: ["longer"] }, rating: "skip", why: "Cuts your leg short. Go full-length." },
          { when: { fitAny: ["short-legs"] }, rating: "skip", why: "Cuts your leg short. Go full-length." },
          { when: { showOffAny: ["ankles"] }, rating: "wear", why: "Shows off your ankles. End it just above the ankle bone." }
        ],
        base: { rating: "try", why: "End it just above the ankle, never mid-calf." } },

      { id: "aline", name: "A-line skirt", draw: "btm-aline",
        rules: [
          { when: { playDownAny: ["calves"] }, rating: "try", why: "Wear it with a knee boot." },
          { when: { playDownAny: ["hips", "thighs"] }, rating: "wear", why: "Skims over your hips and thighs." },
          { when: { showOffAny: ["legs"] }, rating: "wear", why: "Shows off your legs at the knee." }
        ],
        base: { rating: "wear", why: "Best ending at the knee." } },

      { id: "pencil", name: "Pencil skirt", draw: "btm-pencil",
        rules: [
          { when: { playDownAny: ["hips", "tummy", "bum"] }, rating: "skip", why: "Clings where you'd rather play down." },
          { when: { shapeIn: ["hourglass"] }, rating: "wear", why: "Follows your curves." }
        ],
        base: { rating: "try", why: "Follows your shape closely. Best at the knee." } },

      { id: "midi", name: "Midi skirt", draw: "btm-midi",
        rules: [
          { when: { playDownAny: ["calves"] }, rating: "skip", why: "Ends at your calf and draws the eye there." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "Just below the knee, with a heel or knee boot." }
        ],
        base: { rating: "wear", why: "An easy, elegant length." } }
    ]
  },

  /* ================================================================ RISE */
  rises: {
    title: "Your rise",
    intro: "Where the waistband sits.",
    items: [
      { id: "high", name: "High rise", draw: "rise-high",
        rules: [
          { when: { torsoIn: ["shorter"] }, rating: "try", why: "Can sit close to your bust. A mid rise may feel better." }
        ],
        base: { rating: "wear", why: "Sits at your waist and makes your legs look longer." } },

      { id: "mid", name: "Mid rise", draw: "rise-mid",
        rules: [
          { when: { playDownAny: ["tummy"] }, rating: "wear", why: "Sits comfortably without cutting across your tummy." },
          { when: { torsoIn: ["shorter"] }, rating: "wear", why: "Balances a shorter torso." },
          { when: { torsoIn: ["longer"] }, rating: "try", why: "A high rise makes your legs look longer." }
        ],
        base: { rating: "wear", why: "Comfortable and easy to wear." } },

      { id: "low", name: "Low rise", draw: "rise-low",
        rules: [
          { when: { playDownAny: ["tummy"] }, rating: "skip", why: "Cuts across your tummy." },
          { when: { bandIn: ["petite"] }, rating: "skip", why: "Makes your legs look shorter." },
          { when: { torsoIn: ["shorter"] }, rating: "try", why: "Can balance a short torso." }
        ],
        base: { rating: "skip", why: "Makes your legs look shorter." } }
    ]
  },

  // Hem advice shown under the bottoms
  hems: [
    { when: { playDownAny: ["ankles"] }, text: "Your hems: let trousers fall to the top of your shoe, so your ankles aren't on show." },
    { when: { fitAny: ["short-legs"] }, text: "Your hems: full-length, nearly touching the floor in your shoes. Get them taken up to fit." },
    { when: { showOffAny: ["ankles"] }, text: "Your hems: straight legs just above the ankle bone; wide and flared legs nearly to the floor." },
    { when: {}, text: "Your hems: wide and flared legs nearly to the floor; straight legs at the ankle." }
  ],

  /* ================================================================ COATS */
  coats: {
    title: "Your coats",
    intro: "Coat lengths, drawn on a figure so you can see where each one ends.",
    items: [
      { id: "cropped", name: "Cropped / waist-length", draw: "coat-120",
        rules: [
          { when: { bottomIn: ["wide", "flare"] }, rating: "wear", why: "Keeps your waist on show over wider trousers." }
        ],
        base: { rating: "wear", why: "Shows your waist and keeps your legs long." } },

      { id: "hip", name: "Hip-length", draw: "coat-168",
        rules: [
          { when: { playDownAny: ["hips"] }, rating: "skip", why: "Ends at your hips and draws the eye straight there." },
          { when: { shapeIn: ["pear"] }, rating: "skip", why: "Ends at your widest point." }
        ],
        base: { rating: "try", why: "Make sure it ends above or below your widest point." } },

      { id: "midthigh", name: "Mid-thigh", draw: "coat-200",
        rules: [
          { when: { playDownAny: ["thighs"] }, rating: "try", why: "Ends on your thigh. Go cropped or knee-length instead." }
        ],
        base: { rating: "wear", why: "Smart for work. Covers the hip and keeps your legs long." } },

      { id: "knee", name: "Knee-length", draw: "coat-236",
        rules: [
          { when: { bandIn: ["petite"] }, rating: "wear", why: "Your best longer coat. Pick one that's cinched at the waist." }
        ],
        base: { rating: "wear", why: "Ends at a narrow point of your leg." } },

      { id: "midi", name: "Mid-calf", draw: "coat-262",
        rules: [
          { when: { playDownAny: ["calves"] }, rating: "skip", why: "Ends at your calf and draws the eye there." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "Only with a cinched waist, a heel and one colour underneath." }
        ],
        base: { rating: "wear", why: "An elegant longer length." } },

      { id: "floor", name: "Floor-length", draw: "coat-288",
        rules: [
          { when: { bandIn: ["petite"] }, rating: "skip", why: "Covers your whole frame and swamps a petite height." },
          { when: { bandIn: ["regular"] }, rating: "try", why: "With a heel and a belted waist." }
        ],
        base: { rating: "wear", why: "A dramatic length that suits tall frames." } }
    ]
  },

  coatShapes: {
    title: "Coat shapes",
    items: [
      { id: "belted", name: "Belted / cinched waist", draw: "coatshape-belted",
        rules: [
          { when: { shapeIn: ["round"] }, rating: "try", why: "Tie it loosely, or choose a soft, draped shape." }
        ],
        base: { rating: "wear", why: "Marks your waist, so even a longer coat shows your shape." } },

      { id: "wrapcoat", name: "Wrap coat", draw: "coatshape-wrap",
        rules: [],
        base: { rating: "wear", why: "Wraps and ties at the waist, so you can adjust it to your shape." } },

      { id: "straight", name: "Straight / boxy", draw: "coatshape-straight",
        rules: [
          { when: { shapeIn: ["hourglass", "pear"] }, rating: "skip", why: "Falls straight past your waist. Choose a coat you can cinch." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "Keep it short, at the waist or hip." },
          { when: { shapeIn: ["round", "rectangle"] }, rating: "wear", why: "A clean straight line works for you." }
        ],
        base: { rating: "try", why: "Can hang like a box. Belt it if you can." } },

      { id: "oversized", name: "Oversized / cocoon", draw: "coatshape-cocoon",
        rules: [
          { when: { bandIn: ["petite"] }, rating: "skip", why: "Swamps a petite frame." }
        ],
        base: { rating: "try", why: "Keep everything underneath slim." } }
    ]
  },

  // "Want a longer coat?" panel, by height
  longCoat: {
    petite: {
      title: "Want a longer coat?",
      intro: "For work, or when you want to look more polished, here's how to wear a longer coat at your height.",
      points: [
        "Stop at the knee, or just below. Anything past mid-calf swamps a petite frame.",
        "Make sure it's cinched at the waist: a belt, a wrap front or a tailored waist. A coat that's straight all the way down loses your shape.",
        "Wear one colour underneath, head to toe, so the coat doesn't cut you in half.",
        "Add a block heel or a pointed shoe to keep the line long.",
        "Check the shoulder seam sits on your shoulder bone, and the sleeves end at your wrist.",
        "For work: a single-breasted, belted wool coat at the knee looks polished and keeps your shape."
      ]
    },
    regular: { title: "Want a longer coat?", intro: "", points: ["[DRAFT: longer coat advice for regular heights]"] },
    tall:    { title: "Want a longer coat?", intro: "", points: ["[DRAFT: longer coat advice for tall heights]"] }
  },

  /* ================================================================ SHOES */
  shoes: {
    title: "Your shoes",
    intro: "Match the colour to your trousers to lengthen your leg.",
    items: [
      { id: "pointed", name: "Pointed heel", draw: "shoe-pointed",
        rules: [],
        base: { rating: "wear", why: "The pointed toe carries your leg line further." } },

      { id: "block", name: "Block heel", draw: "shoe-block",
        rules: [
          { when: { playDownAny: ["calves"] }, rating: "wear", why: "Balances your calves and keeps the line unbroken." },
          { when: { bottomIn: ["wide", "flare"] }, rating: "wear", why: "Lets wide and flared hems fall long." }
        ],
        base: { rating: "wear", why: "Steady and easy to wear all day." } },

      { id: "platform", name: "Platform", draw: "shoe-platform",
        rules: [
          { when: { bottomIn: ["wide", "flare"] }, rating: "wear", why: "Extra height under a long wide or flared hem." }
        ],
        base: { rating: "try", why: "Best under long trousers, where the platform is covered." } },

      { id: "flat", name: "Pointed flat", draw: "shoe-flat",
        rules: [],
        base: { rating: "wear", why: "Lengthens your leg without a heel." } },

      { id: "strap", name: "Ankle strap", draw: "shoe-strap",
        rules: [
          { when: { playDownAny: ["calves", "ankles"] }, rating: "skip", why: "The strap draws the eye to your ankle and cuts your leg line." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "A thin strap in the same colour as your skin or trousers." }
        ],
        base: { rating: "try", why: "Cuts the line at your ankle." } },

      { id: "kneeboot", name: "Knee boot", draw: "shoe-knee",
        rules: [
          { when: { playDownAny: ["calves"] }, rating: "try", why: "Choose a stretch boot that fits your calf." }
        ],
        base: { rating: "wear", why: "Under a skirt it keeps one long line." } },

      { id: "ankleboot", name: "Ankle boot", draw: "shoe-ankle",
        rules: [
          { when: { playDownAny: ["ankles"] }, rating: "wear", why: "Covers your ankles. Wear it under full-length trousers." },
          { when: { bandIn: ["petite"] }, rating: "try", why: "Only with trousers that cover the top of the boot." }
        ],
        base: { rating: "try", why: "Wear with trousers that cover the top of the boot." } }
    ]
  },

  /* ================================================================ DON'T WEAR TOGETHER */
  pairings: {
    title: "Don't wear these together",
    items: [
      { when: { bandIn: ["petite"] }, text: "A long, straight coat over wide-leg trousers. Too much fabric for your frame." },
      { when: { bandIn: ["petite"] }, text: "Cropped trousers with ankle-strap shoes. It cuts your leg twice." },
      { when: { playDownAny: ["tummy"] }, text: "A low-rise bottom with a tight, tucked-in top." },
      { when: { playDownAny: ["hips"] }, text: "Light, patterned or pocket-heavy bottoms with a plain dark top. It puts all the focus on your hips." },
      { when: { shapeIn: ["hourglass", "pear"] }, text: "A boxy top with a boxy coat. You lose your waist completely." },
      { when: {}, text: "An oversized top with wide-leg trousers. Tuck the top in, or keep only one piece loose." },
      { when: { playDownAny: ["calves"] }, text: "A midi skirt with flat shoes. The hem stops right at your calf." },
      { when: { torsoIn: ["longer"] }, text: "A long top worn untucked over low-rise bottoms. It makes your legs look shorter." },
      { when: { fitAny: ["short-legs"] }, text: "A long top worn untucked over low-rise bottoms. It makes your legs look shorter." }
    ],
    max: 5
  },

  avoid: {
    title: "Stay away from",
    intro: "Everything marked Skip for you, in one list."
  }
};
