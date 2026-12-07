import './CommuneCard.css';
import { useState } from 'react';

function CommuneCard({ nom, departement, codeDepartement, region, population }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="card">
      <div className="card-dep">
        <span className="dep-code">{codeDepartement}</span>
        <span>{departement}</span>
      </div>
      <button
        type="button"
        className={isFavorite ? 'fav fav-on' : 'fav'}
        onClick={() => {setIsFavorite(!isFavorite)}}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <div className="card-body">
        <h2>{nom}</h2>
        <p>{population.toLocaleString('fr-FR')} habitants</p>
        <span className="badge">{region}</span>
      </div>
    </article>
  );
}

export default CommuneCard;
