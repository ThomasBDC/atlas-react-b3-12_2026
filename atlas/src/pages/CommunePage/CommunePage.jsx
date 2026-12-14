import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import './CommunePage.css';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import { API_URL, toCommune } from '../../api';

const FIELDS = 'nom,code,codesPostaux,population,surface,centre,departement,region,epci';

function CommunePage({ favorites, onToggleFavorite, trips }) {
  // :code dans l'URL /communes/:code
  const { code } = useParams();
  const [details, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function loadCommune() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(`${API_URL}/communes/${code}?fields=${FIELDS}`);
        if (response.status === 404) {
          throw new Error(`Aucune commune ne porte le code ${code}.`);
        }
        if (!response.ok) {
          throw new Error(`Le serveur a répondu ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) setDetails(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCommune();
    return () => { ignore = true; };
  }, [code]);

  return (
    <main className="commune-page">
      <Link to="/communes" className="back">← Retour aux communes</Link>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <CommuneDetails
          details={details}
          isFavorite={favorites.some((f) => f.code === details.code)}
          onToggleFavorite={() => onToggleFavorite(toCommune(details))}
          visitYears={trips.filter((t) => t.communeCode === details.code).map((t) => t.year)}
        />
      )}
    </main>
  );
}

function CommuneDetails({ details, isFavorite, onToggleFavorite, visitYears }) {
  const population = details.population ?? 0;
  const surfaceKm2 = details.surface / 100; // l'API donne la surface en hectares
  const densite = surfaceKm2 > 0 ? Math.round(population / surfaceKm2) : null;
  const [longitude, latitude] = details.centre?.coordinates ?? [];

  return (
    <article className="card commune-detail">
      <div className="card-dep">
        <span className="dep-code">{details.departement.code}</span>
        <span>{details.departement.nom}</span>
      </div>
      <button
        type="button"
        className={isFavorite ? 'fav fav-on' : 'fav'}
        onClick={onToggleFavorite}
        aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <div className="card-body">
        <h2>{details.nom}</h2>
        <span className="badge">{details.region.nom}</span>
        {visitYears.length > 0 && (
          <p className="visited">✓ Visitée en {visitYears.join(', ')}</p>
        )}

        <dl className="facts">
          <dt>Population</dt>
          <dd>{population.toLocaleString('fr-FR')} habitants</dd>

          <dt>Superficie</dt>
          <dd>{surfaceKm2.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} km²</dd>

          {densite !== null && (
            <>
              <dt>Densité</dt>
              <dd>{densite.toLocaleString('fr-FR')} hab./km²</dd>
            </>
          )}

          <dt>Code INSEE</dt>
          <dd>{details.code}</dd>

          <dt>Codes postaux</dt>
          <dd>{details.codesPostaux.join(', ')}</dd>

          {details.epci && (
            <>
              <dt>Intercommunalité</dt>
              <dd>{details.epci.nom}</dd>
            </>
          )}

          {latitude !== undefined && (
            <>
              <dt>Coordonnées</dt>
              <dd>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=13/${latitude}/${longitude}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {latitude.toFixed(4)}, {longitude.toFixed(4)}
                </a>
              </dd>
            </>
          )}
        </dl>
      </div>
    </article>
  );
}

export default CommunePage;
