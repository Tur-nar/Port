import { useEffect, useState } from 'react'
import Nav from './components/nav'
import Hero from './components/hero'
import About from './components/about'
import Skills from './components/skills'
import Technologies from './components/technologies'
import Projects from './components/projects'
import Contact from './components/contact'
import Footer from './components/footer'

const getInitialTheme = () => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const App = () => {
    const [theme, setTheme] = useState(getInitialTheme)
    const [openNav, setOpenNav] = useState(false)

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        document.documentElement.style.colorScheme = theme
        window.localStorage.setItem('portfolio-theme', theme)
    }, [theme])

    return (
        <div className="site-shell">
            <a className="skip-link" href="#main-content">Skip to content</a>

            <Nav
                theme={theme}
                setTheme={setTheme}
                openNav={openNav}
                setOpenNav={setOpenNav}
            />

            <main id="main-content">
                <Hero />
                <About />
                <Skills />
                <Technologies />
                <Projects />
                <Contact />
            </main>

            <Footer />
        </div>
    )
}

export default App
