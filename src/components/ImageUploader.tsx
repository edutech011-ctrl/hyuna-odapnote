'use client';

import { useRef, useState } from 'react';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imagePreview: string | null;
}

/**
 * @description 드래그 앤 드롭 또는 클릭으로 이미지를 업로드하는 컴포넌트
 */
export default function ImageUploader({ onImageUpload, imagePreview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('이미지 파일만 업로드할 수 있어요!');
      return;
    }
    onImageUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        aria-label="문제 사진 업로드"
      />

      {imagePreview ? (
        <div className="relative">
          {/* 업로드된 이미지 미리보기 */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-yellow-300 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt="업로드된 문제 사진"
              className="w-full max-h-96 object-contain bg-gray-50"
            />
          </div>
          <button
            onClick={() => inputRef.current?.click()}
            className="mt-3 w-full py-2 bg-yellow-50 hover:bg-yellow-100 border-2 border-dashed border-yellow-300 rounded-xl text-yellow-700 font-medium text-sm transition-colors"
          >
            📸 다른 사진으로 바꾸기
          </button>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          className={`w-full h-48 border-3 border-dashed rounded-2xl transition-all duration-200 flex flex-col items-center justify-center gap-3 cursor-pointer
            ${isDragging
              ? 'border-yellow-400 bg-yellow-50 scale-[1.02]'
              : 'border-yellow-300 bg-yellow-50/50 hover:bg-yellow-50 hover:border-yellow-400'
            }`}
          style={{ borderWidth: '2.5px' }}
        >
          <span className="text-5xl">{isDragging ? '📂' : '📸'}</span>
          <div className="text-center">
            <p className="font-bold text-yellow-700">문제 사진을 여기에 올려주세요</p>
            <p className="text-sm text-yellow-500 mt-1">클릭하거나 사진을 끌어다 놓으세요</p>
          </div>
        </button>
      )}
    </div>
  );
}
