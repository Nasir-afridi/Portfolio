# Muhammad Nasir — Portfolio

Personal portfolio of **Muhammad Nasir**, a WordPress developer based in Taxila, Punjab, Pakistan, building modern WordPress websites with AI, with a focus on performance, UX, and clean development.

- **LinkedIn:** [linkedin.com/in/nasir-afridi](https://www.linkedin.com/in/nasir-afridi/)
- **GitHub:** [github.com/Nasir-afridi](https://github.com/Nasir-afridi)
- **Email:** [nasirwc05@gmail.com](mailto:nasirwc05@gmail.com)

## About

Muhammad is a WordPress Developer at AI Nexus Solution, where he builds a complete WordPress website roughly every day, solo and end-to-end — typically 5–10 pages — using an AI-assisted workflow. He also develops custom WordPress plugins and customizes themes, with a focus on performance, UX, and clean, maintainable code. He is learning Golang alongside his web development work.

## What's inside

The portfolio is a fast, fully responsive **one-page** site with sections for:

- Hero / introduction
- About
- Experience
- Education
- Technologies
- Selected Work (daily builds, plugin/theme capabilities, delivered projects)
- Services
- Contact

## Tech stack

- React 19
- Vite
- Plain, hand-written CSS (no CSS framework)
- System font stack (no webfont downloads)

The site is deliberately lightweight: no router, no animation or icon libraries, and no heavy images, so it loads quickly on any connection.

## Project structure

The app lives in the nested [`Portfolio/`](Portfolio/) folder:

```text
.
├── README.md          ← you are here
└── Portfolio/         ← the React + Vite app
    ├── index.html
    ├── package.json
    ├── public/        ← static assets (profile photo, favicon)
    └── src/
        ├── App.jsx    ← one-page sections and content
        ├── index.css  ← all styling
        └── main.jsx   ← app entry point
```

## Run locally

```bash
cd Portfolio
npm install
npm run dev
```

## Build for production

```bash
cd Portfolio
npm run build
npm run preview   # preview the production build locally
```

The production output is generated in `Portfolio/dist/`.

## Contact

- Email: [nasirwc05@gmail.com](mailto:nasirwc05@gmail.com)
- WhatsApp / phone: +92 318 7295615
- Location: Taxila, Punjab, Pakistan — open to on-site (Taxila) and remote work
