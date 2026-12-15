function StatIcon({ type }) {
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
    case 'totalProducts':
      return (
        <svg {...props}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      );
    case 'totalStock':
      return (
        <svg {...props}>
          <path d="m12 2 9 4.5-9 4.5-9-4.5Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 17.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'lowStockCount':
      return (
        <svg {...props}>
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      );
    case 'outOfStockCount':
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

export default function DashboardCards({ metrics, isLoading }) {
  const lowCount = metrics.lowStockCount ?? 0;
  const outCount = metrics.outOfStockCount ?? 0;

  const cards = [
    {
      key: 'totalProducts',
      label: 'Total Products',
      value: metrics.totalProducts ?? 0,
      hint: 'Active catalog items',
      tone: 'blue',
      pill: 'Catalog',
      pillTone: 'blue',
    },
    {
      key: 'totalStock',
      label: 'Total Stock',
      value: metrics.totalStock ?? 0,
      hint: 'Combined units on hand',
      tone: 'teal',
      pill: 'On Hand',
      pillTone: 'teal',
    },
    {
      key: 'lowStockCount',
      label: 'Low Stock Products',
      value: lowCount,
      hint: '1 to 5 units remaining',
      tone: 'violet',
      pill: lowCount > 0 ? 'Reorder Soon' : 'Healthy',
      pillTone: lowCount > 0 ? 'amber' : 'green',
    },
    {
      key: 'outOfStockCount',
      label: 'Out of Stock Products',
      value: outCount,
      hint: '0 units remaining',
      tone: 'indigo',
      pill: outCount > 0 ? 'Action Required' : 'Clear',
      pillTone: outCount > 0 ? 'red' : 'green',
    },
  ];

  return (
    <section className="metrics-grid" aria-label="Inventory summary metrics">
      {cards.map((card) => (
        <article key={card.key} className={`metric-card metric-card--${card.tone}`}>
          <div className="metric-card__top">
            <span className="metric-card__label">{card.label}</span>
            <span className="metric-card__icon">
              <StatIcon type={card.key} />
            </span>
          </div>

          {isLoading ? (
            <div className="skeleton-line skeleton-line--lg" aria-hidden="true" />
          ) : (
            <div className="metric-card__value-row">
              <p className="metric-card__value">{Number(card.value).toLocaleString()}</p>
              <span className={`kpi-pill kpi-pill--${card.pillTone}`}>{card.pill}</span>
            </div>
          )}

          <p className="metric-card__hint">{card.hint}</p>
        </article>
      ))}
    </section>
  );
}
