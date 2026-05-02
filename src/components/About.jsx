import React from 'react';

export default function About() {
  return (
    <section id="about">
      <div className="section-label">01 / Origin</div>
      <h2 className="section-title">
        I build software <em>end-to-end</em> —<br />
        from the pixels to the pipelines.
      </h2>
      <div className="about-grid">
        <div className="about-narrative">
          <figure className="portrait" aria-label="Photo of Yash Bhati">
            <div className="portrait-frame">
              <img src="/yash.jpg" alt="Yash Bhati" />
              <span className="portrait-ring" aria-hidden="true"></span>
              <span className="portrait-orbit" aria-hidden="true"></span>
            </div>
            <figcaption>
              <span className="callsign">CALLSIGN</span>
              <span className="cap-name">Yash Bhati</span>
              <span className="cap-role">Engineer 3 · Ticketmaster · Gurgaon</span>
            </figcaption>
          </figure>
          <p>
            Six years shipping production software end-to-end — across{' '}
            <strong>web platforms, distributed services, data pipelines, and AI
            agentic workflows</strong> — inside systems that move real money and
            live-event traffic.
          </p>
          <p>
            I’ve built <em>3D stadium views</em> and <em>realtime backends</em>{' '}
            in the same sprint. Designed REST and stored-proc layers one day,
            wired up <em>LLM tool-using agents</em> the next. Languages and
            frameworks are picked up as the problem demands — the interesting
            work is the system underneath.
          </p>
          <p>
            I think in <strong>request graphs and state machines</strong>,
            optimize the boring metrics, and write code other engineers can
            extend without paging me.
          </p>
        </div>
        <div className="about-side">
          <div className="principle">
            <div className="num">P / 01</div>
            <h4>Full-stack instinct.</h4>
            <p>
              UI, API, schema, deploy. The right fix lives wherever the problem
              actually is — not where the ticket was filed.
            </p>
          </div>
          <div className="principle">
            <div className="num">P / 02</div>
            <h4>Performance is a feature.</h4>
            <p>
              Code-splitting, query plans, lazy hydration, indexes, debouncing.
              The boring metrics are the ones users feel.
            </p>
          </div>
          <div className="principle">
            <div className="num">P / 03</div>
            <h4>Systems &gt; screens.</h4>
            <p>
              Reusable primitives, predictable state, clean boundaries. The
              feature is whatever falls out of a clean system.
            </p>
          </div>
          <div className="principle">
            <div className="num">P / 04</div>
            <h4>Agentic by default.</h4>
            <p>
              LLM-driven tools, retrieval pipelines, and agent loops are part
              of my regular kit — used where they replace real toil, not where
              they look impressive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
