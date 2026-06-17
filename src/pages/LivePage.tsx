import { useState } from "react";
import { fetchLiveFixtures } from "@/api/client";
import { useApiData } from "@/lib/useApiData";
import { MatchCard } from "@/components/MatchCard";
import { MatchDetailsModal } from "@/components/MatchDetailsModal";
import { MatchCardSkeleton, EmptyState, ErrorState } from "@/components/States";
import { ApiFixture } from "@/api/types";
import { BIG_LEAGUE_IDS } from "@/data/leagues";

export function LivePage() {
  const [selected, setSelected] = useState<ApiFixture | null>(null);
  const { data, loading, error, reload } = useApiData<{ response: ApiFixture[] }>(
    () => fetchLiveFixtures(BIG_LEAGUE_IDS),
    [],
    { refreshMs: 60_000 } // تحديث كل دقيقة - تماشياً مع طلب "لايف كل دقيقة"
  );

  const fixtures = data?.response ?? [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-textHi flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-live animate-pulseLive" />
          مباريات لايف الآن
        </h2>
        <span className="text-xs text-textLo">يتحدث تلقائيًا كل دقيقة</span>
      </div>

      {loading && (
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && fixtures.length === 0 && (
        <EmptyState
          title="مفيش مباريات لايف في الدوريات الكبيرة دلوقتي"
          subtitle="بنعرض بس مباريات الدوريات المختارة (مصري، سعودي، كاس العالم، أوروبا الكبار) - تابع تبويب المباريات لمواعيد اليوم"
        />
      )}

      {!loading && !error && fixtures.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {fixtures.map((f) => (
            <MatchCard key={f.fixture.id} fixture={f} onClick={() => setSelected(f)} />
          ))}
        </div>
      )}

      {selected && <MatchDetailsModal fixture={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
