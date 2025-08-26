import React from 'react';
import type { CombinedStaffUser } from '../types';

interface VehicleFormStepOneProps {
  formData: {
    vin: string;
    registration: string;
    driver_id: string;
    driver: string;
  };
  combinedStaffUsers: CombinedStaffUser[];
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

export const VehicleFormStepOne = ({
  formData,
  combinedStaffUsers,
  handleChange
}: VehicleFormStepOneProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="vin" className="block text-sm font-medium text-gray-700 mb-2">
            VIN <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="text"
            id="vin"
            name="vin"
            value={formData.vin}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="registration" className="block text-sm font-medium text-gray-700 mb-2">
            Registration *
          </label>
          <input
            type="text"
            id="registration"
            name="registration"
            required
            value={formData.registration}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="driver_id" className="block text-sm font-medium text-gray-700 mb-2">
            Driver <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <select
            id="driver_id"
            name="driver_id"
            value={formData.driver_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select a driver</option>
            {combinedStaffUsers.map(member => (
              <option key={member.id} value={member.original_id}>
                {member.name} - {
                  member.type === 'staff' ? member.position || 'Staff' :
                  member.type === 'worker' ? member.company || 'Worker' :
                  'User'
                } ({member.type})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">
                  DVLA Integration
                </h3>
                <div className="mt-2 text-sm text-blue-700">
                  <p>Make, Model, MOT and TAX data will be automatically retrieved from DVLA when you submit the form.</p>
                  <p className="mt-1 text-gray-600"><strong>Note:</strong> Drivers can be selected from Staff, Users, or Workers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
