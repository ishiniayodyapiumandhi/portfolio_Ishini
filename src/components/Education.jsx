import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const education = [
  {
    program: 'BSc in Computer Science',
    institution: 'University of Colombo School of Computing',
    detail: 'Undergraduate studies',
    period: '2024 – 2027',
  },
  {
    program: 'Comprehensive Master Java Developer (CMJD)',
    institution: 'Institute of Java and Software Engineering (IJSE)',
    detail: 'Professional programme',
    period: '2022 – 2023',
  },
]

function Education() {
  return (
    <section className="section section-muted" id="education" aria-labelledby="education-title">
      <div className="container education-layout">
        <Reveal>
          <SectionHeading
            id="education-title"
            eyebrow="Learning journey"
            title="Education"
            description="Building a foundation in computer science and software development."
          />
        </Reveal>
        <div className="timeline">
          {education.map(({ program, institution, detail, period }, index) => (
            <Reveal className="timeline-item" key={program} delay={index * 0.08}>
              <span className="timeline-marker"><GraduationCap size={17} /></span>
              <div className="timeline-card">
                <span className="timeline-label">{detail} · {period}</span>
                <h3>{program}</h3>
                <p>{institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
