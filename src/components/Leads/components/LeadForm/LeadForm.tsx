import React from 'react';
import { X } from 'lucide-react';
import { LeadFormProps } from '../shared/types';
import { useLeadForm } from '../../hooks/useLeadForm';
import { StepIndicator } from './components/StepIndicator';
import { StepNavigation } from './components/StepNavigation';
import { LeadDetailsStep } from './steps/LeadDetailsStep';
import { ActivityStep } from './steps/ActivityStep';
import { NotesStep } from './steps/NotesStep';

export function LeadForm({ onClose, onSuccess, leadToEdit, initialStep = 1 }: LeadFormProps) {
  const {
    formData,
    loading,
    error,
    currentStep,
    setCurrentStep,
    currentUser,
    handleSubmit,
    handleChange,
    nextStep,
    prevStep,
  } = useLeadForm({ leadToEdit, initialStep, onSuccess, onClose });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit(e);
  };

  const handleClose = () => {
    onClose();
    setCurrentStep(1);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <LeadDetailsStep formData={formData} onChange={handleChange} />;
      case 2:
        return <ActivityStep leadToEdit={leadToEdit} currentUser={currentUser} />;
      case 3:
        return <NotesStep leadToEdit={leadToEdit} currentUser={currentUser} />;
      default:
        return <LeadDetailsStep formData={formData} onChange={handleChange} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-screen w-screen flex items-center justify-center z-50">
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-2xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            {leadToEdit ? 'Edit Lead' : 'Add New Lead'}
          </h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <StepIndicator currentStep={currentStep} />

        <form onSubmit={handleFormSubmit} className="space-y-4">
          {renderCurrentStep()}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-3">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <StepNavigation
            currentStep={currentStep}
            loading={loading}
            isEditing={!!leadToEdit}
            onClose={handleClose}
            onPrevious={prevStep}
            onNext={nextStep}
            onSubmit={() => handleSubmit(new Event('submit') as any)}
          />
        </form>
      </div>
    </div>
  );
}
