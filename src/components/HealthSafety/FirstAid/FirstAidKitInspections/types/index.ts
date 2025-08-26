export interface FirstAidKit {
  id: string;
  name: string;
  location: string;
  description?: string;
  serialNumber?: string;
  purchaseDate?: string;
  expiryDate?: string;
  lastInspectionDate?: string;
  nextInspectionDate?: string;
  status: 'active' | 'inactive' | 'expired' | 'needs_inspection';
  createdAt: string;
  updatedAt: string;
}

export interface FirstAidKitItem {
  id: string;
  name: string;
  requiredQuantity: number;
  currentQuantity: number;
  expiryDate?: string;
  status: 'sufficient' | 'low' | 'out_of_stock' | 'expired';
}

export interface FirstAidKitInspection {
  id: string;
  firstAidKitId: string;
  inspectorName: string;
  inspectionDate: string;
  items: FirstAidKitItem[];
  notes?: string;
  overallStatus: 'passed' | 'failed' | 'needs_attention';
  nextInspectionDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface FirstAidKitInspectionsProps {
  onBack: () => void;
  onOverdueInspectionsChange?: (count: number) => void;
}
