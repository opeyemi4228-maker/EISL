export const metadata = {
  title: "Search",
};

export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-semibold tracking-tight">Search</h1>
      {q ? (
        <p className="text-muted-foreground mt-4">
          No results yet for <span className="text-foreground font-medium">&ldquo;{q}&rdquo;</span>.
          Site search is coming soon.
        </p>
      ) : (
        <p className="text-muted-foreground mt-4">
          Enter a search term in the navigation bar above.
        </p>
      )}
    </div>
  );
}
