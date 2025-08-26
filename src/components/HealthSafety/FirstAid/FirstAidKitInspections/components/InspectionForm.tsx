import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface FirstAidKitItem {
  id: number;
  quantity: string;
  description: string;
}

interface ItemInspection {
  itemId: number;
  status: 'yes' | 'no' | null;
  actionNotes: string;
}

interface InspectionFormData {
  inspectorName: string;
  inspectionDate: string;
  items: ItemInspection[];
  generalNotes: string;
}

interface InspectionFormProps {
  isOpen: boolean;
  onClose: () => void;
  firstAidKitId?: string;
  kitName?: string;
}

// Comprehensive First Aid Kit Items List
const FIRST_AID_KIT_ITEMS: FirstAidKitItem[] = [
  { id: 1, quantity: '2x', description: 'Burn Relief Dressing 10cm x 10cm' },
  { id: 2, quantity: '100x', description: 'Washproof assorted Plasters' },
  { id: 3, quantity: '4x', description: 'Eye Pad Dressing with Bandage' },
  { id: 4, quantity: '3x', description: 'Foil Blanket Adult Size' },
  { id: 5, quantity: '5x', description: 'Large Dressing 18cm x 18cm' },
  { id: 6, quantity: '6x', description: 'Medium Dressing 12cm x 12cm' },
  { id: 7, quantity: '12x', description: 'Nitrile Gloves (Pairs)' },
  { id: 8, quantity: '2x', description: 'Mouth to Mouth Resuscitation Device with Valve' },
  { id: 9, quantity: '4x', description: 'Finger Dressing 3.5cm X 3.5cm' },
  { id: 10, quantity: '1x', description: 'First Aid Guidance leaflet' },
  { id: 11, quantity: '2x', description: 'Conforming Bandage 7.5cm x 4cm' },
  { id: 12, quantity: '3x', description: 'Microporous Tape 2.5cm x 10m' },
  { id: 13, quantity: '40x', description: 'Cleansing Wipes' },
  { id: 14, quantity: '4x', description: 'Triangular Bandage' },
  { id: 15, quantity: '1x', description: 'Universal Shears Small 6"' },
  { id: 16, quantity: '20x', description: 'Adhesive plasters' },
  { id: 17, quantity: '2x', description: 'Sterile eye pads (no.16) (bandage attached)' },
  { id: 18, quantity: '2x', description: 'Individually wrapped triangular bandages' },
  { id: 19, quantity: '6x', description: 'Safety pins' },
  { id: 20, quantity: '1x', description: 'Individually wrapped sterile unmedicated wound dressings - medium (no. 8) (10 x 8cms)' },
  { id: 21, quantity: '1x', description: 'Individually wrapped sterile unmedicated wound dressings - large (no. 9) (13 x 9cms)' },
  { id: 22, quantity: '1x', description: 'Individually wrapped sterile unmedicated wound dressings - extra large (no. 3) (28 x 17.5cms)' },
  { id: 23, quantity: '1x', description: 'Individually wrapped disinfectant wipes' },
  { id: 24, quantity: '1x', description: 'Paramedic shears' },
  { id: 25, quantity: '3x', description: 'Examination gloves' },
  { id: 26, quantity: '2x', description: 'Sterile water where there is no clear running water (20ml)' },
  { id: 27, quantity: '1x', description: 'Pocket face mask' },
  { id: 28, quantity: '1x', description: 'Water based burns dressing - small' },
  { id: 29, quantity: '1x', description: 'Water based burns dressing - large' },
  { id: 30, quantity: '1x', description: 'Crepe bandage (7cm)' },
];

