'use client';

interface ProblemCountSelectorProps {
  count: number;
  onSelect: (count: number) => void;
}

const COUNT_OPTIONS = [3, 5, 7, 10];

/**
 * @description 생성할 유사 문제 개수를 선택하는 컴포넌트
 */
export default function ProblemCountSelector({ count, onSelect }: ProblemCountSelectorProps) {
  return (
    <div>
      <div className="flex items-center gap-4 flex-wrap">
        {COUNT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onSelect(n)}
            className={`btn-count ${
              count === n
                ? 'bg-yellow-400 border-yellow-400 text-white shadow-md'
                : 'bg-white border-yellow-300 text-yellow-600 hover:border-yellow-400 hover:bg-yellow-50'
            }`}
            aria-pressed={count === n}
          >
            {n}
          </button>
        ))}
        <span className="text-gray-500 text-sm font-medium">개</span>
      </div>
      <p className="text-xs text-gray-400 mt-3">
        * 빈칸 채우기 문제는 항상 10개가 생성됩니다
      </p>
    </div>
  );
}
