import CommuneCard from "../CommuneCard/CommuneCard";
import Loader from "../Loader";
import ErrorMessage from "../ErrorMessage";

function CommuneGrid({ communes, isLoading, error, favorites, onToggleFavorite, trips }){
    if (isLoading) return <Loader />;
    if (error) return <ErrorMessage message={error} />;
    if (communes.length === 0) return <p className="empty">Aucune commune trouvée.</p>;
    return(
        <section className="grid">
            {communes.map((commune) => (
            <CommuneCard
              key={commune.code}
              code={commune.code} nom={commune.nom} departement={commune.departement} codeDepartement={commune.codeDepartement}
                        region={commune.region} population={commune.population}
                        isFavorite={favorites.some((f) => f.code === commune.code)}
                        onToggleFavorite={() => {onToggleFavorite(commune)}}
                        visitYears={trips.filter((t) => t.communeCode === commune.code).map((t) => t.year)}
                        />
          ))}
        </section>
    );
}

export default CommuneGrid;
