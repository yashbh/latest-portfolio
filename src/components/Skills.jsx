import React from 'react';

const ORBITS = [
  {
    name: 'frontend',
    label: 'FRONTEND',
    radius: 0.22,
    speed: 0.08,
    skills: ['React', 'TypeScript', 'Next.js', 'Redux', 'Angular', 'GraphQL', 'Microfrontends'],
  },
  {
    name: 'backend',
    label: 'BACKEND',
    radius: 0.36,
    speed: 0.05,
    skills: ['Node.js', 'Spring Boot', 'Java', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Firebase'],
  },
  {
    name: 'systems',
    label: 'SYSTEMS · AI',
    radius: 0.5,
    speed: 0.032,
    skills: ['System Design', 'Agentic AI', 'LLM Tooling', 'RAG', 'Stored Procs', 'Caching', 'DSA'],
  },
  {
    name: 'tools',
    label: 'INFRA · TOOLS',
    radius: 0.62,
    speed: 0.022,
    skills: ['AWS', 'GCP', 'Cloud Build', 'Docker', 'GitLab CI', 'Vercel', 'Jest', 'Splunk'],
  },
];

function SkillsSolarSystem() {
  const frameRef = React.useRef(null);
  const [size, setSize] = React.useState({ w: 1200, h: 720 });
  const [t, setT] = React.useState(0);
  const [hoverRing, setHoverRing] = React.useState(null);
  const [hoverSkill, setHoverSkill] = React.useState(null);
  const pausedRef = React.useRef(false);

  React.useEffect(() => {
    if (!frameRef.current) return;
    const measure = () => {
      const r = frameRef.current.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frameRef.current);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    let raf,
      last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!pausedRef.current) setT((prev) => prev + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const cx = size.w / 2;
  const cy = size.h / 2;
  const minDim = Math.min(size.w, size.h);

  return (
    <div
      className="skills-frame"
      ref={frameRef}
      onMouseEnter={() => {
        pausedRef.current = false;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        setHoverSkill(null);
        setHoverRing(null);
      }}
    >
      <span className="corner tl"></span>
      <span className="corner tr"></span>
      <span className="corner bl"></span>
      <span className="corner br"></span>
      <div className="legend">
        SOLAR_GRAPH / Yash_v5.2 · {ORBITS.reduce((a, o) => a + o.skills.length, 0)} satellites
      </div>
      <div className="readout">
        {hoverSkill ? (
          <span>// {hoverSkill.toUpperCase()}</span>
        ) : (
          <>
            <span>// HOVER</span> a satellite
          </>
        )}
      </div>

      {ORBITS.map((o) => {
        const r = minDim * o.radius;
        return (
          <div
            key={o.name}
            className="orbit-ring"
            style={{
              width: r * 2,
              height: r * 2,
              borderColor:
                hoverRing === o.name
                  ? 'oklch(0.92 0.10 220 / 0.5)'
                  : 'oklch(0.7 0.05 280 / 0.18)',
              transition: 'border-color 0.3s',
            }}
          ></div>
        );
      })}

      <div className="sun">
        <div className="glyph"></div>
        <div className="lbl">YASH · CORE</div>
      </div>

      {ORBITS.map((o) => {
        const r = minDim * o.radius;
        return o.skills.map((skill, idx) => {
          const angleOffset = (idx / o.skills.length) * Math.PI * 2;
          const angle = angleOffset + t * o.speed;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r * 0.78;
          return (
            <div
              key={`${o.name}-${skill}`}
              className={`skill-node ${o.name}`}
              style={{ left: x, top: y }}
              onMouseEnter={() => {
                pausedRef.current = true;
                setHoverSkill(skill);
                setHoverRing(o.name);
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
            >
              {skill}
            </div>
          );
        });
      })}

      <div className="skill-legend">
        <span>
          <i style={{ background: 'oklch(0.85 0.14 220)' }}></i>Frontend
        </span>
        <span>
          <i style={{ background: 'oklch(0.72 0.18 320)' }}></i>Backend
        </span>
        <span>
          <i style={{ background: 'oklch(0.85 0.13 70)' }}></i>Systems
        </span>
        <span>
          <i style={{ background: 'oklch(0.78 0.12 160)' }}></i>Infra
        </span>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label">03 / Stack</div>
      <h2 className="section-title">
        A solar system, not a list.<br />
        <em>Full-stack</em> — orbits at every distance.
      </h2>
      <SkillsSolarSystem />
    </section>
  );
}
