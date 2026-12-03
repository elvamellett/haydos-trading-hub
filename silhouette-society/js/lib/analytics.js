/* Analytics stub.
   Later: load PostHog and forward to posthog.capture(event, props).
   Every page already calls SS.track(...) at the right moments. */
window.SS = window.SS || {};
window.SS.track = function (event, props) {
  if (window.posthog && typeof window.posthog.capture === "function") {
    window.posthog.capture(event, props || {});
    return;
  }
  if (window.console && console.debug) console.debug("[track]", event, props || {});
};
