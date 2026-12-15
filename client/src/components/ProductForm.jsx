import { useEffect, useMemo, useState } from 'react';
import { CategoryIconBadge } from './CategoryIcon.jsx';
import {
  CATEGORIES,
  OTHER_CATEGORY,
  detectCategory,
  getCategoryTheme,
  getProductSuggestions,
} from '../services/categoryCatalog.js';
import { validateProductForm } from '../services/productHelpers.js';

const EMPTY_FORM = {
  name: '',
  category: '',
  price: '',
  quantity: '',
};

export default function ProductForm({
  isOpen,
  initialProduct,
  isSubmitting,
  serverError,
  serverFieldErrors,
  onSubmit,
  onClose,
}) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isCategoryManual, setIsCategoryManual] = useState(false);
  const [detectionInfo, setDetectionInfo] = useState({
    category: '',
    matched: false,
    source: 'empty',
  });
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const isEditMode = Boolean(initialProduct);

  const suggestions = useMemo(
    () => getProductSuggestions(values.name, 7),
    [values.name]
  );

  const categoryOptions = useMemo(() => {
    const names = CATEGORIES.map((c) => c.name);
    if (values.category && !names.includes(values.category)) {
      return [...names, values.category];
    }
    return names;
  }, [values.category]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (initialProduct) {
      setValues({
        name: initialProduct.name ?? '',
        category: initialProduct.category ?? OTHER_CATEGORY,
        price: initialProduct.price !== undefined ? String(initialProduct.price) : '',
        quantity:
          initialProduct.quantity !== undefined ? String(initialProduct.quantity) : '',
      });
      setIsCategoryManual(true);
      setDetectionInfo(detectCategory(initialProduct.name ?? ''));
    } else {
      setValues(EMPTY_FORM);
      setIsCategoryManual(false);
      setDetectionInfo({ category: '', matched: false, source: 'empty' });
    }
    setFieldErrors({});
    setShowSuggestions(false);
    setHighlightedIndex(-1);
  }, [isOpen, initialProduct]);

  useEffect(() => {
    if (serverFieldErrors && Object.keys(serverFieldErrors).length > 0) {
      setFieldErrors((prev) => ({ ...prev, ...serverFieldErrors }));
    }
  }, [serverFieldErrors]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        if (showSuggestions) {
          setShowSuggestions(false);
          return;
        }
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, showSuggestions, onClose]);

  if (!isOpen) {
    return null;
  }

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleNameChange = (event) => {
    const nextName = event.target.value;
    const detected = detectCategory(nextName);
    setDetectionInfo(detected);
    setShowSuggestions(nextName.trim().length > 0);
    setHighlightedIndex(-1);

    setValues((prev) => {
      const shouldAutoPopulate =
        !isCategoryManual || (!isEditMode && nextName.trim().length === 0);
      return {
        ...prev,
        name: nextName,
        category: shouldAutoPopulate ? detected.category : prev.category,
      };
    });

    if (!nextName.trim() && !isEditMode) {
      setIsCategoryManual(false);
    }
    clearFieldError('name');
    if (!isCategoryManual && detected.category) {
      clearFieldError('category');
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    setValues((prev) => ({
      ...prev,
      name: suggestion.name,
      category: suggestion.category,
    }));
    setDetectionInfo({
      category: suggestion.category,
      matched: true,
      source: 'catalog',
    });
    setIsCategoryManual(false);
    setShowSuggestions(false);
    setHighlightedIndex(-1);
    clearFieldError('name');
    clearFieldError('category');
  };

  const handleNameKeyDown = (event) => {
    if (!showSuggestions || suggestions.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (event.key === 'Enter' && highlightedIndex >= 0) {
      event.preventDefault();
      handleSelectSuggestion(suggestions[highlightedIndex]);
    }
  };

  const handleCategoryChange = (event) => {
    const nextCategory = event.target.value;
    setValues((prev) => ({ ...prev, category: nextCategory }));
    setIsCategoryManual(true);
    clearFieldError('category');
  };

  const handleResetAutoCategory = () => {
    const detected = detectCategory(values.name);
    setDetectionInfo(detected);
    setIsCategoryManual(false);
    setValues((prev) => ({
      ...prev,
      category: detected.category || OTHER_CATEGORY,
    }));
    clearFieldError('category');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const effectiveCategory =
      values.category.trim() ||
      detectCategory(values.name).category ||
      '';

    const payloadValues = {
      ...values,
      category: effectiveCategory,
    };

    const result = validateProductForm(payloadValues);
    if (!result.isValid) {
      setFieldErrors(result.errors);
      return;
    }

    await onSubmit(result.data);
  };

  const activeTheme = values.category ? getCategoryTheme(values.category) : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-title"
    >
      <div className="modal-card modal-card--animated">
        <div className="modal-card__header">
          <div className="modal-title-group">
            <CategoryIconBadge
              category={values.category || 'All'}
              size={20}
              className="cat-icon-badge--lg"
            />
            <div>
              <h2 id="product-form-title" className="modal-card__title">
                {isEditMode ? 'Edit Product' : 'Add New Product'}
              </h2>
              <p className="modal-card__subtitle">
                {isEditMode
                  ? 'Update product details, category, or stock quantity.'
                  : 'Type a product name for instant catalog suggestions & smart categorization.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="product-form">
          {serverError && (
            <div className="status-banner status-banner--error" role="alert">
              <span className="status-banner__text">{serverError}</span>
            </div>
          )}

          <div className="form-field autocomplete-field">
            <label htmlFor="product-name" className="form-label">
              Product Name <span className="required-mark">*</span>
            </label>
            <input
              id="product-name"
              name="name"
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showSuggestions && suggestions.length > 0}
              aria-controls="product-suggestions-list"
              className={`form-input ${fieldErrors.name ? 'form-input--error' : ''}`}
              placeholder="e.g. Mouse, Notebook, Rice, Donut..."
              value={values.name}
              onChange={handleNameChange}
              onFocus={() => {
                if (values.name.trim().length > 0) {
                  setShowSuggestions(true);
                }
              }}
              onBlur={() => {
                window.setTimeout(() => setShowSuggestions(false), 150);
              }}
              onKeyDown={handleNameKeyDown}
              disabled={isSubmitting}
              maxLength={80}
              autoComplete="off"
              autoFocus
            />

            {showSuggestions && suggestions.length > 0 && (
              <ul
                id="product-suggestions-list"
                role="listbox"
                className="suggestions-dropdown"
              >
                {suggestions.map((item, idx) => {
                  const theme = getCategoryTheme(item.category);
                  return (
                    <li
                      key={item.name}
                      role="option"
                      aria-selected={idx === highlightedIndex}
                      className={`suggestions-item ${
                        idx === highlightedIndex ? 'suggestions-item--active' : ''
                      }`}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelectSuggestion(item);
                      }}
                    >
                      <div className="suggestions-item__left">
                        <CategoryIconBadge category={item.category} size={14} />
                        <span className="suggestions-item__name">{item.name}</span>
                      </div>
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
                    </li>
                  );
                })}
              </ul>
            )}

            {fieldErrors.name && (
              <p className="form-error" role="alert">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="form-field">
            <div className="form-label-row">
              <label htmlFor="product-category" className="form-label">
                Category <span className="required-mark">*</span>
              </label>
              {isCategoryManual && values.name.trim().length > 0 && (
                <button
                  type="button"
                  className="link-btn"
                  onClick={handleResetAutoCategory}
                  disabled={isSubmitting}
                >
                  Auto-detect category
                </button>
              )}
            </div>
            <select
              id="product-category"
              name="category"
              className={`form-input ${fieldErrors.category ? 'form-input--error' : ''}`}
              value={values.category}
              onChange={handleCategoryChange}
              disabled={isSubmitting}
            >
              <option value="">Select or auto-detect category...</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {values.name.trim().length > 0 && (
              <div
                className={`smart-detect-pill ${
                  isCategoryManual
                    ? 'smart-detect-pill--manual'
                    : detectionInfo.matched
                      ? 'smart-detect-pill--matched'
                      : 'smart-detect-pill--fallback'
                }`}
                style={
                  activeTheme
                    ? { borderColor: activeTheme.softBorder }
                    : undefined
                }
              >
                <span className="smart-detect-pill__dot" aria-hidden="true" />
                <span>
                  {isCategoryManual
                    ? `Selected category: ${values.category || OTHER_CATEGORY}`
                    : detectionInfo.matched
                      ? `Smart Auto-Detected: ${detectionInfo.category} (editable)`
                      : `Unknown item — suggested "${OTHER_CATEGORY}" (editable)`}
                </span>
              </div>
            )}

            {fieldErrors.category && (
              <p className="form-error" role="alert">
                {fieldErrors.category}
              </p>
            )}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="product-price" className="form-label">
                Unit Price ($) <span className="required-mark">*</span>
              </label>
              <input
                id="product-price"
                name="price"
                type="text"
                inputMode="decimal"
                className={`form-input ${fieldErrors.price ? 'form-input--error' : ''}`}
                placeholder="0.00"
                value={values.price}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {fieldErrors.price && (
                <p className="form-error" role="alert">
                  {fieldErrors.price}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="product-quantity" className="form-label">
                Quantity <span className="required-mark">*</span>
              </label>
              <input
                id="product-quantity"
                name="quantity"
                type="text"
                inputMode="numeric"
                className={`form-input ${fieldErrors.quantity ? 'form-input--error' : ''}`}
                placeholder="0"
                value={values.quantity}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              {fieldErrors.quantity && (
                <p className="form-error" role="alert">
                  {fieldErrors.quantity}
                </p>
              )}
            </div>
          </div>

          <div className="modal-card__footer">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                  ? 'Save Changes'
                  : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
