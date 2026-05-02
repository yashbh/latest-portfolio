import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-label">08 / Transmit</div>
      <h1 className="contact-headline">
        Let’s build something<br />
        <em>at the edge</em> of the map.
      </h1>
      <a href="mailto:yash.bhati58@gmail.com" className="contact-cta">
        yash.bhati58@gmail.com
        <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <div className="links-row">
        <a className="link-btn" href="https://www.linkedin.com/in/yash-bhati-820b35118/" target="_blank" rel="noreferrer">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9 17H6.5V10H9V17M7.7 8.7C6.9 8.7 6.3 8 6.3 7.2C6.3 6.4 7 5.7 7.7 5.7C8.5 5.7 9.1 6.4 9.1 7.2C9.1 8 8.5 8.7 7.7 8.7M18 17H15.5V13.2C15.5 12.3 14.7 11.5 13.8 11.5C12.9 11.5 12 12.3 12 13.2V17H9.5V10H12V11C12.4 10.3 13.4 9.8 14.3 9.8C16.3 9.8 18 11.5 18 13.5V17Z" />
          </svg>
          LinkedIn
        </a>
        <a className="link-btn" href="https://leetcode.com/u/yash_bhati/" target="_blank" rel="noreferrer">
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2L6 10l4 4-4 4 8 8 8-8-4-4 4-4-8-8zm0 4.83L17.17 10 14 13.17 10.83 10 14 6.83z" />
          </svg>
          LeetCode
        </a>
<a className="link-btn" href="/yash-bhati-resume.pdf" target="_blank" rel="noreferrer">
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 2v6h6M9 13h6M9 17h6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Résumé
        </a>
        <a className="link-btn" href="tel:+916376741751">
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path
              d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          +91 63767 41751
        </a>
      </div>
    </section>
  );
}
