import { cn } from "@/lib/cn";

/**
 * Dev Hipsters wordmark + monogram.
 * The monogram is a faceted "H" built from two offset bars and a lime core —
 * the same visual grammar as the brand's hero sculpture.
 */
export function Logo({
  className,
  showWord = true,
  size = "md",
}: {
  className?: string;
  showWord?: boolean;
  size?: "sm" | "md";
}) {
  const markSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  return (
    <span className={cn("group flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 32 32"
        className={cn(markSize, "shrink-0 overflow-visible")}
        aria-hidden
        focusable="false"
      >
        <rect width="32" height="32" rx="2" fill="#0F1216" />
        <rect x="0.5" y="0.5" width="31" height="31" rx="1.5" fill="none" stroke="#F4F2EC" strokeOpacity="0.22" />
        <path d="M7 8v16h3.6V17h6.8v7H21V8h-3.6v6H10.6V8H7Z" fill="#F4F2EC" />
        <path d="M23 8h2.6v16H23z" fill="#C9FA45" />
      </svg>

      {showWord && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.13em] text-bone">
            Dev Hipsters
          </span>
          <span className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.3em] text-muted">
            Digital Studio — Sousse
          </span>
        </span>
      )}
    </span>
  );
}
