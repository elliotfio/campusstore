const ProductCard = ({ product, canManage, onEdit, onDelete, onAddToCart }) => {
  return (
    <article className="card flex h-full flex-col">
      <div className="mb-3 overflow-hidden rounded-xl bg-slate-100">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-48 w-full object-cover" />
        ) : (
          <div className="flex h-48 items-center justify-center text-slate-400">Pas d image</div>
        )}
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-1 line-clamp-3 text-sm text-slate-600">{product.description}</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="rounded-md bg-brand-50 px-2 py-1 font-medium text-brand-700">
            {product.category}
          </span>
          <span className="font-semibold text-slate-900">{product.price.toFixed(2)} EUR</span>
        </div>
        <p className="mt-2 text-xs text-slate-500">Stock: {product.stock}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {onAddToCart && (
          <button type="button" className="btn-primary" onClick={() => onAddToCart(product._id)}>
            Ajouter au panier
          </button>
        )}

        {canManage && (
          <>
            <button type="button" className="btn-secondary" onClick={() => onEdit(product)}>
              Modifier
            </button>
            <button type="button" className="btn-danger" onClick={() => onDelete(product._id)}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
