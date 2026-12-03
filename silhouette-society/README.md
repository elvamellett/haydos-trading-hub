# The Silhouette Society (thesilhouettesociety.com) — first draft

Website: https://thesilhouettesociety.com

Plain HTML, CSS and JavaScript. No backend, logins or payments yet.

## Pages

| Page | File |
|---|---|
| Homepage | `index.html` |
| Quiz | `quiz.html` |
| Results | `results.html` (add `?example=1` to see a sample result) |
| Body shapes | `body-shapes.html` |
| Style guide: jeans | `guides/jeans.html` |
| Shop my size | `shop-my-size.html` (add e.g. `?need=small-feet` to open on one size) |
| Journal | `journal/index.html`, `journal/hem-lengths.html`, `journal/longer-legs.html` |

## Where to edit things

- **All quiz wording, style rules and outfit logic:** `js/data/rules.js`. Edit the text in quotes; leave the ids alone.
- **Wardrobe guide on the results page (tops, bottoms, rise, coats, shoes, "don't wear together", "stay away from", "want a longer coat?"):** `js/data/wardrobe.js`. Each piece is rated Wear / Try / Skip by rules at the top of its entry — the first matching rule wins.
- **Shop my size questions and brands:** `js/data/sizes.js`. The shoe follow-up is asked for UK 3 and under or UK 9 and over (`smallMax` / `largeMin`). Copy a brand block to add a brand, or a category to add a new fit option. Every size range there came from a quick web search — check each on the brand's own site and fill in `checked` with the date before going live.
- **Neckline for "neck and chin":** in `js/data/rules.js`, set `settings.neckLead` to `"turtleneck"` or `"vneck"`.
- **Colours, fonts, spacing:** the top of `css/styles.css`.
- **Header and footer (all pages):** `js/components/layout.js`.
- **TikTok placeholders:** any `<div data-tiktok="...">`. Put the label in the quotes. Real embeds will go in `js/components/video.js`.

## Folder layout

```
css/styles.css            design tokens + all styles (mobile-first)
js/data/rules.js          ALL editable wording and rules
js/data/sizes.js          Shop my size categories + brands
js/data/wardrobe.js       wardrobe guide: every top, bottom, coat and shoe with Wear/Try/Skip rules
js/lib/conditions.js      the "when" checker shared by all rules
js/lib/wardrobe.js        rates each piece for a person
js/lib/garments.js        clothing drawings (SVG)
js/lib/silhouette.js      draws the body silhouettes as inline SVG
js/lib/outfit.js          turns quiz answers into rules + outfit (bottom → top → coat → shoe)
js/lib/storage.js         saves quiz answers on the device   → later: Supabase
js/lib/analytics.js       SS.track(...) stub                  → later: PostHog
js/lib/email.js           email sign-up stub                  → later: Klaviyo
js/components/layout.js   shared header + footer              → later: Next.js layout
js/components/video.js    TikTok placeholders
js/pages/*.js             one script per page                 → later: Next.js pages
```

## Moving to Next.js later

- Each HTML page becomes a route (`/quiz`, `/results`, `/guides/jeans`, `/journal/...`).
- `js/data/rules.js` can be copied over as-is (export the object).
- `js/lib/*` become small modules. Storage, analytics and email already sit behind one function each, so Supabase, PostHog and Klaviyo can replace them without touching the pages.
- Stripe is not wired in yet. The membership buttons are placeholders.

## Logo

Files live in `assets/logo/`:

- `logo-light.svg`: full logo for light backgrounds (the posing woman in front of a pale SS)
- `logo-dark.svg`: full logo on black, with a Champagne SS
- `mark.svg`: the figure on its own
- `icon.svg`: the browser tab and app icon

The header and footer draw the figure inline from `js/components/layout.js` (`MARK`), so it takes the text colour.

The logo text uses Instrument Serif. Before sending the SVGs to a printer, convert the text to outlines in a design tool.
