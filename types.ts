export interface ResumeAnalysis {
  score: number;
  summary: string;
  roleFit: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
}

export interface FileData {
  mimeType: string;
  data: string; // Base64 encoded string
}

export enum InputMode {
  TEXT = 'TEXT',
  FILE = 'FILE'
}

export type AnalysisStatus = 'IDLE' | 'ANALYZING' | 'SUCCESS' | 'ERROR';
