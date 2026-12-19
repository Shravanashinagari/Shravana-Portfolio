# Shravana Shinagari · Developer Portfolio

A responsive portfolio built with React, Vite, Tailwind CSS, Motion, Express, Node.js and MongoDB.

## Run locally

Use Node.js 22 or newer.

```powershell
npm install
npm run dev
```

Open the Vite URL printed in the terminal, usually http://localhost:5173. The API runs on port 5000.

## MongoDB

Copy .env.example to .env and set MONGODB_URI to your MongoDB connection string. Without it, contact submissions are saved locally in server/data/messages.jsonl. Use a persistent MongoDB instance for hosted deployments.

## Edit content

- Edit server/seed.js for profile information, projects, education, skills, experience and certifications.
- Replace public/portrait.jpeg to update the portrait.
- Replace public/Shravana_Shinagari_Resume.pdf to update the résumé.
- Edit src/style.css for colors and layout.

The Recall repository and certificate verification links come from the résumé or public GitHub profile. EVision Route has no verified repository link in the supplied résumé.

## Production

```powershell
npm run build
npm start
```

Open http://localhost:5000. Express serves the built site and API.

## Deploy to Vercel

The Vite frontend builds to `dist`. The files in `api/` expose the shared Express application as Vercel Functions. Local development continues to use `server/index.js`.

1. Push this repository to GitHub and import it into Vercel.
2. Select the Vite preset, with `npm run build` as the build command and `dist` as the output directory.
3. Set `MONGODB_URI` to your MongoDB Atlas connection string in the Vercel project environment variables for the environments you deploy to.
4. Deploy, then open `/api/portfolio` and test the contact form.

Without `MONGODB_URI`, contact submissions use a local file during local development. On Vercel, the contact endpoint returns an error until MongoDB is configured because local files are not persistent storage. Keep the connection string in environment variables and out of the repository.

## Features

- Responsive portrait-led layout and light/dark themes
- Motion transitions with reduced-motion support
- Project filters and detail dialogs
- Search with Ctrl/Cmd + K
- Résumé preview and download
- Contact form with persistent storage
