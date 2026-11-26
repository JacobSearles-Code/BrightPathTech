import {Link} from 'react-router-dom'

const Header = () => {
    return (<header>
            <div className="companyName">
                <h1><Link to="/">BrightPath Tech</Link></h1>
            </div>
            <nav className="navBar">
                <Link to="/home"><span className="hiddenIcon">{'> '} </span>Home</Link>
                <Link to="/projects"><span className="hiddenIcon">{'> '} </span>Projects</Link>
                <Link to="/contact"><span className="hiddenIcon">{'> '} </span>Contact Us</Link>
            </nav>
        </header>)
}

export default Header;