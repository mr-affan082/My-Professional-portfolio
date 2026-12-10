# 3D Portfolio (React + Vite + React Three Fiber)

Scroll-driven 3D portfolio: your model moves, rotates and the camera glides between sections.

## 1. Add your model
1. Open your Meshy model → **Download** → choose **GLB**.
2. Save it as `public/model.glb` (exact name).
3. It is auto-centered and auto-scaled, so any size works.

Until `public/model.glb` exists, a placeholder torus-knot is shown.

## 2. Add your info
Edit `src/data.js` (name, about, projects, skills, email, socials).
Also change the `<title>` in `index.html`.

## 3. Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview
```

## Tweak the motion
`keyframes` in `src/data.js` has one entry per section: model position, Y rotation, scale and camera position.
Add a section in `src/Overlay.jsx` and a matching keyframe, and the page count updates automatically.

## Deploy
Upload `dist/` to Vercel, Netlify or GitHub Pages. For a sub-path on GitHub Pages, set `base` in `vite.config.js`.

## Tip
If the GLB is heavy (>10 MB), compress it: `npx gltf-transform optimize public/model.glb public/model.glb --compress draco`
(then add a Draco decoder path in `Model.jsx` if needed; drei's `useGLTF` loads one from a CDN by default).
