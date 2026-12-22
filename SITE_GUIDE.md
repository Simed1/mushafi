# Mushafi website guide

The Arabic page is index.html. English lives in en/index.html. The Android project is separate. No build or account is needed to preview these files.

## Preview

From the website folder run `python -m http.server 8765 --bind 127.0.0.1` if the preview is no longer running. Visit http://127.0.0.1:8765/ or http://127.0.0.1:8765/en/. Use /?lang=ar to override a saved English preference. Opening HTML by double-click will block the catalog in some browsers.

The preview is local to this computer. The sharing button intentionally points to the official public address, which will still show the old site until publication.

## After Google Play goes live

1. Open the listing from a signed-out browser and check the name and availability in both languages. Keep the current names unless the listing changes.
2. In config.js **line 1** change `window.appIsLive = false;` to `window.appIsLive = true;`. Save and reload. This enables the official localized badges and desktop QR. It does not publish anything.
3. Check the top, Tasmee, mobile sticky and bottom badges. The Play referrer uses website and a placement of hero, tasmee, sticky, footer or qr. No analytics script is needed. The QR SVG encodes the same package and its own referrer. If the package ever changes, regenerate the SVG and update the structured data in both HTML files too.
4. Review before authorizing a merge or push. The hosting path is /mushafi/. Preserve privacy.html, delete-data.html, terms.html and the #ar and #en anchors. Check the actual public social cards after deployment. Localhost is invisible to messaging services.

## Updating the catalog and text

- Open data/catalog.json in a text editor. Under recordings each row contains the riwayah code, display name and surah count. Add or remove a row only after verification. The site counts the rows automatically. Exactly 114 means a complete recording. The four existing traditions are hafs, warsh, qaloon and shubah. Adding a fifth needs matching labels, filter and edition mapping in assets/site.js.
- Under languages each entry is one supported app interface. The count updates automatically. Under books each pair is the Arabic and English display title. Under translations list only the English editions. Additional translation languages need matching UI changes. See AUDIT.md for the source snapshot.
- The website copy lives in data/ar.js and data/en.js. Keep keys and quotation marks intact. Update titles, summaries and share cards separately when names or marketing copy change. Use trusted text only, as the templates use HTML.
- For another language, create data/xx.js from data/en.js using a two-letter lowercase language code in place of xx. Change the opening `const t=` to `export default `, set dir to rtl or ltr and translate the values in order. Visit /?lang=xx to preview with just that file. English book titles and badges are the fallback. To give it an indexed route, copy en/index.html to xx/index.html, update lang, direction, translation loader, titles, metadata, canonical and alternate links. Register the route and language choice in assets/site.js and the sitemap. The current switch is bilingual. Have a native speaker review the new route.
- Replace both the PNG and WebP with the same basename in assets/screenshots. Match the phone aspect ratio and check for notifications, personal progress and location. Never retype Quran text. The two muted demo files are assets/demo.webm and assets/demo.mp4. The hero and video posters are daily-home-ar.webp and daily-home-en.webp. Keep the matching PNG fallbacks and the full 9:16 artwork. The two social images are assets/share-ar.jpg and assets/share-en.jpg, both 1200 × 630.
- Fonts are self-hosted Amiri Bold and Readex Pro with the accompanying OFL licenses. The English display face uses the local Georgia/serif stack. All Quran pages come from the app captures. Google Play badges are the official unmodified Arabic and English images from Google Play. Keep their proportions and clear space.
- The legal pages (privacy.html, delete-data.html, terms.html) share assets/style.css and assets/legal.js. Change the Arabic and English text together, update the effective date, and raise the number in style.css?v= after a style change.

## Before any public release

Use both languages, three theme swatches and phone/desktop widths. Exercise search and all filters. Verify the app name and latest catalog, privacy disclosures, the download switch, and all support links. Check that the two official URLs produce the correct social preview after the updated site becomes public. Do not share private screenshots or imply that Tasmee replaces a teacher.

## Screenshot update • 20 December

The social cards show home-ar or home-en. The video is a silent 14-second Samsung recording from the Arabic interface. Its Tasmee segment shows the ready state. The four selectable live examples in the second hero use the supplied Play pack (tasmee-1 through tasmee-4 for each language). Keep their 9:16 proportions. These are separate from the ready screen in the instructions.

The page color shortcuts use eight page-* captures of the same Quran page from PAGE_THEMES in mushaf/app.js. The current reader picker excludes the legacy cream option for an ivory user. These controls are independent of the three app themes. Home previews for the light themes and several detail screens use Arabic UI. A visitor can tap a feature screenshot to enlarge it.

Screen captures were taken in the installed audit preview with personal city and reading details hidden temporarily before capture. The demo does not use microphone audio. No separate location-bearing Qibla view or personal history is included. The app language, Forest appearance, Home screen, automatic rotation and disabled demo mode were restored.
