import React from 'react';
import { FORM_STEPS } from '../../shared/constants';

interface StepIndicatorProps {
  currentStep: number;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentStepData = FORM_STEPS.find(step => step.id === currentStep);
  
  return (
    <div className="mb-8 w-full">
      <div className="flex items-center justify-between mb-4">
        <div className="text-base font-medium text-indigo-600 dark:text-indigo-400">
          {currentStepData?.label || 'Unknown Step'}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Step {currentStep} of {FORM_STEPS.length}
        </div>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div 
          className="bg-indigo-600 dark:bg-indigo-500 h-2 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${(currentStep / FORM_STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
