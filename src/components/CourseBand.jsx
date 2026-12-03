function CourseBand() {
  return (
    <section className="course" id="course" aria-labelledby="course-title">
      <div className="shell course__grid">
        <div>
          <p className="eyebrow">The course</p>
          <h2 id="course-title">
            React — TP
            <br />
            <em>Technologie Avancée</em>
          </h2>
          <p>
            Institut Supérieur d'Informatique et de Mathématiques de Gabès. Software engineering,
            FIGL 3 — seven labs, eight applications, all deployed.
          </p>
        </div>

        <dl className="course__facts">
          <div className="course__fact">
            <dt>Labs completed</dt>
            <dd>07</dd>
          </div>
          <div className="course__fact">
            <dt>Applications shipped</dt>
            <dd>08</dd>
          </div>
          <div className="course__fact">
            <dt>Live deployments</dt>
            <dd>08</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default CourseBand
