export const DEFAULT_LOW_STOCK_THRESHOLD = 5;

/**
 * Calculates display stock status from quantity (PRD Section 6):
 * - 0 -> Out of Stock
 * - 1..5 -> Low Stock
 * - > 5 -> In Stock
 */
export function getStockStatus(quantity) {
  if (quantity === 0) {
    return 'Out of Stock';
  }
  if (quantity <= DEFAULT_LOW_STOCK_THRESHOLD) {
    return 'Low Stock';
  }
  return 'In Stock';
}

export function formatCurrency(price) {
  if (typeof price !== 'number' || !Number.isFinite(price)) {
    return '$0.00';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

/**
 * Client-side field validation matching PRD Section 6 & FR-08 rules.
 */
export function validateProductForm(values) {
  const errors = {};

  const name = typeof values.name === 'string' ? values.name.trim() : '';
  if (!name) {
    errors.name = 'Product name is required.';
  } else if (name.length < 2 || name.length > 80) {
    errors.name = 'Product name must be between 2 and 80 characters.';
  }

  const category =
    typeof values.category === 'string' ? values.category.trim() : '';
  if (!category) {
    errors.category = 'Category is required.';
  } else if (category.length < 2 || category.length > 50) {
    errors.category = 'Category must be between 2 and 50 characters.';
  }

  const rawPrice = String(values.price ?? '').trim();
  let parsedPrice = NaN;
  if (!rawPrice) {
    errors.price = 'Price is required.';
  } else {
    parsedPrice = Number(rawPrice);
    if (!Number.isFinite(parsedPrice)) {
      errors.price = 'Price must be a valid number.';
    } else if (parsedPrice < 0) {
      errors.price = 'Price cannot be negative.';
    }
  }

  const rawQuantity = String(values.quantity ?? '').trim();
  let parsedQuantity = NaN;
  if (!rawQuantity) {
    errors.quantity = 'Quantity is required.';
  } else {
    parsedQuantity = Number(rawQuantity);
    if (!Number.isFinite(parsedQuantity)) {
      errors.quantity = 'Quantity must be a valid number.';
    } else if (!Number.isInteger(parsedQuantity)) {
      errors.quantity = 'Quantity must be a whole number (no decimals).';
    } else if (parsedQuantity < 0) {
      errors.quantity = 'Quantity cannot be negative.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data:
      Object.keys(errors).length === 0
        ? {
            name,
            category,
            price: parsedPrice,
            quantity: parsedQuantity,
          }
        : null,
  };
}
