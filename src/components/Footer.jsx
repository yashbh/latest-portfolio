import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Yash Bhati · Built with React, Three.js &amp; care</span>
      <span>
        Last deployed ·{' '}
        {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
      </span>
    </footer>
  );
}
