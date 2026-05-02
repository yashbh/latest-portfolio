import React from 'react';

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="dot"></span>
        <span>YASH BHATI / SE_03</span>
      </div>
      <div className="nav-links">
        <a href="#about"><span className="num">01</span>About</a>
        <a href="#signal"><span className="num">02</span>Signal</a>
        <a href="#skills"><span className="num">03</span>Skills</a>
        <a href="#work"><span className="num">04</span>Work</a>
        <a href="#dsa"><span className="num">05</span>DSA</a>
        <a href="#experience"><span className="num">06</span>Experience</a>
        <a href="#education"><span className="num">07</span>Education</a>
        <a href="#contact"><span className="num">08</span>Contact</a>
      </div>
    </nav>
  );
}
