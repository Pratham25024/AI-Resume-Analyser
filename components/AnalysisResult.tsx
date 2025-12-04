import React from 'react';
import { ResumeAnalysis } from '../types';
import ScoreChart from './ScoreChart';
import { CheckCircle, AlertTriangle, ArrowRight, Briefcase, Quote } from 'lucide-react';

interface AnalysisResultProps {
  result: ResumeAnalysis;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up pb-12">
      {/* Header Summary */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden mb-8">
        <div className="md:flex">
          <div className="md:w-1/3 bg-slate-50 p-8 flex flex-col items-center justify-center border-r border-slate-100">
            <ScoreChart score={result.score} />
            <div className="mt-4 px-4 py-2 bg-white rounded-full border border-slate-200 text-sm font-medium text-slate-600 flex items-center gap-2 shadow-sm">
              <Briefcase size={14} className="text-indigo-500" />
              {result.roleFit}
            </div>
          </div>
          <div className="md:w-2/3 p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Quote size={20} className="text-indigo-500 transform rotate-180" />
              Recruiter's Monologue
            </h2>
            <p className="text-slate-600 italic text-lg leading-relaxed mb-6">
              "{result.summary}"
            </p>
          </div>
        </div>
      </div>

      {/* Grid for details */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Strengths */}
        <div className="bg-white rounded-xl shadow-md border-t-4 border-green-500 p-6">
          <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
            <CheckCircle className="text-green-500" size={20} />
            Strengths
          </h3>
          <ul className="space-y-3">
            {result.strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                <span className="mt-1.5 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-white rounded-xl shadow-md border-t-4 border-red-500 p-6">
          <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
            <AlertTriangle className="text-red-500" size={20} />
            Red Flags
          </h3>
          <ul className="space-y-3">
            {result.weaknesses.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                <span className="mt-1.5 w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-white rounded-xl shadow-md border-t-4 border-indigo-500 p-6">
          <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
            <ArrowRight className="text-indigo-500" size={20} />
            Quick Fixes
          </h3>
          <ul className="space-y-3">
            {result.improvements.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0"></span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button 
          onClick={onReset}
          className="px-8 py-3 bg-slate-800 text-white rounded-full font-medium hover:bg-slate-900 transition-colors shadow-lg hover:shadow-xl"
        >
          Analyze Another Resume
        </button>
      </div>
    </div>
  );
};

export default AnalysisResult;