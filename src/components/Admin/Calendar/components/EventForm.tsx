import React from 'react';
import type { CalendarEvent, CalendarCategory, CombinedStaffUser, EventFormData } from '../types';
import { toLocalISOString, getUserIdHash } from '../utils';

interface EventFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  newEvent: Partial<EventFormData>;
  setNewEvent: (event: Partial<EventFormData>) => void;
  calendars: CalendarCategory[];
  combinedStaffUsers: CombinedStaffUser[];
  editingEvent: CalendarEvent | null;
  onStartTimeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const EventForm: React.FC<EventFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  newEvent,
  setNewEvent,
  calendars,
  combinedStaffUsers,
  editingEvent,
  onStartTimeChange,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">{editingEvent ? 'Edit Event' : 'Add New Event'}</h3>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={newEvent.title || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewEvent({ ...newEvent, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                required
              />
            </div>
        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Calendar</label>
              <select
                value={newEvent.calendarId || ''}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNewEvent({ ...newEvent, calendarId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
              >
                {calendars.map(calendar => (
                  <option key={calendar.id} value={calendar.id}>{calendar.name}</option>
                ))}
              </select>
            </div>
        
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-medium text-gray-700">All Day</label>
                <button
                  type="button"
                  onClick={() => setNewEvent({ ...newEvent, allDay: !newEvent.allDay })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                    newEvent.allDay ? 'bg-indigo-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      newEvent.allDay ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
        
            {!newEvent.allDay && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start</label>
                  <input
                    type="datetime-local"
                    value={newEvent.start ? toLocalISOString(newEvent.start) : ''}
                    onChange={onStartTimeChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                    required={!newEvent.allDay}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End</label>
                  <input
                    type="datetime-local"
                    value={newEvent.end ? toLocalISOString(newEvent.end) : ''}
                    onChange={(e) => setNewEvent({ ...newEvent, end: new Date(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                    required={!newEvent.allDay}
                  />
                </div>
              </div>
            )}
        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={newEvent.location || ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewEvent({ ...newEvent, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
              />
            </div>
        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={newEvent.notes || ''}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewEvent({ ...newEvent, notes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white text-sm"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assigned Staff <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-300 rounded-md p-2 dark:bg-[#29303b] dark:border-gray-600">
                {combinedStaffUsers.map((member) => {
                  // For staff members, use their numeric ID directly
                  // For users, we'll use negative IDs to distinguish them from staff
                  let isChecked = false;
                  if (member.type === 'staff') {
                    const staffId = member.original_id as number;
                    isChecked = (newEvent.assigned_to || []).includes(staffId);
                  } else {
                    // For users, use the helper function to get consistent ID
                    const userId = member.original_id as string;
                    const negativeId = getUserIdHash(userId);
                    isChecked = (newEvent.assigned_to || []).includes(negativeId);
                  }
                  
                  return (
                    <label
                      key={member.id}
                      className="relative flex items-center p-2 rounded-md hover:bg-gray-50 cursor-pointer group"
                    >
                      <div className="flex items-center h-5">
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              let newStaffIds: number[];
                              
                              if (member.type === 'staff') {
                                // Handle staff members normally
                                const staffId = member.original_id as number;
                                newStaffIds = e.target.checked
                                  ? [...(newEvent.assigned_to || []), staffId]
                                  : (newEvent.assigned_to || []).filter((id) => id !== staffId);
                              } else {
                                // For users, use the helper function to get consistent ID
                                const userId = member.original_id as string;
                                const negativeId = getUserIdHash(userId);
                                
                                newStaffIds = e.target.checked
                                  ? [...(newEvent.assigned_to || []), negativeId]
                                  : (newEvent.assigned_to || []).filter((id) => id !== negativeId);
                              }
                              
                              setNewEvent({
                                ...newEvent,
                                assigned_to: newStaffIds,
                              });
                            }}
                            className="peer appearance-none h-5 w-5 border border-gray-300 rounded-md transition-all duration-200 ease-in-out cursor-pointer checked:border-indigo-600 checked:bg-indigo-600 hover:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/30"
                          />
                          <svg
                            className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none text-white peer-checked:opacity-100 opacity-0 transition-opacity duration-200"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M13.3334 4L6.00008 11.3333L2.66675 8"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="ml-3 flex items-center">
                          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">
                            {member.name}
                          </span>
                          <span className="ml-2 text-xs text-gray-500">
                            {member.position || (member.type === 'user' ? 'User' : '')}
                          </span>
                          <span className={`ml-2 inline-flex px-1.5 py-0.5 text-xs font-semibold rounded-full ${
                            member.type === 'staff' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {member.type}
                          </span>
                        </div>
                      </div>
                    </label>
                  );
                })}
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
                {editingEvent ? 'Update Event' : 'Add Event'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
