import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, FileText, Edit } from 'lucide-react';
import { SignatureCanvas } from '../SignatureCanvas';
import { PDFViewerModal, PDFUpdateModal } from './PDFModals';
import { useToolboxTalkForm } from '../hooks/useToolboxTalkForm';

interface ToolboxTalkFormProps {
  talk: {
    id: string;
    title: string;
  };
  onClose: () => void;
  onNavigateToCompletedTalks: () => void;
}



export function ToolboxTalkForm({ talk, onClose, onNavigateToCompletedTalks }: ToolboxTalkFormProps) {
  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [currentAttendeeId, setCurrentAttendeeId] = useState<string | null>(null);
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [showPDFUpdateModal, setShowPDFUpdateModal] = useState(false);

  const {
    loading,
    error,
    projects,
    sites,
    pdfFiles,
    allPDFs,
    selectedNewPDF,
    setSelectedNewPDF,
    formData,
    setFormData,
    handleSubmit,
    handlePDFUpdate,
    fetchAllPDFs
  } = useToolboxTalkForm({ talk, onClose, onNavigateToCompletedTalks });

  // Update useEffect to fetch all PDFs when modal opens
  useEffect(() => {
    if (showPDFUpdateModal) {
      fetchAllPDFs();
    }
  }, [showPDFUpdateModal, fetchAllPDFs]);

  const handleAddAttendee = () => {
    setFormData(prev => ({
      ...prev,
      attendees: [
        ...prev.attendees,
        {
          id: crypto.randomUUID(),
          name: '',
          signature: null
        }
      ]
    }));
  };

  const handleRemoveAttendee = (id: string) => {
    setFormData(prev => ({
      ...prev,
      attendees: prev.attendees.filter(a => a.id !== id)
    }));
  };

  const handleAttendeeNameChange = (id: string, name: string) => {
    setFormData(prev => ({
      ...prev,
      attendees: prev.attendees.map(a => 
        a.id === id ? { ...a, name } : a
      )
    }));
  };

  const handleSignatureComplete = (signature: string) => {
    if (currentAttendeeId) {
      setFormData(prev => ({
        ...prev,
        attendees: prev.attendees.map(a => 
          a.id === currentAttendeeId ? { ...a, signature } : a
        )
      }));
    }
    setShowSignatureModal(false);
    setCurrentAttendeeId(null);
  };

  const handleSignatureCancel = () => {
    setShowSignatureModal(false);
    setCurrentAttendeeId(null);
  };

  const selectedPDFFile = pdfFiles.find(file => file.name === formData.selectedPDF);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-start sm:items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-xl p-4 sm:p-8 w-full max-w-2xl my-4 max-h-[calc(100vh-2rem)] sm:max-h-[800px] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">{talk.id}</p>
            <h2 className="text-2xl font-bold">New Toolbox Talk</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Toolbox Talk *
            </label>
            <input
              type="text"
              value={formData.title}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500"
            />
          </div>

          <div>
            <label htmlFor="project" className="block text-sm font-medium text-gray-700 mb-2">
              Project
            </label>
            <select
              id="project"
              value={formData.projectId}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData(prev => ({ ...prev, projectId: e.target.value, siteReference: '' }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Select a project (optional)</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="siteReference" className="block text-sm font-medium text-gray-700 mb-2">
              Site Reference
            </label>
            <select
              id="siteReference"
              value={formData.siteReference}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData(prev => ({ ...prev, siteReference: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={!formData.projectId}
            >
              <option value="">
                {!formData.projectId ? 'Select a project first (optional)' : 'Select a site (optional)'}
              </option>
              {sites.map((site) => (
                <option key={site.id} value={site.name}>
                  {site.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="presenter" className="block text-sm font-medium text-gray-700 mb-2">
              Presenter *
            </label>
            <input
              type="text"
              id="presenter"
              required
              value={formData.presenter}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500"
              placeholder="Loading presenter name..."
            />
          </div>

          <div>
            <label htmlFor="pdf" className="block text-sm font-medium text-gray-700 mb-2">
              PDF Document *
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={selectedPDFFile?.displayName || ''}
                disabled
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50 text-gray-500"
              />
              {selectedPDFFile && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPDFModal(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    View PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPDFUpdateModal(true)}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Update PDF
                  </button>
                </>
              )}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Attendees *</h3>
              <button
                type="button"
                onClick={handleAddAttendee}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Attendee
              </button>
            </div>

            <div className="max-h-[300px] overflow-y-auto pr-2">
              <div className="space-y-4">
                {formData.attendees.map((attendee) => (
                  <div key={attendee.id} className="flex flex-col sm:flex-row sm:items-start sm:space-x-4 space-y-2 sm:space-y-0 bg-gray-50 p-4 rounded-lg">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={attendee.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleAttendeeNameChange(attendee.id, e.target.value)}
                        placeholder="Enter full name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex space-x-2 sm:flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setCurrentAttendeeId(attendee.id);
                          setShowSignatureModal(true);
                        }}
                        className={`flex-1 sm:flex-none px-3 py-2 text-sm font-medium rounded-md ${
                          attendee.signature
                            ? 'text-green-700 bg-green-100 hover:bg-green-200'
                            : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {attendee.signature ? 'Signed' : 'Sign'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveAttendee(attendee.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}

                {formData.attendees.length === 0 && (
                  <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-lg">
                    Click "Add Attendee" to add people to the talk
                  </div>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-4 rounded-md">
              <div className="h-5 w-5 flex-shrink-0 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <p>{error}</p>
            </div>
          )}

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 dark:text-gray-200 dark:bg-gray-700 dark:hover:bg-red-600 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Start Talk'}
            </button>
          </div>
        </form>
      </div>

      {showSignatureModal && (
        <SignatureCanvas
          onComplete={handleSignatureComplete}
          onCancel={handleSignatureCancel}
        />
      )}

      <PDFViewerModal
        isOpen={showPDFModal}
        onClose={() => setShowPDFModal(false)}
        pdfFile={selectedPDFFile!}
      />

      <PDFUpdateModal
        isOpen={showPDFUpdateModal}
        onClose={() => setShowPDFUpdateModal(false)}
        allPDFs={allPDFs}
        selectedNewPDF={selectedNewPDF}
        setSelectedNewPDF={setSelectedNewPDF}
        onUpdate={handlePDFUpdate}
        loading={loading}
      />
    </div>
  );
}