export function InspectionForm({ isOpen, onClose, firstAidKitId, kitName }: InspectionFormProps) {
  const [formData, setFormData] = useState<InspectionFormData>({
    inspectorName: '',
    inspectionDate: new Date().toISOString().split('T')[0],
    items: FIRST_AID_KIT_ITEMS.map(item => ({
      itemId: item.id,
      status: null,
      actionNotes: ''
    })),
    generalNotes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleItemStatusChange = (itemId: number, status: 'yes' | 'no' | null) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.itemId === itemId ? { ...item, status } : item
      )
    }));
  };

  const handleItemNotesChange = (itemId: number, actionNotes: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.itemId === itemId ? { ...item, actionNotes } : item
      )
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.inspectorName.trim()) {
      newErrors.inspectorName = 'Inspector name is required';
    }
    
    if (!formData.inspectionDate) {
      newErrors.inspectionDate = 'Inspection date is required';
    }

    // Check if all items have been inspected
    const uninspectedItems = formData.items.filter(item => item.status === null);
    if (uninspectedItems.length > 0) {
      newErrors.items = `${uninspectedItems.length} items still need to be inspected`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // TODO: Save to Supabase
    console.log('Inspection Form Data:', formData);
    
    // Close modal after successful submission
    onClose();
  };

  const getStatusIcon = (status: 'yes' | 'no' | null) => {
    switch (status) {
      case 'yes':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'no':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />;
    }
  };

  const getCompletionStats = () => {
    const completed = formData.items.filter(item => item.status !== null).length;
    const total = formData.items.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  if (!isOpen) return null;

  const stats = getCompletionStats();

  return createPortal(
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 dark:bg-gray-900 dark:bg-opacity-50 overflow-y-auto flex items-center justify-center z-50 p-4">
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-4xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            First Aid Kit Inspection Form
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        {kitName && (
          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md">
            <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
              Inspecting: {kitName}
            </p>
            {firstAidKitId && (
              <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                Kit ID: {firstAidKitId}
              </p>
            )}
          </div>
        )}

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progress: {stats.completed} of {stats.total} items
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {stats.percentage}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Inspector Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Inspector Name *
              </label>
              <input
                type="text"
                value={formData.inspectorName}
                onChange={(e) => setFormData(prev => ({ ...prev, inspectorName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter inspector name"
              />
              {errors.inspectorName && (
                <p className="text-red-500 text-xs mt-1">{errors.inspectorName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Inspection Date *
              </label>
              <input
                type="date"
                value={formData.inspectionDate}
                onChange={(e) => setFormData(prev => ({ ...prev, inspectionDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
              />
              {errors.inspectionDate && (
                <p className="text-red-500 text-xs mt-1">{errors.inspectionDate}</p>
              )}
            </div>
          </div>

          {/* Items Checklist */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Items Checklist
            </h4>
            {errors.items && (
              <p className="text-red-500 text-sm mb-4">{errors.items}</p>
            )}
            
            <div className="space-y-3">
              <div className="grid grid-cols-12 gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-600 pb-2">
                <div className="col-span-1">Item</div>
                <div className="col-span-1">QTY</div>
                <div className="col-span-4">Description</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-4">Action Notes</div>
              </div>
              
              {FIRST_AID_KIT_ITEMS.map((item) => {
                const itemInspection = formData.items.find(i => i.itemId === item.id);
                return (
                  <div key={item.id} className="grid grid-cols-12 gap-2 items-center py-2 border-b border-gray-100 dark:border-gray-700">
                    <div className="col-span-1 text-sm text-gray-600 dark:text-gray-400">
                      {item.id}
                    </div>
                    <div className="col-span-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.quantity}
                    </div>
                    <div className="col-span-4 text-sm text-gray-700 dark:text-gray-300">
                      {item.description}
                    </div>
                    <div className="col-span-2 flex space-x-2">
                      <button
                        type="button"
                        onClick={() => handleItemStatusChange(item.id, 'yes')}
                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                          itemInspection?.status === 'yes'
                            ? 'bg-green-100 text-green-800 border-green-200'
                            : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-green-50'
                        } border`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => handleItemStatusChange(item.id, 'no')}
                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                          itemInspection?.status === 'no'
                            ? 'bg-red-100 text-red-800 border-red-200'
                            : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-red-50'
                        } border`}
                      >
                        No
                      </button>
                    </div>
                    <div className="col-span-4">
                      <input
                        type="text"
                        value={itemInspection?.actionNotes || ''}
                        onChange={(e) => handleItemNotesChange(item.id, e.target.value)}
                        placeholder="Action notes..."
                        className="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* General Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              General Notes
            </label>
            <textarea
              rows={4}
              value={formData.generalNotes}
              onChange={(e) => setFormData(prev => ({ ...prev, generalNotes: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
              placeholder="Enter any additional notes about the inspection..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-600">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Inspection
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
