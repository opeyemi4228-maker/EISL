"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,Award,
  BookOpen,
  Briefcase,
  Calendar,
  Compass,
  Crown,
  Fingerprint,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Library,
  Lightbulb,
  Mail,
  Mic,
  Newspaper,
  NotebookPen,
  Rocket,
  Route,
  Scale,
  School,
  ScrollText,
  Search,
  Sparkles,
  Telescope,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

import { navigation, site } from "@/data/site";
import { cn } from "@/lib/utils";

type SiteNavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

type MenuItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
};

const nav = navigation as SiteNavItem[];

// Icons and blurbs for menu entries, keyed by href from data/site.js.
const meta: Record<string, { icon: LucideIcon; description: string }> = {
  "/about#identity": {
    icon: Fingerprint,
    description: "What EISL is and what we stand for",
  },
  "/about#our-story": {
    icon: BookOpen,
    description: "The journey behind the institute",
  },
  "/about#philosophy": {
    icon: Lightbulb,
    description: "Ekkolaptikos — leaders hatched, not born",
  },
  "/about#vision-mission": {
    icon: Telescope,
    description: "Where we are headed, and why",
  },
  "/about#governance": {
    icon: Scale,
    description: "How the institute is stewarded",
  },
  "/about#leadership": {
    icon: Crown,
    description: "The people guiding EISL",
  },
  "/about#faculty": {
    icon: GraduationCap,
    description: "Scholars and practitioners who teach here",
  },
  "/about#global-network": {
    icon: Globe,
    description: "Our partners and presence worldwide",
  },
  "/academics#schools": {
    icon: School,
    description: "Specialised schools of strategic leadership",
  },
  "/academics#courses": {
    icon: BookOpen,
    description: "Structured courses across disciplines",
  },
  "/academics#diplomas": {
    icon: ScrollText,
    description: "Accredited diploma programmes",
  },
  "/academics#executive-education": {
    icon: Briefcase,
    description: "Programmes for senior executives",
  },
  "/academics#certificates": {
    icon: Award,
    description: "Professional certification tracks",
  },
  "/academics#pathways": {
    icon: Route,
    description: "Lifelong learning journeys",
  },
  "/research#think-tank": {
    icon: Landmark,
    description: "Strategic insight for a complex world",
  },
  "/research#publications": {
    icon: Library,
    description: "Books, reports, and research output",
  },
  "/research#journals": {
    icon: Newspaper,
    description: "Peer-reviewed scholarship",
  },
  "/research#policy-briefs": {
    icon: ScrollText,
    description: "Evidence for decision-makers",
  },
  "/research#working-papers": {
    icon: NotebookPen,
    description: "Research in progress",
  },
  "/research#centres": {
    icon: FlaskConical,
    description: "Dedicated centres of inquiry",
  },
  "/aslc": {
    icon: Landmark,
    description: "Forming Africa's next generation of leaders",
  },
  "/aslc/summit": {
    icon: Users,
    description: "Convening Africa's brightest student leaders",
  },
  "/leadership-platforms#wsls": {
    icon: Globe,
    description: "A world stage for student leadership",
  },
  "/leadership-platforms#students-of-leadership": {
    icon: Sparkles,
    description: "Growing the next generation of leaders",
  },
  "/leadership-platforms#ayli": {
    icon: Rocket,
    description: "Incubating young African leaders",
  },
  "/leadership-platforms#ati": {
    icon: GraduationCap,
    description: "Empowering Africa's teachers",
  },
  "/leadership-platforms#awards": {
    icon: Trophy,
    description: "Honouring exceptional leadership",
  },
  "/leadership-platforms#presidential-summit": {
    icon: Mic,
    description: "Dialogue at the highest level",
  },
  "/events": {
    icon: Calendar,
    description: "Summits, forums, and gatherings",
  },
  "/partnerships": {
    icon: Handshake,
    description: "Collaborate with EISL for mutual growth",
  },
  "/news-insights": {
    icon: Newspaper,
    description: "Ideas, analysis, and institute updates",
  },
  "/global-commons": {
    icon: Globe,
    description: "A lifelong global leadership community",
  },
  "/contact": {
    icon: Mail,
    description: "Reach the institute directly",
  },
  "/innovation-lab": {
    icon: Lightbulb,
    description: "Simulations, tools, and institutional design",
  },
  "/admissions": {
    icon: Compass,
    description: "Begin your journey with EISL",
  },
};

