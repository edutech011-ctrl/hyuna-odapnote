/**
 * @description 앱 상단 헤더 - 데이지 꽃 장식과 타이틀 표시
 */
export default function Header() {
  return (
    <header className="relative bg-gradient-to-b from-yellow-50 via-yellow-50/60 to-transparent pt-8 pb-6">
      {/* 코너 데이지 장식 */}
      <div className="absolute top-4 left-4 opacity-60">
        <DaisySVG size={56} />
      </div>
      <div className="absolute top-4 right-4 opacity-60">
        <DaisySVG size={44} />
      </div>
      <div className="absolute top-10 left-16 opacity-30">
        <DaisySVG size={28} />
      </div>
      <div className="absolute top-10 right-16 opacity-30">
        <DaisySVG size={28} />
      </div>

      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h1 className="text-5xl font-black text-yellow-500 tracking-tight drop-shadow-sm">
          현아의 오답노트
        </h1>
        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="text-2xl">🌼</span>
          <p className="text-green-600 font-semibold text-base">
            문제 사진을 올리면 AI가 비슷한 유형의 문제를 만들어드려요!
          </p>
          <span className="text-2xl">🌼</span>
        </div>
      </div>
    </header>
  );
}

/**
 * @description 데이지 꽃 SVG 컴포넌트
 */
function DaisySVG({ size = 50 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* 8개 꽃잎 */}
      <ellipse cx="50" cy="18" rx="8" ry="18" fill="white" stroke="#FFD700" strokeWidth="1.5" />
      <ellipse cx="50" cy="82" rx="8" ry="18" fill="white" stroke="#FFD700" strokeWidth="1.5" />
      <ellipse cx="18" cy="50" rx="18" ry="8" fill="white" stroke="#FFD700" strokeWidth="1.5" />
      <ellipse cx="82" cy="50" rx="18" ry="8" fill="white" stroke="#FFD700" strokeWidth="1.5" />
      <ellipse
        cx="27"
        cy="27"
        rx="8"
        ry="18"
        fill="white"
        stroke="#FFD700"
        strokeWidth="1.5"
        transform="rotate(45 27 27)"
      />
      <ellipse
        cx="73"
        cy="27"
        rx="8"
        ry="18"
        fill="white"
        stroke="#FFD700"
        strokeWidth="1.5"
        transform="rotate(-45 73 27)"
      />
      <ellipse
        cx="27"
        cy="73"
        rx="8"
        ry="18"
        fill="white"
        stroke="#FFD700"
        strokeWidth="1.5"
        transform="rotate(-45 27 73)"
      />
      <ellipse
        cx="73"
        cy="73"
        rx="8"
        ry="18"
        fill="white"
        stroke="#FFD700"
        strokeWidth="1.5"
        transform="rotate(45 73 73)"
      />
      {/* 꽃 중심 */}
      <circle cx="50" cy="50" r="19" fill="#FFD700" />
      <circle cx="50" cy="50" r="13" fill="#F59E0B" />
      <circle cx="45" cy="45" r="2.5" fill="#92400E" opacity="0.6" />
      <circle cx="55" cy="45" r="2.5" fill="#92400E" opacity="0.6" />
      <circle cx="50" cy="55" r="2.5" fill="#92400E" opacity="0.6" />
    </svg>
  );
}
