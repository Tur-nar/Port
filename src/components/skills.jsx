import Reveal from './reveal'

const capabilities = [
  {
    number: '01',
    icon: 'bx-mobile-alt',
    title: 'Mobile Development — Exploring',
    description: 'Currently extending my product engineering experience into cross-platform mobile development and native-feeling interfaces.',
    tags: ['React Native', 'Mobile UI', 'Learning in public'],
  },
  {
    number: '02',
    icon: 'bx-data',
    title: 'Backend Development',
    description: 'Application logic, RESTful services, authentication flows, and durable data layers for modern products.',
    tags: ['Node.js', 'Express', 'PHP', 'Laravel'],
  },
  {
    number: '03',
    icon: 'bx-code-alt',
    title: 'Frontend Development',
    description: 'Fast, accessible web experiences built from reusable components and considered interaction patterns.',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    number: '04',
    icon: 'bx-shape-circle',
    title: 'Product & UI Engineering',
    description: 'Bridging visual direction and implementation so products stay coherent from prototype to production.',
    tags: ['UI systems', 'Figma', 'Accessibility'],
  },
]

const Skills = () => {
  return (
    <section className="content-section expertise-section" id="expertise" aria-labelledby="expertise-title">
      <div className="section-shell">
        <Reveal className="section-heading-row">
          <div>
            <p className="section-kicker">02 / Expertise</p>
            <h2 className="section-title" id="expertise-title">Engineering across the product stack.</h2>
          </div>
          <p className="section-heading-note">A flexible toolkit for taking ideas from early interface decisions to production-ready systems.</p>
        </Reveal>

        <div className="capability-grid">
          {capabilities.map((capability, index) => (
            <Reveal className="capability-card" key={capability.title} delay={index * 0.05}>
              <div className="capability-topline">
                <i className={`bx ${capability.icon}`} aria-hidden="true" />
                <span>{capability.number}</span>
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <div className="capability-tags" aria-label={`${capability.title} technologies`}>
                {capability.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
