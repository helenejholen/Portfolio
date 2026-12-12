import NavBar from './components/NavBar'
import Hero from './components/Hero'
import './App.css'

function App() {
    return (
        <>
            <NavBar />
            <main>
                <Hero />
                {/* About, Skills, Projects, Hobbies, Contact */}
            </main>
        </>
    )
}

export default App