# 현아의 오답노트 🌼

중학교 국어, 영어, 수학, 과학, 역사 문제 사진을 업로드하면 AI가 유사한 문제를 만들어주는 학습 도우미 앱입니다.

## 시작하기

### 1. OpenAI API 키 설정

`.env.local.example` 파일을 복사해서 `.env.local` 파일을 만들고, OpenAI API 키를 입력하세요.

```bash
copy .env.local.example .env.local
```

`.env.local` 파일을 열고 API 키를 입력합니다:
```
OPENAI_API_KEY=sk-...여기에_실제_API키를_입력하세요
```

> OpenAI API 키는 https://platform.openai.com/api-keys 에서 발급받을 수 있어요.

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 를 열어주세요.

## 주요 기능

- **과목 선택**: 국어, 영어, 수학, 과학, 역사 5개 과목 선택
- **사진 업로드**: 드래그 앤 드롭 또는 클릭으로 문제 사진 업로드
- **문제 분석**: AI가 업로드한 문제의 주제와 관련 개념을 분석
- **유사 문제 생성**: 3 / 5 / 7 / 10개 중 선택하여 유사 문제 생성
- **핵심 개념 요약**: 해당 단원의 중점 개념 자동 요약
- **빈칸 채우기**: 10개의 인터랙티브 빈칸 채우기 문제 (직접 입력 후 채점 가능)

## 명령어

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run test` | 테스트 실행 |
| `npm run lint` | ESLint 검사 |
