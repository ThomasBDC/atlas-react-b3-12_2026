import { useEffect, useState } from 'react'
import './App.css'
import CommuneGrid from './components/CommuneGrid/CommuneGrid';
import Header from './components/Header/Header';
import CommuneCard from './components/CommuneCard/CommuneCard';
import TravelForm from './components/Travel/TravelForm/TravelForm';
import TravelList from './components/Travel/TravelList/TravelList';
import { communes } from './data/communes';


function App() {
  const [favorites, setFavorites] = useState([]);
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({ population: 0 });
  const favoriteCommunes = communes.filter(c => favorites.includes(c.code));

  useEffect(() =>{
    document.title = `Atlas - ${favorites.length} favoris`
    console.log("effect appelé")
  }, [favorites])

  let favoritePopulation = 0;
  favoriteCommunes.forEach(c => {
    favoritePopulation += c.population;
  });

  function toggleFavorite(code) {
    setFavorites((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  }

  function addTrip(trip) {
    setTrips((prev) => [...prev, trip]);
  }

  function removeTrip(id) {
    setTrips((prev) => prev.filter((trip) => trip.id !== id));
  }
  
  function toggleFavorite(ville){
    setFavorites((prev) => {
      return prev.includes(ville)
        ? prev.filter((v) => v !== ville)//élément présent ? -> on l'enlève
        : [...prev, ville]//élément absent ? -> On l'ajoute
    });
  }

  return (
    <>
      <Header titre="Atlas des communes" 
      sousTitre={`Population cumulée des favoris : ${favoritePopulation.toLocaleString('fr-FR')} habitants`}
      countFavorites={favorites.length} />
      <main>
        <CommuneGrid>
          {communes.map((commune) => (
            <CommuneCard 
              key={commune.code}
              nom={commune.nom} departement={commune.departement} codeDepartement={commune.codeDepartement}
                        region={commune.region} population={commune.population}
                        isFavorite={favorites.includes(commune.code)}
                        onToggleFavorite={() => {toggleFavorite(commune.code)}}
                        visitYears={trips.filter((t) => t.communeCode === commune.code).map((t) => t.year)}
                        />
          ))}
        </CommuneGrid>

        <section className="travel">
          <h2>Carnet de visites</h2>
          <div className="travel-cols">
            <TravelForm onAdd={addTrip} />
            <TravelList trips={trips} onRemove={removeTrip} />
          </div>
        </section>
      </main>
    </>
  )
}

export default App
