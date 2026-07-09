const socialLinks = [
  { label: 'Behance', href: 'https://www.behance.net/' },
  { label: 'Dribbble', href: 'https://dribbble.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' }
];

function ContactFooter() {
  return (
    <footer className="contact section-frame" id="contact">
      <div className="contact__inner reveal-on-scroll">
        <span className="status-pill">Available for freelance / full-time opportunities</span>
        <h2>Let’s create thoughtful digital experiences.</h2>
        <p>
          If you are looking for UI design, product experience, AI interfaces, motion
          prototypes or brand website design, feel free to reach out.
        </p>

        <div className="contact-actions">
          <a className="btn btn--primary" href="mailto:hello@example.com">
            Start a project <span aria-hidden="true">→</span>
          </a>
          <a className="email-link" href="mailto:hello@example.com">
            hello@example.com
          </a>
        </div>

        <nav className="social-links" aria-label="Social links">
          {socialLinks.map((link) => (
            <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="site-credit">
        <span>© 2026 UI Designer Portfolio.</span>
        <span>Designed and developed with React.</span>
      </div>
    </footer>
  );
}

export default ContactFooter;
