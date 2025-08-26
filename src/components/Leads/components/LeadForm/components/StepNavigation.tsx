import React from 'react';
import { FORM_STEPS } from '../../shared/constants';

interface StepNavigationProps {
  currentStep: number;
  loading: boolean;
  isEditing: boolean;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function StepNavigation({
  currentStep,
  loading,
  isEditing,
  onClose,
  onPrevious,
  onNext,
  onSubmit
}: StepNavigationProps) {
  const isLastStep = currentStep === FORM_STEPS.length;
  const isFirstStep = currentStep === 1;

  return (
    <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 pt-4 border-gray-200 dark:border-gray-600">
      <button
        type="button"
        onClick={onClose}
        className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
      >
        Cancel
      </button>
      <div className="flex flex-col sm:flex-row gap-3">
        {!isFirstStep && (
          <button
            type="button"
            onClick={onPrevious}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Previous
          </button>
        )}
        {isLastStep ? (
          <button
            type="button"
            onClick={onSubmit}
            disabled={loading}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 dark:bg-indigo-500 rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading
              ? 'Saving...'
              : isEditing
              ? 'Update Lead'
              : 'Create Lead'}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 dark:bg-indigo-500 rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
