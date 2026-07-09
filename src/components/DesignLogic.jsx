const logicTags = ['Research', 'Interaction', 'Visual System', 'Motion'];

const methodCards = [
  {
    number: '01',
    title: 'Research & Insight',
    tag: 'Structure',
    copy: 'Define user needs, product context and the invisible logic behind every interface.'
  },
  {
    number: '02',
    title: 'Interface System',
    tag: 'Design',
    copy: 'Build scalable visual rules, components and responsive patterns for digital products.'
  },
  {
    number: '03',
    title: 'Prototype & Motion',
    tag: 'Motion',
    copy: 'Transform static decisions into tactile flows, micro-interactions and product rhythm.'
  }
];

function DesignLogic() {
  return (
    <section className="design-logic section-frame" id="logic">
      <div className="section-heading reveal-on-scroll">
        <p className="eyebrow">Design Logic</p>
        <h2>How I shape digital experiences</h2>
        <p>From research and structure to interaction and visual systems.</p>
      </div>

      <div className="logic-layout">
        <div className="logic-tags reveal-on-scroll" aria-label="Design capability tags">
          {logicTags.map((tag) => (
            <button className="logic-tag" type="button" key={tag}>
              {tag}
            </button>
          ))}
        </div>

        <div className="method-stack">
          {methodCards.map((card) => (
            <article className="method-card reveal-on-scroll" key={card.number}>
              <div className="method-card__meta">
                <span>{card.number}</span>
                <small>{card.tag}</small>
              </div>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DesignLogic;
