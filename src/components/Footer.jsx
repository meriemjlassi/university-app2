
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-logo">
          <h2>CINE<span>BOX</span></h2>
          <p>Votre univers cinéma préféré.</p>
        </div>

        <div className="footer-links">
          <h3>Navigation</h3>
          <a href="/">Accueil</a>
          <a href="/films">Films</a>
          <a href="/favoris">Mes favoris</a>
        </div>

        <div className="footer-contact">
          <h3>À propos</h3>
          <p>Découvrez, recherchez et gérez vos films préférés.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} CINEBOX.
          Tous droits réservés.
        </p>
        <p>Réalisé avec ❤️ React.js</p>
      </div>
    </footer>
  );
}

export default Footer;
