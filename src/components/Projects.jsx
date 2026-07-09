const projects = [
  {
    number: '01',
    name: 'AI Dashboard',
    type: 'AI Product / Dashboard',
    copy: 'A decision layer for complex data, designed with calm hierarchy and precise signals.',
    tone: 'dark large'
  },
  {
    number: '02',
    name: 'Mobile App Design',
    type: 'Consumer App / UX',
    copy: 'A mobile experience with gentle onboarding, clear navigation and motion feedback.',
    tone: 'light'
  },
  {
    number: '03',
    name: 'SaaS Design System',
    type: 'System / Components',
    copy: 'A scalable UI foundation for teams shipping dense product workflows.',
    tone: 'cyan tall'
  },
  {
    number: '04',
    name: 'Brand Website',
    type: 'Website / Visual',
    copy: 'A premium web presence balancing storytelling, conversion and elegant spacing.',
    tone: 'glass'
  },
  {
    number: '05',
    name: 'Motion Prototype',
    type: 'Prototype / Motion',
    copy: 'Interactive product flows that make transitions feel intentional and alive.',
    tone: 'light offset'
  },
  {
    number: '06',
    name: 'E-commerce UI',
    type: 'Commerce / Interface',
    copy: 'A refined shopping interface built around comparison, trust and purchase clarity.',
    tone: 'dark'
  }
];

function Projects() {
  return (
    <section className="projects section-frame" id="projects">
      <div className="section-heading section-heading--wide reveal-on-scroll">
        <p className="eyebrow">Selected Projects</p>
        <h2>Selected works</h2>
        <p>Interfaces, systems and motion crafted for modern digital products.</p>
      </div>

      <div className="project-mosaic">
        {projects.map((project) => (
          <article className={`project-card project-card--${project.tone} reveal-on-scroll`} key={project.number}>
            <div className="project-card__top">
              <span>{project.number}</span>
              <small>{project.type}</small>
            </div>
            <div className="project-card__visual" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <h3>{project.name}</h3>
              <p>{project.copy}</p>
            </div>
            <span className="view-case">View case →</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
