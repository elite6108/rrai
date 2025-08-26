import React from 'react';
import { X, Search } from 'lucide-react';
import { getFilteredIcons } from '../utils/helpers';
import type { CategoryFormData } from '../types';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  title: string;
  formData: CategoryFormData;
  onFormDataChange: (data: CategoryFormData) => void;
  iconSearch: string;
  onIconSearchChange: (search: string) => void;
  submitButtonText: string;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  formData,
  onFormDataChange,
  iconSearch,
  onIconSearchChange,
  submitButtonText
}) => {
  if (!isOpen) return null;

  const filteredIcons = getFilteredIcons(iconSearch);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center z-50 p-4">
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-lg w-full">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">{title}</h3>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Search Icons
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={iconSearch}
                onChange={(e) => onIconSearchChange(e.target.value)}
                placeholder="Search icons..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Icon
            </label>
            
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 max-h-48 sm:max-h-64 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-md p-3">
              {filteredIcons.map((iconData) => {
                const IconComponent = iconData.icon;
                return (
                  <button
                    key={iconData.name}
                    type="button"
                    onClick={() => onFormDataChange({ ...formData, icon: iconData.name })}
                    className={`p-2 sm:p-2 rounded-md border-2 transition-colors ${
                      formData.icon === iconData.name
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                    title={iconData.name}
                  >
                    <IconComponent className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </button>
                );
              })}
            </div>
            
            {filteredIcons.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                No icons found matching "{iconSearch}"
              </p>
            )}
            
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Selected: {formData.icon}
            </p>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {submitButtonText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
