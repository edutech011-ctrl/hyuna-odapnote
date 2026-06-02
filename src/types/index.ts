export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export interface AnalysisData {
  topic: string;
  concepts: string[];
  conceptSummary: string;
}

export interface Problem {
  id: number;
  question: string;
  answer: string;
  explanation?: string;
}

export interface FillInBlank {
  id: number;
  sentence: string;
  blank: string;
  answer: string;
}

export interface GenerationResult {
  analysis: AnalysisData;
  similarProblems: Problem[];
  fillInBlanks: FillInBlank[];
}
