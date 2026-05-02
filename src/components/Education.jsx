import React from 'react';

export default function Education() {
  return (
    <section id="education">
      <div className="section-label">07 / Foundations</div>
      <h2 className="section-title">
        Where the <em>fundamentals</em> got built<br />
        — and kept getting sharper.
      </h2>
      <div className="timeline">
        <div className="tl-item active">
          <div className="when">2025 — 2026 · ONLINE</div>
          <h3>Scaler Academy</h3>
          <div className="role">DSA · System Design (HLD &amp; LLD) — Top 1%</div>
          <ul>
            <li>
              Deep, structured study of <b>data structures &amp; algorithms</b> — graphs, DP,
              concurrency, the patterns underneath production code.
            </li>
            <li>
              <b>System design principles</b> at both ends of the wire: <b>HLD</b> (sharding,
              replication, queues, CAP trade-offs) and <b>LLD</b> (clean OO design, SOLID,
              extensible class structures).
            </li>
            <li>
              Finished in the <b>top 1%</b> of the cohort across assignments, mock interviews,
              and design problems.
            </li>
            <li>
              External validation in the same period: cleared <b>Google’s full onsite loop</b>{' '}
              (final round).
            </li>
          </ul>
        </div>

        <div className="tl-item">
          <div className="when">2015 — 2019 · UDAIPUR</div>
          <h3>B.Tech, Computer Science</h3>
          <div className="role">Techno India NJR Institute of Technology · CGPA 8.2</div>
          <ul>
            <li>
              Core CS foundation — operating systems, networks, databases, compilers, and
              software engineering.
            </li>
          </ul>
        </div>

        <div className="tl-item">
          <div className="when">2015 — 2019 · INTEGRATED</div>
          <h3>IBM — Business Analytics</h3>
          <div className="role">4-year Integrated Program — alongside B.Tech</div>
          <ul>
            <li>
              Applied <b>statistics, data modelling, and visualization</b> on real datasets;
              learned to ask the right business questions before reaching for a tool.
            </li>
            <li>
              Industry-backed coursework that paired analytical thinking with engineering —
              the bridge between code and decisions.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
