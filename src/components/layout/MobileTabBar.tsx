import { NavLink } from "react-router-dom";
import { Compass, Home, Info, Hourglass } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/timeline", label: "Timeline", icon: Hourglass },
  { to: "/about", label: "About", icon: Info },
];

/** Instagram-style bottom tab bar, shown on small screens only. */
const MobileTabBar = () => (
  <nav
    aria-label="Primary"
    className="glass fixed inset-x-0 bottom-0 z-50 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] md:hidden"
  >
    <ul className="mx-auto grid max-w-md grid-cols-4">
      {TABS.map(({ to, label, icon: Icon }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground",
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn("h-[22px] w-[22px]", isActive && "text-amber-300")} strokeWidth={isActive ? 2.4 : 1.8} />
                {label}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default MobileTabBar;
