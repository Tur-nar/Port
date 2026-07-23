import Reveal from './reveal'

const technologies = [
  { name: 'React Native', icon: 'bxl-react' },
  { name: 'React', icon: 'bxl-react' },
  { name: 'Next.js', icon: 'bxl-react' },
  { name: 'Redux', icon: 'bxl-redux' },
  { name: 'JavaScript', icon: 'bxl-javascript' },
  { name: 'TypeScript', icon: 'bxl-typescript' },
  { name: 'HTML5', icon: 'bxl-html5' },
  { name: 'CSS3', icon: 'bxl-css3' },
  { name: 'Tailwind CSS', icon: 'bxl-tailwind-css' },
  { name: 'Bootstrap', icon: 'bxl-bootstrap' },
  { name: 'Sass', icon: 'bxl-sass' },
  { name: 'GSAP', icon: 'bx-move' },
  { name: 'Node.js', icon: 'bxl-nodejs' },
  { name: 'Express', icon: 'bx-server' },
  { name: 'PHP', icon: 'bxl-php' },
  { name: 'Laravel', icon: 'bx-cube' },
  { name: 'MySQL', icon: 'bx-data' },
  { name: 'PostgreSQL', icon: 'bxl-postgresql' },
  { name: 'MongoDB', icon: 'bxl-mongodb' },
  { name: 'Python', icon: 'bxl-python' },
  { name: 'Flask', icon: 'bxl-flask' },
  { name: 'Git', icon: 'bxl-git' },
  { name: 'GitHub', icon: 'bxl-github' },
  { name: 'Figma', icon: 'bxl-figma' },
]

const Technologies = () => {
  return (
    <section className="technology-strip" aria-labelledby="technology-title">
      <div className="section-shell">
        <Reveal className="technology-heading">
          <p className="section-kicker">Current toolkit</p>
          <h2 id="technology-title">Technologies I use to ship.</h2>
        </Reveal>

        <div className="technology-grid">
          {technologies.map((technology, index) => (
            <Reveal className="technology-item" key={technology.name} delay={index * 0.025}>
              <i className={`bx ${technology.icon}`} aria-hidden="true" />
              <span>{technology.name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Technologies
