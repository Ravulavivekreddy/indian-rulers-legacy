import { cn } from "@/lib/utils";
import SmartImage from "./SmartImage";

interface StoryAvatarProps {
  name: string;
  image?: string;
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg";
  seen?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZES = {
  sm: "h-9 w-9 p-[2px]",
  md: "h-[72px] w-[72px] p-[3px]",
  lg: "h-24 w-24 p-[3px] md:h-36 md:w-36 md:p-1",
};

/** Circular portrait with an Instagram-style gradient story ring. */
const StoryAvatar = ({ name, image, label, sublabel, size = "md", seen, onClick, className }: StoryAvatarProps) => {
  const ring = (
    <span
      className={cn(
        "block shrink-0 rounded-full transition-transform duration-300",
        seen ? "bg-white/15" : "story-ring",
        onClick && "group-hover:scale-105 group-active:scale-95",
        SIZES[size],
      )}
    >
      <span className="block h-full w-full rounded-full bg-background p-[2px]">
        <SmartImage src={image} alt={name} name={name} className="h-full w-full rounded-full" imgClassName="object-top" />
      </span>
    </span>
  );

  if (!onClick && !label) return <span className={className}>{ring}</span>;

  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn("group flex w-[84px] shrink-0 flex-col items-center gap-1.5 text-center", className)}
    >
      {ring}
      {label && <span className="line-clamp-1 w-full text-xs font-medium text-foreground/90">{label}</span>}
      {sublabel && <span className="-mt-1 line-clamp-1 w-full text-[10px] text-muted-foreground">{sublabel}</span>}
    </Tag>
  );
};

export default StoryAvatar;
