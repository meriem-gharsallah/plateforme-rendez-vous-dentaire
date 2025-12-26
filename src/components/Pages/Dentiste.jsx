import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dentiste = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nomD: "",
    prenomD: "",
    emailD: "",
    mdpD: "",
    specialiteD: "",
    sexeD: "",
    telD: "",
    photoD: null,
    jours: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    heureOuverture: "08:00",
    heureFermeture: "18:00",
    conditions: false,
  });

  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;

    if (type === "checkbox" && name === "jours") {
      let newJours = [...formData.jours];
      if (checked) {
        newJours.push(value);
      } else {
        newJours = newJours.filter((j) => j !== value);
      }
      setFormData({ ...formData, jours: newJours });
    } else if (type === "checkbox" && name === "conditions") {
      setFormData({ ...formData, conditions: checked });
    } else if (type === "file") {
      const file = files[0];
      setFormData({ ...formData, photoD: file });
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSpecialiteClick = (spec) => {
    setFormData({ ...formData, specialiteD: spec });
  };

  const handleReset = () => {
    setFormData({
      nomD: "",
      prenomD: "",
      emailD: "",
      mdpD: "",
      specialiteD: "",
      sexeD: "",
      telD: "",
      photoD: null,
      jours: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
      heureOuverture: "08:00",
      heureFermeture: "18:00",
      conditions: false,
    });
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.nomD ||
      !formData.prenomD ||
      !formData.emailD ||
      !formData.mdpD ||
      !formData.conditions
    ) {
      alert(
        "Veuillez remplir tous les champs obligatoires et accepter les conditions."
      );
      return;
    }

    if (formData.mdpD.length > 10) {
      alert("Le mot de passe ne doit pas dépasser 10 caractères.");
      return;
    }

    if (formData.telD && !/^\d{8}$/.test(formData.telD)) {
      alert("Le numéro de téléphone doit contenir exactement 8 chiffres.");
      return;
    }

    // envoyer null si sexe non choisi
    const dentisteData = {
      ...formData,
      sexeD: formData.sexeD || null,
      photoD: formData.photoD ? formData.photoD.name : null,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/dentisteadd",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dentisteData),
        }
      );

      if (response.ok) {
        navigate("/valider-inscription");
      } else {
        const err = await response.text();
        alert("Erreur serveur : " + err);
      }
    } catch (error) {
      console.error(error);
      alert("Erreur réseau !");
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100 shadow-lg rounded-4 bg-white overflow-hidden">
        {/* ===== IMAGE À GAUCHE ===== */}
        <div className="col-md-4 d-flex flex-column justify-content-center align-items-center bg-primary text-white p-4">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Aperçu"
              style={{
                width: "180px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "50%",
                border: "4px solid white",
              }}
            />
          ) : (
            <>
              <i
                className="bi bi-person-circle"
                style={{ fontSize: "100px" }}
              ></i>
              <p className="mt-2">Aperçu photo</p>
            </>
          )}
        </div>

        {/* ===== FORMULAIRE À DROITE ===== */}
        <div className="col-md-8 p-4 p-md-5">
          <h2 className="text-center text-primary mb-4 border-bottom pb-2">
            Inscription Dentiste
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Nom & Prénom */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Nom *</label>
                <input
                  type="text"
                  name="nomD"
                  className="form-control"
                  value={formData.nomD}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label>Prénom *</label>
                <input
                  type="text"
                  name="prenomD"
                  className="form-control"
                  value={formData.prenomD}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email & Mot de passe */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Email professionnel *</label>
                <input
                  type="email"
                  name="emailD"
                  className="form-control"
                  value={formData.emailD}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label>Mot de passe *</label>
                <input
                  type="password"
                  name="mdpD"
                  className="form-control"
                  value={formData.mdpD}
                  onChange={handleChange}
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {/* Spécialité & Sexe */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Spécialité</label>
                <input
                  type="text"
                  name="specialiteD"
                  className="form-control"
                  value={formData.specialiteD}
                  onChange={handleChange}
                />
                <div className="d-flex flex-wrap gap-2 mt-2">
                  {[
                    "Orthodontie",
                    "Parodontie",
                    "Implantologie",
                    "Pédodontie",
                    "Chirurgie",
                    "Endodontie",
                  ].map((spec) => (
                    <span
                      key={spec}
                      className="badge bg-info text-white"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleSpecialiteClick(spec)}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-md-6">
                <label>Sexe</label>
                <select
                  name="sexeD"
                  className="form-select"
                  value={formData.sexeD}
                  onChange={handleChange}
                >
                  <option value="">Sélectionnez</option>
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>
            </div>

            {/* Téléphone & Photo */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Téléphone</label>
                <input
                  type="tel"
                  name="telD"
                  className="form-control"
                  value={formData.telD}
                  onChange={handleChange}
                  pattern="[0-9]{8}"
                  title="8 chiffres"
                />
              </div>
              <div className="col-md-6">
                <label>Photo de profil</label>
                <input
                  type="file"
                  name="photoD"
                  className="form-control"
                  accept="image/*"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Horaires */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Heure d'ouverture</label>
                <input
                  type="time"
                  name="heureOuverture"
                  className="form-control"
                  value={formData.heureOuverture}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label>Heure de fermeture</label>
                <input
                  type="time"
                  name="heureFermeture"
                  className="form-control"
                  value={formData.heureFermeture}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Jours */}
            <div className="mb-3">
              <label>Jours de travail</label>
              <div className="d-flex flex-wrap gap-3">
                {[
                  "Lundi",
                  "Mardi",
                  "Mercredi",
                  "Jeudi",
                  "Vendredi",
                  "Samedi",
                ].map((j) => (
                  <div key={j} className="form-check">
                    <input
                      type="checkbox"
                      name="jours"
                      value={j}
                      checked={formData.jours.includes(j)}
                      className="form-check-input"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">{j}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Conditions */}
            <div className="form-check mb-4">
              <input
                type="checkbox"
                name="conditions"
                className="form-check-input"
                checked={formData.conditions}
                onChange={handleChange}
              />
              <label className="form-check-label">
                J'accepte les conditions d'utilisation *
              </label>
            </div>

            {/* Boutons */}
            <div className="d-flex justify-content-center gap-3">
              <button type="submit" className="btn btn-success btn-lg">
                S'inscrire
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={handleReset}
              >
                Réinitialiser
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dentiste;
