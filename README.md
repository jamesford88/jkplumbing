# J&K Plumbing website

A one-page website for J&K Plumbing, a local plumber in Sunbury, VIC 3429. It's plain HTML, CSS and JavaScript with no build step, so it can be hosted for free on Netlify, Vercel, Cloudflare Pages or GitHub Pages.

| File | What it is |
| --- | --- |
| `index.html` | All page content |
| `styles.css` | Design (brand colours come from the logo: indigo `#3d366a`, water blue `#04aeec`) |
| `script.js` | Quote form and footer year. Form settings are at the top |
| `assets/` | Logo and icons |

To preview, open `index.html` in a browser.

## Before going live

- [ ] **Phone number:** replace `04XX XXX XXX` and `tel:+614XXXXXXXX` in `index.html` (4 places)
- [ ] **Email:** replace `hello@example.com` in `index.html` and `script.js`
- [ ] **Quote form:** create a free form endpoint (e.g. Formspree) and put its URL in `formEndpoint` in `script.js`. Until then, the form opens the visitor's email app
- [ ] **Service area:** confirm the suburb list in the "Service area" section
- [ ] **Licence:** add the VBA plumbing registration number to the footer
- [ ] **Photos:** add some recent job photos (e.g. from the Facebook page) for a "Recent work" section
- [ ] **Reviews:** add real customer reviews if available
- [ ] **Domain:** buy a domain (e.g. a `.com.au`) and connect it to the host
