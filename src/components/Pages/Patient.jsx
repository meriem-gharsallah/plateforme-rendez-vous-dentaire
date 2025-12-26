import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Patient = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nomP: "",
    prenomP: "",
    adresse: "",
    telephone: "",
    emailP: "",
    mdpP: "",
    dateNP: "",
    recouvrementP: "",
    groupSanguinP: "",
    sexeP: "",
    photoP: null,
  });

  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const file = files[0];
      setFormData({ ...formData, photoP: file });
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleReset = () => {
    setFormData({
      nomP: "",
      prenomP: "",
      adresse: "",
      telephone: "",
      emailP: "",
      mdpP: "",
      dateNP: "",
      recouvrementP: "",
      groupSanguinP: "",
      sexeP: "",
      photoP: null,
    });
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.nomP ||
      !formData.prenomP ||
      !formData.emailP ||
      !formData.mdpP
    ) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (formData.mdpP.length > 10) {
      alert("Le mot de passe ne doit pas dépasser 10 caractères.");
      return;
    }

    // Préparer les données à envoyer
    const patientData = {
      ...formData,
      sexeP: formData.sexeP || null,
      groupSanguinP: formData.groupSanguinP || null,
      recouvrementP: formData.recouvrementP || null,
      photoP: formData.photoP ? formData.photoP.name : null,
      dateNP: formData.dateNP || null,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/patientadd",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patientData),
        }
      );

      if (response.ok) {
        const resData = await response.json();
        console.log("Patient enregistré :", resData);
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

        <div className="col-md-8 p-4 p-md-5">
          <h2 className="text-center text-primary mb-4 border-bottom pb-2">
            Inscription Patient
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Nom & Prénom */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Nom *</label>
                <input
                  type="text"
                  name="nomP"
                  className="form-control"
                  value={formData.nomP}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label>Prénom *</label>
                <input
                  type="text"
                  name="prenomP"
                  className="form-control"
                  value={formData.prenomP}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Adresse & Téléphone */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Adresse</label>
                <input
                  type="text"
                  name="adresse"
                  className="form-control"
                  value={formData.adresse}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label>Téléphone</label>
                <input
                  type="tel"
                  name="telephone"
                  className="form-control"
                  value={formData.telephone}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Email & Mot de passe */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Email *</label>
                <input
                  type="email"
                  name="emailP"
                  className="form-control"
                  value={formData.emailP}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label>Mot de passe *</label>
                <input
                  type="password"
                  name="mdpP"
                  className="form-control"
                  value={formData.mdpP}
                  onChange={handleChange}
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {/* Date de naissance & Recouvrement */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Date de naissance</label>
                <input
                  type="date"
                  name="dateNP"
                  className="form-control"
                  value={formData.dateNP}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <label>Recouvrement</label>
                <select
                  name="recouvrementP"
                  className="form-select"
                  value={formData.recouvrementP}
                  onChange={handleChange}
                >
                  <option value="">[Choisir]</option>
                  <option value="CNAM">CNAM</option>
                  <option value="Mutuelle">Mutuelle</option>
                  <option value="Assurance">Assurance privée</option>
                  <option value="Personnel">Personnel</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            </div>

            {/* Groupe sanguin & Sexe */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label>Groupe sanguin</label>
                <select
                  name="groupSanguinP"
                  className="form-select"
                  value={formData.groupSanguinP}
                  onChange={handleChange}
                >
                  <option value="">Sélectionner</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="O">O</option>
                  <option value="AB">AB</option>
                </select>
              </div>
              <div className="col-md-6">
                <label>Sexe</label>
                <select
                  name="sexeP"
                  className="form-select"
                  value={formData.sexeP}
                  onChange={handleChange}
                >
                  <option value="">Sélectionner</option>
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>
            </div>

            {/* Photo */}
            <div className="mb-3">
              <label>Photo de profil</label>
              <input
                type="file"
                name="photoP"
                className="form-control"
                accept="image/*"
                onChange={handleChange}
              />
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

export default Patient;
