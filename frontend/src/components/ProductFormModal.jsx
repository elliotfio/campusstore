import { useEffect, useState } from 'react';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: '',
  imageUrl: ''
};

const ProductFormModal = ({ open, onClose, onSubmit, initialValue }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialValue) {
      setForm({
        name: initialValue.name || '',
        description: initialValue.description || '',
        price: initialValue.price ?? '',
        stock: initialValue.stock ?? '',
        category: initialValue.category || '',
        imageUrl: initialValue.imageUrl || ''
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialValue, open]);

  if (!open) {
    return null;
  }

  const handleChange = (event) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl">
        <h2 className="mb-4 text-xl font-semibold text-slate-900">
          {initialValue ? 'Modifier le produit' : 'Ajouter un produit'}
        </h2>

        <div className="grid gap-3">
          <input
            className="input"
            name="name"
            placeholder="Nom"
            value={form.name}
            onChange={handleChange}
            required
          />
          <textarea
            className="input min-h-24"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <div className="grid gap-3 md:grid-cols-2">
            <input
              className="input"
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Prix"
              value={form.price}
              onChange={handleChange}
              required
            />
            <input
              className="input"
              name="stock"
              type="number"
              min="0"
              placeholder="Stock"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>
          <input
            className="input"
            name="category"
            placeholder="Categorie"
            value={form.category}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            name="imageUrl"
            placeholder="URL image"
            value={form.imageUrl}
            onChange={handleChange}
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Annuler
          </button>
          <button type="submit" className="btn-primary">
            {initialValue ? 'Enregistrer' : 'Creer'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductFormModal;
