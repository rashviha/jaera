## Jaera Draft To Deploy(D2D)
**Jaera** is a service-based platform designed to help students take their projects from an initial idea to a live, deployed product. Whether you're stuck on planning, building, or shipping, Jaera provides hands-on support to get your project across the finish line.

# Local Development
1. Install dependencies:
  `npm install`
2. Start the development server:
   `npm run dev`
3. Build for production:
   `npm run build`

# Configuration
Copy .env.example to .env to enable WhatsApp checkout and contact email.
`VITE_*` values are included in the public browser bundle. Use them only for public contact details; never put passwords, API keys, or other secrets in them.
Update the two floating WhatsApp contact numbers and messages in src/config/whatsapp.js.
GitHub Pages deploys from the `main` branch via `.github/workflows/deploy.yml`. In repository settings, set Pages' build and deployment source to GitHub Actions.

# Deployment
[ ] Confirm add-on prices in `src/data/pricing.js`

[ ] Replace sample projects in `src/data/projects.js`

[ ] Replace `public/logo.png` and `mascot.png` (currently cropped from the PDF mockup) with final originals

[ ] Add social links, legal pages, and FAQ delivery details
