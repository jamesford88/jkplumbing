# Hosting plan

Goal: keep the site online for the lowest yearly cost and almost no maintenance.
The only ongoing cost is the domain name. Hosting stays free.

## Stage 1: free hosting now (GitHub Pages, $0)

The site is static (no server or database), so GitHub Pages can host it for free, with HTTPS.

1. In this repo, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick branch **main** and folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at **https://jamesford88.github.io/jkplumbing/**.

Every push to `main` updates the live site automatically. On a free GitHub account the repo must stay **public** for Pages to work.

## Stage 2: fill in the details ($0)

- Replace everything highlighted yellow (see the checklist in `README.md`).
- **Quote form:** sign up for a free form service such as Formspree, then put the form URL in `script.js`. Enquiries then arrive by email.
- **Google Business Profile** (free): for a local trade this usually brings in more calls than the website itself. Add the website link to it once the site is live.

## Stage 3: your own domain (about $15–30 a year)

You don't need to move the hosting. You buy a domain and point it at GitHub Pages, so hosting stays free.

1. **Buy the domain**, e.g. `jkplumbingsunbury.com.au`.
   - A `.com.au` needs an Australian ABN. Register it **in Jason's name with his ABN** (70 683 381 226) so the business owns it.
   - Use any auDA-accredited registrar. Compare the **renewal** price, not the first-year deal. Skip the hosting, email and "SEO" add-ons; none of them are needed.
   - Turn on **auto-renew** and keep the registrar login somewhere safe. Most of the risk with a site like this is a domain lapsing by accident.
2. **Point the domain at GitHub Pages** in the registrar's DNS settings:
   - Four `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record for `www` pointing to `jamesford88.github.io`
3. In **Settings → Pages**, enter the domain under **Custom domain**, wait for the DNS check, then tick **Enforce HTTPS** (the certificate is free and renews itself).
4. Optional but recommended: verify the domain under your GitHub account's **Settings → Pages** so no one else can claim it.
5. **Email** like `jason@yourdomain.com.au`: use the registrar's free **email forwarding** to send it to his existing inbox. A paid mailbox isn't needed.

## What it costs and what needs doing each year

| Item | Cost |
| --- | --- |
| Hosting (GitHub Pages) | Free |
| HTTPS certificate | Free |
| Quote form (free tier) | Free |
| Domain `.com.au` | About $15–30 a year, depending on registrar |

Yearly maintenance: make sure the domain renews. Content changes (new photos, phone number) are small edits to `index.html`.

If he ever wants to edit the site himself without GitHub, it can move to Netlify or Cloudflare Pages (also free) in a few minutes, because it's plain HTML.
