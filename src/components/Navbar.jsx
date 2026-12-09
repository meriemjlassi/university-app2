
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">CINE<span>BOX</span></Link>

      <div className="nav-links">
        <Link to="/">Accueil</Link>
        <Link to="/films">Films</Link>
        <Link to="/favoris">Mes favoris</Link>
      </div>
    </nav>
  );
}

export default Navbar;
