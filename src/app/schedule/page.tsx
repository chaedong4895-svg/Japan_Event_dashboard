"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import StatusBadge from "@/components/StatusBadge";
import { scheduleItems, groups } from "@/data";
import { Calendar, MapPin, User } from "lucide-react";

const ALL_DATES = ["6/22(월)", "6/23(화)", "6/24(수)", "6/25(목)", "6/26(금)"];

const groupLabel: Record<string, string> = {
  directcars: "다이렉트카즈",
  media: "미디어",
  dealer: "고객/딜러",
};

const groupDotColor: Record<string, string> = {
  directcars: "bg-blue-500",
  media: "bg-purple-500",
  dealer: "bg-green-500",
};

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState("6/22(월)");
  const [selectedGroup, setSelectedGroup] = useState("all");

  const filtered = scheduleItems.filter((s) => {
    const dateMatch = s.date === selectedDate || s.date.startsWith(selectedDate.split("(")[0]);
    const groupMatch = selectedGroup === "all" || s.groupId === selectedGroup;
    return dateMatch && groupMatch;
  });

  return (
    <div className="pb-20">
      <div className="bg-slate-900 text-white px-4 pt-10 pb-4">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <Calendar size={20} /> 전체 일정
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">그룹별 타임라인</p>
      </div>

      {/* Date tabs */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex overflow-x-auto no-scrollbar px-2 py-2 gap-1">
          {ALL_DATES.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDate(d)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedDate === d
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Group filter */}
        <div className="flex gap-2 px-4 pb-3">
          <button
            onClick={() => setSelectedGroup("all")}
            className={`text-xs px-3 py-1 rounded-full transition-colors ${
              selectedGroup === "all" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            전체
          </button>
          {groups.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGroup(g.id)}
              className={`text-xs px-3 py-1 rounded-full transition-colors ${
                selectedGroup === g.id ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {groupLabel[g.id]}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {filtered.length === 0 ? (
          <div className="text-center text-slate-400 py-12 text-sm">해당 날짜 일정 없음</div>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-slate-200" />

            <div className="space-y-3">
              {filtered.map((s) => (
                <div key={s.id} className="flex gap-3">
                  {/* Time */}
                  <div className="w-12 shrink-0 text-right">
                    <span className="text-xs font-bold text-slate-600 leading-tight block">
                      {s.time.split("~")[0].trim()}
                    </span>
                  </div>

                  {/* Dot */}
                  <div className="relative z-10 flex items-start pt-1">
                    <div className={`w-3 h-3 rounded-full border-2 border-white ring-1 ring-slate-200 ${groupDotColor[s.groupId]}`} />
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white rounded-xl border border-slate-100 p-3 mb-0.5">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-800 leading-tight">{s.event}</p>
                      <StatusBadge status={s.status} />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin size={10} /> {s.location}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <User size={10} /> {s.staff}
                      </div>
                      {s.time.includes("~") && (
                        <p className="text-xs text-slate-400">{s.time}</p>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${groupDotColor[s.groupId]}`} />
                      <span className="text-xs text-slate-400">{groupLabel[s.groupId]}</span>
                    </div>
                    {s.notes && (
                      <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-2 py-1 mt-1.5">
                        ※ {s.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
