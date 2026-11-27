/* ============================================================
   VIZUALS - SITE SETTINGS  (edit this file, not every page)
   ============================================================ */
window.SITE_CONFIG = {
  brand: "VIZUALS",

  // WhatsApp number with country code, digits only. Example: "919876543210"
  whatsappNumber: "919958359578",
  // Message that appears pre-filled when someone taps a WhatsApp button
  whatsappMessage: "Hi VIZUALS, I'd like to know more about your services.",

  // CONTACT FORM: where do enquiries go?
  //  - Leave formEndpoint empty ""  -> the form opens WhatsApp with the details filled in.
  //  - Or paste a form-service URL (e.g. Formspree: "https://formspree.io/f/xxxx")
  //    -> enquiries are emailed to you and the visitor sees a thank-you message.
  formEndpoint: "",

  // Social links (leave "" to keep the icon but with no link yet)
  social: {
    instagram: "https://www.instagram.com/madebyvizuals/",
    youtube:   "https://www.youtube.com/channel/UCxWl7bYYe0gqxZqAigCzGww",
    linkedin:  "",
    x:         ""
  },

  // Menu links (label + section on the page). Add / remove / reorder freely.
  nav: [
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "About",    href: "#about" },
    { label: "Packages", href: "#packages" },
    { label: "Contact",  href: "#contact" }
  ]
};
