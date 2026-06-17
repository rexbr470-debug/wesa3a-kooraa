import { LEAGUES, LeagueDef } from "@/data/leagues";

interface LeagueSelectorProps {
  selectedId: number;
  onSelect: (id: number) => void;
  /** لو true، نستثني الكاسات (كاس العالم/أبطال أوروبا) من القائمة - مفيد لصفحة الترتيب */
  leaguesOnly?: boolean;
}

export function LeagueSelector({ selectedId, onSelect, leaguesOnly }: LeagueSelectorProps) {
  const list = leaguesOnly ? LEAGUES.filter((l) => l.type === "league") : LEAGUES;

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-none px-4 py-3 -mx-4">
      {list.map((league) => (
        <LeagueChip
          key={league.id}
          league={league}
          isActive={league.id === selectedId}
          onClick={() => onSelect(league.id)}
        />
      ))}
    </div>
  );
}

function LeagueChip({
  league,
  isActive,
  onClick,
}: {
  league: LeagueDef;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 shrink-0 px-3.5 py-2 rounded-full border transition-colors whitespace-nowrap ${
        isActive
          ? "bg-brand/15 border-brand text-textHi"
          : "bg-panel border-line text-textLo hover:text-textHi hover:border-textLo/30"
      }`}
    >
      <img
        src={league.logo}
        alt={league.nameAr}
        className="w-5 h-5 object-contain"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <span className="text-sm font-semibold">{league.nameAr}</span>
    </button>
  );
}
