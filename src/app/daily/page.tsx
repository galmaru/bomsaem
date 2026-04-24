"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 타임테이블데이터, 요일목록, 학생목록 } from "@/data/dummyData";
import type { 수업항목 } from "@/data/dummyData";
import {
  시작시각분,
  총분,
  분변환,
  시간포맷,
  레이아웃계산,
  눈금목록생성,
} from "@/lib/timetableUtils";

const 픽셀당분 = 3;
const 총높이 = 총분 * 픽셀당분;
const 오늘요일 = "목";
const 눈금목록 = 눈금목록생성(픽셀당분);

type 요일키 = "월" | "화" | "수" | "목" | "금" | "토";

// 5명 이상 겹치는 시간 구간 계산
function 피크구간계산(수업들: 수업항목[]): Array<{ start: number; end: number }> {
  if (수업들.length === 0) return [];

  const 이벤트: Array<{ 분: number; 타입: 1 | -1 }> = [];
  for (const s of 수업들) {
    이벤트.push({ 분: 분변환(s.시작시간), 타입: 1 });
    이벤트.push({ 분: 분변환(s.종료시간), 타입: -1 });
  }
  이벤트.sort((a, b) => a.분 - b.분 || a.타입 - b.타입);

  const 구간들: Array<{ start: number; end: number }> = [];
  let 현재수 = 0;
  let 피크시작 = -1;

  for (const ev of 이벤트) {
    const prev수 = 현재수;
    현재수 += ev.타입;
    if (prev수 < 5 && 현재수 >= 5) {
      피크시작 = ev.분;
    } else if (prev수 >= 5 && 현재수 < 5 && 피크시작 !== -1) {
      구간들.push({ start: 피크시작, end: ev.분 });
      피크시작 = -1;
    }
  }
  if (피크시작 !== -1) {
    구간들.push({ start: 피크시작, end: 시작시각분 + 총분 });
  }
  return 구간들;
}

// 피크 인원 계산
function 최대동시인원(수업들: 수업항목[]): number {
  if (수업들.length === 0) return 0;
  return Math.max(
    0,
    ...눈금목록.map(({ 분 }) =>
      수업들.filter((s) => 분변환(s.시작시간) <= 분 && 분 < 분변환(s.종료시간)).length
    )
  );
}

