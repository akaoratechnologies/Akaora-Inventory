# Akaora Inventory — December 2026 redesign

A complete static marketing website redesign for Akaora Inventory, using the Akaora light design system: #064EFF, clean typography, pill navigation, SVG icons, subtle transitions and original product assets.

## Pages
- Home, Features, Restaurants, App Screens, Bill Machine, Pricing, Comparison, Download, Book Now, Support.
- All ten pages work as normal static HTML pages; hosted browsers progressively enhance internal links with SPA-style navigation and browser history. The site requires no build command or database.

## Features
- Searchable and category-filtered features directory.
- Interactive gallery of ten real Android screenshots with keyboard navigation and full-screen zoom.
- Five original hardware views with image preview.
- Searchable FAQs and direct contact links.
- Booking form with mobile validation and a prepared WhatsApp message. No bookings or payments are stored or processed on this site.
- Responsive layout, keyboard focus states, reduced-motion support, page metadata, sitemap and robots.txt.

## Download destinations
- Direct Android APK v1.2.5: https://archive.org/download/akaora-inventory-owner-v-1.2.5/Akaora-Inventory.apk
- App Store listing: https://appstore.akaoratechnologies.in/#/app/inventory
- Inventory Basics: https://inventorybasic.akaoratechnologies.in/

These destinations use the supplied URLs. No Android binary is bundled and no Windows/iOS build was supplied. APK availability and binary integrity were not independently checked.

## Run or deploy
Extract the ZIP and open index.html for a local file preview. For SPA navigation, serve the folder through a static HTTP server (e.g. `python -m http.server 8000`) or deploy the contents to your existing GitHub Pages / web hosting directory. Keep the assets directory intact. No build command or API keys are needed. The existing GitHub Pages workflow has been retained.

## Verification and limitations
- All ten pages checked for local asset paths, exact supplied APK and App Store links, and single main/h1 regions.
- JS syntax and CSS top-level parsing checked.
- Offline Chromium rendering and horizontal overflow checks passed at 1440px and 390px on all ten pages. Feature filters, screenshot and printer zoom, FAQ search, booking phone validation, WhatsApp message generation and mobile menu passed interaction checks without JS page errors.
- Browser environment blocked HTTP navigation; hosted SPA navigation, actual external links and live deployment remain to be verified on the hosting environment.
- Original product assets and contact information are retained. Original introductory price of Rs. 4,999 (from Rs. 7,999), first 100 customers, is shown subject to confirmation. Third-party comparison details were retained from supplied content and not independently verified.
- This is the public marketing website, not the POS application itself. No new backend, authentication service, payment system or app binary is included.


## Logo update
The supplied glossy blue Inventory icon replaces the website brand marks, app-download artwork, favicon, Apple touch icon, and primary brand mark on the social preview. Original application screenshots, printer artwork, layouts, features and download links are unchanged.
