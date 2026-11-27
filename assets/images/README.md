# Campus Images

This folder is reserved for **official Kabankalan Catholic College Inc.**
photography.

## Current state

`index.html` currently loads placeholder images from `picsum.photos`
(generic stock photos, **not** KCC campus photos). They are used only so the
layout can be previewed.

## To use real photos

1. Add image files here, e.g. `kcc-hero.jpg`, `kcc-library.jpg`, etc.
2. Update the `src` attributes in `index.html` to point at the local files:

   ```html
   <img src="assets/images/kcc-hero.jpg" alt="Kabankalan Catholic College campus" />
   ```

3. Keep images reasonably sized (recommended: 1200–1600 px wide, compressed
   JPEG/WebP) so the page stays fast on mobile connections.

## Rules

- Do **not** use photos of other institutions and present them as KCC.
- Always write descriptive `alt` text.
- Prefer real campus, student activity, and academic-event photography.
