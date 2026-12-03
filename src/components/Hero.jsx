import { labs } from '../data/projects'
import { ArrowDown } from './Icons'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">React · Course portfolio</p>

          <h1 id="hero-title">
            Hani
            <em>Ben Dhaou</em>
          </h1>

          <p className="hero__role">Software engineering student · ISIMG, FIGL 3</p>

          <p className="hero__lede">
            Seven labs, eight small applications, one continuous exercise in React. This is the
            collection of mini projects I built for the React course — each pushed to GitHub,
            deployed on Vercel and collected here.
          </p>

          <div className="hero__actions">
            <a className="btn" href="#projects">
              Browse the labs
              <ArrowDown />
            </a>
            <span className="hero__hint">Every project is live on Vercel.</span>
          </div>

          <dl className="hero__stats">
            <div className="stat">
              <dt className="stat__label">Labs</dt>
              <dd className="stat__value">07</dd>
            </div>
            <div className="stat">
              <dt className="stat__label">Applications</dt>
              <dd className="stat__value">08</dd>
            </div>
            <div className="stat">
              <dt className="stat__label">React version</dt>
              <dd className="stat__value">19</dd>
            </div>
          </dl>
        </div>

        <aside className="lab-index" aria-labelledby="lab-index-title">
          <div className="lab-index__head">
            <h2 id="lab-index-title">The seven labs</h2>
            <span>Course index</span>
          </div>

          <ol>
            {labs.map((lab) => (
              <li className="lab-index__row" key={lab.number}>
                <span className="lab-index__num" aria-hidden="true">
                  {lab.number}
                </span>
                <span>
                  <span className="lab-index__topic">{lab.topic}</span>
                  <span className="lab-index__apps">{lab.apps}</span>
                </span>
              </li>
            ))}
          </ol>

          <p className="lab-index__note">
            Lab 1 produced three separate apps; labs 4 and 5 share one.
          </p>
        </aside>
      </div>
    </section>
  )
}

export default Hero
