import { getCategoryTheme } from '../services/categoryCatalog.js';

export default function CategoryIcon({ category, size = 18 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (category) {
    case 'All':
      return (
        <svg {...commonProps}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'Electronics':
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
          <path d="m10 9 1.5 1.5L14.5 8" />
        </svg>
      );
    case 'Stationery':
      return (
        <svg {...commonProps}>
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <path d="M9 7h6M9 11h4" />
        </svg>
      );
    case 'Grocery':
      return (
        <svg {...commonProps}>
          <path d="M5 10h14l-1.5 9a2 2 0 0 1-2 1.7H8.5a2 2 0 0 1-2-1.7L5 10Z" />
          <path d="M3 10h18" />
          <path d="m8 10 4-6 4 6" />
          <path d="M10 14v3M14 14v3" />
        </svg>
      );
    case 'Food & Bakery':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2.6" />
          <path d="M7.5 8.5c1.5-1.2 3-1.5 4.5-1M16.5 9.5c.6 1 .8 2 .5 3" />
        </svg>
      );
    case 'Dairy & Beverages':
      return (
        <svg {...commonProps}>
          <path d="M7 8h10l1 12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 8Z" />
          <path d="M7 8 9 3h6l2 5" />
          <path d="M6.5 13h11" />
        </svg>
      );
    case 'Personal Care':
      return (
        <svg {...commonProps}>
          <path d="M12 2.7 17.5 8.4a7.8 7.8 0 1 1-11 0L12 2.7Z" />
          <path d="M12 11v5M9.5 13.5h5" />
        </svg>
      );
    case 'Clothing & Accessories':
      return (
        <svg {...commonProps}>
          <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z" />
        </svg>
      );
    case 'Home & Kitchen':
      return (
        <svg {...commonProps}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case 'Sports & Fitness':
      return (
        <svg {...commonProps}>
          <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      );
  }
}

export function CategoryIconBadge({ category, size = 18, className = '' }) {
  const theme =
    category === 'All'
      ? { accent: '#2563EB', softBg: '#EFF6FF', softBorder: '#BFDBFE' }
      : getCategoryTheme(category);

  return (
    <span
      className={`cat-icon-badge ${className}`}
      style={{
        '--cat-accent': theme.accent,
        '--cat-soft-bg': theme.softBg,
        '--cat-soft-border': theme.softBorder,
      }}
    >
      <CategoryIcon category={category} size={size} />
    </span>
  );
}
