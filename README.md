# Sarthak Upadhyay Portfolio

A responsive React portfolio with an Express API, MongoDB Atlas persistence, and a contact form.

## Project layout

- `client/` — React 19 and Vite frontend
- `server/` — Express API and Mongoose models
- `screens/` — original design reference

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. In `server/`, copy `.env.example` to `.env` and set `MONGODB_URI` to an Atlas connection string. Keep the file private.
3. In `server/`, run `npm ci`, then `npm run dev`.
4. In `client/`, copy `.env.example` to `.env` (the default API URL is `http://localhost:5000`), run `npm ci`, then `npm run dev`.
5. Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

The portfolio displays its bundled project list if the API cannot be reached. The contact form requires the API and a connected MongoDB database.

## Deploy

Deploy the API to Render first, then point the Vercel client at its public URL. Follow [Deployment](DEPLOYMENT.md) for the exact settings and environment variables.

Never commit `.env` files, database credentials, or other secrets. Set production values in the hosting providers' environment variable settings.
