import { ArrowUp } from './Icons'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="closing">
          <div>
            <p className="eyebrow">Thanks for scrolling</p>
            <p className="closing__name">
              Hani
              <em>Ben Dhaou</em>
            </p>
          </div>

          <a className="to-top" href="#top">
            Back to top
            <ArrowUp />
          </a>
        </div>

        <div className="site-footer__bar">
          <span>© 2026 Hani Ben Dhaou</span>
          <span>React · TP Technologie Avancée</span>
          <span>Built with React 19 &amp; Vite</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
