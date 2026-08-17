import { Link } from 'react-router-dom'

function Header() {
    return (
        <header>
            <h1>Lens of Edu</h1>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/journey">Journey</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/photography">Photography</Link>
                <Link to="/journal">Journal</Link>
                <Link to="/guides">Guides</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </header>
    )
}

export default Header

