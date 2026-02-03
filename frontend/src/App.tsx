import { useState } from 'react';
import axios from 'axios';
import { UploadSection } from './components/UploadSection';
import { AnalysisView } from './components/AnalysisView';
import type { AnalysisResult } from './types';
import { Sparkles, Activity } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (audio: File, text: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('audio', audio);
      formData.append('text_context', text);

      // Replace with actual backend URL if different
      const response = await axios.post('http://localhost:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze conversation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gray-900 text-white p-1.5 rounded-lg">
              <Activity size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Understood</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">Gemini 1.5 Pro Powered</span>
            <Sparkles className="text-amber-400 fill-amber-400" size={18} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-4 py-12">
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 flex items-center justify-center">
            {error}
          </div>
        )}

        {!result ? (
          <div className="animate-in fade-in zoom-in duration-500">
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Was your message <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Understood</span>?
              </h1>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                Reveal the gap between what you said and what they heard using AI intent analysis.
              </p>
            </div>
            <UploadSection onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        ) : (
          <AnalysisView result={result} onReset={handleReset} />
        )}
      </main>

      <footer className="py-8 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Understood. Prototype.
      </footer>
    </div>
  );
}

export default App;
