# westgarsoundcompany.com

Static site for Westgar Sound Company, a division of Westgar (westgar.net). Hosted on Cloudflare Workers, deployed from GitHub.

## Editing
- All text, services, credits and clients live in `content.js`. Edit, commit, push; Cloudflare redeploys on its own.
- Posters and laurels are in `images/`. Fonts are self-hosted in `fonts/` (licenses included).
- Title style: `heroStyle` in `content.js` ("scope" is the chosen one; preview others with `?hero=original` or `?hero=fader`).
- The reel section stays hidden until `reel` is set in `content.js`.

## Going live
1. Push this repo to GitHub (`westgar-dev/westgarsoundcompany-site`, branch `main`).
2. Cloudflare > Workers & Pages > Create > Import from GitHub > pick the repo. Project name `westgarsoundcompany`. Check the workers.dev address.
3. Add westgarsoundcompany.com to Cloudflare (free plan) and switch the nameservers at the registrar to the two Cloudflare ones.
4. On the Worker, add custom domain `westgarsoundcompany.com`; add `www` as well, with a redirect rule www to root (301).
5. If the domain ever gets email, add its MX/SPF/DKIM/DMARC records in Cloudflare DNS (mail records are never proxied).
