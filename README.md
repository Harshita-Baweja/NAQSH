# NAQSH – Luxury Fashion E-commerce Website

NAQSH is a React + TypeScript storefront for a curated fashion label. It includes product browsing, collections, product details, a shopping bag, wishlist, account views and a newsletter form. Firebase/Firestore is used by the existing client-side application for its configured data and authentication features. An Express API provides health, newsletter validation and checkout calculation endpoints.

## Technology
- React, TypeScript and Vite
- Express.js API
- Firebase Authentication and Cloud Firestore (requires a configured Firebase project)
- Vercel (frontend) and Render (API)

## Run locally
1. Install Node.js (LTS).
2. Extract this repository and open its folder in VS Code.
3. In the terminal run `npm install`.
4. Start the frontend: `npm run dev`.
5. In a second terminal run the API: `npm run dev:server`.
6. Open the Vite URL shown in the first terminal (normally `http://localhost:5173`).

For local API requests, set `VITE_API_URL=http://localhost:3000` in a local `.env` file in the project root, then restart Vite. Do not commit `.env` files.

## Environment variables
### Frontend (Vercel)
- `VITE_API_URL`: Base URL of the deployed Express API, for example `https://naqsh-api.onrender.com`.
- Firebase client configuration must be valid for the Firebase project used by this app. Firebase client keys are not server secrets, but Firestore Security Rules must enforce proper access control.

### Backend (Render)
- `ALLOWED_ORIGINS`: Comma-separated list of permitted frontend origins, e.g. `https://your-site.vercel.app,http://localhost:5173`.
- `PORT`: Supplied automatically by Render; the server reads it automatically.

## Deploy frontend to Vercel
1. Import this GitHub repository into Vercel.
2. Use the repository root as the project root.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add `VITE_API_URL` with the Render API URL in Vercel project environment variables, then redeploy.

## Deploy API to Render
1. Create a new Render Web Service and connect this repository.
2. Runtime: Node.
3. Build command: `npm install && npm run build:server`.
4. Start command: `npm start`.
5. Set `ALLOWED_ORIGINS` to the exact Vercel frontend origin.
6. After deployment, test `/api/health` on the Render URL.

## Important project notes
- The checkout API validates cart values sent by the browser. A real commerce system must load product prices from a trusted server-side catalog and must not trust client-supplied prices.
- The newsletter endpoint currently validates and acknowledges an email; it does not yet persist subscribers or send emails.
- Configure Firestore Security Rules before using real customer accounts, wishlists or orders. Never leave public write access to private customer or order data.
- Do not commit Firebase service-account credentials, API secrets, `.env` files or customer data.
