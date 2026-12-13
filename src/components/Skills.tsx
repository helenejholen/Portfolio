import { ferdigheter } from '../data/ferdigheter'

function Skills() {
    const grupper = ferdigheter.filter((g) => g.items.length > 0)

    return (
        <section id="skills" className="section-alt">
            <div className="section-container">
                <h2 className="fade-in">Ferdigheter</h2>
                <div className="skills-grid">
                    {grupper.map((gruppe) => (
                        <div key={gruppe.title} className="skill-group fade-in">
                            <h3>{gruppe.title}</h3>
                            <ul className="skill-list">
                                {gruppe.items.map((item) => (
                                    <li key={item} className="skill-tag">{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
