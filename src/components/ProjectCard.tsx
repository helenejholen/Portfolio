import type { Project } from '../types/project'

type Props = {
    project: Project
}

function ProjectCard({ project }: Props) {
    const { slug, title, summary, role, tech, image, imageAlt, liveUrl, repoUrl } = project
    const headingId = `prosjekt-${slug}`

    return (
        <article className="project-card fade-in" aria-labelledby={headingId}>
            {image && <img src={image} alt={imageAlt ?? ''} className="project-img" loading="lazy" />}
            <div className="project-body">
                <h3 id={headingId}>{title}</h3>
                <p className="project-role">{role}</p>
                <p>{summary}</p>
                <ul className="project-tech" aria-label="Teknologier">
                    {tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {(liveUrl || repoUrl) && (
                    <div className="project-links">
                        {liveUrl && (
                            <a href={liveUrl} className="btn btn-primary btn-sm">
                                Se resultatet <span className="visually-hidden">: {title}</span>
                            </a>
                        )}
                        {repoUrl && (
                            <a href={repoUrl} className="btn btn-outline-primary btn-sm">
                                Kode på GitHub <span className="visually-hidden">: {title}</span>
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    )
}

export default ProjectCard
