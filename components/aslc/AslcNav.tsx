"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { primaryNav } from "@/components/aslc/nav";
import { cn } from "@/lib/utils";

/**
 * ASLC section bar. Sticks below the fixed h-24 site header, and stays under
 * the full-screen menu (z-40).
 */
export default function AslcNav() {
  const pathname = usePathname();
  const listRef = React.useRef<HTMLUListElement>(null);

  // Keep the current page visible when the bar scrolls sideways.
  React.useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>("[aria-current=page]");
    if (!list || !active) return;
    const offset =
      active.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollLeft += offset - (list.clientWidth - active.clientWidth) / 2;
  }, [pathname]);

  return (
    <nav
      aria-label="African Student Leadership Council"
      className="bg-background sticky top-24 z-30 border-b"
    >
      <ul
        ref={listRef}
        className="relative mx-auto flex max-w-7xl gap-6 overflow-x-auto px-6 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {primaryNav.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block border-b-2 py-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "border-primary text-primary"
                    : "text-foreground/70 hover:text-foreground border-transparent",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
