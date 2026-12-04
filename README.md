# Mountain Hub website

The new mountainhub.africa, built with Next.js from the approved Mountain Hub website design (Home, Programmes, Portfolio, Insights, About, Partner with us).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Deploy

**GitHub Pages (current preview).** `.github/workflows/pages.yml` builds every push and pull request and publishes `main` to `https://<owner>.github.io/<repo>/`. In the repo, set Settings → Pages → Source to **GitHub Actions** once. When moving to mountainhub.africa, remove the `NEXT_PUBLIC_BASE_PATH` line from the workflow and add the custom domain.

`npm run build` produces a fully static site in `out/` (no server needed).

**Cloudflare Pages** (the current domain already sits behind Cloudflare):
1. Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset: Next.js (Static HTML Export). Build command `npm run build`, output directory `out`.
3. Every pull request gets its own preview URL. Merge to `main` to publish.
4. When the team signs off, add `mountainhub.africa` under the project's Custom domains.

Vercel or Netlify work the same way with the same build command and `out` directory.

## Structure

```
app/
  layout.tsx          site shell, fonts, metadata
  globals.css         brand tokens + shared building blocks + phone rules
  pages.css           page-scoped styles carried over from the design
  page.tsx            Home
  programmes/ portfolio/ insights/ about/ partner/   one page each
components/
  Header.tsx          nav with active state (sticky)
  Footer.tsx          footer with newsletter, links, addresses
public/images/        photos (sponsor strips cropped) and partner logos
scripts/convert.py    one-off converter used to turn the design artboards into pages
```

Content is word for word from the current site. Colours and type follow the Mountain Hub design system: deep purple `#29003C`, orange `#FF4000` for the one main action per screen, sky `#B4DAF4`, Montserrat.

## Not yet done

- **French edition.** The current site has `/fr/`; this build is English only.
- **Forms.** Newsletter, report download and the portfolio filters are visual only; they need a backend or a form service.
- **Team portraits** (About) and the **ten-regions map** (Programmes) are still placeholders.
- **Placeholder links.** Contact, Press, Careers, Privacy, Terms, How we count, Hire our talent, programme detail pages and the community join links point to `#`.
- **Content flags carried from the live site:** the Design Bootcamp description is the French MHTech Internship text; "[Dates to confirm.]" and the governance placeholders on About; the second CITS edition is dated 2025 on Partner and 2026 on Insights.
