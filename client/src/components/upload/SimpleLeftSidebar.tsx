
import React from 'react';

interface SimpleLeftSidebarProps {
  isVisible: boolean;
  documents: any[];
  onClose: () => void;
  onDocumentSelect?: (doc: any) => void;
  onAnalyzeDocument?: (doc: any) => void;
  onShowDetails?: (doc: any) => void;
}

const SimpleLeftSidebar: React.FC<SimpleLeftSidebarProps> = ({
  isVisible,
  documents,
  onClose,
  onDocumentSelect,
  onAnalyzeDocument,
  onShowDetails
}) => {
  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop - ONLY covers content area, NOT the main sidebar */}
      <div 
        className="fixed top-0 bottom-0 right-0 bg-black bg-opacity-50 z-40 pointer-events-auto"
        style={{ left: "calc(4rem + 20rem)" }} // Start after main sidebar (4rem collapsed) + LeftSidebar (20rem)
        onClick={onClose}
      />
      
      {/* Sidebar - positioned relative to its container */}
      <div className="relative h-full w-80 bg-gray-900 text-white z-50 pointer-events-auto transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-semibold text-yellow-400">Inbox ✨</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors pointer-events-auto z-60"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Upload Area */}
        <div className="p-4 border-b border-gray-700">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-yellow-400 transition-colors">
            <div className="text-gray-400 mb-2">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-sm text-gray-300">Drop files here or <span className="text-yellow-400 cursor-pointer hover:underline">Browse files</span></p>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 pointer-events-auto"
          />
        </div>

        {/* Filter */}
        <div className="px-4 pb-4">
          <select className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:border-yellow-400 pointer-events-auto">
            <option>All Documents</option>
            <option>Uploaded</option>
            <option>Analyzing</option>
            <option>Analyzed</option>
          </select>
        </div>

        {/* Documents List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-sm text-gray-400 mb-4">
            {documents.length} of {documents.length} documents
          </div>
          
          {documents.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500 mb-2">
                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-gray-400">No documents found</p>
              <p className="text-sm text-gray-500 mt-2">Upload your first document to get started</p>
            </div>
          ) : (
            <div className="space-y-2">
              {documents.map((doc, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors pointer-events-auto"
                  onClick={() => onDocumentSelect?.(doc)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-400 rounded flex items-center justify-center">
                      <span className="text-black text-xs font-bold">📄</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{doc.name || 'Document'}</p>
                      <p className="text-xs text-gray-400">{doc.status || 'Ready'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            Secure document processing powered by AI
          </p>
        </div>
      </div>
    </>
  );
};

export default SimpleLeftSidebar;
