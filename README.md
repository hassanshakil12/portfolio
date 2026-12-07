# Muhammad Hassan — Portfolio

A responsive, futuristic-minimal portfolio built with **React 19**, **Vite**, **TypeScript**, and plain CSS.

## Getting started

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

`dist/` is a static site and can be deployed to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3...).

## Structure

- `index.html` — page title / SEO meta tags (previously Next.js `metadata`)
- `src/main.tsx` — React entry point
- `src/App.tsx` — page composition (previously `app/page.tsx`)
- `src/components/` — sections (Navbar, Hero, About, Work, ...)
- `src/hooks/` — `useScrollDirection`, `useCopyToClipboard`
- `src/index.css` — global styles (previously `app/globals.css`)
