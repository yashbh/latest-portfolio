import React from 'react';

export default function ScrollReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll(
      'section > .section-label, section > .section-title, .about-grid, .signal-grid, .skills-frame, .projects-list, .dsa-grid, .timeline, .contact-headline'
    );
    els.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
