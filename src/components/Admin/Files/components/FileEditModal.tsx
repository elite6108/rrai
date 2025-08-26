import React from 'react';
import { createPortal } from 'react-dom';

interface FileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  fileName: string;
  onFileNameChange: (name: string) => void;
  extension: string;
  loading?: boolean;
}

export const FileEditModal: React.FC<FileEditModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  fileName,
  onFileNameChange,
  extension,
  loading = false
}) => {
  if (!isOpen) return null;

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return createPortal(
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50 p-4">
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-sm w-full">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Edit File Name
        </h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              File name (without extension)
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => onFileNameChange(e.target.value)}
              placeholder="File name"
              className="block w-full px-3 py-2.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white touch-manipulation text-base"
              onKeyPress={handleKeyPress}
              autoFocus
            />
          </div>
          {extension && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                File extension (cannot be changed)
              </label>
              <input
                type="text"
                value={extension}
                readOnly
                className="block w-full px-3 py-2.5 border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-600 dark:border-gray-600 dark:text-gray-300 text-base cursor-not-allowed"
              />
            </div>
          )}
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Final name: <span className="font-medium">{fileName.trim()}{extension}</span>
          </div>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 touch-manipulation"
          >
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={!fileName.trim() || loading}
            className="px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 touch-manipulation flex items-center"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Saving...
              </>
            ) : (
              'Save'
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
