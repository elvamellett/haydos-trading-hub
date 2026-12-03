/* Simple solid drawings of clothes for the results page wardrobe guide.
   Tops, bottoms, rises and shoes use a 100 x 100 box.
   Coats are drawn over the person's own silhouette so you can see where each length ends. */

window.SS = window.SS || {};

(function () {
  var CUT = 'class="g-cut"';               // neckline cut-outs
  var SEAM = 'class="g-seam"';

  var TOP = "M30 24 L42 18 L58 18 L70 24 L86 64 L77 68 L68 46 L68 92 L32 92 L32 46 L23 68 L14 64 Z";
  var crewCut = '<path ' + CUT + ' d="M42 18 Q50 27 58 18 Z"/>';

  var D = {
    // ---------------------------------------------------------------- tops
    "top-crew":   '<path d="' + TOP + '"/>' + crewCut,
    "top-scoop":  '<path d="' + TOP + '"/><path ' + CUT + ' d="M40 18 Q50 40 60 18 Z"/>',
    "top-vneck":  '<path d="' + TOP + '"/><path ' + CUT + ' d="M42 18 L50 38 L58 18 Z"/>',
    "top-square": '<path d="' + TOP + '"/><path ' + CUT + ' d="M41 18 V32 H59 V18 Z"/>',
    "top-boat":   '<path d="' + TOP + '"/><path ' + CUT + ' d="M33 23 L42 18 L58 18 L67 23 Q50 27 33 23 Z"/>',
    "top-turtle": '<path d="' + TOP + '"/><rect x="42" y="6" width="16" height="15" rx="2"/><path ' + SEAM + ' d="M42 12 H58"/>',
    "top-wrap":   '<path d="' + TOP + '"/><path ' + CUT + ' d="M43 18 L50 32 L58 18 Z"/><path ' + SEAM + ' d="M43 18 L66 62"/>',
    "top-off":    '<path d="M20 32 L80 32 L88 62 L79 66 L68 48 L68 92 L32 92 L32 48 L21 66 L12 62 Z"/><path ' + SEAM + ' d="M21 37 H79"/>',
    "top-crop":   '<path d="M30 24 L42 18 L58 18 L70 24 L84 54 L75 58 L68 44 L68 62 L32 62 L32 44 L25 58 L16 54 Z"/>' + crewCut,
    "top-over":   '<path d="M26 24 L42 18 L58 18 L74 24 L92 66 L82 70 L74 52 L76 94 L24 94 L26 52 L18 70 L8 66 Z"/>' + crewCut,

    // ---------------------------------------------------------------- bottoms
    "btm-wide":     '<path d="M30 6 H70 L84 96 H55 L50 38 L45 96 H16 Z"/>',
    "btm-flare":    '<path d="M31 6 H69 L65 58 L78 96 H55 L52 58 L50 38 L48 58 L45 96 H22 L35 58 Z"/>',
    "btm-straight": '<path d="M30 6 H70 L69 96 H53 L50 38 L47 96 H31 Z"/>',
    "btm-slim":     '<path d="M30 6 H70 L62 96 H53.5 L50 38 L46.5 96 H38 Z"/>',
    "btm-barrel":   '<path d="M30 6 H70 C82 40 76 78 64 96 H53 L50 38 L47 96 H36 C24 78 18 40 30 6 Z"/>',
    "btm-cropped":  '<path d="M30 6 H70 L74 72 H54 L50 38 L46 72 H26 Z"/>',
    "btm-aline":    '<path d="M34 6 H66 L82 66 H18 Z"/>',
    "btm-pencil":   '<path d="M32 6 H68 L66 70 H34 Z"/>',
    "btm-midi":     '<path d="M34 6 H66 L77 90 H23 Z"/>',

    // ---------------------------------------------------------------- shoes (side view, toe on the left)
    "shoe-pointed":  '<path d="M4 74 L36 70 C46 66 56 54 66 44 L84 40 L86 52 L82 54 L80 90 L76 90 L75 58 C62 68 48 80 34 82 L6 84 Z"/>',
    "shoe-block":    '<path d="M4 74 L36 70 C46 66 56 54 66 44 L84 40 L86 52 L86 90 L72 90 L72 62 C60 70 48 80 34 82 L6 84 Z"/>',
    "shoe-platform": '<path d="M4 66 L36 62 C46 58 56 48 66 40 L84 36 L86 50 L86 90 L70 90 L70 80 L40 84 L8 86 C2 86 2 70 4 66 Z"/>',
    "shoe-flat":     '<path d="M2 80 L30 68 L82 64 C92 64 94 78 88 84 L8 86 Z"/>',
    "shoe-strap":    '<path d="M4 74 L36 70 C46 66 56 54 66 44 L84 40 L86 52 L82 54 L80 90 L76 90 L75 58 C62 68 48 80 34 82 L6 84 Z"/><path class="g-strap" d="M66 44 C62 22 90 18 86 42"/>',
    "shoe-knee":     '<path d="M56 4 H82 L86 52 L86 90 L74 90 L74 64 C60 72 46 80 32 82 L4 84 L4 74 L34 68 C46 62 54 50 56 40 Z"/>',
    "shoe-ankle":    '<path d="M56 30 H82 L86 52 L86 90 L74 90 L74 64 C60 72 46 80 32 82 L4 84 L4 74 L34 68 C46 62 54 50 56 44 Z"/>'
  };

  // ---------------------------------------------------------------- rise: lower torso with the waistband at three heights
  function rise(y, id) {
    var body = "M28 0 C24 30 18 55 20 100 H80 C82 55 76 30 72 0 Z";
    return '<defs><clipPath id="rc-' + id + '"><rect x="0" y="' + y + '" width="100" height="' + (100 - y) + '"/></clipPath></defs>' +
      '<path d="' + body + '" class="g-fig"/>' +
      '<circle class="g-dot" cx="50" cy="30" r="2"/>' +
      '<path d="' + body + '" clip-path="url(#rc-' + id + ')"/>' +
      '<path ' + SEAM + ' d="M10 ' + (y + 4) + ' H90"/>';
  }

  // ---------------------------------------------------------------- coats over the silhouette
  function coat(hem, style, shape) {
    style = style || "default";
    var g = (window.SS.silhouette.geometry || {})[shape] || { W: 21, H: 24 };
    var hip = 60 + g.H + 4;              // coat edge must clear the hips
    var waist = 60 + g.W + 4;
    var cinch = style === "belted" || style === "wrap" ? waist : style === "cocoon" ? Math.max(92, hip + 6) : Math.max(80, waist + 4);
    var hemW = style === "cocoon" ? hip : Math.max(style === "straight" ? 84 : 86, hip);
    if (style === "straight") cinch = hemW;
    var pts = [[52, 46], [68, 46], [85, 60], [94, 160], [86, 163], [80, 86]];
    if (hem > 140) pts.push([cinch, 128]);
    pts.push([hem > 140 ? hemW : 82, hem]);
    var right = pts;
    var left = right.slice().reverse().map(function (p) { return [120 - p[0], p[1]]; });
    // left list starts at hem-left... we need to go across the hem then back up
    var all = right.concat(left.slice(0, -2)).concat([[52, 46]]);
    var d = "M" + all.map(function (p) { return p[0] + " " + p[1]; }).join(" L") + " Z";
    var out = '<path class="g-coat" d="' + d + '"/>';
    out += '<path ' + SEAM + ' d="M52 47 L60 72 L68 47 M60 72 V' + (hem - 1) + '"/>';
    if (style === "belted" || style === "wrap") {
      out += '<rect class="g-cut" x="' + (120 - cinch - 1) + '" y="125" width="' + (2 * cinch - 118) + '" height="5"/>' +
             '<rect x="' + (120 - cinch) + '" y="126" width="' + (2 * cinch - 120) + '" height="3"/>' +
             '<path ' + SEAM + ' d="M64 130 L68 146 M64 130 L60 146"/>';
    }
    if (style === "wrap") out += '<path ' + SEAM + ' d="M52 48 L76 126"/>';
    return out;
  }

  function figure(shape) {
    if (!window.SS.silhouette || !window.SS.silhouette.frontPaths) return "";
    var f = window.SS.silhouette.frontPaths(shape || "rectangle");
    return '<g class="g-fig"><circle cx="' + f.head.cx + '" cy="' + f.head.cy + '" r="' + f.head.r + '"/>' +
      '<path d="' + f.body + '"/><path d="' + f.arms[0] + '"/><path d="' + f.arms[1] + '"/></g>';
  }

  function svg(key, opts) {
    opts = opts || {};
    var label = (opts.label || "").replace(/"/g, "&quot;");
    var aria = label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"';
    var m;
    if ((m = key.match(/^coat-(\d+)$/))) {
      return '<svg class="garment garment-coat" viewBox="0 0 120 300" ' + aria + ' focusable="false">' +
        figure(opts.shape) + coat(+m[1], null, opts.shape) + "</svg>";
    }
    if ((m = key.match(/^coatshape-(\w+)$/))) {
      return '<svg class="garment garment-coat" viewBox="0 0 120 300" ' + aria + ' focusable="false">' +
        figure(opts.shape) + coat(236, m[1], opts.shape) + "</svg>";
    }
    if ((m = key.match(/^rise-(\w+)$/))) {
      var y = { high: 18, mid: 40, low: 60 }[m[1]] || 40;
      return '<svg class="garment" viewBox="0 0 100 100" ' + aria + ' focusable="false">' + rise(y, m[1]) + "</svg>";
    }
    return '<svg class="garment" viewBox="0 0 100 100" ' + aria + ' focusable="false">' + (D[key] || "") + "</svg>";
  }

  window.SS.garments = { svg: svg };
})();
