import { Link } from "react-router-dom";
import { Github } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, REPO_URL } from "./Navbar";
import { ERAS } from "@/data/kingdoms";

const Footer = () => (
  <footer className="border-t border-white/[0.06] pb-24 pt-14 md:pb-10">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
      <div className="space-y-4">
        <Logo />
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          An interactive guide to the kingdoms, rulers and monuments of the Indian subcontinent, from the
          Mauryas to the Sikh Empire.
        </p>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <Github className="h-4 w-4" /> View the source on GitHub
        </a>
      </div>
      <div>
        <h2 className="mb-3 font-inter text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Pages</h2>
        <ul className="space-y-2 text-sm">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-foreground/80 hover:text-amber-300">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="mb-3 font-inter text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Eras</h2>
        <ul className="space-y-2 text-sm">
          {ERAS.map((e) => (
            <li key={e.id}>
              <Link to={`/explore?era=${e.id}`} className="text-foreground/80 hover:text-amber-300">
                {e.label} <span className="text-muted-foreground">· {e.range}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <p className="mx-auto mt-12 max-w-7xl px-4 text-xs text-muted-foreground sm:px-6">
      Built with React, TypeScript, Tailwind CSS and shadcn/ui. Dates are approximate and follow commonly cited
      scholarship.
    </p>
  </footer>
);

export default Footer;
