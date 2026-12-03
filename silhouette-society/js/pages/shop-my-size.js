/* Shop my size page — brands come from js/data/sizes.js.
   ?need=small-feet (or large-feet, small-waist) opens on that size. */
(function () {
  var D = window.SS.SIZES, icons = window.SS.icons;
  var list = document.getElementById("size-list");
  var filters = document.getElementById("size-filters");
  var m = window.location.search.match(/[?&]need=([\w-]+)/);
  var active = m ? m[1].split(",") : [];

  document.getElementById("size-intro").textContent = D.intro;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function brandHTML(b) {
    var link = b.url
      ? '<a class="text-link" href="' + esc(b.url) + '" target="_blank" rel="noopener">Visit ' + esc(b.name) + '<span class="sr-only"> (opens in a new tab)</span></a>'
      : '<span class="small muted">[LINK]</span>';
    return '<article class="card card-outline brand-card">' +
      "<h3>" + esc(b.name) + "</h3>" +
      '<p class="brand-sells">' + esc(b.sells) + "</p>" +
      '<p class="brand-sizes">' + esc(b.sizes) + "</p>" +
      '<p class="small muted">' + (b.checked ? "Sizes checked " + esc(b.checked) : esc(D.uncheckedLabel)) + "</p>" +
      link + "</article>";
  }

  function render() {
    filters.innerHTML =
      '<button type="button" class="chip" aria-pressed="' + (active.length === 0) + '" data-need="">All</button>' +
      D.categories.map(function (c) {
        return '<button type="button" class="chip" aria-pressed="' + (active.indexOf(c.id) > -1) + '" data-need="' + c.id + '">' +
          esc(c.name) + "</button>";
      }).join("");

    list.innerHTML = D.categories.filter(function (c) {
      return active.length === 0 || active.indexOf(c.id) > -1;
    }).map(function (c) {
      return '<section class="size-group" id="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
        '<div class="size-head">' + icons.category(c) +
          '<div><h2 id="h-' + c.id + '">' + esc(c.name) + '</h2><p class="eyebrow mb-0">' + esc(c.range) + "</p></div></div>" +
        '<div class="callout"><p>' + esc(c.tip) + "</p></div>" +
        '<div class="grid grid-2">' + c.brands.map(brandHTML).join("") + "</div>" +
      "</section>";
    }).join("");
  }

  filters.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-need]");
    if (!btn) return;
    var id = btn.getAttribute("data-need");
    active = id ? [id] : [];
    render();
    window.SS.track("size_filter", { need: id || "all" });
  });

  var s = D.suggest;
  document.getElementById("size-suggest").innerHTML =
    "<h2>" + esc(s.title) + "</h2><p class=\"muted\">" + esc(s.text) + "</p>" +
    '<p class="mb-0"><a class="btn" href="mailto:' + esc(s.email) + '?subject=Brand%20suggestion">Suggest a brand</a></p>';

  render();
})();
