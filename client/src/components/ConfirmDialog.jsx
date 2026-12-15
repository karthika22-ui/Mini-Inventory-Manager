import { useEffect } from 'react';

export default function ConfirmDialog({
  product,
  isDeleting,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!product) {
      return undefined;
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, isDeleting, onCancel]);

  if (!product) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-confirm-title"
    >
      <div className="modal-card modal-card--compact">
        <div className="modal-card__header">
          <h2 id="delete-confirm-title" className="modal-card__title">
            Delete Product
          </h2>
          <button
            type="button"
            className="icon-button"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="Close confirmation dialog"
          >
            ×
          </button>
        </div>

        <p className="confirm-message">
          Are you sure you want to delete <strong>{product.name}</strong>? This
          action will permanently remove the product from your inventory.
        </p>

        <div className="modal-card__footer">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete Product'}
          </button>
        </div>
      </div>
    </div>
  );
}
