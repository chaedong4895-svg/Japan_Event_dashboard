"use client";
import { use } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import StatusBadge from "@/components/StatusBadge";
import { groups, scheduleItems, tasks, contacts } from "@/data";
import { ArrowLeft, Calendar, CheckSquare, Phone, MapPin, Clock } from "lucide-react";

const progressBarColor: Record<string, string> = {
  blue: "bg-blue-500", purple: "bg-purple-500", green: "bg-green-500",
};

const groupBgClass: Record<string, string> = {
  blue: "from-blue-900 to-slate-900",
  purple: "from-purple-900 to-slate-900",
  green: "from-green-900 to-slate-900",
};

export default function GroupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const group = groups.find((g) => g.id === id);

  if (!group) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-slate-400">그룹을 찾을 수 없습니다.</p>
      </div>
    );
  }

  const groupSchedule = scheduleItems.filter((s) => s.groupId === id);
  const groupTasks = tasks.filter((t) => t.groupId === id);
  const groupContacts = contacts.filter(
    (c) => c.eventGroup.includes("미디어/딜러") || id === "directcars"
  );

  const doneCount = groupTasks.filter((t) => t.status === "완료").length;
  const urgentTasks = groupTasks.filter((t) => t.priority === "긴급" && t.status !== "완료");

  // Group schedule by date
  const dateGroups = groupSchedule.reduce<Record<string, typeof groupSchedule>>((acc, s) => {
    const d = s.date;
    if (!acc[d]) acc[d] = [];
    acc[d].push(s);
    return acc;
  }, {});

  return (
    <div className="pb-20">
      {/* Header */}
      <div className={`bg-gradient-to-br ${groupBgClass[group.color]} text-white px-4 pt-10 pb-5`}>
        <Link href="/" className="flex items-center gap-1 text-xs text-slate-400 mb-4">
          <ArrowLeft size={14} /> 대시보드
        </Link>
        <h1 className="text-xl font-bold">{group.name}</h1>
        <p className="text-xs text-slate-300 mt-0.5">{group.dates} · PM: {group.pm}</p>

        {/* Progress */}
        <div className="mt-4 bg-black/20 rounded-xl p-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-slate-300">업무 진행률</span>
            <span className="text-white font-medium">{doneCount}/{groupTasks.length}</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className={`h-full ${progressBarColor[group.color]} rounded-full transition-all`}
              style={{ width: `${Math.round((doneCount / groupTasks.length) * 100)}%` }}
            />
          </div>
          <p className="text-xs text-slate-400 text-right mt-1">
            {Math.round((doneCount / groupTasks.length) * 100)}%
          </p>
        </div>
      </div>

      <div className="px-4 py-4 space-y-6">
        {/* Urgent tasks */}
        {urgentTasks.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-red-600 mb-2">🚨 긴급 업무</h2>
            <div className="space-y-2">
              {urgentTasks.map((t) => (
                <div key={t.id} className="bg-red-50 border border-red-200 rounded-xl p-3">
                  <p className="text-sm font-medium text-red-800">{t.task}</p>
                  <p className="text-xs text-red-500 mt-0.5">담당: {t.assignee} · {t.deadline} 마감</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Schedule by date */}
        <section>
          <h2 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
            <Calendar size={14} className="text-slate-500" /> 방문 일정
          </h2>
          <div className="space-y-4">
            {Object.entries(dateGroups).map(([date, items]) => (
              <div key={date}>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2 pl-1">{date}</p>
                <div className="space-y-2">
                  {items.map((s) => (
                    <div key={s.id} className="bg-white rounded-xl border border-slate-100 p-3 flex gap-3">
                      <div className="w-12 shrink-0">
                        <span className="text-xs font-bold text-blue-600">{s.time.split("~")[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-slate-800">{s.event}</p>
                          <StatusBadge status={s.status} />
                        </div>
                        <div className="flex flex-col gap-0.5 mt-0.5">
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <MapPin size={10} /> {s.location}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-400">
                            <Clock size={10} /> {s.staff}
                          </div>
                        </div>
                        {s.notes && (
                          <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-2 py-1 mt-1.5">※ {s.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tasks summary */}
        <section>
          <h2 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
            <CheckSquare size={14} className="text-slate-500" /> 준비 업무 ({doneCount}/{groupTasks.length} 완료)
          </h2>
          <div className="space-y-2">
            {groupTasks.map((t) => (
              <div
                key={t.id}
                className={`bg-white rounded-xl border p-3 flex items-start gap-3 ${
                  t.status === "완료" ? "border-slate-100 opacity-60" :
                  t.priority === "긴급" ? "border-red-200 bg-red-50" : "border-slate-100"
                }`}
              >
                <div className={`w-4 h-4 rounded-full mt-0.5 shrink-0 border-2 flex items-center justify-center ${
                  t.status === "완료" ? "bg-green-500 border-green-500" : "border-slate-300"
                }`}>
                  {t.status === "완료" && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${t.status === "완료" ? "line-through text-slate-400" : "text-slate-800"}`}>
                    {t.task}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StatusBadge status={t.status} />
                    <span className="text-xs text-slate-400">{t.assignee}</span>
                    {t.deadline && <span className="text-xs text-slate-400">{t.deadline}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key contacts */}
        <section>
          <h2 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
            <Phone size={14} className="text-slate-500" /> 핵심 연락망
          </h2>
          <div className="space-y-2">
            {[
              { name: "곽승호 실장", role: "행사 총괄 (이든앤엘리스)", phone: "" },
              { name: "황제 책임", role: "기아 행사 총괄", phone: "" },
              ...(id === "directcars" ? [{ name: "채동 책임", role: "다이렉트카즈 담당 (기아)", phone: "" }] : []),
              ...(id === "media" ? [
                { name: "조희주", role: "미디어 담당 (이든앤엘리스)", phone: "" },
                { name: "박태은(일)", role: "미디어 통역", phone: "" },
              ] : []),
              ...(id === "dealer" ? [
                { name: "장지욱", role: "고객/딜러 담당 (이든앤엘리스)", phone: "" },
                { name: "김혜진(일)", role: "딜러 통역", phone: "" },
              ] : []),
            ].map((c) => (
              <div key={c.name} className="bg-white rounded-xl border border-slate-100 p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-800">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.role}</p>
                </div>
                {c.phone ? (
                  <a href={`tel:${c.phone}`} className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone size={16} className="text-green-600" />
                  </a>
                ) : (
                  <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
                    <Phone size={16} className="text-slate-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
