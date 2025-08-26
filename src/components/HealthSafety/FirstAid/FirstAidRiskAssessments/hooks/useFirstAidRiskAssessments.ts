import { useState, useEffect } from 'react';
import type { FirstAidRiskAssessment } from '../types';

export function useFirstAidRiskAssessments() {
  const [assessments, setAssessments] = useState<FirstAidRiskAssessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchAssessments = async () => {
      setLoading(true);
      try {
        // Mock data - replace with actual API call
        const mockAssessments: FirstAidRiskAssessment[] = [
          {
            id: '1',
            title: 'Office First Aid Risk Assessment',
            description: 'Risk assessment for office environment first aid requirements',
            assessmentType: 'workplace',
            location: 'Main Office Building',
            assessor: 'John Smith',
            assessmentDate: '2024-01-15',
            reviewDate: '2025-01-15',
            status: 'active',
            riskLevel: 'low',
            hazards: [
              {
                id: '1',
                description: 'Slips, trips and falls',
                category: 'physical',
                severity: 2,
                likelihood: 3,
                riskScore: 6,
                affectedPersons: ['Office workers', 'Visitors']
              }
            ],
            controlMeasures: [
              {
                id: '1',
                hazardId: '1',
                description: 'Maintain clear walkways and good housekeeping',
                type: 'administrative',
                priority: 'high',
                responsible: 'Facilities Manager',
                implementationDate: '2024-01-20',
                status: 'implemented'
              }
            ],
            emergencyProcedures: [
              {
                id: '1',
                title: 'Minor Injury Response',
                description: 'Procedure for handling minor workplace injuries',
                steps: [
                  'Assess the situation for safety',
                  'Provide appropriate first aid',
                  'Record the incident',
                  'Seek medical attention if required'
                ],
                emergencyContacts: [
                  {
                    id: '1',
                    name: 'Emergency Services',
                    role: 'Emergency Response',
                    phone: '999',
                    availability: '24/7'
                  }
                ],
                equipmentRequired: ['First aid kit', 'Incident report forms']
              }
            ],
            firstAidRequirements: [
              {
                id: '1',
                requirement: 'Appointed First Aider',
                justification: 'Required for office with 50+ employees',
                location: 'Main Office',
                quantity: 1,
                type: 'first_aider',
                status: 'met'
              }
            ],
            createdAt: '2024-01-15T10:00:00Z',
            updatedAt: '2024-01-15T10:00:00Z'
          },
          {
            id: '2',
            title: 'Workshop First Aid Assessment',
            description: 'Risk assessment for workshop and maintenance areas',
            assessmentType: 'workplace',
            location: 'Workshop Building',
            assessor: 'Jane Doe',
            assessmentDate: '2023-12-01',
            reviewDate: '2024-12-01',
            status: 'under_review',
            riskLevel: 'medium',
            hazards: [
              {
                id: '2',
                description: 'Cuts from tools and machinery',
                category: 'physical',
                severity: 3,
                likelihood: 3,
                riskScore: 9,
                affectedPersons: ['Workshop staff', 'Maintenance crew']
              }
            ],
            controlMeasures: [
              {
                id: '2',
                hazardId: '2',
                description: 'Provide cut-resistant gloves and safety training',
                type: 'ppe',
                priority: 'high',
                responsible: 'Workshop Supervisor',
                status: 'in_progress'
              }
            ],
            emergencyProcedures: [],
            firstAidRequirements: [
              {
                id: '2',
                requirement: 'Enhanced First Aid Kit',
                justification: 'Higher risk environment requires additional supplies',
                location: 'Workshop',
                quantity: 1,
                type: 'equipment',
                status: 'partially_met'
              }
            ],
            createdAt: '2023-12-01T10:00:00Z',
            updatedAt: '2023-12-01T10:00:00Z'
          }
        ];
        
        setAssessments(mockAssessments);
      } catch (error) {
        console.error('Error fetching first aid risk assessments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssessments();
  }, []);

  const addAssessment = async (assessment: Omit<FirstAidRiskAssessment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newAssessment: FirstAidRiskAssessment = {
      ...assessment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setAssessments(prev => [...prev, newAssessment]);
    return newAssessment;
  };

  const updateAssessment = async (id: string, updates: Partial<FirstAidRiskAssessment>) => {
    setAssessments(prev => 
      prev.map(assessment => 
        assessment.id === id 
          ? { ...assessment, ...updates, updatedAt: new Date().toISOString() }
          : assessment
      )
    );
  };

  const deleteAssessment = async (id: string) => {
    setAssessments(prev => prev.filter(assessment => assessment.id !== id));
  };

  return {
    assessments,
    loading,
    addAssessment,
    updateAssessment,
    deleteAssessment,
    refetch: () => {
      // Trigger refetch if needed
    }
  };
}
