import React, { useState, useCallback } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { InputMode, FileData } from '../types';

interface ResumeFormProps {
  onAnalyze: (data: string | FileData) => void;
  isAnalyzing: boolean;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ onAnalyze, isAnalyzing }) => {
  const [mode, setMode] = useState<InputMode>(InputMode.TEXT);
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    setFileError(null);
    
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf' || selectedFile.type.startsWith('image/')) {
        setFile(selectedFile);
      } else {
        setFileError("Please upload a PDF or Image file.");
      }
    }
  };

  const handleSubmit = useCallback(async () => {
    if (mode === InputMode.TEXT) {
      if (!text.trim()) return;
      onAnalyze(text);
    } else {
      if (!file) return;
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g., "data:application/pdf;base64,")
        const base64Content = base64String.split(',')[1];
        
        onAnalyze({
          mimeType: file.type,
          data: base64Content
        });
      };
      reader.readAsDataURL(file);
    }
  }, [mode, text, file, onAnalyze]);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="flex border-b border-slate-100">
        <button
          onClick={() => setMode(InputMode.TEXT)}
          className={`flex-1 py-4 text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2
            ${mode === InputMode.TEXT ? 'bg-slate-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <FileText size={18} /> Paste Text
        </button>
        <button
          onClick={() => setMode(InputMode.FILE)}
          className={`flex-1 py-4 text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2
            ${mode === InputMode.FILE ? 'bg-slate-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Upload size={18} /> Upload PDF/Image
        </button>
      </div>

      <div className="p-6">
        {mode === InputMode.TEXT ? (
          <textarea
            className="w-full h-64 p-4 text-slate-700 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none bg-slate-50 text-sm leading-relaxed"
            placeholder="Paste your resume content here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
          />
        ) : (
          <div className="h-64 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center bg-slate-50 relative">
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              disabled={isAnalyzing}
            />
            {file ? (
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText size={24} />
                </div>
                <p className="font-medium text-slate-800 truncate max-w-xs">{file.name}</p>
                <p className="text-sm text-slate-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering file input
                    e.preventDefault(); // Prevent default label behavior
                    setFile(null);
                  }}
                  className="mt-4 text-xs text-red-500 hover:text-red-700 font-medium z-10 relative flex items-center justify-center gap-1 mx-auto"
                >
                  <X size={12} /> Remove
                </button>
              </div>
            ) : (
              <div className="text-center p-4 pointer-events-none">
                <div className="w-12 h-12 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Upload size={24} />
                </div>
                <p className="font-medium text-slate-700">Click to upload or drag and drop</p>
                <p className="text-sm text-slate-400 mt-1">PDF, PNG, JPG (Max 5MB)</p>
                {fileError && <p className="text-red-500 text-sm mt-2">{fileError}</p>}
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={isAnalyzing || (mode === InputMode.TEXT && !text.trim()) || (mode === InputMode.FILE && !file)}
          className={`w-full mt-6 py-4 rounded-lg font-semibold text-white transition-all duration-200
            ${isAnalyzing 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200 transform hover:-translate-y-0.5'
            }`}
        >
          {isAnalyzing ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Profile...
            </span>
          ) : 'Analyze Resume Impact'}
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;