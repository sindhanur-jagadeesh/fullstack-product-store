import { useState } from 'react';

const EMPTY_FORM = {
  name: '',
  description: '',
  price: '',
  category: 'Electronics',
  quantity: '',
};

export const PRODUCT_CATEGORIES = ['Electronics', 'Clothing', 'Groceries', 'Books', 'Other'];

export default function ProductForm({ initial, onSubmit, onClose }) {
  const [form, setForm] = useState(() =>
    initial ? { ...EMPTY_FORM, ...initial } : { ...EMPTY_FORM }
  );
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Product name is required.');
      return;
    }
    const price = Number(form.price);
    if (form.price === '' || Number.isNaN(price) || price < 0) {
      setError('Please enter a valid price (0 or more).');
      return;
    }
    const quantity = Number(form.quantity);
    if (form.quantity === '' || Number.isNaN(quantity) || quantity < 0) {
      setError('Please enter a valid quantity (0 or more).');
      return;
    }

    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price,
      category: form.category,
      quantity,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? 'Edit Product' : 'Add Product'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span>Name *</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Dell Inspiron 15"
            />
          </label>

          <label className="field">
            <span>Description</span>
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
              placeholder="Short description of the product"
            />
          </label>

          <div className="form-row">
            <label className="field">
              <span>Price (₹) *</span>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                placeholder="0.00"
              />
            </label>

            <label className="field">
              <span>Quantity *</span>
              <input
                type="number"
                name="quantity"
                min="0"
                step="1"
                value={form.quantity}
                onChange={handleChange}
                placeholder="0"
              />
            </label>
          </div>

          <label className="field">
            <span>Category</span>
            <select name="category" value={form.category} onChange={handleChange}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {initial ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
