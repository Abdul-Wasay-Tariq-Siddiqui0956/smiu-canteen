# SMIU Canteen — Responsive Front-end Demo

A redesigned SMIU campus canteen ordering interface built with HTML5, CSS3, Bootstrap 5.3.3, JavaScript and jQuery 3.7.1.

## Run
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Keep an internet connection enabled for the Bootstrap/jQuery/font CDNs and the hero image.

## Features
- SMIU logo in the navbar and footer
- Desktop navigation links displayed inline; tablet and mobile use a responsive right-side slide-out drawer with overlay
- SMIU-inspired green and cream visual theme
- Light/dark theme toggle (saved in browser local storage)
- Locally stored food photos on every menu card
- Food menu with search, category filters and sorting
- Add-to-cart, quantity controls, remove and clear actions
- Checkout form with name, email and phone validation
- Today's special interaction and responsive footer

## Project files
- `index.html` — page structure, sections, navbar, footer, cart and checkout modal
- `css/style.css` — theme, components, responsive layouts and dark mode
- `js/script.js` — menu data, rendering, cart logic, filters and validation
- `assets/smiu-logo.png` — supplied SMIU logo
- `assets/menu/` — food photos used by the menu cards

## Important demo limitation
This is a front-end demonstration. Cart contents are held in page memory and checkout only displays a local confirmation. No order is transmitted to the university, and there is no database, payment gateway, authentication or live canteen integration. The menu prices and opening hours are sample content and should be confirmed by the university before deployment.
