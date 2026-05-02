import React from 'react';
import CustomCursor from './components/CustomCursor.jsx';
import Nav from './components/Nav.jsx';
import Starfield from './components/Starfield.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Signal from './components/Signal.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import DSA from './components/DSA.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';

export default function App() {
  React.useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <>
      <CustomCursor />
      <div className="bg-grid"></div>
      <Starfield />
      <div className="aurora"></div>
      <div className="shooting-star"></div>
      <div className="shooting-star"></div>
      <div className="shooting-star"></div>
      <div className="noise"></div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Signal />
        <Skills />
        <Projects />
        <DSA />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
