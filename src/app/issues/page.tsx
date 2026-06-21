"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import StatusBadge from "@/components/StatusBadge";
import { issues } from "@/data";
import { AlertTriangle, Clock, User, Wrench } from "lucide-react";

const groupLabel: Record<string, string> = {
  directcars: "다이렉트카즈",
  media: "미디어",
  dealer: "고객/딜러",
};

export default function IssuesPage() {
  const [statusFilter, setStatusFilter] = useState<"전체" | "진행 중" | "완료">("전체");

  const filtered = issues.filter((i) => {
    if (statusFilter === "진행 중") return i.status !== "해결 완료";
    if (statusFilter === "완료") return i.status === "해결 완료";
    return true;
  });

  const activeCount = issues.filter((i) => i.status !== "해결 완료").length;
  const highCount = issues.filter((i) => i.severity === "높음" && i.status !== "해결 완료").length;

  return (
    <div className="pb-20">
      <div className="bg-slate-900 text-white px-4 pt-10 pb-4">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <AlertTriangle size={20} /> 리스크 · 이슈
        </h1>

        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            { label: "전체 이슈", value: issues.length, color: "text-slate-300" },
            { label: "진행 중", value: activeCount, color: "text-orange-400" },
            { label: "긴급", value: highCount, color: "text-red-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-slate-800 rounded-xl p-3 text-center">
              <div className={`text-2xl font-bold ${color}`}>{value}</div>
              <div className="text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10 px-4 py-3">
        <div className="flex gap-2">
          {(["전체", "진행 중", "완료"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                statusFilter === f ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center text-slate-400 py-12 text-sm">이슈 없음</div>
        ) : (
          filtered.map((issue) => (
            <div
              key={issue.id}
              className={`bg-white rounded-xl border p-4 ${
                issue.severity === "높음" && issue.status !== "해결 완료"
                  ? "border-red-200"
                  : issue.severity === "중간"
                  ? "border-yellow-200"
                  : "border-slate-100"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-sm font-semibold text-slate-800 leading-tight">{issue.title}</p>
                <div className="flex flex-col gap-1 items-end shrink-0">
                  <StatusBadge status={issue.severity} />
                  <StatusBadge status={issue.status} />
                </div>
              </div>

              {/* Group & date */}
              <div className="flex gap-3 text-xs text-slate-500 mb-2">
                <span>{groupLabel[issue.groupId] ?? issue.groupId}</span>
                <span>발생: {issue.createdAt}</span>
                {issue.dueDate && <span className="text-orange-600 font-medium">완료: {issue.dueDate}까지</span>}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed mb-2">{issue.description}</p>

              {/* Action */}
              {issue.action && (
                <div className="bg-blue-50 rounded-lg px-3 py-2 flex items-start gap-2">
                  <Wrench size={12} className="text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-blue-700 leading-relaxed">{issue.action}</p>
                </div>
              )}

              {/* Assignee */}
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-2">
                <User size={12} />
                <span>담당: {issue.assignee}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}
