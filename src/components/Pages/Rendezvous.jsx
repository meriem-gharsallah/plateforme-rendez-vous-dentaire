import React, { useEffect, useState } from "react";
import axios from "axios";

const Rendezvous = () => {
  /* =======================
     STATES
  ======================= */
  const [dentistes, setDentistes] = useState([]);
  const [services, setServices] = useState([]);
  const [creneaux, setCreneaux] = useState([]);

  const [formData, setFormData] = useState({
    premiereVisite: false,
    defaut: "",
    dentisteId: "",
    serviceId: "",
    date: "", // nouvelle propriété pour la date
    creneau: "", // créneau choisi
    details: "",
  });

  /* =======================
     CHARGEMENT DES DENTISTES ET SERVICES
  ======================= */
  useEffect(() => {
    axios
      .get(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/findAllDentistes"
      )
      .then((res) => setDentistes(res.data))
      .catch((err) => console.error("Erreur chargement dentistes :", err));

    axios
      .get(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/findAllServiceMedical"
      )
      .then((res) => setServices(res.data))
      .catch((err) => console.error("Erreur chargement services :", err));
  }, []);

  /* =======================
     CHARGEMENT DES CRÉNEAUX DISPONIBLES
     dès que dentiste, service ou date change
  ======================= */
  useEffect(() => {
    const fetchCreneaux = async () => {
      if (formData.dentisteId && formData.serviceId && formData.date) {
        try {
          const res = await axios.get(
            `http://localhost:8080/Plateforme-rendez-vous/plateformeREST/creneauxDisponibles?dentisteId=${formData.dentisteId}&serviceId=${formData.serviceId}&date=${formData.date}`
          );
          setCreneaux(res.data); // ✅ ok ici
        } catch (err) {
          console.error("Erreur chargement créneaux :", err);
        }
      } else {
        // ici aussi dans la fonction async
        setCreneaux([]);
      }

      // reset du créneau choisi
      setFormData((prev) => ({ ...prev, creneau: "" }));
    };

    fetchCreneaux();
  }, [formData.dentisteId, formData.serviceId, formData.date]);

  /* =======================
     GESTION DES CHAMPS
  ======================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* =======================
     ENVOI FORMULAIRE
  ======================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.creneau) {
      alert("Veuillez sélectionner un créneau disponible !");
      return;
    }

    const rendezvous = {
      idP: 1,
      idD: parseInt(formData.dentisteId),
      serviceId: parseInt(formData.serviceId),
      dateRv: formData.date, // LocalDate
      heureRv: formData.creneau, // LocalTime
      statutRv: "EN_ATTENTE",
      descriptionRv: formData.details,
    };

    console.log("Rendez-vous envoyé :", rendezvous);

    axios
      .post(
        "http://localhost:8080/Plateforme-rendez-vous/plateformeREST/addRendezvous",
        rendezvous
      )
      .then(() => alert("✅ Rendez-vous enregistré avec succès !"))
      .catch((err) => {
        console.error("❌ Erreur enregistrement :", err);
        alert("Erreur lors de l'enregistrement");
      });
  };

  return (
    <form className="rendezvous-form" onSubmit={handleSubmit}>
      <h2>Un sourire éclatant commence ici</h2>

      {/* Première visite */}
      <div>
        <label>Première visite :</label>
        <label>
          <input
            type="radio"
            name="premiereVisite"
            checked={formData.premiereVisite === true}
            onChange={() =>
              setFormData((prev) => ({ ...prev, premiereVisite: true }))
            }
          />
          Oui
        </label>
        <label>
          <input
            type="radio"
            name="premiereVisite"
            checked={formData.premiereVisite === false}
            onChange={() =>
              setFormData((prev) => ({ ...prev, premiereVisite: false }))
            }
          />
          Non
        </label>
      </div>

      {/* Défaut */}
      <div>
        <label>Défaut constaté / souhait</label>
        <input
          type="text"
          name="defaut"
          value={formData.defaut}
          onChange={handleChange}
          placeholder="Décrire le défaut constaté"
        />
      </div>

      {/* Dentiste */}
      <div>
        <label>Choix du dentiste</label>
        <select
          name="dentisteId"
          value={formData.dentisteId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choisir un dentiste --</option>
          {dentistes.map((d) => (
            <option key={d.idD} value={d.idD}>
              {d.prenomD} {d.nomD}
            </option>
          ))}
        </select>
      </div>

      {/* Service médical */}
      <div>
        <label>Service dentaire</label>
        <select
          name="serviceId"
          value={formData.serviceId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choisir un service --</option>
          {services.map((s) => (
            <option key={s.numSM} value={s.numSM}>
              {s.nomSM}
            </option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div>
        <label>Date de réservation</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      {/* Créneau */}
      <div>
        <label>Créneau disponible</label>
        <select
          name="creneau"
          value={formData.creneau}
          onChange={handleChange}
          required
          disabled={creneaux.length === 0}
        >
          <option value="">-- Choisir un créneau --</option>
          {creneaux.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>
        {creneaux.length === 0 &&
          formData.dentisteId &&
          formData.serviceId &&
          formData.date && (
            <p style={{ color: "red" }}>
              Aucun créneau disponible pour ce choix
            </p>
          )}
      </div>

      {/* Détails */}
      <div>
        <label>Détails</label>
        <textarea
          name="details"
          value={formData.details}
          onChange={handleChange}
          placeholder="Saisir les détails du rendez-vous"
        />
      </div>

      {/* Boutons */}
      <div>
        <button type="submit" className="btn-save">
          Enregistrer
        </button>
        <button
          type="reset"
          className="btn-cancel"
          onClick={() =>
            setFormData({
              premiereVisite: false,
              defaut: "",
              dentisteId: "",
              serviceId: "",
              date: "",
              creneau: "",
              details: "",
            })
          }
        >
          Annuler
        </button>
      </div>
    </form>
  );
};

export default Rendezvous;
