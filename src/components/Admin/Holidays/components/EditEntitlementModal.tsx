import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { LeaveEntitlement } from '../types';

interface EditEntitlementModalProps {
  showModal: boolean;
  selectedEntitlement: LeaveEntitlement | null;
  onClose: () => void;
  onSubmit: (newEntitlement: number) => void;
  loading: boolean;
}

export function EditEntitlementModal({ 
  showModal, 
  selectedEntitlement, 
  onClose, 
  onSubmit, 
  loading 
}: EditEntitlementModalProps) {
  const [newEntitlement, setNewEntitlement] = useState<number>(0);

  useEffect(() => {
    if (selectedEntitlement) {
      setNewEntitlement(selectedEntitlement.total_entitlement);
    }
  }, [selectedEntitlement]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(newEntitlement);
  };

  const handleClose = () => {
    setNewEntitlement(0);
    onClose();
  };

  if (!showModal || !selectedEntitlement) return null;

  return createPortal(
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Edit Entitlement</h3>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="mb-4">
            <div className="text-sm text-gray-600 mb-2">Employee:</div>
            <div className="font-medium">{selectedEntitlement.user_name}</div>
            <div className="text-sm text-gray-500">{selectedEntitlement.user_email}</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Total Entitlement (Days)
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="50"
                value={newEntitlement}
                onChange={(e) => setNewEntitlement(parseFloat(e.target.value))}
                className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                required
              />
              <div className="text-xs text-gray-500 mt-1">
                Current: {selectedEntitlement.total_entitlement} days
                <br />
                Used: {selectedEntitlement.used_days} days
                <br />
                Remaining: {selectedEntitlement.remaining_days} days
              </div>
            </div>
                
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 order-2 sm:order-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 order-1 sm:order-2"
              >
                {loading ? 'Updating...' : 'Update'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}
