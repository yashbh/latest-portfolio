import React from 'react';

const PROJECTS = [
  {
    idx: '01',
    title: 'Fetal Review',
    meta: 'Healthtech AI · End-to-end Owner',
    desc:
      'AI review platform owned end-to-end: patient submission → model analysis → physician validation. Built TypeScript backend services and the Next.js frontend, designed the review state machine, set up full CI/CD on Google Cloud Build, and codified best practices — typed APIs, schema migrations, error budgets, and auth-by-default.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'GCP', 'Cloud Build CI/CD', 'Firebase'],
    accent: 'cyan',
  },
  {
    idx: '02',
    title: 'Bulk Transfer Flow',
    meta: 'Ticketmaster · Full-stack',
    desc:
      'Multi-event, multi-recipient transfer engine. Reworked the flow end-to-end — async queues and recipient grouping on the backend, optimistic UI on the frontend — cutting median processing time by 45% and earning a Certificate of Excellence.',
    tech: ['React', 'Redux', 'Microfrontends', 'Node APIs'],
    accent: 'violet',
  },
  {
    idx: '03',
    title: 'GA Bulk Allocation',
    meta: 'Ticketmaster · System Design',
    desc:
      'General-Admission seat allocation across stadium sections with complex seat-mapping logic and dynamic 3D venue views. Designed the allocation graph and integrated WebGL stadium rendering with the Maps team.',
    tech: ['TypeScript', 'WebGL', 'System Design', 'React'],
    accent: 'cyan',
  },
  {
    idx: '04',
    title: 'Charles Schwab Bank',
    meta: 'Infosys · Backend-heavy Full-stack',
    desc:
      'Mutual Funds Bank platform serving 25K+ clients. Built and tuned RESTful APIs in Spring Boot, designed and optimized stored procedures, and automated file generation with Unix scripts — lifting data-processing throughput by 25%. Shipped P&L reporting with XLSX export on the React frontend.',
    tech: ['Java', 'Spring Boot', 'SQL', 'Stored Procs', 'React'],
    accent: 'warm',
  },
  {
    idx: '05',
    title: 'Welfare Minds',
    meta: 'Live MERN Product · Full-stack',
    desc:
      'End-to-end MERN platform with role-based dashboards for Admin, Counsellor, and Sales. Built the Express + MongoDB backend, role-auth, sessions, recordings, and sales tracking — plus the React frontend on top. Shipped to production.',
    tech: ['Node.js', 'Express', 'MongoDB', 'React'],
    accent: 'cyan',
  },
  {
    idx: '06',
    title: 'Agentic Workflows',
    meta: 'Side-projects · LLMs + Tooling',
    desc:
      'A growing toolbox of LLM-driven agents — code-review bots, retrieval pipelines over internal docs, and tool-using agents that triage tickets, draft PRs, and automate reporting. Built around tool-calling, structured output, and guardrails so the loop stays useful instead of impressive.',
    tech: ['LLMs', 'Agentic AI', 'Tool-calling', 'RAG', 'Node.js'],
    accent: 'violet',
  },
];

