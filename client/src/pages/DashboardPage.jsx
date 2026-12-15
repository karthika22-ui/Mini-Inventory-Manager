import DashboardCards from '../components/DashboardCards.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import { CategoryIconBadge } from '../components/CategoryIcon.jsx';
import { CATEGORIES, getCategoryTheme } from '../services/categoryCatalog.js';

export default function DashboardPage({
  metrics,
  isLoading,
  error,
  onRetry,
  onNavigateProducts,
  onNavigateCategories,
  onSelectCategory,
  onAddProduct,
}) {
  const summaryMap = new Map(
    (metrics.categorySummary || []).map((item) => [item.category, item])
  );

  const orderedCategories = CATEGORIES.map((cat) => {
    const stats = summaryMap.get(cat.name);
    return {
      name: cat.name,
      productCount: stats?.productCount ?? 0,
      totalStock: stats?.totalStock ?? 0,
      lowStockCount: stats?.lowStockCount ?? 0,
      outOfStockCount: stats?.outOfStockCount ?? 0,
    };
  });

  for (const item of metrics.categorySummary || []) {
    if (!CATEGORIES.some((cat) => cat.name === item.category)) {
      orderedCategories.push({
        name: item.category,
        productCount: item.productCount,
        totalStock: item.totalStock,
        lowStockCount: item.lowStockCount,
        outOfStockCount: item.outOfStockCount,
      });
    }
  }

  const populatedCategories = [...(metrics.categorySummary || [])]
    .sort((a, b) => b.totalStock - a.totalStock || b.productCount - a.productCount)
    .slice(0, 6);
  const maxStockInChart = Math.max(
    1,
    ...populatedCategories.map((c) => c.totalStock || 0)
  );

  const totalProducts = metrics.totalProducts || 0;
  const lowCount = metrics.lowStockCount || 0;
  const outCount = metrics.outOfStockCount || 0;
  const inStockCount = Math.max(0, totalProducts - lowCount - outCount);

  const inPct = totalProducts > 0 ? Math.round((inStockCount / totalProducts) * 100) : 0;
  const lowPct = totalProducts > 0 ? Math.round((lowCount / totalProducts) * 100) : 0;
  const outPct = totalProducts > 0 ? Math.max(0, 100 - inPct - lowPct) : 0;

  const donutGradient =
    totalProducts > 0
      ? `conic-gradient(#0d9488 0% ${inPct}%, #7c3aed ${inPct}% ${inPct + lowPct}%, #dc2626 ${inPct + lowPct}% 100%)`
      : 'conic-gradient(#dbeafe 0% 100%)';

  return (
    <div className="page-stack page-enter">
      <div className="page-header">
        <div>
          <span className="eyebrow-pill">Live Inventory Overview</span>
          <h2 className="page-header__title">Dashboard Analytics</h2>
          <p className="page-header__subtitle">
            Real-time stock metrics, health distribution, and category-wise breakdown from MongoDB Atlas.
          </p>
        </div>
        <div className="page-header__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onNavigateProducts}
          >
            View All Products
          </button>
          <button type="button" className="btn btn--primary" onClick={onAddProduct}>
            + Add Product
          </button>
        </div>
      </div>

      {error && (
        <div className="error-stack">
          <StatusBanner type="error" message={error} onDismiss={null} />
          <div>
            <button type="button" className="btn btn--secondary" onClick={onRetry}>
              Retry Loading Dashboard
            </button>
          </div>
        </div>
      )}

      <DashboardCards metrics={metrics} isLoading={isLoading} />

      {/* Analytics Row: Category Stock Chart + Stock Health Donut */}
      <section className="analytics-grid" aria-label="Stock analytics charts">
        <article className="panel analytics-card">
          <div className="info-panel__header">
            <div>
              <h3 className="info-panel__title">Stock Distribution by Category</h3>
              <p className="info-panel__subtitle">
                Units on hand across active product categories
              </p>
            </div>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={onNavigateCategories}
            >
              All Categories →
            </button>
          </div>

          {isLoading ? (
            <div className="chart-skeleton">
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
              <div className="skeleton-line" />
            </div>
          ) : populatedCategories.length === 0 ? (
            <div className="chart-empty">
              <p className="chart-empty__title">No inventory stock data yet</p>
              <p className="chart-empty__sub">
                Add products to visualize category stock distribution in real time.
              </p>
            </div>
          ) : (
            <div className="bar-chart" role="list">
              {populatedCategories.map((item) => {
                const theme = getCategoryTheme(item.category);
                const widthPct = Math.max(
                  6,
                  Math.round(((item.totalStock || 0) / maxStockInChart) * 100)
                );
                return (
                  <button
                    key={item.category}
                    type="button"
                    role="listitem"
                    className="bar-chart__row"
                    onClick={() => onSelectCategory(item.category)}
                  >
                    <div className="bar-chart__meta">
                      <span className="bar-chart__label">
                        <span
                          className="bar-chart__dot"
                          style={{ backgroundColor: theme.accent }}
                        />
                        {item.category}
                      </span>
                      <span className="bar-chart__numbers">
                        <strong>{item.totalStock}</strong> units ({item.productCount}{' '}
                        {item.productCount === 1 ? 'item' : 'items'})
                      </span>
                    </div>
                    <div className="bar-chart__track">
                      <div
                        className="bar-chart__fill"
                        style={{
                          width: `${item.totalStock === 0 ? 3 : widthPct}%`,
                          background: `linear-gradient(90deg, ${theme.accent}, #4338ca 75%, #7c3aed)`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </article>

        <article className="panel analytics-card">
          <div className="info-panel__header">
            <div>
              <h3 className="info-panel__title">Stock Health Breakdown</h3>
              <p className="info-panel__subtitle">
                Status distribution based on 5-unit threshold
              </p>
            </div>
          </div>

          <div className="health-widget">
            <div
              className="donut-ring"
              style={{ background: donutGradient }}
              aria-label={`In Stock ${inPct}%, Low Stock ${lowPct}%, Out of Stock ${outPct}%`}
            >
              <div className="donut-ring__center">
                <span className="donut-ring__total">
                  {isLoading ? '—' : totalProducts}
                </span>
                <span className="donut-ring__caption">Total SKUs</span>
              </div>
            </div>

            <div className="health-legend">
              <div className="health-legend__item">
                <span className="health-dot health-dot--in" />
                <div className="health-legend__text">
                  <span>In Stock (&gt; 5 units)</span>
                  <strong>
                    {isLoading ? '—' : `${inStockCount} (${inPct}%)`}
                  </strong>
                </div>
              </div>
              <div className="health-legend__item">
                <span className="health-dot health-dot--low" />
                <div className="health-legend__text">
                  <span>Low Stock (1–5 units)</span>
                  <strong>
                    {isLoading ? '—' : `${lowCount} (${lowPct}%)`}
                  </strong>
                </div>
              </div>
              <div className="health-legend__item">
                <span className="health-dot health-dot--out" />
                <div className="health-legend__text">
                  <span>Out of Stock (0 units)</span>
                  <strong>
                    {isLoading ? '—' : `${outCount} (${outPct}%)`}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Category-Wise Summary Cards */}
      <section className="panel info-panel" aria-label="Category-wise inventory summary">
        <div className="info-panel__header">
          <div>
            <h3 className="info-panel__title">Category-Wise Inventory Summary</h3>
            <p className="info-panel__subtitle">
              Click any category card to browse and filter its MongoDB records.
            </p>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => onSelectCategory('')}
          >
            View All Products →
          </button>
        </div>

        <div className="dashboard-category-grid">
          {orderedCategories.map((item) => {
            const theme = getCategoryTheme(item.name);
            return (
              <button
                key={item.name}
                type="button"
                className={`dash-cat-card ${
                  item.productCount > 0 ? 'dash-cat-card--active' : ''
                }`}
                style={{ '--cat-accent': theme.accent }}
                onClick={() => onSelectCategory(item.name)}
              >
                <div className="dash-cat-card__top">
                  <CategoryIconBadge category={item.name} size={18} />
                  <span className="dash-cat-card__name">{item.name}</span>
                </div>
                <div className="dash-cat-card__stats">
                  <div>
                    <span className="dash-cat-card__stat-label">Products</span>
                    <span className="dash-cat-card__stat-value">
                      {isLoading ? '—' : item.productCount}
                    </span>
                  </div>
                  <div>
                    <span className="dash-cat-card__stat-label">Stock Units</span>
                    <span className="dash-cat-card__stat-value">
                      {isLoading ? '—' : item.totalStock}
                    </span>
                  </div>
                </div>
                {(item.lowStockCount > 0 || item.outOfStockCount > 0) && (
                  <div className="dash-cat-card__alerts">
                    {item.lowStockCount > 0 && (
                      <span className="status-badge status-badge--low">
                        {item.lowStockCount} Low
                      </span>
                    )}
                    {item.outOfStockCount > 0 && (
                      <span className="status-badge status-badge--out">
                        {item.outOfStockCount} Out
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
