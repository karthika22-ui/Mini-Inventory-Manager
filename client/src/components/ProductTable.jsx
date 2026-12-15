import StockBadge from './StockBadge.jsx';
import { CategoryIconBadge } from './CategoryIcon.jsx';
import { getCategoryTheme } from '../services/categoryCatalog.js';
import { formatCurrency, getStockStatus } from '../services/productHelpers.js';

export default function ProductTable({
  products,
  isLoading,
  searchTerm,
  selectedCategory,
  onClearSearch,
  onClearCategory,
  onAddClick,
  onEdit,
  onDelete,
  onAdjustStock,
  updatingStockId,
}) {
  if (isLoading) {
    return (
      <div className="panel table-panel" role="status" aria-label="Loading products">
        <div className="skeleton-table">
          {[1, 2, 3, 4, 5].map((row) => (
            <div key={row} className="skeleton-table__row">
              <div className="skeleton-line skeleton-line--thumb" />
              <div className="skeleton-line skeleton-line--name" />
              <div className="skeleton-line skeleton-line--pill" />
              <div className="skeleton-line skeleton-line--num" />
              <div className="skeleton-line skeleton-line--num" />
              <div className="skeleton-line skeleton-line--pill" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    const hasSearch = searchTerm.trim().length > 0;
    const hasCategory = Boolean(selectedCategory);

    let title = 'No products added yet';
    let subtitle = 'Add your first product to start tracking stock levels.';

    if (hasSearch && hasCategory) {
      title = 'No matching products found';
      subtitle = `No items matched "${searchTerm.trim()}" in ${selectedCategory}.`;
    } else if (hasSearch) {
      title = 'No matching products found';
      subtitle = `No items matched "${searchTerm.trim()}". Try a different product name.`;
    } else if (hasCategory) {
      title = `No products in ${selectedCategory}`;
      subtitle = `You haven't added any items to ${selectedCategory} yet.`;
    }

    return (
      <div className="panel state-box">
        <div className="empty-illustration" aria-hidden="true">
          <svg width="68" height="68" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="30" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
            <path
              d="M32 16 46 23.5v17L32 48 18 40.5v-17L32 16Z"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M18 23.5 32 31l14-7.5M32 31v17" stroke="#2563EB" strokeWidth="2.2" />
          </svg>
        </div>
        <p className="state-box__title">{title}</p>
        <p className="state-box__subtitle">{subtitle}</p>
        <div className="state-box__actions">
          {hasSearch && (
            <button type="button" className="btn btn--secondary" onClick={onClearSearch}>
              Clear Search
            </button>
          )}
          {hasCategory && onClearCategory && (
            <button type="button" className="btn btn--secondary" onClick={onClearCategory}>
              View All Products
            </button>
          )}
          {!hasSearch && (
            <button type="button" className="btn btn--primary" onClick={onAddClick}>
              + Add Product
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="panel table-panel">
      <div className="table-scroll">
        <table className="products-table">
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Category</th>
              <th scope="col" className="text-right">
                Price
              </th>
              <th scope="col" className="text-right">
                Quantity
              </th>
              <th scope="col">Stock Status</th>
              <th scope="col" className="text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const status = product.stockStatus || getStockStatus(product.quantity);
              const theme = getCategoryTheme(product.category);
              const rowClass =
                status === 'Out of Stock'
                  ? 'product-row product-row--out'
                  : status === 'Low Stock'
                    ? 'product-row product-row--low'
                    : 'product-row';

              return (
                <tr key={product._id} className={rowClass}>
                  <td>
                    <div className="product-cell">
                      <CategoryIconBadge
                        category={product.category}
                        size={18}
                        className="product-thumb"
                      />
                      <div>
                        <div className="product-row__name">{product.name}</div>
                        <div className="product-row__meta">
                          Unit value: {formatCurrency((product.price || 0) * (product.quantity || 0))}
                        </div>
                      </div>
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
                      {product.category}
                    </span>
                  </td>
                  <td className="text-right tabular-nums">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="text-right tabular-nums">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        onClick={() => onAdjustStock(product, -1)}
                        disabled={product.quantity <= 0 || updatingStockId === product._id}
                        aria-label={`Decrease quantity for ${product.name}`}
                      >
                        −
                      </button>
                      <span className="qty-stepper__value">{product.quantity}</span>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        onClick={() => onAdjustStock(product, 1)}
                        disabled={updatingStockId === product._id}
                        aria-label={`Increase quantity for ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>
                    <StockBadge quantity={product.quantity} stockStatus={status} />
                  </td>
                  <td className="text-right">
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn--outline-primary btn--sm"
                        onClick={() => onEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn--outline-danger btn--sm"
                        onClick={() => onDelete(product)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
