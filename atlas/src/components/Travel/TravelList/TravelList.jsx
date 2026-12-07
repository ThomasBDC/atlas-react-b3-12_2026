import './TravelList.css'


function TravelList({ trips, onRemove }) {
  return (
    <div className="travel-list">
      <h3>{trips.length} {trips.length > 1 ? 'communes visitées' : 'commune visitée'}</h3>
      <ul>
        {trips.map((trip) => (
          <li key={trip.id}>
            <div>
              <strong>{trip.commune}</strong>
              <span className="meta">
                {trip.region} · {trip.year}
                {trip.again && <span className="badge">J'y retournerais</span>}
              </span>
            </div>
            <button type="button" className="btn-link" onClick={() => onRemove(trip.id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TravelList;
