import Product, { getLowStockThreshold } from '../models/Product.js';

/**
 * GET /api/dashboard
 * Returns inventory summary metrics and category-wise breakdown computed directly from MongoDB:
 * - totalProducts: total number of product records
 * - totalStock: sum of all product quantities
 * - lowStockCount: count of products with quantity from 1 through threshold (default 5)
 * - outOfStockCount: count of products with quantity === 0
 * - categorySummary: array of { category, productCount, totalStock, lowStockCount, outOfStockCount }
 */
export async function getDashboardSummary(_req, res, next) {
  try {
    const threshold = getLowStockThreshold();

    const [result] = await Product.aggregate([
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                totalProducts: { $sum: 1 },
                totalStock: { $sum: '$quantity' },
                lowStockCount: {
                  $sum: {
                    $cond: [
                      {
                        $and: [
                          { $gte: ['$quantity', 1] },
                          { $lte: ['$quantity', threshold] },
                        ],
                      },
                      1,
                      0,
                    ],
                  },
                },
                outOfStockCount: {
                  $sum: {
                    $cond: [{ $eq: ['$quantity', 0] }, 1, 0],
                  },
                },
              },
            },
            {
              $project: {
                _id: 0,
                totalProducts: 1,
                totalStock: 1,
                lowStockCount: 1,
                outOfStockCount: 1,
              },
            },
          ],
          categorySummary: [
            {
              $group: {
                _id: '$category',
                productCount: { $sum: 1 },
                totalStock: { $sum: '$quantity' },
                lowStockCount: {
                  $sum: {
                    $cond: [
                      {
                        $and: [
                          { $gte: ['$quantity', 1] },
                          { $lte: ['$quantity', threshold] },
                        ],
                      },
                      1,
                      0,
                    ],
                  },
                },
                outOfStockCount: {
                  $sum: {
                    $cond: [{ $eq: ['$quantity', 0] }, 1, 0],
                  },
                },
              },
            },
            {
              $project: {
                _id: 0,
                category: '$_id',
                productCount: 1,
                totalStock: 1,
                lowStockCount: 1,
                outOfStockCount: 1,
              },
            },
            { $sort: { productCount: -1, category: 1 } },
          ],
        },
      },
    ]);

    const totals = result?.totals?.[0] || {
      totalProducts: 0,
      totalStock: 0,
      lowStockCount: 0,
      outOfStockCount: 0,
    };

    return res.status(200).json({
      ...totals,
      categorySummary: result?.categorySummary || [],
    });
  } catch (error) {
    return next(error);
  }
}
