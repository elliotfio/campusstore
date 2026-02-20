import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? 'rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white'
      : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200';

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-brand-700">
          CampusStore
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={linkClass}>
            Boutique
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Mes produits
              </NavLink>
              <NavLink to="/cart" className={linkClass}>
                Panier ({itemCount})
              </NavLink>
              <NavLink to="/orders" className={linkClass}>
                Commandes
              </NavLink>
              {user?.role === 'admin' && (
                <NavLink to="/admin/orders" className={linkClass}>
                  Admin commandes
                </NavLink>
              )}
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-slate-600 md:block">
                {user.name} ({user.role})
              </span>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Deconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Connexion
              </Link>
              <Link to="/register" className="btn-primary">
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
