# The Story of Stuff — Interactive Environmental Documentary Presentation

An interactive, animated 16:9 environmental documentary presentation inspired by *The Story of Stuff* by Annie Leonard & The Story of Stuff Project.

**Presented by:** Swathi Nandhana M — B.Tech – Biomedical Engineering

## Features

- **17 Bespoke Animated Slides** built with React, Tailwind CSS, Framer Motion, and custom animated SVG illustrations.
- **16:9 Responsive Stage** with automatic viewport scaling across laptops, tablets, and mobile phones.
- **Presentation Controls**: Fullscreen mode (`F`), Exit Presentation button, Keyboard navigation (`←`, `→`, `Space`, `Home`, `End`), Slide Overview grid (`G`), progress bar, and touch swipe support.
- **Editable PowerPoint Export (`.pptx`)**: Click **Download PPTX** inside the presentation or use the pre-generated file in `public/The_Story_of_Stuff_Presentation.pptx`.

## Local Development

```bash
npm install
npm run generate-pptx
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this directory (`story-of-stuff-presentation`) to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel auto-detects **Vite** via `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy** — zero environment variables or external databases required.
"# story" 
