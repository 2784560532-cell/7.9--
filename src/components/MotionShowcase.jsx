const mockups = [
  {
    title: 'Flow',
    meta: 'Transition Map',
    variant: 'left'
  },
  {
    title: 'Pulse',
    meta: 'AI Assistant',
    variant: 'center'
  },
  {
    title: 'Signal',
    meta: 'Product Data',
    variant: 'right'
  }
];

function PhoneMockup({ title, meta, variant }) {
  return (
    <article className={`phone-mockup phone-mockup--${variant} reveal-on-scroll`}>
      <div className="phone-mockup__screen">
        <div className="phone-mockup__header">
          <span>{title}</span>
          <i />
        </div>
        <div className="chart-card">
          <span />
          <span />
          <span />
        </div>
        <div className="mini-ui-list">
          <i />
          <i />
          <i />
        </div>
        <div className="phone-mockup__bottom">
          <strong>{meta}</strong>
          <small>Live prototype</small>
        </div>
      </div>
    </article>
  );
}

function MotionShowcase() {
  return (
    <section className="motion section-frame" id="motion">
      <div className="motion__copy reveal-on-scroll">
        <p className="eyebrow">Motion Showcase</p>
        <h2>Interfaces in motion</h2>
        <p>
          Micro-interactions, transitions and prototypes that make products feel alive.
        </p>
        <a className="btn btn--primary" href="#contact">
          Open Demo <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="mockup-stage" aria-label="Motion interface mockups">
        {mockups.map((mockup) => (
          <PhoneMockup key={mockup.title} {...mockup} />
        ))}
      </div>
    </section>
  );
}

export default MotionShowcase;
