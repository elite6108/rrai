import React, { useState, useMemo } from 'react';
import { Search, Eye, Download, Calendar, User, CheckCircle, XCircle, AlertTriangle, ChevronLeft } from 'lucide-react';

interface InspectionRecord {
  id: string;
  inspectorName: string;
  inspectionDate: string;
  kitName: string;
  kitLocation: string;
  overallStatus: 'passed' | 'failed' | 'needs_attention';
  itemsInspected: number;
  itemsPassed: number;
  itemsFailed: number;
  generalNotes?: string;
}

interface InspectionsListProps {
  onBack: () => void;
}

// Mock data - replace with actual data from your API/Supabase
const MOCK_INSPECTIONS: InspectionRecord[] = [
  {
    id: '1',
    inspectorName: 'John Smith',
    inspectionDate: '2024-01-15',
    kitName: 'Main Office Kit',
    kitLocation: 'Reception Area',
    overallStatus: 'passed',
    itemsInspected: 30,
    itemsPassed: 30,
    itemsFailed: 0,
    generalNotes: 'All items in good condition'
  },
  {
    id: '2',
    inspectorName: 'Sarah Johnson',
    inspectionDate: '2024-01-10',
    kitName: 'Workshop Kit A',
    kitLocation: 'Workshop Floor 1',
    overallStatus: 'needs_attention',
    itemsInspected: 30,
    itemsPassed: 28,
    itemsFailed: 2,
    generalNotes: 'Need to replace 2 expired bandages'
  },
  {
    id: '3',
    inspectorName: 'Mike Wilson',
    inspectionDate: '2024-01-08',
    kitName: 'Emergency Kit B',
    kitLocation: 'Stairwell Level 2',
    overallStatus: 'failed',
    itemsInspected: 30,
    itemsPassed: 25,
    itemsFailed: 5,
    generalNotes: 'Multiple missing items - requires immediate attention'
  },
  {
    id: '4',
    inspectorName: 'Emma Davis',
    inspectionDate: '2024-01-05',
    kitName: 'Vehicle Kit',
    kitLocation: 'Company Van #1',
    overallStatus: 'passed',
    itemsInspected: 30,
    itemsPassed: 30,
    itemsFailed: 0,
    generalNotes: 'Excellent condition'
  }
];

export function InspectionsList({ onBack }: InspectionsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'passed' | 'failed' | 'needs_attention'>('all');

  const filteredInspections = useMemo(() => {
    return MOCK_INSPECTIONS.filter(inspection => {
      const matchesSearch = 
        inspection.inspectorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inspection.kitName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inspection.kitLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inspection.generalNotes?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || inspection.overallStatus === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const getStatusIcon = (status: 'passed' | 'failed' | 'needs_attention') => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'needs_attention':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: 'passed' | 'failed' | 'needs_attention') => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    switch (status) {
      case 'passed':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400`;
      case 'needs_attention':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400`;
      default:
        return baseClasses;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div>
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-white mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 dark:text-white dark:hover:text-gray-200"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to First Aid Kit Inspections
        </button>
      </div>

      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
        First Aid Kit Inspections
      </h2>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search inspections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Status</option>
            <option value="passed">Passed</option>
            <option value="failed">Failed</option>
            <option value="needs_attention">Needs Attention</option>
          </select>
        </div>

        {/* Results Summary */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredInspections.length} of {MOCK_INSPECTIONS.length} inspections
          </p>
        </div>

        {/* Inspections Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Inspector
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Kit Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Results
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredInspections.map((inspection) => (
                <tr key={inspection.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {formatDate(inspection.inspectionDate)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 dark:text-white">
                        {inspection.inspectorName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {inspection.kitName}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {inspection.kitLocation}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(inspection.overallStatus)}
                      <span className={`ml-2 ${getStatusBadge(inspection.overallStatus)}`}>
                        {inspection.overallStatus.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div>
                      <div className="text-green-600 dark:text-green-400">
                        ✓ {inspection.itemsPassed} passed
                      </div>
                      {inspection.itemsFailed > 0 && (
                        <div className="text-red-600 dark:text-red-400">
                          ✗ {inspection.itemsFailed} failed
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          // TODO: Implement view details
                          console.log('View inspection:', inspection.id);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          // TODO: Implement download report
                          console.log('Download report:', inspection.id);
                        }}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                        title="Download Report"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredInspections.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No inspections found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm ? 'Try adjusting your search terms' : 'No inspections have been completed yet'}
            </p>
          </div>
        )}

    </div>
  );
}
