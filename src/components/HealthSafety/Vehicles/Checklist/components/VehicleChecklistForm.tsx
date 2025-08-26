import React, { useState, useEffect } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { X, AlertCircle, ChevronLeft, ChevronRight, Save, Loader2 } from 'lucide-react';
import { NumberPlate } from '../../shared/components/NumberPlate';
import { ChecklistFormStepOne } from './ChecklistFormStepOne';
import { ChecklistFormSteps } from './ChecklistFormSteps';
import { handleImageUpload, handleRemoveImage, generateSignedUrls } from '../utils/imageUpload';
import type { VehicleChecklistFormProps, ChecklistItem } from '../../shared/types';

interface DriverWithStaff {
  id: string;
  staff_id: number;
  licence_number: string;
  licence_expiry: string;
  user_id: string;
  staff: {
    name: string;
  };
}

export default function VehicleChecklistForm({
  vehicle,
  checklistToEdit,
  onClose,
  onSuccess,
}: VehicleChecklistFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [notes, setNotes] = useState('');
  const [createdByName, setCreatedByName] = useState('');
  const [driverName, setDriverName] = useState('');
  const [drivers, setDrivers] = useState<DriverWithStaff[]>([]);
  const [loadingDrivers, setLoadingDrivers] = useState(false);
  const [mileage, setMileage] = useState('');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [uploadingImage, setUploadingImage] = useState<string | null>(null);

  useEffect(() => {
    if (checklistToEdit) {
      // When editing, we need to generate signed URLs for all images
      const loadChecklistWithSignedUrls = async () => {
        const itemsWithSignedUrls = await generateSignedUrls(checklistToEdit.items);
        
        setItems(itemsWithSignedUrls);
        setNotes(checklistToEdit.notes || '');
        setCreatedByName(checklistToEdit.created_by_name);
        setDriverName(checklistToEdit.driver_name);
        setMileage(checklistToEdit.mileage);
        setFrequency(checklistToEdit.frequency);
      };
      
      loadChecklistWithSignedUrls();
    }
    fetchUserFullName();
    fetchDrivers();
  }, [checklistToEdit]);

  const fetchUserFullName = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.user_metadata?.display_name) {
        setCreatedByName(user.user_metadata.display_name);
      }
    } catch (err) {
      console.error('Error fetching user display name:', err);
    }
  };

  const fetchDrivers = async () => {
    try {
      setLoadingDrivers(true);
      const { data, error } = await supabase
        .from('drivers')
        .select(`
          *,
          staff (
            name
          )
        `)
        .order('staff(name)', { ascending: true });

      if (error) throw error;
      setDrivers(data || []);
    } catch (err) {
      console.error('Error fetching drivers:', err);
      setError(err instanceof Error ? err.message : 'An error occurred while fetching drivers');
    } finally {
      setLoadingDrivers(false);
    }
  };

  const handleAddItem = (category: 'inside' | 'outside') => {
    const newItem: ChecklistItem = {
      id: crypto.randomUUID(),
      name: '',
      status: 'pass',
      notes: '',
      image_url: '',
      temp_category: category,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (
    id: string,
    field: keyof ChecklistItem,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          // For name field, check if already selected
          if (field === 'name' && value) {
            const isItemAlreadySelected = prev.some(
              (otherItem) => otherItem.id !== id && otherItem.name === value
            );

            if (isItemAlreadySelected) {
              setError('This item has already been selected');
              return item;
            }
            setError(null);
          }

          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleImageUploadWrapper = async (itemId: string, file: File) => {
    await handleImageUpload(itemId, file, vehicle.id, setUploadingImage, setError, setItems);
  };

  const handleRemoveImageWrapper = (itemId: string) => {
    handleRemoveImage(itemId, setItems);
  };
  
  const validateStep = (step: number): boolean => {
    setError(null);
    switch(step) {
      case 1:
        if (!createdByName.trim() || !driverName.trim() || !mileage.trim()) {
          setError("Please fill out all required fields for this step.");
          return false;
        }
        break;
      case 2:
      case 3:
        if (items.length === 0 || items.some(item => !item.name.trim())) {
          setError("Please add and name at least one checklist item.");
          return false;
        }
        break;
      // Step 4 is optional
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(prev => prev + 1);
      } else {
        handleSubmit(new Event('submit') as any);
      }
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2)) {
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const status = items.some((item) => item.status === 'fail') ? 'fail' : 'pass';
      
      const processedItems = items.map(item => {
        const { signed_url, temp_category, ...rest } = item;
        return rest;
      });

      let error;
      if (checklistToEdit) {
        ({ error } = await supabase
          .from('vehicle_checklists')
          .update({
            items: processedItems,
            notes: notes || null,
            created_by_name: createdByName,
            driver_name: driverName,
            mileage: mileage,
            frequency: frequency,
            status,
          })
          .eq('id', checklistToEdit.id));
      } else {
        ({ error } = await supabase.from('vehicle_checklists').insert([
          {
            vehicle_id: vehicle.id,
            user_id: user.id,
            items: processedItems,
            notes: notes || null,
            created_by_name: createdByName,
            driver_name: driverName,
            mileage: mileage,
            frequency: frequency,
            status,
          },
        ]));
      }

      if (error) throw error;
      onSuccess();
    } catch (err) {
      console.error('Error saving vehicle checklist:', err);
      setError(
        err instanceof Error ? err.message : 'An error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  const getStepLabel = () => {
    switch (currentStep) {
      case 1: return 'Details';
      case 2: return 'Outside Checklist';
      case 3: return 'Inside Checklist';
      case 4: return 'Notes & Summary';
      default: return 'Details';
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4 z-50">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl mx-auto my-8 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{checklistToEdit ? 'Edit Checklist' : 'New Vehicle Checklist'}</h2>
            <div className="flex items-center">
              <span className="text-sm text-gray-500 mr-2">for {vehicle.make} {vehicle.model}</span>
              <NumberPlate registration={vehicle.registration} className="mr-0" />
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-8 w-full">
            <div className="flex items-center justify-between mb-4">
              <div className="text-base font-medium text-indigo-600">{getStepLabel()}</div>
              <div className="text-sm text-gray-500">Step {currentStep} of 4</div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 1 && (
              <ChecklistFormStepOne
                createdByName={createdByName}
                setCreatedByName={setCreatedByName}
                driverName={driverName}
                setDriverName={setDriverName}
                mileage={mileage}
                setMileage={setMileage}
                frequency={frequency}
                setFrequency={setFrequency}
                drivers={drivers}
                loadingDrivers={loadingDrivers}
              />
            )}

            {currentStep > 1 && (
              <ChecklistFormSteps
                currentStep={currentStep}
                items={items}
                notes={notes}
                setNotes={setNotes}
                uploadingImage={uploadingImage}
                onItemChange={handleItemChange}
                onImageUpload={handleImageUploadWrapper}
                onRemoveImage={handleRemoveImageWrapper}
                onRemoveItem={handleRemoveItem}
                onAddItem={handleAddItem}
              />
            )}
          </form>
        </div>

        {error && (
          <div className="px-6 py-4 border-t bg-red-50">
            <div className="flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center p-6 border-t bg-gray-50">
           <div>
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </button>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700"
            >
              Cancel
            </button>
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                <span className="ml-2">{checklistToEdit ? 'Save Changes' : 'Submit Checklist'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
