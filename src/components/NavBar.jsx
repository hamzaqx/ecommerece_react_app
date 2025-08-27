import { Link } from "react-router-dom";
import "../css/NavBar.css"
function NavBar(){
    return(
        <>
            <nav className="navbar">
                <div className="navbar-brand">
                    <Link to="/">Qualix Solution</Link>
                </div>
                <div className="navbar-link">
                    <Link to="/">Home</Link>
                    <Link to="/favorite">Favorite</Link>
                </div>
            </nav>
        </>
    )
}

export default NavBar;