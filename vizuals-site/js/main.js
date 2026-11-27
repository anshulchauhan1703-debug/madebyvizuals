/* Builds the header, footer and floating WhatsApp button on every page,
   and wires up every element that has the attribute  data-whatsapp  */
(function () {
  var c = window.SITE_CONFIG;
  var here = location.pathname.split("/").pop() || "index.html";

  var links = c.nav.map(function (i) {
    return '<a href="' + i.href + '"' + (i.href === here ? ' aria-current="page"' : "") + ">" + i.label + "</a>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) header.innerHTML =
    '<header class="site-header"><a class="logo" href="index.html">' + c.brand + "</a>" +
    '<button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>' +
    '<nav class="site-nav" id="site-nav">' + links + "</nav>" +
    '<a class="btn btn-dark" data-whatsapp href="#">Let\'s talk</a></header>';

  var footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML =
    '<footer class="site-footer"><span class="logo">' + c.brand + "</span><span>\u00A9 " +
    new Date().getFullYear() + " " + c.brand + ". All rights reserved.</span></footer>";

  var wa = document.createElement("a");
  wa.className = "wa-float";
  wa.setAttribute("data-whatsapp", "");
  wa.href = "#";
  wa.innerHTML = '<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11 19.900L3 29l6.300-1.900A13 13 0 1 0 16 3z"/></svg><span>Chat with us</span>';
  document.body.appendChild(wa);

  // Any button can set its own message with  data-whatsapp-message="..."
  function waUrl(msg) {
    return c.whatsappNumber
      ? "https://wa.me/" + c.whatsappNumber.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg || c.whatsappMessage)
      : "";
  }
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    var url = waUrl(el.getAttribute("data-whatsapp-message"));
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
    else el.addEventListener("click", function (e) {
      e.preventDefault();
      alert("WhatsApp number not set yet. Add it in js/site-config.js");
    });
  });

  // Social icons: <a data-social="instagram"> gets its link from site-config.js
  document.querySelectorAll("[data-social]").forEach(function (el) {
    var link = (c.social || {})[el.getAttribute("data-social")];
    if (link) { el.href = link; el.target = "_blank"; el.rel = "noopener"; }
    else el.addEventListener("click", function (e) { e.preventDefault(); });
  });

  var t = document.querySelector(".nav-toggle");
  if (t) t.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    t.setAttribute("aria-expanded", open);
  });
})();
