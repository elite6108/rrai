import React from 'react';

interface Driver {
  id: string;
  staff_id: number;
  licence_number: string;
  licence_expiry: string;
  user_id: string;
  full_name?: string;
  last_check?: string;
  points?: number;
  staff?: {
    name: string;
  } | null;
}

interface ChecklistFormStepOneProps {
  createdByName: string;
  setCreatedByName: (name: string) => void;
  driverName: string;
  setDriverName: (name: string) => void;
  mileage: string;
  setMileage: (mileage: string) => void;
  frequency: 'daily' | 'weekly' | 'monthly';
  setFrequency: (frequency: 'daily' | 'weekly' | 'monthly') => void;
  drivers: Driver[];
  loadingDrivers: boolean;
}

export const ChecklistFormStepOne = ({
  createdByName,
  setCreatedByName,
  driverName,
  setDriverName,
  mileage,
  setMileage,
  frequency,
  setFrequency,
  drivers,
  loadingDrivers
}: ChecklistFormStepOneProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="createdByName" className="block text-sm font-medium text-gray-700 mb-2">Your Name*</label>
          <input
            id="createdByName"
            type="text"
            value={createdByName}
            onChange={(e) => setCreatedByName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label htmlFor="driverName" className="block text-sm font-medium text-gray-700 mb-2">Driver's Name*</label>
          <select
            id="driverName"
            value={driverName}
            onChange={(e) => setDriverName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            disabled={loadingDrivers}
          >
            <option value="">{loadingDrivers ? 'Loading...' : 'Select a driver'}</option>
            {drivers.map(driver => (
              <option key={driver.id} value={driver.staff?.name || driver.full_name || 'Unknown Driver'}>
                {driver.staff?.name || driver.full_name || 'Unknown Driver'}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="mileage" className="block text-sm font-medium text-gray-700 mb-2">Mileage*</label>
          <input
            id="mileage"
            type="number"
            value={mileage}
            onChange={(e) => setMileage(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            placeholder="Enter current mileage"
          />
        </div>
        <div>
          <label htmlFor="frequency" className="block text-sm font-medium text-gray-700 mb-2">Frequency*</label>
          <select
            id="frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as 'daily' | 'weekly' | 'monthly')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>
    </div>
  );
};
