import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { LeaveRequest } from '../types';

interface ApprovalModalProps {
  showModal: boolean;
  selectedRequest: LeaveRequest | null;
  onClose: () => void;
  onApprove: (action: 'approved' | 'denied', adminNotes: string) => void;
  loading: boolean;
}

export function ApprovalModal({ showModal, selectedRequest, onClose, onApprove, loading }: ApprovalModalProps) {
  const [adminNotes, setAdminNotes] = useState('');

  const handleClose = () => {
    setAdminNotes('');
    onClose();
  };

  const handleApproval = (action: 'approved' | 'denied') => {
    onApprove(action, adminNotes);
    setAdminNotes('');
  };

  if (!showModal || !selectedRequest) return null;

  return createPortal(
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Review Leave Request</h3>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="space-y-4 mb-6">
            <div>
              <span className="text-sm text-gray-600">Employee:</span>
              <p className="font-medium">{selectedRequest.user_name}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Dates:</span>
              <p className="font-medium">
                {new Date(selectedRequest.start_date).toLocaleDateString()} - {new Date(selectedRequest.end_date).toLocaleDateString()}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Duration:</span>
              <p className="font-medium">{selectedRequest.total_days} day{selectedRequest.total_days !== 1 ? 's' : ''}</p>
            </div>
            {selectedRequest.reason && (
              <div>
                <span className="text-sm text-gray-600">Reason:</span>
                <p className="font-medium">{selectedRequest.reason}</p>
              </div>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Admin Notes (Optional)
            </label>
            <textarea 
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              rows={3}
              className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
              placeholder="Add any notes for the employee..."
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={handleClose}
              className="w-full sm:w-auto px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 order-3 sm:order-1"
            >
              Cancel
            </button>
            <button
              onClick={() => handleApproval('denied')}
              disabled={loading}
              className="w-full sm:w-auto px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 order-2 sm:order-2"
            >
              Deny
            </button>
            <button
              onClick={() => handleApproval('approved')}
              disabled={loading}
              className="w-full sm:w-auto px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 order-1 sm:order-3"
            >
              Approve
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
