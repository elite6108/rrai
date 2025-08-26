import React, { useState } from 'react';
import { FileText, X } from 'lucide-react';
import { callOpenAI } from '../../../../utils/openai';
import { AIGeneratedGuidelines } from '../../../../types/openai';
import { createPortal } from 'react-dom';

interface AIGuidelinesHelperProps {
  onGuidelinesGenerated: (guidelines: string) => void;
  context?: string;
}

export function AIGuidelinesHelper({ onGuidelinesGenerated, context = '' }: AIGuidelinesHelperProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [userContext, setUserContext] = useState(context);
  const [generatedGuidelines, setGeneratedGuidelines] = useState<string | null>(null);

  const systemPrompt = `
    You are a health and safety expert specializing in workplace safety guidelines. 
    Your task is to generate comprehensive safety guidelines for risk assessments.
    
    These guidelines should:
    1. Be clear, concise, and actionable
    2. Follow industry best practices and regulations
    3. Address common safety concerns in the workplace
    4. Provide practical advice for maintaining a safe working environment
    5. Be written in a professional tone suitable for official documentation
    
    Format your response as a JSON object with the following structure:
    {
      "content": "Your detailed safety guidelines here..."
    }
  `;

  const generateGuidelines = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const userPrompt = `Generate comprehensive safety guidelines for a risk assessment${userContext ? ` related to: ${userContext}` : ''}.`;
      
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
          const guidelinesData: AIGeneratedGuidelines = JSON.parse(content);
          setGeneratedGuidelines(guidelinesData.content);
        } catch (parseErr) {
          console.error('Error parsing JSON:', parseErr, content);
          throw new Error('Failed to parse AI response. Please try again.');
        }
      } else {
        throw new Error('No content generated');
      }
    } catch (err: any) {
      console.error('Error generating guidelines:', err);
      setError(`Failed to generate guidelines: ${err.message}`);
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
    setGeneratedGuidelines(null);
    setError(null);
  };

  const handleAddGuidelines = () => {
    if (generatedGuidelines) {
      onGuidelinesGenerated(generatedGuidelines);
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
        AI Suggest Guidelines
      </button>
      
      {showDialog && createPortal(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center border-b p-4">
              <h3 className="text-lg font-medium">AI Guidelines Generator</h3>
              <button 
                onClick={handleCloseDialog}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-4 flex-1 overflow-y-auto">
              {!generatedGuidelines ? (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="context" className="block text-sm font-medium text-gray-700 mb-1">
                      Provide context for the guidelines (optional)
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
                      onClick={generateGuidelines}
                      disabled={loading}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                    >
                      {loading ? 'Generating...' : 'Generate Guidelines'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700">Generated Guidelines</h4>
                    <div className="mt-1 p-3 bg-gray-50 rounded whitespace-pre-wrap">
                      {generatedGuidelines}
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
            
            {generatedGuidelines && (
              <div className="border-t p-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleAddGuidelines}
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
