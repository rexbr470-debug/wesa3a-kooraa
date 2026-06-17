import { useMemo, useState } from "react";
import { fetchWorldCupFixtures } from "@/api/client";
import { useApiData } from "@/lib/useApiData";
import { MatchCard } from "@/components/MatchCard";
import { MatchDetailsModal } from "@/components/MatchDetailsModal";
import { MatchCardSkeleton, EmptyState, ErrorState } from "@/components/States";
import { ApiFixture } from "@/api/types";
import { isFinishedStatus, isUpcomingStatus, isLiveStatus } from "@/lib/utils";

type Filter = "all" | "upcoming" | "results";

export function WorldCupPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<ApiFixture | null>(null);

  const { data, loading, error, reload } = useApiData<{ response: ApiFixture[] }>(
    () => fetchWorldCupFixtures(2026),
    [],
    { refreshMs: 120_000 }
  );

  const fixtures = data?.response ?? [];

  const filtered = useMemo(() => {
    if (filter === "all") return fixtures;
    if (filter === "upcoming")
      return fixtures.filter(
        (f) => isUpcomingStatus(f.fixture.status.short) || isLiveStatus(f.fixture.status.short)
      );
    return fixtures.filter((f) => isFinishedStatus(f.fixture.status.short));
  }, [fixtures, filter]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <div className="rounded-2xl border border-gold/30 glow-gold bg-panel px-4 py-4 mb-4 flex items-center gap-3">
        <img
          src="https://media.api-sports.io/football/leagues/1.png"
          alt="كاس العالم"
          className="w-12 h-12 object-contain"
        />
        <div>
          <h2 className="text-lg font-bold text-textHi">كاس العالم</h2>
          <p className="text-sm text-textLo">كل المباريات السابقة والقادمة في مكان واحد</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <FilterChip label="الكل" active={filter === "all"} onClick={() => setFilter("all")} />
        <FilterChip label="القادمة" active={filter === "upcoming"} onClick={() => setFilter("upcoming")} />
        <FilterChip label="النتائج" active={filter === "results"} onClick={() => setFilter("results")} />
      </div>

      {loading && (
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          title="مفيش مباريات ظاهرة دلوقتي"
          subtitle="ده ممكن يكون لأن الباقة المجانية في api-football.com لسه ميديتش صلاحية كاملة لموسم كاس العالم 2026، أو وصلنا حد الطلبات اليومي (100 طلب). جرب تاني بعد شوية أو بعد منتصف الليل بتوقيت غرينتش."
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((f) => (
            <MatchCard key={f.fixture.id} fixture={f} onClick={() => setSelected(f)} />
          ))}
        </div>
      )}

      {selected && <MatchDetailsModal fixture={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
        active ? "bg-gold/15 border-gold text-gold" : "bg-panel border-line text-textLo"
      }`}
    >
      {label}
    </button>
  );
}
