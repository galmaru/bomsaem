"use client";

import { Card } from "@/components/ui/card";
import { 타임테이블데이터, 요일목록 } from "@/data/dummyData";
import type { 수업항목 } from "@/data/dummyData";

// ─────────────────────────────────────────────
// 상수
// ─────────────────────────────────────────────
const 시작시각분 = 14 * 60; // 14:00 = 840분
const 종료시각분 = 21 * 60; // 21:00 = 1260분
const 총분 = 종료시각분 - 시작시각분; // 420분
const 픽셀당분 = 2.5; // 1분 = 2.5px → 1시간 = 150px
const 총높이 = 총분 * 픽셀당분; // 1050px
const 오늘요일 = "목";

// ─────────────────────────────────────────────
// 유틸
// ─────────────────────────────────────────────
function 분변환(시간: string): number {
  const [h, m] = 시간.split(":").map(Number);
  return h * 60 + m;
}

function 시간포맷(분: number): string {
  const h = Math.floor(분 / 60);
  const m = 분 % 60;
  return `${h}:${m.toString().padStart(2, "0")}`;
}

// ─────────────────────────────────────────────
// 겹침 레이아웃 계산 (인터벌 그래프 컬러링)
// ─────────────────────────────────────────────
type 배치수업 = 수업항목 & {
  시작분: number;
  종료분: number;
  열인덱스: number; // 수평 위치 (0-based)
  총열수: number;   // 겹침 그룹의 총 열 수
};

function 레이아웃계산(수업들: 수업항목[]): 배치수업[] {
  if (수업들.length === 0) return [];

  // 시작 시간 기준 정렬
  const items: 배치수업[] = [...수업들]
    .map((s) => ({
      ...s,
      시작분: 분변환(s.시작시간),
      종료분: 분변환(s.종료시간),
      열인덱스: 0,
      총열수: 1,
    }))
    .sort((a, b) => a.시작분 - b.시작분 || a.종료분 - b.종료분);

  // 그리디 열 배정: 끝난 열이 있으면 재사용, 없으면 새 열 추가
  const 열종료분: number[] = [];
  for (const item of items) {
    const 가능열 = 열종료분.findIndex((끝) => 끝 <= item.시작분);
    const 배정열 = 가능열 === -1 ? 열종료분.length : 가능열;
    if (가능열 === -1) 열종료분.push(0);
    item.열인덱스 = 배정열;
    열종료분[배정열] = item.종료분;
  }

  // Union-Find: 서로 겹치는 수업을 같은 그룹으로 묶기
  const n = items.length;
  const 부모 = Array.from({ length: n }, (_, i) => i);
  const find = (i: number): number =>
    부모[i] === i ? i : (부모[i] = find(부모[i]));
  const union = (i: number, j: number) => (부모[find(i)] = find(j));

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (items[i].시작분 < items[j].종료분 && items[j].시작분 < items[i].종료분) {
        union(i, j);
      }
    }
  }

  // 각 연결 컴포넌트에서 최대 열 인덱스 → 총열수 결정
  const 컴포넌트최대열 = new Map<number, number>();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    컴포넌트최대열.set(r, Math.max(컴포넌트최대열.get(r) ?? 0, items[i].열인덱스));
  }
  for (let i = 0; i < n; i++) {
    items[i].총열수 = (컴포넌트최대열.get(find(i)) ?? 0) + 1;
  }

  return items;
}

// ─────────────────────────────────────────────
// 시간축 눈금 (30분 간격)
// ─────────────────────────────────────────────
const 눈금목록 = Array.from({ length: 총분 / 30 + 1 }, (_, i) => {
  const 분 = 시작시각분 + i * 30;
  return {
    label: 시간포맷(분),
    top: i * 30 * 픽셀당분,
    isHour: 분 % 60 === 0,
  };
});

