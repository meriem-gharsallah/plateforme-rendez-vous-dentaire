import React from "react";
import { Link } from "react-router-dom";
import banner from "../../assets/smile-banner.jpg";
import { StaggerTestimonials } from "../ui/stagger-testimonials";
import cabinetimg from "../../assets/cabinet.jpg";
import dent1 from "../../assets/dent1.png";
import dent2 from "../../assets/dent2.png";
import dent3 from "../../assets/dent3.png";

const Accueil = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <img src={banner} alt="sourire" className="hero-image" />
        <div className="hero-overlay">
          <h1>Un sourire en un clic</h1>
          <p>Simplifiez vos rendez-vous dentaires en toute confiance</p>
          <div className="hero-buttons">
            <Link to="/connexion" className="btn-primary">
              Se connecter
            </Link>
            <Link to="/rendezvous" className="btn-secondary">
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="bg-circle circle1"></div>
        <div className="bg-circle circle2"></div>
        <div className="bg-circle circle3"></div>

        <h2>Nos Services Dentaires</h2>
        <div className="services-grid">
          <div className="service-card">
            <img src={dent1} alt="Soins dentaires" className="service-icon" />
            <h3>Soins dentaires</h3>
            <p>Consultations et soins adaptés à chaque patient.</p>
          </div>

          <div className="service-card">
            <img
              src={dent2}
              alt="Chirurgie dentaire"
              className="service-icon"
            />
            <h3>Chirurgie dentaire</h3>
            <p>Interventions réalisées par des spécialistes.</p>
          </div>

          <div className="service-card">
            <img src={dent3} alt="Dents de sagesse" className="service-icon" />
            <h3>Dents de sagesse</h3>
            <p>Extraction sécurisée et suivi personnalisé.</p>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <h2 className="testimonials-title">Ce que nos patients disent</h2>

      <section
        className="testimonials-section py-16 w-full flex flex-col items-center relative"
        style={{
          backgroundImage: `url(${cabinetimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Titre */}

        {/* Wrapper du carousel */}
        <div className="testimonials-wrapper w-full max-w-6xl relative z-10">
          <StaggerTestimonials />
        </div>
      </section>
    </>
  );
};

export default Accueil;
