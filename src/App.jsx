import { useEffect } from 'react';
import Hero from './components/Hero.jsx';
import DesignLogic from './components/DesignLogic.jsx';
import Projects from './components/Projects.jsx';
import MotionShowcase from './components/MotionShowcase.jsx';
import ContactFooter from './components/ContactFooter.jsx';

function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal-on-scroll');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="portfolio-shell">
      <Hero />
      <DesignLogic />
      <Projects />
      <MotionShowcase />
      <ContactFooter />
    </main>
  );
}

export default App;
