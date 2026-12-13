# Trilok Venkat Portfolio (Separated Files)

## Project structure

- `index.html` — page structure and React/HTM CDN script loading
- `css/style.css` — extracted inline styles and utility CSS
- `js/app.js` — portfolio application logic
- `assets/` — six image assets extracted from the original HTML

## Run locally

Because this portfolio loads React, ReactDOM, and HTM from public CDNs, open `index.html` in a modern browser with an internet connection.

For a local web server, from this folder run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to Vercel

1. Upload the contents of this folder to your GitHub repository (keep the folder structure).
2. In Vercel, import that repository.
3. Set Framework Preset to `Other`.
4. Leave Build Command and Output Directory empty if Vercel allows it.
5. Deploy.

The homepage is `index.html`, so Vercel can serve it from the root URL.

## Notes

- React 18, ReactDOM 18, and HTM remain loaded from jsDelivr CDNs.
- Google Fonts remain loaded from Google Fonts.
- The original six embedded WebP/JPEG images have been extracted into `assets/`.
- No build step is required.
