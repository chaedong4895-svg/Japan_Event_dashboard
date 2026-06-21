type Status =
  | "준비 전" | "준비 중" | "준비 완료" | "진행 중" | "완료" | "후속조치 필요"
  | "미착수" | "확인 필요" | "보류" | "취소"
  | "신규" | "조치 중" | "확인 대기" | "해결 완료"
  | "긴급" | "높음" | "중간" | "보통" | "낮음";

const colorMap: Record<Status, string> = {
  "준비 전":      "bg-slate-100 text-slate-600",
  "준비 중":      "bg-yellow-100 text-yellow-700",
  "준비 완료":    "bg-blue-100 text-blue-700",
  "진행 중":      "bg-indigo-100 text-indigo-700",
  "완료":         "bg-green-100 text-green-700",
  "후속조치 필요": "bg-orange-100 text-orange-700",
  "미착수":       "bg-slate-100 text-slate-500",
  "확인 필요":    "bg-yellow-100 text-yellow-700",
  "보류":         "bg-slate-100 text-slate-500",
  "취소":         "bg-red-50 text-red-400 line-through",
  "신규":         "bg-red-100 text-red-700",
  "조치 중":      "bg-yellow-100 text-yellow-700",
  "확인 대기":    "bg-orange-100 text-orange-700",
  "해결 완료":    "bg-green-100 text-green-700",
  "긴급":         "bg-red-100 text-red-700",
  "높음":         "bg-orange-100 text-orange-700",
  "중간":         "bg-yellow-100 text-yellow-700",
  "보통":         "bg-blue-50 text-blue-600",
  "낮음":         "bg-slate-100 text-slate-500",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colorMap[status] ?? "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}
