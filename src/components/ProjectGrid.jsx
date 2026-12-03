import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

function ProjectGrid({ projects, onOpen }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="projects-title">
              Eight applications,
              <br />
              built <em>lab by lab</em>.
            </h2>
          </div>
          <p className="section-head__note">
            Source code and a live deployment for every project. Select a card for the short story
            behind it.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 70}>
              <ProjectCard project={project} onOpen={onOpen} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectGrid
