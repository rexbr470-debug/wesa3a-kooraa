// أنواع البيانات الراجعة من API-Football (مبسّطة لاحتياجات التطبيق)

export interface ApiTeam {
  id: number;
  name: string;
  logo: string;
}

export interface ApiFixtureStatus {
  long: string;
  short: string; // NS, 1H, HT, 2H, FT, LIVE, PEN ...
  elapsed: number | null;
}

export interface ApiFixture {
  fixture: {
    id: number;
    date: string;
    timestamp: number;
    status: ApiFixtureStatus;
    venue: { name: string | null; city: string | null };
  };
  league: {
    id: number;
    name: string;
    logo: string;
    round: string;
  };
  teams: {
    home: ApiTeam & { winner: boolean | null };
    away: ApiTeam & { winner: boolean | null };
  };
  goals: {
    home: number | null;
    away: number | null;
  };
}

export interface ApiStandingRow {
  rank: number;
  team: ApiTeam;
  points: number;
  goalsDiff: number;
  played: number; // all.played
  win: number;
  draw: number;
  lose: number;
  form: string | null;
}

export const LIVE_STATUSES = new Set(["1H", "HT", "2H", "ET", "BT", "P", "LIVE"]);
export const FINISHED_STATUSES = new Set(["FT", "AET", "PEN"]);
export const UPCOMING_STATUSES = new Set(["NS", "TBD"]);

export interface ApiStatisticItem {
  type: string;
  value: number | string | null;
}

export interface ApiTeamStatistics {
  team: ApiTeam;
  statistics: ApiStatisticItem[];
}

export interface ApiMatchEvent {
  time: { elapsed: number; extra: number | null };
  team: ApiTeam;
  player: { id: number | null; name: string | null };
  assist: { id: number | null; name: string | null };
  type: string; // Goal, Card, Subst, Var
  detail: string;
  comments: string | null;
}
