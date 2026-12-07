import './CommuneCard.css';
import { useState } from 'react';

function CommuneCard({ nom, departement, codeDepartement, region, population, isFavorite, onToggleFavorite, visitYears = [] }) {

  return (
    <article className="card">
      <div className="card-dep">
        <span className="dep-code">{codeDepartement}</span>
        <span>{departement}</span>
      </div>
      <button
        type="button"
        className={isFavorite ? 'fav fav-on' : 'fav'}
        onClick={onToggleFavorite}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <div className="card-body">
        <h2>{nom}</h2>
        <p>{population.toLocaleString('fr-FR')} habitants</p>
        <span className="badge">{region}</span>
        {visitYears.length > 0 && (
          <p className="visited">✓ Visitée en {visitYears.join(', ')}</p>
        )}
      </div>
    </article>
  );
}

export default CommuneCard;
