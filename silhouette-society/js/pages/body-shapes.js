/* Body shapes page — content comes from js/data/rules.js */
(function () {
  var R = window.SS.RULES, sil = window.SS.silhouette;
  var ids = Object.keys(R.shapes);

  document.getElementById("shape-toc").innerHTML = ids.map(function (id) {
    return '<li><a href="#' + id + '">' + R.shapes[id].name + "</a></li>";
  }).join("");

  document.getElementById("shape-list").innerHTML = ids.map(function (id) {
    var s = R.shapes[id];
    return '<article class="shape-row" id="' + id + '">' +
      '<div class="shape-figure">' + sil.svg({ shape: id, label: s.name + " body shape" }) + "</div>" +
      "<div>" +
        "<h2>" + s.name + "</h2>" +
        '<p class="lead">' + s.summary + "</p>" +
        '<dl class="shape-facts">' +
          "<dt>How to tell</dt><dd>" + s.howToTell + "</dd>" +
          "<dt>Show off</dt><dd>" + s.showOff + "</dd>" +
          "<dt>Simple rules</dt>" + s.rules.map(function (r) { return "<dd>" + r + "</dd>"; }).join("") +
        "</dl>" +
        '<div class="videos"><div data-tiktok="' + s.tiktok + '"></div></div>' +
      "</div>" +
    "</article>";
  }).join("");

  document.getElementById("profile-list").innerHTML = Object.keys(R.sideProfiles).map(function (id) {
    var p = R.sideProfiles[id];
    return '<div class="card card-outline profile-card">' +
      sil.svg({ view: "side", profile: id, label: p.name + " side profile" }) +
      "<h3>" + p.name + "</h3><p>" + p.rule + "</p></div>";
  }).join("");

  window.SS.video.hydrate(document);
})();
