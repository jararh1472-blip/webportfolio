# Jarar Haider Portfolio

A professional, dark-themed web portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Features
- Modern dark aesthetic with red accents
- Responsive design
- Smooth scroll animations
- Service cards and about section

## Deployment

### GitHub Pages
1. Export the project to a GitHub repository.
2. Go to Repository Settings > Pages.
3. Select the `gh-pages` branch (if you have a build script) or use a GitHub Action for Vite.
   - *Note: The `base: './'` in `vite.config.ts` ensures assets load correctly.*

### Netlify
1. Connect your GitHub repository to Netlify.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist`.
4. The included `netlify.toml` handles SPA routing.

## Local Development
```bash
npm install
npm run dev
```
