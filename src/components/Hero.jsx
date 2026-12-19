import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, GitBranch, Link2, MapPin, Sparkles, UserRound } from 'lucide-react'
import profileImage from '../assets/ishini-profile.webp'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/ishiniayodyapiumandhi/',
    icon: GitBranch,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ishini-a-238597273/',
    icon: Link2,
  },
]

function Hero() {
  const reduceMotion = useReducedMotion()
  const enter = (delay = 0) => reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div className="availability" {...enter(0.05)}>
            <span className="availability-dot" />
            <span>Computer Science Undergraduate</span>
          </motion.div>
          <motion.p className="hero-greeting" {...enter(0.12)}>Hi, I&apos;m</motion.p>
          <motion.h1 id="hero-title" {...enter(0.2)}>
            Ishini Ayodya<span className="accent"></span>
          </motion.h1>
          <motion.p className="hero-role" {...enter(0.28)}>
            Aspiring Software Engineer
            <span className="hero-role-divider" aria-hidden="true">/</span>
            Exploring full-stack development
          </motion.p>
          <motion.p className="hero-intro" {...enter(0.36)}>
            I&apos;m passionate about building practical software solutions, developing
            modern web applications and continuously exploring new technologies.
          </motion.p>
          <motion.div className="hero-actions" {...enter(0.44)}>
            <a className="button button-primary" href="#projects">
              View my projects <ArrowDownRight size={17} />
            </a>
            <a className="button button-outline" href="#contact">
              Contact me <ArrowUpRight size={16} />
            </a>
            <a
              className="button button-outline button-resume"
              href="/Ishini_Ayodya_Software_Engineering_CV.pdf"
              download="Ishini_Ayodya_Software_Engineering_CV.pdf"
            >
              Download CV <Download size={16} />
            </a>
          </motion.div>
          <motion.div className="hero-bottom" {...enter(0.52)}>
            <div className="hero-socials" aria-label="Social profiles">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  className="social-link"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit my ${label} profile (opens in a new tab)`}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </a>
              ))}
            </div>
            <div className="hero-location"><MapPin size={15} /> University of Colombo School of Computing</div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art-wrap"
          {...(reduceMotion ? {} : {
            initial: { opacity: 0, scale: 0.96 },
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] },
          })}
        >
          <div
            className={`hero-art${profileImage ? ' has-profile-image' : ''}`}
            aria-label={profileImage ? 'Portrait of Ishini Ayodya' : 'Illustrated portrait placeholder for Ishini Ayodya'}
            role="img"
          >
            {profileImage ? (
              <div className="portrait-artwork portrait-artwork--photo">
                <span className="portrait-orbit portrait-orbit-one" />
                <span className="portrait-orbit portrait-orbit-two" />
                <div className="portrait-photo-circle">
                  <img className="hero-profile-image" src={profileImage} alt="" />
                </div>
              </div>
            ) : (
              <div className="portrait-placeholder">
                <div className="portrait-artwork">
                  <span className="portrait-orbit portrait-orbit-one" />
                  <span className="portrait-orbit portrait-orbit-two" />
                  <div className="portrait-emblem"><UserRound size={94} strokeWidth={1.05} /></div>
                </div>
                <div className="hero-image-note">
                  <span className="note-icon"><Sparkles size={17} /></span>
                  <span><strong>Add a profile photo</strong><small>Replace this placeholder when ready</small></span>
                </div>
              </div>
            )}
            <div className="floating-tag floating-tag-code"><span className="tag-dot" /> UCSC · Computer Science</div>
            <div className="floating-tag floating-tag-role">software · web · ideas</div>
            <span className="art-corner art-corner-top" aria-hidden="true" />
            <span className="art-corner art-corner-bottom" aria-hidden="true" />
          </div>
          <span className="art-caption"><span className="caption-line" /> A little about me</span>
        </motion.div>
      </div>
      <div className="hero-index" aria-hidden="true">01 / 07</div>
    </section>
  )
}

export default Hero
