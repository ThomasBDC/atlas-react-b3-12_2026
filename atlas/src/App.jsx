import { useState } from 'react'
import './App.css'
import CommuneGrid from './components/CommuneGrid/CommuneGrid';
import Header from './components/Header/Header';
import CommuneCard from './components/CommuneCard/CommuneCard';
import { communes } from './data/communes';


function App() {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(ville){
    setFavorites((prev) => {
      return prev.includes(ville)
        ? prev.filter((v) => v !== ville)//élément présent ? -> on l'enlève
        : [...prev, ville]//élément absent ? -> On l'ajoute
    });
  }

  return (
    <>
      <Header titre="Atlas des communes" sousTitre="3 communes pour commencer" countFavorites={favorites.length} />
      <main>
        <CommuneGrid>
          {communes.map((commune) => (
            <CommuneCard 
              key={commune.code}
              nom={commune.nom} departement={commune.departement} codeDepartement={commune.codeDepartement}
                        region={commune.region} population={commune.population}
                        isFavorite={favorites.includes(commune.code)}
                        onToggleFavorite={() => {toggleFavorite(commune.code)}}
                        />
          ))}
        </CommuneGrid>
      </main>
    </>
  )
}

export default App
