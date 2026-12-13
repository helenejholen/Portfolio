import { profil } from '../data/profil'

function Footer() {
    return (
        <footer className="site-footer">
            <p>
                © {new Date().getFullYear()} {profil.navn} · Bygget med React og TypeScript ·{' '}
                <a href={profil.kildekode}>Se kildekoden</a>
            </p>
        </footer>
    )
}

export default Footer
