import { Container, Button } from 'react-bootstrap'
import profile from '../assets/profile.jpeg'
import { profil } from '../data/profil'
import { prosjekter } from '../data/prosjekter'

function Hero() {
    return (
        <section id="hero">
            <Container className="hero-content">
                <img src={profile} alt="Portrett av Helene" className="hero-img rounded-circle mb-4" width={180} height={180} />
                <h1>{profil.navn}</h1>
                <p className="hero-subtitle">Fullstackutvikler med hjerte for gode brukeropplevelser</p>
                <p className="hero-tagline">
                    Jeg studerer anvendt datateknologi ved OsloMet og jobber med hele stacken,
                    men trives best der kode møter brukere. Ferdig utdannet våren 2027.
                </p>
                <div className="hero-buttons">
                    {prosjekter.length > 0 ? (
                        <Button href="#projects" variant="primary" size="lg">Se prosjektene mine</Button>
                    ) : (
                        <Button href="#contact" variant="primary" size="lg">Ta kontakt</Button>
                    )}
                    {profil.cv && (
                        <Button href={`${import.meta.env.BASE_URL}${profil.cv}`} variant="outline-primary" size="lg">
                            Last ned CV <span className="visually-hidden">(PDF)</span>
                        </Button>
                    )}
                </div>
            </Container>
        </section>
    )
}

export default Hero
