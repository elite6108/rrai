import { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import { HazardImportModal } from '../HazardImportModal';
import { HazardForm } from '../HazardForm';
import { AIHazardHelper } from '../AIHazardHelper';

interface HazardItem {
  id: string;
  title: string;
  whoMightBeHarmed: string;
  howMightBeHarmed: string;
  beforeLikelihood: number;
  beforeSeverity: number;
  beforeTotal: number;
  controlMeasures: { id: string; description: string }[];
  afterLikelihood: number;
  afterSeverity: number;
  afterTotal: number;
}



interface HazardsScreenProps {
  data: {
    hazards: HazardItem[];
  };
  onChange: (data: Partial<{ hazards: HazardItem[] }>) => void;
}

export function HazardsScreen({ data, onChange }: HazardsScreenProps) {
  const [collapsedHazards, setCollapsedHazards] = useState<Set<string>>(new Set());
  const [showImportDropdown, setShowImportDropdown] = useState(false);

  const toggleHazardCollapse = (hazardId: string) => {
    setCollapsedHazards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(hazardId)) {
        newSet.delete(hazardId);
      } else {
        newSet.add(hazardId);
      }
      return newSet;
    });
  };

  const handleImportHazards = (importedHazards: HazardItem[]) => {
    onChange({
      hazards: [...data.hazards, ...importedHazards]
    });
    setShowImportDropdown(false);
  };

  const handleImportHazard = (importedHazard: HazardItem) => {
    onChange({
      hazards: [...data.hazards, importedHazard]
    });
    setShowImportDropdown(false);
  };

  const addHazard = () => {
    const newHazard: HazardItem = {
      id: crypto.randomUUID(),
      title: '',
      whoMightBeHarmed: '',
      howMightBeHarmed: '',
      beforeLikelihood: 1,
      beforeSeverity: 1,
      beforeTotal: 1,
      controlMeasures: [],
      afterLikelihood: 1,
      afterSeverity: 1,
      afterTotal: 1
    };

    onChange({
      hazards: [...data.hazards, newHazard]
    });
  };

  const updateHazard = (id: string, updates: Partial<HazardItem>) => {
    onChange({
      hazards: data.hazards.map(hazard =>
        hazard.id === id
          ? {
              ...hazard,
              ...updates,
              // If beforeSeverity is being updated, also update afterSeverity to match
              afterSeverity: updates.beforeSeverity !== undefined ? updates.beforeSeverity : hazard.afterSeverity,
              beforeTotal: updates.beforeLikelihood !== undefined || updates.beforeSeverity !== undefined
                ? (updates.beforeLikelihood || hazard.beforeLikelihood) * (updates.beforeSeverity || hazard.beforeSeverity)
                : hazard.beforeTotal,
              afterTotal: updates.afterLikelihood !== undefined || updates.beforeSeverity !== undefined
                ? (updates.afterLikelihood || hazard.afterLikelihood) * (updates.beforeSeverity !== undefined ? updates.beforeSeverity : hazard.afterSeverity)
                : hazard.afterTotal
            }
          : hazard
      )
    });
  };

  const removeHazard = (id: string) => {
    onChange({
      hazards: data.hazards.filter(hazard => hazard.id !== id)
    });
  };

  const addControlMeasure = (hazardId: string) => {
    onChange({
      hazards: data.hazards.map(hazard =>
        hazard.id === hazardId
          ? {
              ...hazard,
              controlMeasures: [
                ...hazard.controlMeasures,
                { id: crypto.randomUUID(), description: '' }
              ]
            }
          : hazard
      )
    });
  };

  const updateControlMeasure = (hazardId: string, measureId: string, description: string) => {
    onChange({
      hazards: data.hazards.map(hazard =>
        hazard.id === hazardId
          ? {
              ...hazard,
              controlMeasures: hazard.controlMeasures.map(measure =>
                measure.id === measureId
                  ? { ...measure, description }
                  : measure
              )
            }
          : hazard
      )
    });
  };

  const removeControlMeasure = (hazardId: string, measureId: string) => {
    onChange({
      hazards: data.hazards.map(hazard =>
        hazard.id === hazardId
          ? {
              ...hazard,
              controlMeasures: hazard.controlMeasures.filter(measure => measure.id !== measureId)
            }
          : hazard
      )
    });
  };

  const handleImportClick = () => {
    setShowImportDropdown(!showImportDropdown);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h3 className="text-lg font-medium text-gray-900">Hazards *</h3>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={handleImportClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Import Hazard
              <ChevronDown className="h-4 w-4 ml-1" />
            </button>
            
            {showImportDropdown && (
              <HazardImportModal
                show={showImportDropdown}
                onClose={() => setShowImportDropdown(false)}
                onImportHazards={handleImportHazards}
                onImportHazard={handleImportHazard}
              />
            )}
          </div>
          
          <button
            type="button"
            onClick={addHazard}
            className="w-full sm:w-auto inline-flex items-center justify-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Hazard
          </button>
          
          <AIHazardHelper onHazardGenerated={handleImportHazard} />
        </div>
      </div>

      <div className="max-h-[calc(100vh-16rem)] overflow-y-auto pr-2">
        <div className="space-y-8">
          {data.hazards.map((hazard) => (
            <HazardForm
              key={hazard.id}
              hazard={hazard}
              isCollapsed={collapsedHazards.has(hazard.id)}
              onToggleCollapse={() => toggleHazardCollapse(hazard.id)}
              onUpdate={(updates) => updateHazard(hazard.id, updates)}
              onRemove={() => removeHazard(hazard.id)}
              onAddControlMeasure={() => addControlMeasure(hazard.id)}
              onUpdateControlMeasure={(measureId, description) => updateControlMeasure(hazard.id, measureId, description)}
              onRemoveControlMeasure={(measureId) => removeControlMeasure(hazard.id, measureId)}
            />
          ))}

          {data.hazards.length === 0 && (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Click "Add Hazard" to start adding hazards</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
