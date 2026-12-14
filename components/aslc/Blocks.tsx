import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import { NumberedCard, Section } from "@/components/shared/Section";
import { cn } from "@/lib/utils";

/** A run of copy from data/aslc.js. Fields depend on `type`. */
export type Block = {
  type: string; // "p" | "strong" | "list" | "steps" | "table"
  text?: string;
  items?: (string | { title: string; description?: string })[];
  head?: string[];
  rows?: string[][];
};

type Action = { label: string; href: string };
type Entry = { title: string; description: string };

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=2560&auto=format&fit=crop`;

/** Page hero at a scale that suits ASLC's long headlines. */
export function AslcHero({
  eyebrow,
  title,
  lead,
  imageId,
  imageAlt,
  actions,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  imageId: string;
  imageAlt: string;
  actions?: Action[];
}) {
  return (
    <PageHero
      eyebrow={eyebrow}
      title={title}
      lead={lead}
      image={unsplash(imageId)}
      imageAlt={imageAlt}
      actions={actions}
      titleClassName="max-w-5xl text-[2rem] leading-[1.1] sm:text-4xl md:text-5xl lg:text-[3.5rem]"
    />
  );
}

export function Heading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal>
      {eyebrow && (
        <p className="text-primary mb-4 text-xs font-bold tracking-[0.28em] uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="max-w-4xl text-2xl leading-tight font-extrabold tracking-tight text-balance uppercase sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-relaxed">
          {lead}
        </p>
      )}
    </Reveal>
  );
}

function Table({ head = [], rows = [] }: Pick<Block, "head" | "rows">) {
  return (
    <table className="w-full table-fixed border-collapse text-left text-[15px]">
      <thead>
        <tr className="border-foreground border-b-2">
          {head.map((cell, index) => (
            <th
              key={cell}
              scope="col"
              className={cn(
                "py-4 pr-4 align-bottom text-xs font-bold tracking-[0.12em] uppercase",
                index === head.length - 1 && "text-primary",
              )}
            >
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className="border-b">
            <th
              scope="row"
              className="text-muted-foreground py-4 pr-4 align-top font-normal"
            >
              {row[0]}
            </th>
            {row.slice(1).map((cell) => (
              <td key={cell} className="py-4 pr-4 align-top font-medium">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Renders a run of copy blocks in reading order. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "strong":
            return (
              <p
                key={index}
                className="border-primary border-l-2 pl-5 text-xl leading-snug font-bold text-balance"
              >
                {block.text}
              </p>
            );
          case "list":
            return (
              <ul key={index} className="grid gap-x-8 sm:grid-cols-2">
                {block.items?.map((item) => (
                  <li
                    key={String(item)}
                    className="border-t py-3.5 text-[15px] leading-snug font-medium"
                  >
                    {String(item)}
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <ol key={index}>
                {block.items?.map((item, step) => {
                  const entry = typeof item === "string" ? { title: item } : item;
                  return (
                    <li key={entry.title} className="flex gap-6 border-t py-5">
                      <span className="text-muted-foreground shrink-0 pt-0.5 font-mono text-xs">
                        {String(step + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-bold">{entry.title}</p>
                        {entry.description && (
                          <p className="text-muted-foreground mt-1.5 leading-relaxed">
                            {entry.description}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            );
          case "table":
            return <Table key={index} head={block.head} rows={block.rows} />;
          default:
            return (
              <p
                key={index}
                className="text-foreground/80 text-base leading-relaxed sm:text-[17px]"
              >
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}

/** Heading on the left, running copy on the right. */
export function Split({
  id,
  alt,
  eyebrow,
  title,
  blocks,
  children,
}: {
  id?: string;
  alt?: boolean;
  eyebrow?: string;
  title: string;
  blocks: Block[];
  children?: React.ReactNode;
}) {
  return (
    <Section id={id} alt={alt}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <Heading eyebrow={eyebrow} title={title} />
        <Reveal delay={0.1}>
          <Blocks blocks={blocks} />
          {children}
        </Reveal>
      </div>
    </Section>
  );
}

/** Grid of numbered cards. */
export function CardGrid({
  items,
  columns = 3,
  hrefs,
}: {
  items: Entry[];
  columns?: 2 | 3;
  hrefs?: string[];
}) {
  return (
    <div
      className={cn(
        "mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
      )}
    >
      {items.map((item, index) => (
        <Reveal key={item.title} delay={(index % columns) * 0.08} className="h-full">
          <NumberedCard
            index={index + 1}
            title={item.title}
            description={item.description}
            href={hrefs?.[index]}
          />
        </Reveal>
      ))}
    </div>
  );
}

export function TextLink({ label, href }: Action) {
  return (
    <Link
      href={href}
      className="group text-primary mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase"
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/** Dark closing band. The first action is primary. */
export function CallToAction({
  title,
  blocks = [],
  actions,
}: {
  title: string;
  blocks?: Block[];
  actions: Action[];
}) {
  return (
    <section className="bg-neutral-950 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <h2 className="max-w-4xl text-2xl leading-tight font-extrabold tracking-tight text-balance uppercase sm:text-3xl md:text-4xl">
            {title}
          </h2>
          {blocks.map((block) => (
            <p
              key={block.text}
              className={cn(
                "mt-6 max-w-3xl text-lg leading-relaxed",
                block.type === "strong" ? "font-bold" : "text-white/75",
              )}
            >
              {block.text}
            </p>
          ))}
          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:gap-4">
            {actions.map((action, index) => (
              <Link
                key={action.label}
                href={action.href}
                className={cn(
                  "inline-flex min-h-13 items-center justify-center px-8 py-3 text-center text-xs font-bold tracking-[0.2em] text-white uppercase sm:min-h-12",
                  index === 0
                    ? "bg-primary transition-opacity hover:opacity-90"
                    : "border border-white/40 transition-colors hover:bg-white/10",
                )}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
