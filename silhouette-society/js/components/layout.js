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

  // Logo mark: the posing woman from assets/logo (round 3, concept B/C)
  var MARK = '<svg class="logo-mark" viewBox="36 6 128 382" aria-hidden="true" focusable="false"><ellipse cx="100" cy="40" rx="60" ry="8" fill="currentColor"/><path d="M78 40 Q80 12 100 11 Q120 12 122 40 Z" fill="currentColor"/><circle cx="100" cy="52" r="15" fill="currentColor"/><rect x="95" y="60" width="10" height="16" fill="currentColor"/><path d="M105 72 L128 80 C134 110 136 150 134 196 L127 198 C126 160 124 124 120 104 C118 124 114 140 112 152 C120 170 124 180 124 190 L140 384 L104 384 L101 236 L99 236 L96 384 L60 384 L76 190 C76 180 80 170 88 152 C86 140 82 124 80 104 L60 134 L82 164 L80 176 L44 140 C52 110 60 88 72 80 L95 72 Z" fill="currentColor"/></svg>';

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="wrap header-inner">' +
        '<a class="logo" href="' + root + 'index.html">' + MARK + '<span>The Silhouette <em>Society</em></span></a>' +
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
        '<p class="logo logo-light">' + MARK + '<span>The Silhouette <em>Society</em></span></p>' +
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
