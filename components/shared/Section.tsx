import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";

/**
 * Page section on the site grid. `scroll-mt-28` clears the fixed h-24 header
 * so in-page anchors from the menu land below it.
 */
export function Section({
  id,
  alt = false,
  className,
  children,
}: {
  id?: string;
  alt?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28 py-16 md:py-24",
        alt && "dark:bg-muted/25 bg-zinc-50",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  link,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  link?: { label: string; href: string };
  align?: "left" | "center";
}) {
  const centered = align === "center";

  return (
    <Reveal className={cn(centered && "mx-auto max-w-3xl text-center")}>
      <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "text-muted-foreground mt-6 text-lg leading-relaxed",
            centered ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {lead}
        </p>
      )}
      {link && (
        <Link
          href={link.href}
          className="group text-primary mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase"
        >
          {link.label}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </Reveal>
  );
}

/** Numbered card matching the five-pillar treatment on the home page. */
export function NumberedCard({
  index,
  title,
  description,
  href,
  meta,
}: {
  index: number;
  title: string;
  description: string;
  href?: string;
  meta?: string;
}) {
  const inner = (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-muted-foreground font-mono text-xs">
          {String(index).padStart(2, "0")}
        </span>
        {meta && (
          <span className="text-muted-foreground font-mono text-[11px] tracking-wider uppercase">
            {meta}
          </span>
        )}
      </div>
      <h3
        className={cn(
          "mt-4 text-sm font-bold tracking-[0.2em] uppercase transition-colors",
          href && "group-hover:text-primary",
        )}
      >
        {title}
      </h3>
      <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
        {description}
      </p>
      {href && (
        <span className="text-foreground/70 group-hover:text-primary mt-auto inline-flex items-center gap-1.5 pt-6 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors">
          Explore
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </>
  );

  const base =
    "border-border flex h-full flex-col border-t-2 pt-6 transition-colors";

  return href ? (
    <Link href={href} className={cn("group hover:border-primary", base)}>
      {inner}
    </Link>
  ) : (
    <div className={base}>{inner}</div>
  );
}

/** Full-width closing call to action. */
export function CTABand({
  title,
  lead,
  primary,
  secondary,
}: {
  title: string;
  lead: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-neutral-950 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            {lead}
          </p>
          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href={primary.href}
              className="bg-primary inline-flex h-13 items-center justify-center px-8 text-xs font-bold tracking-[0.25em] text-white uppercase transition-opacity hover:opacity-90 sm:h-12"
            >
              {primary.label}
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="group inline-flex h-13 items-center justify-center gap-2 border border-white/40 px-8 text-xs font-bold tracking-[0.25em] text-white uppercase transition-colors hover:bg-white/10 sm:h-12"
              >
                {secondary.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
