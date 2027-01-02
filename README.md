# Jaera D2D

'''npm install''', then '''npm run dev''' (build: npm run build).
Copy .env.example to .env to enable WhatsApp checkout and contact email.
`VITE_*` values are included in the public browser bundle. Use them only for public contact details; never put passwords, API keys, or other secrets in them.
Update the two floating WhatsApp contact numbers and messages in src/config/whatsapp.js.
GitHub Pages deploys from the `main` branch via `.github/workflows/deploy.yml`. In repository settings, set Pages' build and deployment source to GitHub Actions.

Before launch: confirm add-on prices (src/data/pricing.js), replace sample projects (src/data/projects.js), replace public/logo.png and mascot.png (cropped from the PDF mockup) with originals, add social links, legal pages and FAQ delivery details.
