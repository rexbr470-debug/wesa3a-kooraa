import { useState } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { LivePage } from "@/pages/LivePage";
import { MatchesPage } from "@/pages/MatchesPage";
import { WorldCupPage } from "@/pages/WorldCupPage";
import { StandingsPage } from "@/pages/StandingsPage";

type Tab = "live" | "matches" | "worldcup" | "standings";

// رابط تطبيقك التاني اللي بيعرض المباريات - غيّره هنا برابطك الحقيقي
const OTHER_APP_URL = "https://example.com";

export default function App() {
  const [tab, setTab] = useState<Tab>("live");

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Header active={tab} onNavigate={setTab} />

      <main className="flex-1 pb-20 md:pb-8">
        {tab === "live" && <LivePage />}
        {tab === "matches" && <MatchesPage />}
        {tab === "worldcup" && <WorldCupPage />}
        {tab === "standings" && <StandingsPage />}
      </main>

      {/* زرار التنقل لتطبيقك التاني اللي بيعرض الماتشات */}
      <a
        href={OTHER_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-6 left-4 z-40 flex items-center gap-2 bg-gold text-[#1a1408] px-4 py-2.5 rounded-full shadow-lg font-bold text-sm hover:brightness-110 transition"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3 11 8 6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        شاشة المباريات
      </a>

      <BottomNav active={tab} onNavigate={setTab} />
    </div>
  );
}
