import { useState } from 'react';

const EMPTY_FORM = { communeCode: '', year: new Date().getFullYear(), again: false };

function TravelForm({ communes, onAdd }) {
  // Un seul state objet pour tout le formulaire
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // pas de rechargement de la page
    const commune = communes.find((c) => c.code === form.communeCode);
    onAdd({
      id: crypto.randomUUID(),
      communeCode: form.communeCode, // lien vers la commune affichée
      // nom et région gardés dans le voyage : la liste change avec le département
      nom: commune.nom,
      region: commune.region,
      year: Number(form.year), // un input renvoie toujours une chaîne
      again: form.again,
    });
    setForm(EMPTY_FORM); // le formulaire se vide
  }

  const isValid = form.communeCode !== '';

  return (
    <form className="travel-form" onSubmit={handleSubmit}>
      <label htmlFor="communeCode">Commune visitée</label>
      <select id="communeCode" name="communeCode" value={form.communeCode} onChange={handleChange}>
        <option value="">— Choisir une commune —</option>
        {communes.map((c) => (
          <option key={c.code} value={c.code}>{c.nom} ({c.region})</option>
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
