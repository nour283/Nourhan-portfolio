# Nourhan Mohamed — Portfolio

My personal portfolio site. It introduces me as a Flutter developer and covers my education, experience, skills, projects, and services, with a contact section at the end.

**Live site:** [nourhan-portfolio-sage.vercel.app](https://nourhan-portfolio-sage.vercel.app)

## Features

- **Bilingual:** Arabic and English, with a language switch.
- **Dark and light themes.**
- **Smooth scrolling and animations:** scroll progress bar, section reveals, and a custom cursor.
- **Sections:** hero, about, education, experience, skills, projects, services, testimonials, and contact.
- **Downloadable CV.**
- **Single content file:** all text and project data live in `src/constants/data.ts`, so the site can be updated without touching the components.

## Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, GSAP, Lenis (smooth scroll) |
| UI | Embla Carousel, Lucide icons, React Icons |
| Theming | next-themes |
| Hosting | Vercel |

## Project Structure

```
src/
├── app/            # Layout, page, and global styles
├── components/
│   ├── layout/     # Navbar, footer, smooth scroll wrapper
│   ├── sections/   # One component per page section
│   └── ui/         # Cursor, scroll progress, section heading
├── constants/      # Site content and translations
├── context/        # Language context
├── hooks/          # Scroll, mouse, and in-view hooks
└── types/
```

## Getting Started

You need Node.js 20 or later.

```bash
git clone https://github.com/nour283/Nourhan-portfolio.git
cd Nourhan-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To edit the content, change `src/constants/data.ts`.

## Author

**Nourhan Mohamed** · [LinkedIn](https://www.linkedin.com/in/nourhan-mohamed-baa440254/)
