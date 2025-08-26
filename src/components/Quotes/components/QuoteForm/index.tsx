import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { useQuoteForm } from '../../hooks/useQuoteForm';
import { StepIndicator } from './StepIndicator';
import { DetailsStep } from './DetailsStep';
import { ItemsStep } from './ItemsStep';
import { NotesStep } from './NotesStep';
import { StepNavigation } from './StepNavigation';
import type { QuoteFormProps } from '../../types';
import { FormStep } from '../../types';

export const QuoteForm: React.FC<QuoteFormProps> = ({ 
  onClose, 
  onSuccess, 
  quoteToEdit,
  preselectedProject = null,
  disableProjectSelection = false
}) => {
  const {
    currentStep,
    loading,
    error,
    projects,
    customers,
    createdByName,
    includeVat,
    setIncludeVat,
    overrideSubtotal,
    setOverrideSubtotal,
    manualSubtotal,
    setManualSubtotal,
    paymentTerms,
    customPaymentTerms,
    setCustomPaymentTerms,
    formData,
    setFormData,
    calculateSubtotal,
    calculateTotal,
    addItem,
    updateItem,
    removeItem,
    nextStep,
    prevStep,
    handleSubmit,
  } = useQuoteForm({ quoteToEdit, preselectedProject, onSuccess, onClose });

  // Render appropriate step content
  const renderStepContent = () => {
    switch (currentStep) {
      case FormStep.DETAILS:
        return (
          <DetailsStep
            createdByName={createdByName}
            formData={formData}
            setFormData={setFormData}
            projects={projects}
            customers={customers}
            disableProjectSelection={disableProjectSelection}
          />
        );
      case FormStep.ITEMS:
        return (
          <ItemsStep
            formData={formData}
            addItem={addItem}
            updateItem={updateItem}
            removeItem={removeItem}
            overrideSubtotal={overrideSubtotal}
            setOverrideSubtotal={setOverrideSubtotal}
            includeVat={includeVat}
            setIncludeVat={setIncludeVat}
            manualSubtotal={manualSubtotal}
            setManualSubtotal={setManualSubtotal}
            calculateSubtotal={calculateSubtotal}
            calculateTotal={calculateTotal}
          />
        );
      case FormStep.NOTES:
        return (
          <NotesStep
            formData={formData}
            setFormData={setFormData}
            paymentTerms={paymentTerms}
            customPaymentTerms={customPaymentTerms}
            setCustomPaymentTerms={setCustomPaymentTerms}
            overrideSubtotal={overrideSubtotal}
            includeVat={includeVat}
            calculateSubtotal={calculateSubtotal}
            calculateTotal={calculateTotal}
          />
        );
      default:
        return (
          <DetailsStep
            createdByName={createdByName}
            formData={formData}
            setFormData={setFormData}
            projects={projects}
            customers={customers}
            disableProjectSelection={disableProjectSelection}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-screen w-screen flex items-center justify-center">
      <div className="relative bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-4xl m-4 my-4 sm:my-8 max-h-[90vh] sm:max-h-[800px] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 pb-4 mb-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">
              {quoteToEdit ? 'Edit Quote' : 'New Quote'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>
        
        <StepIndicator currentStep={currentStep} />

        <div className="space-y-6">
          {renderStepContent()}
          
          <StepNavigation
            currentStep={currentStep}
            onClose={onClose}
            prevStep={prevStep}
            nextStep={nextStep}
            handleSubmit={handleSubmit}
            loading={loading}
            itemsCount={formData.items.length}
            quoteToEdit={quoteToEdit}
          />

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-4 rounded-md mt-4">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
