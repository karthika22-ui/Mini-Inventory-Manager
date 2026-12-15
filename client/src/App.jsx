import { useCallback, useEffect, useRef, useState } from 'react';
import BrandLogo from './components/BrandLogo.jsx';
import Sidebar from './components/Sidebar.jsx';
import StatusBanner from './components/StatusBanner.jsx';
import ProductForm from './components/ProductForm.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import {
  createProduct,
  deleteProduct,
  fetchDashboard,
  fetchProducts,
  updateProduct,
} from './services/api.js';

const INITIAL_METRICS = {
  totalProducts: 0,
  totalStock: 0,
  lowStockCount: 0,
  outOfStockCount: 0,
  categorySummary: [],
};

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState('');

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');

  const [reportProducts, setReportProducts] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsError, setReportsError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const [feedback, setFeedback] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formFieldErrors, setFormFieldErrors] = useState({});

  const [deletingProduct, setDeletingProduct] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingStockId, setUpdatingStockId] = useState(null);

  const hasMountedRef = useRef(false);
  const prevCategoryRef = useRef(selectedCategory);
  const searchTermRef = useRef(searchTerm);
  searchTermRef.current = searchTerm;
  const selectedCategoryRef = useRef(selectedCategory);
  selectedCategoryRef.current = selectedCategory;

  const loadDashboard = useCallback(async () => {
    setDashboardLoading(true);
    setDashboardError('');
    try {
      const data = await fetchDashboard();
      setMetrics({
        totalProducts: data?.totalProducts ?? 0,
        totalStock: data?.totalStock ?? 0,
        lowStockCount: data?.lowStockCount ?? 0,
        outOfStockCount: data?.outOfStockCount ?? 0,
        categorySummary: Array.isArray(data?.categorySummary)
          ? data.categorySummary
          : [],
      });
    } catch (error) {
      setDashboardError(error.message || 'Failed to load dashboard metrics.');
    } finally {
      setDashboardLoading(false);
    }
  }, []);

  const loadProducts = useCallback(async (query = '', category = '') => {
    setProductsLoading(true);
    setProductsError('');
    try {
      const data = await fetchProducts(query, category);
      const list = Array.isArray(data) ? data : [];
      setProducts(list);
      if (!query.trim() && !category.trim()) {
        setReportProducts(list);
      }
    } catch (error) {
      setProductsError(error.message || 'Failed to load products.');
    } finally {
      setProductsLoading(false);
    }
  }, []);

  const loadReportProducts = useCallback(async () => {
    setReportsLoading(true);
    setReportsError('');
    try {
      const data = await fetchProducts('', '');
      setReportProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      setReportsError(error.message || 'Failed to load inventory report data.');
    } finally {
      setReportsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
    loadProducts('', '');
  }, [loadDashboard, loadProducts]);

  // Reload products when category or searchTerm changes after initial mount.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return undefined;
    }

    const categoryChanged = prevCategoryRef.current !== selectedCategory;
    prevCategoryRef.current = selectedCategory;

    if (categoryChanged) {
      loadProducts(searchTerm, selectedCategory);
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      loadProducts(searchTerm, selectedCategory);
    }, 250);

    return () => window.clearTimeout(timerId);
  }, [searchTerm, selectedCategory, loadProducts]);

  const refreshAll = useCallback(async () => {
    const tasks = [
      loadDashboard(),
      loadProducts(searchTermRef.current, selectedCategoryRef.current),
    ];
    if (searchTermRef.current.trim() || selectedCategoryRef.current.trim()) {
      tasks.push(loadReportProducts());
    }
    await Promise.all(tasks);
  }, [loadDashboard, loadProducts, loadReportProducts]);

  const handleNavigate = (view) => {
    setActiveView(view);
    if (view === 'products') {
      // Preserve current filter if user came from Categories, or show All Products if coming from sidebar
      if (selectedCategory) {
        setSelectedCategory('');
      }
    } else if (view === 'reports') {
      loadReportProducts();
    }
  };

  const openAddForm = () => {
    setEditingProduct(null);
    setFormError('');
    setFormFieldErrors({});
    setIsFormOpen(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setFormError('');
    setFormFieldErrors({});
    setIsFormOpen(true);
  };

  const closeForm = () => {
    if (isSubmitting) {
      return;
    }
    setIsFormOpen(false);
    setEditingProduct(null);
    setFormError('');
    setFormFieldErrors({});
  };

  const handleFormSubmit = async (payload) => {
    setIsSubmitting(true);
    setFormError('');
    setFormFieldErrors({});

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, payload);
        setFeedback({
          type: 'success',
          message: `Updated "${payload.name}" (${payload.category}) successfully.`,
        });
      } else {
        await createProduct(payload);
        setFeedback({
          type: 'success',
          message: `Added "${payload.name}" to ${payload.category}.`,
        });
      }
      setIsFormOpen(false);
      setEditingProduct(null);
      await refreshAll();
    } catch (error) {
      setFormError(error.message || 'Could not save product.');
      if (error.errors && Object.keys(error.errors).length > 0) {
        setFormFieldErrors(error.errors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProduct || isDeleting) {
      return;
    }

    const targetName = deletingProduct.name;
    setIsDeleting(true);
    try {
      await deleteProduct(deletingProduct._id);
      setDeletingProduct(null);
      setFeedback({
        type: 'success',
        message: `Deleted "${targetName}" from inventory.`,
      });
      await refreshAll();
    } catch (error) {
      setDeletingProduct(null);
      setFeedback({
        type: 'error',
        message: error.message || 'Failed to delete product.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleStockAdjust = async (product, delta) => {
    if (updatingStockId === product._id) {
      return;
    }
    const nextQuantity = product.quantity + delta;
    if (nextQuantity < 0) {
      return;
    }

    setUpdatingStockId(product._id);
    try {
      await updateProduct(product._id, {
        name: product.name,
        category: product.category,
        price: product.price,
        quantity: nextQuantity,
      });
      setFeedback({
        type: 'success',
        message: `Updated "${product.name}" stock to ${nextQuantity}.`,
      });
      await refreshAll();
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || 'Failed to update stock quantity.',
      });
    } finally {
      setUpdatingStockId(null);
    }
  };

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    setActiveView('products');
  };

  const alertCount = (metrics.lowStockCount || 0) + (metrics.outOfStockCount || 0);

  return (
    <div className="saas-layout">
      <Sidebar
        activeView={activeView}
        totalProducts={metrics.totalProducts ?? 0}
        alertCount={alertCount}
        isMobileOpen={isMobileNavOpen}
        onNavigate={handleNavigate}
        onAddProduct={openAddForm}
        onCloseMobile={() => setIsMobileNavOpen(false)}
      />

      <div className="workspace">
        <header className="mobile-topbar">
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsMobileNavOpen(true)}
            aria-label="Open navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <BrandLogo compact />
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={openAddForm}
          >
            + Add
          </button>
        </header>

        <header className="workspace-bar">
          <div className="workspace-bar__left">
            <span className="sync-pill">
              <span className="sync-pill__dot" aria-hidden="true" />
              Live Atlas Database
            </span>
          </div>
          <div className="workspace-bar__right">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={refreshAll}
            >
              Refresh Data
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={openAddForm}
            >
              + Add Product
            </button>
          </div>
        </header>

        <main className="main-content">
          {feedback && (
            <StatusBanner
              type={feedback.type}
              message={feedback.message}
              onDismiss={() => setFeedback(null)}
            />
          )}

          {activeView === 'dashboard' && (
            <DashboardPage
              metrics={metrics}
              isLoading={dashboardLoading}
              error={dashboardError}
              onRetry={loadDashboard}
              onNavigateProducts={() => handleNavigate('products')}
              onNavigateCategories={() => setActiveView('categories')}
              onSelectCategory={handleSelectCategory}
              onAddProduct={openAddForm}
            />
          )}

          {activeView === 'products' && (
            <ProductsPage
              products={products}
              isLoading={productsLoading}
              error={productsError}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              categorySummary={metrics.categorySummary}
              totalProductsCount={metrics.totalProducts}
              onSearchChange={setSearchTerm}
              onClearSearch={() => setSearchTerm('')}
              onSelectCategory={setSelectedCategory}
              onAddClick={openAddForm}
              onEditClick={openEditForm}
              onDeleteClick={setDeletingProduct}
              onAdjustStock={handleStockAdjust}
              updatingStockId={updatingStockId}
              onRetry={() => loadProducts(searchTerm, selectedCategory)}
            />
          )}

          {activeView === 'categories' && (
            <CategoriesPage
              metrics={metrics}
              isLoading={dashboardLoading}
              error={dashboardError}
              onRetry={loadDashboard}
              onSelectCategory={handleSelectCategory}
              onAddProduct={openAddForm}
            />
          )}

          {activeView === 'reports' && (
            <ReportsPage
              products={reportProducts}
              metrics={metrics}
              isLoading={reportsLoading || dashboardLoading}
              error={reportsError || dashboardError}
              onRetry={() => {
                loadDashboard();
                loadReportProducts();
              }}
              onEditClick={openEditForm}
              onAdjustStock={handleStockAdjust}
              updatingStockId={updatingStockId}
              onNavigateProducts={() => handleNavigate('products')}
            />
          )}
        </main>
      </div>

      <ProductForm
        isOpen={isFormOpen}
        initialProduct={editingProduct}
        isSubmitting={isSubmitting}
        serverError={formError}
        serverFieldErrors={formFieldErrors}
        onSubmit={handleFormSubmit}
        onClose={closeForm}
      />

      <ConfirmDialog
        product={deletingProduct}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => !isDeleting && setDeletingProduct(null)}
      />
    </div>
  );
}
