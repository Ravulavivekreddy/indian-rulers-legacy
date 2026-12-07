# Indian Rulers Legacy

**Live demo:** https://indian-rulers-legacy.vercel.app

A web app about the kingdoms and rulers of India: browse kingdoms by era, open a kingdom to see its rulers and architecture, and follow a timeline.

## Features
- Home page with kingdoms grouped by era (ancient, medieval and more)
- Kingdom detail pages with ruler cards and architecture cards
- Timeline page
- About page
- Responsive UI built with Tailwind and shadcn/ui components

## Tech
React · TypeScript · Vite · Tailwind CSS · shadcn/ui · Supabase client

Started with the Lovable app builder, then edited by hand.

## Run it
```bash
git clone https://github.com/Ravulavivekreddy/indian-rulers-legacy.git
cd indian-rulers-legacy
npm install
npm run dev
```
Open the local URL Vite prints (usually http://localhost:8080 or :5173).

## Project structure
```
src/
  pages/        Index, KingdomDetail, Timeline, About
  components/   RulerCard, ArchitectureCard, UI components
  data/         kingdom and ruler data
  assets/       images
```
