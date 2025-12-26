"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* =======================
   DATA
======================= */
const testimonials = [
  {
    tempId: 0,
    testimonial:
      "La prise de rendez-vous est très simple et rapide. J’ai trouvé un dentiste disponible en quelques minutes seulement. Service très pratique !",
    by: "Amel B.",
    imgSrc: "https://i.pravatar.cc/150?img=5",
  },
  {
    tempId: 1,
    testimonial:
      "Plateforme claire et bien organisée. J’ai pu choisir le service et le dentiste qui me convenaient sans stress.",
    by: "Youssef K.",
    imgSrc: "https://i.pravatar.cc/150?img=8",
  },
  {
    tempId: 2,
    testimonial:
      "Excellente expérience ! Les créneaux sont bien affichés et les confirmations sont immédiates. Je recommande vivement.",
    by: "Sana M.",
    imgSrc: "https://i.pravatar.cc/150?img=16",
  },
  {
    tempId: 3,
    testimonial:
      "Gain de temps énorme. Plus besoin d’appeler le cabinet, tout se fait en ligne facilement.",
    by: "Mohamed A.",
    imgSrc: "https://i.pravatar.cc/150?img=12",
  },
  {
    tempId: 4,
    testimonial:
      "Une solution moderne qui facilite vraiment l’accès aux soins dentaires.",
    by: "Ines R.",
    imgSrc: "https://i.pravatar.cc/150?img=17",
  },
];

/* =======================
   CARD
======================= */
interface TestimonialCardProps {
  testimonial: (typeof testimonials)[0];
  cardSize: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  testimonial,
  cardSize,
}) => (
  <div className="testimonial-card" style={{ width: cardSize }}>
    <img src={testimonial.imgSrc} alt={testimonial.by} />
    <p>"{testimonial.testimonial}"</p>
    <span>{testimonial.by}</span>
  </div>
);

/* =======================
   CAROUSEL
======================= */
export const StaggerTestimonials: React.FC = () => {
  const [cardSize, setCardSize] = useState(320);
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleCards = 3;
  const gap = 24;

  // duplication pour boucle infinie
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  /* Responsive card size */
  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth >= 1024) setCardSize(320);
      else if (window.innerWidth >= 768) setCardSize(280);
      else setCardSize(240);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  /* Autoplay */
  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* Reset invisible */
  useEffect(() => {
    if (offset === testimonials.length) {
      const el = containerRef.current;
      if (!el) return;

      el.style.transition = "none";
      setOffset(0);

      requestAnimationFrame(() => {
        el.style.transition = "transform 0.8s ease-in-out";
      });
    }
  }, [offset]);

  /* Boutons */
  const handleMove = (dir: number) => {
    setOffset((prev) => prev + dir);
  };

  return (
    <section className="testimonials-section relative overflow-hidden py-16">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/cabinet.jpg)" }}
      />
      <div className="absolute inset-0 bg-white/30" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <div
          ref={containerRef}
          className="testimonials-cards flex gap-6"
          style={{
            transform: `translateX(-${offset * (cardSize + gap)}px)`,
            transition: "transform 0.8s ease-in-out",
          }}
        >
          {duplicatedTestimonials.map((t, index) => (
            <TestimonialCard
              key={`${t.tempId}-${index}`}
              testimonial={t}
              cardSize={cardSize}
            />
          ))}
        </div>

        {/* Navigation */}
        <button className="carousel-button left" onClick={() => handleMove(-1)}>
          <ChevronLeft />
        </button>

        <button className="carousel-button right" onClick={() => handleMove(1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
};
