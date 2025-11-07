import React from 'react';

interface CaptionOutputProps {
  caption: string;
  isLoading: boolean;
  error: string;
}

// FIX: Removed React.FC type to avoid errors from incomplete type definitions.
const CaptionOutput = ({ caption, isLoading, error }: CaptionOutputProps) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
  };
    
  return (
    <div className="w-full h-full min-h-[200px] bg-gray-900/70 rounded-lg p-4 flex flex-col justify-center border border-gray-700">
      <h2 className="text-lg font-semibold text-gray-300 mb-3">Generated Caption</h2>
      <div className="flex-grow flex items-center justify-center relative">
        {isLoading && <p className="text-gray-400">Generating caption...</p>}
        {error && <p className="text-red-400 text-center">{error}</p>}
        {!isLoading && !error && !caption && (
          <p className="text-gray-500 text-center">Your image caption will appear here.</p>
        )}
        {caption && (
          <div className="w-full">
            <p className="text-gray-200 whitespace-pre-wrap">{caption}</p>
            <button
              onClick={handleCopy}
              className="absolute top-0 right-0 mt-[-8px] mr-[-8px] text-gray-400 hover:text-white bg-gray-800 p-1.5 rounded-full transition-colors"
              title="Copy caption"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CaptionOutput;