import React from 'react';

/* Background starfield with parallax + twinkle. */
export default function Starfield() {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0,
      h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const layers = [
      { count: 120, speed: 0.05, sizeMin: 0.4, sizeMax: 0.8, alpha: 0.5 },
      { count: 80, speed: 0.12, sizeMin: 0.6, sizeMax: 1.2, alpha: 0.75 },
      { count: 30, speed: 0.25, sizeMin: 1.0, sizeMax: 1.8, alpha: 1.0 },
    ];
    const stars = layers.flatMap((L, li) =>
      Array.from({ length: L.count }, () => ({
        layer: li,
        x: Math.random(),
        y: Math.random(),
        size: L.sizeMin + Math.random() * (L.sizeMax - L.sizeMin),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random() * 1.5,
        speed: L.speed,
        alpha: L.alpha,
      }))
    );

    let scrollY = window.scrollY;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let mouseX = 0,
      mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / w - 0.5) * 2;
      mouseY = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    let raf,
      t = 0;
    const tick = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const px = s.x * w - mouseX * 8 * s.speed * 4;
        const py = s.y * h - scrollY * s.speed - mouseY * 8 * s.speed * 4;
        const wrappedY = ((py % h) + h) % h;
        const tw = (Math.sin(t * s.twinkleSpeed + s.twinkle) + 1) / 2;
        const a = s.alpha * (0.4 + tw * 0.6);
        ctx.fillStyle = `rgba(235, 240, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(px, wrappedY, s.size, 0, Math.PI * 2);
        ctx.fill();
        if (s.layer === 2 && tw > 0.85) {
          ctx.fillStyle = `rgba(180, 210, 255, ${a * 0.4})`;
          ctx.beginPath();
          ctx.arc(px, wrappedY, s.size * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);
  return (
    <div className="starfield" aria-hidden="true">
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}
