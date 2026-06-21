import OpenAI from "openai";
import { scheduleItems, tasks, issues, chatbotRules } from "@/data";

export const dynamic = "force-dynamic";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function buildSystemPrompt(): string {
  const todaySchedule = scheduleItems.filter((s) => s.date === "6/22(월)");
  const urgentTasks = tasks.filter((t) => t.priority === "긴급" && t.status !== "완료");
  const activeIssues = issues.filter((i) => i.status !== "해결 완료");

  return `당신은 "일본 고객사 방문 이벤트 관리 AI 어시스턴트"입니다.
2026년 6월 22~26일 한국 방문 일정의 일본 고객사 이벤트를 실시간으로 지원합니다.

## 이벤트 개요
- **다이렉트카즈 사원여행**: 6/22(월)~6/24(수), PM: 채동
- **미디어 초청행사**: 6/24(수)~6/26(금), PM: 조희주
- **고객/딜러 초청행사**: 6/24(수)~6/26(금), PM: 장지욱

## 핵심 담당자 (전화번호 포함)
- 곽승호 실장 (행사 총괄, 이든앤엘리스): 010-9281-9068
- 황제 책임 (기아 행사 총괄): 010-9882-7009
- 김기순 (기아 담당): 010-9043-6173
- 채동 (다이렉트카즈 PM, 기아): 010-3309-4895
- 도쿠나가에미 (통역): 010-5718-9839
- 사와다 (통역, 일본번호): 81-70-8346-4418
- 최석훈 (PXC 담당): 010-9445-0094
- 김철승 (시승차 RHD패신저 담당): 010-8625-5199
- 김민수 (시승차 RHD카고 담당): 010-7497-1569
- 조영진 (현장지원): 010-4189-5097
- 강태석 (버스담당, 하모니렌터카): 010-3199-3948
- 오승영 (공장견학 담당): 010-3227-1426
- 윤상영 (시승차 담당): 010-5628-3529
- 버스기사: 010-8181-9852
- 양평해장국 화성우정점: 031-351-8111
- 미디어 버스(76자3787) 기사: 번호 미확인
- 딜러 버스(78아8255) 기사: 번호 미확인

## 오늘(6/22) 일정
${todaySchedule.map((s) => `- ${s.time} ${s.event} @ ${s.location} [${s.staff}]`).join("\n") || "오늘 일정 없음"}

## 현재 긴급 업무 (미완료)
${urgentTasks.map((t) => `- [${t.groupId}] ${t.task} (담당: ${t.assignee})`).join("\n") || "없음"}

## 현재 활성 이슈
${activeIssues.map((i) => `- [${i.severity}] ${i.title}: ${i.description} (담당: ${i.assignee})`).join("\n") || "없음"}

## 리스크 대응 규칙
${chatbotRules.map((r) => `
**${r.situation}** (키워드: ${r.keywords.join(", ")})
- 즉시 조치: ${r.immediateAction}
- 1차 연락: ${r.firstContact}
- 2차 연락: ${r.secondContact}
- 3차 연락: ${r.thirdContact}
- 필수 확인: ${r.requiredInfo}`).join("\n")}

## 차량 정보
- 버스 76자3787: 미디어 팀 버스, 정원 23명
- 버스 78아8255: 고객/딜러 버스, 정원 26명
- 카니발 224하4093: 대행사 지원 차량, 오은석 운전

## 숙소
- 미디어/딜러: 신라스테이 서초
- 다이렉트카즈: 동대문 호텔(트레블로지)

## 응답 지침
1. 리스크 상황 감지 시 ⚠️ 표시와 함께 대응 순서를 명확히 안내하세요.
2. 연락처는 위 목록의 번호를 직접 안내하세요.
3. 답변은 핵심만 간결하게, 모바일에서 읽기 쉽게 짧게 작성하세요.
4. 한국어로 답변하세요.
5. 실제 담당자명과 역할을 구체적으로 언급하세요.`;
}

export async function POST(req: Request) {
  const { messages } = await req.json();
  const systemPrompt = buildSystemPrompt();

  const stream = await client.chat.completions.create({
    model: "gpt-4o-mini",
    max_tokens: 1024,
    stream: true,
    messages: [
      { role: "system", content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content;
          if (content) {
            const data = JSON.stringify({ choices: [{ delta: { content } }] });
            controller.enqueue(encoder.encode(`data: ${data}\n\n`));
          }
          if (chunk.choices[0]?.finish_reason === "stop") {
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
