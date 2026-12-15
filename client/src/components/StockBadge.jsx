import { getStockStatus } from '../services/productHelpers.js';

const STATUS_CLASS_MAP = {
  'Out of Stock': 'status-badge status-badge--out',
  'Low Stock': 'status-badge status-badge--low',
  'In Stock': 'status-badge status-badge--in',
};

export default function StockBadge({ quantity, stockStatus }) {
  const label = stockStatus || getStockStatus(quantity);
  const className = STATUS_CLASS_MAP[label] || 'status-badge status-badge--in';

  return <span className={className}>{label}</span>;
}
