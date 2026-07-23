import Reveal from './reveal'

const contactLinks = [
  {
    label: 'GitHub',
    detail: '@DawnTurn',
    href: 'https://github.com/DawnTurn',
    icon: 'bxl-github',
  },
  {
    label: 'LinkedIn',
    detail: 'Let\'s connect',
    href: 'https://www.linkedin.com/in/adebowale-ademuyiwa-505b56323/',
    icon: 'bxl-linkedin',
  },
  {
    label: 'Email',
    detail: 'Start a conversation',
    href: 'mailto:adebowaleademuyiwa12@gmail.com',
    icon: 'bx-envelope',
  },
]

const Contact = () => {
  return (
    <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-shell">
        <Reveal className="contact-panel">
          <div className="contact-copy">
            <p className="section-kicker">04 / Contact</p>
            <h2 id="contact-title">Have an ambitious product in mind?</h2>
            <p>I&apos;m always interested in thoughtful engineering work, strong product teams, and ideas worth bringing to life.</p>
            <a className="button button-primary" href="mailto:adebowaleademuyiwa12@gmail.com">
              Let&apos;s talk
              <i className="bx bx-right-arrow-alt" aria-hidden="true" />
            </a>
          </div>

          <div className="contact-links">
            {contactLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <i className={`bx ${link.icon}`} aria-hidden="true" />
                <span>
                  <strong>{link.label}</strong>
                  <small>{link.detail}</small>
                </span>
                <i className="bx bx-up-arrow-alt contact-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>

          <span className="contact-glow" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
