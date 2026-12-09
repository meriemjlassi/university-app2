
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <h1>Bienvenue dans CINEBOX</h1>

      <h2>Découvrez votre univers cinéma</h2>

      <p>
        Explorez notre catalogue, recherchez vos films préférés
        et découvrez leurs informations.
      </p>

      <Link to="/films" className="main-btn">
        Découvrir les films
      </Link>
    </section>
  );
}

export default Home;
