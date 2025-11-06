
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { ResultDisplay } from './components/ResultDisplay';
import { Loader } from './components/Loader';
import { recognizeTrafficSign } from './services/geminiService';
import { UploadIcon } from './components/icons/UploadIcon';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File) => {
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setAnalysisResult(null);
    setError(null);
  };
  
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const base64Data = await fileToBase64(imageFile);
      const result = await recognizeTrafficSign(base64Data, imageFile.type);
      setAnalysisResult(result);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2 flex flex-col bg-slate-800/50 rounded-2xl shadow-2xl p-6 border border-slate-700">
          <h2 className="text-2xl font-bold text-teal-400 mb-4">Upload Image</h2>
          <p className="text-slate-400 mb-6">Select an image of a traffic sign to get it analyzed by our AI.</p>
          <ImageUpload onImageSelect={handleImageChange} imageUrl={imageUrl} />
          <button
            onClick={handleAnalyze}
            disabled={!imageFile || isLoading}
            className="mt-6 w-full bg-teal-600 hover:bg-teal-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader small={true} />
                <span className="ml-2">Analyzing...</span>
              </>
            ) : (
              'Analyze Traffic Sign'
            )}
          </button>
        </div>
        
        <div className="lg:w-1/2 flex flex-col bg-slate-800/50 rounded-2xl shadow-2xl p-6 border border-slate-700">
           <h2 className="text-2xl font-bold text-teal-400 mb-4">Analysis Result</h2>
          <div className="flex-grow rounded-lg bg-slate-900/70 p-4 min-h-[300px] flex items-center justify-center relative overflow-y-auto">
            {isLoading && <Loader />}
            {error && <p className="text-red-400 text-center">{error}</p>}
            {analysisResult && <ResultDisplay result={analysisResult} />}
            {!isLoading && !error && !analysisResult && (
              <div className="text-center text-slate-500">
                <UploadIcon className="w-16 h-16 mx-auto mb-4" />
                <p className="text-lg">Your analysis will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
