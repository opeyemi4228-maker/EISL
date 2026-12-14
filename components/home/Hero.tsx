"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { site, pillars } from "@/data/site";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=2560&auto=format&fit=crop";

const ease = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-neutral-950 text-white">
      <Image
        src={HERO_IMAGE}
        alt="City skyline at dusk"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Navy washes — heaviest on the left, where the content sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-neutral-950/90 via-neutral-950/55 to-neutral-950/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-neutral-950/70 via-transparent to-neutral-950/80"
      />

      <motion.div
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-360 grow flex-col justify-center px-5 pt-32 pb-16 sm:px-6 sm:pt-36 sm:pb-20 lg:px-10"
      >
        <div className="max-w-3xl lg:max-w-5xl 2xl:max-w-6xl">
          <motion.p
            variants={itemVariants}
            className="flex items-center gap-4 text-[10px] font-bold tracking-[0.28em] text-white/70 uppercase sm:text-xs"
          >
            <span aria-hidden="true" className="bg-primary h-0.5 w-8 shrink-0 sm:w-10" />
            <span className="sm:hidden">Ekkolaptikos Institute</span>
            <span className="hidden sm:inline">{site.name}</span>
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance uppercase sm:mt-7 sm:text-6xl lg:text-7xl 2xl:text-[5.25rem]"
          >
            Leading from the future. Making futureproof leaders.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:mt-7 sm:text-lg lg:max-w-2xl lg:text-xl"
          >
            {site.mission}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <Link
              href="/admissions"
              className="bg-primary inline-flex h-13 items-center justify-center px-8 text-xs font-bold tracking-[0.25em] text-white uppercase transition-opacity hover:opacity-90 sm:h-12 sm:w-auto"
            >
              Apply Now
            </Link>
            <Link
              href="/about"
              className="group inline-flex h-13 items-center justify-center gap-2 border border-white/40 px-8 text-xs font-bold tracking-[0.25em] text-white uppercase transition-colors hover:bg-white/10 sm:h-12 sm:w-auto"
            >
              Explore EISL
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Pillar strip — previews the five-pillar system below the fold */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease }}
        className="relative z-10 border-t border-white/15 bg-neutral-950/40 backdrop-blur-sm"
      >
        <nav
          aria-label="Institute pillars"
          className="mx-auto flex w-full max-w-360 snap-x snap-mandatory overflow-x-auto px-5 [-ms-overflow-style:none] scrollbar-none sm:px-6 md:grid md:grid-cols-5 md:snap-none md:overflow-visible lg:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {pillars.map((pillar, index) => (
            <Link
              key={pillar.name}
              href={pillar.href}
              className="group flex shrink-0 snap-start items-center gap-3 border-l border-white/10 py-4 pr-8 pl-4 transition-colors first:border-l-0 first:pl-0 hover:bg-white/5 md:shrink md:px-5 md:py-5 md:first:pl-5"
            >
              <span className="font-mono text-[11px] text-white/50">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-xs font-bold tracking-[0.2em] whitespace-nowrap text-white/80 uppercase transition-colors group-hover:text-white">
                {pillar.name}
              </span>
              <ArrowUpRight className="ml-auto hidden size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 md:block" />
            </Link>
          ))}
        </nav>
      </motion.div>
    </section>
  );
}
