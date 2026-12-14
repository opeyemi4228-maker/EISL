"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { site, pillars } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function Pillars() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Editorial intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={listVariants}
          className="grid gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <motion.div variants={itemVariants}>
            <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
              The Institute
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl">
              Leaders hatched, not born.
            </h2>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-end gap-8"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              {site.vision}
            </p>
            <Link
              href="/about"
              className="group text-primary inline-flex items-center gap-2 text-xs font-bold tracking-[0.28em] uppercase"
            >
              About EISL
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Five pillars */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={listVariants}
          className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-5"
        >
          {pillars.map((pillar, index) => (
            <motion.div key={pillar.name} variants={itemVariants} className="h-full">
              <Link
                href={pillar.href}
                className="group border-border hover:border-primary flex h-full flex-col border-t-2 pt-6 transition-colors"
              >
                <span className="text-muted-foreground font-mono text-xs">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="group-hover:text-primary mt-4 text-sm font-bold tracking-[0.2em] uppercase transition-colors">
                  {pillar.name}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                  {pillar.description}
                </p>
                <span className="text-foreground/70 group-hover:text-primary mt-auto inline-flex items-center gap-1.5 pt-6 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors">
                  Explore
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
