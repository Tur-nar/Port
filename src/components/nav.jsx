import { useEffect } from 'react'
import PropTypes from 'prop-types'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const resumeUrl = 'https://drive.google.com/file/d/1T5DzQ8VRBQSADJ3BoWBwTaFb6H20GvYW/view?usp=sharing'

const Nav = ({ theme, setTheme, openNav, setOpenNav }) => {
  useEffect(() => {
    const closeWithEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenNav(false)
      }
    }

    window.addEventListener('keydown', closeWithEscape)
    return () => window.removeEventListener('keydown', closeWithEscape)
  }, [setOpenNav])

  const closeMenu = () => setOpenNav(false)
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <header className="site-header">
      <div className="nav-wrap section-shell">
        <a className="brand-mark" href="#home" aria-label="Timmy Turner — home" onClick={closeMenu}>
          <span>TT</span>
          <span className="brand-pulse" aria-hidden="true" />
        </a>

        <nav className={`site-nav ${openNav ? 'is-open' : ''}`} aria-label="Primary navigation">
          <ul id="primary-navigation">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>{item.label}</a>
              </li>
            ))}
          </ul>

          <a
            className="nav-resume"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Resume
            <i className="bx bx-up-arrow-alt" aria-hidden="true" />
          </a>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <i className={`bx ${theme === 'dark' ? 'bx-sun' : 'bx-moon'}`} aria-hidden="true" />
          </button>

          <button
            className={`menu-toggle ${openNav ? 'is-open' : ''}`}
            type="button"
            aria-expanded={openNav}
            aria-controls="primary-navigation"
            aria-label={openNav ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpenNav(!openNav)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {openNav && <button className="nav-scrim" type="button" aria-label="Close navigation" onClick={closeMenu} />}
    </header>
  )
}

Nav.propTypes = {
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  setTheme: PropTypes.func.isRequired,
  openNav: PropTypes.bool.isRequired,
  setOpenNav: PropTypes.func.isRequired,
}

export default Nav
