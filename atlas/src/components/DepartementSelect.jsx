import { useEffect, useState } from 'react';

const API_URL = 'https://geo.api.gouv.fr';

// Bonus : la liste des départements vient elle aussi de l'API
function DepartementSelect({ value, onChange }) {
  const [departements, setDepartements] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/departements`)
      .then((response) => {
        if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`);
        return response.json();
      })
      .then(setDepartements)
      .catch((err) => setError(err.message));
  }, []); // une seule fois, au premier affichage

  return (
    <div className="filter">
      <label htmlFor="departement">Département</label>
      <select
        id="departement"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={departements.length === 0}
      >
        {departements.length === 0 && <option value={value}>{value}</option>}
        {departements.map((d) => (
          <option key={d.code} value={d.code}>
            {d.code} · {d.nom}
          </option>
        ))}
      </select>
      {error && <span className="filter-error">Liste indisponible ({error})</span>}
    </div>
  );
}

export default DepartementSelect;
