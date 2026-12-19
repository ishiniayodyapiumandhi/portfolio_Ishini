import { ArrowUpRight, HeartHandshake } from 'lucide-react'
import experience from '../data/experience.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Experience() {
  return (
    <section className="section section-experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="Beyond the classroom"
            title="Volunteering"
            description="Learning to contribute, communicate and make space for others."
          />
        </Reveal>
        <div className="experience-grid">
          {experience.map(({ organization, role, kind, period }, index) => (
            <Reveal key={`${organization}-${role}`} className="experience-card" delay={(index % 4) * 0.05}>
              <div className="experience-card-top">
                <span className="experience-icon"><HeartHandshake size={17} /></span>
                <span className="experience-kind">{kind}</span>
              </div>
              <h3>{organization}</h3>
              <p>{role}</p>
              {period && <span className="experience-period">{period}</span>}
              <ArrowUpRight className="experience-arrow" size={16} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
