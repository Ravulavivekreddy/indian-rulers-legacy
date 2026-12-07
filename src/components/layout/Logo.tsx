import { Crown } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = () => (
  <Link to="/" className="group flex items-center gap-2.5" aria-label="Indian Rulers Legacy, home">
    <span className="story-ring grid h-9 w-9 place-items-center rounded-full p-[2px] transition-transform duration-500 group-hover:rotate-[20deg]">
      <span className="grid h-full w-full place-items-center rounded-full bg-background">
        <Crown className="h-4 w-4 text-amber-300" strokeWidth={2.2} />
      </span>
    </span>
    <span className="font-playfair text-lg font-semibold leading-none tracking-tight">
      Rulers<span className="text-gradient">Legacy</span>
    </span>
  </Link>
);

export default Logo;
