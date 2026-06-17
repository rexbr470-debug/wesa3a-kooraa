import { ApiStandingRow } from "@/api/types";

interface StandingsTableProps {
  rows: ApiStandingRow[];
}

export function StandingsTable({ rows }: StandingsTableProps) {
  return (
    <div className="bg-panel border border-line rounded-2xl overflow-hidden">
      <div className="grid grid-cols-[28px_1fr_28px_28px_28px_36px] sm:grid-cols-[32px_1fr_32px_32px_32px_32px_44px] gap-1 px-3 py-2.5 text-[11px] text-textLo font-semibold border-b border-line">
        <span>#</span>
        <span>الفريق</span>
        <span className="text-center">لعب</span>
        <span className="hidden sm:block text-center">ف</span>
        <span className="hidden sm:block text-center">ت</span>
        <span className="hidden sm:block text-center">خ</span>
        <span className="text-center">نقاط</span>
      </div>
      {rows.map((row, idx) => (
        <StandingRowItem key={row.team.id} row={row} highlight={idx < 4} relegation={idx >= rows.length - 3} />
      ))}
    </div>
  );
}

function StandingRowItem({
  row,
  highlight,
  relegation,
}: {
  row: ApiStandingRow;
  highlight: boolean;
  relegation: boolean;
}) {
  return (
    <div className="grid grid-cols-[28px_1fr_28px_28px_28px_36px] sm:grid-cols-[32px_1fr_32px_32px_32px_32px_44px] gap-1 px-3 py-2.5 items-center border-b border-line/50 last:border-0">
      <span
        className={`text-xs font-bold font-mono-nums w-5 h-5 rounded flex items-center justify-center ${
          highlight ? "bg-brand/20 text-brand" : relegation ? "bg-live/15 text-live" : "text-textLo"
        }`}
      >
        {row.rank}
      </span>
      <div className="flex items-center gap-2 min-w-0">
        <img src={row.team.logo} alt={row.team.name} className="w-5 h-5 object-contain shrink-0" loading="lazy" />
        <span className="text-sm text-textHi truncate">{row.team.name}</span>
      </div>
      <span className="text-center text-xs text-textLo font-mono-nums">{row.played}</span>
      <span className="hidden sm:block text-center text-xs text-textLo font-mono-nums">{row.win}</span>
      <span className="hidden sm:block text-center text-xs text-textLo font-mono-nums">{row.draw}</span>
      <span className="hidden sm:block text-center text-xs text-textLo font-mono-nums">{row.lose}</span>
      <span className="text-center text-sm font-bold text-textHi font-mono-nums">{row.points}</span>
    </div>
  );
}