// ─────────────────────────────────────────────
// 컴포넌트
// ─────────────────────────────────────────────
export default function 타임테이블페이지() {
  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">주간 타임테이블</h1>
          <p className="text-gray-500 mt-1 text-sm">
            수업 시간은 10분 단위 · 최대 10명 동시 수업 지원
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-500">동시 인원</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">1~3명</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-semibold">4~6명</span>
          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-semibold">7명~</span>
        </div>
      </div>

      <Card className="border shadow-sm overflow-hidden">
        {/* 요일 헤더 (상단 고정) */}
        <div className="flex border-b bg-white z-20 sticky top-0">
          {/* 시간축 빈 자리 */}
          <div className="w-14 shrink-0 border-r bg-gray-50" />

          {요일목록.map((요일) => {
            const isToday = 요일 === 오늘요일;
            const 수업수 = 타임테이블데이터[요일].length;
            const 피크 = Math.max(
              0,
              ...눈금목록.map(({ top }) => {
                const 기준분 = 시작시각분 + top / 픽셀당분;
                return 타임테이블데이터[요일].filter(
                  (s) => 분변환(s.시작시간) <= 기준분 && 기준분 < 분변환(s.종료시간)
                ).length;
              })
            );
            const 피크색상 =
              피크 >= 7 ? "text-rose-600" : 피크 >= 4 ? "text-amber-600" : "text-emerald-600";

            return (
              <div
                key={요일}
                className={`flex-1 min-w-[150px] px-3 py-2.5 text-center border-r last:border-r-0 ${
                  isToday ? "text-white" : "text-gray-600"
                }`}
                style={
                  isToday
                    ? { background: "oklch(0.55 0.13 175)" }
                    : { background: "#f9fafb" }
                }
              >
                <div className="text-sm font-bold">
                  {요일}요일
                  {isToday && <span className="ml-1 text-xs font-normal opacity-75">오늘</span>}
                </div>
                <div
                  className={`text-xs mt-0.5 flex items-center justify-center gap-1.5 ${
                    isToday ? "opacity-70" : "text-gray-400"
                  }`}
                >
                  <span>{수업수}회</span>
                  {피크 > 0 && (
                    <span className={`font-semibold ${isToday ? "opacity-90" : 피크색상}`}>
                      피크 {피크}명
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 스크롤 가능한 타임 그리드 */}
        <div className="overflow-y-auto" style={{ maxHeight: 620 }}>
          <div className="flex" style={{ height: 총높이 }}>

            {/* 시간축 */}
            <div className="w-14 shrink-0 border-r relative bg-gray-50/60" style={{ height: 총높이 }}>
              {눈금목록.map(({ label, top, isHour }) =>
                isHour ? (
                  <div
                    key={label}
                    className="absolute right-2 flex items-center"
                    style={{ top: top - 8, height: 16 }}
                  >
                    <span className="text-[11px] text-gray-400 font-medium leading-none">
                      {label}
                    </span>
                  </div>
                ) : null
              )}
            </div>

            {/* 요일별 컬럼 */}
            {요일목록.map((요일) => {
              const isToday = 요일 === 오늘요일;
              const 배치목록 = 레이아웃계산(타임테이블데이터[요일]);

              return (
                <div
                  key={요일}
                  className={`flex-1 min-w-[150px] relative border-r last:border-r-0 ${
                    isToday ? "bg-teal-50/20" : "bg-white"
                  }`}
                  style={{ height: 총높이 }}
                >
                  {/* 배경 그리드 선 */}
                  {눈금목록.map(({ label, top, isHour }) => (
                    <div
                      key={label}
                      className={`absolute left-0 right-0 pointer-events-none ${
                        isHour
                          ? "border-t border-gray-200"
                          : "border-t border-dashed border-gray-100"
                      }`}
                      style={{ top }}
                    />
                  ))}

                  {/* 수업 블록 */}
                  {배치목록.map((수업) => {
                    const top = (수업.시작분 - 시작시각분) * 픽셀당분;
                    const height = (수업.종료분 - 수업.시작분) * 픽셀당분;
                    const duration = 수업.종료분 - 수업.시작분;

                    // 가로 위치: 겹치는 수업끼리 균등 분할
                    const GAP = 2; // px
                    const 전체폭_pct = 100 / 수업.총열수;
                    const left = `calc(${수업.열인덱스 * 전체폭_pct}% + ${GAP}px)`;
                    const width = `calc(${전체폭_pct}% - ${GAP * 2}px)`;

                    return (
                      <div
                        key={`${수업.학생id}-${수업.시작시간}`}
                        className={`absolute rounded border cursor-pointer hover:opacity-80 hover:z-10 transition-opacity overflow-hidden ${수업.색상}`}
                        style={{
                          top: top + 1,
                          height: height - 2,
                          left,
                          width,
                          padding: "2px 5px",
                        }}
                        title={`${수업.학생이름} · ${수업.과목} · ${수업.시작시간}~${수업.종료시간} (${duration}분)`}
                      >
                        <p className="font-bold text-[11px] leading-tight truncate">
                          {수업.학생이름}
                        </p>
                        {height > 28 && (
                          <p className="text-[10px] opacity-60 leading-tight truncate">
                            {수업.과목}
                          </p>
                        )}
                        {height > 44 && (
                          <p className="text-[10px] opacity-50 leading-tight">
                            {수업.시작시간}–{수업.종료시간}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
