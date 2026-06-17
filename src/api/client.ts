// عميل API بسيط يتصل بالـ backend الخاص بنا (proxy) بدل ما يتصل
// مباشرة بـ api-football عشان نحمي المفتاح السري.
// في بيئة التطوير المحلية: نتصل بـ /api مباشرة (vercel dev بيشغلها محلي)
// في بيئة الإنتاج (بعد النشر على Vercel): نفس الراوت /api شغال تلقائي.

const BASE = "/api";

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`فشل تحميل البيانات (${res.status}): ${text}`);
  }
  const json = await res.json();
  if (json && json._apiErrors) {
    const firstError = Object.values(json._apiErrors)[0];
    throw new Error(typeof firstError === "string" ? firstError : JSON.stringify(firstError));
  }
  return json;
}

export function fetchFixturesByLeague(leagueId: number, season: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixtures&league=${leagueId}&season=${season}`
  );
}

export function fetchFixturesByDate(date: string, leagueId?: number) {
  const leagueQ = leagueId ? `&league=${leagueId}` : "";
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixturesByDate&date=${date}${leagueQ}`
  );
}

export function fetchLiveFixtures(leagueIds?: number[]) {
  const leagueQ = leagueIds && leagueIds.length > 0 ? `&league=${leagueIds.join("-")}` : "";
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=live${leagueQ}`
  );
}

export function fetchStandings(leagueId: number, season: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=standings&league=${leagueId}&season=${season}`
  );
}

export function fetchWorldCupFixtures(season: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixtures&league=1&season=${season}`
  );
}

export function fetchFixtureStatistics(fixtureId: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixtureStatistics&fixture=${fixtureId}`
  );
}

export function fetchFixtureEvents(fixtureId: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixtureEvents&fixture=${fixtureId}`
  );
}

export function fetchFixtureLineups(fixtureId: number) {
  return getJson<{ response: any[] }>(
    `${BASE}/football?action=fixtureLineups&fixture=${fixtureId}`
  );
}
