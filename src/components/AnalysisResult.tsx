import { AnalysisData } from '@/types';

interface AnalysisResultProps {
  analysis: AnalysisData;
}

/**
 * @description AI가 분석한 문제의 주제, 관련 개념, 핵심 개념 요약을 표시하는 컴포넌트
 */
export default function AnalysisResult({ analysis }: AnalysisResultProps) {
  return (
    <div className="card animate-fadeInUp">
      <h2 className="section-title">
        <span>🔍</span> 문제 분석
      </h2>

      {/* 주제 */}
      <div className="mb-4">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">주제</span>
        <p className="mt-1 text-lg font-bold text-gray-800">{analysis.topic}</p>
      </div>

      {/* 관련 개념 태그 */}
      <div className="mb-5">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">관련 개념</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {analysis.concepts.map((concept, i) => (
            <span key={i} className="tag-badge">
              {concept}
            </span>
          ))}
        </div>
      </div>

      {/* 핵심 개념 요약 */}
      <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
        <h3 className="font-bold text-green-700 mb-2 flex items-center gap-2">
          <span>📚</span> 단원 핵심 개념 요약
        </h3>
        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
          {analysis.conceptSummary}
        </p>
      </div>
    </div>
  );
}
