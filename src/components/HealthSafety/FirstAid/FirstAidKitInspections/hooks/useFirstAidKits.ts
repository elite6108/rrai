import { useState, useEffect } from 'react';
import type { FirstAidKit } from '../types';

export function useFirstAidKits() {
  const [firstAidKits, setFirstAidKits] = useState<FirstAidKit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchFirstAidKits = async () => {
      setLoading(true);
      try {
        // Mock data - replace with actual API call
        const mockKits: FirstAidKit[] = [
          {
            id: '1',
            name: 'Main Office Kit',
            location: 'Reception Desk',
            description: 'Primary first aid kit for office area',
            serialNumber: 'FAK-001',
            purchaseDate: '2023-01-15',
            expiryDate: '2025-01-15',
            lastInspectionDate: '2024-01-15',
            nextInspectionDate: '2024-04-15',
            status: 'active',
            createdAt: '2023-01-15T10:00:00Z',
            updatedAt: '2024-01-15T10:00:00Z'
          },
          {
            id: '2',
            name: 'Workshop Kit',
            location: 'Workshop Area',
            description: 'First aid kit for workshop and maintenance area',
            serialNumber: 'FAK-002',
            purchaseDate: '2023-02-01',
            expiryDate: '2025-02-01',
            lastInspectionDate: '2023-12-01',
            nextInspectionDate: '2024-03-01',
            status: 'needs_inspection',
            createdAt: '2023-02-01T10:00:00Z',
            updatedAt: '2023-12-01T10:00:00Z'
          }
        ];
        
        setFirstAidKits(mockKits);
      } catch (error) {
        console.error('Error fetching first aid kits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFirstAidKits();
  }, []);

  const addFirstAidKit = async (kit: Omit<FirstAidKit, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newKit: FirstAidKit = {
      ...kit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setFirstAidKits(prev => [...prev, newKit]);
    return newKit;
  };

  const updateFirstAidKit = async (id: string, updates: Partial<FirstAidKit>) => {
    setFirstAidKits(prev => 
      prev.map(kit => 
        kit.id === id 
          ? { ...kit, ...updates, updatedAt: new Date().toISOString() }
          : kit
      )
    );
  };

  const deleteFirstAidKit = async (id: string) => {
    setFirstAidKits(prev => prev.filter(kit => kit.id !== id));
  };

  return {
    firstAidKits,
    loading,
    addFirstAidKit,
    updateFirstAidKit,
    deleteFirstAidKit,
    refetch: () => {
      // Trigger refetch if needed
    }
  };
}
