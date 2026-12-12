function About() {
    return (
         <section id="about">
        <div className="section-container">
            <h2 className="fade-in">Om Meg</h2>
            <p className="fade-in">
                Jeg er student i Applied Computer Technology med en lidenskap for å bygge
                ting for weben. Jeg liker å omgjøre ideer til ren, funksjonell løsning
                og jeg søker alltid etter å lære nye teknologier og ta på nye utfordringer.
            </p>

            <div className="timeline-grid">

                <div className="fade-in">
                    <h3 className="timeline-heading">Utdanning</h3>
                    <div className="timeline">
                        <div className="timeline-item current">
                            <div className="timeline-date">2023 – Present</div>
                            <div className="timeline-title">Applied Computer Technology</div>
                            <div className="timeline-sub">OsloMet</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2020 – 2023</div>
                            <div className="timeline-title">Bachelor in Biotechnology</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2017 – 2020</div>
                            <div className="timeline-title">Heggen Videregående skole</div>
                        </div>
                    </div>
                </div>

                <div className="fade-in">
                    <h3 className="timeline-heading">Erfaring</h3>
                    <div className="timeline">
                        <div className="timeline-item current">
                            <div className="timeline-title">User-Controlled Personal Assistant (BPA)</div>
                            <div className="timeline-sub">Mio BPA <span className="badge-current">Current</span></div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-title">Clinical Assistant</div>
                            <div className="timeline-sub">Evidensia Veterinary</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-title">Pedagogical Employee</div>
                            <div className="timeline-sub">Ameliahaugen Kindergarten</div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-title">Salesperson</div>
                            <div className="timeline-sub">Plantasjen, Harstad &amp; Tromsø</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
    )
}

export default About