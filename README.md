# Akaora Inventory — Full Website Redesign

Premium responsive marketing website for **Akaora Inventory**, updated in November 2026.

## What was redesigned

- Brand-new dark hero with real Akaora billing-machine photography and an app-dashboard preview.
- Redesigned navigation, typography, color palette, buttons, product sections, and footer.
- New editorial bento-style features, app experience, hardware presentation, business use cases, and pricing CTA on the homepage.
- Redesigned layouts and responsive styling on **all 9 pages**, not just the homepage.
- Mobile navigation with correct `aria-expanded`, Escape handling, and outside-click closing.
- Subtle scroll reveals, hover interactions, reduced-motion accessibility support, and a low-motion fallback.
- Accessible enlarge-on-click machine gallery on the Bill Machine page.
- Original product images, brand logo, contact details, support FAQs, product comparison, prices, and booking information kept in place.
- WhatsApp booking form includes a phone-number check and sends the completed form details to Akaora Technologies.
- Broken APK download link replaced by a WhatsApp request because the supplied archive **does not contain an APK**.

## Included pages

| File | Page |
|---|---|
| `index.html` | Redesigned homepage |
| `features.html` | Features |
| `bill-machine.html` | Machine details and photo gallery |
| `app.html` | Inventory application |
| `comparison.html` | Product comparison |
| `pricing.html` | Offer and pricing |
| `download.html` | Download / release request |
| `support.html` | Support and FAQs |
| `book-now.html` | Machine booking form |

## Preview / run

This is a static HTML/CSS/JS site and does not need Node.js, a database, or a build process.

1. Extract the ZIP.
2. Open `index.html` in a modern browser. For full local testing, use a static local HTTP server, such as `python -m http.server 8000` from the project folder.
3. Navigate through the pages.
4. To deploy, upload **the contents of this folder** (including `assets` and `downloads`) to your hosting public directory.

## Important notes

- **Marketing site only:** The original ZIP does not contain the actual Inventory POS app, backend, or an admin panel. This redesign does not invent those components.
- **APK missing:** To offer a direct APK download, place a release at `downloads/AkaoraInventory.apk` and restore the APK download link in `download.html`. Until then, visitors can request the file on WhatsApp.
- **Booking:** The `book-now.html` form opens WhatsApp for the business to receive the request. It does **not** store bookings in a backend or process payment.
- **Contact:** WhatsApp and booking target `+91 9997173138`, which was already present in the supplied source. Edit it in `script.js` and the HTML files if needed.
- **Pricing:** The site preserves the original launch offer (₹4,999, crossed-out ₹7,999). Confirm current pricing and hardware inclusions before publication.
- `style.css` is the original stylesheet. `redesign.css` contains the shared site-wide visual redesign. Keep both files linked.
- Fonts use a Google Fonts URL when the network is available, with local system font fallbacks.

## Static checks performed

- All 9 page documents contain a `main` region and a `h1`.
- All local referenced files / image paths exist.
- `script.js` passed a syntax check (`node --check`).
- `redesign.css` passed CSS parsing with no reported parse errors.
- A Chromium browser rendering run was attempted but was blocked by the test environment, so a visual browser QA pass still needs to be done on the deployment/browser of choice.


## November 2026 UI refinements

- Compact hero/title section across all eight internal pages; a shorter homepage hero.
- Consistent SVG interface icons; no decorative emoji placeholders.
- Product media and app screens come from the supplied project ZIP, with a three-image gallery on the homepage.
- Relevant Indian kirana-store photography is externally hosted on Unsplash; it has a local product-photo fallback if offline. See `IMAGE_SOURCES.md` for license / attribution.
- New `refinements.css` is referenced after the existing stylesheets on each page.
- Open `index.html` in a browser or deploy the folder to a static host; no build command or API credentials are needed for marketing-page navigation. Booking uses WhatsApp.
- APK binary was not present in the source ZIP; download CTA points to the request option instead of a broken file.
