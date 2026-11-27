/* Contact form. Sends to the formEndpoint in site-config.js if set,
   otherwise opens WhatsApp with the enquiry filled in. */
(function () {
  var c = window.SITE_CONFIG;
  var form = document.getElementById("enquiry-form");
  if (!form) return;
  var status = document.getElementById("form-status");

  function say(text, ok) { status.textContent = text; status.className = "form-status " + (ok ? "ok" : "err"); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var d = new FormData(form);

    if (c.formEndpoint) {
      fetch(c.formEndpoint, { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          say("Thank you! We'll get back to you shortly.", true);
        })
        .catch(function () { say("Something went wrong. Please try again or use the WhatsApp button.", false); });
      return;
    }

    if (!c.whatsappNumber) { say("Enquiry form isn't connected yet. Add the WhatsApp number in js/site-config.js", false); return; }
    var text = "Hi VIZUALS, I'm " + d.get("name") + (d.get("business") ? " from " + d.get("business") : "") +
      ".\n\n" + d.get("message") + "\n\nEmail: " + d.get("email");
    window.open("https://wa.me/" + c.whatsappNumber.replace(/\D/g, "") + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    say("Opening WhatsApp to send your enquiry...", true);
  });
})();
