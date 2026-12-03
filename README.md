# Guruprakaash R P — Portfolio

React + Vite. All text, links and skills come from your resume.

## Run it
```bash
npm install
npm run dev
```
Build for publishing: `npm run build` (output folder: `dist`).

## Fill in the template
Everything is in `src/portfolioData.js`. Empty values are hidden.

| What | Where |
|---|---|
| Photo | Save as `public/profile-photo.jpg` (4:5 portrait works best) |
| LinkedIn, GitHub, email | `profile` (already filled from your resume; click each to check) |
| Project code and demo links | `repo` and `demo` in `projects` |
| Project screenshot | Put the file in `public/`, set `image` |
| Your contribution and lessons | `role` and `learned` |
| Resume download | Put `resume.pdf` in `public/`, set `profile.resume` |
| Internship availability | `profile.availability` |
| Degree line under the photo | `src/components/Hero.jsx` |

## Dynamic parts
- Live India time
- "Last pushed" date from GitHub, once a project has a public `repo` link
- Project filters and detail windows
- Scroll progress and active section in the navigation
- Light and dark themes (the switch wipes across the page)
- Name made of pixels that fly in, dodge the pointer and scatter on click
- Headline words and page sections that animate in
- Skills carousel: moves by itself, stops on hover, drag or scroll it by hand
- About and education letters that fill in as you scroll
- Faint shapes that drift slowly in the background
- Auto-playing carousel, tilting photo frame, hover movement

Motion is switched off if the visitor's device has "reduce motion" turned on
(on Windows: Settings > Accessibility > Visual effects > Animation effects).
- A small interactive panel per project (illustrations, not the real apps)

## Design notes
Swiss / editorial grid: ruled lines, one accent colour, no gradients, no skill percentage bars.
Guidance used from ui-ux-pro-max-skill: accessibility, touch targets, motion, dialog and form rules,
and its "Minimalist Portfolio" font pairing (Space Grotesk + Archivo).

## Publish
Vercel or Netlify: build command `npm run build`, output directory `dist`.
