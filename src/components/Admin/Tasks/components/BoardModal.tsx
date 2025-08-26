import React from 'react';
import { createPortal } from 'react-dom';
import { Board } from '../types';

interface BoardModalProps {
  showBoardModal: boolean;
  editingBoard: Board | null;
  boardFormData: {
    name: string;
    description: string;
    border_color: string;
  };
  setBoardFormData: React.Dispatch<React.SetStateAction<{
    name: string;
    description: string;
    border_color: string;
  }>>;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const BoardModal: React.FC<BoardModalProps> = ({
  showBoardModal,
  editingBoard,
  boardFormData,
  setBoardFormData,
  onSubmit,
  onClose,
}) => {
  if (!showBoardModal) return null;

  return createPortal(
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto flex items-center justify-center z-50">
      <div className="relative bg-white rounded-lg shadow-lg-xl p-6 max-w-md w-full m-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {editingBoard ? 'Edit Board' : 'Add Board'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400 focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-6 w-6">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
        <form onSubmit={onSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={boardFormData.name}
                onChange={(e) =>
                  setBoardFormData({
                    ...boardFormData,
                    name: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-[#29303b] dark:border-gray-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={boardFormData.description}
                onChange={(e) =>
                  setBoardFormData({
                    ...boardFormData,
                    description: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-[#29303b] dark:border-gray-600"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Border Color
              </label>
              <input
                type="color"
                value={boardFormData.border_color}
                onChange={(e) =>
                  setBoardFormData({
                    ...boardFormData,
                    border_color: e.target.value,
                  })
                }
                className="w-full"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-red-600 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
            >
              {editingBoard ? 'Save Changes' : 'Create Board'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
