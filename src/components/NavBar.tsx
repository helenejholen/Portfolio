import { Container, Nav, Navbar } from 'react-bootstrap'
import { prosjekter } from '../data/prosjekter'

const lenker = [
    { href: '#about', tekst: 'Om meg' },
    { href: '#skills', tekst: 'Ferdigheter' },
    ...(prosjekter.length > 0 ? [{ href: '#projects', tekst: 'Prosjekter' }] : []),
    { href: '#contact', tekst: 'Kontakt' },
]

function NavBar() {
    return (
        <>
            <a href="#main" className="skip-link">Hopp til hovedinnhold</a>
            <Navbar expand="md" sticky="top" className="site-navbar" collapseOnSelect>
                <Container>
                    <Navbar.Brand href="#hero" aria-label="Helene Johansen Holen, til toppen">HJH</Navbar.Brand>
                    <Navbar.Toggle aria-controls="main-nav" aria-label="Åpne meny" />
                    <Navbar.Collapse id="main-nav">
                        <Nav as="ul" className="ms-auto" aria-label="Hovedmeny">
                            {lenker.map(({ href, tekst }) => (
                                <Nav.Item as="li" key={href}>
                                    <Nav.Link href={href}>{tekst}</Nav.Link>
                                </Nav.Item>
                            ))}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}

export default NavBar
