# Muhammad Nasir — Portfolio (app)

The React + Vite app behind Muhammad Nasir's one-page portfolio. Muhammad is a WordPress developer based in Taxila, Punjab, Pakistan, focused on performance, UX, and clean development.

- **LinkedIn:** [linkedin.com/in/nasir-afridi](https://www.linkedin.com/in/nasir-afridi/)
- **GitHub:** [github.com/Nasir-afridi](https://github.com/Nasir-afridi)
- **Email:** [nasirwc05@gmail.com](mailto:nasirwc05@gmail.com)

> Note: this app lives in the `Portfolio/` folder of the repository. Run all commands below from inside this folder.

## Sections

A single scrolling page: Hero, About, Experience, Education, Technologies, Selected Work, Services, and Contact — with a sticky navigation bar and smooth-scroll anchor links. The Selected Work section highlights Muhammad's daily WordPress builds (typically 5–10 pages, solo, AI-assisted), custom plugin development, and theme customization.

## Tech stack

- React 19 + Vite
- Hand-written CSS in `src/index.css` (no CSS framework)
- System font stack, inline SVG icons, and `IntersectionObserver` reveal animations
- No router, animation, or icon libraries — kept intentionally lightweight for speed

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview   # preview the production build locally
```

Build output goes to `dist/`.

## Project structure

```text
Portfolio/
├── index.html       ← page shell, SEO / Open Graph meta tags
├── package.json
├── public/          ← static assets (profile photo, favicon)
└── src/
    ├── App.jsx      ← one-page sections and content data
    ├── index.css    ← all styling
    └── main.jsx     ← app entry point
```

## Contact

- Email: [nasirwc05@gmail.com](mailto:nasirwc05@gmail.com)
- WhatsApp / phone: +92 318 7295615
- Location: Taxila, Punjab, Pakistan
