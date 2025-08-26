import React, { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, ChevronLeft, X, FileText, File, Eye } from 'lucide-react';
import { AddEditModalProps } from '../types';
import { sections, sectionTypes } from '../utils/constants';

export const AddEditModal: React.FC<AddEditModalProps> = ({
  isOpen,
  isEditing,
  actionPlan,
  onClose,
  onSave,
  onActionPlanChange,
  currentStep,
  onNextStep,
  onPrevStep,
  filePreviews,
  onFileUpload,
  onRemoveFile,
  uploadingFiles,
  editingId
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Scroll to modal when it opens
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const elementTop = modalRef.current.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementTop - 30,
        behavior: 'smooth'
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const getStepLabel = () => {
    switch (currentStep) {
      case 1:
        return 'Category';
      case 2:
        return 'Item Details';
      case 3:
        return 'Service & Attachments';
      default:
        return '';
    }
  };

  const handleSectionChange = (section: string) => {
    onActionPlanChange({
      ...actionPlan,
      section,
      type: sectionTypes[section]?.[0] || '' // Set first type as default
    });
  };

  return createPortal(
    <>
      {/* Modal Backdrop */}
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 dark:bg-gray-900 dark:bg-opacity-50 z-50"></div>
      
      {/* Modal Container */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          ref={modalRef}
          className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              {isEditing ? 'Edit Item' : 'Add New Item'}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Step Indicators */}
          <div className="mb-8 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base font-medium text-indigo-600 dark:text-indigo-400">
                {getStepLabel()}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Step {currentStep} of 3
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Category */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Section *
                </label>
                <select
                  value={actionPlan.section}
                  onChange={(e) => handleSectionChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                >
                  {sections.map((section) => (
                    <option key={section} value={section}>
                      {section}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Item Details */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Item *
                  </label>
                  <input
                    type="text"
                    value={actionPlan.item || ''}
                    onChange={(e) =>
                      onActionPlanChange({ ...actionPlan, item: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type *
                  </label>
                  <select
                    value={actionPlan.type || ''}
                    onChange={(e) =>
                      onActionPlanChange({ ...actionPlan, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  >
                    {sectionTypes[actionPlan.section || '']?.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description <span className="text-gray-400 text-xs">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={actionPlan.description || ''}
                    onChange={(e) =>
                      onActionPlanChange({ ...actionPlan, description: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Serials <span className="text-gray-400 text-xs">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={actionPlan.serials || ''}
                    onChange={(e) =>
                      onActionPlanChange({ ...actionPlan, serials: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Notes <span className="text-gray-400 text-xs">(optional)</span>
                  </label>
                  <textarea
                    value={actionPlan.notes || ''}
                    onChange={(e) =>
                      onActionPlanChange({ ...actionPlan, notes: e.target.value })
                    }
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Service & Attachments */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Last Done
                  </label>
                  <input
                    type="date"
                    value={actionPlan.last_done || ''}
                    onChange={(e) => {
                      const value = e.target.value;
                      let updatedActionPlan = { ...actionPlan, last_done: value };
                      
                      // Calculate next due date if interval is set
                      if (value && actionPlan.interval_months) {
                        const lastDoneDate = new Date(value);
                        const months = parseInt(actionPlan.interval_months);
                        if (!isNaN(months)) {
                          const nextDueDate = new Date(lastDoneDate);
                          nextDueDate.setMonth(nextDueDate.getMonth() + months);
                          updatedActionPlan.next_due = nextDueDate.toISOString().split('T')[0];
                        }
                      }
                      
                      onActionPlanChange(updatedActionPlan);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Interval Months *
                  </label>
                  <input
                    type="text"
                    value={actionPlan.interval_months || ''}
                    onChange={(e) => {
                      const numericValue = e.target.value.replace(/[^\d]/g, '');
                      let updatedActionPlan = { ...actionPlan, interval_months: numericValue };
                      
                      // Calculate next due date if last done is set
                      if (numericValue && actionPlan.last_done) {
                        const lastDoneDate = new Date(actionPlan.last_done);
                        const months = parseInt(numericValue);
                        if (!isNaN(months)) {
                          const nextDueDate = new Date(lastDoneDate);
                          nextDueDate.setMonth(nextDueDate.getMonth() + months);
                          updatedActionPlan.next_due = nextDueDate.toISOString().split('T')[0];
                        }
                      }
                      
                      onActionPlanChange(updatedActionPlan);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter number (e.g., 12 for 12 months)"
                  />
                </div>
              </div>

              {/* Issue Reported Toggle Switch */}
              <div className="pt-2">
                <label className="flex items-center justify-start cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={!!actionPlan.issue}
                      onChange={(e) =>
                        onActionPlanChange({ ...actionPlan, issue: e.target.checked })
                      }
                    />
                    <div className={`block w-14 h-8 rounded-full ${actionPlan.issue ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                    <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${actionPlan.issue ? 'transform translate-x-6' : ''}`}></div>
                  </div>
                  <div className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Issue Reported
                  </div>
                </label>
              </div>

              {/* File Upload Section */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Attachments <span className="text-gray-400 text-xs">(optional)</span>
                </label>
                <div className="flex flex-col gap-2">
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-md p-6 text-center">
                    <input
                      type="file"
                      multiple
                      accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt"
                      className="hidden"
                      id="file-upload"
                      onChange={onFileUpload}
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer flex flex-col items-center justify-center"
                    >
                      {uploadingFiles ? (
                        <div className="flex flex-col items-center">
                          <svg className="animate-spin h-6 w-6 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span className="mt-2 text-sm text-gray-500">Uploading...</span>
                        </div>
                      ) : (
                        <>
                          <FileText className="h-10 w-10 text-gray-400 mb-2" />
                          <span className="mt-2 block text-sm font-medium text-gray-900 dark:text-gray-300">
                            Click to upload files
                          </span>
                          <span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">
                            Images, PDFs, Documents up to 10MB
                          </span>
                        </>
                      )}
                    </label>
                  </div>

                  {filePreviews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                      {filePreviews.map((preview) => (
                        <div key={preview.id} className="relative group">
                          <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                            {preview.file && preview.file.type.startsWith('image/') ? (
                              <img
                                src={preview.url}
                                alt={preview.name}
                                className="w-full h-full object-cover"
                              />
                            ) : preview.isExisting && preview.url && (preview.url.includes('.jpg') || preview.url.includes('.jpeg') || preview.url.includes('.png')) ? (
                              <img
                                src={preview.url}
                                alt={preview.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <File className="h-12 w-12 text-gray-400" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
                              <div className="flex space-x-2">
                                <a
                                  href={preview.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 bg-white rounded-full hover:bg-gray-100"
                                >
                                  <Eye className="h-5 w-5 text-gray-600" />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => onRemoveFile(preview.id)}
                                  className="p-2 bg-white rounded-full hover:bg-gray-100"
                                >
                                  <X className="h-5 w-5 text-gray-600" />
                                </button>
                              </div>
                            </div>
                          </div>
                          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 truncate">
                            {preview.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between space-x-4 mt-8">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <button
                  onClick={onPrevStep}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  <ChevronLeft className="h-4 w-4 mr-1 inline" />
                  Previous
                </button>
              )}
              
              {currentStep < 3 ? (
                <button
                  onClick={onNextStep}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1 inline" />
                </button>
              ) : (
                <button
                  onClick={() => onSave(editingId || undefined)}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEditing ? 'Save' : 'Add'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};
