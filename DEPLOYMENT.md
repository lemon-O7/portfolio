# Static deployment

## Deploy to Vercel

1. Import this repository into Vercel.
2. Set the project root directory to `client/`.
3. Select the Vite framework preset. Use `npm run build` as the build command and `dist` as the output directory (Vercel may detect these automatically).
4. Leave environment variables empty; this portfolio uses local project data and direct contact links.
5. Deploy and open the generated Vercel URL. Check that the Projects section appears and the email, LinkedIn, and GitHub links open correctly.

`client/vercel.json` routes requests to the app entry point. No Render service, database, API URL, or production secrets are required.
