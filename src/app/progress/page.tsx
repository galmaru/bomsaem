"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 학생목록 } from "@/data/dummyData";
import type { 학생 } from "@/types";

const 과목색상: Record<string, string> = {
  수학: "bg-teal-50 text-teal-700 border-teal-200",
  영어: "bg-blue-50 text-blue-700 border-blue-200",
  국어: "bg-purple-50 text-purple-700 border-purple-200",
};

const 진도바색상: Record<string, string> = {
  수학: "[&>*]:bg-teal-500",
  영어: "[&>*]:bg-blue-500",
  국어: "[&>*]:bg-purple-500",
};

function 진도상세뷰({ 학생 }: { 학생: 학생 }) {
  return (
    <div className="space-y-5">
      <div className={`p-5 rounded-xl border ${학생.색상}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{학생.이름}</h2>
            <p className="text-sm opacity-70 mt-0.5">{학생.학년} · {학생.학교}</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-60">수업 요일</p>
            <div className="flex gap-1 mt-1 justify-end">
              {학생.수업요일.map((요일) => (
                <span key={요일} className="text-xs px-2 py-0.5 rounded bg-white/60 font-semibold">{요일}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-3">교재별 진도 현황</h3>
        <div className="space-y-4">
          {학생.교재목록.map((교재) => {
            const 진도율 = Math.round((교재.현재페이지 / 교재.전체페이지) * 100);
            const 남은페이지 = 교재.전체페이지 - 교재.현재페이지;
            return (
              <Card key={교재.id} className="border shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-bold text-gray-800">{교재.이름}</p>
                      <p className="text-xs text-gray-400 mt-0.5">최근 수업일: {교재.최근수업일}</p>
                    </div>
                    <Badge variant="outline" className={`text-xs ${과목색상[교재.과목]}`}>
                      {교재.과목}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        <span className="font-bold text-gray-800 text-base">{교재.현재페이지}</span>p
                        <span className="text-gray-400 mx-1">/</span>
                        {교재.전체페이지}p
                      </span>
                      <span className={`font-bold text-lg ${진도율 >= 80 ? "text-teal-600" : 진도율 >= 50 ? "text-blue-600" : "text-orange-500"}`}>
                        {진도율}%
                      </span>
                    </div>
                    <Progress value={진도율} className={`h-3 ${진도바색상[교재.과목] ?? ""}`} />
                    <p className="text-xs text-gray-400">남은 분량: {남은페이지}p</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-start gap-2">
                      <span className="text-xs text-gray-400 shrink-0 mt-0.5">메모</span>
                      <p className="text-sm text-gray-600 leading-relaxed">{교재.메모 || "메모 없음"}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Card className="border border-gray-200 shadow-sm">
        <CardContent className="p-4">
          <p className="text-xs font-semibold text-gray-500 mb-2">학생 특이사항</p>
          <p className="text-sm text-gray-600 leading-relaxed">{학생.성향메모}</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function 진도관리페이지() {
  const [선택학생, set선택학생] = useState<학생>(학생목록[0]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">진도 관리</h1>
        <p className="text-gray-500 mt-1 text-sm">학생별 교재 진도 현황을 확인하고 관리합니다.</p>
      </div>

      <div className="flex gap-6">
        {/* 좌측: 학생 목록 */}
        <div className="w-56 shrink-0 space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-1 mb-3">학생 목록</p>
          {학생목록.map((학생) => {
            const 전체진도율 = Math.round(
              학생.교재목록.reduce((acc, 교재) => acc + (교재.현재페이지 / 교재.전체페이지), 0) /
              학생.교재목록.length * 100
            );
            const 선택됨 = 선택학생.id === 학생.id;
            return (
              <button
                key={학생.id}
                onClick={() => set선택학생(학생)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  선택됨
                    ? `${학생.색상} border-current shadow-sm`
                    : "bg-white border-gray-200 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${학생.색상}`}>
                    {학생.이름[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-800 truncate">{학생.이름}</p>
                    <p className="text-xs text-gray-500">{학생.학년}</p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>평균 진도</span>
                    <span className="font-medium">{전체진도율}%</span>
                  </div>
                  <Progress value={전체진도율} className="h-1.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* 우측: 진도 상세 */}
        <div className="flex-1 min-w-0">
          <진도상세뷰 학생={선택학생} />
        </div>
      </div>
    </div>
  );
}
