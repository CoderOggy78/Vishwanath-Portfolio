# Vishwanath Portfolio

My personal portfolio for the software I build, the machine learning research I work on, and the programming contests and developer communities I take part in. Built with React and Vite.

## Explore the site

- **Home** · Current roles, career highlights, the *Away from the keyboard* photo gallery, and a travel map of India.
- **Work** · Projects, research and engineering experience, and the tools I use.
- **Contests and community** · ICPC results, open-source programs, student chapters, and mentorship.
- **Education, blog, and contact** · Coursework and credentials, selected Medium articles, and ways to reach me.

On page load, an animated team of agents assembles the page as you watch. Use **Skip to End** to jump straight to the content or **Replay the build** in the footer to watch it again. The opening animation respects your device’s reduced-motion setting.

## Run locally

Use Node.js 20.19+ in the 20.x series, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. To build and preview the production site locally, run:

```sh
npm run build
npm run preview
```

The production build is written to `dist/`, with a separate HTML entry for each portfolio page.

## Update the content

- `src/portfolio.js` holds the profile, experience, projects, photos, and social links.
- `src/articles.js` holds the blog entries and their Medium links.
- `src/routes.js` defines the pages and navigation.
- `src/TravelMap.jsx` renders the travel map using the regions in `src/indiaTravelMap.js`.
- `public/` contains photos, logos, and the résumé.
