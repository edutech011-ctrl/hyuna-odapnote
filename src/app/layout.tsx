import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '현아의 오답노트 🌼',
  description: '문제 사진을 업로드하면 AI가 비슷한 유형의 문제를 만들어드려요!',
};

/**
 * @description 앱 루트 레이아웃
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
