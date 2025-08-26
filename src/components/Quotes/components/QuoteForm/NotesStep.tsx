import React from 'react';
import { formatNumber } from '../../utils/formatters';

interface NotesStepProps {
  formData: {
    notes: string;
    payment_terms: string;
    due_payable: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  paymentTerms: { seven_days: string; thirty_days: string } | null;
  customPaymentTerms: boolean;
  setCustomPaymentTerms: (value: boolean) => void;
  overrideSubtotal: boolean;
  includeVat: boolean;
  calculateSubtotal: () => number;
  calculateTotal: () => number;
}

export const NotesStep: React.FC<NotesStepProps> = ({
  formData,
  setFormData,
  paymentTerms,
  customPaymentTerms,
  setCustomPaymentTerms,
  overrideSubtotal,
  includeVat,
  calculateSubtotal,
  calculateTotal,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
          Notes <span className="text-gray-400 text-xs">(optional)</span>
        </label>
        <textarea
          id="notes"
          rows={4}
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          placeholder="Enter any additional notes"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Payment Terms <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <button
            type="button"
            onClick={() => {
              setCustomPaymentTerms(!customPaymentTerms);
              if (customPaymentTerms) {
                // Clear payment terms when switching back to standard terms
                setFormData(prev => ({ ...prev, payment_terms: '' }));
              }
            }}
            className={`text-sm font-medium ${
              customPaymentTerms ? 'text-indigo-600' : 'text-gray-500'
            } hover:text-indigo-500`}
          >
            {customPaymentTerms ? 'Use Standard Terms' : 'Add Custom Terms'}
          </button>
        </div>
        {customPaymentTerms ? (
          <textarea
            value={formData.payment_terms}
            onChange={(e) => setFormData(prev => ({ ...prev, payment_terms: e.target.value }))}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter custom payment terms"
          />
        ) : (
          <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-700">
            {paymentTerms ? `${paymentTerms.seven_days} / ${paymentTerms.thirty_days}` : 'Standard payment terms will be applied'}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="due_payable" className="block text-sm font-medium text-gray-700 mb-2">
          Due & Payable <span className="text-gray-400 text-xs">(optional)</span>
        </label>
        <select
          id="due_payable"
          value={formData.due_payable}
          onChange={(e) => setFormData(prev => ({ ...prev, due_payable: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">Select payment terms</option>
          <option value="Payment Due Instantly">Payment Due Instantly</option>
          <option value="Payment Due Upon Receipt">Payment Due Upon Receipt</option>
          <option value="7 Days">7 Days</option>
          <option value="30 Days">30 Days</option>
        </select>
      </div>

      {/* Quote Summary Section */}
      <div className="mt-6 border-t pt-6">
        <h3 className="text-lg font-medium mb-4">Quote Summary</h3>
        <div className="text-lg font-medium space-y-1 p-4 bg-gray-50 rounded-lg">
          <div className="text-gray-600">
            Subtotal: £{calculateSubtotal().toFixed(2)}
          </div>
          {includeVat && (
            <div className="text-gray-600">
              VAT (20%): £{formatNumber(calculateSubtotal() * 0.2)}
            </div>
          )}
          <div className="text-gray-900 font-bold">
            Total: £{formatNumber(calculateTotal())}
          </div>
          
          <div className="mt-3 text-sm text-gray-500 flex items-center gap-2">
            <div className="flex items-center">
              <span className={`inline-block w-3 h-3 rounded-full mr-1 ${overrideSubtotal ? 'bg-indigo-600' : 'bg-gray-400'}`}></span>
              {overrideSubtotal ? 'Using manual subtotal' : 'Calculated from items'}
            </div>
            <div className="flex items-center ml-4">
              <span className={`inline-block w-3 h-3 rounded-full mr-1 ${includeVat ? 'bg-indigo-600' : 'bg-gray-400'}`}></span>
              {includeVat ? 'Including 20% VAT' : 'Excluding VAT'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
