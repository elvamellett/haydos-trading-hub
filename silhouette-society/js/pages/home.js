/* Homepage: hero figures + sideways body-shape row, built from js/data/rules.js */
(function () {
  var R = window.SS.RULES, sil = window.SS.silhouette;
  var ids = Object.keys(R.shapes);

  var hero = document.getElementById("hero-figures");
  if (hero) {
    hero.innerHTML = ["pear", "rectangle", "hourglass", "inverted-triangle", "round"].map(function (id) {
      return sil.svg({ shape: id, label: R.shapes[id].name });
    }).join("");
  }

  var row = document.getElementById("shape-row");
  if (row) {
    row.innerHTML = ids.map(function (id) {
      var s = R.shapes[id];
      return '<a role="listitem" class="card card-outline shape-card" href="body-shapes.html#' + id + '">' +
        sil.svg({ shape: id, label: s.name + " body shape" }) +
        "<h3>" + s.name + "</h3><p>" + s.summary + "</p></a>";
    }).join("");
  }

  var sizes = document.getElementById("size-teaser-links");
  if (sizes && window.SS.SIZES) {
    sizes.innerHTML = window.SS.SIZES.categories.filter(function (c) { return c.featured; }).map(function (c) {
      return '<a class="size-link" href="shop-my-size.html?need=' + c.id + '">' + window.SS.icons.category(c) +
        '<span><strong>' + c.name + '</strong><br><span class="small muted">' + c.range + "</span></span></a>";
    }).join("") + '<a class="btn" href="shop-my-size.html">See all brands</a>';
  }
})();
