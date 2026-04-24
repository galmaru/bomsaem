"use client";

import { Card } from "@/components/ui/card";
import { 타임테이블데이터, 요일목록 } from "@/data/dummyData";
import {
  시작시각분,
  총분,
  분변환,
  레이아웃계산,
  눈금목록생성,
} from "@/lib/timetableUtils";

const 픽셀당분 = 2.5;
const 총높이 = 총분 * 픽셀당분;
const 오늘요일 = "목";

const 눈금목록 = 눈금목록생성(픽셀당분);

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
              ...눈금목록.map(({ 분 }) => {
                return 타임테이블데이터[요일].filter(
                  (s) => 분변환(s.시작시간) <= 분 && 분 < 분변환(s.종료시간)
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

                    const GAP = 2;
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
