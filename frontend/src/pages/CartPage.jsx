import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const CartPage = () => {
  const { cart, total, updateQuantity, removeItem, clearCart } = useCart();
  const [address, setAddress] = useState({
    fullName: '',
    street: '',
    city: '',
    postalCode: '',
    country: ''
  });

  const handleAddressChange = (event) => {
    setAddress((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    alert('Paiement pas fini pour le moment');
  };

  return (
    <main className="container-page">
      <h1 className="mb-6 text-2xl font-bold">Mon panier</h1>

      {!cart.items?.length ? (
        <p>Ton panier est vide.</p>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
          <section className="space-y-3">
            {cart.items.map((item) => (
              <article key={item.product?._id || item.product} className="card flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-semibold">{item.product?.name || 'Produit supprime'}</h2>
                  <p className="text-sm text-slate-600">
                    Prix: {(item.product?.price ?? item.priceSnapshot).toFixed(2)} EUR
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max={item.product?.stock || 999}
                    value={item.quantity}
                    className="input w-20"
                    onChange={(event) =>
                      updateQuantity(item.product?._id || item.product, Number(event.target.value)).catch((err) =>
                        alert(err.response?.data?.message || 'Bug quantite')
                      )
                    }
                  />
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() =>
                      removeItem(item.product?._id || item.product).catch((err) =>
                        alert(err.response?.data?.message || 'Bug suppression')
                      )
                    }
                  >
                    Retirer
                  </button>
                </div>
              </article>
            ))}

            <button type="button" className="btn-secondary" onClick={() => clearCart()}>
              Vider le panier
            </button>
          </section>

          <aside className="card h-fit">
            <h2 className="text-lg font-semibold">Paiement</h2>
            <p className="mt-2 text-sm text-slate-700">Total: {total.toFixed(2)} EUR</p>

            <form className="mt-4 grid gap-2" onSubmit={submitOrder}>
              <input
                className="input"
                name="fullName"
                placeholder="Nom complet"
                value={address.fullName}
                onChange={handleAddressChange}
                required
              />
              <input
                className="input"
                name="street"
                placeholder="Adresse"
                value={address.street}
                onChange={handleAddressChange}
                required
              />
              <input
                className="input"
                name="city"
                placeholder="Ville"
                value={address.city}
                onChange={handleAddressChange}
                required
              />
              <input
                className="input"
                name="postalCode"
                placeholder="Code postal"
                value={address.postalCode}
                onChange={handleAddressChange}
                required
              />
              <input
                className="input"
                name="country"
                placeholder="Pays"
                value={address.country}
                onChange={handleAddressChange}
                required
              />
              <button className="btn-primary" type="submit">
                Passer commande
              </button>
            </form>
          </aside>
        </div>
      )}
    </main>
  );
};

export default CartPage;
