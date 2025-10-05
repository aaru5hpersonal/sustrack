export default function Home() {
  return (
    <div className="grid gap-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Welcome to Carbon Tracker</h1>
        <p className="text-black/70 dark:text-white/70 max-w-2xl">
          Log everyday activities like travel, home energy, diet, and waste to
          estimate your carbon footprint and see trends over time.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <a href="/calculator" className="rounded-lg border p-6 hover:bg-black/[.03] dark:hover:bg-white/[.06] transition">
          <div className="text-lg font-medium">Quick Calculator</div>
          <div className="text-sm text-black/70 dark:text-white/70">
            Estimate emissions for a single activity.
          </div>
        </a>
        <a href="/dashboard" className="rounded-lg border p-6 hover:bg-black/[.03] dark:hover:bg-white/[.06] transition">
          <div className="text-lg font-medium">Dashboard</div>
          <div className="text-sm text-black/70 dark:text-white/70">
            Visualize your logs and learn where to improve.
          </div>
        </a>
      </section>
    </div>
  );
}
