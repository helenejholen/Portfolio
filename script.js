// === Scroll Animations ===
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// Stagger skill tags, project cards, and timeline items
document.querySelectorAll('.skill-tag').forEach((tag, i) => {
    tag.style.transitionDelay = `${i * 60}ms`;
});

document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 100}ms`;
});

document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 80}ms`;
});

// === Skill Dropdowns ===
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        const isOpen = tag.classList.contains('open');
        document.querySelectorAll('.skill-tag').forEach(t => t.classList.remove('open'));
        if (!isOpen) tag.classList.add('open');
    });
});

// === Active Nav Highlighting ===
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(section => navObserver.observe(section));
