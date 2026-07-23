import projects from '../data/projects'
import PropTypes from 'prop-types'
import Reveal from './reveal'

const ProjectPlaceholder = ({ variant, title }) => {
  if (variant === 'tasks') {
    return (
      <div className="project-placeholder placeholder-tasks" role="img" aria-label={`Temporary interface preview for ${title}`}>
        <div className="preview-sidebar"><span /><span /><span /><span /></div>
        <div className="task-board">
          <div className="preview-bar"><span /><span /></div>
          <div className="task-columns">
            {[0, 1, 2].map((column) => (
              <div className="task-column" key={column}>
                <span className="task-column-label" />
                <span className="task-card" />
                <span className="task-card short" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'notes') {
    return (
      <div className="project-placeholder placeholder-notes" role="img" aria-label={`Temporary interface preview for ${title}`}>
        <span className="note-orb note-orb-one" />
        <span className="note-orb note-orb-two" />
        <div className="note-window">
          <div className="note-toolbar"><span /><span /><span /></div>
          <div className="note-content">
            <span className="note-title" />
            <span /><span /><span /><span className="note-short" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-placeholder placeholder-space" role="img" aria-label={`Temporary interface preview for ${title}`}>
      <div className="space-grid" />
      <div className="space-planet"><span /></div>
      <div className="space-panel space-panel-one"><span /><span /></div>
      <div className="space-panel space-panel-two"><span /><span /></div>
      <span className="space-label">MSS / 03</span>
    </div>
  )
}

ProjectPlaceholder.propTypes = {
  variant: PropTypes.oneOf(['tasks', 'notes', 'space']).isRequired,
  title: PropTypes.string.isRequired,
}

const ProjectCard = ({ project, index }) => {
  const hasLinks = project.liveUrl || project.sourceUrl

  return (
    <Reveal as="article" className="project-card" delay={(index % 2) * 0.06}>
      <div className="project-media">
        {project.image ? (
          <img src={project.image} alt={`${project.title} project preview`} loading="lazy" />
        ) : (
          <ProjectPlaceholder variant={project.placeholderVariant} title={project.title} />
        )}
        <div className="project-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
      </div>

      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>

        {project.technologies.length > 0 && (
          <ul className="project-technologies" aria-label={`${project.title} technologies`}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}

        {hasLinks && (
          <div className="project-links">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live project <i className="bx bx-up-arrow-alt" aria-hidden="true" />
              </a>
            )}
            {project.sourceUrl && (
              <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                Source code <i className="bx bxl-github" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    image: PropTypes.string,
    placeholderVariant: PropTypes.oneOf(['tasks', 'notes', 'space']),
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    liveUrl: PropTypes.string,
    sourceUrl: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
}

const Projects = () => {
  return (
    <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-shell">
        <Reveal className="section-heading-row project-heading">
          <div>
            <p className="section-kicker">03 / Selected work</p>
            <h2 className="section-title" id="projects-title">Projects built with purpose.</h2>
          </div>
          <p className="section-heading-note">A selection spanning product systems, mobile-minded experiences, machine learning, and client-facing websites.</p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
