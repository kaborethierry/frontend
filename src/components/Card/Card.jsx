import React from "react";
import "./Card.css";

const Card = ({ icon, title, description, duration, audience }) => {
  return (
    <div className="conference-card">
      <div className="card-icon">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
      <p className="card-meta">
        <strong>Durée :</strong> {duration} <br />
        <strong>Public :</strong> {audience}
      </p>
      <button className="btn-reserve">Réserver</button>
    </div>
  );
};

export default Card;
