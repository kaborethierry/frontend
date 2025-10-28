import React from "react";
import "./Book.css";
import bookCover from "../../assets/images/book-cover.png"; // mets ton image de couverture ici

const Book = () => {
  return (
    <section className="book-section">
      {/* Couverture du livre */}
      <div className="book-cover">
        <span className="badge">Bestseller</span>
        <img src={bookCover} alt="Couverture du livre" />
      </div>

      {/* Texte descriptif */}
      <div className="book-content">
        <h2 className="book-title">Le Pouvoir de la Vision</h2>
        <h3 className="book-subtitle">Comment transformer vos rêves en réalité</h3>
        <p className="book-summary">
          Ce livre vous guide à travers des stratégies concrètes et inspirantes
          pour développer votre leadership, renforcer votre confiance et
          atteindre vos objectifs personnels et professionnels.
        </p>
        <p className="book-price">Prix : <strong>7000 FCFA</strong></p>
        <button className="btn-order">Commander maintenant</button>
      </div>
    </section>
  );
};

export default Book;
