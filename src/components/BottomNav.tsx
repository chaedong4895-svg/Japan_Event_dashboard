"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, CheckSquare, Phone, AlertTriangle } from "lucide-react";

const navItems = [
  { href: "/",          label: "홈",   icon: Home },
  { href: "/schedule",  label: "일정",  icon: Calendar },
  { href: "/tasks",     label: "업무",  icon: CheckSquare },
  { href: "/contacts",  label: "연락망", icon: Phone },
  { href: "/issues",    label: "이슈",  icon: AlertTriangle },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 safe-bottom z-40">
      <div className="flex">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-xs font-medium transition-colors ${
                active ? "text-blue-600" : "text-slate-400"
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
