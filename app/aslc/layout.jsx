import Link from "next/link";

import AslcNav from "@/components/aslc/AslcNav";
import { secondaryNav } from "@/components/aslc/nav";
import { identity } from "@/data/aslc";

export const metadata = {
  title: {
    default: `${identity.name} (${identity.shortName})`,
    template: `%s | ${identity.shortName}`,
  },
};

export default function AslcLayout({ children }) {
  return (
    <>
      <AslcNav />
      {children}
      <aside className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm">
            <span className="font-bold">
              {identity.name}. {identity.motto}
            </span>
            <br />
            <span className="text-muted-foreground">
              Powered by the Ekkolaptikos Institute of Strategic Leadership
              (EISL).
            </span>
          </p>
          <nav aria-label="More about ASLC">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
              {secondaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
