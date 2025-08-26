import React from 'react';
import { createPortal } from 'react-dom';
import { RefreshCw, Clipboard, X } from 'lucide-react';

interface TokenModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyToken: string;
  workerToken: string;
  onGenerateCompanyToken: () => void;
  onGenerateWorkerToken: () => void;
  onCopyToken: (token: string) => void;
  tokenLoading: number | null;
}

export function TokenModal({
  isOpen,
  onClose,
  companyToken,
  workerToken,
  onGenerateCompanyToken,
  onGenerateWorkerToken,
  onCopyToken,
  tokenLoading
}: TokenModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 dark:bg-gray-900 dark:bg-opacity-50 overflow-y-auto flex items-center justify-center z-50 p-4">
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-2xl w-full m-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Manage Tokens</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-300 focus:outline-none"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Company Token</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">This token is for administrative access.</p>
            <div className="flex items-center space-x-2 mt-2">
              <input 
                type="text" 
                value={companyToken} 
                readOnly 
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-100 dark:bg-gray-700 dark:text-white" 
              />
              <button 
                onClick={onGenerateCompanyToken} 
                disabled={tokenLoading === 0}
                className="p-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`h-5 w-5 ${tokenLoading === 0 ? 'animate-spin' : ''}`} />
              </button>
              <button 
                onClick={() => onCopyToken(companyToken)} 
                className="p-2 text-white bg-green-600 rounded-md hover:bg-green-700"
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Worker Token</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">This token is for general staff access.</p>
            <div className="flex items-center space-x-2 mt-2">
              <input 
                type="text" 
                value={workerToken} 
                readOnly 
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-100 dark:bg-gray-700 dark:text-white" 
              />
              <button 
                onClick={onGenerateWorkerToken} 
                disabled={tokenLoading === -1}
                className="p-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`h-5 w-5 ${tokenLoading === -1 ? 'animate-spin' : ''}`} />
              </button>
              <button 
                onClick={() => onCopyToken(workerToken)} 
                className="p-2 text-white bg-green-600 rounded-md hover:bg-green-700"
              >
                <Clipboard className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button 
            onClick={onClose} 
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
