import './Header.css';


function Header({ titre, sousTitre, countFavorites }) {
  return (
    <header className="header">
      <h1>{titre}</h1>
      <p>{sousTitre}</p>
      <span className="fav-count">
        ★ {countFavorites} {countFavorites > 1 ? 'favoris' : 'favori'}
      </span>
    </header>
  );
}

export default Header;
