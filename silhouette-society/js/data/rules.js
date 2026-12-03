/* =====================================================================
   THE SILHOUETTE SOCIETY — STYLE RULES (edit the wording here)
   ---------------------------------------------------------------------
   Everything the quiz asks and everything the results page says lives
   in this one file. You can change any text in quotes without touching
   the layout. Keep the ids (the short lowercase words before the colon)
   the same, because the code uses them to match answers to rules.

   Words we never use: "hide", "flaws", "problem areas".
   Words we use instead: "show off" and "play down".
   ===================================================================== */

window.SS = window.SS || {};

window.SS.RULES = {

  /* -------------------------------------------------------------------
     SETTINGS
     neckLead: which neckline we suggest first when someone wants to
     play down their neck and chin. Change to "vneck" to switch.
     ------------------------------------------------------------------- */
  settings: {
    neckLead: "turtleneck", // "turtleneck" or "vneck"
    membershipPrice: "€4/month"
  },

  /* ------------------------------------------------------------------- QUIZ: GOAL */
  // People can pick more than one. "size" adds the Shop my size questions (see js/data/sizes.js).
  goals: [
    { id: "shape",   label: "Dress for my shape",       note: "" },
    { id: "capsule", label: "Build a capsule wardrobe", note: "Coming soon" },
    { id: "size",    label: "Shop my size",             note: "", hint: "Small feet, larger feet or a small waist" }
  ],


  /* ------------------------------------------------------------------- QUIZ: HEIGHT
     band: petite / regular / tall. scale: how tall the figure is drawn. */
  heights: [
    { id: "under-5-0", label: "Under 5'0\"",   band: "petite",  scale: 0.84 },
    { id: "5-0-5-2",   label: "5'0\"–5'2\"",   band: "petite",  scale: 0.89 },
    { id: "5-3-5-4",   label: "5'3\"–5'4\"",   band: "petite",  scale: 0.94 },
    { id: "5-5-5-7",   label: "5'5\"–5'7\"",   band: "regular", scale: 0.98 },
    { id: "5-8-plus",  label: "5'8\" and over", band: "tall",   scale: 1.0 }
  ],

  bands: {
    petite:  { name: "Petite",  range: "5'4\" and under" },
    regular: { name: "Regular", range: "5'5\"–5'7\"" },
    tall:    { name: "Tall",    range: "5'8\" and over" }
  },

  /* ------------------------------------------------------------------- BODY SHAPES (front view) */
  shapes: {
    rectangle: {
      name: "Rectangle",
      summary: "Shoulders, bust and hips sit roughly in line, with a softly defined waist.",
      howToTell: "Your measurements at the shoulders, bust and hips are close, and your waist is only a little narrower.",
      showOff: "Your legs, arms and shoulders.",
      rules: [
        "Make a waist with belts, wrap tops and tucked-in knits.",
        "Add shape with texture or detail at the bust or the hips."
      ],
      tiktok: "[TIKTOK VIDEO: styling a rectangle shape]"
    },
    pear: {
      name: "Pear",
      summary: "Hips are wider than shoulders, with a defined waist.",
      howToTell: "Your hips are the widest part of you, and your shoulders are narrower.",
      showOff: "Your waist, collarbone, shoulders and arms.",
      rules: [
        "Bring interest up top: detail at the neckline, shoulders and sleeves.",
        "Keep bottoms clean and simple, in solid or darker colours."
      ],
      tiktok: "[TIKTOK VIDEO: styling a pear shape]"
    },
    hourglass: {
      name: "Hourglass",
      summary: "Bust and hips are in balance, with a clearly defined waist.",
      howToTell: "Your bust and hips are about the same width, and your waist is clearly narrower.",
      showOff: "Your waist, first and always.",
      rules: [
        "Follow your waist: wrap fronts, belts and tucked-in tops.",
        "Pick fabrics that skim your body rather than stand away from it."
      ],
      tiktok: "[TIKTOK VIDEO: styling an hourglass shape]"
    },
    "inverted-triangle": {
      name: "Inverted triangle",
      summary: "Shoulders are wider than hips, with a straighter lower half.",
      howToTell: "Your shoulders or bust are the widest part of you, and your hips are narrower.",
      showOff: "Your legs and your waist.",
      rules: [
        "Keep shoulders simple: V-necks and plain, set-in sleeves.",
        "Add volume below with wide-leg trousers and A-line skirts."
      ],
      tiktok: "[TIKTOK VIDEO: styling an inverted triangle shape]"
    },
    round: {
      name: "Round",
      summary: "Your middle is the fullest part, often with slimmer arms and legs.",
      howToTell: "Your waist is about as wide as, or wider than, your bust and hips.",
      showOff: "Your legs, arms and collarbone.",
      rules: [
        "Draw the eye up with open necklines and long, unbroken lines.",
        "Choose fabrics with drape, in straight or empire-line cuts."
      ],
      tiktok: "[TIKTOK VIDEO: styling a round shape]"
    }
  },

  /* ------------------------------------------------------------------- SIDE PROFILE */
  sideProfiles: {
    flat:       { name: "Flat front and back", rule: "Add shape with pleats, pockets or a peplum." },
    tummy:      { name: "Tummy forward",       rule: "Pick tops with drape, or half-tuck them over a smooth front." },
    bum:        { name: "Bum out",             rule: "Straight-leg cuts fall cleanly from your curve to the hem." },
    both:       { name: "Tummy and bum",       rule: "Mid-weight fabrics that skim your body work best." },
    even:       { name: "Even curve",          rule: "Soft, fluid fabrics follow your curve beautifully." }
  },

  /* ------------------------------------------------------------------- TORSO vs LEGS */
  torso: {
    shorter:  { name: "Shorter torso", rule: "Mid-rise bottoms and tops worn loose over the waistband balance you." },
    balanced: { name: "Balanced",      rule: "High-waisted bottoms make your legs look even longer." },
    longer:   { name: "Longer torso",  rule: "High-waisted bottoms and tucked-in tops raise your waistline." }
  },

  /* ------------------------------------------------------------------- HEIGHT RULES */
  bandRules: {
    petite:  "Wear one colour from waist to shoe to lengthen your leg.",
    regular: "[DRAFT RULE FOR REGULAR HEIGHTS — to be written]",
    tall:    "[DRAFT RULE FOR TALL HEIGHTS — to be written]"
  },

  /* ------------------------------------------------------------------- SHOW OFF / PLAY DOWN */
  showOffOptions: [
    { id: "waist",      label: "Waist" },
    { id: "legs",       label: "Legs" },
    { id: "collarbone", label: "Collarbone" },
    { id: "shoulders",  label: "Shoulders" },
    { id: "arms",       label: "Arms" },
    { id: "bust",       label: "Bust" },
    { id: "bum",        label: "Bum" },
    { id: "ankles",     label: "Ankles" }
  ],

  playDownOptions: [
    { id: "neck",      label: "Neck and chin" },
    { id: "arms",      label: "Arms" },
    { id: "shoulders", label: "Shoulders" },
    { id: "bust",      label: "Bust" },
    { id: "tummy",     label: "Tummy" },
    { id: "hips",      label: "Hips" },
    { id: "bum",       label: "Bum" },
    { id: "thighs",    label: "Thighs" },
    { id: "calves",    label: "Calves" },
    { id: "ankles",    label: "Ankles" }
  ],

  /* =====================================================================
     OUTFIT FORMULA
     Built in this order: bottom → top → coat → shoe.
     Each list is checked from the top; the first rule that matches wins.
     A rule can use:
       playDownAny: [...]  — matches if they picked ANY of these to play down
       showOffAny:  [...]  — matches if they picked ANY of these to show off
     A rule with no conditions always matches (use it last, as the default).
     ===================================================================== */
  outfit: {

    /* 1. BOTTOM — type is one of: wide, flare, straight, slim, skirt */
    bottoms: [
      { when: { playDownAny: ["hips", "thighs"], torsoIn: ["longer"] },
        type: "flare", text: "High-waisted flared trousers, hemmed to nearly touch the floor",
        why: "Fitted through the hip and wider at the hem: it balances your hips and makes your legs look longer." },
      { when: { playDownAny: ["hips", "thighs"], fitAny: ["short-legs"] },
        type: "flare", text: "High-waisted flared trousers, hemmed to nearly touch the floor",
        why: "Fitted through the hip and wider at the hem: it balances your hips and makes your legs look longer." },
      { when: { playDownAny: ["ankles"], playDownNone: ["calves"], showOffNone: ["legs"] },
        type: "flare", text: "High-waisted flared trousers, hemmed to nearly touch the floor",
        why: "A full-length flare covers your ankles and makes your legs look longer." },
      { when: { playDownAny: ["thighs", "hips"], showOffAny: ["ankles"] },
        type: "straight", text: "High-waisted straight-leg trousers, ending just above the ankle",
        why: "A straight leg falls cleanly past your hips and thighs, and the hem shows off your ankles." },
      { when: { playDownAny: ["thighs", "hips"] },
        type: "wide", text: "High-waisted wide-leg trousers",
        why: "A wide leg falls straight from your hip, so your thighs and hips are played down." },
      { when: { playDownAny: ["calves"] },
        type: "wide", text: "High-waisted wide-leg trousers",
        why: "A wide leg skims past your calves for one long line." },
      { when: { playDownAny: ["bum"] },
        type: "straight", text: "High-waisted straight-leg trousers in a fabric with some weight",
        why: "Weightier fabric falls smoothly over your bum instead of clinging." },
      { when: { showOffAny: ["legs"] },
        type: "skirt", text: "A-line skirt that ends at the knee",
        why: "A knee-length A-line shows off your legs and keeps the proportions right for your height." },
      { when: { showOffAny: ["ankles"] },
        type: "straight", text: "High-waisted straight-leg trousers, ending just above the ankle",
        why: "An ankle-length hem shows off the narrowest part of your leg." },
      { when: {},
        type: "straight", text: "High-waisted straight-leg trousers",
        why: "A high waist and a straight leg make your legs look longer." }
    ],

    /* 2. TOP — built from neckline + sleeves + front */
    top: {
      necklines: [
        { when: { playDownAny: ["neck"] }, use: "NECK_LEAD" },
        { when: { showOffAny: ["collarbone"] }, noun: "V-neck top",
          why: "An open neckline shows off your collarbone." },
        { when: { playDownAny: ["bust"] }, noun: "V-neck top in a soft, matte fabric",
          why: "A V-neck breaks up the bust and draws the eye up." },
        { when: { showOffAny: ["shoulders"] }, noun: "boat-neck top",
          why: "A wide neckline shows off your shoulders." },
        { when: {}, noun: "crew-neck knit", why: "A clean, simple neckline keeps the outfit sharp." }
      ],
      // The two neckline choices for "neck and chin". settings.neckLead picks which comes first.
      neckChoices: {
        turtleneck: { noun: "fine-knit turtleneck",
                      why: "A fine knit high neck makes one smooth line from chin to shoulder." },
        vneck:      { noun: "fine-knit V-neck",
                      why: "A V-neck draws the eye down and lengthens your neck." }
      },
      sleeves: [
        { when: { playDownAny: ["arms"] }, prefix: "Long-sleeved", note: "Three-quarter sleeves work too." },
        { when: { showOffAny: ["arms"] }, prefix: "Short-sleeved", note: "" },
        { when: {}, prefix: "", note: "" }
      ],
      fronts: {
        // tummy without neck pick: wrap front replaces the neckline
        wrap:     { noun: "wrap-front top", tuck: "", why: "A wrap front crosses over your tummy and marks your waist." },
        halfTuck: { tuck: "half-tucked at the front", why: "A half-tuck shows your waist while the top falls softly over your tummy." },
        tuckedIn: { tuck: "tucked in", why: "Tucking in shows off your waist and lengthens your legs." },
        either:   { tuck: "tucked in or half-tucked", why: "Tucking in marks your waist and lengthens your legs." }
      }
    },

    /* 3. COAT — by height band, then bottom type */
    coats: {
      petite: {
        wide:     { text: "Cropped or waist-length wool jacket",
                    why: "A short jacket keeps your waist on show, so wide trousers don't swamp you." },
        flare:    { text: "Cropped or waist-length jacket, or a belted coat to the knee",
                    why: "A short jacket shows off your waist over a flare; if you want a longer coat, cinch it at the waist." },
        straight: { text: "Knee-length coat",
                    why: "A knee-length coat keeps your proportions without cutting your leg." },
        slim:     { text: "Knee-length coat",
                    why: "A knee-length coat keeps your proportions without cutting your leg." },
        skirt:    { text: "Cropped jacket or a coat that just covers the skirt hem",
                    why: "Coat and skirt ending together keeps one clean line." }
      },
      regular: {
        wide:     { text: "[DRAFT: coat for regular height + wide leg]", why: "" },
        flare:    { text: "[DRAFT: coat for regular height + flare]", why: "" },
        straight: { text: "[DRAFT: coat for regular height + straight leg]", why: "" },
        slim:     { text: "[DRAFT: coat for regular height + slim leg]", why: "" },
        skirt:    { text: "[DRAFT: coat for regular height + skirt]", why: "" }
      },
      tall: {
        wide:     { text: "[DRAFT: coat for tall height + wide leg]", why: "" },
        flare:    { text: "[DRAFT: coat for tall height + flare]", why: "" },
        straight: { text: "[DRAFT: coat for tall height + straight leg]", why: "" },
        slim:     { text: "[DRAFT: coat for tall height + slim leg]", why: "" },
        skirt:    { text: "[DRAFT: coat for tall height + skirt]", why: "" }
      },
      longCoatNote: {
        petite: "Love a long coat? Wear it over one colour, head to toe.",
        regular: "",
        tall: ""
      }
    },

    /* 4. SHOE — calves first, then bottom type */
    shoes: {
      calves:   { text: "Block heel with no ankle strap",
                  why: "A block heel and an open ankle keep the line from leg to foot unbroken." },
      wide:     { text: "Block heel or platform",
                  why: "The extra height lets a very wide leg fall long.",
                  note: "Hem your trousers so they nearly touch the floor in these shoes." },
      flare:    { text: "Block heel or platform",
                  why: "Height under the flare lets the hem fall long.",
                  note: "Hem your trousers so they nearly touch the floor in these shoes." },
      straight: { text: "Pointed heel or flat",
                  why: "A pointed toe carries the line of a straight leg further." },
      slim:     { text: "Pointed heel or flat",
                  why: "A pointed toe carries the line of a slim leg further." },
      skirt:    { text: "Knee boot or pointed flat",
                  why: "Both keep your leg line long under a skirt." }
    },
    shoeColour: {
      trousers: "in the same colour as your trousers, to lengthen your leg",
      skirt:    "in the same colour as your tights or skirt, to lengthen your leg"
    }
  },

  /* ------------------------------------------------------------------- RESULTS PAGE COPY */
  results: {
    maxRules: 5,
    capsuleNote: "Capsule wardrobes are coming soon. We'll let you know when they're ready.",
    privateNote: "Your answers are private. They stay on this device for now."
  }
};
