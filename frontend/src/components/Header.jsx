export default function Header({ onAddProduct }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-icon">🛍️</span>
          <div>
            <h1>Product Store</h1>
            <p>Manage your catalog</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={onAddProduct}>
          + Add Product
        </button>
      </div>
    </header>
  );
}
