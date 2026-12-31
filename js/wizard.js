const CONFIG = {
  email: "nreventskenya@gmail.com",
  whatsappNumber: "",
  previewMode: true
};

(function () {
  "use strict";

  var state = {
    step: 1,
    eventType: "",
    needs: [],
    pkg: "",
    guests: ""
  };

  var totalSteps = 5;
  var stepLabel = document.getElementById("nr-step-label");
  var pctLabel = document.getElementById("nr-pct");
  var fill = document.getElementById("nr-fill");
  var picksEl = document.getElementById("nr-picks");
  var stepsWrap = document.getElementById("nr-steps");
  var summaryEl = document.getElementById("nr-summary");
  var form = document.getElementById("nr-form");
  var successEl = document.getElementById("nr-success");
  var copyBtn = document.getElementById("nr-copy");
  var copyStatus = document.getElementById("nr-copy-status");
  var mailtoRetry = document.getElementById("nr-mailto-retry");
  var restartBtn = document.getElementById("nr-restart");

  var venueInput = document.getElementById("nr-venue");
  var nameInput = document.getElementById("nr-name");
  var emailInput = document.getElementById("nr-email");
  var dateInput = document.getElementById("nr-date");
  var consentInput = document.getElementById("nr-consent");
  var needsErr = document.getElementById("err-nr-needs");
  var needsNext = document.getElementById("nr-needs-next");

  if (!stepsWrap || !form) return;

  if (dateInput) dateInput.setAttribute("min", new Date().toISOString().split("T")[0]);
  var lastCopyText = "";

  function renderPicks() {
    picksEl.innerHTML = "";
    [
      { step: 1, val: state.eventType },
      { step: 2, val: state.needs.length ? state.needs.join(", ") : "" },
      { step: 3, val: state.pkg },
      { step: 4, val: state.guests }
    ].forEach(function (item) {
      if (!item.val) return;
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "pick-chip";
      chip.textContent = item.val;
      chip.addEventListener("click", function () { goToStep(item.step); });
      picksEl.appendChild(chip);
    });
  }

  function renderSummary() {
    summaryEl.textContent =
      (state.eventType || "Event enquiry") +
      " | " +
      (state.needs.length ? state.needs.join(", ") : "Services to confirm") +
      " | " +
      (state.pkg || "Level to confirm") +
      " | " +
      (state.guests || "Guests to confirm");
  }

  function goToStep(n) {
    state.step = Math.max(1, Math.min(totalSteps, n));
    successEl.hidden = true;
    successEl.classList.remove("is-drawn");
    stepsWrap.hidden = false;

    var pct = Math.round((state.step / totalSteps) * 100);
    stepLabel.textContent = "Step " + state.step + " of " + totalSteps;
    pctLabel.textContent = pct + "%";
    fill.style.transform = "scaleX(" + state.step / totalSteps + ")";

    stepsWrap.querySelectorAll(".wizard-step").forEach(function (panel) {
      var active = Number(panel.getAttribute("data-step")) === state.step;
      panel.hidden = !active;
      panel.classList.remove("is-entering");
      if (active) {
        void panel.offsetWidth;
        panel.classList.add("is-entering");
      }
    });

    renderPicks();
    if (state.step === 5) renderSummary();
  }

  function scrollToPlanner() {
    var sec = document.getElementById("enquiry");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* Step 1: Event Type */
  stepsWrap.querySelectorAll("[data-nr-event]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.eventType = btn.getAttribute("data-nr-event");
      stepsWrap.querySelectorAll("[data-nr-event]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      window.setTimeout(function () { goToStep(2); }, 140);
    });
  });

  /* Step 2: Needs multi-select */
  stepsWrap.querySelectorAll("[data-nr-need]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-nr-need");
      var idx = state.needs.indexOf(val);
      if (idx === -1) state.needs.push(val);
      else state.needs.splice(idx, 1);
      btn.setAttribute("aria-pressed", String(idx === -1));
      if (needsErr) needsErr.hidden = true;
    });
  });

  if (needsNext) {
    needsNext.addEventListener("click", function () {
      if (!state.needs.length) {
        if (needsErr) needsErr.hidden = false;
        return;
      }
      goToStep(3);
    });
  }

  /* Step 3: Package */
  stepsWrap.querySelectorAll("[data-nr-pkg]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.pkg = btn.getAttribute("data-nr-pkg");
      stepsWrap.querySelectorAll("[data-nr-pkg]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      window.setTimeout(function () { goToStep(4); }, 140);
    });
  });

  /* Step 4: Guests */
  stepsWrap.querySelectorAll("[data-nr-guests]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.guests = btn.getAttribute("data-nr-guests");
      stepsWrap.querySelectorAll("[data-nr-guests]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      window.setTimeout(function () { goToStep(5); }, 140);
    });
  });

  /* Area chips in Step 5 */
  var areaChips = form.querySelectorAll(".area-chip");
  areaChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var area = chip.getAttribute("data-area");
      venueInput.value = area;
      areaChips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      setErr(venueInput, "err-nr-venue", "");
    });
  });

  /* Quick-jump from Services & Packages sections */
  document.querySelectorAll("[data-quick-event]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.eventType = btn.getAttribute("data-quick-event");
      scrollToPlanner();
      goToStep(2);
    });
  });

  document.querySelectorAll("[data-quick-need]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var val = btn.getAttribute("data-quick-need");
      if (state.needs.indexOf(val) === -1) state.needs.push(val);
      stepsWrap.querySelectorAll("[data-nr-need]").forEach(function (c) {
        c.setAttribute("aria-pressed", String(state.needs.indexOf(c.getAttribute("data-nr-need")) !== -1));
      });
      scrollToPlanner();
      goToStep(2);
    });
  });

  document.querySelectorAll("[data-quick-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.pkg = btn.getAttribute("data-quick-package");
      scrollToPlanner();
      goToStep(4);
    });
  });

  /* Back buttons */
  document.querySelectorAll("[data-nr-back]").forEach(function (btn) {
    btn.addEventListener("click", function () { goToStep(state.step - 1); });
  });

  function setErr(el, id, msg) {
    var err = document.getElementById(id);
    if (el) {
      if (msg) el.setAttribute("aria-invalid", "true");
      else el.removeAttribute("aria-invalid");
    }
    if (err) {
      err.textContent = msg || "";
      err.hidden = !msg;
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var ok = true;

    if (!venueInput.value.trim()) {
      setErr(venueInput, "err-nr-venue", "Tap an area or add your venue.");
      ok = false;
    } else setErr(venueInput, "err-nr-venue", "");

    if (!nameInput.value.trim()) {
      setErr(nameInput, "err-nr-name", "Please add your name.");
      ok = false;
    } else setErr(nameInput, "err-nr-name", "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      setErr(emailInput, "err-nr-email", "Add a valid email address.");
      ok = false;
    } else setErr(emailInput, "err-nr-email", "");

    if (!consentInput.checked) {
      setErr(consentInput, "err-nr-consent", "Tick to agree we may reply.");
      ok = false;
    } else setErr(consentInput, "err-nr-consent", "");

    if (!ok) return;

    var dateText = dateInput.value || "Date to confirm";
    var subject = "Event enquiry, " + (state.eventType || "Event") + ", " + dateText;
    var body = [
      "Event type: " + (state.eventType || "Not selected"),
      "Services needed: " + (state.needs.length ? state.needs.join(", ") : "To confirm"),
      "Package level: " + (state.pkg || "Not sure yet"),
      "Guest count: " + (state.guests || "To confirm"),
      "Venue or area: " + venueInput.value.trim(),
      "Event date: " + dateText,
      "Name: " + nameInput.value.trim(),
      "Email: " + emailInput.value.trim(),
      "",
      "Source: Website preview v2 (step-by-step)"
    ].join("\n");

    var url = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    lastCopyText = "To: " + CONFIG.email + "\nSubject: " + subject + "\n\n" + body;
    mailtoRetry.href = url;
    copyStatus.textContent = "";

    stepsWrap.hidden = true;
    successEl.hidden = false;
    window.requestAnimationFrame(function () {
      successEl.classList.add("is-drawn");
    });

    window.location.href = url;
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastCopyText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastCopyText).then(
          function () { copyStatus.textContent = "Copied to clipboard."; },
          function () { copyStatus.textContent = "Use Open email again to send."; }
        );
      } else {
        copyStatus.textContent = "Use Open email again to send.";
      }
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", function () {
      state.eventType = "";
      state.needs = [];
      state.pkg = "";
      state.guests = "";
      form.reset();
      goToStep(1);
    });
  }

  goToStep(1);
})();
