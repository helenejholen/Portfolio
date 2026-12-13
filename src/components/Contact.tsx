import { profil } from '../data/profil'

function Contact() {
    return (
        <section id="contact" className="section-alt">
            <div className="section-container contact-container">
                <h2 className="fade-in">Ta kontakt</h2>
                <p className="fade-in">
                    Jeg ser etter fast stilling fra sommeren 2027. Send meg gjerne en e-post,
                    eller finn meg på LinkedIn og GitHub.
                </p>
                <p className="contact-email fade-in">
                    <a href={`mailto:${profil.epost}`}>{profil.epost}</a>
                </p>
                <div className="contact-links fade-in">
                    <a href={profil.linkedin} className="btn btn-primary">LinkedIn</a>
                    <a href={profil.github} className="btn btn-outline-primary">GitHub</a>
                </div>
            </div>
        </section>
    )
}

export default Contact
