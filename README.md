# Resolute Ambitions — Site

Marketing site for Resolute Ambitions, a scholarship nonprofit for future U.S. military officers.

## Stack

- [Astro](https://astro.build) — static-site generator, zero JS by default
- Deployed to GitHub Pages via `.github/workflows/deploy.yml`
- Serves at `https://resoluteambitions.com/`; `www` redirects to it. The domain is set in the repository's Pages settings, `public/CNAME`, `astro.config.mjs` and `src/layouts/Base.astro`.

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
  pages/        # index, our-story, apply, give, contact (_how-it-works is hidden: files starting with _ are not published)
  styles/       # global.css
public/         # CNAME, favicon, robots.txt — copied as-is to /
.github/workflows/deploy.yml   # GH Pages deploy on push to main
```

## Future

- Blog at `/blog` — add MDX integration and a `src/content/blog/` collection
- Scholarship application portal — likely needs a backend (forms, file uploads, review workflow); start with a Google Form embed, graduate to a hosted form service or custom backend when volume warrants
