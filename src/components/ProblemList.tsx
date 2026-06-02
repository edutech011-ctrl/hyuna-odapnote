'use client';

import { useState } from 'react';
import { Problem } from '@/types';

interface ProblemListProps {
  problems: Problem[];
}

/**
 * @description AI가 생성한 유사 문제 목록을 표시하는 컴포넌트
 * 각 문제의 정답/해설을 토글로 숨기고 보여줄 수 있음
 */
export default function ProblemList({ problems }: ProblemListProps) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggle = (id: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="card animate-fadeInUp">
      <h2 className="section-title">
        <span>✏️</span> 유사 문제 ({problems.length}개)
      </h2>

      <div className="space-y-4">
        {problems.map((problem) => (
          <div
            key={problem.id}
            className="border border-gray-100 rounded-2xl p-4 bg-gray-50/50 hover:bg-white transition-colors"
          >
            {/* 문제 번호 + 내용 */}
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-8 h-8 bg-yellow-400 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {problem.id}
              </span>
              <p className="text-gray-800 font-medium leading-relaxed whitespace-pre-line">
                {problem.question}
              </p>
            </div>

            {/* 정답/해설 토글 버튼 */}
            <button
              onClick={() => toggle(problem.id)}
              className="mt-3 ml-11 text-sm font-semibold text-yellow-600 hover:text-yellow-700 flex items-center gap-1 transition-colors"
            >
              {revealed.has(problem.id) ? '🙈 정답 숨기기' : '👀 정답 보기'}
            </button>

            {/* 정답 및 해설 */}
            {revealed.has(problem.id) && (
              <div className="mt-2 ml-11 space-y-2 animate-fadeInUp">
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                  <span className="text-xs font-bold text-yellow-600">정답</span>
                  <p className="text-gray-800 font-semibold mt-0.5">{problem.answer}</p>
                </div>
                {problem.explanation && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                    <span className="text-xs font-bold text-blue-600">해설</span>
                    <p className="text-gray-700 text-sm mt-0.5 leading-relaxed">
                      {problem.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
