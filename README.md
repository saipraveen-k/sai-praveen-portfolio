# Sai Praveen — Portfolio

![Demo](docs/demo.gif)

My personal portfolio: a dark, cinematic site that presents my AI/ML and full-stack projects, internships, hackathon wins and education.

**Built with:** Next.js (App Router) · TypeScript · Tailwind CSS · Three.js / React Three Fiber · Framer Motion

## Pages

| Route | What it shows |
|---|---|
| `/` | Hero, about, featured projects, skills, experience, achievements, education and contact |
| `/projects` | All 11 projects, filterable by AI/ML, full stack, data science, agentic AI and developer tools |
| `/experience` | Internships, industrial training and community work |
| `/achievements` | Hackathon placements, competition results and certificates |
| `/about`, `/contact` | Background and a contact form |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Node.js 20.9 or newer is required.

## Editing content

All content lives in typed data files, so updating the site never means touching components:

```
data/
  profile.ts        name, title, links, contact details
  projects.ts       project cards and detail pages
  experience.ts     internships and training
  achievements.ts   hackathons and certificates
  education.ts      degree and minor programmes
  skills.ts         skill groups and levels
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed domain so SEO metadata, the sitemap and Open Graph links point to the right place. The résumé served from the site is `public/Sai_Praveen_Korubilli_Resume.pdf`.

## Features

- Responsive layout with a mobile menu
- Scroll-triggered reveal animations that respect reduced-motion settings
- Project filtering and per-project detail pages
- SEO metadata, sitemap, robots.txt and Open Graph defaults

## Contact

- GitHub: [saipraveen-k](https://github.com/saipraveen-k)
- LinkedIn: [Sai Praveen Korubilli](https://www.linkedin.com/in/sai-praveen-korubilli-88435a255/)
- Email: saipraveenkorubilli@gmail.com
