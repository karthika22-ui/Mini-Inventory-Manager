export default function BrandLogo({ compact = false }) {
  return (
    <div className={`brand-logo ${compact ? 'brand-logo--compact' : ''}`}>
      <div className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" className="brand-logo__svg">
          <defs>
            <linearGradient
              id="mimBrandGrad"
              x1="6"
              y1="6"
              x2="58"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="55%" stopColor="#4338CA" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
            <linearGradient
              id="mimHighlightGrad"
              x1="20"
              y1="14"
              x2="46"
              y2="34"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="100%" stopColor="#DDD6FE" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#mimBrandGrad)" />
          <path
            d="M32 14L48 22.5V41.5L32 50L16 41.5V22.5L32 14Z"
            fill="rgba(255,255,255,0.16)"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 22.5L32 31L48 22.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M32 31V50"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M24 18.2L40 26.8V34.5"
            stroke="url(#mimHighlightGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="35" r="2.7" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="brand-logo__text">
        <div className="brand-logo__title-row">
          <span className="brand-logo__title">Mini Inventory</span>
          <span className="brand-logo__monogram">PRO</span>
        </div>
        <span className="brand-logo__subtitle">Manager • Smart Stock</span>
      </div>
    </div>
  );
}
