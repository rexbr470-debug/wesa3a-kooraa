import { useState } from "react";
import { fetchStandings } from "@/api/client";
import { useApiData } from "@/lib/useApiData";
import { LeagueSelector } from "@/components/LeagueSelector";
import { StandingsTable } from "@/components/StandingsTable";
import { EmptyState, ErrorState } from "@/components/States";
import { ApiStandingRow } from "@/api/types";
import { getLeagueById, LEAGUES } from "@/data/leagues";

export function StandingsPage() {
  const [leagueId, setLeagueId] = useState(LEAGUES.find((l) => l.type === "league")?.id ?? 233);
  const league = getLeagueById(leagueId);

  const { data, loading, error, reload } = useApiData<{
    response: { league: { standings: ApiStandingRow[][] } }[];
  }>(() => fetchStandings(leagueId, league?.season ?? 2025), [leagueId], { refreshMs: 300_000 });

  const rows = data?.response?.[0]?.league?.standings?.[0] ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <h2 className="text-lg font-bold text-textHi mb-1">جدول الترتيب</h2>
      <p className="text-sm text-textLo mb-2">شايف المتصدر وكل فريق في مكانه دلوقتي</p>

      <LeagueSelector selectedId={leagueId} onSelect={setLeagueId} leaguesOnly />

      <div className="mt-3">
        {loading && (
          <div className="bg-panel border border-line rounded-2xl p-4 space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="shimmer h-6 rounded" />
            ))}
          </div>
        )}

        {!loading && error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && rows.length === 0 && (
          <EmptyState title="جدول الترتيب لسه مش متاح لهذا الدوري" />
        )}

        {!loading && !error && rows.length > 0 && <StandingsTable rows={rows} />}
      </div>
    </div>
  );
}
