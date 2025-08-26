import React, { useState, useEffect } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VehicleFormStepOne } from './VehicleFormStepOne';
import { VehicleFormStepTwo } from './VehicleFormStepTwo';
import { VehicleFormStepThree } from './VehicleFormStepThree';
import { useStaffUsers } from '../hooks/useStaffUsers';
import { callDVLAAPI, callMOTAPI } from '../utils/vehicleAPI';
import type { VehicleFormProps } from '../types';

export function VehicleForm({ onClose, onSuccess, vehicleToEdit }: VehicleFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { combinedStaffUsers } = useStaffUsers(false);
  const [formData, setFormData] = useState({
    vin: (vehicleToEdit as any)?.vin || '',
    registration: vehicleToEdit?.registration || '',
    driver_id: (vehicleToEdit as any)?.driver_id || '',
    driver: '',
    mot_date: vehicleToEdit?.mot_date || '',
    tax_date: vehicleToEdit?.tax_date || '',
    service_date: vehicleToEdit?.service_date || '',
    insurance_date: vehicleToEdit?.insurance_date || '',
    breakdown_date: vehicleToEdit?.breakdown_date || '',
    has_congestion: (vehicleToEdit as any)?.has_congestion || false,
    has_dartford: (vehicleToEdit as any)?.has_dartford || false,
    has_clean_air: (vehicleToEdit as any)?.has_clean_air || false,
    service_interval_value: (vehicleToEdit as any)?.service_interval_value || '',
    service_interval_unit: (vehicleToEdit as any)?.service_interval_unit || 'Miles',
    notes: (vehicleToEdit as any)?.notes || '',
    ulez: (vehicleToEdit as any)?.ulez || '',
    last_service_date: (vehicleToEdit as any)?.last_service_date || ''
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === 'driver_id' && value) {
      const selectedStaff = combinedStaffUsers.find(s => s.original_id === value);
      setFormData(prev => ({
        ...prev,
        [name]: value,
        driver: selectedStaff?.name || ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted explicitly'); // Debug log
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      // Call DVLA VES API to get MOT and TAX information
      const dvlaResult = await callDVLAAPI(formData.registration);
      
      let motDate = formData.mot_date;
      let taxDate = formData.tax_date;
      let make = vehicleToEdit?.make || '';
      let model = vehicleToEdit?.model || '';
      let apiMessages = [];
      
      if (dvlaResult.success && dvlaResult.data) {
        // Update MOT and TAX dates from DVLA API
        if (dvlaResult.data.motExpiryDate) {
          motDate = dvlaResult.data.motExpiryDate;
        }
        if (dvlaResult.data.taxDueDate) {
          taxDate = dvlaResult.data.taxDueDate;
        }
        
        // Update make from DVLA API
        if (dvlaResult.data.make) {
          make = dvlaResult.data.make;
        }
        apiMessages.push('DVLA data retrieved successfully');
      } else if (dvlaResult.error === 'CORS_ERROR') {
        apiMessages.push('DVLA API: CORS error (requires backend service)');
      } else {
        apiMessages.push(`DVLA API error: ${dvlaResult.message || dvlaResult.error}`);
      }

      // Call MOT API to get model information
      const motResult = await callMOTAPI(formData.registration);
      if (motResult.success && motResult.data) {
        if (motResult.data.model) {
          model = motResult.data.model;
        }
        apiMessages.push('MOT model data retrieved successfully');
      } else if (motResult.error === 'CORS_ERROR') {
        apiMessages.push('MOT API: CORS error (requires backend service)');
      } else {
        apiMessages.push(`MOT API error: ${motResult.message || motResult.error}`);
      }
      
      const finalApiMessage = `Vehicle saved successfully. ${apiMessages.join(', ')}`;

      // Ensure driver field is never null - use a default value if no driver is selected
      let driverName = formData.driver || 'Unassigned';
      
      if (formData.driver_id) {
        const selectedStaff = combinedStaffUsers.find(s => s.original_id === formData.driver_id);
        if (selectedStaff) {
          driverName = selectedStaff.name;
        }
      }

      let error;
      if (vehicleToEdit) {
        ({ error } = await supabase
          .from('vehicles')
          .update({
            ...formData,
            vin: formData.vin || null,
            make: make,
            model: model,
            driver_id: formData.driver_id || null,
            driver: driverName, // Always provide a value, never null
            mot_date: motDate || null,
            tax_date: taxDate || null,
            service_date: formData.service_date || null,
            insurance_date: formData.insurance_date || null,
            breakdown_date: formData.breakdown_date || null,
            service_interval_value: formData.service_interval_value || null,
            notes: formData.notes || null,
            ulez: formData.ulez || null,
            last_service_date: formData.last_service_date || null
          })
          .eq('id', vehicleToEdit.id));
      } else {
        ({ error } = await supabase
          .from('vehicles')
          .insert([{
            ...formData,
            user_id: user.id,
            vin: formData.vin || null,
            make: make,
            model: model,
            driver_id: formData.driver_id || null,
            driver: driverName, // Always provide a value, never null
            mot_date: motDate || null,
            tax_date: taxDate || null,
            service_date: formData.service_date || null,
            insurance_date: formData.insurance_date || null,
            breakdown_date: formData.breakdown_date || null,
            service_interval_value: formData.service_interval_value || null,
            notes: formData.notes || null,
            ulez: formData.ulez || null,
            last_service_date: formData.last_service_date || null
          }]));
      }

      if (error) throw error;
      
      // Show success message with API status
      console.log(finalApiMessage);
      
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error saving vehicle:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    console.log('Next step clicked, current step:', currentStep); // Debug log
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    console.log('Previous step clicked, current step:', currentStep); // Debug log
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Debug effect to track step changes
  useEffect(() => {
    console.log('Current step changed to:', currentStep);
  }, [currentStep]);

  const getStepLabel = () => {
    switch (currentStep) {
      case 1:
        return 'Vehicle Information';
      case 2:
        return 'Service & Insurance Details';
      case 3:
        return 'Additional Information';
      default:
        return '';
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <VehicleFormStepOne
            formData={formData}
            combinedStaffUsers={combinedStaffUsers}
            handleChange={handleChange}
          />
        );
      case 2:
        return (
          <VehicleFormStepTwo
            formData={formData}
            handleChange={handleChange}
          />
        );
      case 3:
        return (
          <VehicleFormStepThree
            formData={formData}
            setFormData={setFormData}
            handleChange={handleChange}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-auto my-8 sm:my-4 max-h-[90vh] sm:max-h-[800px] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 p-4 sm:p-8 border-b">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
            <h2 className="text-2xl font-bold text-center sm:text-left">
              {vehicleToEdit ? 'Edit Vehicle' : 'New Vehicle'}
            </h2>
            <button
              onClick={onClose}
              className="w-full sm:w-auto text-gray-400 hover:text-gray-500 focus:outline-none flex justify-center items-center"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-8">
          <div className="mb-8 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base font-medium text-indigo-600">
                {getStepLabel()}
              </div>
              <div className="text-sm text-gray-500">
                Step {currentStep} of 3
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>

          <form className="space-y-6">
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-4 rounded-md">
                <X className="h-5 w-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {renderStep()}

            <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 pt-6 mt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-[#374151] dark:text-white dark:hover:bg-[#DC2626] rounded-md"
              >
                Cancel
              </button>
              <div className="flex flex-col sm:flex-row gap-3">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                  >
                    <ChevronLeft className="h-4 w-4 mr-1 inline" />
                    Previous
                  </button>
                )}
                {currentStep === 3 ? (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : vehicleToEdit ? 'Save Changes' : 'Add Vehicle'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1 inline" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
