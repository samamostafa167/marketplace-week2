import React from 'react';

function DeleteItem({ item, onConfirmDelete, onCancel }) {
  if (!item) return null;

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <header className="auth-header">
          <h2>Delete Item</h2>
          <p>Are you sure you want to delete "{item.title}"?</p>
        </header>

        <div className="profile-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onConfirmDelete(item.id)}
          >
            Confirm Delete
          </button>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteItem;