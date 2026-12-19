import { utdanning } from '../data/utdanning'
import { erfaring } from '../data/erfaring'

function periode(start?: string, slutt?: string) {
    if (!start) return null
    if (start === slutt) return start
    return slutt ? `${start}–${slutt}` : `${start}–nå`
}

function About() {
    return (
        <section id="about">
            <div className="section-container">
                <h2 className="fade-in">Om meg</h2>
                <div className="about-text fade-in">
                    <p>
                        Jeg kom til teknologien via en omvei. Først tok jeg en bachelor i bioteknologi,
                        men jeg fant ut at jeg heller vil jobbe praktisk med å skape løsninger. 
                        Underveis har jeg jobbet som personlig assistent, i dyreklinikk, i barnehage
                        og i butikk. Felles for alle jobbene er at det handler om å forstå hva andre
                        mennesker trenger, ofte uten at de sier det rett ut.
                    </p>
                    <p>
                        Den brukerforståelsen tar jeg med meg inn i utviklingen. På anvendt datateknologi
                        ved OsloMet lærer jeg både frontend, backend og UX/UI. Jeg vil gjerne jobbe med
                        hele stacken, men det er i møtet mellom kode og brukere jeg trives aller best.
                    </p>
                    <p>
                        På fritiden er jeg aktiv, mest med styrketrening og løping. Jeg er også glad i å lage
                        ting med hendene, så jeg strikker og hekler, og vil gjerne lære meg mer om grafisk
                        design. I helgene blir det ofte kafébesøk eller koselige kvelder med venner og familie.
                    </p>
                </div>

                <div className="timeline-grid">
                    <div className="fade-in">
                        <h3 className="timeline-heading">Utdanning</h3>
                        <ol className="timeline">
                            {utdanning.map((u) => (
                                <li key={u.title} className={`timeline-item${u.current ? ' current' : ''}`}>
                                    <div className="timeline-date">{periode(u.startDate, u.endDate)}</div>
                                    <div className="timeline-title">{u.title}</div>
                                    {u.school && <div className="timeline-sub">{u.school}</div>}
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="fade-in">
                        <h3 className="timeline-heading">Erfaring</h3>
                        <ol className="timeline">
                            {erfaring.map((e) => (
                                <li key={e.title} className={`timeline-item${e.current ? ' current' : ''}`}>
                                    {e.startDate && <div className="timeline-date">{periode(e.startDate, e.endDate)}</div>}
                                    <div className="timeline-title">{e.title}</div>
                                    <div className="timeline-sub">
                                        {e.company}
                                        {e.current && <span className="badge-current">Nåværende</span>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
