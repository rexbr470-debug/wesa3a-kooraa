import { ApiFixture } from "@/api/types";
import { formatMatchTime, isLiveStatus, isFinishedStatus, statusLabelAr } from "@/lib/utils";

interface MatchCardProps {
  fixture: ApiFixture;
  onClick?: () => void;
}

export function MatchCard({ fixture, onClick }: MatchCardProps) {
  const { fixture: f, teams, goals, league } = fixture;
  const live = isLiveStatus(f.status.short);
  const finished = isFinishedStatus(f.status.short);
  const showScore = live || finished;

  return (
    <div
      onClick={onClick}
      className={`card-hover bg-panel border rounded-2xl px-4 py-3.5 ${
        live ? "border-live/40 glow-live" : "border-line"
      } ${onClick ? "cursor-pointer" : ""}`}
    >
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-textLo text-xs">
          <img src={league.logo} alt={league.name} className="w-4 h-4 object-contain" loading="lazy" />
          <span className="truncate max-w-[140px]">{league.round}</span>
        </div>
        {live ? (
          <div className="flex items-center gap-1.5 text-live text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-live animate-pulseLive" />
            {statusLabelAr(f.status.short, f.status.elapsed)}
          </div>
        ) : (
          <span className="text-textLo text-xs font-mono-nums">
            {finished ? "انتهت" : formatMatchTime(f.timestamp)}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        <TeamRow name={teams.home.name} logo={teams.home.logo} winner={teams.home.winner} align="right" />

        <div className="flex flex-col items-center px-2 shrink-0">
          {showScore ? (
            <div className="font-mono-nums text-xl font-bold text-textHi flex items-center gap-1.5">
              <span>{goals.home ?? 0}</span>
              <span className="text-textLo text-sm">-</span>
              <span>{goals.away ?? 0}</span>
            </div>
          ) : (
            <span className="font-mono-nums text-sm text-textLo">VS</span>
          )}
        </div>

        <TeamRow name={teams.away.name} logo={teams.away.logo} winner={teams.away.winner} align="left" />
      </div>
    </div>
  );
}

function TeamRow({
  name,
  logo,
  winner,
  align,
}: {
  name: string;
  logo: string;
  winner: boolean | null;
  align: "right" | "left";
}) {
  return (
    <div className={`flex-1 flex items-center gap-2 min-w-0 ${align === "right" ? "" : "flex-row-reverse text-left"}`}>
      <img src={logo} alt={name} className="w-8 h-8 object-contain shrink-0" loading="lazy" />
      <span
        className={`text-sm font-semibold truncate ${
          winner ? "text-textHi" : "text-textLo"
        }`}
      >
        {name}
      </span>
    </div>
  );
}
