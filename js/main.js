/* Builds the header, footer and floating WhatsApp button on every page,
   and wires up every element that has the attribute  data-whatsapp  */
(function () {
  var c = window.SITE_CONFIG;

  var SUN = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg>';
  var MOON = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg>';

  var links = c.nav.map(function (i) {
    return '<a href="' + i.href + '">' + i.label + "</a>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) header.innerHTML =
    '<header class="site-header"><button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">' + SUN + MOON + '</button><a class="logo" href="#home">' + c.brand + "</a>" +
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

  // Light / dark theme button (default = light; choice is remembered)
  var root = document.documentElement;
  var tt = document.querySelector(".theme-toggle");
  function syncTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    if (tt) { tt.setAttribute("aria-pressed", dark); tt.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"); }
  }
  if (tt) tt.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (next === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("vizuals-theme", next); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  // Close the mobile menu after tapping a link
  document.querySelectorAll(".site-nav a, .logo").forEach(function (a) {
    a.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
      var tg = document.querySelector(".nav-toggle");
      if (tg) tg.setAttribute("aria-expanded", "false");
    });
  });

  // Highlight the menu item of the section currently on screen
  if ("IntersectionObserver" in window) {
    var navLinks = document.querySelectorAll(".site-nav a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main > section[id]").forEach(function (s) { io.observe(s); });
  }

  var t = document.querySelector(".nav-toggle");
  if (t) t.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    t.setAttribute("aria-expanded", open);
  });
})();
