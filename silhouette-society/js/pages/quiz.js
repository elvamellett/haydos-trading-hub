/* Quiz: one question per screen, tap-to-pick cards, email at the end.
   Question wording and options come from js/data/rules.js. */
(function () {
  var R = window.SS.RULES, S = window.SS.SIZES, sil = window.SS.silhouette, store = window.SS.storage;
  var form = document.getElementById("quiz");
  var nextBtn = document.getElementById("quiz-next");
  var backBtn = document.getElementById("quiz-back");
  var countEl = document.getElementById("quiz-count");
  var fillEl = document.getElementById("quiz-progress");
  var barEl = fillEl.parentNode;
  var noteEl = document.getElementById("pick-note");

  var answers = store.get("quiz") || {};
  if (answers.goal && !answers.goals) answers.goals = answers.goal === "both" ? ["shape", "capsule"] : [answers.goal];
  var current = 0;
  var lastPointer = 0;
  var MAX_PICKS = 3;

  function wantsSize() { return (answers.goals || []).indexOf("size") > -1; }
  function shapeForFigures() { return answers.shape || "rectangle"; }


  var STEPS = [
    { key: "goals", type: "multi", min: 1, max: 3, title: "What would you like to do?", help: "Pick all that apply.", cols: "cols-1",
      options: function () {
        return R.goals.map(function (g) {
          return { id: g.id, label: g.label, sub: g.note, hint: g.hint, media: window.SS.icons.svg(g.id), textOnly: true };
        });
      } },
    { key: "height", type: "single", title: "How tall are you?", help: "Pick the closest.", cols: "cols-5",
      options: function () {
        return R.heights.map(function (h) {
          return { id: h.id, label: h.label, sub: R.bands[h.band].name,
            media: sil.svg({ shape: "rectangle", scale: h.scale, label: "" }) };
        });
      } },
    { key: "shape", type: "single", title: "Which looks most like you from the front?", help: "Go with your first instinct.", cols: "cols-5",
      options: function () {
        return Object.keys(R.shapes).map(function (id) {
          return { id: id, label: R.shapes[id].name, media: sil.svg({ shape: id, label: "" }) };
        });
      } },
    { key: "side", type: "single", title: "And from the side?", help: "Picture yourself standing side-on to a mirror.", cols: "cols-5",
      options: function () {
        return Object.keys(R.sideProfiles).map(function (id) {
          return { id: id, label: R.sideProfiles[id].name, media: sil.svg({ view: "side", profile: id, label: "" }) };
        });
      } },
    { key: "torso", type: "single", title: "Compared to your legs, your torso is…", help: "Look at where your waist sits between your shoulders and feet.", cols: "",
      options: function () {
        return Object.keys(R.torso).map(function (id) {
          return { id: id, label: R.torso[id].name,
            media: sil.svg({ shape: shapeForFigures(), torso: id, waistLine: true, label: "" }) };
        });
      } },
    { key: "showOff", type: "multi", title: "What would you love to show off?", help: "Pick up to 3.", cols: "cols-4",
      options: function () {
        return R.showOffOptions.map(function (o) {
          return { id: o.id, label: o.label, compact: true,
            media: sil.svg({ shape: shapeForFigures(), highlight: [o.id], label: "" }) };
        });
      } },
    { key: "playDown", type: "multi", title: "What would you rather play down?", help: "Everyone has a few. Pick up to 3.", cols: "cols-4",
      options: function () {
        return R.playDownOptions.map(function (o) {
          return { id: o.id, label: o.label, compact: true,
            media: sil.svg({ shape: shapeForFigures(), highlight: [o.id], label: "" }) };
        });
      } },
    { key: "shoeSize", type: "single", cols: "cols-4",
      title: S.shoeQuestion.title, help: S.shoeQuestion.help,
      show: wantsSize,
      options: function () {
        return S.shoeQuestion.sizes.map(function (z) {
          return { id: z.id, label: z.label, compact: true, media: window.SS.icons.shoe(0.62 + (z.uk - 1) * 0.04) };
        });
      } },
    { key: "shoeHard", type: "single", cols: "cols-1",
      title: S.shoeFollowUp.title, help: S.shoeFollowUp.help,
      show: function () { return wantsSize() && window.SS.askShoeFollowUp(answers.shoeSize); },
      options: function () {
        return S.shoeFollowUp.options.map(function (o) { return { id: o.id, label: o.label, textOnly: true }; });
      } },
    { key: "fitNeeds", type: "multi", optional: true, cols: "",
      title: S.fitQuestion.title, help: S.fitQuestion.help,
      show: wantsSize,
      max: 99,
      options: function () {
        return S.categories.filter(function (c) { return c.quiz === "fit"; }).map(function (c) {
          return { id: c.id, label: c.name, sub: c.range, compact: true, media: window.SS.icons.category(c, "fit-sil") };
        });
      } },
    { key: "email", type: "email", title: "Where should we send your results?", help: "We'll show them on the next screen too." }
  ];

  function optionHTML(step, o) {
    var type = step.type === "multi" ? "checkbox" : "radio";
    var chosen = step.type === "multi" ? (answers[step.key] || []).indexOf(o.id) > -1 : answers[step.key] === o.id;
    var id = "q-" + step.key + "-" + o.id;
    var cls = "option-card" + (o.textOnly ? " text-only" : "") + (o.compact ? " compact" : "");
    return '<div class="option">' +
      '<input type="' + type + '" id="' + id + '" name="' + step.key + '" value="' + o.id + '"' + (chosen ? " checked" : "") + ">" +
      '<label class="' + cls + '" for="' + id + '">' +
        (step.type === "multi" ? '<span class="option-check" aria-hidden="true"></span>' : "") +
        (o.textOnly ? '<span><span class="option-label">' + o.label + "</span>" +
            (o.sub ? ' <span class="tag">' + o.sub + "</span>" : "") +
            (o.hint ? '<span class="option-sub option-hint">' + o.hint + "</span>" : "") + "</span>" + (o.media || "")
          : (o.media || "") + '<span class="option-label">' + o.label + "</span>" +
            (o.sub ? '<span class="option-sub">' + o.sub + "</span>" : "")) +
      "</label></div>";
  }

  function emailHTML() {
    return '<div class="field">' +
        '<label for="q-email">Email address</label>' +
        '<input class="input" type="email" id="q-email" name="email" autocomplete="email" inputmode="email" required aria-describedby="q-email-error" value="' + (answers.email || "").replace(/"/g, "&quot;") + '">' +
        '<p class="error is-off" id="q-email-error">Please enter a valid email address.</p>' +
      "</div>" +
      '<label class="check" for="q-marketing">' +
        '<input type="checkbox" id="q-marketing" name="marketing"' + (answers.marketing ? " checked" : "") + ">" +
        "<span>Yes, send me style tips and news from The Silhouette Society. (Optional — you can unsubscribe any time.)</span>" +
      "</label>" +
      '<p class="private-note">' + R.results.privateNote + "</p>";
  }

  // Steps with a show() rule only appear when it returns true
  function steps() { return STEPS.filter(function (s) { return !s.show || s.show(); }); }

  function render() {
    var list = steps();
    var step = list[current];
    var body = step.type === "email" ? emailHTML() :
      '<div class="options ' + (step.cols || "") + '">' + step.options().map(function (o) { return optionHTML(step, o); }).join("") + "</div>";
    form.innerHTML =
      '<fieldset class="quiz-step"><legend><h1 tabindex="-1" id="step-title">' + step.title + "</h1></legend>" +
      '<p class="quiz-help">' + step.help + "</p>" + body + "</fieldset>";

    countEl.textContent = (current + 1) + " of " + list.length;
    fillEl.style.width = ((current + 1) / list.length * 100) + "%";
    barEl.setAttribute("aria-valuemax", String(list.length));
    barEl.setAttribute("aria-valuenow", String(current + 1));
    backBtn.disabled = current === 0;
    nextBtn.textContent = step.type === "email" ? "See my results" : "Next";
    update();
    var h = document.getElementById("step-title");
    if (h && current > 0) h.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function update() {
    var list = steps(), step = list[current];
    noteEl.textContent = "";
    countEl.textContent = (current + 1) + " of " + list.length;
    fillEl.style.width = ((current + 1) / list.length * 100) + "%";
    barEl.setAttribute("aria-valuemax", String(list.length));
    if (step.type === "single") {
      nextBtn.disabled = !answers[step.key];
    } else if (step.type === "multi") {
      var picked = answers[step.key] || [];
      var max = step.max || MAX_PICKS;
      form.querySelectorAll('input[name="' + step.key + '"]').forEach(function (i) {
        i.disabled = !i.checked && picked.length >= max;
      });
      if (step.min) {
        nextBtn.disabled = picked.length < step.min;
        nextBtn.textContent = "Next";
      } else {
        if (!step.max) noteEl.textContent = picked.length + " of " + MAX_PICKS + " picked";
        nextBtn.disabled = false;
        nextBtn.textContent = picked.length ? "Next" : "Skip";
      }
    } else {
      nextBtn.disabled = false;
    }
  }

  form.addEventListener("pointerdown", function () { lastPointer = Date.now(); });

  form.addEventListener("change", function (e) {
    var step = steps()[current], t = e.target;
    if (step.type === "single" && t.name === step.key) {
      answers[step.key] = t.value;
      store.set("quiz", answers);
      update();
      // Tapping a card moves on straight away. Keyboard users press Next.
      if (Date.now() - lastPointer < 1500) setTimeout(go, 220);
    } else if (step.type === "multi" && t.name === step.key) {
      answers[step.key] = Array.prototype.map.call(
        form.querySelectorAll('input[name="' + step.key + '"]:checked'), function (i) { return i.value; });
      store.set("quiz", answers);
      update();
    } else if (t.name === "marketing") {
      answers.marketing = t.checked;
    }
  });

  function go() {
    var list = steps(), step = list[current];
    if (step.type === "single" && !answers[step.key]) return;
    if (step.min && (answers[step.key] || []).length < step.min) return;
    window.SS.track("quiz_step_completed", { step: step.key, value: answers[step.key] });
    if (current < list.length - 1) { current++; render(); }
  }

  function finish() {
    var input = document.getElementById("q-email");
    var err = document.getElementById("q-email-error");
    var value = input.value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    input.setAttribute("aria-invalid", ok ? "false" : "true");
    err.classList.toggle("is-off", ok);
    if (!ok) { input.focus(); return; }
    answers.email = value;
    answers.marketing = document.getElementById("q-marketing").checked;
    answers.completedAt = new Date().toISOString();
    store.set("quiz", answers);
    nextBtn.disabled = true;
    window.SS.email.submit(value, answers.marketing, answers).then(function () {
      if (!wantsSize()) { answers.shoeSize = null; answers.shoeHard = null; answers.fitNeeds = []; }
      if (!window.SS.askShoeFollowUp(answers.shoeSize)) answers.shoeHard = null;
      store.set("quiz", answers);
      window.SS.track("quiz_completed", { shape: answers.shape, height: answers.height, goals: answers.goals });
      window.location.href = "results.html";
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (steps()[current].type === "email") finish(); else go();
  });

  backBtn.addEventListener("click", function () {
    if (current > 0) { current--; render(); }
  });

  window.SS.track("quiz_started");
  render();
})();
