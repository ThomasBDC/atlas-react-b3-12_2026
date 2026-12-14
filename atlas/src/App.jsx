import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router'
import './App.css'
import Header from './components/Header/Header';
import CommuneListPage from './pages/CommuneListPage';
import CommunePage from './pages/CommunePage/CommunePage';
import NotFoundPage from './pages/NotFoundPage';
import { API_URL, toCommune } from './api';

const FIELDS = 'nom,code,population,departement,region';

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
      <Routes>
        <Route path="/" element={<Navigate to="/communes" replace />} />
        <Route path="/communes">
          <Route index element={
            <CommuneListPage
              codeDepartement={codeDepartement}
              onDepartementChange={handleDepartementChange}
              recherche={recherche}
              onRechercheChange={setRecherche}
              communes={communes}
              communesVisibles={communesVisibles}
              isLoading={isLoading}
              error={error}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              trips={trips}
              onAddTrip={addTrip}
              onRemoveTrip={removeTrip} />
          } />
          <Route path=":code" element={
            <CommunePage
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              trips={trips} />
          } />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
