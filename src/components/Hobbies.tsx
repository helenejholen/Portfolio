function Hobbies() {
    return (
        <section id="hobbies">

        <div className="section-container">
            <h2 className="fade-in">Hobbies</h2>
            <p className="fade-in">Add a short description of what you enjoy doing in your spare time here.</p>

            <div className="hobbies-grid">

                {/* Copy and paste these cards when you want to add a hobby */}

                <div className="hobby-card fade-in">
                    <div className="hobby-img-placeholder"></div>
                    <div className="hobby-caption">
                        <h3>Hobby title</h3>
                        <p>Describe what you did or made here.</p>
                    </div>
                </div>

                <div className="hobby-card fade-in">
                    <div className="hobby-img-placeholder"></div>
                    <div className="hobby-caption">
                        <h3>Hobby title</h3>
                        <p>Describe what you did or made here.</p>
                    </div>
                </div>

                <div className="hobby-card fade-in">
                    <div className="hobby-img-placeholder"></div>
                    <div className="hobby-caption">
                        <h3>Hobby title</h3>
                        <p>Describe what you did or made here.</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    )
}

export default Hobbies