# Railway deployment bundle

This folder contains a production snapshot of the Fieldnotes app and the files Railway needs to serve it. It is intentionally separate from the source project so Railway can use `Thing` as its service root directory.

The cover cycles automatically to the next photo every 0.8 seconds with a fade in/out. Reduced-motion preferences shorten the fade.
Scroll reveals and photo fade/zoom effects replay as elements re-enter the viewport; the photo viewer also slides smoothly between swiped images. Gentle parallax and reduced-motion support remain enabled throughout.

## Deploy

1. From the project root, build the app and copy the result into this folder:

   ```powershell
   pnpm build
   New-Item -ItemType Directory -Force .\Thing\site
   robocopy .\dist .\Thing\site /MIR
   ```

2. Push the updated project to GitHub.
3. In Railway, create a service from the repository and set **Root Directory** to `/Thing`.
4. Deploy. Railway detects `Dockerfile`; Nginx serves the SPA, photos, and videos using Railway's `PORT`.

The `site/` directory is the generated deployment snapshot. Rebuild and copy it again whenever the application changes.
