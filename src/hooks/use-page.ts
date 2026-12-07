import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const SITE = "Indian Rulers Legacy";

/** Sets the document title and meta description for the current page. */
export const usePageMeta = (title?: string, description?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · 2,000 years of Indian kingdoms`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
};

/** Adds `is-visible` to elements with the `reveal` class as they scroll into view. */
export const useReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  });
  return ref;
};

// Saved rulers, kept in localStorage and shared across components.
const KEY = "irl:saved";
const listeners = new Set<() => void>();
const read = (): string => {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
};

export const useSaved = () => {
  const raw = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => "[]",
  );
  const saved: string[] = JSON.parse(raw);
  const toggle = useCallback((id: string) => {
    const cur: string[] = JSON.parse(read());
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    listeners.forEach((l) => l());
  }, []);
  return { saved, isSaved: (id: string) => saved.includes(id), toggle };
};

export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatches(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return matches;
};
