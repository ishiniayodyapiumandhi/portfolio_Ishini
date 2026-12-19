import { ArrowDownRight, ArrowUpRight, GitBranch, Link2, Mail } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const email = 'ishiniayodya9@gmail.com'

function Contact() {
  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-panel">
          <div className="contact-copy">
            <SectionHeading
              id="contact-title"
              eyebrow="Have a project in mind?"
              title="Let’s make something meaningful."
              description="I’m always open to connecting, learning about new opportunities, or talking through an interesting idea."
            />
            <a className="button button-primary contact-email" href={`mailto:${email}`}>
              <Mail size={17} /> {email} <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="contact-aside">
            <span className="contact-aside-number">LET&apos;S TALK <ArrowDownRight size={15} /></span>
            <p>Good things start with a conversation.</p>
            <div className="contact-socials">
              <a href="https://www.linkedin.com/in/ishini-a-238597273/" target="_blank" rel="noopener noreferrer">
                <Link2 size={16} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href="https://github.com/ishiniayodyapiumandhi/" target="_blank" rel="noopener noreferrer">
                <GitBranch size={16} /> GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <span className="contact-glow" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
