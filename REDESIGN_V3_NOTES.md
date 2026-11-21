# Akaora Inventory — Official App Theme Website (V3)

This update applies the supplied **Akaora Inventory app logo** and official app colors across the existing static marketing website, and showcases genuine Android screenshots supplied by the Akaora team.

## Design changes
- New official app logo in the header, footer, favicon, and Apple touch icon.
- Unified dark navy / electric purple palette, with orange as a subtle accent that echoes the logo.
- Existing compact internal page headings retained; mobile navigation improved.
- Every icon continues to use SVG rather than emojis.
- Local machine product photography retained, with light photographic plates for clarity.
- All local product and app images included inside the ZIP; no third-party image hosting needed.

## Actual app screen previews
- Homepage: three real Android screens (Dashboard, Billing, Checkout).
- `app.html`: interactive gallery with **10 actual supplied screenshots**, feature tabs, thumbnail gallery, previous/next controls, keyboard navigation and full-screen viewing.
- `features.html`: Dashboard, Billing, Tables, and More section screenshot previews.
- `download.html`: genuine Dashboard and Billing screenshot display.
- Original supplied Android screenshots converted to small WebP files in `assets/app-ui/`.

## Running
- Unzip and open `index.html` in a web browser, or run `python -m http.server 8000` from the folder, then browse to `http://localhost:8000`.
- Deploy static files as usual to GitHub Pages, Netlify, Cloudflare Pages, or static hosting.
- JavaScript remains plain JavaScript, no npm packages required.

## Important
- This is the **marketing website**, not the APK/billing software itself.
- APK binary was not included in the source, so the download page retains the request/install guidance instead of linking a nonexistent APK.
- The WhatsApp booking number and original offer content are preserved from V2; confirm their accuracy before publishing.
- Product screenshots show the real sample shop/data visible in user-supplied captures. They do not represent a live connected website demo.
