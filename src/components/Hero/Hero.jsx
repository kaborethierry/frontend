import React from "react";
import "./Hero.css";
import heroImage from "../../assets/images/hero.jpg"; // mets ton image dans src/assets/images/hero.jpg

const Hero = () => {
  return (
    <section className="hero">
      {/* Overlay de particules */}
      <div className="particles"></div>

      {/* Contenu principal */}
      <div className="hero-content">
        <div className="hero-text">
          <h1>Transformez Votre Vision en Réalité</h1>
          <h2>Conférencier • Formateur • Auteur</h2>

          <div className="hero-buttons">
            <button className="btn btn-primary">Découvrir mes conférences</button>
            <button className="btn btn-outline">Commander le livre</button>
            <button className="btn btn-blue">Me contacter</button>
          </div>
        </div>

        {/* Image du Leader */}
        <div className="hero-image">
          <img src={heroImage} alt="Leader" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
