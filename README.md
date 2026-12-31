# Resolute Ambitions — Site

Marketing site for Resolute Ambitions, a scholarship nonprofit for future U.S. military officers.

## Stack

- [Astro](https://astro.build) — static-site generator, zero JS by default
- Deployed to GitHub Pages via `.github/workflows/deploy.yml`
- Currently serves at `https://staging.resoluteambitions.com/` as a pre-launch preview. The apex `resoluteambitions.com` is intentionally **not** pointing at the site yet; email routing on the domain is intact.
- Indexing is suppressed three ways while in staging: `public/CNAME` is the staging subdomain, `public/robots.txt` is `Disallow: /`, and `src/layouts/Base.astro` injects `<meta name="robots" content="noindex, nofollow, noarchive">` on every page.
- To launch on the apex later: (1) set `public/CNAME` to `resoluteambitions.com`, (2) in Cloudflare, add A records for the apex (185.199.108.153, .109.153, .110.153, .111.153) — optionally AAAA and a `www` CNAME to `resoluteambitions.github.io` — proxied, (3) `gh api -X PUT repos/ResoluteAmbitions/ResoluteAmbitions.github.io/pages -f cname=resoluteambitions.com`, (4) update `site:` in `astro.config.mjs`, `siteUrl` in `src/layouts/Base.astro`, and the sitemap URL in `public/robots.txt` to `resoluteambitions.com`, (5) remove the `<meta name="robots" ...>` line and switch `robots.txt` back to `Allow: /`. (Note: the staging subdomain will stop working since GH Pages allows one custom domain per repo.)

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
npm run preview  # serve built site locally
```

## Donations

Donations use a [Givebutter](https://givebutter.com) form widget in `src/components/Givebutter.astro`, rendered on `/give`.

To activate it, publish the campaign in Givebutter, and set `GIVEBUTTER_ACCOUNT_ID` (the `acct` value in the embed script) and `GIVEBUTTER_CAMPAIGN` (the campaign's six-character code) in `src/pages/give.astro`. Until both are set, the Give page says online giving opens soon.

## Structure

```
src/
  components/   # Header, Footer, Givebutter
  layouts/      # Base layout (head, header, footer wrapper)
  pages/        # index, our-story, how-it-works, apply, give, contact
  styles/       # global.css
public/         # CNAME, favicon, robots.txt — copied as-is to /
.github/workflows/deploy.yml   # GH Pages deploy on push to main
```

## Future

- Blog at `/blog` — add MDX integration and a `src/content/blog/` collection
- Scholarship application portal — likely needs a backend (forms, file uploads, review workflow); start with a Google Form embed, graduate to a hosted form service or custom backend when volume warrants
