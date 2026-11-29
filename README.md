# Sai Praveen — Cinematic 3D Portfolio

A responsive, dark cinematic portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, Drei, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js 20.9+.
2. In this folder run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run build` before deployment.

## Personalize before publishing

Search `components/portfolio.tsx` for `hello@example.com`, `https://github.com/`, `https://linkedin.com/` and `href: '#'`. Replace these placeholders with your real email, social profiles, project repositories and live demo URLs. Verify project descriptions, education details and achievements before publishing.

Update `app/layout.tsx` metadataBase to your deployed domain. Add your own CV in `public/` if you want a downloadable resume link.

## Included

- Responsive navigation and mobile menu
- Animated 3D purple core with orbit, stars and sparkles
- Hero, about, projects, skills, journey and contact sections
- Motion-based reveal animations and reduced-motion support
- SEO metadata and Open Graph defaults

## Notes

Project links, contact email and social URLs are intentionally placeholders. The 3D scene is client-loaded to avoid server-side WebGL rendering. The scene has a CSS placeholder while it loads.
