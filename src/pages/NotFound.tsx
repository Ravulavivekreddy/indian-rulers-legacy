import { Link, useLocation } from "react-router-dom";
import { Compass, Home } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page";

const NotFound = () => {
  const { pathname } = useLocation();
  usePageMeta("Page not found");

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center gap-6 px-4 pt-16 text-center">
      <p className="font-playfair text-8xl font-semibold text-gradient">404</p>
      <h1 className="text-3xl font-semibold">This page was lost to history</h1>
      <p className="text-muted-foreground">
        There's nothing at <code className="rounded bg-white/5 px-1.5 py-0.5 text-sm">{pathname}</code>. It may have been
        moved, or the link is mistyped.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
          <Home className="h-4 w-4" /> Go home
        </Link>
        <Link to="/explore" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold hover:bg-white/5">
          <Compass className="h-4 w-4" /> Explore
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
