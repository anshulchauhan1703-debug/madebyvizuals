VIZUALS WEBSITE - HOW TO EDIT

PAGES:  index.html (Home), services.html, work.html, about.html (Process + About),
        packages.html, contact.html
        Open the folder and double-click index.html to preview. Keep the folders together.

THINGS YOU'LL CHANGE MOST (all in js/site-config.js):
  - whatsappNumber   -> your WhatsApp number with country code, digits only (e.g. 919876543210)
  - whatsappMessage  -> the default pre-filled message
  - formEndpoint     -> leave "" so the contact form opens WhatsApp, or paste a form-service URL (e.g. Formspree) to get enquiries by email
  - social           -> your Instagram / YouTube / LinkedIn / X links
  - nav              -> the menu links

COLORS, FONTS, ROUNDNESS:  top of css/style.css (the :root block)

PHOTOS (folder: images/):
  Put your file in images/ and change the src="images/..." in the page's HTML,
  or save your photo with the same name and extension as the placeholder.
  Placeholders: hero-main, grow-card, portrait, studio (Home) | work-1 to work-6 (Our Work)
                about-team (About) | contact-phone (Contact: use a transparent PNG of hand + phone)

TEXT: open any .html file in a text editor and change the words between the tags.
HEADER / FOOTER / green WhatsApp button: shared on all pages, edit once in js/main.js

Put the whole folder on any web host (Netlify, Vercel, GitHub Pages, cPanel...) to publish it.
