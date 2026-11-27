VIZUALS WEBSITE - HOW TO EDIT

ONE-PAGE SITE: everything is in index.html, one section after another:
  Home > Services > Our Work > Process/About > Packages > Contact
  (search index.html for "=== 3. OUR WORK" etc. to jump to a section).
  The menu scrolls to each section. Open index.html to preview. Keep the folders together.

THINGS YOU'LL CHANGE MOST (all in js/site-config.js):
  - whatsappNumber   -> your WhatsApp number with country code, digits only (set to 919958359578)
  - whatsappMessage  -> the default pre-filled message
  - formEndpoint     -> leave "" so the contact form opens WhatsApp, or paste a form-service URL (e.g. Formspree) to get enquiries by email
  - social           -> your Instagram / YouTube / LinkedIn / X links
  - nav              -> the menu labels and which section each scrolls to

COLORS, FONTS, ROUNDNESS:  top of css/style.css (the :root block)
DARK MODE COLORS:  bottom of css/style.css (the :root[data-theme="dark"] block). The site starts in light mode; the button at the top-left switches theme and remembers the choice.

PHOTOS (folder: images/):
  Theme-matched photos are included locally. See IMAGE-CREDITS.txt for sources.
  Replace a photo by saving your file with the same filename, or update its src in index.html.

TEXT: open index.html in a text editor and change the words between the tags.
HEADER / FOOTER / green WhatsApp button: shared on all pages, edit once in js/main.js

Put the whole folder on any web host (Netlify, Vercel, GitHub Pages, cPanel...) to publish it.
