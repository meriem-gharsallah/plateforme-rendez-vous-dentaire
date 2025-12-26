import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
// ajuste le chemin si besoin

const Header = () => {
  return (
    <header className="site-header">
      {/* Logo en arrière-plan pleine page */}
      <div className="header-hero">
        <img src={logo} alt="Logo sourire" className="hero-logo" />
        <h1>Un sourire en un clic : simplifiez vos rendez-vous dentaires !</h1>
      </div>

      {/* Navigation principale */}
      <nav className="main-nav">
        <Link to="/connexion">Connexion</Link>
        <Link to="/patient">Patient</Link>
        <Link to="/aidesoignant">Dentiste</Link>
        <Link to="/service">Service</Link>
        <Link to="/publication">Publication</Link>
        <Link to="/rendezvous">Rendez-vous</Link>
      </nav>
    </header>
  );
};

export default Header;
