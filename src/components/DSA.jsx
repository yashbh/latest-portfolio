import React from 'react';

function RadialProgress({ value, max, label, sub }) {
  const [v, setV] = React.useState(0);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1800;
          const step = (now) => {
            const t = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setV(value * eased);
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  const r = 78,
    c = 2 * Math.PI * r;
  const pct = Math.min(v / max, 1);
  return (
    <div className="radial" ref={ref}>
      <svg viewBox="0 0 180 180">
        <circle cx="90" cy="90" r={r} fill="none" strokeWidth="3" className="ring-bg" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          strokeWidth="3"
          className="ring-fg"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          strokeLinecap="round"
          transform="rotate(-90 90 90)"
        />
        <text x="90" y="98" textAnchor="middle" className="center" fill="var(--fg)">
          {Math.round(v)}
        </text>
      </svg>
      <div className="desc">
        <h4>{label}</h4>
        <p>{sub}</p>
      </div>
    </div>
  );
}

function Heatmap() {
  const cells = React.useMemo(() => {
    const arr = [];
    let seed = 42;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let w = 0; w < 53; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const r = rnd();
        const bias = Math.sin((w / 53) * Math.PI) * 0.4;
        const v = Math.min(1, r + bias);
        let level = 0;
        if (v > 0.45) level = 1;
        if (v > 0.65) level = 2;
        if (v > 0.82) level = 3;
        if (v > 0.93) level = 4;
        week.push(level);
      }
      arr.push(week);
    }
    return arr;
  }, []);
  const colorFor = (l) => {
    if (l === 0) return 'oklch(0.22 0.02 270)';
    if (l === 1) return 'oklch(0.4 0.08 200)';
    if (l === 2) return 'oklch(0.55 0.13 200)';
    if (l === 3) return 'oklch(0.7 0.16 200)';
    return 'oklch(0.82 0.16 200)';
  };
  return (
    <div className="heatmap" style={{ gridTemplateRows: 'repeat(7, 1fr)', gridAutoFlow: 'column' }}>
      {cells.flatMap((week, wi) =>
        week.map((l, di) => (
          <div key={`${wi}-${di}`} className="cell" style={{ background: colorFor(l) }}></div>
        ))
      )}
    </div>
  );
}

function BarRow({ name, count, max, delay }) {
  const [shown, setShown] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setShown(true), delay);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [delay]);
  return (
    <div className="bar-row" ref={ref}>
      <div className="name">{name}</div>
      <div className="bar-track">
        <div className="bar-fill" style={{ transform: `scaleX(${shown ? count / max : 0})` }}></div>
      </div>
      <div className="count">{count}</div>
    </div>
  );
}

export default function DSA() {
  return (
    <section id="dsa">
      <div className="section-label">05 / Algorithms</div>
      <h2 className="section-title">
        650<em>+</em> problems,<br />
        and the patterns underneath.
      </h2>
      <div className="dsa-grid">
        <div className="dsa-card">
          <div className="label">
            <span>// AGGREGATE_PROGRESS</span>
            <span className="live">LIVE</span>
          </div>
          <RadialProgress
            value={650}
            max={750}
            label="LeetCode + Scaler"
            sub="Easy → Hard, across arrays, graphs, DP, trees, and concurrency."
          />
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--line-soft)' }}>
            <div className="label" style={{ marginBottom: 16 }}>
              <span>// ACTIVITY · 12 MONTHS</span>
              <span className="live">streaks</span>
            </div>
            <Heatmap />
            <div
              style={{
                display: 'flex',
                gap: 16,
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 10,
                color: 'var(--fg-mute)',
                letterSpacing: '0.1em',
              }}
            >
              <span>less</span>
              <div style={{ display: 'flex', gap: 3 }}>
                {[0, 1, 2, 3, 4].map((l) => (
                  <div
                    key={l}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      background:
                        l === 0
                          ? 'oklch(0.22 0.02 270)'
                          : l === 1
                          ? 'oklch(0.4 0.08 200)'
                          : l === 2
                          ? 'oklch(0.55 0.13 200)'
                          : l === 3
                          ? 'oklch(0.7 0.16 200)'
                          : 'oklch(0.82 0.16 200)',
                    }}
                  ></div>
                ))}
              </div>
              <span>more</span>
            </div>
          </div>
        </div>

        <div className="dsa-card">
          <div className="label">
            <span>// BREAKDOWN_BY_TOPIC</span>
            <span className="live">9 categories</span>
          </div>
          <div className="dsa-breakdown">
            <BarRow name="Arrays / Hashing" count={142} max={150} delay={0} />
            <BarRow name="Dynamic Prog." count={98} max={150} delay={120} />
            <BarRow name="Trees / BST" count={87} max={150} delay={240} />
            <BarRow name="Graphs / BFS DFS" count={76} max={150} delay={360} />
            <BarRow name="Two Pointers" count={64} max={150} delay={480} />
            <BarRow name="Stack / Queue" count={59} max={150} delay={600} />
            <BarRow name="Greedy / Math" count={52} max={150} delay={720} />
            <BarRow name="Backtracking" count={38} max={150} delay={840} />
            <BarRow name="Concurrency / SD" count={34} max={150} delay={960} />
          </div>
          <div
            style={{
              marginTop: 32,
              paddingTop: 24,
              borderTop: '1px solid var(--line-soft)',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 12,
              color: 'var(--fg-dim)',
              lineHeight: 1.6,
            }}
          >
            <div
              style={{
                color: 'var(--fg-mute)',
                fontSize: 10,
                letterSpacing: '0.15em',
                marginBottom: 12,
              }}
            >
              // CONSISTENCY_NOTE
            </div>
            Practice isn’t about chasing rating — it’s about{' '}
            <span style={{ color: 'var(--accent)' }}>recognizing patterns fast</span>, picking the
            right data structure on instinct, and shipping correct code under pressure. That muscle
            pays off in production every week.
          </div>
        </div>
      </div>
    </section>
  );
}
