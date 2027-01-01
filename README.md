# BOLTREX — Inferno Visual Demo

A lightweight, static-site-ready visual demo. It provides a draggable floating Eagle logo, a cyan glow, a transparent five-second cinematic overlay with a red inferno-style screen-edge frame, and a compact two-second `DEMO COMPLETE` result.

## Project files

- `index.html` — preview and installation page
- `stream.js` — self-contained injected visual demo
- `assets/boltrex-logo.jpg` — supplied BOLTREX logo image

## Run locally

Serve the folder with any static file server and open `index.html`. The Preview button injects `stream.js` into the page.

## Render Static Site

1. Push the project folder to a GitHub repository.
2. Create a Render **Static Site** connected to that repository.
3. Set **Publish Directory** to `.` (repository root).
4. Deploy. `stream.js` and `assets/boltrex-logo.jpg` are served as static files.

## Bookmarklet loader

Replace `YOUR-RENDER-URL` with the exact deployed Render hostname:

```javascript
javascript:(()=>{let s=document.createElement('script');s.src='https://YOUR-RENDER-URL/stream.js?v='+Date.now();document.body.appendChild(s)})();
```

## Controls

- Drag the floating logo with mouse or touch.
- Tap/click the logo to run the animation.
- The overlay lasts 5 seconds, followed by a 2-second compact demo label.
- To remove the injected demo, run `window.__BOLTREX_VISUAL_DEMO__?.cleanup()` in the page console.

This is a visual-only demo. It does not read market data, connect to Quotex, or provide trading signals.
