# SARVESH — Chrome Elite

A React + Vite portfolio implementation based on the approved Chrome Elite direction.

## Included
- Cinematic hybrid intro built with CSS motion: chrome object, abstract silhouette, metallic SARVESH title, skip and sound-state controls.
- Responsive editorial portfolio pages: Home, About, Expertise, Projects, project details and Contact.
- Five project entries, including AUREVIA GLOBAL (planned import-export venture), with individual generated visual assets in `public/images/`.
- Three.js interactive chrome hero object with pointer response and a CSS fallback.
- Full-screen navigation overlay and reduced-motion support.
- Contact links configured with the supplied email and Instagram handle.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy to Railway
1. Push this folder to a GitHub repository.
2. Create a new Railway project from that repository.
3. Railway should detect the Node/Vite project.
4. Build command: `npm run build`
5. Start command: `npm run preview -- --host 0.0.0.0 --port $PORT`
6. Add a `PORT` variable if Railway does not provide one automatically.

For production static hosting, a static-file server is preferable; the preview command above is a simple starter.

## Personalization before launch
- The intro currently uses a CSS-generated abstract silhouette, not a real portrait or recorded video.
- To use a finished intro film, export an optimized MP4/WebM and replace the intro stage with a video element in `src/App.jsx`.
- Replace generated project visuals with authentic project screenshots and product photography as each project matures.
- AUREVIA GLOBAL is presented as a venture in preparation, not as an already-operating exporter.
- Add your actual GitHub URL once you want it displayed; no GitHub link was assumed.

## Important accuracy note
Project labels and descriptions intentionally distinguish exploration, concept, development concept and ongoing venture. Do not present GlucoFree as medically validated or Phoenix as a live trading platform unless those facts become true.


## Updated V4 intro
The opening screen now uses a clean metallic SARVESH wordmark, a subtle light sweep, a short progress line and a clear Enter Portfolio action. It automatically transitions after about 6.2 seconds. The earlier silhouette/orb composition and inactive sound toggle have been removed.

## Local preview
Run `npm install`, then `npm run dev`, and open the Vite URL shown in the terminal (normally `http://localhost:5173`). Avoid port 6000 in Chrome; it is treated as a restricted/unsafe port by some browsers.
