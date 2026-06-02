import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import logger from '@/utils/logger';

const SYSTEM_PROMPT = `당신은 중학교 전문 교사입니다. 학생이 업로드한 문제 사진을 분석하여 학습을 도와주세요.
반드시 아래 JSON 형식으로만 응답하세요:

{
  "analysis": {
    "topic": "문제의 핵심 주제 (예: 조선 전기의 정치 체제)",
    "concepts": ["관련 개념1", "관련 개념2", "관련 개념3"],
    "conceptSummary": "단원 핵심 개념 상세 요약 (학생이 이해하기 쉽게 작성)"
  },
  "similarProblems": [
    {
      "id": 1,
      "question": "문제 내용 (보기가 있는 경우 보기도 포함)",
      "answer": "정답",
      "explanation": "왜 이 답인지 간단한 해설"
    }
  ],
  "fillInBlanks": [
    {
      "id": 1,
      "sentence": "빈칸(___) 포함 완성 문장",
      "blank": "빈칸 설명",
      "answer": "정답"
    }
  ]
}

유사 문제는 업로드된 문제와 동일한 유형(객관식/주관식/서술형)으로 만드세요.
빈칸 채우기는 반드시 10개 만드세요.`;

/**
 * @description 문제 사진을 분석하여 유사 문제와 빈칸 채우기 문제를 생성하는 API
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!process.env.OPENAI_API_KEY) {
    logger.error('OPENAI_API_KEY가 설정되지 않았습니다.');
    return NextResponse.json(
      { error: 'API 키가 설정되지 않았습니다. .env.local 파일에 OPENAI_API_KEY를 추가해주세요.' },
      { status: 500 }
    );
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const formData = await request.formData();
    const image = formData.get('image') as File | null;
    const subject = formData.get('subject') as string | null;
    const countStr = formData.get('count') as string | null;

    if (!image || !subject || !countStr) {
      return NextResponse.json({ error: '필수 항목이 누락되었습니다.' }, { status: 400 });
    }

    const count = parseInt(countStr, 10);
    if (isNaN(count) || count < 1 || count > 20) {
      return NextResponse.json({ error: '문제 수는 1~20 사이여야 합니다.' }, { status: 400 });
    }

    logger.info(`문제 생성 요청: 과목=${subject}, 개수=${count}, 파일크기=${image.size}bytes`);

    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = image.type || 'image/jpeg';

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: `과목: 중학교 ${subject}\n요청 유사 문제 수: ${count}개\n\n위 문제 사진을 분석하고 지시사항에 따라 JSON으로 응답해주세요.`,
            },
          ],
        },
      ],
      max_tokens: 4096,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('AI 응답이 비어있습니다.');
    }

    const result = JSON.parse(content);
    logger.info('문제 생성 완료');

    return NextResponse.json(result);
  } catch (error) {
    logger.error('문제 생성 중 오류 발생', error);
    const message = error instanceof Error ? error.message : '알 수 없는 오류';
    return NextResponse.json(
      { error: `문제 생성에 실패했습니다: ${message}` },
      { status: 500 }
    );
  }
}
