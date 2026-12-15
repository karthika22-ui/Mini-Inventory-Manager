import StockBadge from '../components/StockBadge.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import { CategoryIconBadge } from '../components/CategoryIcon.jsx';
import { formatCurrency, getStockStatus } from '../services/productHelpers.js';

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
        <article className="metric-card metric-card--royal">
          <div className="metric-card__top">
            <span className="metric-card__label">Total Stock Value</span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{formatCurrency(totalValuation)}</p>
          )}
          <p className="metric-card__hint">Sum of unit price × quantity</p>
        </article>

        <article className="metric-card metric-card--cyan">
          <div className="metric-card__top">
            <span className="metric-card__label">Average Unit Price</span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{formatCurrency(avgPrice)}</p>
          )}
          <p className="metric-card__hint">Across {metrics.totalProducts ?? 0} products</p>
        </article>

        <article className="metric-card metric-card--amber">
          <div className="metric-card__top">
            <span className="metric-card__label">Low Stock Alerts</span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{metrics.lowStockCount ?? 0}</p>
          )}
          <p className="metric-card__hint">1 to 5 units left</p>
        </article>

        <article className="metric-card metric-card--rose">
          <div className="metric-card__top">
            <span className="metric-card__label">Out of Stock Alerts</span>
          </div>
          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" />
          ) : (
            <p className="metric-card__value">{metrics.outOfStockCount ?? 0}</p>
          )}
          <p className="metric-card__hint">Requires immediate restock</p>
        </article>
      </section>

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
                  return (
                    <tr key={item._id} className="product-row">
                      <td>
                        <div className="product-cell">
                          <CategoryIconBadge category={item.category} size={17} />
                          <span className="product-row__name">{item.name}</span>
                        </div>
                      </td>
                      <td>{item.category}</td>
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
                          className="btn btn--ghost btn--sm"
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
