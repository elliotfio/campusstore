import { useEffect, useState } from 'react';
import apiClient from '../api/client.js';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.get('/orders');
      setOrders(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Bug coté admin');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <main className="container-page">
      <h1 className="mb-6 text-2xl font-bold">Commandes (admin)</h1>

      {error && <p className="mb-4 rounded-xl bg-rose-100 p-3 text-sm text-rose-700">{error}</p>}

      {loading ? (
        <p>chargement...</p>
      ) : orders.length === 0 ? (
        <p>Aucune commande pour l instant.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order._id} className="card">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">Commande #{order._id.slice(-6)}</p>
                  <p className="text-sm text-slate-600">
                    Client: {order.user?.name} ({order.user?.email})
                  </p>
                </div>

                <select
                  className="input w-44"
                  value={order.status}
                  onChange={() => alert('Maj statut pas finie cote front')}
                >
                  <option value={order.status}>{order.status}</option>
                </select>
              </div>

              <p className="text-sm font-medium">Total: {order.totalAmount.toFixed(2)} EUR</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {order.items.map((item) => (
                  <li key={`${order._id}-${item.product}`}>
                    {item.name} x{item.quantity}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default AdminOrdersPage;
