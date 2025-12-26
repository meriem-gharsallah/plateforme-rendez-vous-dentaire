import React from "react";
import { Link } from "react-router-dom";
import banner from "../../assets/smile-banner.jpg";
import dentiste from "../../assets/dentiste.png";

const Connexion = () => {
  return (
    <div className="connexion-page d-flex flex-column align-items-center">
      {/* ===== IMAGE SOURIRE ===== */}
      <div className="banner w-100">
        <img src={banner} alt="sourire" className="w-100" />
      </div>

      {/* ===== ZONE FORMULAIRE + MASCOTTE ===== */}
      <div className="login-zone">
        {/* 🦷 MASCOTTE */}
        <div className="dentist-wrapper">
          <span className="speech-bubble">Bienvenue !</span>

          <img src={dentiste} alt="Dentiste mascotte" className="dentist-img" />

          <div className="eyes">
            <span className="eye"></span>
            <span className="eye"></span>
          </div>

          <div className="toothbrush"></div>
        </div>

        {/* ===== FORMULAIRE (INCHANGÉ) ===== */}
        <div className="form-container mt-4">
          <h2 className="form-header">Connexion</h2>

          <div className="form-row mb-3">
            <label>Nom d'utilisateur :</label>
            <input
              type="text"
              placeholder="Saisir votre nom d'utilisateur.."
              className="form-control"
            />
          </div>

          <div className="form-row mb-3">
            <label>Mot de passe :</label>
            <input
              type="password"
              placeholder="Saisir votre mot de passe.."
              className="form-control"
            />
          </div>

          <div className="form-links mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
            <Link to="/rendezvous" className="link-action">
              Prendre rendez-vous
            </Link>
            <Link to="/forgot" className="link-action">
              Mot de passe oublié?
            </Link>
          </div>

          <div className="inscription mb-3 d-flex justify-content-center gap-3 flex-wrap align-items-center">
            <span>S'inscrire :</span>
            <Link to="/patient" className="link-action">
              Patient
            </Link>
            <Link to="/dentiste" className="link-action">
              Dentiste
            </Link>
          </div>

          <div className="form-buttons d-flex gap-3 justify-content-center flex-wrap">
            <button className="btn btn-success btn-lg">Connexion</button>
            <button className="btn btn-secondary btn-lg">Annuler</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connexion;
