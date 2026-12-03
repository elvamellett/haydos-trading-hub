/* Simple line icons used on picture cards. */
window.SS = window.SS || {};
(function () {
  var heel = '<path d="M5 42c0-5 4-8 10-8h6c5 0 9-4 13-9l6-7c2-2 6-2 7 1l1 6-2 5"/><path d="M5 42h17c8 0 14-6 20-12"/><path d="M46 30l-1 16"/>';
  window.SS.icons = {
    shape: '<path d="M28 10a4 4 0 1 1 4 4c-2 0-4 1.5-4 4v2M28 20 8 38h40L28 20Z"/>',
    capsule: '<rect x="8" y="8" width="17" height="17" rx="4"/><rect x="31" y="8" width="17" height="17" rx="4"/><rect x="8" y="31" width="17" height="17" rx="4"/><rect x="31" y="31" width="17" height="17" rx="4"/>',
    size: '<path d="M6 22h44v12H6z"/><path d="M12 22v5M18 22v7M24 22v5M30 22v7M36 22v5M42 22v7"/>',
    "shoe-small": '<g transform="translate(9 10) scale(.68)">' + heel + "</g>",
    "shoe-large": heel,
    waist: '<path d="M14 8h28l4 40H35l-7-24-7 24H10z"/><path d="M14 14h28"/>',
    // Heel drawn at a size that grows with the shoe size (for the shoe-size cards)
    shoe: function (scale) {
      return '<svg class="goal-icon" viewBox="0 0 56 56" aria-hidden="true" focusable="false">' +
        '<g transform="translate(28 46) scale(' + scale + ') translate(-28 -46)">' + heel + "</g></svg>";
    },
    // Picture for a Shop my size category: a silhouette with the area marked, or a line icon
    category: function (c, cls) {
      if (c.figure && window.SS.silhouette) {
        return window.SS.silhouette.svg({ shape: c.figure.shape, torso: c.figure.torso,
          highlight: c.figure.highlight, label: "", className: cls || "cat-sil" });
      }
      return this.svg(c.icon);
    },
    svg: function (name, cls) {
      return '<svg class="' + (cls || "goal-icon") + '" viewBox="0 0 56 56" aria-hidden="true" focusable="false">' + (this[name] || "") + "</svg>";
    }
  };
})();
