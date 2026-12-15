import { CategoryIconBadge } from '../components/CategoryIcon.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import { CATEGORIES, getCategoryTheme } from '../services/categoryCatalog.js';

export default function CategoriesPage({
  metrics,
  isLoading,
  error,
  onRetry,
  onSelectCategory,
  onAddProduct,
}) {
  const summaryMap = new Map(
    (metrics.categorySummary || []).map((item) => [item.category, item])
  );

  const categoryCards = CATEGORIES.map((cat) => {
    const stats = summaryMap.get(cat.name);
    return {
      ...cat,
      productCount: stats?.productCount ?? 0,
      totalStock: stats?.totalStock ?? 0,
      lowStockCount: stats?.lowStockCount ?? 0,
      outOfStockCount: stats?.outOfStockCount ?? 0,
    };
  });

  for (const item of metrics.categorySummary || []) {
    if (!CATEGORIES.some((cat) => cat.name === item.category)) {
      categoryCards.push({
        ...getCategoryTheme(item.category),
        productCount: item.productCount,
        totalStock: item.totalStock,
        lowStockCount: item.lowStockCount,
        outOfStockCount: item.outOfStockCount,
      });
    }
  }

  return (
    <div className="page-stack page-enter">
      <div className="page-header">
        <div>
          <span className="eyebrow-pill">Smart Catalog Taxonomy</span>
          <h2 className="page-header__title">Product Categories</h2>
          <p className="page-header__subtitle">
            Explore all 10 smart categories with live MongoDB product counts and stock health.
          </p>
        </div>
        <div className="page-header__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => onSelectCategory('')}
          >
            All Products ({metrics.totalProducts ?? 0})
          </button>
          <button type="button" className="btn btn--primary" onClick={onAddProduct}>
            + Add Product
          </button>
        </div>
      </div>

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

      <section className="categories-showcase-grid" aria-label="Category directory">
        {categoryCards.map((cat) => (
          <article
            key={cat.name}
            className="panel category-showcase-card"
            style={{
              '--cat-accent': cat.accent,
              '--cat-soft-bg': cat.softBg,
              '--cat-soft-border': cat.softBorder,
            }}
          >
            <div className="category-showcase-card__head">
              <CategoryIconBadge
                category={cat.name}
                size={22}
                className="cat-icon-badge--lg"
              />
              <div className="category-showcase-card__badges">
                {cat.lowStockCount > 0 && (
                  <span className="status-badge status-badge--low">
                    {cat.lowStockCount} Low
                  </span>
                )}
                {cat.outOfStockCount > 0 && (
                  <span className="status-badge status-badge--out">
                    {cat.outOfStockCount} Out
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="category-showcase-card__title">{cat.name}</h3>
              <p className="category-showcase-card__desc">{cat.description}</p>
            </div>

            <div className="category-showcase-card__metrics">
              <div>
                <span className="dash-cat-card__stat-label">Products</span>
                <span className="dash-cat-card__stat-value">
                  {isLoading ? '—' : cat.productCount}
                </span>
              </div>
              <div>
                <span className="dash-cat-card__stat-label">Units in Stock</span>
                <span className="dash-cat-card__stat-value">
                  {isLoading ? '—' : cat.totalStock}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--secondary category-showcase-card__btn"
              onClick={() => onSelectCategory(cat.name)}
            >
              Browse {cat.name} →
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
