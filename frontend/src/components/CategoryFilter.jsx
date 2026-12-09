export const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Groceries', 'Books', 'Other'];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="filter-bar">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          className={`chip ${active === cat ? 'chip-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
