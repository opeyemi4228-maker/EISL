"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

type JumpLink = { label: string; href: string };

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  jumpLinks = [],
  actions = [],
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  jumpLinks?: JumpLink[];
  /** Buttons under the lead; the first is primary. */
  actions?: JumpLink[];
  /** Overrides the title scale, for pages with long headlines. */
  titleClassName?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-neutral-950/92 via-neutral-950/70 to-neutral-950/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-neutral-950/60 via-transparent to-neutral-950/85"
      />

      <motion.div
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-7xl px-6 py-20 md:py-28"
      >
        <motion.p
          variants={itemVariants}
          className="flex items-center gap-4 text-[10px] font-bold tracking-[0.28em] text-white/70 uppercase sm:text-xs"
        >
          <span aria-hidden="true" className="bg-primary h-0.5 w-8 shrink-0 sm:w-10" />
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className={cn(
            "mt-6 max-w-4xl text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-balance uppercase sm:text-5xl md:text-6xl lg:text-7xl",
            titleClassName,
          )}
        >
          {title}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl"
        >
          {lead}
        </motion.p>

        {actions.length > 0 && (
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            {actions.map((action, index) => (
              <Link
                key={action.label}
                href={action.href}
                className={cn(
                  "group inline-flex h-13 items-center justify-center gap-2 px-8 text-xs font-bold tracking-[0.25em] text-white uppercase sm:h-12",
                  index === 0
                    ? "bg-primary transition-opacity hover:opacity-90"
                    : "border border-white/40 transition-colors hover:bg-white/10",
                )}
              >
                {action.label}
                {index > 0 && (
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </Link>
            ))}
          </motion.div>
        )}

        {jumpLinks.length > 0 && (
          <motion.nav
            variants={itemVariants}
            aria-label="On this page"
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {jumpLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border border-white/25 px-4 py-2.5 text-[10px] font-bold tracking-[0.2em] text-white/80 uppercase transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </motion.div>
    </section>
  );
}
