import Link from "next/link";

export const metadata = {
  title: "Leadership Platforms",
};

export default function LeadershipPlatformsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight">Leadership Platforms</h1>
      <p className="mt-4 text-neutral-600 dark:text-neutral-400">
        Content coming soon.
      </p>
      {/* The section menu is hidden on small screens, so link ASLC from here. */}
      <Link
        href="/aslc"
        className="text-primary mt-8 inline-block font-semibold underline-offset-4 hover:underline"
      >
        Visit the African Student Leadership Council
      </Link>
    </div>
  );
}
