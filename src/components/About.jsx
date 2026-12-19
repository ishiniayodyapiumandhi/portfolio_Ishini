import { ArrowUpRight, Code2, Lightbulb, UsersRound } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const highlights = [
  { icon: Code2, title: 'Build with purpose', text: 'Thoughtful software that solves practical problems.' },
  { icon: Lightbulb, title: 'Keep exploring', text: 'Curious about new tools, ideas and better ways to build.' },
  { icon: UsersRound, title: 'Grow together', text: 'Learning through collaboration, feedback and shared effort.' },
]

function About() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="about-title" eyebrow="A bit about me" title="Curious by nature. Builder by choice." />
        </Reveal>
        <div className="about-layout">
          <Reveal className="about-copy">
            <p className="lead-copy">
              I&apos;m a Computer Science undergraduate at the University of Colombo School
              of Computing, interested in software engineering and full-stack development.
            </p>
            <p>
              I enjoy breaking down problems and turning ideas into practical applications.
              Along the way, I&apos;m exploring modern technologies, learning from teammates,
              and looking for ways to make my work a little better each time.
            </p>
            <a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a>
          </Reveal>
          <div className="about-highlights">
            {highlights.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} className="about-highlight" delay={index * 0.08}>
                <span className="highlight-icon"><Icon size={18} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <span className="highlight-index">0{index + 1}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
