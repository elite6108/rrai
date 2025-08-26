import React from 'react';
import { SERVICE_INTERVAL_UNITS } from '../utils/vehicleConstants';

interface VehicleFormStepTwoProps {
  formData: {
    insurance_date: string;
    breakdown_date: string;
    last_service_date: string;
    service_date: string;
    service_interval_value: string;
    service_interval_unit: string;
  };
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

export const VehicleFormStepTwo: React.FC<VehicleFormStepTwoProps> = ({
  formData,
  handleChange
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="insurance_date" className="block text-sm font-medium text-gray-700 mb-2">
            Insurance Due Date <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="date"
            id="insurance_date"
            name="insurance_date"
            value={formData.insurance_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="breakdown_date" className="block text-sm font-medium text-gray-700 mb-2">
            Breakdown Cover Due Date <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="date"
            id="breakdown_date"
            name="breakdown_date"
            value={formData.breakdown_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="last_service_date" className="block text-sm font-medium text-gray-700 mb-2">
            Last Service Date <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="date"
            id="last_service_date"
            name="last_service_date"
            value={formData.last_service_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="service_date" className="block text-sm font-medium text-gray-700 mb-2">
            Service Due Date <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <input
            type="date"
            id="service_date"
            name="service_date"
            value={formData.service_date}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="service_interval_value" className="block text-sm font-medium text-gray-700 mb-2">
            Service Interval <span className="text-gray-400 text-xs">(optional)</span>
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              id="service_interval_value"
              name="service_interval_value"
              value={formData.service_interval_value}
              onChange={handleChange}
              className="w-2/3 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <select
              id="service_interval_unit"
              name="service_interval_unit"
              value={formData.service_interval_unit}
              onChange={handleChange}
              className="w-1/3 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              {SERVICE_INTERVAL_UNITS.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
