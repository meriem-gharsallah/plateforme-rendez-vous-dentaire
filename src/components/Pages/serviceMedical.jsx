import React, { useState } from "react";
import dentiste1 from "../../assets/dentiste1.jpg";
import dentiste2 from "../../assets/dentiste2.jpg";
//import dentiste from "../../assets/dentiste.png";

const ServiceMedical = () => {
  const [formData, setFormData] = useState({
    nomSM: "",
    typeSM: "",
    tarifSM: "",
    nombreSeances: "",
    descriptionSM: "",
    affiche: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "affiche") {
      setFormData({ ...formData, affiche: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nomSM || !formData.typeSM || !formData.tarifSM) {
      alert("Veuillez remplir les champs obligatoires");
      return;
    }

    const serviceData = {
      nomSM: formData.nomSM,
      typeSM: formData.typeSM,
      tarifSM: parseFloat(formData.tarifSM),
      nombreSeances: formData.nombreSeances,
      descriptionSM: formData.descriptionSM,
      affiche: formData.affiche ? formData.affiche.name : null,
    };

    try {
      const response = await fetch(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/serviceadd",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(serviceData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Service enregistré :", data);
        alert("Service médical enregistré avec succès !");
        handleReset();
      } else {
        const err = await response.text();
        alert("Erreur serveur : " + err);
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
      alert("Erreur réseau !");
    }
  };

  const handleReset = () => {
    setFormData({
      nomSM: "",
      typeSM: "",
      tarifSM: "",
      nombreSeances: "",
      descriptionSM: "",
      affiche: null,
    });
  };

  return (
    <div className="form-wrapper">
      {/* Mascottes */}
      <img
        src={dentiste1}
        alt="Dentiste gauche"
        className="mascotte mascotte-left"
      />
      <img
        src={dentiste2}
        alt="Dentiste droite"
        className="mascotte mascotte-right"
      />

      {/* Formulaire */}
      <div className="form-container p-5 shadow-lg rounded-4 bg-white">
        <h1 className="service-title">
          Des sourires éclatants pour tous soins généraux, au service de votre
          santé bucco-dentaire
        </h1>

        <div className="text-center mb-4 border-bottom pb-2">
          <h2 style={{ color: "#2c6fb7" }}>Gestion des Services Médicaux</h2>
          <p>Création et administration des services proposés</p>
        </div>

        <form onSubmit={handleSubmit}>
          <h4 className="mb-4">Informations du service</h4>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Nom du service *</label>
              <input
                type="text"
                name="nomSM"
                className="form-control"
                value={formData.nomSM}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Prix (DT) *</label>
              <input
                type="number"
                name="tarifSM"
                className="form-control"
                value={formData.tarifSM}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Nombre de séances</label>
              <input
                type="number"
                name="nombreSeances"
                className="form-control"
                value={formData.nombreSeances}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Catégorie *</label>
              <select
                name="typeSM"
                className="form-select"
                value={formData.typeSM}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez</option>
                <option value="consultation">Consultation</option>
                <option value="orthodontie">Orthodontie</option>
                <option value="implantologie">Implantologie</option>
                <option value="esthetique">Esthétique dentaire</option>
                <option value="chirurgie">Chirurgie dentaire</option>
                <option value="preventif">Soins préventifs</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Affiche (image)</label>
            <input
              type="file"
              name="affiche"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
            />
            {formData.affiche && (
              <small className="text-muted">
                Fichier sélectionné : {formData.affiche.name}
              </small>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label">Description</label>
            <textarea
              name="descriptionSM"
              className="form-control"
              rows="4"
              value={formData.descriptionSM}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex justify-content-center gap-3">
            <button type="submit" className="btn btn-success btn-lg">
              Enregistrer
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
  );
};

export default ServiceMedical;
