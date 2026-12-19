# Ishini Ayodya — Portfolio

A responsive static portfolio built with React, Vite, Framer Motion, and Lucide React.

Live site: [https://ishini.site](https://ishini.site)

## Development

```sh
npm install
npm run dev
```

Run the production build and lint checks with `npm run build` and `npm run lint`.

## Deployment and SEO

- `npm run build` creates the static site in `dist/`. Deploy that directory to the configured S3/CloudFront origin, then invalidate CloudFront if needed to refresh cached files.
- The canonical URL and Open Graph/Twitter metadata are in `index.html`. Keep them consistent if the site title, description, or domain changes.
- Vite copies `public/robots.txt` and `public/sitemap.xml` to the root of `dist/`. Keep the sitemap URL and the sitemap directive in `robots.txt` aligned with the canonical domain.

## Updating portfolio content

- Replace the profile portrait at `src/assets/ishini-profile.webp`.
- Update project descriptions, repository/live links, and screenshot paths in `src/data/projects.js`. Put screenshots in `public/` and use their root-relative paths, such as `/images/project-screenshot.webp`.
- Update education and involvement details in `src/components/Education.jsx` and `src/data/experience.js`.
- The contact email is set in `src/components/Contact.jsx`.
- Replace `public/Ishini_Ayodya_Software_Engineering_CV.pdf` with the current CV; the navigation and hero download links point to that file.

Project preview illustrations are placeholders, not screenshots of the actual applications. Add real screenshots to the project data when available.
