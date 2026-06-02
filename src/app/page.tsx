'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResult from '@/components/AnalysisResult';
import ProblemList from '@/components/ProblemList';
import FillInBlanks from '@/components/FillInBlanks';
import { Subject, GenerationResult } from '@/types';
import logger from '@/utils/logger';

/**
 * @description 현아의 오답노트 메인 페이지
 */
export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedImage(file);
    setResult(null);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!selectedSubject) {
      setError('과목을 먼저 선택해주세요! 🎒');
      return;
    }
    if (!uploadedImage) {
      setError('문제 사진을 업로드해주세요! 📸');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', uploadedImage);
      formData.append('subject', selectedSubject);
      formData.append('count', problemCount.toString());

      logger.info(`문제 생성 시작: ${selectedSubject} ${problemCount}개`);

      const response = await fetch('/api/generate-problems', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? '문제 생성에 실패했습니다.');
      }

      setResult(data);
      logger.info('문제 생성 완료');

      // 결과로 스크롤
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      logger.error('문제 생성 오류', err);
      setError(err instanceof Error ? err.message : '오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = !isLoading && !!selectedSubject && !!uploadedImage;

  return (
    <main className="min-h-screen bg-daisy-pattern">
      <Header />

      <div className="container mx-auto px-4 py-6 max-w-3xl">
        {/* 과목 선택 */}
        <section className="card mb-5">
          <h2 className="section-title">
            <span>🎒</span> 과목 선택
            {selectedSubject && (
              <span className="ml-auto text-sm font-normal text-gray-400">선택됨: {selectedSubject}</span>
            )}
          </h2>
          <SubjectSelector selectedSubject={selectedSubject} onSelect={setSelectedSubject} />
        </section>

        {/* 문제 사진 업로드 */}
        <section className="card mb-5">
          <h2 className="section-title">
            <span>📸</span> 문제 사진 업로드
          </h2>
          <ImageUploader onImageUpload={handleImageUpload} imagePreview={imagePreview} />
        </section>

        {/* 생성 문제 수 선택 */}
        <section className="card mb-6">
          <h2 className="section-title">
            <span>🔢</span> 생성할 유사 문제 수
          </h2>
          <ProblemCountSelector count={problemCount} onSelect={setProblemCount} />
        </section>

        {/* 오류 메시지 */}
        {error && (
          <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm font-medium">
            {error}
          </div>
        )}

        {/* 문제 생성하기 버튼 */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`w-full py-5 rounded-3xl font-black text-xl shadow-lg transition-all duration-200 mb-8
            ${canGenerate
              ? 'bg-yellow-400 hover:bg-yellow-500 text-white transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-3">
              <span className="inline-block animate-spin-slow text-2xl">🌼</span>
              AI가 문제를 분석하고 있어요...
            </span>
          ) : (
            '🌼 문제 생성하기'
          )}
        </button>

        {/* 로딩 안내 */}
        {isLoading && (
          <div className="text-center mb-6 text-gray-500 text-sm animate-pulse">
            사진을 분석하고 문제를 만드는 중이에요. 약 20~40초 정도 걸릴 수 있어요 🌸
          </div>
        )}

        {/* 결과 섹션 */}
        {result && (
          <div id="results" className="space-y-5">
            {/* 결과 헤더 */}
            <div className="text-center py-3">
              <p className="text-green-600 font-bold text-lg">✨ 문제 생성이 완료됐어요!</p>
            </div>

            <AnalysisResult analysis={result.analysis} />
            <ProblemList problems={result.similarProblems} />
            {result.fillInBlanks && result.fillInBlanks.length > 0 && (
              <FillInBlanks problems={result.fillInBlanks} />
            )}

            {/* 하단 버튼 */}
            <div className="text-center pt-4 pb-8">
              <button
                onClick={() => {
                  setResult(null);
                  setImagePreview(null);
                  setUploadedImage(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-8 py-3 bg-white border-2 border-yellow-300 text-yellow-600 font-bold rounded-2xl hover:bg-yellow-50 transition-colors"
              >
                🔄 새 문제 풀기
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
