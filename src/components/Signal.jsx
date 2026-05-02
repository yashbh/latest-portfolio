import React from 'react';

/* === Signal — how I work / what I bring beyond the code === */
const TRAITS = [
  {
    k: '01',
    title: 'Creative problem-solving.',
    body:
      'I treat ambiguous problems as design space — sketch, prototype, discard, repeat. The first solution is rarely the right one; I keep going until the system is simple instead of clever.',
  },
  {
    k: '02',
    title: 'Clear communication.',
    body:
      'I can explain a tricky migration to a PM and a query plan to a junior engineer in the same hour. Written specs, diagrams, walkthroughs — whichever the reader needs.',
  },
  {
    k: '03',
    title: 'Quiet leadership.',
    body:
      'I lead by unblocking — pairing on the gnarly bits, reviewing PRs as teaching moments, and writing the doc that stops the same question being asked five times.',
  },
  {
    k: '04',
    title: 'Real teamwork.',
    body:
      'Comfortable across product, design, QA, SRE, and stakeholders. I believe in shared ownership: my code isn’t done until the team can run, debug, and extend it without me.',
  },
  {
    k: '05',
    title: 'Calm under pressure.',
    body:
      'Live-event traffic teaches you to triage fast and ship measured fixes. I stay steady when prod is loud and pragmatic when the deadline is real.',
  },
  {
    k: '06',
    title: 'Always learning.',
    body:
      'New language, new framework, new domain — I treat them as tools to pick up when the problem demands it, not flags to plant. Currently deep on agentic AI and distributed systems.',
  },
];

export default function Signal() {
  return (
    <section id="signal">
      <div className="section-label">02 / Signal</div>
      <h2 className="section-title">
        Beyond the code —<br />
        <em>how</em> I show up to the work.
      </h2>
      <div className="signal-grid">
        {TRAITS.map((t) => (
          <article className="signal-card" key={t.k}>
            <div className="k">{t.k}</div>
            <h4>{t.title}</h4>
            <p>{t.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
