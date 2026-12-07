import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const PALETTES = [
  ["#78350f", "#f59e0b"],
  ["#7c2d12", "#fb923c"],
  ["#881337", "#fb7185"],
  ["#3b0764", "#c084fc"],
  ["#422006", "#facc15"],
  ["#134e4a", "#2dd4bf"],
];

const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("") || name.slice(0, 1).toUpperCase();

const paletteFor = (name: string) => {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTES[h % PALETTES.length];
};

interface SmartImageProps {
  src?: string;
  alt: string;
  /** Used for the monogram fallback when there is no image. */
  name?: string;
  className?: string;
  imgClassName?: string;
  /** Load eagerly (above-the-fold images). */
  priority?: boolean;
  /** Show only the patterned background, without initials (for banners). */
  patternOnly?: boolean;
}

/** Lazy-loaded image with a fade-in and a monogram fallback for missing art. */
const SmartImage = ({ src, alt, name, className, imgClassName, priority, patternOnly }: SmartImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Cached images can finish loading before React attaches onLoad.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);
  const label = name ?? alt;

  if (!src || failed) {
    const [from, to] = paletteFor(label);
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("relative flex items-center justify-center overflow-hidden [container-type:size]", className)}
        style={{ background: `radial-gradient(120% 120% at 20% 0%, ${to}55, transparent 60%), linear-gradient(135deg, ${from}, #0c0a09)` }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden="true">
          <defs>
            <pattern id="mono-pattern" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mono-pattern)" />
        </svg>
        {!patternOnly && (
        <span className="relative font-playfair text-[32cqmin] font-bold leading-none text-white/90 drop-shadow">
          {initials(label)}
        </span>
        )}
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "h-full w-full object-cover transition-[opacity,transform] duration-700",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName,
        )}
      />
    </div>
  );
};

export default SmartImage;
