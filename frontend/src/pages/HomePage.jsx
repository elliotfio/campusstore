import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const loadProducts = async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.get('/products', {
        params: query ? { search: query } : {}
      });
      setProducts(response.data.items);
    } catch (err) {
      setError(err.response?.data?.message || 'On arrive pas a charger les produits');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    loadProducts(search);
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId, 1);
      alert('Produit ajoute');
    } catch (err) {
      alert(err.response?.data?.message || 'Petit bug panier');
    }
  };

  return (
    <main className="container-page">
      <section className="mb-6 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 p-6 text-white">
        <h1 className="text-3xl font-bold">CampusStore</h1>
        <p className="mt-2 text-sm text-brand-100">
        CampusStore est un mini site e-commerce en MERN.
Le but du projet était d'avoir une structure complète: auth, roles, CRUD produits, panier et commandes.
Un client peut mettre ses produits + acheter, et l'admin peut gérer derrière. 
        </p>
      </section>

      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <input
          type="text"
          className="input"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button className="btn-primary" type="submit">
          Chercher
        </button>
      </form>

      {error && <p className="mb-4 rounded-xl bg-rose-100 p-3 text-sm text-rose-700">{error}</p>}

      {loading ? (
        <p>Ca charge...</p>
      ) : products.length === 0 ? (
        <p>Aucun produit pour le moment.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={isAuthenticated ? handleAddToCart : null}
            />
          ))}
        </div>
      )}

      {!isAuthenticated && (
        <p className="mt-6 rounded-xl bg-slate-200 p-4 text-sm text-slate-700">
          Pour ajouter au panier et publier tes produits, connecte-toi ou cree un compte.{' '}
          <Link to="/login" className="font-semibold text-brand-700">
            Connexion
          </Link>
        </p>
      )}
    </main>
  );
};

export default HomePage;
