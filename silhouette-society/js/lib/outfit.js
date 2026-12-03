/* Turns quiz answers into a profile, personal rules and an outfit formula.
   All wording comes from js/data/rules.js — this file is logic only. */

window.SS = window.SS || {};

(function () {
  function R() { return window.SS.RULES; }

  function matches(when, a) {
    when = when || {};
    var pd = a.playDown || [], so = a.showOff || [];
    if (when.playDownAny && !when.playDownAny.some(function (x) { return pd.indexOf(x) > -1; })) return false;
    if (when.showOffAny && !when.showOffAny.some(function (x) { return so.indexOf(x) > -1; })) return false;
    return true;
  }
  function first(list, a) {
    for (var i = 0; i < list.length; i++) if (matches(list[i].when, a)) return list[i];
    return list[list.length - 1];
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function heightOf(a) {
    var h = R().heights.filter(function (x) { return x.id === a.height; })[0];
    return h || R().heights[2];
  }

  function buildBottom(a) {
    var b = first(R().outfit.bottoms, a);
    return { label: "Bottom", text: b.text, why: b.why, type: b.type };
  }

  function buildTop(a) {
    var T = R().outfit.top;
    var pd = a.playDown || [], so = a.showOff || [];
    var neckline = first(T.necklines, a);
    var noun = neckline.noun, why = [neckline.why], alt = "";
    var neckPicked = neckline.use === "NECK_LEAD";
    if (neckPicked) {
      var lead = R().settings.neckLead === "vneck" ? "vneck" : "turtleneck";
      var other = lead === "vneck" ? "turtleneck" : "vneck";
      noun = T.neckChoices[lead].noun;
      why = [T.neckChoices[lead].why];
      alt = "Or try a " + T.neckChoices[other].noun + ".";
    }
    var sleeve = first(T.sleeves, a);
    var tuck;
    if (pd.indexOf("tummy") > -1) {
      if (!neckPicked) { noun = T.fronts.wrap.noun; tuck = ""; why.push(T.fronts.wrap.why); }
      else { tuck = T.fronts.halfTuck.tuck; why.push(T.fronts.halfTuck.why); }
    } else if (so.indexOf("waist") > -1) {
      tuck = T.fronts.tuckedIn.tuck; why.push(T.fronts.tuckedIn.why);
    } else {
      tuck = T.fronts.either.tuck; why.push(T.fronts.either.why);
    }
    var text = (sleeve.prefix ? sleeve.prefix + " " + noun : cap(noun)) + (tuck ? ", " + tuck : "");
    var notes = [sleeve.note, alt].filter(Boolean).join(" ");
    return { label: "Top", text: text, why: why.filter(Boolean).join(" "), note: notes };
  }

  function buildCoat(a, bottom) {
    var band = heightOf(a).band;
    var c = R().outfit.coats[band][bottom.type] || R().outfit.coats[band].straight;
    return { label: "Coat", text: c.text, why: c.why, note: R().outfit.coats.longCoatNote[band] || "" };
  }

  function buildShoe(a, bottom) {
    var S = R().outfit.shoes;
    var s = (a.playDown || []).indexOf("calves") > -1 ? S.calves : (S[bottom.type] || S.straight);
    var colour = bottom.type === "skirt" ? R().outfit.shoeColour.skirt : R().outfit.shoeColour.trousers;
    return { label: "Shoe", text: s.text + " " + colour, why: s.why, note: s.note || "" };
  }

  function personalRules(a) {
    var D = R(), out = [];
    var shape = D.shapes[a.shape];
    if (shape) out = out.concat(shape.rules);
    var band = heightOf(a).band;
    if (D.bandRules[band]) out.push(D.bandRules[band]);
    if (D.torso[a.torso]) out.push(D.torso[a.torso].rule);
    if (D.sideProfiles[a.side]) out.push(D.sideProfiles[a.side].rule);
    return out.slice(0, D.results.maxRules);
  }

  function build(a) {
    var bottom = buildBottom(a);
    return {
      shape: R().shapes[a.shape] || R().shapes.rectangle,
      height: heightOf(a),
      band: R().bands[heightOf(a).band],
      rules: personalRules(a),
      outfit: [buildTop(a), bottom, buildCoat(a, bottom), buildShoe(a, bottom)],
      bottom: bottom
    };
  }

  window.SS.outfit = { build: build };
})();
