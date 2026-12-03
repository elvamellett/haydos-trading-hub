/* Checks whether a rule's "when" matches someone's quiz answers.
   Every condition in a "when" must be true (AND). For OR, write two rules.
     playDownAny: [...]  showOffAny: [...]  fitAny: [...]   — picked ANY of these
     playDownNone: [...] showOffNone: [...]                — picked NONE of these
     shapeIn: [...]  bandIn: [...]  sideIn: [...]  torsoIn: [...]
     bottomIn: [...]  — the bottom type in their outfit formula (wide, flare, straight, slim, skirt)
   An empty "when" always matches. */
window.SS = window.SS || {};
window.SS.when = function (when, a, extra) {
  when = when || {};
  extra = extra || {};
  var pd = a.playDown || [], so = a.showOff || [], fit = a.fitNeeds || [];
  function any(list, picked) { return list.some(function (x) { return picked.indexOf(x) > -1; }); }
  function band() {
    var h = (window.SS.RULES.heights || []).filter(function (x) { return x.id === a.height; })[0];
    return h ? h.band : "petite";
  }
  if (when.playDownAny && !any(when.playDownAny, pd)) return false;
  if (when.showOffAny && !any(when.showOffAny, so)) return false;
  if (when.fitAny && !any(when.fitAny, fit)) return false;
  if (when.playDownNone && any(when.playDownNone, pd)) return false;
  if (when.showOffNone && any(when.showOffNone, so)) return false;
  if (when.shapeIn && when.shapeIn.indexOf(a.shape) === -1) return false;
  if (when.bandIn && when.bandIn.indexOf(band()) === -1) return false;
  if (when.sideIn && when.sideIn.indexOf(a.side) === -1) return false;
  if (when.torsoIn && when.torsoIn.indexOf(a.torso) === -1) return false;
  if (when.bottomIn && when.bottomIn.indexOf(extra.bottomType) === -1) return false;
  return true;
};
