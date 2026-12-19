import { ArrowUpRight } from 'lucide-react'
import skills from '../data/skills.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Skills() {
  return (
    <section className="section section-muted" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Tools of the trade"
            title="Skills & technologies"
            description="A growing toolkit for building useful, reliable software."
          />
        </Reveal>
        <div className="skills-grid">
          {skills.map(({ category, number, items }, index) => (
            <Reveal key={category} className={`skill-card${index === skills.length - 1 ? ' skill-card-wide' : ''}`} delay={index * 0.05}>
              <div className="skill-card-top">
                <span className="skill-number">{number}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
              <h3>{category}</h3>
              <div className="skill-tags">
                {items.map((item) => <span className="skill-tag" key={item}>{item}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
