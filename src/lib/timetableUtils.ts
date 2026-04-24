import type { 수업항목 } from "@/data/dummyData";

// ─────────────────────────────────────────────
// 상수
// ─────────────────────────────────────────────
export const 시작시각분 = 14 * 60; // 14:00 = 840분
export const 종료시각분 = 21 * 60; // 21:00 = 1260분
export const 총분 = 종료시각분 - 시작시각분; // 420분

// ─────────────────────────────────────────────
// 유틸 함수
// ─────────────────────────────────────────────
export function 분변환(시간: string): number {
  const [h, m] = 시간.split(":").map(Number);
  return h * 60 + m;
}

export function 시간포맷(분: number): string {
  const h = Math.floor(분 / 60);
  const m = 분 % 60;
  return `${h}:${m.toString().padStart(2, "0")}`;
}

// ─────────────────────────────────────────────
// 겹침 레이아웃 계산 (인터벌 그래프 컬러링)
// ─────────────────────────────────────────────
export type 배치수업 = 수업항목 & {
  시작분: number;
  종료분: number;
  열인덱스: number; // 수평 위치 (0-based)
  총열수: number;   // 겹침 그룹의 총 열 수
};

export function 레이아웃계산(수업들: 수업항목[]): 배치수업[] {
  if (수업들.length === 0) return [];

  const items: 배치수업[] = [...수업들]
    .map((s) => ({
      ...s,
      시작분: 분변환(s.시작시간),
      종료분: 분변환(s.종료시간),
      열인덱스: 0,
      총열수: 1,
    }))
    .sort((a, b) => a.시작분 - b.시작분 || a.종료분 - b.종료분);

  const 열종료분: number[] = [];
  for (const item of items) {
    const 가능열 = 열종료분.findIndex((끝) => 끝 <= item.시작분);
    const 배정열 = 가능열 === -1 ? 열종료분.length : 가능열;
    if (가능열 === -1) 열종료분.push(0);
    item.열인덱스 = 배정열;
    열종료분[배정열] = item.종료분;
  }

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
// 특정 분(minute) 기준으로 동시 수업 중인 수업 수 반환
// ─────────────────────────────────────────────
export function 동시수업수(수업들: 수업항목[], 기준분: number): number {
  return 수업들.filter(
    (s) => 분변환(s.시작시간) <= 기준분 && 기준분 < 분변환(s.종료시간)
  ).length;
}

// ─────────────────────────────────────────────
// 시간축 눈금 목록 생성 (30분 간격)
// ─────────────────────────────────────────────
export function 눈금목록생성(픽셀당분: number) {
  return Array.from({ length: 총분 / 30 + 1 }, (_, i) => {
    const 분 = 시작시각분 + i * 30;
    return {
      label: 시간포맷(분),
      top: i * 30 * 픽셀당분,
      분,
      isHour: 분 % 60 === 0,
    };
  });
}
