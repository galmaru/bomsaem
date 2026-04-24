import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 학생목록, 오늘수업목록, 최근진도업데이트 } from "@/data/dummyData";

export default function 대시보드페이지() {
  const 이번주수업횟수 = 학생목록.reduce((acc, 학생) => acc + 학생.수업요일.length, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">대시보드</h1>
        <p className="text-gray-500 mt-1 text-sm">2026년 4월 24일 목요일 — 오늘의 학원 현황</p>
      </div>

      {/* 요약 카드 */}
      <div className="grid grid-cols-3 gap-5">
        <Card className="border-0 shadow-sm" style={{ background: "oklch(0.96 0.04 175)" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "oklch(0.4 0.08 175)" }}>전체 학생 수</p>
                <p className="text-3xl font-bold mt-1" style={{ color: "oklch(0.3 0.08 175)" }}>{학생목록.length}명</p>
              </div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "oklch(0.55 0.13 175)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>
            <p className="text-xs mt-3" style={{ color: "oklch(0.5 0.07 175)" }}>초등 1명 · 중학 3명 · 고등 1명</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm" style={{ background: "oklch(0.95 0.04 220)" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "oklch(0.35 0.1 220)" }}>이번 주 수업 횟수</p>
                <p className="text-3xl font-bold mt-1" style={{ color: "oklch(0.25 0.1 220)" }}>{이번주수업횟수}회</p>
              </div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "oklch(0.55 0.12 220)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <p className="text-xs mt-3" style={{ color: "oklch(0.45 0.09 220)" }}>월~토 정규 수업 기준</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm" style={{ background: "oklch(0.96 0.04 280)" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "oklch(0.35 0.1 280)" }}>오늘 수업</p>
                <p className="text-3xl font-bold mt-1" style={{ color: "oklch(0.25 0.1 280)" }}>{오늘수업목록.length}건</p>
              </div>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "oklch(0.55 0.12 280)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-xs mt-3" style={{ color: "oklch(0.45 0.09 280)" }}>15시 · 16시 · 18시</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* 오늘의 수업 일정 */}
        <Card className="border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: "oklch(0.55 0.13 175)" }}></span>
              오늘의 수업 일정
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {오늘수업목록.map((수업, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-lg border ${수업.색상}`}
              >
                <div className="text-sm font-bold w-12 shrink-0">{수업.시간}</div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{수업.학생이름}</p>
                  <p className="text-xs opacity-70">{수업.교재}</p>
                </div>
                <Badge variant="outline" className="text-xs border-current">
                  {수업.과목}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 최근 진도 업데이트 */}
        <Card className="border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: "oklch(0.55 0.12 220)" }}></span>
              최근 진도 업데이트
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {최근진도업데이트.map((항목, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold text-sm ${항목.색상}`}>{항목.학생이름}</span>
                    <span className="text-gray-400 text-xs">{항목.날짜}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{항목.교재}</p>
                </div>
                <span className="text-sm font-medium text-gray-600">{항목.업데이트}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* 학생 현황 요약 */}
      <Card className="border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-gray-700 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: "oklch(0.55 0.12 280)" }}></span>
            학생 현황 요약
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-3">
            {학생목록.map((학생) => (
              <div key={학생.id} className={`p-4 rounded-xl border ${학생.색상}`}>
                <p className="font-bold text-sm">{학생.이름}</p>
                <p className="text-xs opacity-70 mt-1">{학생.학년} · {학생.학교}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {학생.수업요일.map((요일) => (
                    <span key={요일} className="text-xs px-1.5 py-0.5 rounded bg-white/60 font-medium">{요일}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
