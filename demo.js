/* =========================================================================
   SignCaption - request-a-demo form
   Client-side validation + states. Delivery is pluggable:
     - Set FORM_ENDPOINT to a Formspree-style URL to POST submissions.
     - Left empty (default), it falls back to a prefilled mailto so the
       form genuinely works on a static host with no backend.
   ========================================================================= */
(function () {
  "use strict";

  var FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxx"
  var CONTACT_EMAIL = "hello@signcaption.ai";

  var form = document.getElementById("demoForm");
  if (!form) return;

  var card = document.getElementById("demo-form");
  var success = document.getElementById("formSuccess");
  var submitBtn = form.querySelector(".btn-primary");
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // field -> validator
  var rules = [
    { id: "name", test: function (v) { return v.trim().length > 1; } },
    { id: "email", test: function (v) { return emailRe.test(v.trim()); } },
    { id: "org", test: function (v) { return v.trim().length > 0; } },
    { id: "consent", test: function (v, el) { return el.checked; } }
  ];

  function fieldWrap(el) { return el.closest(".field") || el.parentElement; }

  function setInvalid(el, invalid) {
    var wrap = fieldWrap(el);
    if (el.id === "consent") {
      // consent error message sits as a sibling after the .consent field
      var msg = document.getElementById("err-consent");
      if (msg) msg.style.display = invalid ? "flex" : "none";
      wrap.classList.toggle("invalid", invalid);
    } else {
      wrap.classList.toggle("invalid", invalid);
    }
    el.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

  function validate(focusFirst) {
    var firstBad = null;
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      var ok = r.test(el.value || "", el);
      setInvalid(el, !ok);
      if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad && focusFirst) firstBad.focus();
    return !firstBad;
  }

  // clear error as the user fixes a field
  rules.forEach(function (r) {
    var el = document.getElementById(r.id);
    var evt = el.type === "checkbox" ? "change" : "input";
    el.addEventListener(evt, function () {
      if (fieldWrap(el).classList.contains("invalid")) {
        setInvalid(el, !r.test(el.value || "", el));
      }
    });
  });

  function showSuccess() {
    card.classList.add("done");
    success.classList.add("show");
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function deliverByMailto() {
    var d = new FormData(form);
    var lines = [
      "New demo request", "",
      "Name: " + (d.get("name") || ""),
      "Email: " + (d.get("email") || ""),
      "Organization: " + (d.get("organization") || ""),
      "Role: " + (d.get("role") || "-"),
      "Team size: " + (d.get("team_size") || "-"),
      "Primary interest: " + (d.get("interest") || "-"),
      "", "Message:", (d.get("message") || "-")
    ];
    var href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("Demo request - " + (d.get("organization") || d.get("name"))) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = href;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate(true)) return;

    submitBtn.setAttribute("aria-busy", "true");

    if (FORM_ENDPOINT) {
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      })
        .then(function (res) {
          submitBtn.removeAttribute("aria-busy");
          if (res.ok) showSuccess();
          else alert("Something went wrong sending your request. Please email " + CONTACT_EMAIL + " directly.");
        })
        .catch(function () {
          submitBtn.removeAttribute("aria-busy");
          alert("Network error. Please email " + CONTACT_EMAIL + " directly.");
        });
    } else {
      // no backend configured: open a prefilled email, then confirm
      setTimeout(function () {
        submitBtn.removeAttribute("aria-busy");
        deliverByMailto();
        showSuccess();
      }, 550);
    }
  });
})();
