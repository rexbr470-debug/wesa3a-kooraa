import { useEffect, useState } from "react";
import { fetchFixtureStatistics, fetchFixtureEvents } from "@/api/client";
import { ApiFixture, ApiTeamStatistics, ApiMatchEvent } from "@/api/types";
import { isLiveStatus, isFinishedStatus, statusLabelAr } from "@/lib/utils";

interface MatchDetailsModalProps {
  fixture: ApiFixture;
  onClose: () => void;
}

// تسميات الإحصائيات بالعربي - الـ API بيرجعها بالإنجليزي فبنحولها هنا
const STAT_LABELS_AR: Record<string, string> = {
  "Shots on Goal": "تسديدات على المرمى",
  "Shots off Goal": "تسديدات خارج المرمى",
  "Total Shots": "إجمالي التسديدات",
  "Blocked Shots": "تسديدات محجوبة",
  "Shots insidebox": "تسديدات داخل المنطقة",
  "Shots outsidebox": "تسديدات خارج المنطقة",
  Fouls: "الأخطاء",
  "Corner Kicks": "ركلات الركنية",
  Offsides: "التسلل",
  "Ball Possession": "الاستحواذ",
  "Yellow Cards": "كروت صفراء",
  "Red Cards": "كروت حمراء",
  "Goalkeeper Saves": "تصديات الحارس",
  "Total passes": "إجمالي التمريرات",
  "Passes accurate": "تمريرات صحيحة",
  "Passes %": "دقة التمرير",
  expected_goals: "الأهداف المتوقعة (xG)",
};

