import mongoose from 'mongoose';

/**
 * Returns the configured low-stock threshold (default: 5 units per PRD v1.0).
 */
export function getLowStockThreshold() {
  const parsed = Number(process.env.LOW_STOCK_THRESHOLD);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 5;
}

/**
 * Calculates stock status dynamically from quantity without persisting a status field.
 * - quantity === 0 -> "Out of Stock" (takes precedence over Low Stock)
 * - 1 <= quantity <= threshold -> "Low Stock"
 * - quantity > threshold -> "In Stock"
 */
export function calculateStockStatus(quantity) {
  if (quantity === 0) {
    return 'Out of Stock';
  }
  if (quantity <= getLowStockThreshold()) {
    return 'Low Stock';
  }
  return 'In Stock';
}

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: [2, 'Product name must be at least 2 characters'],
      maxlength: [80, 'Product name must be at most 80 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      minlength: [2, 'Category must be at least 2 characters'],
      maxlength: [50, 'Category must be at most 50 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be greater than or equal to 0'],
      validate: {
        validator: Number.isFinite,
        message: 'Price must be a valid finite number',
      },
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity must be greater than or equal to 0'],
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be a whole integer',
      },
    },
  },
  {
    collection: 'products',
    timestamps: true,
    versionKey: false,
    id: false,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

productSchema.virtual('stockStatus').get(function () {
  return calculateStockStatus(this.quantity);
});

/**
 * Validates and normalizes incoming product payloads according to PRD Section 6 & FR-08.
 */
export function validateProductPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      isValid: false,
      errors: { body: 'Request body must be a JSON object' },
      data: null,
    };
  }

  const errors = {};
  const rawName = payload.name;
  const rawCategory = payload.category;
  const rawPrice = payload.price;
  const rawQuantity = payload.quantity;

  let name = '';
  if (typeof rawName !== 'string' || rawName.trim().length === 0) {
    errors.name = 'Product name is required';
  } else {
    name = rawName.trim();
    if (name.length < 2 || name.length > 80) {
      errors.name = 'Product name must be between 2 and 80 characters';
    }
  }

  let category = '';
  if (typeof rawCategory !== 'string' || rawCategory.trim().length === 0) {
    errors.category = 'Category is required';
  } else {
    category = rawCategory.trim();
    if (category.length < 2 || category.length > 50) {
      errors.category = 'Category must be between 2 and 50 characters';
    }
  }

  const price = parseStrictNumber(rawPrice);
  if (price === null) {
    errors.price =
      rawPrice === undefined || rawPrice === null || String(rawPrice).trim() === ''
        ? 'Price is required'
        : 'Price must be a valid number';
  } else if (price < 0) {
    errors.price = 'Price must be greater than or equal to 0';
  }

  const quantity = parseStrictNumber(rawQuantity);
  if (quantity === null) {
    errors.quantity =
      rawQuantity === undefined || rawQuantity === null || String(rawQuantity).trim() === ''
        ? 'Quantity is required'
        : 'Quantity must be a valid number';
  } else if (!Number.isInteger(quantity)) {
    errors.quantity = 'Quantity must be a whole integer';
  } else if (quantity < 0) {
    errors.quantity = 'Quantity must be greater than or equal to 0';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, data: null };
  }

  return {
    isValid: true,
    errors: {},
    data: { name, category, price, quantity },
  };
}

function parseStrictNumber(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') {
      return null;
    }
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

const Product = mongoose.model('Product', productSchema);

export default Product;
