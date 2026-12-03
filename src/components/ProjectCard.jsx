import { ArrowUpRight, PlusIcon } from './Icons'

function ProjectCard({ project, onOpen }) {
  return (
    <article className="card" id={`project-${project.id}`}>
      <div className="card__body">
        <div className="card__meta">
          <span className="card__num" aria-hidden="true">
            {project.index}
          </span>
          <span className="card__lab">
            {project.lab} · {project.detail}
          </span>
          <span className="card__cue" aria-hidden="true">
            <PlusIcon />
          </span>
        </div>

        <h3 className="card__title">
          <button
            type="button"
            className="card__open"
            onClick={() => onOpen(project.id)}
            aria-label={`Read more about ${project.title}`}
          >
            {project.title}
          </button>
        </h3>

        <p className="card__desc">{project.description}</p>

        <ul className="card__stack" aria-label={`${project.title} stack`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="card__actions">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} source code on GitHub`}
        >
          GitHub
          <ArrowUpRight />
        </a>
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} live demo on Vercel`}
        >
          Live demo
          <ArrowUpRight />
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
