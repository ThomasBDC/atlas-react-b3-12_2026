import './TravelList.css'
import { communes } from '../../../data/communes'


function TravelList({ trips, onRemove }) {
  return (
    <div className="travel-list">
      <h3>{trips.length} {trips.length > 1 ? 'communes visitées' : 'commune visitée'}</h3>
      <ul>
        {trips.map((trip) => {
          const commune = communes.find((c) => c.code === trip.communeCode);
          return (
            <li key={trip.id}>
              <div>
                <strong>{commune?.nom}</strong>
                <span className="meta">
                  {commune?.region} · {trip.year}
                  {trip.again && <span className="badge">J'y retournerais</span>}
                </span>
              </div>
              <button type="button" className="btn-link" onClick={() => onRemove(trip.id)}>
                Supprimer
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TravelList;
