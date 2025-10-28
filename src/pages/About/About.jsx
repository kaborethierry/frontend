import React, { useEffect, useState } from "react";
import "./About.css";
import portrait from "../../assets/images/portrait.jpg"; // mets ton image portrait ici

const About = () => {
  const [counts, setCounts] = useState({
    conferences: 0,
    participants: 0,
    books: 0,
    years: 0,
  });

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(".about");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          animateCounts();
          window.removeEventListener("scroll", handleScroll);
        }
      }
    };

    const animateCounts = () => {
      const targets = { conferences: 120, participants: 5000, books: 2000, years: 10 };
      const duration = 2000;
      const start = performance.now();

      const step = (timestamp) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        setCounts({
          conferences: Math.floor(progress * targets.conferences),
          participants: Math.floor(progress * targets.participants),
          books: Math.floor(progress * targets.books),
          years: Math.floor(progress * targets.years),
        });
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="about">
      <div className="about-grid">
        {/* Photo portrait */}
        <div className="about-photo">
          <img src={portrait} alt="Leader portrait" />
        </div>

        {/* Texte + chiffres */}
        <div className="about-text">
          <h2>À Propos de Moi</h2>
          <p>
            Je suis un conférencier passionné, formateur et auteur, dédié à
            inspirer et transformer des milliers de personnes à travers mes
            interventions, mes formations et mes ouvrages.
          </p>

          <div className="about-stats">
            <div className="stat">
              <span className="number">{counts.conferences}+</span>
              <p>Conférences</p>
            </div>
            <div className="stat">
              <span className="number">{counts.participants}+</span>
              <p>Participants formés</p>
            </div>
            <div className="stat">
              <span className="number">{counts.books}+</span>
              <p>Livres vendus</p>
            </div>
            <div className="stat">
              <span className="number">{counts.years}+</span>
              <p>Années d'expérience</p>
            </div>
          </div>

          <button className="btn-about">En savoir plus</button>
        </div>
      </div>
    </section>
  );
};

export default About;
