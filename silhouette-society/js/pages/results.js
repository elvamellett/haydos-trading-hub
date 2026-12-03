/* Results page: silhouette, rules, outfit formula, video, try-on placeholder, membership.
   Add ?example=1 to the URL to preview with sample answers. */
(function () {
  var R = window.SS.RULES, sil = window.SS.silhouette;
  var el = document.getElementById("results");

  var EXAMPLE = {
    goals: ["shape", "size"], shoeSize: "2", shoeHard: "yes", fitNeeds: ["small-waist"], height: "5-0-5-2", shape: "pear", side: "flat", torso: "balanced",
    showOff: ["waist"], playDown: ["neck", "thighs", "arms"]
  };

  var isExample = /[?&]example=1/.test(window.location.search);
  var a = isExample ? EXAMPLE : window.SS.storage.get("quiz");

  if (!a || !a.shape || !a.height) {
    el.innerHTML =
      '<section class="wrap narrow empty">' +
        '<p class="eyebrow">Your results</p>' +
        "<h1>Let's find your fit</h1>" +
        '<p class="lead center-block">Take the two-minute quiz and your results will appear here.</p>' +
        '<p><a class="btn" href="quiz.html">Find your fit</a></p>' +
        '<p><a class="text-link" href="results.html?example=1">See an example result</a></p>' +
      "</section>";
    return;
  }

  var res = window.SS.outfit.build(a);
  var bandId = res.height.band;
  var goals = a.goals || (a.goal === "both" ? ["shape", "capsule"] : [a.goal]);
  var capsule = goals.indexOf("capsule") > -1;
  var needs = window.SS.matchSizes(a);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var html = "";

  // 1. Silhouette + shape
  html +=
    '<section class="result-hero bone"><div class="wrap result-grid">' +
      '<div class="result-figure">' + sil.svg({ shape: a.shape, torso: a.torso, label: "Your silhouette: " + res.shape.name }) + "</div>" +
      "<div>" +
        '<p class="eyebrow">' + (isExample ? "Example result" : "Your results") + "</p>" +
        "<h1>" + esc(res.shape.name) + "</h1>" +
        '<p class="lead">' + esc(res.shape.summary) + "</p>" +
        '<div class="result-meta">' +
          '<span class="tag">' + esc(res.band.name) + "</span>" +
          '<span class="tag">' + esc(res.height.label) + "</span>" +
          (R.sideProfiles[a.side] ? '<span class="tag">' + esc(R.sideProfiles[a.side].name) + "</span>" : "") +
          (R.torso[a.torso] ? '<span class="tag">' + esc(R.torso[a.torso].name) + "</span>" : "") +
        "</div>" +
        (capsule ? '<p class="small muted mt-24">' + esc(R.results.capsuleNote) + "</p>" : "") +
      "</div>" +
    "</div></section>";

  // 2. Personal rules
  html +=
    '<section class="section"><div class="wrap narrow">' +
      '<p class="eyebrow">Your rules</p><h2>' + res.rules.length + " rules for you</h2>" +
      '<ol class="rules">' + res.rules.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol>" +
    "</div></section>";

  // 3. Outfit formula (shown top → shoe; built bottom first)
  html +=
    '<section class="section bone"><div class="wrap">' +
      '<div class="section-head"><p class="eyebrow">Your outfit formula</p><h2>One outfit, head to toe</h2>' +
      '<p class="outfit-order">We start with the bottom, then build the top, coat and shoe around it.</p></div>' +
      '<div class="outfit">' + res.outfit.map(function (item) {
        return '<article class="card card-outline outfit-item">' +
          '<p class="eyebrow">' + item.label + "</p>" +
          "<h3>" + esc(item.text) + "</h3>" +
          (item.why ? "<p>" + esc(item.why) + "</p>" : "") +
          (item.note ? '<p class="note">' + esc(item.note) + "</p>" : "") +
        "</article>";
      }).join("") + "</div>" +
    "</div></section>";

  // 3a. Wardrobe guide: tops, bottoms, rise, coats, shoes, pairings, avoid list
  var W = window.SS.WARDROBE, G = window.SS.wardrobe.build(a, res.bottom.type);
  var L = W.ratingLabels;
  function cards(group, opts) {
    opts = opts || {};
    return '<div class="g-grid' + (opts.tall ? " g-grid-tall" : "") + '">' + group.items.map(function (it) {
      return '<article class="g-card rate-' + it.rating + '">' +
        '<div class="g-pic' + (opts.tall ? " g-pic-tall" : "") + '">' + window.SS.garments.svg(it.draw, { shape: a.shape, label: it.name }) + "</div>" +
        '<div class="g-body"><div class="g-head"><h4>' + esc(it.name) + '</h4><span class="rate rate-' + it.rating + '">' + esc(L[it.rating]) + "</span></div>" +
        "<p>" + esc(it.why) + "</p></div></article>";
    }).join("") + "</div>";
  }
  function head(id, group) {
    return '<div class="section-head" id="' + id + '"><h2>' + esc(group.title) + "</h2>" +
      (group.intro ? '<p class="muted">' + esc(group.intro) + "</p>" : "") + "</div>";
  }

  html +=
    '<section class="section"><div class="wrap">' +
      '<div class="section-head"><p class="eyebrow">Your wardrobe guide</p><h2>What to wear, and what to skip</h2>' +
      '<ul class="rate-key" aria-label="Rating key">' +
        '<li><span class="rate rate-wear">' + L.wear + "</span> works for you</li>" +
        '<li><span class="rate rate-try">' + L.try + "</span> can work, with the tip</li>" +
        '<li><span class="rate rate-skip">' + L.skip + "</span> stay away</li></ul></div>" +
      '<nav class="toc g-toc" aria-label="Wardrobe guide sections">' +
        '<a href="#g-tops">Tops</a><a href="#g-bottoms">Bottoms</a><a href="#g-coats">Coats</a><a href="#g-shoes">Shoes</a><a href="#g-avoid">Avoid</a></nav>' +
      head("g-tops", G.tops) + cards(G.tops) +
      head("g-bottoms", G.bottoms) + cards(G.bottoms) +
      '<h3 class="g-sub">' + esc(G.rises.title) + '</h3><p class="muted">' + esc(G.rises.intro) + "</p>" + cards(G.rises) +
      (G.hem ? '<div class="callout"><p>' + esc(G.hem) + "</p></div>" : "") +
      head("g-coats", G.coats) + cards(G.coats, { tall: true }) +
      '<h3 class="g-sub">' + esc(G.coatShapes.title) + "</h3>" + cards(G.coatShapes, { tall: true }) +
      (G.longCoat ? '<div class="longcoat dark"><p class="eyebrow">' + esc(G.longCoat.title) + "</p>" +
        (G.longCoat.intro ? "<p>" + esc(G.longCoat.intro) + "</p>" : "") +
        "<ul>" + G.longCoat.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" : "") +
      head("g-shoes", G.shoes) + cards(G.shoes) +
      '<div class="avoid-grid" id="g-avoid">' +
        '<div class="card"><h2 class="h3">' + esc(W.pairings.title) + '</h2><ul class="plain-list">' +
          G.pairings.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="card"><h2 class="h3">' + esc(W.avoid.title) + '</h2><p class="muted small">' + esc(W.avoid.intro) + '</p><ul class="plain-list">' +
          (G.avoid.length ? G.avoid.map(function (x) {
            return "<li><strong>" + esc(x.name) + '</strong> <span class="muted">(' + esc(x.kind.toLowerCase()) + ")</span> — " + esc(x.why) + "</li>";
          }).join("") : "<li>Nothing! Everything works for you with the right tip.</li>") + "</ul></div>" +
      "</div>" +
    "</div></section>";

  // 3b. Shop my size (only if they asked for it)
  if (needs.length) {
    html +=
      '<section class="section"><div class="wrap narrow">' +
        '<p class="eyebrow">Shop my size</p><h2>Brands that stock your size</h2>' +
        '<div class="size-picks">' + needs.map(function (c) {
          return "<div>" +
            '<div class="size-head">' + window.SS.icons.category(c) +
              '<div><h3 class="mb-0">' + esc(c.name) + '</h3><p class="eyebrow mb-0">' + esc(c.range) + "</p></div></div>" +
            '<ul class="link-list">' + c.brands.filter(function (b) { return b.name.charAt(0) !== "["; }).slice(0, 3).map(function (b) {
              return '<li><a href="shop-my-size.html?need=' + c.id + '">' + esc(b.name) +
                ' <span class="small muted">' + esc(b.sizes) + "</span></a></li>";
            }).join("") + "</ul>" +
          "</div>";
        }).join("") + "</div>" +
        '<p class="mt-24"><a class="btn btn-outline" href="shop-my-size.html?need=' +
          needs.map(function (c) { return c.id; }).join(",") + '">See all brands for your size</a></p>' +
      "</div></section>";
  }

  // 4. TikTok matched to shape
  html +=
    '<section class="section"><div class="wrap narrow">' +
      '<p class="eyebrow">Watch</p><h2>Styling a ' + esc(res.shape.name.toLowerCase()) + " shape</h2>" +
      '<div class="videos" data-tiktok-shape="' + esc(a.shape) + '"><div data-tiktok="' + esc(res.shape.tiktok) + '"></div></div>' +
    "</div></section>";

  // 5. Future interactive try-on figure (members)
  html +=
    '<section class="section-tight"><div class="wrap">' +
      '<div class="tryon dark">' +
        '<div class="tryon-figure">' + sil.svg({ shape: a.shape, torso: a.torso, label: "Try-on figure preview" }) + "</div>" +
        "<div>" +
          '<p class="eyebrow">Members · Coming soon</p>' +
          "<h2>Try it on your silhouette</h2>" +
          "<p>[PLACEHOLDER: interactive try-on figure] Pick tops, bottoms, coats and shoes and see them on your own shape, each with a rating.</p>" +
          '<div class="tryon-tabs" role="group" aria-label="Try-on categories (coming soon)">' +
            ["Tops", "Bottoms", "Coats", "Shoes"].map(function (t) {
              return '<button type="button" class="btn btn-outline" aria-disabled="true" disabled>' + t + "</button>";
            }).join("") +
          "</div>" +
          '<ul class="ratings" aria-label="Rating key">' +
            "<li>Green · works for you</li><li>Amber · works with a tweak</li><li>Red · try something else</li>" +
          "</ul>" +
        "</div>" +
      "</div>" +
    "</div></section>";

  // 6. Membership teaser
  html +=
    '<section class="section"><div class="wrap">' +
      '<div class="member dark">' +
        '<div><p class="eyebrow">Membership · Coming soon</p><h2>Get more from your shape</h2>' +
          '<p class="price">€4<small> / month</small></p></div>' +
        "<div><ul>" +
          "<li>The try-on figure for tops, bottoms, coats and shoes</li>" +
          "<li>Every style guide, matched to your results</li>" +
          "<li>[MEMBERSHIP BENEFIT]</li>" +
        "</ul>" +
        '<button type="button" class="btn" disabled aria-disabled="true">Join — coming soon</button>' +
        '<p class="small mt-24">' + (isExample ? "Take the quiz to join the list." : "You\'re on the list. We\'ll email you when membership opens.") + "</p></div>" +
      "</div>" +
      '<p class="center mt-40"><a class="text-link" href="quiz.html">Retake the quiz</a> · <a class="text-link" href="body-shapes.html">Read about all five shapes</a></p>' +
    "</div></section>";

  el.innerHTML = html;
  window.SS.video.hydrate(el);
  window.SS.track("results_viewed", { shape: a.shape, band: bandId, example: isExample });
})();
