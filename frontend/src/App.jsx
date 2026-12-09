import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductForm from './components/ProductForm.jsx';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from './api.js';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState('');

  // Show a temporary toast message
  const showToast = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 3000);
  }, []);

  // Load products from the backend
  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Could not load products.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const handleSubmit = async (data) => {
    try {
      if (editing) {
        await updateProduct(editing._id, data);
        showToast('Product updated ✅');
      } else {
        await createProduct(data);
        showToast('Product added ✅');
      }
      closeModal();
      loadProducts();
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(product._id);
      showToast('Product deleted 🗑️');
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
    } catch (err) {
      setError(err.message || 'Could not delete product.');
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <Header onAddProduct={openAdd} />

      <main className="main">
        <div className="toolbar">
          <input
            type="search"
            className="search-input"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {error && (
          <div className="banner banner-error">
            {error}
            <button className="btn btn-ghost btn-sm" onClick={loadProducts}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="state">Loading products…</div>
        ) : filteredProducts.length === 0 ? (
          <div className="state">
            {products.length === 0
              ? 'No products yet. Add your first product! 🚀'
              : 'No products match your filters.'}
          </div>
        ) : (
          <div className="grid">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {modalOpen && (
        <ProductForm
          initial={editing}
          onSubmit={handleSubmit}
          onClose={closeModal}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