export function MatchDetailsModal({ fixture, onClose }: MatchDetailsModalProps) {
  const [stats, setStats] = useState<ApiTeamStatistics[] | null>(null);
  const [events, setEvents] = useState<ApiMatchEvent[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"stats" | "events">("events");

  const live = isLiveStatus(fixture.fixture.status.short);
  const finished = isFinishedStatus(fixture.fixture.status.short);
  const hasDetails = live || finished;

  useEffect(() => {
    if (!hasDetails) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all([
      fetchFixtureStatistics(fixture.fixture.id).catch(() => ({ response: [] })),
      fetchFixtureEvents(fixture.fixture.id).catch(() => ({ response: [] })),
    ])
      .then(([statsRes, eventsRes]) => {
        if (cancelled) return;
        setStats(statsRes.response ?? []);
        setEvents(eventsRes.response ?? []);
        if ((eventsRes.response ?? []).length === 0 && (statsRes.response ?? []).length > 0) {
          setTab("stats");
        }
      })
      .catch((e) => !cancelled && setError(e instanceof Error ? e.message : "خطأ غير معروف"))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [fixture.fixture.id, hasDetails]);

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/70 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-panel w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[85vh] overflow-y-auto border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* الهيدر بنتيجة المباراة */}
        <div className="sticky top-0 bg-panel border-b border-line px-4 py-3.5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs text-textLo">{fixture.league.name} - {fixture.league.round}</span>
            <button onClick={onClose} className="text-textLo hover:text-textHi p-1">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="flex items-center justify-between">
            <TeamHeader name={fixture.teams.home.name} logo={fixture.teams.home.logo} />
            <div className="flex flex-col items-center px-3">
              <div className="font-mono-nums text-2xl font-bold text-textHi">
                {fixture.goals.home ?? 0} - {fixture.goals.away ?? 0}
              </div>
              {live && (
                <span className="text-live text-xs font-bold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-live animate-pulseLive" />
                  {statusLabelAr(fixture.fixture.status.short, fixture.fixture.status.elapsed)}
                </span>
              )}
              {finished && <span className="text-textLo text-xs mt-0.5">انتهت المباراة</span>}
            </div>
            <TeamHeader name={fixture.teams.away.name} logo={fixture.teams.away.logo} reverse />
          </div>
        </div>

        {!hasDetails ? (
          <div className="px-4 py-10 text-center">
            <p className="text-textHi font-semibold">المباراة لسه ميبداتش</p>
            <p className="text-textLo text-sm mt-1">الإحصائيات والأحداث تظهر أول ما المباراة تبدأ</p>
          </div>
        ) : (
          <>
            <div className="flex border-b border-line px-4">
              <TabButton label="الأحداث" active={tab === "events"} onClick={() => setTab("events")} />
              <TabButton label="الإحصائيات" active={tab === "stats"} onClick={() => setTab("stats")} />
            </div>

            <div className="px-4 py-4">
              {loading && (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="shimmer h-5 rounded" />
                  ))}
                </div>
              )}

              {!loading && error && (
                <p className="text-textLo text-sm text-center py-6">{error}</p>
              )}

              {!loading && !error && tab === "events" && (
                <EventsList events={events ?? []} homeTeamId={fixture.teams.home.id} />
              )}

              {!loading && !error && tab === "stats" && (
                <StatsList stats={stats ?? []} />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TeamHeader({ name, logo, reverse }: { name: string; logo: string; reverse?: boolean }) {
  return (
    <div className={`flex-1 flex items-center gap-2 min-w-0 ${reverse ? "flex-row-reverse text-left" : ""}`}>
      <img src={logo} alt={name} className="w-9 h-9 object-contain shrink-0" />
      <span className="text-sm font-semibold text-textHi truncate">{name}</span>
    </div>
  );
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors ${
        active ? "border-brand text-brand" : "border-transparent text-textLo"
      }`}
    >
      {label}
    </button>
  );
}

function EventsList({ events, homeTeamId }: { events: ApiMatchEvent[]; homeTeamId: number }) {
  if (events.length === 0) {
    return <p className="text-textLo text-sm text-center py-6">لسه مفيش أحداث مسجّلة للمباراة دي</p>;
  }
  return (
    <div className="space-y-2.5">
      {events.map((ev, i) => {
        const isHome = ev.team.id === homeTeamId;
        const icon = eventIcon(ev.type, ev.detail);
        return (
          <div
            key={i}
            className={`flex items-center gap-2 text-sm ${isHome ? "" : "flex-row-reverse text-left"}`}
          >
            <span className="font-mono-nums text-xs text-textLo w-9 shrink-0 text-center">
              {ev.time.elapsed}{ev.time.extra ? `+${ev.time.extra}` : ""}'
            </span>
            <span className="shrink-0">{icon}</span>
            <span className="text-textHi truncate">{ev.player.name ?? "—"}</span>
            {ev.assist.name && (
              <span className="text-textLo text-xs truncate">({ev.assist.name})</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function eventIcon(type: string, detail: string) {
  if (type === "Goal") return <span title={detail}>⚽</span>;
  if (type === "Card" && detail.toLowerCase().includes("yellow"))
    return <span className="inline-block w-2.5 h-3.5 bg-yellow-400 rounded-[2px]" title={detail} />;
  if (type === "Card" && detail.toLowerCase().includes("red"))
    return <span className="inline-block w-2.5 h-3.5 bg-live rounded-[2px]" title={detail} />;
  if (type === "subst") return <span title="تبديل">🔄</span>;
  if (type === "Var") return <span title="VAR">📺</span>;
  return <span>•</span>;
}

function StatsList({ stats }: { stats: ApiTeamStatistics[] }) {
  if (stats.length < 2) {
    return <p className="text-textLo text-sm text-center py-6">إحصائيات المباراة دي لسه مش متاحة - جرّب تاني بعد شوية</p>;
  }
  const [home, away] = stats;
  const types = home.statistics.map((s) => s.type);

  return (
    <div className="space-y-4">
      {types.map((type, idx) => {
        const homeVal = home.statistics[idx]?.value;
        const awayVal = away.statistics[idx]?.value;
        const homeNum = parsePercentOrNumber(homeVal);
        const awayNum = parsePercentOrNumber(awayVal);
        const total = homeNum + awayNum || 1;
        const homePct = (homeNum / total) * 100;

        return (
          <div key={type}>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-mono-nums font-bold text-textHi">{homeVal ?? "0"}</span>
              <span className="text-textLo">{STAT_LABELS_AR[type] ?? type}</span>
              <span className="font-mono-nums font-bold text-textHi">{awayVal ?? "0"}</span>
            </div>
            <div className="flex h-1.5 rounded-full overflow-hidden bg-line">
              <div className="bg-brand" style={{ width: `${homePct}%` }} />
              <div className="bg-gold" style={{ width: `${100 - homePct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function parsePercentOrNumber(value: string | number | null): number {
  if (value === null) return 0;
  if (typeof value === "number") return value;
  const cleaned = value.replace("%", "").trim();
  const num = Number(cleaned);
  return Number.isNaN(num) ? 0 : num;
}
