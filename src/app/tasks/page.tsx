"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import StatusBadge from "@/components/StatusBadge";
import { tasks, groups } from "@/data";
import { CheckSquare, Filter } from "lucide-react";

const groupLabel: Record<string, string> = {
  directcars: "다이렉트카즈",
  media: "미디어",
  dealer: "고객/딜러",
};

type StatusFilter = "전체" | "미착수" | "진행 중" | "확인 필요" | "완료" | "긴급만";

export default function TasksPage() {
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("전체");

  const filtered = tasks.filter((t) => {
    const gMatch = selectedGroup === "all" || t.groupId === selectedGroup;
    if (!gMatch) return false;
    if (statusFilter === "긴급만") return t.priority === "긴급" && t.status !== "완료";
    if (statusFilter === "전체") return true;
    return t.status === statusFilter;
  });

  const stats = {
    total: tasks.length,
    done: tasks.filter((t) => t.status === "완료").length,
    urgent: tasks.filter((t) => t.priority === "긴급" && t.status !== "완료").length,
    pending: tasks.filter((t) => t.status === "확인 필요").length,
  };

  return (
    <div className="pb-20">
      <div className="bg-slate-900 text-white px-4 pt-10 pb-4">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <CheckSquare size={20} /> 업무 리스트
        </h1>
        <div className="grid grid-cols-4 gap-2 mt-3">
          {[
            { label: "전체", value: stats.total, color: "text-slate-300" },
            { label: "완료", value: stats.done, color: "text-green-400" },
            { label: "긴급", value: stats.urgent, color: "text-red-400" },
            { label: "확인필요", value: stats.pending, color: "text-yellow-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-slate-800 rounded-xl p-2 text-center">
              <div className={`text-lg font-bold ${color}`}>{value}</div>
              <div className="text-xs text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex gap-2 px-4 pt-3 pb-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedGroup("all")}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors ${
              selectedGroup === "all" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            전체 그룹
          </button>
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGroup(g.id)}
              className={`shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors ${
                selectedGroup === g.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {groupLabel[g.id]}
            </button>
          ))}
        </div>
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {(["전체", "긴급만", "진행 중", "확인 필요", "미착수", "완료"] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors ${
                statusFilter === s
                  ? s === "긴급만" ? "bg-red-600 text-white" : "bg-slate-800 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center text-slate-400 py-12 text-sm">해당하는 업무 없음</div>
        ) : (
          filtered.map((t) => (
            <div
              key={t.id}
              className={`bg-white rounded-xl border p-3.5 ${
                t.priority === "긴급" && t.status !== "완료"
                  ? "border-red-200 bg-red-50"
                  : t.status === "완료"
                  ? "border-slate-100 opacity-60"
                  : "border-slate-100"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className={`text-sm font-medium leading-tight ${t.status === "완료" ? "line-through text-slate-400" : "text-slate-800"}`}>
                  {t.task}
                </p>
                <div className="flex gap-1 shrink-0">
                  <StatusBadge status={t.priority} />
                </div>
              </div>
              <p className="text-xs text-slate-500 mb-1.5">{t.program}</p>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={t.status} />
                <span className="text-xs text-slate-500">담당: {t.assignee}</span>
                {t.deadline && <span className="text-xs text-slate-400">마감: {t.deadline}</span>}
                <span className={`text-xs px-1.5 py-0.5 rounded text-slate-500 ${
                  t.groupId === "directcars" ? "bg-blue-50" :
                  t.groupId === "media" ? "bg-purple-50" : "bg-green-50"
                }`}>
                  {groupLabel[t.groupId]}
                </span>
              </div>
              {t.notes && <p className="text-xs text-slate-400 mt-1.5 italic">{t.notes}</p>}
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}
