"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, Pencil, Trash2, X, ChevronRight, Settings, LogOut } from "lucide-react";
import { HTML_CONTACTS, VEHICLE_ROUTES, GUESTS76, GUESTS78, INITIAL_TODOS, SCHEDULE_ITEMS, type TodoItem } from "@/data/real";
import { supabase } from "@/lib/supabase";

// ─── Types ───────────────────────────────────────────────────────────────────
type Page = "home" | "todo" | "schedule" | "contacts" | "vehicles" | "chat";
type Msg  = { role: "user" | "assistant"; content: string };
type DayTab = "all" | "622" | "623" | "624" | "625" | "626" | "issue";

// ─── Constants ───────────────────────────────────────────────────────────────
const DAY_LABEL: Record<string, string> = { "622":"6/22 (월)", "623":"6/23 (화)", "624":"6/24 (수)", "625":"6/25 (목)", "626":"6/26 (금)" };
const PRI_CLS: Record<string, string> = {
  긴급: "bg-red-100 text-red-700",
  중요: "bg-amber-100 text-amber-700",
  일반: "bg-slate-200 text-slate-500",
};
const AV_CLS: Record<string, string> = {
  "곽승호": "bg-blue-100 text-blue-700",
  "황제":   "bg-emerald-100 text-emerald-700",
  "김기순": "bg-purple-100 text-purple-700",
  "채동":   "bg-teal-100 text-teal-700",
  "도쿠나가":"bg-amber-100 text-amber-700",
  "최석훈": "bg-blue-100 text-blue-700",
  "김철승": "bg-purple-100 text-purple-700",
  "윤상영": "bg-teal-100 text-teal-700",
  "전체":   "bg-slate-200 text-slate-500",
};
const CT_AV = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-teal-100 text-teal-700",
];

const QUICK_SITS = [
  { label:"항공편 지연", sub:"총괄 → 이동 → 식사", icon:"✈️", q:"항공편이 연착됐어 어떻게 해?" },
  { label:"고객 불참",   sub:"총괄 → 차량 → 식사", icon:"🚫", q:"고객이 갑자기 불참한다고 해" },
  { label:"차량 지연",   sub:"차량 → 총괄 순",     icon:"🚌", q:"차량이 아직 도착하지 않았어" },
  { label:"시승차 문제", sub:"차량담당 → 현장",     icon:"🚗", q:"시승차 준비가 안 됐어" },
];

const QUICKS = [
  { l:"미디어 차량",   q:"미디어 고객 차량 알려줘" },
  { l:"고객/딜러 차량",q:"고객 딜러 차량" },
  { l:"항공편 연착",   q:"항공편 연착됐어" },
  { l:"고객 불참",     q:"고객 불참한다고 해" },
  { l:"총괄 연락처",   q:"총괄 연락처 알려줘" },
  { l:"할 일 현황",    q:"미완료 할 일 알려줘" },
];

const OWNERS = ["","황제","채동","최석훈","도쿠나가","사와다","김기순","곽승호","김철승","윤상영","전체"];
const GROUPS = ["전체","다이렉트카즈","공통","미디어","고객/딜러","운영","차량"];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function avCls(name: string) { return AV_CLS[name] ?? "bg-slate-200 text-slate-500"; }
function ini(name: string)   { return (name || "?")[0]; }

