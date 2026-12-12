import { Container, Nav, Navbar } from 'react-bootstrap'

function NavBar() {
    return (
        <Navbar expand="md" fixed="top" className="site-navbar" collapseOnSelect>
            <Container>
                <Navbar.Brand href="#hero">HJH</Navbar.Brand>
                <Navbar.Toggle aria-controls="main-nav" />
                <Navbar.Collapse id="main-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#about">Om meg</Nav.Link>
                        <Nav.Link href="#skills">Ferdigheter</Nav.Link>
                        <Nav.Link href="#projects">Prosjekter</Nav.Link>
                        <Nav.Link href="#hobbies">Hobbier</Nav.Link>
                        <Nav.Link href="#contact">Kontakt</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavBar