import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = "lg",
}: {
  className?: string;
  size?: "sm" | "lg";
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full bg-card font-bold text-primary-foreground shadow-inner overflow-hidden",
        size === "lg"
          ? "h-36 w-36 border-[6px] border-primary/20"
          : "h-14 w-14 border-2 border-primary/20",
        className
      )}
    >
      <Image
        src="https://i.ibb.co/xSVvxCq6/IMG-4135.jpg"
        alt="THEUQP Logo"
        fill
        className="object-cover"
      />
    </div>
  );
}
