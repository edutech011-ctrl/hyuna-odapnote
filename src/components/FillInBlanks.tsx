'use client';

import { useState } from 'react';
import { FillInBlank } from '@/types';

interface FillInBlanksProps {
  problems: FillInBlank[];
}

/**
 * @description 빈칸 채우기 문제 10개를 인터랙티브하게 풀 수 있는 컴포넌트
 * 직접 답을 입력하고 채점 버튼으로 정오 확인 가능
 */
export default function FillInBlanks({ problems }: FillInBlanksProps) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean | null>>({});
  const [showAll, setShowAll] = useState(false);

  const handleInput = (id: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setChecked((prev) => ({ ...prev, [id]: null }));
  };

  const checkAnswer = (id: number, correct: string) => {
    const isCorrect =
      answers[id]?.trim().toLowerCase() === correct.trim().toLowerCase();
    setChecked((prev) => ({ ...prev, [id]: isCorrect }));
  };

  const checkAll = () => {
    const result: Record<number, boolean | null> = {};
    problems.forEach((p) => {
      result[p.id] =
        answers[p.id]?.trim().toLowerCase() === p.answer.trim().toLowerCase();
    });
    setChecked(result);
  };

  const correctCount = Object.values(checked).filter((v) => v === true).length;
  const attemptedCount = Object.values(checked).filter((v) => v !== null).length;

  return (
    <div className="card animate-fadeInUp">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title mb-0">
          <span>📝</span> 빈칸 채우기 ({problems.length}개)
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
          >
            {showAll ? '정답 숨기기' : '정답 모두 보기'}
          </button>
          <button
            onClick={checkAll}
            className="text-xs px-3 py-1.5 rounded-xl bg-yellow-400 text-white font-bold hover:bg-yellow-500 transition-colors"
          >
            전체 채점
          </button>
        </div>
      </div>

      {/* 점수 표시 */}
      {attemptedCount > 0 && (
        <div className="mb-4 p-3 bg-yellow-50 rounded-xl border border-yellow-200 text-center">
          <span className="font-bold text-yellow-700 text-lg">
            {correctCount} / {attemptedCount} 정답
          </span>
          {attemptedCount === problems.length && (
            <span className="ml-2 text-yellow-600">
              {correctCount === problems.length ? '🎉 완벽해요!' : '💪 조금만 더!'}
            </span>
          )}
        </div>
      )}

      <div className="space-y-4">
        {problems.map((problem) => {
          const isChecked = checked[problem.id] !== undefined && checked[problem.id] !== null;
          const isCorrect = checked[problem.id] === true;

          return (
            <div
              key={problem.id}
              className={`border rounded-2xl p-4 transition-colors ${
                isChecked
                  ? isCorrect
                    ? 'border-green-300 bg-green-50'
                    : 'border-red-300 bg-red-50'
                  : 'border-gray-100 bg-gray-50/50'
              }`}
            >
              <div className="flex gap-3 items-start">
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                    isChecked
                      ? isCorrect
                        ? 'bg-green-500 text-white'
                        : 'bg-red-400 text-white'
                      : 'bg-yellow-400 text-white'
                  }`}
                >
                  {isChecked ? (isCorrect ? '○' : '✕') : problem.id}
                </span>

                <div className="flex-1">
                  <p className="text-gray-800 text-sm leading-relaxed mb-2 whitespace-pre-line">
                    {problem.sentence}
                  </p>

                  <div className="flex gap-2 items-center flex-wrap">
                    <input
                      type="text"
                      value={answers[problem.id] ?? ''}
                      onChange={(e) => handleInput(problem.id, e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && checkAnswer(problem.id, problem.answer)}
                      placeholder="정답을 입력하세요"
                      className={`flex-1 min-w-32 px-3 py-2 text-sm border rounded-xl outline-none transition-colors
                        ${isChecked
                          ? isCorrect
                            ? 'border-green-300 bg-white'
                            : 'border-red-300 bg-white'
                          : 'border-gray-200 bg-white focus:border-yellow-400'
                        }`}
                    />
                    <button
                      onClick={() => checkAnswer(problem.id, problem.answer)}
                      className="px-3 py-2 text-xs font-bold bg-yellow-400 hover:bg-yellow-500 text-white rounded-xl transition-colors"
                    >
                      채점
                    </button>
                  </div>

                  {/* 오답 시 정답 표시 또는 showAll */}
                  {(showAll || (isChecked && !isCorrect)) && (
                    <div className="mt-2 text-sm text-green-700 font-semibold bg-green-100 rounded-lg px-3 py-1.5">
                      정답: {problem.answer}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
