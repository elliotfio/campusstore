import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <main className="container-page">
      <div className="card text-center">
        <h1 className="text-2xl font-bold">404</h1>
        <p className="mt-2 text-slate-600">Oups, cette page existe pas.</p>
        <Link to="/" className="btn-primary mt-4">
          Retour a l accueil
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
