import { Container, Button } from 'react-bootstrap'
import profile from '../assets/profile.jpeg'

function Hero() {
    return (
        <section id="hero">
            <Container className="hero-content">
                <img src={profile} alt="Helene Johansen Holen" className="hero-img rounded-circle mb-4" />
                <h1>Helene Johansen Holen</h1>
                <p className="hero-subtitle">Student i anvendt datateknologi ved OsloMet</p>
                <p className="hero-tagline">Jeg lager responsive nettsider med React og TypeScript og har interesse for webutvikling og teknologi.</p>
                <p className="hero-description">Jeg ønsker fast stilling etter at jeg er ferdig utdannet våren 2027.</p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                    <Button href="#projects" variant="primary" size="lg">Se prosjektene mine</Button>
                    <Button href={`${import.meta.env.BASE_URL}cv.pdf`} variant="outline-primary" size="lg" >Last ned CV</Button>
                </div>
            </Container>
        </section>
    )
}

export default Hero