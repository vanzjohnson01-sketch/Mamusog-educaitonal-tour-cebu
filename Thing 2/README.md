# Render deployment bundle

This folder contains a prebuilt static snapshot of the Edutour portfolio. Render publishes `site/` directly, so no dependency installation or server process is needed.

## Manual Render settings

- Service type: **Static Site**
- Root Directory: `Thing 2`
- Build Command: `echo "Using the prebuilt static site"`
- Publish Directory: `site`
- Environment variable: `SKIP_INSTALL_DEPS=true`
- Rewrite: `/*` to `/index.html`

The repository's `render.yaml` uses the same settings for a Blueprint deployment. A manually created Render service does not automatically apply that file; set the values above in the service dashboard.

## Refresh the snapshot

Run these commands from the repository root after changing the application:

```powershell
pnpm build
New-Item -ItemType Directory -Force ".\Thing 2\site"
robocopy .\dist ".\Thing 2\site" /MIR
git add "Thing 2" render.yaml README.md
git commit -m "Refresh Render deployment bundle"
git push
```
