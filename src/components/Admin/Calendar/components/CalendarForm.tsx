import React from 'react';
import type { CalendarCategory, CalendarFormData } from '../types';
import { colors } from '../utils';

interface CalendarFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  newCalendar: CalendarFormData;
  setNewCalendar: (calendar: CalendarFormData) => void;
  editingCalendar: CalendarCategory | null;
}

export const CalendarForm: React.FC<CalendarFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  newCalendar,
  setNewCalendar,
  editingCalendar,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingCalendar ? 'Edit Calendar' : 'Add New Calendar'}
          </h3>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={newCalendar.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewCalendar({ ...newCalendar, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
              <div className="flex flex-wrap gap-2">
                {colors.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setNewCalendar({ ...newCalendar, color })}
                    className={`w-8 h-8 rounded-full ${color} ${
                      newCalendar.color === color ? 'ring-2 ring-gray-400 ring-offset-2' : ''
                    } transition-all duration-200 hover:scale-110`}
                  />
                ))}
              </div>
            </div>
        
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                {editingCalendar ? 'Update Calendar' : 'Add Calendar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
