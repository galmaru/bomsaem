"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 학생목록 } from "@/data/dummyData";
import type { 학생 } from "@/types";

const 과목색상: Record<string, string> = {
  수학: "bg-teal-50 text-teal-700 border-teal-200",
  영어: "bg-blue-50 text-blue-700 border-blue-200",
  국어: "bg-purple-50 text-purple-700 border-purple-200",
};

function 학생추가모달() {
  return (
    <Dialog>
      <DialogTrigger
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
        style={{ background: "oklch(0.55 0.13 175)" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        학생 추가
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-gray-800">새 학생 등록</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">이름 *</label>
              <input className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="홍길동" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">학년 *</label>
              <select className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400">
                <option value="">선택</option>
                {["초1","초2","초3","초4","초5","초6","중1","중2","중3","고1","고2","고3"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">학교</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="서울중학교" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">수업 요일</label>
            <div className="flex gap-2 flex-wrap">
              {["월","화","수","목","금","토"].map((요일) => (
                <label key={요일} className="flex items-center gap-1 text-sm cursor-pointer">
                  <input type="checkbox" className="accent-teal-500" />
                  {요일}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">부모 연락처</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="010-0000-0000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">학생 메모</label>
            <textarea className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" rows={3} placeholder="학생 성향, 특이사항 등을 입력하세요." />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <DialogClose className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors">
              취소
            </DialogClose>
            <button
              className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-white cursor-pointer"
              style={{ background: "oklch(0.55 0.13 175)" }}
            >
              등록하기
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function 학생상세패널({ 학생 }: { 학생: 학생 }) {
  return (
    <div className="space-y-5">
      <div className={`p-4 rounded-xl border ${학생.색상}`}>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">{학생.이름}</h3>
            <p className="text-sm opacity-70 mt-0.5">{학생.학년} · {학생.학교}</p>
          </div>
          <div className="text-right text-xs opacity-60">
            <p>등록일</p>
            <p className="font-medium">{학생.등록일}</p>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5 flex-wrap">
          {학생.수업요일.map((요일) => (
            <span key={요일} className="text-xs px-2 py-0.5 rounded bg-white/60 font-semibold">{요일}요일</span>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-600 mb-2">학생 메모</h4>
        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg leading-relaxed border border-gray-100">{학생.성향메모}</p>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-600 mb-2">부모 연락처</h4>
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-700">{학생.부모이름}</span>
          <span className="text-sm font-medium text-gray-800">{학생.부모연락처}</span>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-600 mb-2">담당 교재</h4>
        <div className="space-y-3">
          {학생.교재목록.map((교재) => {
            const 진도율 = Math.round((교재.현재페이지 / 교재.전체페이지) * 100);
            return (
              <div key={교재.id} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{교재.이름}</p>
                    <p className="text-xs text-gray-400 mt-0.5">최근 수업: {교재.최근수업일}</p>
                  </div>
                  <Badge variant="outline" className={`text-xs ${과목색상[교재.과목]}`}>
                    {교재.과목}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Progress value={진도율} className="flex-1 h-2" />
                  <span className="text-xs font-bold text-gray-600 w-8 text-right">{진도율}%</span>
                </div>
                <p className="text-xs text-gray-500">{교재.현재페이지}p / {교재.전체페이지}p</p>
                {교재.메모 && (
                  <p className="text-xs text-gray-500 mt-1.5 italic">"{교재.메모}"</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function 학생관리페이지() {
  const [선택학생, set선택학생] = useState<학생 | null>(학생목록[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">학생 관리</h1>
          <p className="text-gray-500 mt-1 text-sm">총 {학생목록.length}명의 학생이 등록되어 있습니다.</p>
        </div>
        <학생추가모달 />
      </div>

      <div className="flex gap-6">
        {/* 학생 목록 테이블 */}
        <div className="flex-1 min-w-0">
          <Card className="border shadow-sm">
            <CardContent className="p-0">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">이름</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">학년</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">학교</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">수업 요일</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">교재</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">등록일</th>
                  </tr>
                </thead>
                <tbody>
                  {학생목록.map((학생) => (
                    <tr
                      key={학생.id}
                      className={`border-b cursor-pointer transition-colors hover:bg-gray-50 ${선택학생?.id === 학생.id ? "bg-teal-50/60" : ""}`}
                      onClick={() => set선택학생(학생)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${학생.색상}`}>
                            {학생.이름[0]}
                          </div>
                          <span className="font-semibold text-sm text-gray-800">{학생.이름}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="text-xs">{학생.학년}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600">{학생.학교}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {학생.수업요일.map((요일) => (
                            <span key={요일} className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">{요일}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {학생.교재목록.map((교재) => (
                            <span key={교재.id} className={`text-xs px-1.5 py-0.5 rounded border ${과목색상[교재.과목]}`}>
                              {교재.과목}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">{학생.등록일}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* 상세 패널 */}
        <div className="w-80 shrink-0">
          <Card className="border shadow-sm sticky top-0">
            <CardHeader className="pb-3 border-b">
              <CardTitle className="text-sm font-semibold text-gray-600">
                {선택학생 ? `${선택학생.이름} 학생 상세 정보` : "학생을 선택하세요"}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 max-h-[calc(100vh-220px)] overflow-y-auto">
              {선택학생 ? (
                <학생상세패널 학생={선택학생} />
              ) : (
                <p className="text-sm text-gray-400 text-center py-8">좌측 목록에서 학생을 클릭하면 상세 정보를 확인할 수 있습니다.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
