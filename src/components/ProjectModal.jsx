import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, CloseIcon } from './Icons'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    returnFocusRef.current = document.activeElement
    const { overflow, paddingRight } = document.body.style
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const nodes = dialogRef.current?.querySelectorAll(FOCUSABLE)
      if (!nodes || nodes.length === 0) return

      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      returnFocusRef.current?.focus?.()
    }
  }, [project, onClose])

  if (!project) return null

  return createPortal(
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-desc"
        ref={dialogRef}
      >
        <div className="modal__top">
          <span className="modal__lab">
            {project.lab} · {project.detail}
          </span>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="Close project details"
            ref={closeRef}
          >
            <CloseIcon />
          </button>
        </div>

        <h2 className="modal__title" id="project-modal-title">
          {project.title}
        </h2>
        <p className="modal__desc" id="project-modal-desc">
          {project.description}
        </p>

        <p className="modal__label">Built with</p>
        <ul className="modal__stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="modal__actions">
          <a className="btn" href={project.demo} target="_blank" rel="noreferrer">
            Live demo
            <ArrowUpRight />
          </a>
          <a className="btn btn--ghost" href={project.github} target="_blank" rel="noreferrer">
            View on GitHub
            <ArrowUpRight />
          </a>
        </div>

        <p className="modal__note">Deployed on Vercel · Source on GitHub</p>
      </div>
    </div>,
    document.body,
  )
}

export default ProjectModal
