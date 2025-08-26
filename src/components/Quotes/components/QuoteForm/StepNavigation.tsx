import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FormStep } from '../../types';

interface StepNavigationProps {
  currentStep: FormStep;
  onClose: () => void;
  prevStep: () => void;
  nextStep: () => void;
  handleSubmit: () => void;
  loading: boolean;
  itemsCount: number;
  quoteToEdit?: any;
}

export const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStep,
  onClose,
  prevStep,
  nextStep,
  handleSubmit,
  loading,
  itemsCount,
  quoteToEdit
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0">
      <button
        type="button"
        onClick={onClose}
        className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-red-600 dark:hover:text-white"
      >
        Cancel
      </button>
      <div className="flex flex-col sm:flex-row gap-3">
        {currentStep > FormStep.DETAILS && (
          <button
            type="button"
            onClick={prevStep}
            className="w-full sm:w-auto inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>
        )}
        {currentStep < FormStep.NOTES ? (
          <button
            type="button"
            onClick={nextStep}
            disabled={currentStep === FormStep.ITEMS && itemsCount === 0}
            className="w-full sm:w-auto inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || itemsCount === 0}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {loading
              ? 'Saving...'
              : quoteToEdit
              ? 'Update Quote'
              : 'Create Quote'}
          </button>
        )}
      </div>
    </div>
  );
};
