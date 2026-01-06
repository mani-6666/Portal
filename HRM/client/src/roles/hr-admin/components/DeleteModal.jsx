import React from 'react';

export default function DeleteModal({ isOpen, itemName, itemType = 'item', onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-8 w-full max-w-md text-center">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Delete</h2>
        <p className="text-gray-700 mb-6">
          Are you sure you want to delete <span className="font-semibold">{itemName}</span> {itemType}?
        </p>
        <p className="text-gray-600 text-sm mb-8">
          This action cannot be undone.
        </p>

        <div className="flex gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-8 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-8 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
