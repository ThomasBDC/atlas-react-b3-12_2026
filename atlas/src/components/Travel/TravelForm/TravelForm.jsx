import { useState } from 'react';
import { regions } from '../../../data/communes';

const EMPTY_FORM = { commune: '', region: 'Bretagne', year: new Date().getFullYear(), again: false };

function TravelForm({ onAdd }) {
  // Un seul state objet pour tout le formulaire
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // pas de rechargement de la page
    onAdd({
      id: crypto.randomUUID(),
      commune: form.commune.trim(),
      region: form.region,
      year: Number(form.year), // un input renvoie toujours une chaîne
      again: form.again,
    });
    setForm(EMPTY_FORM); // le formulaire se vide
  }

  const isValid = form.commune.trim() !== '';

  return (
    <form className="travel-form" onSubmit={handleSubmit}>
      <label htmlFor="commune">Commune visitée</label>
      <input id="commune" name="commune" type="text" placeholder="ex. Saint-Malo"
        value={form.commune} onChange={handleChange} />

      <label htmlFor="region">Région</label>
      <select id="region" name="region" value={form.region} onChange={handleChange}>
        {regions.map((region) => (
          <option key={region} value={region}>{region}</option>
        ))}
      </select>

      <label htmlFor="year">Année de visite</label>
      <input id="year" name="year" type="number" min="1950" max="2026"
        value={form.year} onChange={handleChange} />

      <label className="check">
        <input name="again" type="checkbox" checked={form.again} onChange={handleChange} />
        J'y retournerais
      </label>

      <button type="submit" className="btn" disabled={!isValid}>
        Ajouter au carnet
      </button>
    </form>
  );
}

export default TravelForm;
