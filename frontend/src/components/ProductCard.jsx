const CATEGORY_ICONS = {
  Electronics: '💻',
  Clothing: '👕',
  Groceries: '🛒',
  Books: '📚',
  Other: '📦',
};

export default function ProductCard({ product, onEdit, onDelete }) {
  const inStock = product.quantity > 0;

  return (
    <div className="card">
      <div className="card-top">
        <span className="card-icon">{CATEGORY_ICONS[product.category] || '📦'}</span>
        <span className={`badge ${inStock ? 'badge-stock' : 'badge-out'}`}>
          {inStock ? `In stock (${product.quantity})` : 'Out of stock'}
        </span>
      </div>

      <h3 className="card-title">{product.name}</h3>
      {product.description && <p className="card-desc">{product.description}</p>}

      <div className="card-meta">
        <span className="card-category">{product.category}</span>
        <span className="card-price">₹{Number(product.price).toLocaleString('en-IN')}</span>
      </div>

      <div className="card-actions">
        <button className="btn btn-ghost" onClick={() => onEdit(product)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(product)}>
          Delete
        </button>
      </div>
    </div>
  );
}
