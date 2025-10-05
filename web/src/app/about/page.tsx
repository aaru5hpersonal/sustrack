export default function AboutPage() {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      <h1>About Carbon Tracker</h1>
      <p>
        This is a simple personal tool to help estimate the carbon footprint of
        common activities and visualize your progress over time.
      </p>
      <h2>Privacy</h2>
      <p>
        All data is stored locally in your browser via <code>localStorage</code>.
        Nothing is uploaded.
      </p>
      <h2>Disclaimer</h2>
      <p>
        Emission factors are indicative only and vary by region, supplier, and
        methodology. Always consult authoritative sources for reporting.
      </p>
    </div>
  );
}
