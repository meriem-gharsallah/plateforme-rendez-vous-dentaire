import React from "react";
import { Link, Outlet } from "react-router-dom";
import logo from "../../assets/logo.png";

const Layout = () => {
  return (
    <div className="home-layout">
      {/* HEADER */}
      <header className="home-header">
        <div className="header-left">
          <img src={logo} alt="logo sourire" className="home-logo" />
          <h1 className="platform-name">SmileEveryday</h1>
        </div>
        <nav className="home-nav">
          <Link to="/">Accueil</Link>
          <Link to="/connexion">Connexion</Link>
          <Link to="/patient">Fiche Patients</Link>
          <Link to="/service">Services</Link>
          <Link to="/rendez-vous">Rendez-vous</Link>
          <Link to="/publication">Publications</Link>

          {/* Zone de recherche */}
          <div className="search-container">
            <input
              type="text"
              placeholder="Rechercher..."
              className="search-input"
            />
            <button className="search-btn">🔍</button>
          </div>
        </nav>
      </header>

      {/* CONTENU CENTRAL */}
      <main>
        <Outlet /> {/* <-- ici seront rendues toutes les pages */}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <span className="footer-icon">✉️</span>
          <p className="animated-email">contact@dentiste.com</p>
        </div>

        <div className="footer-line"></div>

        <small className="footer-copy">
          © 2025 Cabinet Dentaire – Tous droits réservés
        </small>
      </footer>
    </div>
  );
};

export default Layout;
