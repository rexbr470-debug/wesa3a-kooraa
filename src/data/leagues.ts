// تعريف الدوريات المتاحة في التطبيق
// الأرقام (id) هي معرّفات الدوريات الرسمية في API-Football
// https://www.api-football.com/documentation-v3#tag/Leagues

export interface LeagueDef {
  id: number;
  nameAr: string;
  nameEn: string;
  countryAr: string;
  flag: string; // emoji كبديل سريع لو اللوجو لسه محمّلش
  logo: string; // رابط لوجو الدوري من API-Football
  type: "league" | "cup";
  season: number;
}

// موسم افتراضي - يتحدّث تلقائياً حسب السنة الحالية فعلياً في lib/season.ts
export const CURRENT_SEASON = 2025;

export const LEAGUES: LeagueDef[] = [
  {
    id: 1,
    nameAr: "كاس العالم",
    nameEn: "World Cup",
    countryAr: "العالم",
    flag: "🌍",
    logo: "https://media.api-sports.io/football/leagues/1.png",
    type: "cup",
    season: 2026,
  },
  {
    id: 233,
    nameAr: "الدوري المصري",
    nameEn: "Egyptian Premier League",
    countryAr: "مصر",
    flag: "🇪🇬",
    logo: "https://media.api-sports.io/football/leagues/233.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 307,
    nameAr: "الدوري السعودي",
    nameEn: "Saudi Pro League",
    countryAr: "السعودية",
    flag: "🇸🇦",
    logo: "https://media.api-sports.io/football/leagues/307.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 140,
    nameAr: "الدوري الإسباني",
    nameEn: "La Liga",
    countryAr: "إسبانيا",
    flag: "🇪🇸",
    logo: "https://media.api-sports.io/football/leagues/140.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 78,
    nameAr: "الدوري الألماني",
    nameEn: "Bundesliga",
    countryAr: "ألمانيا",
    flag: "🇩🇪",
    logo: "https://media.api-sports.io/football/leagues/78.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 39,
    nameAr: "الدوري الإنجليزي",
    nameEn: "Premier League",
    countryAr: "إنجلترا",
    flag: "🏴",
    logo: "https://media.api-sports.io/football/leagues/39.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 135,
    nameAr: "الدوري الإيطالي",
    nameEn: "Serie A",
    countryAr: "إيطاليا",
    flag: "🇮🇹",
    logo: "https://media.api-sports.io/football/leagues/135.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 61,
    nameAr: "الدوري الفرنسي",
    nameEn: "Ligue 1",
    countryAr: "فرنسا",
    flag: "🇫🇷",
    logo: "https://media.api-sports.io/football/leagues/61.png",
    type: "league",
    season: CURRENT_SEASON,
  },
  {
    id: 2,
    nameAr: "دوري أبطال أوروبا",
    nameEn: "UEFA Champions League",
    countryAr: "أوروبا",
    flag: "⭐",
    logo: "https://media.api-sports.io/football/leagues/2.png",
    type: "cup",
    season: CURRENT_SEASON,
  },
];

export function getLeagueById(id: number): LeagueDef | undefined {
  return LEAGUES.find((l) => l.id === id);
}

// معرّفات كل الدوريات الكبيرة المستخدمة في فلترة "لايف" - بدون ده هتظهر مباريات
// من أي دوري صغير في العالم (كوريا، أستراليا، منغوليا..) لأن API-Football
// بيرجع كل المباريات اللايف في كل الدنيا لو معملنا فلتر دوري محدد.
export const BIG_LEAGUE_IDS = LEAGUES.map((l) => l.id);
