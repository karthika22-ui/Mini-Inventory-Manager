import ProductTable from '../components/ProductTable.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import { CategoryIconBadge } from '../components/CategoryIcon.jsx';
import { CATEGORIES, getCategoryTheme } from '../services/categoryCatalog.js';

export default function ProductsPage({
  products,
  isLoading,
  error,
  searchTerm,
  selectedCategory,
  categorySummary,
  totalProductsCount,
  onSearchChange,
  onClearSearch,
  onSelectCategory,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onAdjustStock,
  updatingStockId,
  onRetry,
}) {
  const countByCategory = new Map(
    (categorySummary || []).map((item) => [item.category, item.productCount])
  );

  const categoryCards = CATEGORIES.map((cat) => ({
    ...cat,
    count: countByCategory.get(cat.name) ?? 0,
  }));

  for (const item of categorySummary || []) {
    if (!CATEGORIES.some((cat) => cat.name === item.category)) {
      categoryCards.push({
        ...getCategoryTheme(item.category),
        count: item.productCount,
      });
    }
  }

  const activeCategoryLabel = selectedCategory || 'All Products';

  return (
    <div className="page-stack page-enter">
      <div className="page-header">
        <div>
          <span className="eyebrow-pill">Catalog &amp; Stock Control</span>
          <h2 className="page-header__title">
            {selectedCategory ? selectedCategory : 'All Products'}
          </h2>
          <p className="page-header__subtitle">
            Browse by category, search items, adjust stock quantities, or add new products.
          </p>
        </div>
        <div className="page-header__actions">
          {selectedCategory && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onSelectCategory('')}
            >
              ← Back to All Categories
            </button>
          )}
          <button type="button" className="btn btn--primary" onClick={onAddClick}>
            + Add Product
          </button>
        </div>
      </div>

      <section className="panel category-browser" aria-label="Product categories">
        <div className="category-browser__header">
          <h3 className="category-browser__title">Filter by Category</h3>
          {selectedCategory && (
            <button
              type="button"
              className="link-btn"
              onClick={() => onSelectCategory('')}
            >
              Show All Products ({totalProductsCount})
            </button>
          )}
        </div>

        <div className="category-cards-grid">
          <button
            type="button"
            className={`category-card ${
              selectedCategory === '' ? 'category-card--active' : ''
            }`}
            style={{ '--cat-accent': '#2563EB' }}
            onClick={() => onSelectCategory('')}
            aria-pressed={selectedCategory === ''}
          >
            <CategoryIconBadge category="All" size={16} />
            <span className="category-card__name">All Products</span>
            <span className="category-card__count">{totalProductsCount}</span>
          </button>

          {categoryCards.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                className={`category-card ${isActive ? 'category-card--active' : ''}`}
                style={{ '--cat-accent': cat.accent }}
                onClick={() => onSelectCategory(cat.name)}
                aria-pressed={isActive}
              >
                <CategoryIconBadge category={cat.name} size={16} />
                <span className="category-card__name">{cat.name}</span>
                <span className="category-card__count">{cat.count}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="panel toolbar" aria-label="Search products">
        <div className="search-box">
          <span className="search-box__icon" aria-hidden="true">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <label htmlFor="product-search" className="sr-only">
            Search products by name
          </label>
          <input
            id="product-search"
            type="search"
            className="form-input search-box__input"
            placeholder={
              selectedCategory
                ? `Search in ${selectedCategory}...`
                : 'Search products by name...'
            }
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          {searchTerm.trim() && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={onClearSearch}
            >
              Clear
            </button>
          )}
        </div>
        <p className="toolbar__count" aria-live="polite">
          {isLoading
            ? 'Updating list...'
            : `${products.length} ${
                products.length === 1 ? 'product' : 'products'
              } in ${activeCategoryLabel}`}
        </p>
      </section>

      {error && (
        <div className="error-stack">
          <StatusBanner type="error" message={error} />
          <div>
            <button type="button" className="btn btn--secondary btn--sm" onClick={onRetry}>
              Retry
            </button>
          </div>
        </div>
      )}

      <ProductTable
        products={products}
        isLoading={isLoading}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        onClearSearch={onClearSearch}
        onClearCategory={() => onSelectCategory('')}
        onAddClick={onAddClick}
        onEdit={onEditClick}
        onDelete={onDeleteClick}
        onAdjustStock={onAdjustStock}
        updatingStockId={updatingStockId}
      />
    </div>
  );
}
