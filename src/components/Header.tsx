import { useState } from "react";

interface HeaderProps {
  active: "live" | "matches" | "worldcup" | "standings";
  onNavigate: (tab: "live" | "matches" | "worldcup" | "standings") => void;
}

const NAV_ITEMS: { key: HeaderProps["active"]; label: string }[] = [
  { key: "live", label: "لايف" },
  { key: "matches", label: "المباريات" },
  { key: "worldcup", label: "كاس العالم" },
  { key: "standings", label: "الترتيب" },
];

export function Header({ active, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#08111f]/95 backdrop-blur border-b border-line pitch-lines">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="14" stroke="#1fae64" strokeWidth="2" />
            <path
              d="M15 4 L19 8 L17 13 L13 13 L11 8 Z"
              fill="#d9a83b"
            />
            <path d="M15 4 V1" stroke="#1fae64" strokeWidth="1.5" />
          </svg>
          <div>
            <h1 className="text-lg font-bold leading-none text-textHi">وصلة كورة</h1>
            <p className="text-[10px] text-textLo leading-none mt-0.5">لايف بدون تقطيع</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                active === item.key
                  ? "bg-brand/15 text-brand"
                  : "text-textLo hover:text-textHi hover:bg-panel2"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="md:hidden text-textHi p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="القائمة"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-line px-4 py-2 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                onNavigate(item.key);
                setMenuOpen(false);
              }}
              className={`text-right px-3 py-2.5 rounded-lg text-sm font-semibold ${
                active === item.key
                  ? "bg-brand/15 text-brand"
                  : "text-textLo hover:text-textHi hover:bg-panel2"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
