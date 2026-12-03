/* =====================================================================
   THE SILHOUETTE SOCIETY — SHOP MY SIZE (edit the brands here)
   ---------------------------------------------------------------------
   Brands for sizes that are hard to find on the high street.
   To add a brand, copy one { ... } block, paste it into the right list
   and change the text. To add a new size need, copy a whole category.

   IMPORTANT: these were gathered from a quick web search in Dec 2026.
   Check every size range on the brand's own website before publishing,
   then fill in "checked" with the date you checked it.
   ===================================================================== */

window.SS = window.SS || {};

window.SS.SIZES = {

  intro: "Brands that go smaller or bigger than the high street. Always check the brand's own size guide before you buy — sizes vary from brand to brand.",

  // Shown under each brand when "checked" is empty
  uncheckedLabel: "[SIZE RANGE TO CHECK]",

  categories: [

    /* ------------------------------------------------------------- SMALL FEET */
    {
      id: "small-feet",
      name: "Small feet",
      range: "UK 3 and under",
      icon: "shoe-small",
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
          url: "https://www.harrietwilde.com/collections/petite-shoes", checked: "" },
        { name: "[BRAND NAME]", sells: "[WHAT THEY SELL]", sizes: "[SIZE RANGE]", url: "", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- LARGE FEET */
    {
      id: "large-feet",
      name: "Larger feet",
      range: "UK 8 and over",
      icon: "shoe-large",
      tip: "Heels above a UK 8 are hard to find in shops. Specialist brands design for longer feet, rather than just scaling up a smaller shoe.",
      brands: [
        { name: "CoIX", sells: "Heels, boots and sandals",
          sizes: "Heels and boots UK 9–11, flat sandals to UK 12",
          url: "", checked: "" },
        { name: "Sante + Wade", sells: "Heels, boots and flats",
          sizes: "UK 4–11, in medium and wide fits",
          url: "", checked: "" },
        { name: "Crispins Shoes", sells: "Women's shoes in larger sizes",
          sizes: "UK 8–12",
          url: "https://crispinsshoes.com", checked: "" },
        { name: "Steve Madden UK", sells: "Heels, boots and trainers",
          sizes: "Most styles in UK 9; some in 9.5, 10.5 and 11.5",
          url: "", checked: "" },
        { name: "Emmy London", sells: "Occasion and bridal heels",
          sizes: "Up to EU 43 (UK 10)",
          url: "https://www.emmylondon.com", checked: "" }
      ]
    },

    /* ------------------------------------------------------------- SMALL WAIST */
    {
      id: "small-waist",
      name: "Small waist",
      range: "Under 25\"",
      icon: "waist",
      tip: "Under about 22\", most ranges won't go small enough. Buy for your hips and have a tailor take in the waist — it's a quick, simple alteration.",
      brands: [
        { name: "ASOS Petite", sells: "Jeans, trousers and skirts",
          sizes: "From UK 4 (23\" waist on its size chart)",
          url: "https://www.asos.com/discover/size-charts/women/jeans-trousers-leggings", checked: "" },
        { name: "Whistles Petite", sells: "Jeans and trousers",
          sizes: "From size 24 (UK 4)",
          url: "https://www.whistles.com", checked: "" },
        { name: "Levi's", sells: "Jeans",
          sizes: "Some styles in size 00 (about 22.5–23.5\" on its chart)",
          url: "", checked: "" },
        { name: "Good American", sells: "Jeans",
          sizes: "Some styles from size 00",
          url: "", checked: "" },
        { name: "Shopbop", sells: "Jeans from many brands",
          sizes: "Size filter goes down to 22 and 00/XXS",
          url: "https://www.shopbop.com", checked: "" }
      ]
    }
  ],

  suggest: {
    title: "Know a brand we're missing?",
    text: "Tell us about brands that go smaller or bigger than the high street. We check every size range before we add it.",
    email: "[CONTACT EMAIL]"
  }
};
