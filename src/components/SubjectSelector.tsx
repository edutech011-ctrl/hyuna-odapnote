'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selectedSubject: Subject | null;
  onSelect: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; emoji: string; color: string; selectedColor: string }[] = [
  { name: '국어', emoji: '📖', color: 'border-blue-300 text-blue-600 hover:bg-blue-50', selectedColor: 'bg-blue-500 text-white border-blue-500' },
  { name: '영어', emoji: '🔤', color: 'border-purple-300 text-purple-600 hover:bg-purple-50', selectedColor: 'bg-purple-500 text-white border-purple-500' },
  { name: '수학', emoji: '➗', color: 'border-orange-300 text-orange-600 hover:bg-orange-50', selectedColor: 'bg-orange-500 text-white border-orange-500' },
  { name: '과학', emoji: '🔬', color: 'border-green-300 text-green-600 hover:bg-green-50', selectedColor: 'bg-green-500 text-white border-green-500' },
  { name: '역사', emoji: '🏯', color: 'border-amber-300 text-amber-700 hover:bg-amber-50', selectedColor: 'bg-amber-600 text-white border-amber-600' },
];

/**
 * @description 5개 과목 선택 버튼 컴포넌트
 */
export default function SubjectSelector({ selectedSubject, onSelect }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
      {SUBJECTS.map(({ name, emoji, color, selectedColor }) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`btn-subject ${selectedSubject === name ? selectedColor : `bg-white ${color}`}`}
          aria-pressed={selectedSubject === name}
        >
          <span className="text-lg mr-1">{emoji}</span>
          {name}
          {selectedSubject === name && <span className="ml-1">✓</span>}
        </button>
      ))}
    </div>
  );
}
