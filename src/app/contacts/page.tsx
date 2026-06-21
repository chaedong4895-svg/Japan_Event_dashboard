"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import { contacts, vehicles } from "@/data";
import { Phone, Search, Bus, Car, Star } from "lucide-react";

const ROLE_GROUPS = [
  { label: "전체", value: "all" },
  { label: "총괄", value: "총괄" },
  { label: "담당자", value: "담당" },
  { label: "통역", value: "통역" },
  { label: "이동", value: "이동" },
  { label: "식사", value: "식사" },
];

export default function ContactsPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [tab, setTab] = useState<"contacts" | "vehicles">("contacts");

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    const searchMatch =
      !q ||
      c.name.includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.company.includes(q) ||
      c.keywords.includes(q);

    const roleMatch =
      roleFilter === "all" || c.standardRole.includes(roleFilter) || c.role.includes(roleFilter);

    return searchMatch && roleMatch;
  });

  return (
    <div className="pb-20">
      <div className="bg-slate-900 text-white px-4 pt-10 pb-4">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <Phone size={20} /> 연락망
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">담당자 · 차량 · 긴급연락</p>

        {/* Tabs */}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setTab("contacts")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              tab === "contacts" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300"
            }`}
          >
            담당자 연락망
          </button>
          <button
            onClick={() => setTab("vehicles")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              tab === "vehicles" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300"
            }`}
          >
            차량 정보
          </button>
        </div>
      </div>

      {tab === "contacts" ? (
        <>
          {/* Search & filter */}
          <div className="bg-white border-b border-slate-100 sticky top-0 z-10 px-4 pt-3 pb-3 space-y-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="이름, 역할, 키워드 검색..."
                className="w-full bg-slate-100 rounded-full pl-8 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {ROLE_GROUPS.map((r) => (
                <button
                  key={r.value}
                  onClick={() => setRoleFilter(r.value)}
                  className={`shrink-0 text-xs px-3 py-1.5 rounded-full transition-colors ${
                    roleFilter === r.value ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 py-4 space-y-3">
            {/* Emergency contacts pinned */}
            {!search && roleFilter === "all" && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                <p className="text-xs font-semibold text-red-700 mb-2 flex items-center gap-1">
                  <Star size={12} /> 긴급 연락 우선순위
                </p>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-800">1차: 황제 책임 (기아 총괄)</span>
                    <span className="text-slate-500">DB 등록 예정</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-800">2차: 곽승호 실장 (대행사 총괄)</span>
                    <span className="text-slate-500">DB 등록 예정</span>
                  </div>
                </div>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center text-slate-400 py-12 text-sm">검색 결과 없음</div>
            ) : (
              filtered.map((c) => (
                <div key={c.id} className="bg-white rounded-xl border border-slate-100 p-3.5">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.title} · {c.company}</p>
                    </div>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                      {c.role}
                    </span>
                  </div>

                  <div className="space-y-1 mt-2">
                    {c.phone ? (
                      <a
                        href={`tel:${c.phone}`}
                        className="flex items-center gap-2 bg-green-50 text-green-700 rounded-lg px-3 py-2 text-sm font-medium active:scale-95 transition-transform"
                      >
                        <Phone size={14} />
                        {c.phone}
                      </a>
                    ) : (
                      <div className="flex items-center gap-2 bg-slate-50 text-slate-400 rounded-lg px-3 py-2 text-xs">
                        <Phone size={14} />
                        핸드폰 번호 입력 필요
                      </div>
                    )}
                  </div>

                  {c.notes && (
                    <p className="text-xs text-slate-400 mt-1.5 italic">{c.notes}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="px-4 py-4 space-y-3">
          {vehicles.map((v) => (
            <div key={v.id} className="bg-white rounded-xl border border-slate-100 p-4">
              <div className="flex items-center gap-2 mb-2">
                {v.type.includes("버스") ? (
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Bus size={16} className="text-blue-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Car size={16} className="text-purple-600" />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-800">{v.type}</p>
                  <p className="text-xs text-slate-500">{v.number !== "-" ? v.number : "번호 미정"} · {v.group}</p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">기사/관리자</span>
                  <span className="font-medium">{v.driver || "-"}</span>
                </div>
                {v.driverPhone && (
                  <a
                    href={`tel:${v.driverPhone}`}
                    className="flex items-center justify-between bg-green-50 text-green-700 rounded-lg px-2 py-1.5 font-medium"
                  >
                    <span className="flex items-center gap-1"><Phone size={12} /> 전화</span>
                    <span>{v.driverPhone}</span>
                  </a>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-400">정원</span>
                  <span>{v.capacity}명</span>
                </div>
                {v.rentalPeriod && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">대여 기간</span>
                    <span>{v.rentalPeriod}</span>
                  </div>
                )}
              </div>

              {v.assignedPassengers.length > 0 && (
                <div className="mt-2 pt-2 border-t border-slate-100">
                  <p className="text-xs text-slate-400 mb-1">탑승 그룹</p>
                  <div className="flex flex-wrap gap-1">
                    {v.assignedPassengers.map((p) => (
                      <span key={p} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{p}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
