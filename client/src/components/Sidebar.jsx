import BrandLogo from './BrandLogo.jsx';

function NavIcon({ name }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'dashboard':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case 'products':
      return (
        <svg {...props}>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      );
    case 'categories':
      return (
        <svg {...props}>
          <path d="M4 6h16M4 12h16M4 18h10" />
          <circle cx="18" cy="18" r="2.5" />
        </svg>
      );
    case 'add':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case 'reports':
      return (
        <svg {...props}>
          <path d="M3 3v18h18" />
          <path d="M7 16v-4M12 16V8M17 16v-6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Sidebar({
  activeView,
  totalProducts,
  alertCount,
  isMobileOpen,
  onNavigate,
  onAddProduct,
  onCloseMobile,
}) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    {
      id: 'products',
      label: 'All Products',
      icon: 'products',
      badge: totalProducts,
    },
    { id: 'categories', label: 'Categories', icon: 'categories', badge: 10 },
    { id: 'add-product', label: 'Add Product', icon: 'add', isAction: true },
    {
      id: 'reports',
      label: 'Inventory Reports',
      icon: 'reports',
      badge: alertCount > 0 ? alertCount : null,
      badgeTone: 'alert',
    },
  ];

  const handleItemClick = (item) => {
    if (item.isAction) {
      onAddProduct();
    } else {
      onNavigate(item.id);
    }
    onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isMobileOpen ? 'sidebar--open' : ''}`}
        aria-label="Primary sidebar navigation"
      >
        <div className="sidebar__header">
          <BrandLogo />
          <button
            type="button"
            className="icon-button sidebar__close"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        <div className="sidebar__section-label">Workspace</div>

        <nav className="sidebar__nav">
          {navItems.map((item) => {
            const isActive = !item.isAction && activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar__link ${
                  isActive ? 'sidebar__link--active' : ''
                } ${item.isAction ? 'sidebar__link--cta' : ''}`}
                onClick={() => handleItemClick(item)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="sidebar__link-icon">
                  <NavIcon name={item.icon} />
                </span>
                <span className="sidebar__link-label">{item.label}</span>
                {item.badge !== undefined && item.badge !== null && (
                  <span
                    className={`sidebar__badge ${
                      item.badgeTone === 'alert' ? 'sidebar__badge--alert' : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__status-card">
            <div className="sidebar__status-dot" aria-hidden="true" />
            <div>
              <p className="sidebar__status-title">Smart Categorization</p>
              <p className="sidebar__status-sub">MongoDB Atlas synced</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
