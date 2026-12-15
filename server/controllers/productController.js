import mongoose from 'mongoose';
import Product, { validateProductPayload } from '../models/Product.js';

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /api/products
 * Supports optional ?search= (product name) and ?category= filtering (combinable).
 */
export async function getProducts(req, res, next) {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const category =
      typeof req.query.category === 'string' ? req.query.category.trim() : '';

    const filter = {};
    if (search) {
      filter.name = { $regex: escapeRegex(search), $options: 'i' };
    }
    if (category && category.toLowerCase() !== 'all') {
      filter.category = {
        $regex: `^${escapeRegex(category)}$`,
        $options: 'i',
      };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(products);
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/products/:id
 */
export async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(product);
  } catch (error) {
    return next(error);
  }
}

/**
 * POST /api/products
 */
export async function createProduct(req, res, next) {
  try {
    const validation = validateProductPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        message: Object.values(validation.errors)[0],
        errors: validation.errors,
      });
    }

    const product = await Product.create(validation.data);
    return res.status(201).json(product);
  } catch (error) {
    return next(error);
  }
}

/**
 * PUT /api/products/:id
 */
export async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const validation = validateProductPayload(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        message: Object.values(validation.errors)[0],
        errors: validation.errors,
      });
    }

    const updated = await Product.findByIdAndUpdate(id, validation.data, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(updated);
  } catch (error) {
    return next(error);
  }
}

/**
 * DELETE /api/products/:id
 */
export async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json({
      message: 'Product deleted successfully',
      id: deleted._id,
    });
  } catch (error) {
    return next(error);
  }
}
