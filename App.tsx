import React, { useState } from 'react';
import { AnalysisStatus, ResumeAnalysis, FileData } from './types';
import { analyzeResume } from './services/geminiService';
import ResumeForm from './components/ResumeForm';
import AnalysisResult from './components/AnalysisResult';
import { Sparkles, FileSearch } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>('IDLE');
  const [result, setResult] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (data: string | FileData) => {
    setStatus('ANALYZING');
    setError(null);
    try {
      const analysis = await analyzeResume(data);
      setResult(analysis);
      setStatus('SUCCESS');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
      setStatus('ERROR');
    }
  };

  const handleReset = () => {
    setResult(null);
    setStatus('IDLE');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* Header/Nav */}
      <nav className="bg-white border-b border-slate-100 py-4">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <FileSearch size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Resume<span className="text-indigo-600">AI</span></span>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Powered by Gemini 2.5 Flash
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        
        {status === 'IDLE' || status === 'ANALYZING' || status === 'ERROR' ? (
          <div className="flex flex-col items-center">
            
            {/* Hero Text */}
            <div className="text-center mb-12 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm mb-6 border border-indigo-100">
                <Sparkles size={14} />
                <span>AI-Powered Career Feedback</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                Will your resume survive the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">6-second scan</span>?
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Most recruiters spend less than 6 seconds on a resume. Upload yours to get an instant, brutal, and constructive analysis from our AI recruiter.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="w-full max-w-2xl mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            {/* Input Form */}
            <ResumeForm onAnalyze={handleAnalyze} isAnalyzing={status === 'ANALYZING'} />
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto text-slate-500">
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 mb-2">Impact Score</h3>
                <p className="text-sm">Get a quantifiable score from 0-100 based on modern hiring standards.</p>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 mb-2">Vibe Check</h3>
                <p className="text-sm">Discover what recruiters <i>actually</i> think when they read your summary.</p>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 mb-2">Actionable Fixes</h3>
                <p className="text-sm">Specific bullet points you can change right now to improve your chances.</p>
              </div>
            </div>
          </div>
        ) : (
          result && <AnalysisResult result={result} onReset={handleReset} />
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 mt-auto bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Resume Impact Predictor. Built with React & Gemini API.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;