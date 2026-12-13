import NavBar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useFadeIn } from './hooks/useFadeIn'
import './App.css'

function App() {
    useFadeIn()

    return (
        <>
            <NavBar />
            <main id="main" tabIndex={-1}>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default App
