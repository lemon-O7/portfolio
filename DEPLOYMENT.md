# Deployment

Deploy the server first so its public URL is ready when you configure the client.

## 1. Prepare MongoDB Atlas

1. Create or select a MongoDB Atlas cluster and database user.
2. In Atlas Network Access, allow the outbound IP ranges listed for your Render service.
3. Copy the application connection string. Replace its username, password, and database name as needed. Keep the completed URI private.

## 2. Deploy the API to Render

1. In Render, create a **New + → Blueprint** from this repository and select `render.yaml`, or create a **Web Service** manually.
2. Set the service root directory to `server/`.
3. Set the build command to `npm install` and start command to `npm start`.
4. Add these environment variables in Render (or enter them when prompted by the Blueprint):
   - `MONGODB_URI` — the private Atlas connection string
   - `CLIENT_URL` — the exact public Vercel origin, such as `https://your-portfolio.vercel.app` (no trailing slash)
   - `NODE_ENV` — `production`
5. Deploy. Check `https://<render-service>.onrender.com/api/health`; `status` should be `ok` and `database` should be `connected`.

## 3. Deploy the client to Vercel

1. Import the repository into Vercel.
2. Set the project root directory to `client/`.
3. Add `VITE_API_URL` with the Render service origin, for example `https://<render-service>.onrender.com` (no trailing slash and no `/api`).
4. Deploy the client. Vercel uses `client/vercel.json` to send client-side routes to the app entry point.
5. If the Vercel domain was not known when configuring Render, update Render's `CLIENT_URL` to the deployed origin and redeploy or restart the service.

## 4. Verify the deployment

1. Open the Vercel site and check the Projects section.
2. Submit a contact form message and confirm the success state.
3. Check the browser console and network panel for failed API requests.
4. Confirm the Render health endpoint reports a connected database.

## Secret handling

Do not commit `.env` files or production credentials. Both environment example files contain local placeholders only. Enter production values in Render and Vercel's environment settings. If a credential was ever committed or shared, rotate it in the provider before deploying.
