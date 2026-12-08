import Image from "next/image";
import dcollectIcon from "../../public/dcollect-icon.png";

interface DCollectLogoProps {
  size?: "sm" | "md";
}

export function DCollectLogo({ size = "md" }: DCollectLogoProps) {
  const iconClass =
    size === "sm"
      ? "h-7 w-7 object-contain shrink-0"
      : "h-8 w-8 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]";
  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src={dcollectIcon}
        alt=""
        className={iconClass}
        priority
      />
      <span className={size === "sm" ? "text-lg font-semibold tracking-tight text-slate-900" : "text-xl font-semibold tracking-tight text-slate-900"}>
        DCollect
      </span>
    </span>
  );
}