// ─── HOME PAGE ───────────────────────────────────────────────────────────────
function HomePage({
  todos, setPage, onSitClick,
}: {
  todos: TodoItem[];
  setPage: (p: Page) => void;
  onSitClick: (q: string) => void;
}) {
  const total  = todos.length;
  const done   = todos.filter(t => t.done).length;
  const urgent = todos.filter(t => t.pri === "긴급" && !t.done).length;
  const pct    = total ? Math.round(done / total * 100) : 0;
  const today  = todos.filter(t => t.day === "624").sort((a,b) => a.time.localeCompare(b.time));

  return (
    <div className="p-3 space-y-3">
      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { num: `${done}/${total}`, label: "완료/전체",    color: "" },
          { num: urgent,            label: "긴급 미완료",  color: urgent > 0 ? "text-red-600" : "" },
          { num: "76자3787",        label: "미디어 버스",   color: "text-blue-600 text-lg" },
          { num: "78아8255",        label: "고객/딜러 버스",color: "text-emerald-600 text-lg" },
        ].map((k,i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
            <div className={`text-2xl font-extrabold tracking-tight leading-none ${k.color}`}>{k.num}</div>
            <div className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>

      {/* Alert */}
      {urgent > 0 && (
        <div className="border-l-4 border-amber-500 bg-amber-50 rounded-r-xl px-3 py-2 text-xs text-amber-700 leading-relaxed">
          ⚠️ <strong>긴급 미완료 항목이 있습니다.</strong>{" "}
          <button onClick={() => setPage("todo")} className="underline">할 일 탭에서 확인하세요.</button>
        </div>
      )}

      {/* 운영 총괄 */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-2.5 border-b border-slate-100">운영 총괄</div>
        {[
          { label:"대행사 총괄", name:"곽승호 실장",  phone:"010-9281-9068" },
          { label:"기아 총괄",   name:"황제 책임",    phone:"010-9882-7009" },
        ].map(r => (
          <div key={r.label} className="flex justify-between items-start px-4 py-2.5 border-b border-slate-100 last:border-0">
            <span className="text-sm text-slate-400">{r.label}</span>
            <div className="text-right text-sm">
              {r.name}<br />
              <a href={`tel:${r.phone}`} className="text-xs text-blue-600 font-medium">{r.phone}</a>
            </div>
          </div>
        ))}
        <div className="flex justify-between items-center px-4 py-2.5">
          <span className="text-sm text-slate-400">긴급 연락</span>
          <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">핸드폰 우선</span>
        </div>
      </div>

      {/* 오늘 할 일 현황 */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-2.5 border-b border-slate-100">오늘(6/24) 할 일 현황</div>
        {today.slice(0,6).map(t => (
          <div key={t.id} className="flex items-center gap-2.5 px-4 py-2.5 border-b border-slate-100 last:border-0">
            <span className={`w-2 h-2 rounded-full shrink-0 ${t.done ? "bg-emerald-500" : t.pri === "긴급" ? "bg-red-500" : "bg-amber-400"}`} />
            <span className={`flex-1 text-sm ${t.done ? "line-through text-slate-400" : ""}`}>{t.title}</span>
            <span className="text-xs text-slate-400 shrink-0">{t.time}</span>
          </div>
        ))}
        {today.length > 6 && (
          <button onClick={() => setPage("todo")} className="w-full text-xs text-slate-400 py-2.5 hover:bg-slate-50">
            +{today.length - 6}개 더 →
          </button>
        )}
      </div>

      {/* 상황별 즉시 대응 */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-4 py-2.5 border-b border-slate-100">상황별 즉시 대응</div>
        <div className="grid grid-cols-2 gap-2 p-3">
          {QUICK_SITS.map(s => (
            <button
              key={s.label}
              onClick={() => onSitClick(s.q)}
              className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-left hover:border-blue-400 hover:bg-blue-50 active:scale-[0.97] transition-all"
            >
              <div className="text-xl mb-1">{s.icon}</div>
              <div className="text-sm font-bold">{s.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{s.sub}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TODO PAGE ───────────────────────────────────────────────────────────────
function TodoPage({
  todos, onToggle, onDelete, isAdmin, onOpenModal,
}: {
  todos: TodoItem[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  isAdmin: boolean;
  onOpenModal: (id?: number) => void;
}) {
  const [dayTab, setDayTab]     = useState<DayTab>("all");
  const [timeSlot, setTimeSlot] = useState("전체");

  const del = (id: number) => {
    if (confirm("이 할 일을 삭제하시겠습니까?")) onDelete(id);
  };

  const total  = todos.length;
  const done   = todos.filter(t => t.done).length;
  const urgent = todos.filter(t => t.pri === "긴급" && !t.done).length;
  const pct    = total ? Math.round(done / total * 100) : 0;

  let rows = [...todos];
  if (dayTab === "issue") rows = rows.filter(t => !t.done && t.pri === "긴급");
  else if (dayTab !== "all") rows = rows.filter(t => t.day === dayTab);

  const slots = ["전체", ...Array.from(new Set(rows.map(t => t.time))).sort()];
  if (timeSlot !== "전체" && dayTab !== "issue") rows = rows.filter(t => t.time === timeSlot);
  rows = rows.sort((a,b) => a.day.localeCompare(b.day) || a.time.localeCompare(b.time));

  const label = dayTab === "issue" ? "긴급 미완료" : dayTab === "all" ? "전체 할 일" : `${DAY_LABEL[dayTab]} 할 일`;

  return (
    <div>
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        {/* Stat row */}
        <div className="grid grid-cols-3 gap-2 p-3">
          {[
            { num:`${done}/${total}`, label:"완료",    color:"" },
            { num:urgent,            label:"긴급미완", color: urgent > 0 ? "text-red-600" : "" },
            { num:`${pct}%`,         label:"진행률",   color:"" },
          ].map(s => (
            <div key={s.label} className="bg-slate-50 rounded-xl p-2.5 text-center border border-slate-200">
              <div className={`text-lg font-extrabold ${s.color}`}>{s.num}</div>
              <div className="text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="h-1 bg-slate-200 mx-3 rounded-full overflow-hidden mb-3">
          <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width:`${pct}%` }} />
        </div>

        {urgent > 0 && (
          <div className="mx-3 mb-3 border-l-4 border-amber-500 bg-amber-50 rounded-r-xl px-3 py-2 text-xs text-amber-700">
            ⚠️ <strong>긴급 미완료 항목이 있습니다.</strong>
          </div>
        )}

        {/* Day tabs */}
        <div className="flex gap-1.5 px-3 pb-2 overflow-x-auto no-scrollbar">
          {(["all","622","623","624","625","626"] as DayTab[]).map(d => (
            <button key={d} onClick={() => { setDayTab(d); setTimeSlot("전체"); }}
              className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold border transition-colors ${
                dayTab === d ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-500 border-slate-200"
              }`}>
              {d === "all" ? "전체" : DAY_LABEL[d]}
            </button>
          ))}
          <button onClick={() => { setDayTab("issue"); setTimeSlot("전체"); }}
            className={`shrink-0 text-xs px-3 py-1.5 rounded-full font-semibold border transition-colors ml-auto ${
              dayTab === "issue" ? "bg-red-600 text-white border-red-600" : "bg-red-50 text-red-600 border-red-200"
            }`}>
            긴급
          </button>
        </div>

        {/* Time slots */}
        {slots.length > 1 && (
          <div className="flex gap-1.5 px-3 pb-2 overflow-x-auto no-scrollbar">
            {slots.map(s => (
              <button key={s} onClick={() => setTimeSlot(s)}
                className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-semibold border transition-colors ${
                  timeSlot === s ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-400 border-slate-200"
                }`}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
            ☑️ {label}
            <span className="bg-slate-200 text-slate-500 rounded-full px-2 py-0.5 text-xs">{rows.length}</span>
          </span>
          {isAdmin && (
            <button onClick={() => onOpenModal()}
              className="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg px-3 py-1.5">
              <Plus size={13} /> 추가
            </button>
          )}
        </div>

        {rows.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            <div className="text-3xl mb-2">✅</div>해당 조건의 할 일이 없습니다.
          </div>
        ) : (
          <div className="space-y-2">
            {rows.map(t => (
              <div key={t.id}
                className={`border rounded-xl p-3 transition-opacity ${t.done ? "opacity-55" : ""} ${
                  t.pri === "긴급" && !t.done ? "border-red-200 bg-red-50" : "border-slate-200 bg-white"
                }`}>
                <div className="flex items-start gap-2.5">
                  {/* Checkbox */}
                  <button onClick={() => onToggle(t.id)}
                    className={`w-5 h-5 rounded-md border-2 shrink-0 mt-0.5 flex items-center justify-center transition-colors ${
                      t.done ? "bg-emerald-500 border-emerald-500" : "border-slate-300 hover:border-emerald-400"
                    }`}>
                    {t.done && <span className="text-white text-xs font-black">✓</span>}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold leading-snug ${t.done ? "line-through text-slate-400" : "text-slate-800"}`}>
                      {t.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <span className="text-xs text-slate-400 font-semibold">
                        🕐 {t.time} · {DAY_LABEL[t.day] || t.day}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0 rounded-full ${PRI_CLS[t.pri]}`}>{t.pri}</span>
                      <span className="text-xs font-semibold bg-slate-100 text-slate-400 px-2 py-0 rounded-full">{t.group}</span>
                      {t.owner && (
                        <span className="text-xs font-semibold flex items-center gap-1 px-1.5 py-0 rounded-md bg-slate-100 text-slate-400">
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black ${avCls(t.owner)}`}>
                            {ini(t.owner)}
                          </span>
                          {t.owner}
                        </span>
                      )}
                    </div>
                    {t.note && (
                      <div className="text-xs text-slate-400 mt-1.5 bg-slate-50 rounded-lg px-2 py-1.5 leading-relaxed">
                        {t.note}
                      </div>
                    )}
                  </div>

                  {isAdmin && (
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => onOpenModal(t.id)}
                        className="w-7 h-7 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100">
                        <Pencil size={13} />
                      </button>
                      <button onClick={() => del(t.id)}
                        className="w-7 h-7 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-500 hover:border-red-200">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCHEDULE PAGE ────────────────────────────────────────────────────────────
const SCH_DAYS = [
  {key:"622", label:"6/22 (월)", sub:"다이렉트카즈"},
  {key:"623", label:"6/23 (화)", sub:"다이렉트카즈"},
  {key:"624", label:"6/24 (수)", sub:"미디어 · 고객/딜러 입국"},
  {key:"625", label:"6/25 (목)", sub:"시승 · 연구소"},
  {key:"626", label:"6/26 (금)", sub:"투어 · 출국"},
];

const SCH_GROUPS = ["전체", "다이렉트카즈", "공통", "미디어", "고객/딜러"];

const TYPE_CONF: Record<string, { icon: string; cls: string }> = {
  이동: { icon: "→", cls: "bg-slate-100 text-slate-500" },
  식사: { icon: "🍽", cls: "bg-orange-100 text-orange-600" },
  행사: { icon: "🎪", cls: "bg-blue-100 text-blue-600" },
  시승: { icon: "🚗", cls: "bg-red-100 text-red-600" },
  견학: { icon: "👁", cls: "bg-purple-100 text-purple-600" },
  미팅: { icon: "💼", cls: "bg-teal-100 text-teal-600" },
  숙박: { icon: "🏨", cls: "bg-indigo-100 text-indigo-600" },
};

const GRP_BADGE: Record<string, string> = {
  "다이렉트카즈": "bg-amber-100 text-amber-700",
  "미디어":       "bg-blue-100 text-blue-700",
  "고객/딜러":    "bg-emerald-100 text-emerald-700",
  "공통":         "bg-purple-100 text-purple-700",
};

const GRP_DOT: Record<string, string> = {
  "다이렉트카즈": "bg-amber-400",
  "미디어":       "bg-blue-500",
  "고객/딜러":    "bg-emerald-500",
  "공통":         "bg-purple-500",
};

function SchedulePage() {
  const [dayTab,  setDayTab]  = useState("624");
  const [grpTab,  setGrpTab]  = useState("전체");
  const [q,       setQ]       = useState("");

  const items = SCHEDULE_ITEMS
    .filter(s => s.day === dayTab)
    .filter(s => grpTab === "전체" || s.group === grpTab)
    .filter(s => !q || [s.program, s.location, s.group].join(" ").toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="flex flex-col h-full">
      {/* Day tabs */}
      <div className="px-3 pt-3 pb-0 overflow-x-auto">
        <div className="flex gap-1.5 min-w-max">
          {SCH_DAYS.map(d => (
            <button key={d.key} onClick={() => { setDayTab(d.key); setGrpTab("전체"); }}
              className={`flex flex-col items-center px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${dayTab === d.key ? "bg-slate-800 text-white shadow" : "bg-white border border-slate-200 text-slate-500"}`}>
              <span>{d.label}</span>
              <span className={`text-[10px] font-normal mt-0.5 ${dayTab === d.key ? "text-slate-300" : "text-slate-400"}`}>{d.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Group filter */}
      <div className="px-3 pt-2 overflow-x-auto">
        <div className="flex gap-1.5 min-w-max">
          {SCH_GROUPS.map(g => (
            <button key={g} onClick={() => setGrpTab(g)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${grpTab === g ? (GRP_BADGE[g] ?? "bg-slate-800 text-white") + " ring-2 ring-offset-1 ring-slate-400" : "bg-slate-100 text-slate-500"}`}>
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="px-3 pt-2">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={e => setQ(e.target.value)}
            placeholder="프로그램, 장소 검색..."
            className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500" />
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto px-3 pt-3 pb-24 space-y-0">
        {items.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-sm">
            <Search size={28} className="mx-auto mb-2 opacity-50" />검색 결과가 없습니다.
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-slate-100" />
            {items.map((s, i) => {
              const tc = TYPE_CONF[s.type] ?? TYPE_CONF["행사"];
              const dot = GRP_DOT[s.group] ?? "bg-slate-400";
              return (
                <div key={i} className="flex gap-3 pb-3 relative">
                  <div className="w-[52px] shrink-0 text-right">
                    <span className="text-[11px] font-black text-slate-600 leading-5">{s.time}</span>
                  </div>
                  <div className="relative z-10 flex items-start pt-1">
                    <div className={`w-3 h-3 rounded-full border-2 border-white shadow-sm ${dot}`} />
                  </div>
                  <div className="flex-1 bg-white border border-slate-100 rounded-xl px-3 py-2 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-800 leading-snug">{s.program}</span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${tc.cls}`}>{tc.icon} {s.type}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      {s.location && s.type !== "이동" && (
                        <span className="text-[11px] text-slate-400">📍 {s.location}</span>
                      )}
                      {s.type === "이동" && s.location && (
                        <span className="text-[11px] text-slate-400">→ {s.location}</span>
                      )}
                    </div>
                    <div className="mt-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${GRP_BADGE[s.group] ?? "bg-slate-100 text-slate-500"}`}>{s.group}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CONTACTS PAGE ───────────────────────────────────────────────────────────
function ContactsPage() {
  const [q, setQ] = useState("");

  const rows = HTML_CONTACTS.filter(c =>
    (c.name + c.role + c.co + c.ev).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-3 space-y-2">
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input value={q} onChange={e => setQ(e.target.value)}
          placeholder="이름, 역할, 회사 등으로 검색"
          className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500" />
      </div>

      {rows.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm">
          <Search size={28} className="mx-auto mb-2 opacity-50" />검색 결과가 없습니다.
        </div>
      ) : (
        rows.map((c, i) => (
          <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${CT_AV[i % 4]}`}>
              {c.name.slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-slate-800">
                {c.name} <span className="text-slate-400 font-normal text-xs">{c.title}</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">{c.role} · {c.co}</div>
            </div>
            <a href={`tel:${c.phone}`} className="text-sm font-bold text-blue-600 shrink-0 hover:underline">
              {c.phone}
            </a>
          </div>
        ))
      )}
    </div>
  );
}

// ─── VEHICLES PAGE ───────────────────────────────────────────────────────────
function VehiclesPage() {
  return (
    <div className="p-3 space-y-3">
      {/* Bus 76자3787 */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🚌</span>
            <div>
              <div className="text-xl font-black text-slate-800">76자3787</div>
              <div className="text-xs text-slate-400">미디어 고객 버스</div>
            </div>
            <span className="ml-auto text-xs font-bold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">18명</span>
          </div>
          <div className="text-xs text-slate-400 mb-2">JCOTY 기자단 + 유튜버</div>
          <div className="flex flex-wrap gap-1.5">
            {GUESTS76.map(n => (
              <span key={n} className="text-xs bg-slate-100 border border-slate-200 rounded-lg px-2 py-0.5 text-slate-500">
                {n.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>
        <div className="px-4 py-2.5 flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50">
          ⚠️ 기사 핸드폰 미입력
        </div>
      </div>

      {/* Bus 78아8255 */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🚌</span>
            <div>
              <div className="text-xl font-black text-slate-800">78아8255</div>
              <div className="text-xs text-slate-400">고객/딜러 버스</div>
            </div>
            <span className="ml-auto text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">21명</span>
          </div>
          <div className="text-xs text-slate-400 mb-2">야마토운수·딜러 등</div>
          <div className="flex flex-wrap gap-1.5">
            {GUESTS78.map(n => (
              <span key={n} className="text-xs bg-slate-100 border border-slate-200 rounded-lg px-2 py-0.5 text-slate-500">
                {n.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>
        <div className="px-4 py-2.5 flex items-center gap-1.5 text-xs text-amber-600 bg-amber-50">
          ⚠️ 기사 핸드폰 미입력
        </div>
      </div>
    </div>
  );
}

// ─── CHAT PAGE ───────────────────────────────────────────────────────────────
function ChatPage({ initQ }: { initQ: string | null }) {
  const [msgs, setMsgs]       = useState<Msg[]>([]);
  const [input, setInput]     = useState("");
  const [streaming, setStreaming] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const sentInit = useRef(false);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || streaming) return;
    const userMsg: Msg = { role:"user", content: text };
    const next = [...msgs, userMsg];
    setMsgs([...next, { role:"assistant", content:"" }]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "응답 오류");
        setMsgs(ms => [...ms.slice(0,-1), { role:"assistant", content:`❌ 오류: ${res.status} — ${errText.slice(0,120)}` }]);
        return;
      }

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        // 불완전한 라인이 청크 경계에서 잘릴 수 있으므로 버퍼에 누적
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";          // 마지막 불완전 라인 보류
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const raw = trimmed.slice(5).trim();
          if (raw === "[DONE]") continue;
          try {
            const delta = JSON.parse(raw).choices?.[0]?.delta?.content;
            if (delta) {
              acc += delta;
              setMsgs(ms => [...ms.slice(0,-1), { role:"assistant", content: acc }]);
            }
          } catch { /* 불완전 JSON 무시 */ }
        }
      }

      // 버퍼에 남은 마지막 라인 처리
      if (buf.trim().startsWith("data:")) {
        const raw = buf.trim().slice(5).trim();
        if (raw && raw !== "[DONE]") {
          try {
            const delta = JSON.parse(raw).choices?.[0]?.delta?.content;
            if (delta) {
              acc += delta;
              setMsgs(ms => [...ms.slice(0,-1), { role:"assistant", content: acc }]);
            }
          } catch { /* 무시 */ }
        }
      }

      // 응답이 비어있으면 오류 메시지
      if (!acc) {
        setMsgs(ms => [...ms.slice(0,-1), { role:"assistant", content:"응답을 받지 못했습니다. 다시 시도해주세요." }]);
      }
    } catch (e) {
      setMsgs(ms => [...ms.slice(0,-1), { role:"assistant", content:`❌ 연결 오류: ${String(e).slice(0,80)}` }]);
    } finally {
      setStreaming(false);
    }
  }, [msgs, streaming]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);

  useEffect(() => {
    if (initQ && !sentInit.current) {
      sentInit.current = true;
      send(initQ);
    }
  }, [initQ, send]);

  return (
    <div className="flex flex-col" style={{ height:"calc(100dvh - 89px - 58px)" }}>
      {/* Quick buttons */}
      <div className="flex gap-2 px-3 pt-3 pb-2 overflow-x-auto no-scrollbar shrink-0">
        {QUICKS.map(q => (
          <button key={q.l} onClick={() => send(q.q)}
            className="shrink-0 border border-slate-200 bg-white rounded-full px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors">
            {q.l}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 pb-2 space-y-2 bg-slate-50">
        {msgs.length === 0 && (
          <div className="py-10 text-center text-slate-400 text-sm">
            <div className="text-4xl mb-2">🤖</div>
            위 버튼을 눌러 빠르게 확인하거나 직접 질문하세요.
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[88%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
              m.role === "user"
                ? "bg-blue-600 text-white rounded-br-sm"
                : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm"
            }`}>
              {m.content || (streaming && i === msgs.length-1 ? <span className="opacity-40 animate-pulse">▋</span> : "")}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input bar */}
      <div className="bg-white border-t border-slate-200 px-3 py-2.5 flex gap-2 shrink-0">
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); send(input); } }}
          placeholder="예: 차량이 늦어져 / Shinichi 이동편"
          disabled={streaming}
          className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500" />
        <button onClick={() => send(input)} disabled={!input.trim() || streaming}
          className="w-11 h-11 bg-blue-600 text-white rounded-xl flex items-center justify-center disabled:opacity-40 shrink-0">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

// ─── TODO MODAL ──────────────────────────────────────────────────────────────
const EVENT_GROUPS = [
  { value: "다이렉트카즈", label: "다이렉트카즈 사원여행" },
  { value: "미디어",       label: "미디어 초청행사" },
  { value: "고객/딜러",    label: "고객/딜러 초청행사" },
  { value: "공통",         label: "공통 (미디어+고객/딜러)" },
  { value: "전체",         label: "전체 공통" },
];

function TodoModal({
  open, editId, todos, onClose, onSave,
}: {
  open: boolean;
  editId: number | null;
  todos: TodoItem[];
  onClose: () => void;
  onSave: (data: Omit<TodoItem,"id"|"done">) => void;
}) {
  const editing = editId !== null ? todos.find(t => t.id === editId) : null;
  const [title, setTitle] = useState("");
  const [day,   setDay]   = useState("624");
  const [time,  setTime]  = useState("");
  const [owner, setOwner] = useState("");
  const [ownerCustom, setOwnerCustom] = useState("");
  const [pri,   setPri]   = useState<TodoItem["pri"]>("일반");
  const [group, setGroup] = useState("전체");
  const [note,  setNote]  = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title); setDay(editing.day); setTime(editing.time);
      const knownOwner = OWNERS.includes(editing.owner) ? editing.owner : "__custom__";
      setOwner(knownOwner);
      setOwnerCustom(knownOwner === "__custom__" ? editing.owner : "");
      setPri(editing.pri); setGroup(editing.group); setNote(editing.note);
    } else {
      setTitle(""); setDay("624"); setTime(""); setOwner(""); setOwnerCustom("");
      setPri("일반"); setGroup("다이렉트카즈"); setNote("");
    }
  }, [editing, open]);

  const handleSave = () => {
    if (!title.trim()) { alert("업무 내용을 입력해 주세요."); return; }
    const resolvedOwner = owner === "__custom__" ? ownerCustom.trim() : owner;
    onSave({ title: title.trim(), day, time: time || "00:00", owner: resolvedOwner, pri, group, note: note.trim() });
    onClose();
  };

  const inputCls = "w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all";

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50" onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-t-3xl w-full max-w-md max-h-[92vh] overflow-y-auto safe-bottom">
        {/* 헤더 */}
        <div className="sticky top-0 bg-white rounded-t-3xl px-5 pt-5 pb-3 border-b border-slate-100 z-10">
          <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">관리자 모드</p>
              <h2 className="text-lg font-bold text-slate-800 mt-0.5">
                {editing ? "할 일 수정" : "할 일 추가"}
              </h2>
            </div>
            <button onClick={onClose} className="w-9 h-9 border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 active:bg-slate-50">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* 업무 내용 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">
              업무 내용 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="예: 미디어 버스 탑승 확인 및 인원 점검"
              rows={2}
              className={`${inputCls} resize-none leading-relaxed`}
            />
          </div>

          {/* 날짜 + 시각 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">
                날짜 <span className="text-red-500">*</span>
              </label>
              <select value={day} onChange={e => setDay(e.target.value)} className={inputCls}>
                <option value="622">6/22 (월)</option>
                <option value="623">6/23 (화)</option>
                <option value="624">6/24 (수)</option>
                <option value="625">6/25 (목)</option>
                <option value="626">6/26 (금)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5">시각</label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          {/* 이벤트명 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">이벤트명</label>
            <div className="flex flex-wrap gap-2">
              {EVENT_GROUPS.map(g => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setGroup(g.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    group === g.value
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-white text-slate-500 border-slate-200 active:bg-slate-50"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* 담당자 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">담당자</label>
            <select value={owner} onChange={e => setOwner(e.target.value)} className={inputCls}>
              <option value="">미배정</option>
              <option value="황제">황제</option>
              <option value="채동">채동</option>
              <option value="최석훈">최석훈</option>
              <option value="도쿠나가">도쿠나가</option>
              <option value="사와다">사와다</option>
              <option value="김기순">김기순</option>
              <option value="곽승호">곽승호</option>
              <option value="김철승">김철승</option>
              <option value="윤상영">윤상영</option>
              <option value="__custom__">직접 입력...</option>
            </select>
            {owner === "__custom__" && (
              <input
                value={ownerCustom}
                onChange={e => setOwnerCustom(e.target.value)}
                placeholder="담당자 이름 입력"
                className={`${inputCls} mt-2`}
              />
            )}
          </div>

          {/* 우선순위 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">우선순위</label>
            <div className="flex gap-2">
              {(["일반","중요","긴급"] as TodoItem["pri"][]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPri(p)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    pri === p
                      ? p === "긴급" ? "bg-red-500 text-white border-red-500"
                        : p === "중요" ? "bg-amber-400 text-white border-amber-400"
                        : "bg-slate-700 text-white border-slate-700"
                      : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* 메모 */}
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">메모 (선택)</label>
            <input
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="장소, 비고 등 추가 설명"
              className={inputCls}
            />
          </div>

          {/* 버튼 */}
          <div className="flex gap-2 pt-1 pb-2">
            <button onClick={onClose}
              className="flex-1 py-3 border border-slate-200 text-slate-500 rounded-xl text-sm font-bold active:bg-slate-50">
              취소
            </button>
            <button onClick={handleSave}
              className="flex-2 flex-[2] py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-sm active:opacity-90">
              {editing ? "수정 완료" : "추가하기"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ──────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id:"home"     as Page, icon:"🏠", label:"홈"   },
  { id:"todo"     as Page, icon:"☑️", label:"할 일" },
  { id:"schedule" as Page, icon:"📅", label:"일정"  },
  { id:"contacts" as Page, icon:"👥", label:"연락망" },
  { id:"chat"     as Page, icon:"💬", label:"챗봇"  },
];

const TAB_ITEMS = [
  { id:"home"     as Page, label:"🏠 홈"    },
  { id:"todo"     as Page, label:"☑️ 할 일" },
  { id:"schedule" as Page, label:"📅 일정"  },
  { id:"contacts" as Page, label:"👥 연락망" },
  { id:"vehicles" as Page, label:"🚌 차량"  },
  { id:"chat"     as Page, label:"💬 챗봇"  },
];

export default function Dashboard() {
  const router    = useRouter();
  const [isAdmin, setIsAdmin]     = useState(false);
  const [page, setPage]           = useState<Page>("home");
  const [todos, setTodosRaw]      = useState<TodoItem[]>(INITIAL_TODOS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId]       = useState<number | null>(null);
  const [nextId, setNextId]       = useState(138);
  const [chatInitQ, setChatInitQ] = useState<string | null>(null);
  const [pulse, setPulse]         = useState(true);

  // ── Supabase: 초기 로드 + Realtime 구독 ──────────────────────────────────
  useEffect(() => {
    setIsAdmin(sessionStorage.getItem("isAdmin") === "true");

    const load = async () => {
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .order("day")
        .order("time");

      if (error || !data) {
        // Supabase 미설정 시 INITIAL_TODOS 사용
        setTodosRaw(INITIAL_TODOS);
        return;
      }
      setTodosRaw(data as TodoItem[]);
      setNextId(data.length > 0 ? Math.max(...data.map((t: TodoItem) => t.id)) + 1 : 138);
    };

    load();

    // Realtime: 다른 팀원이 변경하면 즉시 반영
    const channel = supabase
      .channel("todos-sync")
      .on("postgres_changes", { event: "*", schema: "public", table: "todos" }, (payload) => {
        if (payload.eventType === "UPDATE") {
          setTodosRaw(prev => prev.map(t => t.id === (payload.new as TodoItem).id ? (payload.new as TodoItem) : t));
        } else if (payload.eventType === "INSERT") {
          setTodosRaw(prev => {
            if (prev.some(t => t.id === (payload.new as TodoItem).id)) return prev;
            return [...prev, payload.new as TodoItem].sort((a,b) => a.day.localeCompare(b.day) || a.time.localeCompare(b.time));
          });
        } else if (payload.eventType === "DELETE") {
          setTodosRaw(prev => prev.filter(t => t.id !== (payload.old as {id:number}).id));
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // Pulse animation for live badge
  useEffect(() => {
    const id = setInterval(() => setPulse(p => !p), 1500);
    return () => clearInterval(id);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("isAdmin");
    setIsAdmin(false);
  };

  const openModal = (id?: number) => {
    setEditId(id ?? null);
    setModalOpen(true);
  };

  const handleToggle = async (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    const done = !todo.done;
    setTodosRaw(prev => prev.map(t => t.id === id ? { ...t, done } : t));
    await supabase.from("todos").update({ done }).eq("id", id);
  };

  const handleDelete = async (id: number) => {
    setTodosRaw(prev => prev.filter(t => t.id !== id));
    await supabase.from("todos").delete().eq("id", id);
  };

  const handleSave = async (data: Omit<TodoItem,"id"|"done">) => {
    if (editId !== null) {
      setTodosRaw(prev => prev.map(t => t.id === editId ? { ...t, ...data } : t));
      await supabase.from("todos").update(data).eq("id", editId);
    } else {
      const id = nextId;
      setNextId(n => n + 1);
      const newTodo: TodoItem = { id, done: false, ...data };
      setTodosRaw(prev => [...prev, newTodo]);
      await supabase.from("todos").insert(newTodo);
    }
  };

  const handleSitClick = (q: string) => {
    setChatInitQ(q);
    setPage("chat");
  };

  const urgent = todos.filter(t => t.pri === "긴급" && !t.done).length;

  return (
    <div className="max-w-[460px] mx-auto min-h-dvh bg-slate-100 flex flex-col">
      {/* ── Top bar ── */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 pt-3.5 pb-2.5">
        <div className="flex items-start justify-between mb-2.5">
          <div>
            <h1 className="text-base font-semibold tracking-tight">
              일본 고객 방문 행사 <span className="text-slate-400 font-normal">대시보드</span>
            </h1>
            <div className="text-xs text-slate-400 mt-0.5">이든앤엘리스 행사 일정표 기준 · 핸드폰 우선 연락</div>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ml-2">
            <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 transition-opacity duration-700 ${pulse ? "opacity-100" : "opacity-30"}`} />
            운영중
          </div>
        </div>

        <div className="flex items-center justify-between">
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-lg">
                <Settings size={11} /> 관리자 모드
              </span>
              <button onClick={handleLogout}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 transition-colors">
                <LogOut size={11} /> 로그아웃
              </button>
            </div>
          ) : (
            <button onClick={() => router.push("/login")}
              className="flex items-center gap-1.5 text-xs text-white bg-blue-600 px-3 py-1.5 rounded-lg font-bold shadow-sm active:opacity-90 transition-opacity">
              🔐 관리자 로그인
            </button>
          )}
          {urgent > 0 && (
            <span className="text-xs font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
              ⚠️ 긴급 {urgent}건
            </span>
          )}
        </div>
      </div>

      {/* ── Tab bar ── */}
      <div className="sticky top-[89px] z-10 bg-white border-b border-slate-200 flex overflow-x-auto no-scrollbar">
        {TAB_ITEMS.map(t => (
          <button key={t.id} onClick={() => setPage(t.id)}
            className={`flex-none px-3 py-2.5 text-xs font-bold border-b-2 whitespace-nowrap transition-colors ${
              page === t.id
                ? "text-blue-600 border-blue-600"
                : "text-slate-400 border-transparent hover:text-slate-600"
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Body ── */}
      <div className="flex-1 overflow-y-auto pb-[58px]">
        {page === "home"     && <HomePage     todos={todos} setPage={setPage} onSitClick={handleSitClick} />}
        {page === "todo"     && <TodoPage     todos={todos} onToggle={handleToggle} onDelete={handleDelete} isAdmin={isAdmin} onOpenModal={openModal} />}
        {page === "schedule" && <SchedulePage />}
        {page === "contacts" && <ContactsPage />}
        {page === "vehicles" && <VehiclesPage />}
        {page === "chat"     && <ChatPage     initQ={chatInitQ} />}
      </div>

      {/* ── FAB: 할일 탭에서 항상 표시, 비로그인 시 로그인 페이지로 ── */}
      {page === "todo" && (
        <button
          onClick={() => isAdmin ? openModal() : router.push("/login")}
          className="fixed bottom-[80px] right-4 max-[460px]:right-[calc(50vw-210px)] w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center z-50 active:scale-95 transition-transform"
          title={isAdmin ? "할 일 추가" : "관리자 로그인 필요"}
        >
          <Plus size={26} />
        </button>
      )}

      {/* ── Bottom nav ── */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[460px] grid grid-cols-5 bg-white border-t border-slate-200 py-1.5 safe-bottom z-20">
        {NAV_ITEMS.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)}
            className={`flex flex-col items-center gap-0.5 py-1.5 px-1 rounded-xl text-xs font-semibold transition-colors ${
              page === n.id ? "text-blue-600 bg-blue-50" : "text-slate-400"
            }`}>
            <span className="text-xl leading-none">{n.icon}</span>
            {n.label}
          </button>
        ))}
      </nav>

      {/* ── Modal ── */}
      <TodoModal
        open={modalOpen}
        editId={editId}
        todos={todos}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
