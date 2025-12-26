// ValiderInscription.jsx
import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const ValiderInscription = () => {
  return (
    <div
      className="container"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className="card shadow-lg"
        style={{
          width: "100%",
          maxWidth: "700px",
          border: "none",
          borderRadius: "15px",
        }}
      >
        <div className="card-body p-5 text-center">
          {/* Icône de succès */}
          <div className="mb-4">
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                backgroundColor: "#d4edda",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px",
              }}
            >
              <i
                className="bi bi-check-circle-fill"
                style={{
                  fontSize: "3rem",
                  color: "#28a745",
                }}
              ></i>
            </div>
          </div>

          {/* Titre */}
          <h2
            className="card-title mb-4"
            style={{
              color: "#28a745",
              fontWeight: "bold",
            }}
          >
            Inscription réussie !
          </h2>

          {/* Message */}
          <div className="mb-5">
            <p
              className="lead"
              style={{
                fontSize: "1.2rem",
                color: "#495057",
                lineHeight: "1.6",
              }}
            >
              Votre dossier médical a été créé avec succès. Consultez la liste
              des dentistes disponibles et prenez rendez-vous dès maintenant.
            </p>
          </div>

          {/* Informations supplémentaires */}
          <div
            className="alert alert-info mb-4"
            style={{
              backgroundColor: "#e7f5ff",
              border: "1px solid #a5d8ff",
              borderRadius: "10px",
              textAlign: "left",
            }}
          >
            <div className="d-flex">
              <i
                className="bi bi-info-circle-fill me-3"
                style={{
                  color: "#228be6",
                  fontSize: "1.2rem",
                }}
              ></i>
              <div>
                <h6 className="alert-heading mb-2" style={{ color: "#1864ab" }}>
                  Prochaines étapes :
                </h6>
                <ul className="mb-0" style={{ paddingLeft: "20px" }}>
                  <li>Votre compte est maintenant actif</li>
                  <li>Vous pouvez prendre rendez-vous avec un dentiste</li>
                  <li>Consultez votre profil pour gérer vos informations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="d-flex flex-column flex-md-row justify-content-center gap-3 mt-4">
            <Link
              to="/rendezvous"
              className="btn btn-primary btn-lg px-4 py-3"
              style={{
                minWidth: "200px",
                borderRadius: "50px",
                fontWeight: "bold",
              }}
            >
              <i className="bi bi-calendar-plus me-2"></i>
              Prendre rendez-vous
            </Link>

            <Link
              to="/"
              className="btn btn-outline-secondary btn-lg px-4 py-3"
              style={{
                minWidth: "200px",
                borderRadius: "50px",
                fontWeight: "bold",
              }}
            >
              <i className="bi bi-house-door me-2"></i>
              Retour à l'accueil
            </Link>
          </div>

          {/* Note supplémentaire */}
          <div className="mt-5 pt-3 border-top">
            <p className="text-muted small">
              <i className="bi bi-envelope me-1"></i>
              Un email de confirmation vous a été envoyé à votre adresse email.
              <br />
              <i className="bi bi-shield-check me-1"></i>
              Votre sécurité et confidentialité sont nos priorités.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValiderInscription;
