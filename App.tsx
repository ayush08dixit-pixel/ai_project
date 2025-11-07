import React, { useState, useCallback, useEffect } from 'react';
import { generateCaptionFromImage } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import CaptionOutput from './components/CaptionOutput';
import { CameraIcon } from './components/Icons';

// FIX: Removed React.FC type to avoid errors from incomplete type definitions.
const App = () => {
  // FIX: Used type assertion on initial values for useState hooks.
  const [imageFile, setImageFile] = useState(null as File | null);
  const [imageUrl, setImageUrl] = useState(null as string | null);
  const [caption, setCaption] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isKeySelected, setIsKeySelected] = useState(null as boolean | null);

  useEffect(() => {
    const checkApiKey = async () => {
      try {
        if (window.aistudio) {
          const hasKey = await window.aistudio.hasSelectedApiKey();
          setIsKeySelected(hasKey);
        } else {
           // Fallback for environments where aistudio is not present
          console.warn('AI Studio context not found. Assuming API key is set via environment variables.');
          setIsKeySelected(true);
        }
      } catch (e) {
        console.error("Error checking for API key", e);
        setIsKeySelected(false);
      }
    };
    checkApiKey();
  }, []);

  const handleApiKeyError = useCallback(() => {
    setIsKeySelected(false);
    setError("Your API key appears to be invalid. Please select a valid key to continue.");
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      // Optimistically assume key selection was successful as per guidelines
      setIsKeySelected(true);
      setError('');
    }
  };

  const handleImageChange = (file: File | null) => {
    if (file) {
      setImageFile(file);
      setImageUrl(URL.createObjectURL(file));
      setCaption('');
      setError('');
    }
  };

  const handleGenerateCaption = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError('');
    setCaption('');

    try {
      const generatedCaption = await generateCaptionFromImage(imageFile, handleApiKeyError);
      setCaption(generatedCaption);
    } catch (err) {
      console.error(err);
      if (!error) { // Don't overwrite a more specific error from handleApiKeyError
         setError('Failed to generate caption. Please try another image.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, handleApiKeyError, error]);
  
  if (isKeySelected === null) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <svg className="animate-spin h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    );
  }

  // FIX: Reconstructed the 'API Key Required' view which was previously corrupted.
  if (!isKeySelected) {
    return (
       <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-gray-100 flex flex-col items-center justify-center p-4">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-md w-full text-center border border-gray-700">
          <div className="bg-red-500/10 p-3 rounded-full inline-block mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01" />
              </svg>
          </div>
          <h2 className="text-2xl font-bold text-red-400 mb-2">API Key Required</h2>
          <p className="text-gray-300 mb-6">
            Please select a valid API key to use this application. For more information on billing, please visit our <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">billing documentation</a>.
          </p>
          <button
            onClick={handleSelectKey}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
          >
            Select API Key
          </button>
          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        </div>
      </div>
    );
  }

  // FIX: Reconstructed the main application view which was previously corrupted.
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-900 text-gray-200 font-sans">
      <main className="container mx-auto p-4 lg:p-8">
        <header className="text-center mb-8 lg:mb-12">
          <div className="inline-flex items-center gap-3">
            <CameraIcon className="w-10 h-10 text-indigo-400" />
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
              AI Image Captioner
            </h1>
          </div>
          <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
            Upload an image and let Gemini generate a creative and accurate caption for you.
          </p>
        </header>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 lg:p-8 border border-gray-700">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div>
              <ImageUploader onImageChange={handleImageChange} imageUrl={imageUrl} />
              <button
                onClick={handleGenerateCaption}
                disabled={isLoading || !imageFile}
                className="mt-4 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  'Generate Caption'
                )}
              </button>
            </div>
            
            <div className="lg:mt-0">
              <CaptionOutput caption={caption} isLoading={isLoading} error={error} />
            </div>
          </div>
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini. Designed for modern web experiences.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
