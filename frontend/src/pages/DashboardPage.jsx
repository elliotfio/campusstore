import { useEffect, useState } from 'react';
import apiClient from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductFormModal from '../components/ProductFormModal.jsx';

const DashboardPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.get('/products/mine');
      setProducts(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'bug au chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setOpenModal(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setOpenModal(true);
  };

  const handleSubmit = async (payload) => {
    try {
      if (editingProduct) {
        await apiClient.put(`/products/${editingProduct._id}`, payload);
      } else {
        await apiClient.post('/products', payload);
      }
      setOpenModal(false);
      setEditingProduct(null);
      await loadProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'bug en sauvegarde');
    }
  };

  const handleDelete = async (productId) => {
    const ok = window.confirm('Supprimer ce produit ?');
    if (!ok) {
      return;
    }

    try {
      await apiClient.delete(`/products/${productId}`);
      await loadProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'bug en suppression');
    }
  };

  return (
    <main className="container-page">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mes produits</h1>
        <button type="button" className="btn-primary" onClick={handleOpenCreate}>
          Ajouter un produit
        </button>
      </div>

      {error && <p className="mb-4 rounded-xl bg-rose-100 p-3 text-sm text-rose-700">{error}</p>}

      {loading ? (
        <p>Ca charge...</p>
      ) : products.length === 0 ? (
        <p>T as pas encore de produit.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              canManage
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <ProductFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit}
        initialValue={editingProduct}
      />
    </main>
  );
};

export default DashboardPage;
