<div align="center">
 <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
 </div>
 
# Lumina Anatomia

An interactive, high-fidelity animal anatomy explorer with X-ray style visualizations for Cow, Elephant, Shark, and Cat.

## Tech Stack

- React (Vite)
- TypeScript
- Tailwind CSS via CDN (configured in `index.html`)

## Run Locally

**Prerequisites:** Node.js (LTS recommended)

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Open the printed local URL in your browser.

## Build

- Create a production build: `npm run build`
- Preview the production build locally: `npm run preview`

## Deployment

This project is optimized for deployment on Vercel:

- Build command: `npm run build`
- Output directory: `dist`

Pushes to the main branch of the connected GitHub repo trigger new deployments automatically.

## Environment / API Keys

This version does **not** use any external API keys at runtime.

- Anatomical facts are served from local fallback data in `services/geminiService.ts`.
- `.env.local` is not required for normal usage.
