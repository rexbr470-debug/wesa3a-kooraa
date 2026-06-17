import type { ReactNode } from "react";

interface BottomNavProps {
  active: "live" | "matches" | "worldcup" | "standings";
  onNavigate: (tab: "live" | "matches" | "worldcup" | "standings") => void;
}

const ITEMS: { key: BottomNavProps["active"]; label: string; icon: ReactNode }[] = [
  {
    key: "live",
    label: "لايف",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3.5" fill="currentColor" />
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      </svg>
    ),
  },
  {
    key: "matches",
    label: "المباريات",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2.5" y="4" width="15" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2.5 8h15" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6.5 2.5v3M13.5 2.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: "worldcup",
    label: "كاس العالم",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M6 3h8l-1 6c-.5 2-1.8 3-3 3s-2.5-1-3-3L6 3Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 12v3M7 17h6M7 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 4.5H3.5c0 2.5 1 4 2.8 4.3M14 4.5h2.5c0 2.5-1 4-2.8 4.3" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    key: "standings",
    label: "الترتيب",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 17V10M9 17V3M15 17v6.5M15 9.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M2 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0a1729]/97 backdrop-blur border-t border-line"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch justify-between px-2">
        {ITEMS.map((item) => {
          const isActive = active === item.key;
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`flex-1 flex flex-col items-center gap-1 py-2.5 transition-colors ${
                isActive ? "text-brand" : "text-textLo"
              }`}
            >
              {item.icon}
              <span className="text-[11px] font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
