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
        "flex items-center justify-center rounded-full bg-card font-bold text-primary-foreground shadow-inner",
        size === "lg"
          ? "h-28 w-28 border-[6px] border-primary/20"
          : "h-14 w-14 border-2 border-primary/20",
        className
      )}
    >
      <span
        className={cn(
          "bg-gradient-to-br from-primary to-purple-400 bg-clip-text text-transparent",
          size === "lg" ? "text-5xl" : "text-2xl"
        )}
      >
        TQ
      </span>
    </div>
  );
}
