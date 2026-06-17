import { useMemo, useState } from "react";
import { fetchFixturesByLeague } from "@/api/client";
import { useApiData } from "@/lib/useApiData";
import { LeagueSelector } from "@/components/LeagueSelector";
import { MatchCard } from "@/components/MatchCard";
import { MatchDetailsModal } from "@/components/MatchDetailsModal";
import { MatchCardSkeleton, EmptyState, ErrorState } from "@/components/States";
import { ApiFixture } from "@/api/types";
import { getLeagueById, LEAGUES } from "@/data/leagues";
import { dateKey, formatMatchDate } from "@/lib/utils";

export function MatchesPage() {
  const [leagueId, setLeagueId] = useState(LEAGUES.find((l) => l.type === "league")?.id ?? 233);
  const [selected, setSelected] = useState<ApiFixture | null>(null);
  const league = getLeagueById(leagueId);

  const { data, loading, error, reload } = useApiData<{ response: ApiFixture[] }>(
    () => fetchFixturesByLeague(leagueId, league?.season ?? 2025),
    [leagueId],
    { refreshMs: 120_000 }
  );

  const grouped = useMemo(() => {
    const fixtures = data?.response ?? [];
    const map = new Map<string, ApiFixture[]>();
    for (const f of fixtures) {
      const key = dateKey(f.fixture.timestamp);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    }
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  }, [data]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <h2 className="text-lg font-bold text-textHi mb-1">المباريات</h2>
      <p className="text-sm text-textLo mb-2">اختار الدوري عشان تشوف كل مواعيده ونتايجه</p>

      <LeagueSelector selectedId={leagueId} onSelect={setLeagueId} leaguesOnly />

      <div className="mt-3">
        {loading && (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <MatchCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && error && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && grouped.length === 0 && (
          <EmptyState
            title="مفيش مباريات متاحة لهذا الدوري حاليًا"
            subtitle="جرب دوري تاني، أو ممكن نكون وصلنا حد الطلبات اليومي (100 طلب) في الباقة المجانية"
          />
        )}

        {!loading &&
          !error &&
          grouped.map(([key, fixtures]) => (
            <div key={key} className="mb-6">
              <h3 className="text-sm font-semibold text-textLo mb-2.5 px-1">
                {formatMatchDate(fixtures[0].fixture.timestamp)}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {fixtures.map((f) => (
                  <MatchCard key={f.fixture.id} fixture={f} onClick={() => setSelected(f)} />
                ))}
              </div>
            </div>
          ))}
      </div>

      {selected && <MatchDetailsModal fixture={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
