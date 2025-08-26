import React from 'react';
import { X } from 'lucide-react';
import { DSEFormProps } from './types';
import { useDSEForm } from './hooks/useDSEForm';
import { TOTAL_STEPS, calculateProgress } from './utils/constants';
import {
  PersonalInfoStep,
  KeyboardStep,
  MouseStep,
  ScreenStep,
  VisionStep,
  FurnitureStep,
  EnvironmentStep,
  FeedbackStep,
} from './components/FormSteps';

export function DSEForm({ onClose }: DSEFormProps) {
  const {
    currentStep,
    formData,
    setCurrentStep,
    setFormData,
    handleSubmit,
    getStepLabel,
  } = useDSEForm();

  const handleFormSubmit = async () => {
    await handleSubmit();
    onClose();
  };

  const renderStep = () => {
    const stepProps = { formData, setFormData };
    
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep {...stepProps} />;
      case 2:
        return <KeyboardStep {...stepProps} />;
      case 3:
        return <MouseStep {...stepProps} />;
      case 4:
        return <ScreenStep {...stepProps} />;
      case 5:
        return <VisionStep {...stepProps} />;
      case 6:
        return <FurnitureStep {...stepProps} />;
      case 7:
        return <EnvironmentStep {...stepProps} />;
      case 8:
        return <FeedbackStep {...stepProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl p-4 sm:p-8 max-w-2xl w-full m-4 max-h-[calc(100vh-2rem)] sm:max-h-[800px] flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">DSE Assessment</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-8 w-full">
          <div className="flex items-center justify-between mb-4">
            <div className="text-base font-medium text-indigo-600">
              {getStepLabel()}
            </div>
            <div className="text-sm text-gray-500">
              Step {currentStep} of {TOTAL_STEPS}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
              style={{ width: `${calculateProgress(currentStep)}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-1 overflow-y-auto pr-2">
            {renderStep()}
          </div>

          <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 pt-6 mt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-red-600 dark:hover:text-white"
            >
              Cancel
            </button>
            <div className="flex flex-col sm:flex-row gap-3">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left h-4 w-4 mr-1 inline" style={{ marginTop: '-2px' }}><path d="m15 18-6-6 6-6"></path></svg>
                  Previous
                </button>
              )}
              {currentStep === TOTAL_STEPS ? (
                <button
                  type="button"
                  onClick={handleFormSubmit}
                  className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Complete & Save
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Next
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-4 w-4 ml-1 inline" style={{ marginTop: '-2px' }}><path d="m9 18 6-6-6-6"></path></svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
