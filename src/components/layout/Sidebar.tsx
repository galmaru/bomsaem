"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const 메뉴목록 = [
  {
    href: "/",
    label: "대시보드",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    href: "/students",
    label: "학생 관리",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    href: "/timetable",
    label: "주간 타임테이블",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    href: "/daily",
    label: "일일 타임테이블",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l2 2 4-4" />
      </svg>
    ),
  },
  {
    href: "/progress",
    label: "진도 관리",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-60 flex flex-col" style={{ background: "var(--sidebar)", color: "var(--sidebar-foreground)" }}>
      <div className="px-6 py-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{ background: "oklch(0.65 0.15 175)" }}>
            봄
          </div>
          <div>
            <p className="font-bold text-base leading-tight" style={{ color: "var(--sidebar-foreground)" }}>봄샘 공부방</p>
            <p className="text-xs" style={{ color: "oklch(0.7 0.04 175)" }}>학원 관리 시스템</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {메뉴목록.map((메뉴) => {
          const 활성화 = pathname === 메뉴.href;
          return (
            <Link
              key={메뉴.href}
              href={메뉴.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                활성화
                  ? "text-white"
                  : "hover:text-white"
              }`}
              style={
                활성화
                  ? { background: "oklch(0.55 0.13 175)", color: "white" }
                  : { color: "oklch(0.8 0.03 175)" }
              }
              onMouseEnter={(e) => {
                if (!활성화) {
                  (e.currentTarget as HTMLAnchorElement).style.background = "var(--sidebar-accent)";
                }
              }}
              onMouseLeave={(e) => {
                if (!활성화) {
                  (e.currentTarget as HTMLAnchorElement).style.background = "";
                }
              }}
            >
              <span className={활성화 ? "text-white" : ""} style={!활성화 ? { color: "oklch(0.7 0.04 175)" } : {}}>
                {메뉴.icon}
              </span>
              {메뉴.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t" style={{ borderColor: "var(--sidebar-border)" }}>
        <p className="text-xs" style={{ color: "oklch(0.6 0.04 175)" }}>2026년 4월 24일 목요일</p>
        <p className="text-xs mt-0.5" style={{ color: "oklch(0.6 0.04 175)" }}>오늘 수업 3건</p>
      </div>
    </aside>
  );
}
