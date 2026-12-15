import StockBadge from '../components/StockBadge.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import { CategoryIconBadge } from '../components/CategoryIcon.jsx';
import { getCategoryTheme } from '../services/categoryCatalog.js';
import { formatCurrency, getStockStatus } from '../services/productHelpers.js';

function ReportStatIcon({ type }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (type) {
    case 'value':
      return (
        <svg {...props}>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case 'avg':
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="m19 9-5 5-4-4-3 3" />
        </svg>
      );
    case 'low':
      return (
        <svg {...props}>
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      );
    case 'out':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-6 6M9 9l6 6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function ReportsPage({
  products,
  metrics,
  isLoading,
  error,
  onRetry,
  onEditClick,
  onAdjustStock,
  updatingStockId,
  onNavigateProducts,
}) {
  const totalValuation = products.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  const avgPrice =
    products.length > 0
      ? products.reduce((sum, item) => sum + (Number(item.price) || 0), 0) /
        products.length
      : 0;

  const attentionItems = [...products]
    .filter((item) => item.quantity <= 5)
    .sort((a, b) => a.quantity - b.quantity || a.name.localeCompare(b.name));

  const categoryValuationMap = new Map();
  for (const item of products) {
    const key = item.category || 'Other / Unclassified';
    const current = categoryValuationMap.get(key) || {
      category: key,
      productCount: 0,
      totalStock: 0,
      totalValue: 0,
    };
    current.productCount += 1;
    current.totalStock += Number(item.quantity) || 0;
    current.totalValue += (Number(item.price) || 0) * (Number(item.quantity) || 0);
    categoryValuationMap.set(key, current);
  }
  const categoryBreakdown = Array.from(categoryValuationMap.values()).sort(
    (a, b) => b.totalValue - a.totalValue || b.totalStock - a.totalStock
  );
  const maxCategoryValue = Math.max(
    1,
    ...categoryBreakdown.map((c) => c.totalValue || 0)
  );

  const lowCount = metrics.lowStockCount ?? 0;
  const outCount = metrics.outOfStockCount ?? 0;

  return (
    <div className="page-stack page-enter">
      <div className="page-header">
        <div>
          <span className="eyebrow-pill">Stock &amp; Valuation Insights</span>
          <h2 className="page-header__title">Inventory Reports</h2>
          <p className="page-header__subtitle">
            Live MongoDB stock valuation, category breakdown, and replenishment queue.
          </p>
        </div>
        <div className="page-header__actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onNavigateProducts}
          >
            Open All Products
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

      <section className="metrics-grid" aria-label="Report KPIs">
        <article className="metric-card metric-card--blue">
          <div className="metric-card__top">
            <span className="metric-card__label">Total Stock Value</span>
            <span className="metric-card__icon">
              <ReportStatIcon type="value" />
            </span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{formatCurrency(totalValuation)}</p>
          )}
          <p className="metric-card__hint">Sum of unit price × quantity</p>
        </article>

        <article className="metric-card metric-card--teal">
          <div className="metric-card__top">
            <span className="metric-card__label">Average Unit Price</span>
            <span className="metric-card__icon">
              <ReportStatIcon type="avg" />
            </span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{formatCurrency(avgPrice)}</p>
          )}
          <p className="metric-card__hint">Across {metrics.totalProducts ?? 0} products</p>
        </article>

        <article className="metric-card metric-card--violet">
          <div className="metric-card__top">
            <span className="metric-card__label">Low Stock Alerts</span>
            <span className="metric-card__icon">
              <ReportStatIcon type="low" />
            </span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <div className="metric-card__value-row">
              <p className="metric-card__value">{lowCount}</p>
              <span className={`kpi-pill ${lowCount > 0 ? 'kpi-pill--amber' : 'kpi-pill--green'}`}>
                {lowCount > 0 ? 'Attention' : 'Healthy'}
              </span>
            </div>
          )}
          <p className="metric-card__hint">1 to 5 units left</p>
        </article>

        <article className="metric-card metric-card--indigo">
          <div className="metric-card__top">
            <span className="metric-card__label">Out of Stock Alerts</span>
            <span className="metric-card__icon">
              <ReportStatIcon type="out" />
            </span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <div className="metric-card__value-row">
              <p className="metric-card__value">{outCount}</p>
              <span className={`kpi-pill ${outCount > 0 ? 'kpi-pill--red' : 'kpi-pill--green'}`}>
                {outCount > 0 ? 'Urgent' : 'Clear'}
              </span>
            </div>
          )}
          <p className="metric-card__hint">Requires immediate restock</p>
        </article>
      </section>

      {!isLoading && categoryBreakdown.length > 0 && (
        <section className="panel analytics-card" aria-label="Category valuation chart">
          <div className="info-panel__header">
            <div>
              <h3 className="info-panel__title">Valuation Share by Category</h3>
              <p className="info-panel__subtitle">
                Relative stock value across active inventory categories
              </p>
            </div>
          </div>

          <div className="bar-chart" role="list">
            {categoryBreakdown.map((row) => {
              const theme = getCategoryTheme(row.category);
              const pct = Math.max(
                4,
                Math.round(((row.totalValue || 0) / maxCategoryValue) * 100)
              );
              return (
                <div key={row.category} className="bar-chart__row bar-chart__row--static" role="listitem">
                  <div className="bar-chart__meta">
                    <span className="bar-chart__label">
                      <span className="bar-chart__dot" style={{ backgroundColor: theme.accent }} />
                      {row.category}
                    </span>
                    <span className="bar-chart__numbers">
                      <strong>{formatCurrency(row.totalValue)}</strong> • {row.totalStock} units
                    </span>
                  </div>
                  <div className="bar-chart__track">
                    <div
                      className="bar-chart__fill"
                      style={{
                        width: `${row.totalValue === 0 ? 3 : pct}%`,
                        background: `linear-gradient(90deg, ${theme.accent}, #4338ca 70%, #7c3aed)`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="panel info-panel" aria-label="Replenishment queue">
        <div className="info-panel__header">
          <div>
            <h3 className="info-panel__title">Replenishment Queue</h3>
            <p className="info-panel__subtitle">
              Items currently Out of Stock or Low Stock (≤ 5 units)
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="chart-skeleton">
            <div className="skeleton-line" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
          </div>
        ) : attentionItems.length === 0 ? (
          <div className="chart-empty">
            <p className="chart-empty__title">All stock levels look healthy</p>
            <p className="chart-empty__sub">
              {products.length === 0
                ? 'No products in inventory yet.'
                : 'Every product currently has more than 5 units in stock.'}
            </p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="products-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Category</th>
                  <th scope="col" className="text-right">
                    Quantity
                  </th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-right">
                    Quick Restock
                  </th>
                </tr>
              </thead>
              <tbody>
                {attentionItems.map((item) => {
                  const status = item.stockStatus || getStockStatus(item.quantity);
                  const theme = getCategoryTheme(item.category);
                  return (
                    <tr key={item._id} className="product-row">
                      <td>
                        <div className="product-cell">
                          <CategoryIconBadge category={item.category} size={17} />
                          <span className="product-row__name">{item.name}</span>
                        </div>
                      </td>
                      <td>
                        <span
                          className="category-pill"
                          style={{
                            color: theme.accent,
                            backgroundColor: theme.softBg,
                            borderColor: theme.softBorder,
                          }}
                        >
                          {item.category}
                        </span>
                      </td>
                      <td className="text-right tabular-nums">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onAdjustStock(item, -1)}
                            disabled={item.quantity <= 0 || updatingStockId === item._id}
                            aria-label={`Decrease quantity for ${item.name}`}
                          >
                            −
                          </button>
                          <span className="qty-stepper__value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onAdjustStock(item, 1)}
                            disabled={updatingStockId === item._id}
                            aria-label={`Increase quantity for ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>
                        <StockBadge quantity={item.quantity} stockStatus={status} />
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          className="btn btn--outline-primary btn--sm"
                          onClick={() => onEditClick(item)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel info-panel" aria-label="Category valuation table">
        <div className="info-panel__header">
          <div>
            <h3 className="info-panel__title">Category Stock Valuation</h3>
            <p className="info-panel__subtitle">
              Real-time breakdown of active inventory value across categories
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="chart-skeleton">
            <div className="skeleton-line" />
            <div className="skeleton-line" />
          </div>
        ) : categoryBreakdown.length === 0 ? (
          <div className="chart-empty">
            <p className="chart-empty__title">No category valuation records yet</p>
            <p className="chart-empty__sub">
              Add products to generate category valuation reports.
            </p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="products-table">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col" className="text-right">
                    Products
                  </th>
                  <th scope="col" className="text-right">
                    Total Stock
                  </th>
                  <th scope="col" className="text-right">
                    Stock Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoryBreakdown.map((row) => (
                  <tr key={row.category} className="product-row">
                    <td>
                      <div className="product-cell">
                        <CategoryIconBadge category={row.category} size={17} />
                        <span className="product-row__name">{row.category}</span>
                      </div>
                    </td>
                    <td className="text-right tabular-nums">{row.productCount}</td>
                    <td className="text-right tabular-nums">{row.totalStock}</td>
                    <td className="text-right tabular-nums">
                      <strong>{formatCurrency(row.totalValue)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