function ProjectVisual({ accent, idx }) {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    let raf,
      last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((prev) => prev + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const hue = accent === 'cyan' ? 200 : accent === 'violet' ? 300 : 70;
  const visuals = [
    () => (
      <svg viewBox="0 0 400 220" width="100%" height="100%">
        <defs>
          <radialGradient id={`g${idx}`}>
            <stop offset="0%" stopColor={`oklch(0.82 0.16 ${hue})`} stopOpacity="0.6" />
            <stop offset="100%" stopColor={`oklch(0.82 0.16 ${hue})`} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
        <circle cx="200" cy="110" r="100" fill={`url(#g${idx})`} />
        {[20, 40, 60, 80, 100].map((r, i) => (
          <circle
            key={i}
            cx="200"
            cy="110"
            r={r + Math.sin(t * 0.5 + i) * 3}
            fill="none"
            stroke={`oklch(0.82 0.16 ${hue})`}
            strokeOpacity={0.5 - i * 0.08}
            strokeWidth="0.6"
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2 + t * 0.3;
          return (
            <circle
              key={`d${i}`}
              cx={200 + Math.cos(angle) * 80}
              cy={110 + Math.sin(angle) * 80}
              r="2.5"
              fill={`oklch(0.82 0.16 ${hue})`}
            />
          );
        })}
      </svg>
    ),
    () => (
      <svg viewBox="0 0 400 220" width="100%" height="100%">
        <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
        <ellipse cx="200" cy="110" rx="170" ry="80" fill="none" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.3" />
        <ellipse cx="200" cy="110" rx="120" ry="56" fill="none" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.4" />
        <ellipse cx="200" cy="110" rx="70" ry="32" fill="none" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.5" />
        <rect x="180" y="100" width="40" height="20" fill={`oklch(0.82 0.16 ${hue})`} fillOpacity="0.2" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.6" />
        {Array.from({ length: 60 }).map((_, i) => {
          const angle = (i / 60) * Math.PI * 2;
          const rx = 130 + Math.sin(t * 2 + i) * 4;
          const ry = 62 + Math.sin(t * 2 + i) * 2;
          const lit = (Math.sin(t * 1.5 + i * 0.5) + 1) / 2;
          return (
            <circle
              key={i}
              cx={200 + Math.cos(angle) * rx}
              cy={110 + Math.sin(angle) * ry}
              r="2"
              fill={`oklch(0.82 0.16 ${hue})`}
              fillOpacity={0.2 + lit * 0.7}
            />
          );
        })}
      </svg>
    ),
    () => {
      const nodes = [
        { x: 200, y: 110, r: 14 },
        { x: 100 + Math.sin(t) * 6, y: 70 + Math.cos(t) * 4, r: 8 },
        { x: 310 + Math.sin(t * 1.2) * 6, y: 60 + Math.cos(t * 1.3) * 4, r: 7 },
        { x: 80 + Math.cos(t * 0.8) * 5, y: 160 + Math.sin(t * 0.9) * 4, r: 6 },
        { x: 320 + Math.cos(t * 1.1) * 5, y: 170 + Math.sin(t * 1.4) * 5, r: 7 },
        { x: 200 + Math.sin(t * 0.7) * 8, y: 30 + Math.cos(t * 0.7) * 3, r: 5 },
        { x: 200 + Math.sin(t * 1.5) * 8, y: 200 + Math.cos(t * 1.5) * 3, r: 5 },
      ];
      return (
        <svg viewBox="0 0 400 220" width="100%" height="100%">
          <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
          {nodes.map((n, i) => (
            <g key={i}>
              {i > 0 && (
                <line
                  x1={nodes[0].x}
                  y1={nodes[0].y}
                  x2={n.x}
                  y2={n.y}
                  stroke={`oklch(0.82 0.16 ${hue})`}
                  strokeOpacity="0.3"
                  strokeWidth="0.8"
                />
              )}
              <circle cx={n.x} cy={n.y} r={n.r} fill={`oklch(0.82 0.16 ${hue})`} fillOpacity={i === 0 ? 0.8 : 0.5} />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r + 4 + Math.sin(t * 2 + i) * 2}
                fill="none"
                stroke={`oklch(0.82 0.16 ${hue})`}
                strokeOpacity="0.3"
              />
            </g>
          ))}
        </svg>
      );
    },
    () => (
      <svg viewBox="0 0 400 220" width="100%" height="100%">
        <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i / 39) * 400;
          const y1 = 110 + Math.sin(x * 0.04 + t) * 50;
          const y2 = 110 + Math.sin(x * 0.04 + t + Math.PI) * 50;
          return (
            <g key={i}>
              <line x1={x} y1={y1} x2={x} y2={y2} stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.2" />
              <circle cx={x} cy={y1} r="2" fill={`oklch(0.82 0.16 ${hue})`} fillOpacity="0.8" />
              <circle cx={x} cy={y2} r="2" fill="oklch(0.70 0.18 300)" fillOpacity="0.8" />
            </g>
          );
        })}
      </svg>
    ),
    // Agentic graph — central agent fanning out to tools, with traveling pulses.
    () => {
      const tools = [
        { x: 60, y: 40, label: 'tool' },
        { x: 60, y: 110, label: 'rag' },
        { x: 60, y: 180, label: 'fn' },
        { x: 340, y: 40, label: 'api' },
        { x: 340, y: 110, label: 'llm' },
        { x: 340, y: 180, label: 'mem' },
      ];
      return (
        <svg viewBox="0 0 400 220" width="100%" height="100%">
          <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
          {tools.map((tool, i) => {
            const phase = (t * 0.6 + i * 0.4) % 1;
            const px = 200 + (tool.x - 200) * phase;
            const py = 110 + (tool.y - 110) * phase;
            return (
              <g key={i}>
                <line
                  x1="200"
                  y1="110"
                  x2={tool.x}
                  y2={tool.y}
                  stroke={`oklch(0.82 0.16 ${hue})`}
                  strokeOpacity="0.25"
                  strokeWidth="0.8"
                />
                <circle cx={px} cy={py} r="2.4" fill={`oklch(0.92 0.14 ${hue})`} />
                <circle cx={tool.x} cy={tool.y} r="6" fill={`oklch(0.82 0.16 ${hue})`} fillOpacity="0.5" />
                <circle
                  cx={tool.x}
                  cy={tool.y}
                  r={6 + Math.sin(t * 1.5 + i) * 2}
                  fill="none"
                  stroke={`oklch(0.82 0.16 ${hue})`}
                  strokeOpacity="0.4"
                />
              </g>
            );
          })}
          <circle cx="200" cy="110" r={14 + Math.sin(t * 2) * 2} fill={`oklch(0.82 0.16 ${hue})`} fillOpacity="0.85" />
          <circle cx="200" cy="110" r="22" fill="none" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.35" />
          <text
            x="200"
            y="113"
            textAnchor="middle"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fill="oklch(0.10 0.025 280)"
          >
            agent
          </text>
        </svg>
      );
    },
    () => (
      <svg viewBox="0 0 400 220" width="100%" height="100%">
        <rect width="400" height="220" fill="oklch(0.18 0.02 270)" />
        {Array.from({ length: 24 }).map((_, i) => {
          const h = 30 + Math.abs(Math.sin(t * 0.6 + i * 0.3)) * 130;
          return (
            <rect
              key={i}
              x={20 + i * 15}
              y={200 - h}
              width="10"
              height={h}
              fill={`oklch(0.82 0.16 ${hue})`}
              fillOpacity={0.3 + (h / 200) * 0.5}
            />
          );
        })}
        <line x1="20" y1="200" x2="380" y2="200" stroke={`oklch(0.82 0.16 ${hue})`} strokeOpacity="0.3" />
        <line
          x1="20"
          y1={140 + Math.sin(t) * 4}
          x2="380"
          y2={120 + Math.cos(t) * 4}
          stroke={`oklch(0.82 0.16 ${hue})`}
          strokeWidth="1"
          strokeDasharray="3 3"
          strokeOpacity="0.6"
        />
      </svg>
    ),
  ];
  // Map each project idx to its best-fit visual.
  // visuals: 0=rings, 1=stadium, 2=network, 3=dna, 4=agent-graph, 5=bars
  const visualByIdx = { '01': 3, '02': 0, '03': 1, '04': 5, '05': 2, '06': 4 };
  const Render = visuals[visualByIdx[idx] ?? 0];
  return (
    <div className="project-visual">
      <Render />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work">
      <div className="section-label">04 / Missions</div>
      <h2 className="section-title">
        Things that <em>shipped</em>,<br />measured, and stuck.
      </h2>
      <div className="projects-list">
        {PROJECTS.map((p) => (
          <article className="project-row" key={p.idx}>
            <div className="idx">{p.idx}</div>
            <div>
              <div className="meta">{p.meta}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <ProjectVisual accent={p.accent} idx={p.idx} />
          </article>
        ))}
      </div>
    </section>
  );
}
