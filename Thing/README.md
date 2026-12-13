# Render deployment bundle

This folder contains the production snapshot of the Fieldnotes app. The repository-level `render.yaml` configures Render to publish `Thing/site/` as a static site and rewrite client-side routes to `index.html`.

The cover cycles automatically to the next photo every 0.8 seconds with a fade in/out. Reduced-motion preferences shorten the fade.
Scroll reveals and photo fade/zoom effects replay as elements re-enter the viewport; the photo viewer also slides smoothly between swiped images. Gentle parallax and reduced-motion support remain enabled throughout.

## Deploy

1. Push the repository, including `render.yaml` and `Thing/site/`, to the `main` branch.
2. In Render, choose **New → Blueprint**, connect the repository, and apply the configuration. The Blueprint skips dependency installation because `site/` is already built. Render will publish the site and assign its public `onrender.com` URL.

To refresh the snapshot after changing the app, run these commands from the project root:

   ```powershell
   pnpm build
   New-Item -ItemType Directory -Force .\Thing\site
   robocopy .\dist .\Thing\site /MIR
   git add .
   git commit -m "Update tour portfolio"
   git push
   ```

The `site/` directory is the generated deployment snapshot. Render automatically redeploys after each push to `main`.

If creating a Static Site manually, set its root directory to `Thing`, build command to `echo "Using the prebuilt static site"`, and publish directory to `site`. Also set `SKIP_INSTALL_DEPS` to `true` and add a rewrite from `/*` to `/index.html`.
