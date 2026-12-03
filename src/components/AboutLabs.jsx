const stages = [
  {
    number: '01',
    title: 'Components & composition',
    lab: 'Labs 1–2',
    body:
      'The first labs break pages into header, content and footer components, then rebuild two landing pages with the React-Bootstrap grid. Composition and props do the work before any state appears.',
  },
  {
    number: '02',
    title: 'State & hooks',
    lab: 'Labs 3–5',
    body:
      'A menu filters by category and remembers which dishes are liked; a travel catalogue adds live search, a rating filter and a modal form. Controlled inputs and state lifted to the parent keep every view in sync.',
  },
  {
    number: '03',
    title: 'Routing, store & data',
    lab: 'Labs 5–7',
    body:
      'React Router turns the travel app into real pages with URL parameters, Redux Toolkit takes over a full CRUD collection, and Axios brings remote data with loading, error and empty states.',
  },
]

function AboutLabs() {
  return (
    <section className="section" id="approach" aria-labelledby="approach-title">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Approach</p>
            <h2 id="approach-title">
              What each stage
              <br />
              <em>added.</em>
            </h2>
          </div>
          <p className="section-head__note">
            Each lab introduces one new React idea and carries it into the next project, so the
            portfolio reads as a single progression rather than eight exercises.
          </p>
        </div>

        <div className="about-grid">
          {stages.map((stage) => (
            <article className="about-item" key={stage.number}>
              <p className="about-item__meta">
                <span>{stage.number}</span>
                <span>{stage.lab}</span>
              </p>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutLabs
