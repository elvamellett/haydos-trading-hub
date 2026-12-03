/* Local storage wrapper.
   Later: replace with Supabase (accounts + saved results). Keep the same
   get/set/remove calls so pages don't need to change. */
window.SS = window.SS || {};
window.SS.storage = {
  get: function (key) {
    try { var v = window.localStorage.getItem("ss_" + key); return v ? JSON.parse(v) : null; }
    catch (e) { return null; }
  },
  set: function (key, value) {
    try { window.localStorage.setItem("ss_" + key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  },
  remove: function (key) {
    try { window.localStorage.removeItem("ss_" + key); } catch (e) { /* ignore */ }
  }
};
