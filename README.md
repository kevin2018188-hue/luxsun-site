# LUXSUN Energy — Solar Inverter & Lithium Battery Site (Nigeria)

A mobile-first, SEO-friendly showcase website for a solar inverter and lithium
battery supplier serving the Nigerian market. Built with pure HTML/CSS/JS — no
build step, deployable to any static host.

## Files

```
luxsun-site/
├── index.html        # Homepage (all sections)
├── css/style.css     # Styles (mobile-first, brand theme)
├── js/config.js      # *** EDIT THIS: WhatsApp no., email, products ***
├── js/main.js        # Nav, FAQ, product render, WhatsApp + form logic
├── robots.txt        # SEO
├── sitemap.xml       # SEO (domain placeholder)
└── 404.html          # Error page
```

## Before you go live — EDIT `js/config.js` and the HTML

1. **WhatsApp number** — already set to `2348163351016` (`+234 816 335 1016`).
   Keep it as digits only, with country code, no `+` or spaces.
2. **Email** — already set to `luxsun.jason@gmail.com`.
3. **Domain** — replace every `luxsunenergy.com` with your real domain
   (canonical link, JSON-LD, sitemap.xml, robots.txt).
4. **Products** — add/remove models in `js/config.js`; the product cards
   render automatically. The form's `<select>` options in `index.html` should
   match.

## How the inquiry flow works

- **WhatsApp Business (primary):** every "WhatsApp" button and the floating
  button open `https://wa.me/2348163351016?text=...` with a prefilled message.
  The form, on submit, builds a structured message (name, phone, product, qty,
  details) and opens it in WhatsApp — so the lead reaches you directly even if
  no backend exists. This is the reliable channel.
- **JSON + email (secondary):** on submit, the form also emails a JSON copy of
  the inquiry to `luxsun.jason@gmail.com` via a `mailto:` link (the JSON is
  embedded in the body, base64). The same record is appended to
  `localStorage` (`luxsun_leads`).
- **Export:** the "Export inquiries (.json)" button in the form downloads all
  stored leads as a `.json` file — your offline lead archive.

## To capture leads in a backend (optional, recommended)

Static hosting has no server, so the form currently routes leads to WhatsApp
(the primary channel) and logs them locally. If you want the form to also email
you directly, pick one:

1. **Formspree** — set form `action` to your Formspree endpoint
   (`https://formspree.io/f/YOURID`) and add `method="post"`. Free tier enough
   for low volume.
2. **Netlify Forms** — if deploying on Netlify, just add `data-netlify="true"`
   to the `<form>`; submissions appear in the Netlify dashboard and email you.
3. **Custom endpoint** — point `action` at your API; the JS `saveLead()` stays
   as a client-side backup.

## Local preview

```bash
cd luxsun-site
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Deploy (static host)

- **Netlify / Vercel:** drag the folder in, or `npx vercel`.
- **GitHub Pages:** push to a repo, enable Pages, set the root to the
  `luxsun-site` folder. After your real domain is added, update the canonical
  + sitemap domain.

## SEO notes

- Title/description, Open Graph, Twitter Card, and JSON-LD `LocalBusiness`
  schema are in `index.html`.
- Keywords target Nigerian search intent ("solar inverter Nigeria",
  "lithium battery Nigeria", "inverter price Lagos", etc.).
- After launch: submit `sitemap.xml` in Google Search Console and Bing Webmaster
  Tools, and add a Google Business Profile with the WhatsApp number.
