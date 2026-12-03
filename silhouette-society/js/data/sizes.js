/* =====================================================================
   THE SILHOUETTE SOCIETY — SHOP MY SIZE (edit the wording and brands here)
   ---------------------------------------------------------------------
   These quiz questions only appear if someone picks "Shop my size":
     1. "What's your shoe size?"
     2. "Do you find it hard to find shoes or heels that fit?"
        — only asked if their size is UK 3 or under, or UK 9 or over
        (change smallMax / largeMin below to move those lines)
     3. "Is anything else hard to fit?" — the fit options below

   To add a brand, copy one { ... } block and change the text.
   To add a new fit option, copy a whole category with quiz: "fit".

   IMPORTANT: the brands were gathered from a quick web search in
   Dec 2026. Check every one on the brand's own website before
   publishing, then fill in "checked" with the date you checked it.
   ===================================================================== */

window.SS = window.SS || {};

window.SS.SIZES = {

  intro: "Brands for the sizes the high street skips. Always check the brand's own size guide before you buy — sizes vary from brand to brand.",
  uncheckedLabel: "[SIZE RANGE TO CHECK]",

  /* ------------------------------------------------------------- QUIZ: SHOE SIZE */
  shoeQuestion: {
    title: "What's your shoe size?",
    help: "Your usual UK size.",
    sizes: [
      { id: "1",  label: "UK 1 or under", uk: 1 },
      { id: "2",  label: "UK 2",  uk: 2 },
      { id: "3",  label: "UK 3",  uk: 3 },
      { id: "4",  label: "UK 4",  uk: 4 },
      { id: "5",  label: "UK 5",  uk: 5 },
      { id: "6",  label: "UK 6",  uk: 6 },
      { id: "7",  label: "UK 7",  uk: 7 },
      { id: "8",  label: "UK 8",  uk: 8 },
      { id: "9",  label: "UK 9",  uk: 9 },
      { id: "10", label: "UK 10", uk: 10 },
      { id: "11", label: "UK 11 or over", uk: 11 }
    ],
    smallMax: 3,  // UK 3 and under → asked the follow-up, matched to "Small feet"
    largeMin: 9   // UK 9 and over → asked the follow-up, matched to "Larger feet"
  },

  shoeFollowUp: {
    title: "Do you find it hard to find shoes or heels that fit?",
    help: "Pick one.",
    options: [
      { id: "yes",       label: "Yes, often",    showBrands: true },
      { id: "sometimes", label: "Sometimes",     showBrands: true },
      { id: "no",        label: "No, not really", showBrands: false }
    ]
  },

  /* ------------------------------------------------------------- QUIZ: OTHER FIT */
  fitQuestion: {
    title: "Is anything else hard to fit?",
    help: "Tap any that sound like you. If nothing does, skip."
  },

  /* =====================================================================
     CATEGORIES
     quiz: "shoe" → matched from the shoe questions
     quiz: "fit"  → shown as a card in "Is anything else hard to fit?"
     figure: how the picture card is drawn (shape + highlighted area)
     featured: true → shown on the homepage
     ===================================================================== */
  categories: [

    /* ------------------------------------------------------------- SMALL FEET */
    {
      id: "small-feet", quiz: "shoe", featured: true,
      name: "Small feet", range: "UK 3 and under", icon: "shoe-small",
      tip: "Many high-street brands start at a UK 3 or 4. Look for specialists, and check the length in centimetres, as an EU 35 isn't always a true UK 2.",
      brands: [
        { name: "Koi Footwear", sells: "Heels, boots, flats and trainers",
          sizes: "Has collections for UK 1 and UK 2",
          url: "https://www.koifootwear.com/collections/small-sizes-uk-2", checked: "" },
        { name: "Pretty Small Shoes", sells: "Heels, flats and boots",
          sizes: "Specialises in small sizes, around UK 1–3",
          url: "https://www.pretty-small-shoes.com", checked: "" },
        { name: "Harriet Wilde", sells: "Occasion and bridal shoes",
          sizes: "Petite range from UK 2",
          url: "https://www.harrietwilde.com/collections/petite-shoes", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- LARGER FEET */
    {
      id: "large-feet", quiz: "shoe", featured: true,
      name: "Larger feet", range: "UK 9 and over", icon: "shoe-large",
      tip: "Heels above a UK 8 are hard to find in shops. Specialist brands design for longer feet, rather than just scaling up a smaller shoe.",
      brands: [
        { name: "CoIX", sells: "Heels, boots and sandals",
          sizes: "Heels and boots UK 9–11, flat sandals to UK 12", url: "", checked: "" },
        { name: "Sante + Wade", sells: "Heels, boots and flats",
          sizes: "UK 4–11, in medium and wide fits", url: "", checked: "" },
        { name: "Crispins Shoes", sells: "Women's shoes in larger sizes",
          sizes: "UK 8–12", url: "https://crispinsshoes.com", checked: "" },
        { name: "Steve Madden UK", sells: "Heels, boots and trainers",
          sizes: "Most styles in UK 9; some in 9.5, 10.5 and 11.5", url: "", checked: "" },
        { name: "Emmy London", sells: "Occasion and bridal heels",
          sizes: "Up to EU 43 (UK 10)", url: "https://www.emmylondon.com", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- SMALL WAIST */
    {
      id: "small-waist", quiz: "fit", featured: true,
      name: "Small waist", range: "24\" or under",
      figure: { shape: "hourglass", highlight: ["waist"] },
      tip: "Under about 22\", most ranges won't go small enough. Buy for your hips and have a tailor take in the waist — it's a quick, simple alteration.",
      brands: [
        { name: "ASOS Petite", sells: "Jeans, trousers and skirts",
          sizes: "From UK 4 (23\" waist on its size chart)",
          url: "https://www.asos.com/discover/size-charts/women/jeans-trousers-leggings", checked: "" },
        { name: "Whistles Petite", sells: "Jeans and trousers",
          sizes: "From size 24 (UK 4)", url: "https://www.whistles.com", checked: "" },
        { name: "Levi's", sells: "Jeans",
          sizes: "Some styles in size 00 (about 22.5–23.5\" on its chart)", url: "", checked: "" },
        { name: "Good American", sells: "Jeans",
          sizes: "Some styles from size 00", url: "", checked: "" },
        { name: "Shopbop", sells: "Jeans from many brands",
          sizes: "Size filter goes down to 22 and 00/XXS", url: "https://www.shopbop.com", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- SMALL HIPS */
    {
      id: "small-hips", quiz: "fit",
      name: "Small hips", range: "Narrow through the hip",
      figure: { shape: "inverted-triangle", highlight: ["hips"] },
      tip: "Look for straight and slim cuts labelled \"straight fit\" or \"boyish\", rather than \"curvy\". If the waist fits but the hips are loose, a tailor can take in the seat.",
      brands: [
        { name: "[BRAND NAME]", sells: "[WHAT THEY SELL]", sizes: "[SIZE RANGE]", url: "", checked: "" },
        { name: "[BRAND NAME]", sells: "[WHAT THEY SELL]", sizes: "[SIZE RANGE]", url: "", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- BROAD SHOULDERS */
    {
      id: "broad-shoulders", quiz: "fit", featured: true,
      name: "Broad shoulders", range: "Wider across the top",
      figure: { shape: "inverted-triangle", highlight: ["shoulders"] },
      tip: "Check the shoulder seam sits on your shoulder bone. Relaxed cuts, raglan sleeves and stretch fabrics give you room without sizing up everywhere.",
      brands: [
        { name: "[BRAND NAME]", sells: "[WHAT THEY SELL]", sizes: "[SIZE RANGE]", url: "", checked: "" },
        { name: "[BRAND NAME]", sells: "[WHAT THEY SELL]", sizes: "[SIZE RANGE]", url: "", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- LARGER BUST */
    {
      id: "large-bust", quiz: "fit",
      name: "Larger bust", range: "DD cup and up",
      figure: { shape: "hourglass", highlight: ["bust"] },
      tip: "Look for tops and dresses sold by cup size. Wrap styles adjust to your bust, and wider straps are more comfortable.",
      brands: [
        { name: "ASOS DESIGN Fuller Bust", sells: "Tops and dresses",
          sizes: "Made for cups DD–G", url: "https://www.asos.com/women/fuller-bust/cat/?cid=51467", checked: "" },
        { name: "Bitter Lollipop", sells: "Dresses",
          sizes: "Dresses designed for fuller busts", url: "", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- SHORTER LEGS */
    {
      id: "short-legs", quiz: "fit",
      name: "Shorter legs", range: "Inside leg 27\" or under",
      figure: { shape: "rectangle", highlight: ["legs"], torso: "longer" },
      tip: "Check the inside-leg measurement on the product page, not just the word \"petite\". Take your most-worn shoes to the tailor when you get trousers hemmed.",
      brands: [
        { name: "Yours Clothing Petite", sells: "Jeans",
          sizes: "Petite jeans with a 27\" inside leg, UK 8–28", url: "", checked: "" },
        { name: "Whistles Petite", sells: "Jeans and trousers",
          sizes: "Petite range in sizes 4–22", url: "https://www.whistles.com", checked: "" },
        { name: "Madewell", sells: "Jeans",
          sizes: "Petite fits, some with a 25\" inside leg", url: "", checked: "" },
        { name: "Levi's", sells: "Jeans",
          sizes: "Wedgie Straight Ankle has a 26\" inside leg", url: "", checked: "" }
      ]
    }
  ],

  suggest: {
    title: "Know a brand we're missing?",
    text: "Tell us about brands that go smaller or bigger than the high street. We check every size range before we add it.",
    email: "[CONTACT EMAIL]"
  }
};

/* Which categories match someone's quiz answers. Used by the results page. */
window.SS.matchSizes = function (a) {
  var D = window.SS.SIZES, out = [];
  var q = D.shoeQuestion;
  var size = q.sizes.filter(function (s) { return s.id === a.shoeSize; })[0];
  var follow = D.shoeFollowUp.options.filter(function (o) { return o.id === a.shoeHard; })[0];
  if (size && follow && follow.showBrands) {
    if (size.uk <= q.smallMax) out.push("small-feet");
    if (size.uk >= q.largeMin) out.push("large-feet");
  }
  (a.fitNeeds || []).forEach(function (id) { out.push(id); });
  return out.map(function (id) {
    return D.categories.filter(function (c) { return c.id === id; })[0];
  }).filter(Boolean);
};

/* Should the shoe follow-up question be asked? */
window.SS.askShoeFollowUp = function (shoeSizeId) {
  var q = window.SS.SIZES.shoeQuestion;
  var size = q.sizes.filter(function (s) { return s.id === shoeSizeId; })[0];
  return !!size && (size.uk <= q.smallMax || size.uk >= q.largeMin);
};
