import { useState, useEffect } from 'react';
import type { FirstAidKitInspection } from '../types';

export function useInspections() {
  const [inspections, setInspections] = useState<FirstAidKitInspection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchInspections = async () => {
      setLoading(true);
      try {
        // Mock data - replace with actual API call
        const mockInspections: FirstAidKitInspection[] = [
          {
            id: '1',
            firstAidKitId: '1',
            inspectorName: 'John Smith',
            inspectionDate: '2024-01-15',
            items: [
              {
                id: '1',
                name: 'Adhesive Bandages',
                requiredQuantity: 20,
                currentQuantity: 18,
                expiryDate: '2025-06-01',
                status: 'sufficient'
              },
              {
                id: '2',
                name: 'Sterile Gauze Pads',
                requiredQuantity: 10,
                currentQuantity: 5,
                expiryDate: '2025-03-01',
                status: 'low'
              }
            ],
            notes: 'Need to restock gauze pads',
            overallStatus: 'needs_attention',
            nextInspectionDate: '2024-04-15',
            createdAt: '2024-01-15T10:00:00Z',
            updatedAt: '2024-01-15T10:00:00Z'
          }
        ];
        
        setInspections(mockInspections);
      } catch (error) {
        console.error('Error fetching inspections:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInspections();
  }, []);

  const addInspection = async (inspection: Omit<FirstAidKitInspection, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newInspection: FirstAidKitInspection = {
      ...inspection,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setInspections(prev => [...prev, newInspection]);
    return newInspection;
  };

  const updateInspection = async (id: string, updates: Partial<FirstAidKitInspection>) => {
    setInspections(prev => 
      prev.map(inspection => 
        inspection.id === id 
          ? { ...inspection, ...updates, updatedAt: new Date().toISOString() }
          : inspection
      )
    );
  };

  const deleteInspection = async (id: string) => {
    setInspections(prev => prev.filter(inspection => inspection.id !== id));
  };

  return {
    inspections,
    loading,
    addInspection,
    updateInspection,
    deleteInspection,
    refetch: () => {
      // Trigger refetch if needed
    }
  };
}