export default function 일일타임테이블페이지() {
  const [선택요일, 선택요일변경] = useState<요일키>(오늘요일);

  const 수업목록 = 타임테이블데이터[선택요일];
  const 배치목록 = useMemo(() => 레이아웃계산(수업목록), [수업목록]);
  const 피크구간 = useMemo(() => 피크구간계산(수업목록), [수업목록]);
  const 피크인원 = useMemo(() => 최대동시인원(수업목록), [수업목록]);

  // 학생 조인: 수업항목 + 학년 정보
  const 요약목록 = useMemo(() => {
    return [...수업목록]
      .sort((a, b) => 분변환(a.시작시간) - 분변환(b.시작시간))
      .map((수업) => {
        const 학생 = 학생목록.find((s) => s.id === 수업.학생id);
        return { ...수업, 학년: 학생?.학년 ?? "-" };
      });
  }, [수업목록]);

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">일일 타임테이블</h1>
        <p className="text-gray-500 mt-1 text-sm">
          요일을 선택해 해당 날의 수업 현황을 확인합니다
        </p>
      </div>

      {/* 요일 탭 */}
      <div className="flex gap-1.5 flex-wrap">
        {요일목록.map((요일) => {
          const 활성화 = 요일 === 선택요일;
          const isToday = 요일 === 오늘요일;
          return (
            <button
              key={요일}
              onClick={() => 선택요일변경(요일)}
              className={`
                relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium
                border transition-colors
                ${활성화
                  ? "border-teal-400 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-teal-300 hover:bg-teal-50"
                }
              `}
              style={활성화 ? { background: "oklch(0.55 0.13 175)" } : {}}
            >
              {isToday && (
                <span className={`w-1.5 h-1.5 rounded-full ${활성화 ? "bg-green-300" : "bg-green-500"}`} />
              )}
              {요일}요일
              {isToday && (
                <Badge
                  className={`text-[10px] px-1.5 py-0 h-4 ${
                    활성화
                      ? "bg-green-300 text-green-900 border-0"
                      : "bg-green-100 text-green-700 border-green-200"
                  }`}
                >
                  오늘
                </Badge>
              )}
            </button>
          );
        })}
      </div>

      {/* 메인 영역: 타임 그리드 + 요약 패널 */}
      <div className="flex gap-4 items-start">

        {/* 타임 그리드 (좌측, ~70%) */}
        <Card className="flex-[7] border shadow-sm overflow-hidden min-w-0">
          <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              {선택요일}요일 수업 현황
            </span>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded bg-amber-100 border border-amber-300" />
                5명 이상 동시 수업
              </span>
            </div>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: 680 }}>
            <div className="flex" style={{ height: 총높이 }}>

              {/* 시간축 */}
              <div className="w-16 shrink-0 border-r relative bg-gray-50/60" style={{ height: 총높이 }}>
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

              {/* 수업 영역 */}
              <div className="flex-1 relative" style={{ height: 총높이 }}>

                {/* 피크 하이라이트 (5명 이상) */}
                {피크구간.map(({ start, end }, idx) => {
                  const top = (start - 시작시각분) * 픽셀당분;
                  const height = (end - start) * 픽셀당분;
                  return (
                    <div
                      key={idx}
                      className="absolute left-0 right-0 pointer-events-none z-0"
                      style={{
                        top,
                        height,
                        background: "oklch(0.97 0.04 30 / 0.6)",
                        borderTop: "1px dashed oklch(0.85 0.12 50)",
                        borderBottom: "1px dashed oklch(0.85 0.12 50)",
                      }}
                    />
                  );
                })}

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

                  const GAP = 3;
                  const 전체폭_pct = 100 / 수업.총열수;
                  const left = `calc(${수업.열인덱스 * 전체폭_pct}% + ${GAP}px)`;
                  const width = `calc(${전체폭_pct}% - ${GAP * 2}px)`;

                  return (
                    <div
                      key={`${수업.학생id}-${수업.시작시간}`}
                      className={`absolute rounded border cursor-pointer hover:opacity-80 hover:z-20 transition-opacity overflow-hidden z-10 ${수업.색상}`}
                      style={{
                        top: top + 1,
                        height: height - 2,
                        left,
                        width,
                        padding: "3px 6px",
                      }}
                      title={`${수업.학생이름} · ${수업.과목} · ${수업.시작시간}~${수업.종료시간} (${duration}분)`}
                    >
                      <p className="font-bold text-[12px] leading-tight truncate">
                        {수업.학생이름}
                      </p>
                      {height > 35 && (
                        <p className="text-[11px] opacity-70 leading-tight truncate">
                          {수업.과목}
                        </p>
                      )}
                      {height > 50 && (
                        <p className="text-[10px] opacity-55 leading-tight">
                          {수업.시작시간}–{수업.종료시간}
                        </p>
                      )}
                      {height > 65 && (
                        <p className="text-[10px] opacity-50 leading-tight">
                          {duration}분
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Card>

        {/* 요약 패널 (우측, ~30%) */}
        <div className="flex-[3] space-y-3 min-w-[220px]">

          {/* 통계 카드 */}
          <Card className="border shadow-sm p-4 space-y-3">
            <h2 className="text-sm font-semibold text-gray-700">
              {선택요일}요일 요약
              {선택요일 === 오늘요일 && (
                <Badge className="ml-2 bg-green-100 text-green-700 border-green-200 text-[10px]">
                  오늘
                </Badge>
              )}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-teal-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-teal-700">{수업목록.length}</p>
                <p className="text-xs text-teal-600 mt-0.5">총 수업 수</p>
              </div>
              <div
                className={`rounded-lg p-3 text-center ${
                  피크인원 >= 5 ? "bg-amber-50" : "bg-gray-50"
                }`}
              >
                <p className={`text-2xl font-bold ${피크인원 >= 5 ? "text-amber-600" : "text-gray-600"}`}>
                  {피크인원}
                </p>
                <p className={`text-xs mt-0.5 ${피크인원 >= 5 ? "text-amber-500" : "text-gray-500"}`}>
                  최대 동시 인원
                </p>
              </div>
            </div>
            {피크인원 >= 5 && (
              <p className="text-[11px] text-amber-600 bg-amber-50 rounded px-2 py-1.5">
                5명 이상 동시 수업 구간이 있습니다
              </p>
            )}
          </Card>

          {/* 학생별 수업 목록 */}
          <Card className="border shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b bg-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">수업 목록</h2>
            </div>
            <div className="divide-y divide-gray-100 max-h-[480px] overflow-y-auto">
              {요약목록.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">수업 없음</p>
              ) : (
                요약목록.map((수업) => (
                  <div
                    key={`${수업.학생id}-${수업.시작시간}`}
                    className="px-4 py-3 flex items-start gap-3"
                  >
                    <div
                      className={`w-1.5 self-stretch rounded-full mt-0.5 ${수업.색상.split(" ")[0].replace("bg-", "bg-")}`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-semibold text-gray-800">
                          {수업.학생이름}
                        </span>
                        <Badge className="text-[10px] px-1.5 py-0 h-4 bg-gray-100 text-gray-600 border-gray-200">
                          {수업.학년}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {수업.시작시간} – {수업.종료시간}
                        <span className="ml-1.5 text-gray-400">
                          ({분변환(수업.종료시간) - 분변환(수업.시작시간)}분)
                        </span>
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5">{수업.과목}</p>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0 mt-0.5">
                      {시간포맷(분변환(수업.시작시간))}
                    </span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
