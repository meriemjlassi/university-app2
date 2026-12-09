
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">

      <div className="error-content">

        <p className="error-label">OOPS! SOMETHING WENT WRONG</p>

        <h1 className="error-number">404</h1>

        <h2>Page introuvable !</h2>

        <p className="error-message">
          Désolé, la page que vous recherchez
          n'existe pas ou a été déplacée.
        </p>

        <Link to="/" className="error-btn">
          <span>←</span> Retour à l'accueil
        </Link>

      </div>

      <div className="error-decoration">
        ✦
      </div>

    </div>
  );
}

export default NotFound;