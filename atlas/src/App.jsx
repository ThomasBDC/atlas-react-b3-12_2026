import { useEffect, useState } from 'react'
import './App.css'
import CommuneGrid from './components/CommuneGrid/CommuneGrid';
import Header from './components/Header/Header';
import TravelForm from './components/Travel/TravelForm/TravelForm';
import TravelList from './components/Travel/TravelList/TravelList';
import DepartementSelect from './components/DepartementSelect';

const API_URL = 'https://geo.api.gouv.fr';
const FIELDS = 'nom,code,population,departement,region';

function toCommune(c) {
  return {
    code: c.code,
    nom: c.nom,
    population: c.population ?? 0,
    codeDepartement: c.departement.code,
    departement: c.departement.nom,
    region: c.region.nom,
  };
}

// Minuscules et sans accents, pour que « meen » trouve « Saint-Méen ».
function normaliser(texte) {
  return texte.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function App() {
  const [favorites, setFavorites] = useState([]);
  const [trips, setTrips] = useState([]);
  const [codeDepartement, setCodeDepartement] = useState('35');
  const [communes, setCommunes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState('');

  const terme = normaliser(recherche.trim());
  const communesVisibles = communes.filter((c) =>
    normaliser(c.nom).includes(terme)
  );

  useEffect(() =>{
    document.title = `Atlas - ${favorites.length} favoris`
  }, [favorites])

  useEffect(() => {
    let ignore = false;
    async function loadCommunes() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(`${API_URL}/departements/${codeDepartement}/communes?fields=${FIELDS}`);
        if (!response.ok) {
          throw new Error(`Le serveur a répondu ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) setCommunes(data.map(toCommune));
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    loadCommunes();
    return () => { ignore = true; };
  }, [codeDepartement]);

  let favoritePopulation = 0;
  favorites.forEach(c => {
    favoritePopulation += c.population;
  });

  function toggleFavorite(commune) {
    setFavorites((prev) =>
      prev.some((c) => c.code === commune.code)
        ? prev.filter((c) => c.code !== commune.code)
        : [...prev, commune]
    );
  }

  function handleDepartementChange(code) {
    setCodeDepartement(code);
    setRecherche('');
  }

  function addTrip(trip) {
    setTrips((prev) => [...prev, trip]);
  }

  function removeTrip(id) {
    setTrips((prev) => prev.filter((trip) => trip.id !== id));
  }

  return (
    <>
      <Header titre="Atlas des communes"
      sousTitre={`Population cumulée des favoris : ${favoritePopulation.toLocaleString('fr-FR')} habitants`}
      countFavorites={favorites.length} />
      <main>
        <DepartementSelect value={codeDepartement} onChange={handleDepartementChange} />
        <input
          type="search"
          placeholder="Rechercher une commune"
          aria-label="Rechercher une commune"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <CommuneGrid
          communes={communesVisibles}
          isLoading={isLoading}
          error={error}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          trips={trips} />

        <section className="travel">
          <h2>Carnet de visites</h2>
          <div className="travel-cols">
            <TravelForm communes={communes} onAdd={addTrip} />
            <TravelList trips={trips} onRemove={removeTrip} />
          </div>
        </section>
      </main>
    </>
  )
}

export default App
