import { ArrowUpRight, ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-name" href="#home">Ishini Ayodya<span>.</span></a>
        <p>© {new Date().getFullYear()} Ishini Ayodya Piumandhi</p>
        <div className="footer-links">
          <a href="https://github.com/ishiniayodyapiumandhi/" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
          <a href="https://www.linkedin.com/in/ishini-a-238597273/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a className="back-top" href="#home">Back to top <ArrowUp size={13} /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
