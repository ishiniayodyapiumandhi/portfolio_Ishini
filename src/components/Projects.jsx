import { ArrowUpRight, GitBranch, Layers, Plus } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import projects from '../data/projects.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function ProjectVisual({ project }) {
  if (project.image) {
    return <img className="project-image" src={project.image} alt={project.imageAlt || `${project.name} screenshot`} loading="lazy" />
  }

  return (
    <div className={`project-visual project-visual--${project.visual}`} aria-label={`${project.name} illustrative preview, not a screenshot`} role="img">
      <div className="preview-window">
        <div className="preview-chrome"><i /><i /><i /><span>{project.name}</span></div>
        <div className="preview-content">
          {project.visual === 'medilink' && (
            <div className="preview-medilink">
              <div className="preview-sidebar"><b>m.</b><span /><span /><span /><span /></div>
              <div className="preview-main"><small>GOOD MORNING</small><strong>Your health, <em>in good hands.</em></strong>              <div className="preview-doctor"><span className="doctor-avatar">DR</span><span><b>Verified practitioner</b><small>Consultation booking</small></span><i /></div><div className="preview-action">Book a consultation <ArrowUpRight size={12} /></div></div>
            </div>
          )}
          {project.visual === 'taskboard' && (
            <div className="preview-board"><div className="preview-board-title"><b>Project board</b><span>•••</span></div><div className="preview-columns">{['To do', 'In progress', 'Done'].map((column, i) => <div key={column}><small>{column}</small>{Array.from({ length: i === 1 ? 2 : 3 }, (_, n) => <div className={`preview-task preview-task-${i}`} key={n}><span /><b /></div>)}</div>)}</div></div>
          )}
          {project.visual === 'swiftlogistics' && (
            <div className="preview-flow">
              <div className="preview-flow-line">
                <span>Source systems</span><ArrowUpRight size={14} /><span>Kafka</span><ArrowUpRight size={14} /><span>Tracking API</span>
              </div>
              <small>REST · SOAP · TCP/IP · WebSockets</small>
            </div>
          )}
          {project.visual === 'smart-home' && (
            <div className="preview-home">
              <div className="preview-home-heading"><b>Home dashboard</b><span>Device monitoring</span></div>
              <div className="preview-home-panels">
                <div><span className="home-device-icon" /><b>Live status</b><small>Connected devices</small></div>
                <div><span className="home-control-icon" /><b>Control panel</b><small>Device controls</small></div>
              </div>
              <small className="preview-home-footer">Realtime data sync</small>
            </div>
          )}
          {project.visual === 'nexus-enroll' && (
            <div className="preview-enrollment">
              <span className="preview-enrollment-label">STUDENT PORTAL</span>
              <b>Course management</b>
              <div><span>Course listing</span><small>Browse</small></div>
              <div><span>Enrollment record</span><small>Manage</small></div>
              <div><span>Academic report</span><small>View</small></div>
            </div>
          )}
          {project.visual === 'bookstore' && (
            <div className="preview-bookstore">
              <b>Book collection</b>
              <div className="preview-book-shelf">
                <span /><span /><span /><span />
              </div>
              <div className="preview-bookstore-labels"><small>Browse titles</small><small>Book details</small><small>Catalogue</small></div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion()

  return (
    <Reveal className="project-card-wrap" delay={index * 0.08}>
      <motion.article
        className="project-card"
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <ProjectVisual project={project} />
        <div className="project-content">
          <div className="project-title-line">
            <div>
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              {project.period && <span className="project-period">{project.period}</span>}
            </div>
            <span className="project-number">0{index + 1}</span>
          </div>
          <p>{project.description}</p>
          <div className="project-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          {(project.repositoryUrl || project.liveUrl) && (
            <div className="project-links">
              {project.repositoryUrl && (
                <a className="project-link project-link-primary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                  <GitBranch size={15} /> Source code <ArrowUpRight size={14} />
                </a>
              )}
              {project.liveUrl && (
                <a className="project-link project-link-secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </Reveal>
  )
}

function Projects() {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow="Selected work"
            title="Projects with a purpose."
            description="A selection of things I’ve been learning and building."
          />
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
          <Reveal className="project-card-wrap project-card-wrap-add">
            <article className="project-add-card">
              <span className="add-icon"><Plus size={19} /></span>
              <span className="add-eyebrow"><Layers size={14} /> MORE IN THE WORKS</span>
              <h3>Room for what&apos;s next.</h3>
              <p>More projects and experiments will find their place here soon.</p>
              <a className="text-link" href="#contact">Ask me what I&apos;m working on <ArrowUpRight size={15} /></a>
              <span className="add-decoration" aria-hidden="true">+</span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Projects
