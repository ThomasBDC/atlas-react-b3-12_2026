import CommuneGrid from '../components/CommuneGrid/CommuneGrid';
import DepartementSelect from '../components/DepartementSelect';
import TravelForm from '../components/Travel/TravelForm/TravelForm';
import TravelList from '../components/Travel/TravelList/TravelList';

function CommuneListPage({
  codeDepartement, onDepartementChange,
  recherche, onRechercheChange,
  communes, communesVisibles, isLoading, error,
  favorites, onToggleFavorite,
  trips, onAddTrip, onRemoveTrip,
}) {
  return (
    <main>
      <DepartementSelect value={codeDepartement} onChange={onDepartementChange} />
      <input
        type="search"
        placeholder="Rechercher une commune"
        aria-label="Rechercher une commune"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />
      <CommuneGrid
        communes={communesVisibles}
        isLoading={isLoading}
        error={error}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        trips={trips} />

      <section className="travel">
        <h2>Carnet de visites</h2>
        <div className="travel-cols">
          <TravelForm communes={communes} onAdd={onAddTrip} />
          <TravelList trips={trips} onRemove={onRemoveTrip} />
        </div>
      </section>
    </main>
  );
}

export default CommuneListPage;
