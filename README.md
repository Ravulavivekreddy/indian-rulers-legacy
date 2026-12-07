# Indian Rulers Legacy

**Live demo:** https://indian-rulers-legacy.vercel.app

An interactive guide to 2,000 years of Indian history. Scrub through time on a live map, open any kingdom as a profile page, read each ruler's story in a full-screen post view, and explore the monuments they left behind.

![Home page](docs/screenshots/home.webp)

## Features

- **Timeline explorer**: drag or auto-play from 350 BCE to 1950 CE. The India map, the list of rulers on the throne and a dynasty chart all update together.
- **Kingdom profiles**: each of the 20 kingdoms has a bio, highlight stories for its monuments, and tabs for rulers, wars, legacy and monuments.
- **Ruler and monument posts**: a full-screen view with keyboard navigation, save-for-later and shareable deep links (`/kingdom/chola?ruler=chola-rajaraja-chola-i`).
- **Explore and search**: filter every kingdom, ruler and monument by name, place or era. Filters are kept in the URL.
- **Personality quiz**: five questions that match you with a legendary ruler.
- **Mobile first**: bottom tab bar, swipeable story rows and layouts tuned for phones.

| Kingdom profile | Ruler post |
| --- | --- |
| ![Kingdom page](docs/screenshots/kingdom.webp) | ![Ruler post](docs/screenshots/post.webp) |

| Timeline | Explore | Mobile |
| --- | --- | --- |
| ![Timeline](docs/screenshots/timeline.webp) | ![Explore](docs/screenshots/explore.webp) | ![Mobile](docs/screenshots/mobile.webp) |

## Tech

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui (Radix) · React Router · Vercel

Started with the Lovable app builder, then rebuilt by hand.

## Engineering notes

- **Performance**: routes are code-split with `React.lazy`; the 130+ images were converted to WebP (about 19.5 MB down to 7.8 MB) and load lazily with a fade-in. Hashed assets are served with long-lived cache headers.
- **Data model**: typed kingdom, ruler and monument data in `src/data`. BCE dates are stored as negative years and formatted by `src/lib/years.ts`. Short ruler entries are merged with longer biographies by helpers in `src/data/kingdoms.ts`.
- **Graceful fallbacks**: rulers without a portrait get generated monogram art instead of a broken image.
- **Accessibility**: skip link, keyboard-operable map markers and dialogs, visible focus rings and `prefers-reduced-motion` support.
- **SEO**: per-page titles and descriptions, Open Graph and Twitter cards with a social preview image, `sitemap.xml` and `robots.txt`.

## Run it

```bash
git clone https://github.com/Ravulavivekreddy/indian-rulers-legacy.git
cd indian-rulers-legacy
npm install
npm run dev
```

Open http://localhost:8080.

## Project structure

```
src/
  pages/              Index, Explore, Timeline, KingdomDetail, About, NotFound
  components/
    layout/           Navbar, MobileTabBar, Footer, Layout
    quiz/             Personality quiz
    IndiaMap.tsx      SVG map with kingdom markers
    PostDialog.tsx    Full-screen ruler / monument view
    KingdomCard.tsx, StoryAvatar.tsx, SmartImage.tsx
    ui/               shadcn/ui primitives
  data/
    kingdoms/         Kingdom and ruler data by era
    kingdoms.ts       Combined data and selectors
    kingdomMeta.ts    Taglines, summaries, covers and map positions
  assets/             WebP images
```

Dates for ancient rulers are approximate and follow commonly cited scholarship.
