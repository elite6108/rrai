import React from 'react';
import { FormStep } from '../../types';

interface StepIndicatorProps {
  currentStep: FormStep;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const stepLabels = ['Details', 'Items', 'Notes'];
  
  return (
    <div className="mb-8 w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-base font-medium text-indigo-600">
          {stepLabels[currentStep]}
        </div>
        <div className="text-sm text-gray-500">
          Step {currentStep + 1} of 3
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${((currentStep + 1) / 3) * 100}%` }}
        />
      </div>
    </div>
  );
};
