# Kilele Explorers — static website

This is the lightweight public site. It runs using only HTML, CSS, and JavaScript. No build step, Python, backend, Streamlit, account, or database is required.

## Preview
Open `index.html` directly in a modern browser, or serve this folder with any static HTTP server.

## Publish
For the public informational website, in GitHub repository **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select the `kilele-static` branch and `/docs`, then Save. If merging this work to main, select main and /docs instead. GitHub Pages must be enabled by the repository owner. Use a host permitting commercial activity if Kilele begins accepting bookings or payments.

Only the docs folder is served. The existing Streamlit/FastAPI application and its data are not migrated or deleted. No personal database contents are published here.

## Update content
Edit `trails.js` to maintain the trail catalogue. It contains seven existing seeded trails and their approximate figures; confirm geography, exact trailheads, distance and conditions before treating the catalogue as a navigation or safety reference.
- Update `SITE.events` with confirmed events: `{title: "Name", date: "YYYY-MM-DD", description: "Details"}`.
- Set `SITE.whatsapp` to the confirmed public international number (digits only) and/or `SITE.email` to an official email address.
- No contact details or dates were invented. The empty states are intentional.
- The WhatsApp share action shares a personal plan to a chosen recipient; it is not a booking channel unless an official contact is configured separately.
- Saved trails, one plan, and the checklist use local browser storage, not accounts or cross-device sync. The privacy dialog includes a clear-data control.
- Photos reuse existing catalogue image blobs.

## Manual smoke test
Open index.html and check the mobile and desktop layouts. Search/filter the seven trails, open a detail dialog, save a trail and toggle Saved only, reload, create and clear a plan, check the checklist, and clear all local data from Privacy. Verify the maps search and WhatsApp share actions open the intended services. Confirm official contact details and route measurements before production publication.
