import { useState } from 'react'
import './App.css'
import CommuneGrid from './components/CommuneGrid/CommuneGrid';
import Header from './components/Header/Header';
import CommuneCard from './components/CommuneCard/CommuneCard';


function App() {
  return (
    <>
      <Header titre="Atlas des communes" sousTitre="3 communes pour commencer" />
      <main>
        <CommuneGrid>
         <CommuneCard nom="Paris" departement="Paris" codeDepartement="75"
            region="Île-de-France" population={2113705} />
          <CommuneCard nom="Lyon" departement="Rhône" codeDepartement="69"
            region="Auvergne-Rhône-Alpes" population={520774} />
          <CommuneCard nom="Marseille" departement="Bouches-du-Rhône" codeDepartement="13"
            region="Provence-Alpes-Côte d’Azur" population={877215} />
        </CommuneGrid>
      </main>
    </>
  )
}

export default App
