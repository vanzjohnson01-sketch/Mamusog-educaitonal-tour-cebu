# Fieldnotes — A Three-Day Educational Tour of Cebu

A responsive educational-tour portfolio documenting a three-day journey through Cebu. The site brings together destination notes, maps, photographs, videos, and personal reflections in one accessible experience.

## Features

- Full-screen home cover with automatic 0.8-second photo slides and fade transitions.
- Itinerary overview and destination details for all three days.
- Interactive route map, photo galleries, and a video gallery.
- Full-size photo viewer with zoom and swipe navigation.
- Certificate showcase with a full-size, zoomable view of the original certificate.
- Responsive navigation, active section indicators, scroll progress, and back-to-top control.
- Light sky-blue theme and a saved charcoal-and-silver dark theme.
- Repeatable scroll reveals, fade-and-zoom photo entrances, swipe-slide photo viewing, spring-smoothed parallax, and subtle hover motion.
- Reduced-motion support, lazy-loaded media, and mobile-friendly layouts.
- Contact links for email and phone.

## Requirements

- Node.js 20.19+ or 22.12+.
- pnpm (the package manager used by this project).

## Installation

```bash
git clone https://github.com/vanzjohnson01-sketch/educational-tour-portfolio-website.git
cd educational-tour-portfolio-website
pnpm install
pnpm dev
```

Open the local URL printed by Vite (by default, `http://localhost:3000`).

Create a production build with:

```bash
pnpm build
pnpm preview
```

## Deploy to Render

The root `render.yaml` configures a Render Static Site. It publishes the prebuilt `Thing 2/site/` bundle and includes a rewrite for client-side routes. Push the repository to the `main` branch, then in Render choose **New → Blueprint** and connect this repository. Render will create the site and provide its public `onrender.com` URL.

To update the deployed site after changing the app, rebuild and refresh the bundle before pushing:

```powershell
pnpm build
New-Item -ItemType Directory -Force ".\Thing 2\site"
robocopy .\dist ".\Thing 2\site" /MIR
git add .
git commit -m "Update tour portfolio"
git push
```

For manual setup instead of a Blueprint, create a **Static Site** with root directory `Thing 2`, build command `echo "Using the prebuilt static site"`, and publish directory `site`. Set the environment variable `SKIP_INSTALL_DEPS` to `true`, then add a rewrite from `/*` to `/index.html` for SPA navigation. This skips package installation because the bundle is already built. See [Thing 2/README.md](<./Thing 2/README.md>) for details.

## Push your changes to GitHub

Create an empty repository named `educational-tour-portfolio-website` under the GitHub account `vanzjohnson01-sketch`, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Add Cebu educational tour portfolio"
git branch -M main
git remote add origin https://github.com/vanzjohnson01-sketch/educational-tour-portfolio-website.git
git push -u origin main
```
