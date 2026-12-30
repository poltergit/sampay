# Sampay

A concept clothing store where product photos hang as 3D cloth on a clothesline, and the weather you pick decides what to wear.

## Features
- Cloth simulation (three.js) you can tug and drag into a basket
- Sunny, windy, rainy and night scenes, with optional sound
- Search, filters, saved items, size finder, bag and demo checkout

## Run locally
The 3D textures will not load from a double-clicked file, so serve the folder:

    python3 -m http.server 8000

Then open http://localhost:8000. An internet connection is needed for three.js and Google Fonts.

## Deploy with GitHub Pages
In the repository: Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.

## Files
- `index.html`: page structure
- `styles.css`: styling
- `app.js`: products, cloth, weather and shop logic
- `images/`: cropped product photos

## Limits
This is a front-end prototype. Products, prices, sizes and policies are placeholders. No orders or payments are processed. Saved items, bag, chest size and demo orders stay in the visitor's browser.

## Credits
Photos from Pexels, by Ron Lach, Angela Roma, Vie Studio, Artem Podrez and MART PRODUCTION (see https://www.pexels.com/license/).
