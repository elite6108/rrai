import React from 'react';
import type { Project, Customer } from '../../types';

interface DetailsStepProps {
  createdByName: string;
  formData: {
    project_id: string;
    customer_id: string;
    project_location: string;
    status: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  projects: Project[];
  customers: Customer[];
  disableProjectSelection?: boolean;
}

export const DetailsStep: React.FC<DetailsStepProps> = ({
  createdByName,
  formData,
  setFormData,
  projects,
  customers,
  disableProjectSelection = false
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Created By *
          </label>
          <input
            type="text"
            value={createdByName}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quote Date *
          </label>
          <input
            type="date"
            value={new Date().toISOString().split('T')[0]}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500"
          />
        </div>

        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
            Project *
          </label>
          <select
            id="project"
            required
            value={formData.project_id}
            onChange={(e) => setFormData(prev => ({ ...prev, project_id: e.target.value }))}
            disabled={disableProjectSelection}
            className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm ${
              disableProjectSelection 
                ? 'bg-gray-50 text-gray-500 cursor-not-allowed' 
                : 'focus:outline-none focus:ring-indigo-500 focus:border-indigo-500'
            }`}
          >
            <option value="">Select a project</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
            Status *
          </label>
          <select
            id="status"
            value={formData.status}
            onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="new">New</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label htmlFor="customer" className="block text-sm font-medium text-gray-700 mb-2">
            Customer *
          </label>
          <select
            id="customer"
            required
            value={formData.customer_id}
            onChange={(e) => setFormData(prev => ({ ...prev, customer_id: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">Select a customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.company_name ? `${customer.company_name} (${customer.customer_name})` : customer.customer_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="project_location" className="block text-sm font-medium text-gray-700 mb-2">
            Project Location *
          </label>
          <input
            type="text"
            id="project_location"
            value={formData.project_location}
            onChange={(e) => setFormData(prev => ({ ...prev, project_location: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter project location"
          />
        </div>
      </div>
    </div>
  );
};
