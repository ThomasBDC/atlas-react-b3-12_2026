import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <main>
      <p className="empty">
        Cette page n'existe pas. <Link to="/communes">Retour aux communes</Link>
      </p>
    </main>
  );
}

export default NotFoundPage;
