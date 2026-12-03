/* Silhouette drawings — simple solid figures, no faces, built as inline SVG.
   Shape geometry lives here; all wording lives in js/data/rules.js. */

window.SS = window.SS || {};

(function () {
  var CX = 60; // centre line of the 120 x 300 drawing

  // Half-widths at shoulder (S), bust (B), waist (W), hip (H)
  var FRONT = {
    rectangle:           { S: 24, B: 23, W: 21, H: 24 },
    pear:                { S: 20, B: 20, W: 16, H: 29 },
    hourglass:           { S: 25, B: 25, W: 15, H: 26 },
    "inverted-triangle": { S: 30, B: 27, W: 19, H: 20 },
    round:               { S: 23, B: 26, W: 28, H: 26 }
  };

  // Side view: chest (C), tummy (F), bum (R)
  var SIDE = {
    flat:  { C: 13, F: 10, R: 12 },
    tummy: { C: 14, F: 19, R: 12 },
    bum:   { C: 13, F: 10, R: 20 },
    both:  { C: 14, F: 18, R: 19 },
    even:  { C: 16, F: 14, R: 16 }
  };

  var TORSO_SHIFT = { shorter: -9, balanced: 0, longer: 9 };

  // Smooth closed path through points (Catmull-Rom → cubic Bézier).
  // A point with a third value of 1 is a sharp corner.
  function smoothClosed(pts) {
    var n = pts.length;
    function tan(i) {
      var p = pts[i];
      if (p[2]) return [0, 0];
      var a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      return [(b[0] - a[0]) / 6, (b[1] - a[1]) / 6];
    }
    var d = "M" + r(pts[0][0]) + " " + r(pts[0][1]);
    for (var i = 0; i < n; i++) {
      var p1 = pts[i], p2 = pts[(i + 1) % n];
      var t1 = tan(i), t2 = tan((i + 1) % n);
      d += " C" + r(p1[0] + t1[0]) + " " + r(p1[1] + t1[1]) + " " +
           r(p2[0] - t2[0]) + " " + r(p2[1] - t2[1]) + " " +
           r(p2[0]) + " " + r(p2[1]);
    }
    return d + " Z";
  }
  function r(v) { return Math.round(v * 10) / 10; }

  function mirror(rightSide) {
    // rightSide: points as [xOffset, y, corner]; last point is on the centre line
    var right = rightSide.map(function (p) { return [CX + p[0], p[1], p[2]]; });
    var left = rightSide.slice(0, -1).reverse().map(function (p) { return [CX - p[0], p[1], p[2]]; });
    return right.concat(left);
  }

  function frontPaths(shapeId, torso) {
    var g = FRONT[shapeId] || FRONT.rectangle;
    var t = TORSO_SHIFT[torso] || 0;
    var knee = 7 + g.H * 0.3;
    var body = mirror([
      [7, 34, 1], [7, 48],
      [g.S - 6, 55], [g.S, 64],
      [g.B, 92 + t * 0.4],
      [g.W, 128 + t],
      [g.H, 164 + t],
      [g.H - 2, 192 + t * 0.5],
      [knee, 236], [knee - 1, 256],
      [9.5, 284], [12, 293, 1], [3, 293, 1], [3, 282],
      [3, 244], [1.5, 214 + t * 0.5], [0, 205 + t * 0.5]
    ]);
    var widest = Math.max(g.B, g.W) + 1;
    var handIn = Math.max(g.H, g.W) + 3;
    function arm(sign) {
      var pts = [
        [g.S - 3, 57], [g.S + 5, 66], [widest + 7, 110 + t * 0.5],
        [handIn + 7, 158 + t * 0.5], [handIn + 4, 170 + t * 0.5], [handIn, 160 + t * 0.5],
        [widest, 112 + t * 0.5], [g.S - 2, 82]
      ].map(function (p) { return [CX + sign * p[0], p[1]]; });
      return smoothClosed(pts);
    }
    return { body: smoothClosed(body), arms: [arm(1), arm(-1)], head: { cx: CX, cy: 22, r: 15 } };
  }

  function sidePath(profileId, torso) {
    var s = SIDE[profileId] || SIDE.flat;
    var t = TORSO_SHIFT[torso] || 0;
    var pts = [
      [5, 32, 1], [5, 48], [s.C, 82 + t * 0.4], [9, 106 + t * 0.6], [s.F, 138 + t],
      [10, 166 + t], [11, 196], [8, 236], [7, 262], [5, 283], [17, 293, 1], [-6, 293, 1],
      [-5, 281], [-9, 254], [-6, 232], [-10, 202], [-s.R, 174 + t], [-8, 140 + t],
      [-11, 100], [-12, 72], [-8, 52], [-5, 32, 1]
    ].map(function (p) { return [CX + p[0] * 1.3, p[1], p[2]]; });
    return { body: smoothClosed(pts), head: { cx: CX - 1, cy: 22, r: 15 } };
  }

  // Where to draw a ring when a body area is highlighted (front view)
  function zones(shapeId) {
    var g = FRONT[shapeId] || FRONT.rectangle;
    var arm = Math.max(g.B, g.W) + 7;
    return {
      neck:       [[CX, 38, 9, 7]],
      collarbone: [[CX, 56, 14, 6]],
      shoulders:  [[CX - g.S + 2, 62, 7, 7], [CX + g.S - 2, 62, 7, 7]],
      arms:       [[CX - arm, 112, 6, 14], [CX + arm, 112, 6, 14]],
      bust:       [[CX, 90, g.B - 4, 9]],
      waist:      [[CX, 128, g.W + 1, 7]],
      tummy:      [[CX, 146, g.W - 2, 9]],
      hips:       [[CX - g.H + 3, 164, 7, 9], [CX + g.H - 3, 164, 7, 9]],
      bum:        [[CX, 172, g.H - 4, 9]],
      thighs:     [[CX - 9, 204, 8, 12], [CX + 9, 204, 8, 12]],
      legs:       [[CX, 240, 20, 44]],
      calves:     [[CX - 10, 256, 6, 12], [CX + 10, 256, 6, 12]],
      ankles:     [[CX - 9, 285, 6, 5], [CX + 9, 285, 6, 5]]
    };
  }

  /**
   * Build an SVG string.
   * opts: { view: "front"|"side", shape, profile, torso, scale, label, highlight: [zoneIds], className }
   */
  function svg(opts) {
    opts = opts || {};
    var scale = opts.scale || 1;
    var label = opts.label || "Body silhouette";
    var inner = "";
    if (opts.view === "side") {
      var s = sidePath(opts.profile, opts.torso);
      inner += '<circle cx="' + s.head.cx + '" cy="' + s.head.cy + '" r="' + s.head.r + '"/>';
      inner += '<path d="' + s.body + '"/>';
    } else {
      var f = frontPaths(opts.shape, opts.torso);
      inner += '<circle cx="' + f.head.cx + '" cy="' + f.head.cy + '" r="' + f.head.r + '"/>';
      inner += '<path d="' + f.body + '"/>';
      inner += '<path d="' + f.arms[0] + '"/><path d="' + f.arms[1] + '"/>';
      if (opts.highlight && opts.highlight.length) {
        var z = zones(opts.shape);
        opts.highlight.forEach(function (id) {
          (z[id] || []).forEach(function (e) {
            inner += '<ellipse class="sil-ring" cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '"/>';
          });
        });
      }
    }
    if (opts.waistLine) {
      var y = 128 + (TORSO_SHIFT[opts.torso] || 0);
      inner += '<line class="sil-guide" x1="8" x2="112" y1="' + y + '" y2="' + y + '"/>';
    }
    var g = scale === 1 ? inner :
      '<g transform="translate(60 300) scale(' + scale + ') translate(-60 -300)">' + inner + "</g>";
    return '<svg class="sil ' + (opts.className || "") + '" viewBox="0 0 120 300" role="img" aria-label="' +
      label.replace(/"/g, "&quot;") + '" focusable="false">' + g + "</svg>";
  }

  // Fill any <span data-silhouette="pear"> (or data-side="tummy") already in the page
  function hydrate(root) {
    (root || document).querySelectorAll("[data-silhouette],[data-side]").forEach(function (el) {
      var side = el.getAttribute("data-side");
      el.innerHTML = svg({
        view: side ? "side" : "front",
        shape: el.getAttribute("data-silhouette"),
        profile: side,
        torso: el.getAttribute("data-torso"),
        label: el.getAttribute("data-label") || "Body silhouette"
      });
    });
  }

  window.SS.silhouette = { svg: svg, hydrate: hydrate, frontPaths: frontPaths, geometry: FRONT, shapes: Object.keys(FRONT), profiles: Object.keys(SIDE) };
})();
