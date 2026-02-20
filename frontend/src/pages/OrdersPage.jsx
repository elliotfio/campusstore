import { useState } from 'react';

const OrdersPage = () => {
  const [orders] = useState([]);

  return (
    <main className="container-page">
      <h1 className="mb-6 text-2xl font-bold">Mes commandes</h1>

      {orders.length === 0 ? (
        <p>Aucune commande.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order._id} className="card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-500">Commande #{order._id.slice(-6)}</p>
                <span className="rounded-md bg-slate-200 px-2 py-1 text-xs font-semibold uppercase tracking-wide">
                  {order.status}
                </span>
              </div>

              <p className="mt-2 text-sm font-medium">Total: {order.totalAmount.toFixed(2)} EUR</p>

              <ul className="mt-3 space-y-1 text-sm text-slate-700">
                {order.items.map((item) => (
                  <li key={`${order._id}-${item.product}`}>
                    {item.name} x{item.quantity} - {(item.price * item.quantity).toFixed(2)} EUR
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

export default OrdersPage;
