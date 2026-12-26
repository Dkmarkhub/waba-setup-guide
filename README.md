# WABA Setup Guide

Independent multi-page learning hub for WhatsApp Business Platform setup.

## Pages
- Overview / interactive setup finder
- Getting started and business identity
- Setup paths
- Cloud API implementation guide
- WhatsApp Business app Coexistence
- Messaging categories, templates and consent
- India pricing estimator
- Troubleshooting
- Local launch checklist
- Official resources

## Run locally
Open `index.html` in a browser or serve this directory with any static file server.

## Notes
- No build step or framework required.
- The checklist uses browser localStorage.
- The pricing estimator is illustrative and must be checked against the current Meta rate card.
- Add canonical URLs, sitemap.xml, and production Open Graph image after the final public domain is selected.
- This site is independent and is not affiliated with Meta.

## GitHub Pages deployment
1. Upload the contents of this package to the repository root (so `index.html` is at the root).
2. In GitHub, open Settings → Pages.
3. Choose Deploy from a branch, select `main` and `/(root)`, then Save.
4. Wait for the Pages deployment, then test every page over HTTPS.
5. Once the final public URL is confirmed, add canonical tags and a sitemap using that exact URL, then submit it in Google Search Console.

The current package intentionally does not hard-code a canonical domain because the final public hostname has not been selected or verified.
