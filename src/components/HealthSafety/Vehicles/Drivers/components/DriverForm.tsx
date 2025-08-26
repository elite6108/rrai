import React, { useState, useEffect } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { X, AlertTriangle } from 'lucide-react';
import { useStaffUsers } from '../../shared/hooks/useStaffUsers';
import { DriverFormStepOne } from './DriverFormStepOne';
import { DriverFormStepTwo } from './DriverFormStepTwo';
import type { DriverFormProps, CombinedStaffUser } from '../../shared/types';

export function DriverForm({ onClose, onSuccess, availableStaff, selectedStaff, driverToEdit }: DriverFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { combinedStaffUsers } = useStaffUsers(true);
  const [isNewDriver, setIsNewDriver] = useState(!!driverToEdit?.full_name);
  const [formData, setFormData] = useState({
    staff_id: driverToEdit?.staff_id || selectedStaff?.id || '',
    full_name: driverToEdit?.full_name || '',
    licence_number: driverToEdit?.licence_number || '',
    licence_expiry: driverToEdit?.licence_expiry || '',
    last_check: driverToEdit?.last_check || '',
    points: driverToEdit?.points || 0,
  });

  // When editing, we need to include the current staff member in the options
  const staffOptions = driverToEdit 
    ? [...combinedStaffUsers, selectedStaff ? {
        id: `staff_${selectedStaff.id}`,
        name: selectedStaff.name,
        type: 'staff' as const,
        original_id: selectedStaff.id.toString(),
        email: selectedStaff.email || '',
        position: selectedStaff.position
      } : null].filter(Boolean) as CombinedStaffUser[]
    : combinedStaffUsers;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updatedFormData = { ...prev, [name]: value };

      if (name === 'staff_id' && !isNewDriver) {
        const selectedPerson = combinedStaffUsers.find(p => p.original_id === value);
        if (selectedPerson?.type === 'worker') {
          // Find worker data to get driving licence number
          const worker = combinedStaffUsers.find(w => w.id === selectedPerson.id);
          if (worker) {
            updatedFormData.licence_number = ''; // Workers might have licence numbers
          }
        } else {
          updatedFormData.licence_number = '';
        }
      }
      return updatedFormData;
    });
  };

  const handleNext = () => {
    setError(null);
    if (isNewDriver) {
      if (!formData.full_name.trim()) {
        setError("Please enter the driver's full name");
        return;
      }
    } else {
      if (!formData.staff_id) {
        setError('Please select a staff member');
        return;
      }
    }
    setStep(2);
  };

  const handlePrevious = () => {
    setStep(1);
  };

  const handleSubmit = async () => {
    if (step !== 2) return;

    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      if (!formData.licence_number) throw new Error('Please enter a licence number');
      if (!formData.licence_expiry) throw new Error('Please enter a licence expiry date');

      const dataToSave: any = {
        licence_number: formData.licence_number,
        licence_expiry: formData.licence_expiry,
        last_check: formData.last_check || null,
        points: formData.points || 0,
      };

      if (isNewDriver) {
        if (!formData.full_name.trim()) throw new Error("Please enter the driver's full name");
        dataToSave.full_name = formData.full_name.trim();
        dataToSave.staff_id = null;
      } else {
        if (!formData.staff_id) throw new Error('Please select a staff member');
        const selectedPerson = combinedStaffUsers.find(p => p.original_id === formData.staff_id);
        if (!selectedPerson) throw new Error('Selected person not found');

        if (selectedPerson.type === 'staff') {
          dataToSave.staff_id = parseInt(selectedPerson.original_id, 10);
          dataToSave.full_name = null;
        } else { // User or Worker
          dataToSave.staff_id = null;
          dataToSave.full_name = selectedPerson.name;
        }
      }

      let error;
      if (driverToEdit) {
        ({ error } = await supabase
          .from('drivers')
          .update(dataToSave)
          .eq('id', driverToEdit.id));
      } else {
        dataToSave.user_id = user.id;
        ({ error } = await supabase
          .from('drivers')
          .insert([dataToSave]));
      }

      if (error) throw error;
      
      onSuccess();
      onClose();
    } catch (err) {
      console.error('Error saving driver:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold">
            {driverToEdit ? 'Edit Driver Licence Information' : 'Add Driver Licence Information'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form className="p-4 space-y-4">
          <div className="mb-8 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base font-medium text-indigo-600">
                {step === 1 ? 'Driver' : 'Licence'}
              </div>
              <div className="text-sm text-gray-500">
                Step {step} of 2
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>
          
          {step === 1 && (
            <DriverFormStepOne
              isNewDriver={isNewDriver}
              setIsNewDriver={setIsNewDriver}
              formData={formData}
              handleChange={handleChange}
              staffOptions={staffOptions}
              driverToEdit={driverToEdit}
            />
          )}

          {step === 2 && (
            <DriverFormStepTwo
              formData={formData}
              handleChange={handleChange}
            />
          )}
          
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-4 rounded-md">
              <AlertTriangle className="h-5 w-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="flex justify-between items-center pt-4">
            <div>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 dark:bg-[#374151] dark:text-white dark:hover:bg-[#DC2626] rounded-md"
              >
                Cancel
              </button>
            </div>
            <div className="flex items-center space-x-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Previous
                </button>
              )}
              {step < 2 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving...' : driverToEdit ? 'Update Licence Info' : 'Save'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
