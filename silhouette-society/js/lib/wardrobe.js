/* Rates every piece in js/data/wardrobe.js for one person's answers. Logic only. */
window.SS = window.SS || {};
(function () {
  var ORDER = { wear: 0, try: 1, skip: 2 };

  function rate(item, a, extra) {
    for (var i = 0; i < (item.rules || []).length; i++) {
      var r = item.rules[i];
      if (window.SS.when(r.when, a, extra)) return { rating: r.rating, why: r.why };
    }
    return { rating: item.base.rating, why: item.base.why };
  }

  function group(section, a, extra) {
    var items = section.items.map(function (item, i) {
      var r = rate(item, a, extra);
      return { id: item.id, name: item.name, draw: item.draw, rating: r.rating, why: r.why, i: i };
    });
    items.sort(function (x, y) { return (ORDER[x.rating] - ORDER[y.rating]) || (x.i - y.i); });
    return { title: section.title, intro: section.intro || "", items: items };
  }

  function build(a, bottomType) {
    var W = window.SS.WARDROBE, extra = { bottomType: bottomType };
    var band = (window.SS.RULES.heights.filter(function (h) { return h.id === a.height; })[0] || {}).band || "petite";
    var out = {
      tops: group(W.tops, a, extra),
      bottoms: group(W.bottoms, a, extra),
      rises: group(W.rises, a, extra),
      coats: group(W.coats, a, extra),
      coatShapes: group(W.coatShapes, a, extra),
      shoes: group(W.shoes, a, extra),
      longCoat: W.longCoat[band],
      hem: (W.hems.filter(function (h) { return window.SS.when(h.when, a, extra); })[0] || {}).text || ""
    };
    var seen = {};
    out.pairings = W.pairings.items.filter(function (p) {
      if (!window.SS.when(p.when, a, extra) || seen[p.text]) return false;
      seen[p.text] = true; return true;
    }).slice(0, W.pairings.max).map(function (p) { return p.text; });
    out.avoid = [];
    [["tops", "Top"], ["bottoms", "Bottom"], ["rises", "Rise"], ["coats", "Coat"], ["coatShapes", "Coat"], ["shoes", "Shoe"]].forEach(function (k) {
      out[k[0]].items.forEach(function (it) {
        if (it.rating === "skip") out.avoid.push({ kind: k[1], name: it.name, why: it.why });
      });
    });
    return out;
  }

  window.SS.wardrobe = { build: build, rate: rate };
})();
