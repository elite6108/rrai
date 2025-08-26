import React, { useState } from 'react';
import { FileText, X } from 'lucide-react';
import { callOpenAI } from '../../../../utils/openai';
import { AIGeneratedHazard, HazardItem } from '../../../../types/openai';
import { createPortal } from 'react-dom';

interface AIHazardHelperProps {
  onHazardGenerated: (hazard: HazardItem) => void;
  context?: string;
}

export function AIHazardHelper({ onHazardGenerated, context = '' }: AIHazardHelperProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [userContext, setUserContext] = useState(context);
  const [generatedHazard, setGeneratedHazard] = useState<HazardItem | null>(null);

  const systemPrompt = `
    You are a health and safety expert specializing in risk assessments. 
    Your task is to identify potential hazards in workplace scenarios and provide detailed information about:
    1. The hazard title/name
    2. Who might be harmed by this hazard
    3. How they might be harmed
    4. Effective control measures to mitigate the risk

    Provide specific, realistic hazards that are commonly overlooked. 
    Focus on practical details and industry best practices.
    Format your response as a JSON object with the following structure:
    {
      "title": "Hazard title",
      "whoMightBeHarmed": "Description of who might be harmed",
      "howMightBeHarmed": "Description of how they might be harmed",
      "controlMeasures": ["Control measure 1", "Control measure 2", "Control measure 3"]
    }
  `;

  const generateHazard = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const userPrompt = `Generate a realistic workplace hazard for a risk assessment${userContext ? ` related to: ${userContext}` : ''}.`;
      
      const response = await callOpenAI(systemPrompt, userPrompt);
      
      if (response.choices && response.choices.length > 0) {
        let content = response.choices[0].message.content;
        
        // Extract JSON from markdown if needed
        if (content.includes('```json')) {
          const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/);
          if (jsonMatch && jsonMatch[1]) {
            content = jsonMatch[1].trim();
          }
        }
        
        // Remove any remaining markdown formatting
        content = content.replace(/^```(.*)$/gm, '').trim();
        
        try {
          // Parse the JSON response
          const hazardData: AIGeneratedHazard = JSON.parse(content);
          
          // Convert to HazardItem format
          const newHazard: HazardItem = {
            id: crypto.randomUUID(),
            title: hazardData.title,
            whoMightBeHarmed: hazardData.whoMightBeHarmed,
            howMightBeHarmed: hazardData.howMightBeHarmed,
            beforeLikelihood: 3, // Default values
            beforeSeverity: 3,
            beforeTotal: 9,
            controlMeasures: hazardData.controlMeasures.map(measure => ({
              id: crypto.randomUUID(),
              description: measure
            })),
            afterLikelihood: 2, // Default values after controls
            afterSeverity: 3,
            afterTotal: 6
          };
          
          setGeneratedHazard(newHazard);
        } catch (parseErr) {
          console.error('Error parsing JSON:', parseErr, content);
          throw new Error('Failed to parse AI response. Please try again.');
        }
      } else {
        throw new Error('No content generated');
      }
    } catch (err: any) {
      console.error('Error generating hazard:', err);
      setError(`Failed to generate hazard: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = () => {
    setShowDialog(true);
    setUserContext(context);
  };

  const handleCloseDialog = () => {
    setShowDialog(false);
    setGeneratedHazard(null);
    setError(null);
  };

  const handleAddHazard = () => {
    if (generatedHazard) {
      onHazardGenerated(generatedHazard);
      handleCloseDialog();
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleOpenDialog}
        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
      >
        <FileText className="h-4 w-4 mr-1" />
        AI Suggest Hazard
      </button>
      
      {showDialog && createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b p-4">
              <h3 className="text-lg font-medium">AI Hazard Generator</h3>
              <button 
                onClick={handleCloseDialog}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-4 flex-1 overflow-y-auto">
              {!generatedHazard ? (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="context" className="block text-sm font-medium text-gray-700 mb-1">
                      Provide context for the hazard (optional)
                    </label>
                    <textarea
                      id="context"
                      value={userContext}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setUserContext(e.target.value)}
                      rows={3}
                      placeholder="e.g., construction site, working at height, electrical work"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={generateHazard}
                      disabled={loading}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                    >
                      {loading ? 'Generating...' : 'Generate Hazard'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hazard Title *
                    </label>
                    <input
                      type="text"
                      value={generatedHazard.title}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        setGeneratedHazard({
                          ...generatedHazard,
                          title: e.target.value
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Who Might Be Harmed *
                    </label>
                    <input
                      type="text"
                      value={generatedHazard.whoMightBeHarmed}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                        setGeneratedHazard({
                          ...generatedHazard,
                          whoMightBeHarmed: e.target.value
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      How Might They Be Harmed *
                    </label>
                    <textarea
                      value={generatedHazard.howMightBeHarmed}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                        setGeneratedHazard({
                          ...generatedHazard,
                          howMightBeHarmed: e.target.value
                        })
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      Risk Calculation (Before Control Measures) *
                    </h5>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Likelihood *</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={generatedHazard.beforeLikelihood}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const value = parseInt(e.target.value);
                            setGeneratedHazard({
                              ...generatedHazard,
                              beforeLikelihood: value,
                              beforeTotal: value * generatedHazard.beforeSeverity
                            });
                          }}
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Severity *</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={generatedHazard.beforeSeverity}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const value = parseInt(e.target.value);
                            setGeneratedHazard({
                              ...generatedHazard,
                              beforeSeverity: value,
                              afterSeverity: value,
                              beforeTotal: generatedHazard.beforeLikelihood * value,
                              afterTotal: generatedHazard.afterLikelihood * value
                            });
                          }}
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Total Risk</label>
                        <input
                          type="number"
                          value={generatedHazard.beforeTotal}
                          disabled
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="text-sm font-medium text-gray-700">Control Measures *</h5>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto pr-2">
                      <div className="space-y-2">
                        {generatedHazard.controlMeasures.map((measure) => (
                          <div key={measure.id} className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={measure.description}
                              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setGeneratedHazard({
                                  ...generatedHazard,
                                  controlMeasures: generatedHazard.controlMeasures.map(m => 
                                    m.id === measure.id ? { ...m, description: e.target.value } : m
                                  )
                                });
                              }}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                              placeholder="Enter control measure *"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setGeneratedHazard({
                                  ...generatedHazard,
                                  controlMeasures: generatedHazard.controlMeasures.filter(m => m.id !== measure.id)
                                });
                              }}
                              className="text-red-600 hover:text-red-900"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setGeneratedHazard({
                          ...generatedHazard,
                          controlMeasures: [
                            ...generatedHazard.controlMeasures,
                            { id: crypto.randomUUID(), description: '' }
                          ]
                        });
                      }}
                      className="mt-2 inline-flex items-center px-2 py-1 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      <FileText className="h-4 w-4 mr-1" />
                      Add Measure
                    </button>
                  </div>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      Risk Calculation (After Control Measures) *
                    </h5>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Likelihood *</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={generatedHazard.afterLikelihood}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const value = parseInt(e.target.value);
                            setGeneratedHazard({
                              ...generatedHazard,
                              afterLikelihood: value,
                              afterTotal: value * generatedHazard.afterSeverity
                            });
                          }}
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Severity *</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={generatedHazard.afterSeverity}
                          disabled
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        />
                      </div>
                      <div className="w-full sm:w-auto flex flex-col gap-1">
                        <label className="block text-xs text-gray-500">Total Risk</label>
                        <input
                          type="number"
                          value={generatedHazard.afterTotal}
                          disabled
                          className="w-full sm:w-20 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {error && (
                <div className="mt-2 text-sm text-red-600">
                  {error}
                </div>
              )}
            </div>
            
            {generatedHazard && (
              <div className="border-t p-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleAddHazard}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Add to Risk Assessment
                </button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
