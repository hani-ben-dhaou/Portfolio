import { useEffect, useState } from 'react'

function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="top" className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="shell site-header__inner">
        <a className="brand" href="#top" aria-label="Hani Ben Dhaou — back to top">
          <span className="brand__mark" aria-hidden="true">
            HB
          </span>
          <span className="brand__text">
            <strong>Hani Ben Dhaou</strong>
            <span>React labs</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#approach">Approach</a>
          <a href="#course">Course</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
