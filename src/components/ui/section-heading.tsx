"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
  action?: { label: string; href: string };
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  id,
  action,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <div className={cn("flex items-center gap-3", centered && "justify-center")}>
          <span className="h-1.5 w-1.5 shrink-0 bg-lime" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      ) : null}

      <div className={cn("flex w-full items-end gap-10", !centered && "justify-between")}>
        <Tag className="display max-w-4xl text-display-md text-bone" id={id}>
          {title}
        </Tag>
        {action && !centered && (
          <Link
            href={action.href}
            className="link-underline hidden shrink-0 pb-2 font-display text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-lime md:inline-block"
          >
            {action.label}
          </Link>
        )}
      </div>

      {intro && (
        <p
          className={cn(
            "max-w-prose text-[1.0625rem] leading-relaxed text-bone-dim/75",
            centered && "mx-auto",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
