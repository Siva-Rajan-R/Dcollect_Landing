import Image from "next/image";
import dcollectIcon from "../../public/dcollect-icon.png";
import dcollectWordmark from "../../public/dcollect-wordmark.png";

interface DCollectLogoProps {
  size?: "sm" | "md";
}

export function DCollectLogo({ size = "md" }: DCollectLogoProps) {
  const iconClass =
    size === "sm"
      ? "h-7 w-7 object-contain shrink-0"
      : "h-8 w-8 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]";
  const wordmarkClass =
    size === "sm"
      ? "h-[18px] w-auto object-contain"
      : "h-[21px] w-auto object-contain";

  return (
    <span className="inline-flex items-center gap-2">
      <Image
        src={dcollectIcon}
        alt="DCollect icon"
        className={iconClass}
        priority
      />
      <Image
        src={dcollectWordmark}
        alt="DCollect"
        className={wordmarkClass}
        priority
      />
    </span>
  );
}
