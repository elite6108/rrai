import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Task, Board, Project, CombinedStaffUser, TaskFormData, Message } from '../types';
import { TaskInfoTab } from './TaskInfoTab';
import { TaskNotesTab } from './TaskNotesTab';
import { TaskAttachmentsTab } from './TaskAttachmentsTab';
import { TaskChatTab } from './TaskChatTab';

interface TaskModalProps {
  showTaskModal: boolean;
  editingTask: Task | null;
  taskFormData: TaskFormData;
  setTaskFormData: React.Dispatch<React.SetStateAction<TaskFormData>>;
  boards: Board[];
  projects: Project[];
  combinedStaffUsers: CombinedStaffUser[];
  messages: Message[];
  newMessage: string;
  setNewMessage: React.Dispatch<React.SetStateAction<string>>;
  activeTab: 'info' | 'notes' | 'attachments' | 'chat';
  setActiveTab: React.Dispatch<React.SetStateAction<'info' | 'notes' | 'attachments' | 'chat'>>;
  user: any;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
  onSendMessage: () => void;
  onRemoveFile: (index: number) => void;
  onRemoveExistingAttachment: (index: number) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  showTaskModal,
  editingTask,
  taskFormData,
  setTaskFormData,
  boards,
  projects,
  combinedStaffUsers,
  messages,
  newMessage,
  setNewMessage,
  activeTab,
  setActiveTab,
  user,
  onSubmit,
  onClose,
  onSendMessage,
  onRemoveFile,
  onRemoveExistingAttachment,
}) => {
  if (!showTaskModal) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Only submit if explicitly triggered by submit button click, never on tab changes
  };

  return createPortal(
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto z-50 p-4">
      <div className="flex items-start justify-center min-h-full">
        <div className="relative bg-white rounded-lg shadow-lg-xl p-4 sm:p-6 w-full max-w-full sm:max-w-4xl my-4 sm:my-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              {editingTask ? 'Edit Task' : 'Add Task'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="mb-8 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base font-medium text-indigo-600">
                {activeTab === 'info' ? 'Details' : activeTab === 'notes' ? 'Notes' : activeTab === 'attachments' ? 'Attachments' : 'Chat'}
              </div>
              <div className="text-sm text-gray-500">
                Step {activeTab === 'info' ? '1' : activeTab === 'notes' ? '2' : activeTab === 'attachments' ? '3' : '4'} of 4
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${(activeTab === 'info' ? 1 : activeTab === 'notes' ? 2 : activeTab === 'attachments' ? 3 : 4) / 4 * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleFormSubmit}>
            {/* Tab Content */}
            <div className="max-h-[60vh] sm:max-h-[500px] overflow-y-auto pr-4">
              {activeTab === 'info' && (
                <TaskInfoTab
                  taskFormData={taskFormData}
                  setTaskFormData={setTaskFormData}
                  boards={boards}
                  projects={projects}
                  combinedStaffUsers={combinedStaffUsers}
                />
              )}

              {activeTab === 'notes' && (
                <TaskNotesTab
                  taskFormData={taskFormData}
                  setTaskFormData={setTaskFormData}
                />
              )}

              {activeTab === 'attachments' && (
                <TaskAttachmentsTab
                  taskFormData={taskFormData}
                  setTaskFormData={setTaskFormData}
                  onRemoveFile={onRemoveFile}
                  onRemoveExistingAttachment={onRemoveExistingAttachment}
                />
              )}

              {activeTab === 'chat' && (
                editingTask ? (
                  <TaskChatTab
                    messages={messages}
                    newMessage={newMessage}
                    setNewMessage={setNewMessage}
                    user={user}
                    onSendMessage={onSendMessage}
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        Chat will be available after creating the task
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        You can add messages and communicate with team members once the task is saved.
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-4 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-red-600 dark:hover:text-white w-full sm:w-auto"
              >
                Cancel
              </button>
              {activeTab !== 'info' && (
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === 'notes') setActiveTab('info');
                    if (activeTab === 'attachments') setActiveTab('notes');
                    if (activeTab === 'chat') setActiveTab('attachments');
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:hover:text-white w-full sm:w-auto"
                >
                  Previous
                </button>
              )}
              {activeTab !== 'chat' ? (
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === 'info') setActiveTab('notes');
                    if (activeTab === 'notes') setActiveTab('attachments');
                    if (activeTab === 'attachments') setActiveTab('chat');
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 w-full sm:w-auto"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={(e) => onSubmit(e)}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 w-full sm:w-auto"
                >
                  {editingTask ? 'Save Changes' : 'Create Task'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};