function childrenOf(label: string): MenuItem[] {
  const section = nav.find((item) => item.label === label);
  return (section?.children ?? []).map((child) => ({
    title: child.label,
    href: child.href,
    ...meta[child.href],
  }));
}

function topLevel(labels: string[]): MenuItem[] {
  return labels.flatMap((label) => {
    const item = nav.find((entry) => entry.label === label);
    return item
      ? [{ title: item.label, href: item.href, ...meta[item.href] }]
      : [];
  });
}

const sections: { name: string; href: string; items: MenuItem[] }[] = [
  { name: "About", href: "/about", items: childrenOf("About") },
  { name: "Academics", href: "/academics", items: childrenOf("Academics") },
  { name: "Research", href: "/research", items: childrenOf("Research") },
  {
    name: "Platforms",
    href: "/leadership-platforms",
    items: childrenOf("Leadership Platforms"),
  },
  {
    name: "Engage",
    href: "/events",
    items: topLevel([
      "Events",
      "Partnerships",
      "News & Insights",
      "Global Commons",
      "Contact",
    ]),
  },
];

const directItems = topLevel(["Innovation Lab", "Admissions"]);

// Oxford-style quick links shown in the pill beside Search/Menu.
const quickLinks = [
  { label: "Admissions", href: "/admissions" },
  { label: "News", href: "/news-insights" },
  { label: "Research", href: "/research" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [focusSearch, setFocusSearch] = React.useState(false);

  const isHome = pathname === "/";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation (covers back/forward, not just link clicks).
  const [lastPathname, setLastPathname] = React.useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  // Lock page scroll and close on Escape while the menu is open.
  React.useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Light (white-on-image) treatment over the hero and over the open menu;
  // solid treatment once scrolled or on inner pages.
  const light = open || (isHome && !scrolled);

  const close = () => setOpen(false);

  const onSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          light
            ? "text-white"
            : "bg-background/85 text-foreground backdrop-blur-md",
        )}
      >
        <div className="relative mx-auto flex h-24 max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Boxed logo tile */}
          <Link
            href="/"
            aria-label={site.name}
            onClick={close}
            className={cn(
              "flex shrink-0 items-center gap-3 border px-3 py-2 transition-colors sm:px-3.5",
              light
                ? "border-white/70 bg-white/5 backdrop-blur-sm hover:bg-white/10"
                : "border-foreground/40 hover:bg-muted/60",
            )}
          >
            <Image
              src="/images/EISL_LOGO.png"
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 drop-shadow-sm"
            />
            <span className="flex flex-col">
              <span className="text-[20px] leading-none font-black tracking-[0.14em]">
                EISL
              </span>
              <span className="mt-1 text-[7.5px] font-bold tracking-[0.26em] uppercase opacity-80">
                Ekkolaptikos Institute
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Quick links pill */}
            <nav
              aria-label="Quick links"
              className={cn(
                "hidden items-center rounded-lg px-2 lg:flex",
                light
                  ? "bg-[#16233f]/90 backdrop-blur-sm"
                  : "bg-muted",
              )}
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="px-4 py-3.5 text-[17px] font-medium decoration-current/60 underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Search + Menu pill */}
            <div
              className={cn(
                "flex items-center rounded-lg px-1.5",
                light
                  ? "bg-[#16233f]/90 backdrop-blur-sm"
                  : "bg-muted",
              )}
            >
              <button
                type="button"
                onClick={() => {
                  setFocusSearch(true);
                  setOpen(true);
                }}
                className="flex items-center gap-2.5 px-4 py-3.5 text-[17px] font-medium sm:px-5"
              >
                <span className="hidden sm:block">Search</span>
                <Search className="size-[18px]" strokeWidth={2.25} />
                <span className="sr-only">Open search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFocusSearch(false);
                  setOpen((value) => !value);
                }}
                aria-expanded={open}
                aria-controls="site-menu"
                className="flex items-center gap-2.5 px-4 py-3.5 text-[17px] font-medium sm:px-5"
              >
                <span className="hidden sm:block">
                  {open ? "Close" : "Menu"}
                </span>
                <span className="relative flex h-3.5 w-6 flex-col justify-between">
                  <motion.span
                    className="h-[2px] w-full rounded-full bg-current"
                    animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                  />
                  <motion.span
                    className="h-[2px] w-full rounded-full bg-current"
                    animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.span
                    className="h-[2px] w-full rounded-full bg-current"
                    animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                  />
                </span>
                <span className="sr-only">
                  {open ? "Close menu" : "Open menu"}
                </span>
              </button>
            </div>
          </div>

          {/* Full-width hairline */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-current opacity-15"
          />
        </div>
      </header>

      {/* Spacer so fixed header doesn't overlap inner-page content */}
      {!isHome && <div aria-hidden="true" className="h-24" />}

      <AnimatePresence>
        {open && (
          <FullMenu
            onNavigate={close}
            query={query}
            setQuery={setQuery}
            onSearch={onSearch}
            autoFocusSearch={focusSearch}
          />
        )}
      </AnimatePresence>
    </>
  );
}

const panelVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.35, ease, when: "beforeChildren" as const },
  },
  exit: { opacity: 0, transition: { duration: 0.25, ease } },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

function FullMenu({
  onNavigate,
  query,
  setQuery,
  onSearch,
  autoFocusSearch,
}: {
  onNavigate: () => void;
  query: string;
  setQuery: (value: string) => void;
  onSearch: (event: React.FormEvent) => void;
  autoFocusSearch?: boolean;
}) {
  return (
    <motion.div
      id="site-menu"
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-40 overflow-y-auto bg-neutral-950 text-white"
    >
      {/* Ambient brand glow */}
      <div
        aria-hidden="true"
        className="bg-primary/25 pointer-events-none fixed -top-40 right-0 size-[36rem] rounded-full blur-[160px]"
      />

      <motion.div
        variants={listVariants}
        className="relative mx-auto flex min-h-full max-w-[90rem] flex-col px-4 pt-28 pb-12 sm:px-6 lg:px-10"
      >
        {/* Search inside the menu */}
        <motion.form
          variants={itemVariants}
          role="search"
          onSubmit={onSearch}
          className="relative mb-10 h-12 w-full md:max-w-md"
        >
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search EISL"
            autoFocus={autoFocusSearch}
            className="h-full w-full rounded-[3px] border border-white/10 bg-white/15 pr-11 pl-4 text-sm text-white outline-none placeholder:text-white/60 focus:border-white/30 focus:bg-white/20"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-white/70"
          >
            <Search className="size-[18px]" strokeWidth={2.25} />
          </button>
        </motion.form>

        {/* Small screens: section links only. Dropdown items appear from lg up. */}
        <div className="grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12 xl:grid-cols-5">
          {sections.map((section) => (
            <motion.nav
              key={section.name}
              variants={itemVariants}
              aria-label={section.name}
              className="border-b border-white/10 lg:border-none"
            >
              <Link
                href={section.href}
                onClick={onNavigate}
                className="group flex items-center justify-between py-5 text-sm font-bold tracking-[0.28em] text-white/70 uppercase transition-colors hover:text-white lg:inline-flex lg:justify-start lg:gap-2 lg:py-0 lg:text-xs lg:text-white/50"
              >
                {section.name}
                <ArrowUpRight className="size-4 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 lg:size-3.5 lg:opacity-0" />
              </Link>
              <ul className="mt-5 hidden space-y-1 border-l border-white/10 lg:block">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className="group flex items-center gap-2.5 border-l border-transparent py-2 pl-4 text-[15px] text-white/75 transition-all hover:border-white hover:pl-5 hover:text-white"
                    >
                      {item.icon && (
                        <item.icon className="size-4 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                      )}
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          variants={itemVariants}
          className="mt-auto flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xs text-sm text-white/50">{site.signature}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {directItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
              >
                {item.title}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
            <Link
              href="/admissions"
              onClick={onNavigate}
              className="bg-primary inline-flex h-11 items-center px-6 text-xs font-bold tracking-[0.25em] text-white uppercase transition-opacity hover:opacity-90"
            >
              Apply Now
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
