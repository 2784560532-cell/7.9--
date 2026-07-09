const stats = [
  '12+ Selected Projects',
  'UI / AI / Motion',
  'Available for freelance'
];

function Hero() {
  return (
    <section className="hero section-frame" id="top">
      <div className="hero__content">
        <p className="eyebrow">UI Designer / Product Designer / Motion</p>
        <h1 className="hero__title">
          <span>Designing</span>
          <span>
            <em>interfaces</em> that feel
          </span>
          <span>
            <em>intelligent.</em>
          </span>
        </h1>
        <p className="hero__copy">
          I shape UI, AI and motion-driven digital products by turning complex systems into
          clear, elegant and interactive experiences.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View Projects <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Abstract AI interface preview">
        <div className="orb orb--main" />
        <div className="orb orb--small" />
        <div className="glass-panel glass-panel--top">
          <span className="panel-label">Live System</span>
          <strong>AI Interface Layer</strong>
          <div className="panel-lines">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="glass-panel glass-panel--bottom">
          <span className="panel-label">Design Signal</span>
          <strong>Clarity 96%</strong>
          <div className="signal-bars">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="floating-stats">
          {stats.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
