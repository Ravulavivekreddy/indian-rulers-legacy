import { Link } from "react-router-dom";
import { ArrowRight, Compass, Gauge, Github, Hourglass, Layers, Map, Search, Smartphone, Sparkles } from "lucide-react";
import { REPO_URL } from "@/components/layout/Navbar";
import { siteStats } from "@/data/kingdoms";
import { usePageMeta, useReveal } from "@/hooks/use-page";

const FEATURES = [
  { icon: Hourglass, title: "Interactive timeline", body: "Scrub or auto-play from 350 BCE to 1950 CE. The map, the rulers on the throne and the dynasty chart all update together." },
  { icon: Map, title: "Live India map", body: "An SVG map with animated capital markers. Every marker is keyboard accessible and links to its kingdom." },
  { icon: Compass, title: "Profile-style kingdom pages", body: "Each kingdom reads like a profile: a bio, highlight stories, and tabs for rulers, wars, legacy and monuments." },
  { icon: Search, title: "Instant search", body: "Filter all kingdoms, rulers and monuments by name, place or era. Filters live in the URL, so results are shareable." },
  { icon: Sparkles, title: "Personality quiz", body: "A five-question quiz that matches you with a legendary ruler, then links straight to their story." },
  { icon: Smartphone, title: "Mobile first", body: "Bottom tab bar, swipeable story rows and full-screen post views make it feel like a native app on phones." },
];

const STACK = ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Radix UI", "React Router", "Lucide icons", "Vercel"];

const ENGINEERING = [
  { icon: Gauge, title: "Performance", body: "Routes are code-split with React.lazy, images were converted to WebP (about 60% smaller) and load lazily with a fade-in." },
  { icon: Layers, title: "Data model", body: "Typed kingdom, ruler and monument data with BCE dates stored as negative years, and helpers that merge short entries with longer biographies." },
];

const About = () => {
  usePageMeta("About", "How Indian Rulers Legacy was built: features, tech stack and engineering notes.");
  const ref = useReveal<HTMLDivElement>();
  const stats = siteStats();

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <header className="max-w-3xl space-y-5">
        <p className="section-eyebrow">About the project</p>
        <h1 className="text-5xl font-semibold leading-[1.05] sm:text-6xl">
          History, designed like the apps <span className="text-gradient italic">we scroll every day.</span>
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Indian Rulers Legacy brings together {stats.kingdoms} kingdoms, {stats.rulers} rulers and {stats.monuments}{" "}
          monuments in one place. The goal is to make a textbook subject feel as easy to browse as a social feed, without
          losing the facts.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <Github className="h-4 w-4" /> View source
          </a>
          <Link to="/explore" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold transition hover:bg-white/5">
            Start exploring <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <section aria-labelledby="features" className="mt-20">
        <h2 id="features" className="reveal mb-6 text-3xl font-semibold">
          What you can do
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <div key={title} className="card-surface reveal p-6" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <span className="mb-5 grid h-10 w-10 place-items-center rounded-xl bg-amber-400/10">
                <Icon className="h-5 w-5 text-amber-300" />
              </span>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="stack" className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="reveal space-y-4">
          <h2 id="stack" className="text-3xl font-semibold">
            Tech stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span key={s} className="chip px-3.5 py-1.5 text-sm">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {ENGINEERING.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card-surface reveal flex gap-4 p-6">
              <Icon className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="reveal mt-20 rounded-3xl border border-white/10 bg-gradient-to-br from-amber-500/10 via-card to-rose-500/10 p-8 sm:p-10">
        <p className="section-eyebrow">A note on sources</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          Dates for ancient and early medieval rulers are approximate and sometimes disputed; this site follows commonly
          cited scholarship. Map markers show each kingdom's capital on present-day state borders, not its full extent.
          Found an error? Open an issue on GitHub.
        </p>
      </section>
    </div>
  );
};

export default About;
