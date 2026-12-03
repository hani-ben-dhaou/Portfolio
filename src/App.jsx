import { useCallback, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectGrid from './components/ProjectGrid'
import AboutLabs from './components/AboutLabs'
import CourseBand from './components/CourseBand'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import { projects } from './data/projects'

function App() {
  const [activeId, setActiveId] = useState(null)
  const activeProject = projects.find((project) => project.id === activeId) ?? null

  const openProject = useCallback((id) => setActiveId(id), [])
  const closeProject = useCallback(() => setActiveId(null), [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <ProjectGrid projects={projects} onOpen={openProject} />
        <AboutLabs />
        <CourseBand />
      </main>

      <Footer />

      <ProjectModal project={activeProject} onClose={closeProject} />
    </>
  )
}

export default App
