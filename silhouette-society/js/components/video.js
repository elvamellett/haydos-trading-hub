/* TikTok video slots.
   For now each <div data-tiktok="..."> shows a labelled placeholder.
   Later: put the TikTok video URL in data-tiktok-url and swap the
   placeholder for TikTok's embed (blockquote.tiktok-embed + embed.js). */
window.SS = window.SS || {};
window.SS.video = {
  placeholder: function (label) {
    return '<div class="video-slot" role="img" aria-label="Video placeholder: ' + label.replace(/"/g, "&quot;") + '">' +
      '<span class="video-play" aria-hidden="true"></span>' +
      '<span class="video-kicker">TikTok video</span>' +
      '<span class="video-label">' + label + "</span>" +
      '<span class="video-url">[TIKTOK URL]</span></div>';
  },
  hydrate: function (root) {
    var self = this;
    (root || document).querySelectorAll("[data-tiktok]").forEach(function (el) {
      el.innerHTML = self.placeholder(el.getAttribute("data-tiktok"));
    });
  }
};
