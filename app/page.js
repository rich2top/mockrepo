import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const highlights = [
  {
    title: "Practice Registration",
    description:
      "Each participant completes biodata first before moving into the mock quiz instructions.",
  },
  {
    title: "25 Random Questions",
    description:
      "Every mock attempt draws 25 randomized questions from the full class question pool.",
  },
  {
    title: "Timed Practice Review",
    description:
      "The 30-minute timer survives refresh and the participant can review the score after submission.",
  },
];

export default function HomePage() {
  return (
    <PageShell>
      <section className="landing-shell">
        <div className="card landing-card">
          <span className="section-tag">2026 Regional Mock Quiz</span>
          <p className="hero-kicker">RCCG Region 49</p>
          <h1>Welcome to the RCCG Region 49 Mock Quiz Portal.</h1>
          <p className="landing-copy">
            Complete participant biodata, read the mock quiz instructions carefully,
            and proceed into a 30-minute practice session with 25 randomized
            questions for the selected class.
          </p>

          <div className="hero-actions">
            <Link href="/biodata" className="primary-button">
              Get Started
            </Link>
          </div>
        </div>

        <div className="landing-metrics">
          {highlights.map((item) => (
            <div key={item.title} className="metric-card card">
              <strong>{item.title}</strong>
              <span>{item.description}</span>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
