# J&K Plumbing website

A one-page website for J&K Plumbing, a local plumber in Sunbury, VIC 3429. It's plain HTML, CSS and JavaScript with no build step, so it can be hosted for free on Netlify, Vercel, Cloudflare Pages or GitHub Pages.

| File | What it is |
| --- | --- |
| `index.html` | All page content |
| `styles.css` | Design (brand colours come from the logo: indigo `#3d366a`, water blue `#04aeec`) |
| `script.js` | Quote form and footer year. Form settings are at the top |
| `assets/` | Logo and icons |

To preview, open `index.html` in a browser.

Text highlighted **yellow** is a placeholder that still needs real details. When you fill one in, remove its `<mark class="todo">` wrapper. For hosting and domain setup, see [HOSTING.md](HOSTING.md).

## Before going live

- [ ] **Phone number:** replace `04XX XXX XXX` and `tel:+614XXXXXXXX` in `index.html` (the visible numbers are highlighted yellow; also update every `tel:+614XXXXXXXX` link)
- [ ] **Email:** replace `hello@example.com` in `index.html` and `script.js`
- [ ] **Quote form:** create a free form endpoint (e.g. Formspree) and put its URL in `formEndpoint` in `script.js`. Until then, the form opens the visitor's email app
- [ ] **Service area:** confirm the suburb list in the "Service area" section, then remove the yellow note
- [ ] **Licence:** add his plumbing registration or licence number (top bar, hero card and footer: `XXXXX`). Victorian plumbers are now registered with the Building and Plumbing Commission (BPC), which replaced the VBA on 1 July 2025
- [ ] **Photos:** replace the sample illustrations in `assets/samples/` with real job photos (keep the same file names, or update the `src` in `index.html`), then delete each "Sample image" tag
- [ ] **Reviews:** the three reviews are **samples** tagged "Sample review, replace". Swap in real reviews (with the customer's permission, e.g. from Google or Facebook) and delete the tags. Never publish the samples as if they were real: fake reviews break Australian Consumer Law
- [ ] **About Jason:** a few lines about him, years of experience, insurance and any workmanship guarantee ("About" section), plus a real photo to replace `assets/samples/about.svg`
- [ ] **Hours:** working hours and whether he takes urgent or after-hours jobs (FAQ section and contact details)
- [ ] **FAQ answers:** call-out fee, how he prices jobs, emergency work, payment methods, guarantee. Each yellow answer needs his real policy
- [ ] **Domain:** see [HOSTING.md](HOSTING.md)
