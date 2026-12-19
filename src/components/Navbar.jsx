import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Volunteering', '#experience'],
  ['Contact', '#contact'],
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Ishini Ayodya, home">
          Ishini Ayodya
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <a className="nav-home" href="#home" onClick={closeMenu}>Home</a>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a
            className="nav-resume"
            href="/Ishini_Ayodya_Software_Engineering_CV.pdf"
            download="Ishini_Ayodya_Software_Engineering_CV.pdf"
            onClick={closeMenu}
          >
            Resume <Download size={14} />
          </a>
        </nav>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            type="button"
            className="nav-backdrop"
            aria-label="Dismiss navigation overlay"
            onClick={closeMenu}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
