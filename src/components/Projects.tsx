import { prosjekter } from '../data/prosjekter'
import ProjectCard from './ProjectCard'

function Projects() {
    if (prosjekter.length === 0) return null

    return (
        <section id="projects">
            <div className="section-container">
                <h2 className="fade-in">Prosjekter</h2>
                <div className="projects-grid">
                    {prosjekter.map((p) => <ProjectCard key={p.slug} project={p} />)}
                </div>
            </div>
        </section>
    )
}

export default Projects
