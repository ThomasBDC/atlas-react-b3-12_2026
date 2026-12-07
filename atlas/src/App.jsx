import { useState } from 'react'
import './App.css'
import CommuneGrid from './components/CommuneGrid/CommuneGrid';
import Header from './components/Header/Header';
import CommuneCard from './components/CommuneCard/CommuneCard';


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
         <CommuneCard nom="Paris" departement="Paris" codeDepartement="75"
            region="Île-de-France" population={2113705}
            isFavorite={favorites.includes('75056')}
            onToggleFavorite={() => {toggleFavorite('75056')}}
            />
          <CommuneCard nom="Lyon" departement="Rhône" codeDepartement="69"
            region="Auvergne-Rhône-Alpes" population={520774}
            isFavorite={favorites.includes('69000')}
            onToggleFavorite={() => {toggleFavorite('69000')}}
             />
          <CommuneCard nom="Marseille" departement="Bouches-du-Rhône" codeDepartement="13"
            region="Provence-Alpes-Côte d’Azur" population={877215} 
            isFavorite={favorites.includes('13000')}
            onToggleFavorite={() => {toggleFavorite('13000')}}/>
        </CommuneGrid>
      </main>
    </>
  )
}

export default App
