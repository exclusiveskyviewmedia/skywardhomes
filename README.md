# Skyward Homes website (skywardhomes.com.ng)

Static site. No build step. Clean URLs: `/`, `/about/`, `/services/`, `/abuja/`, `/kaduna/`, `/contact/`.

## Deploy
**GitHub Pages:** push this folder to a repo, Settings > Pages > deploy from branch (root). The `CNAME` file sets the domain. Turn on "Enforce HTTPS".
**Netlify / Cloudflare Pages:** connect the repo (no build command, publish directory `/`). `_headers` is picked up automatically. There is deliberately no `_redirects` file (Cloudflare rejects the www rule). To send www to the main domain, use Cloudflare Rules > Redirect Rules.

## DNS (at your .ng registrar)
- GitHub Pages: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and a CNAME `www` to `YOUR-USERNAME.github.io`.
- Netlify / Cloudflare: follow the host's DNS screen. Verify current values in their docs before saving.

## SEO already built in
Unique titles and meta descriptions, canonical URLs, hreflang en-NG, Open Graph and Twitter cards, JSON-LD (RealEstateAgent, WebSite, WebPage, BreadcrumbList, Service list, FAQPage, branch pages), keyword-rich H1/H2s and copy, internal links, `robots.txt`, `sitemap.xml`, 404 page, skip link, lazy-loaded images, preconnects, security headers.

## Do these right after launch
1. Google Search Console: add the domain property, verify via DNS, submit `https://skywardhomes.com.ng/sitemap.xml`, then Request Indexing for all six pages.
2. Bing Webmaster Tools: import from Search Console.
3. Google Business Profile: create one for Abuja and one for Kaduna with the same name, phone and site link. This drives "near me" searches.
4. Meta Business Manager: verify the domain (Brand Safety > Domains) before running ads.
5. Replace the social-share image: create a 1200x630 image, host it at `/assets/og-image.jpg` and update the `og:image` / `twitter:image` tags.
6. Host the logo, eagle and photos on your own domain (`/assets/`) and compress them to WebP. This speeds the site up and removes dependence on the current image links.
7. Add real office addresses and social profile links to the JSON-LD (`address`, `sameAs`) once you have them.
8. Publish blog posts to rank for searches like "average rent in Gwarinpa" or "how to avoid rental scams in Abuja", and list the business on Nigerian property and business directories for backlinks.

## GEO and AEO (AI search and answer engines)
- **Answer blocks:** each page opens with a direct-answer box (marked up as speakable) so assistants and voice search can quote it.
- **Guides page (`/guides/`):** eight plain-language Q&As plus a glossary of Nigerian property terms, with FAQPage and Article schema.
- **Entity facts:** a "Skyward Homes at a glance" fact sheet, consistent name, branches, areas and contact details across every page and in the structured data.
- **Freshness:** visible "Last updated" dates and `dateModified` in the schema. Update both whenever you change a page.
- **AI crawler access:** `robots.txt` explicitly allows major search and AI crawlers. `llms.txt` and `llms-full.txt` give AI assistants a clean summary of the business.
- **Keep it going:** add new Q&As to `/guides/` monthly (for example "what is the average rent in Gwarinpa", once you can share real figures), keep your Google Business Profiles and your site details identical, and get mentioned on Nigerian property and business directories. AI assistants favour facts that appear consistently in several trusted places.

## Abuja and Kaduna pages
`/abuja/` and `/kaduna/` are the exact Meta ad landing pages (same sections, copy, forms and WhatsApp redirects) built inside the website, with the site header, menu and footer around them, plus full SEO tags and structured data. Point your Meta ads at these two URLs.

## Meta Pixel and tracking
The pixel (ID 4743578369234303) is installed on every page. `assets/track.js` records page views, scrolling, time on page, button clicks, form steps and WhatsApp clicks. See `TRACKING-MAP.md` for every event on every page.
