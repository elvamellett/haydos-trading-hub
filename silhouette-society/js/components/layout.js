/* Shared header and footer. In Next.js this becomes app/layout.tsx.
   Each page sets <body data-root="" or "../"> and data-page="home" etc. */
window.SS = window.SS || {};

(function () {
  var body = document.body;
  var root = body.getAttribute("data-root") || "";
  var page = body.getAttribute("data-page") || "";

  var links = [
    { id: "quiz", href: "quiz.html", label: "Find your fit" },
    { id: "shapes", href: "body-shapes.html", label: "Body shapes" },
    { id: "guides", href: "guides/jeans.html", label: "Style guides" },
    { id: "size", href: "shop-my-size.html", label: "Shop my size" },
    { id: "journal", href: "journal/index.html", label: "Journal" }
  ];

  function nav(cls) {
    return links.map(function (l) {
      var current = l.id === page ? ' aria-current="page"' : "";
      return '<a class="' + cls + '" href="' + root + l.href + '"' + current + ">" + l.label + "</a>";
    }).join("");
  }

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap header-inner">' +
        '<a class="logo" href="' + root + 'index.html"><span>The Silhouette <em>Society</em></span></a>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="menu-icon" aria-hidden="true"></span><span class="sr-only">Menu</span></button>' +
        '<nav id="site-nav" class="site-nav" aria-label="Main">' + nav("nav-link") + "</nav>" +
      "</div>";
    var btn = header.querySelector(".menu-btn");
    var navEl = header.querySelector(".site-nav");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      navEl.classList.toggle("is-open", !open);
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap">' +
        '<p class="logo logo-light"><span>The Silhouette <em>Society</em></span></p>' +
        '<p class="footer-tag">Dress for your shape. Not the trend.</p>' +
        '<nav class="footer-nav" aria-label="Footer">' + nav("footer-link") +
          '<a class="footer-link" href="' + root + 'index.html#membership">Membership</a>' +
        "</nav>" +
        '<p class="footer-small">© <span data-year></span> The Silhouette Society · [CONTACT EMAIL] · ' +
          '<a class="footer-link-inline" href="#">[PRIVACY POLICY]</a> · ' +
          '<a class="footer-link-inline" href="#">[TERMS]</a></p>' +
      "</div>";
    var y = footer.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  if (window.SS.silhouette) window.SS.silhouette.hydrate(document);
  if (window.SS.video) window.SS.video.hydrate(document);
})();
