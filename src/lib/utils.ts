// دوال مساعدة عامة

export function formatMatchTime(timestamp: number): string {
  const d = new Date(timestamp * 1000);
  return d.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Cairo",
  });
}

export function formatMatchDate(timestamp: number): string {
  const d = new Date(timestamp * 1000);
  return d.toLocaleDateString("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Africa/Cairo",
  });
}

export function dateKey(timestamp: number): string {
  const d = new Date(timestamp * 1000);
  // مفتاح فريد لليوم بتوقيت القاهرة لتجميع المباريات تحت كل يوم
  return d.toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" }); // YYYY-MM-DD
}

export function todayCairoISO(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Cairo" });
}

export function isLiveStatus(short: string): boolean {
  return ["1H", "HT", "2H", "ET", "BT", "P", "LIVE"].includes(short);
}

export function isFinishedStatus(short: string): boolean {
  return ["FT", "AET", "PEN"].includes(short);
}

export function isUpcomingStatus(short: string): boolean {
  return ["NS", "TBD", "PST"].includes(short);
}

export function statusLabelAr(short: string, elapsed: number | null): string {
  if (short === "NS") return "لم تبدأ";
  if (short === "HT") return "استراحة";
  if (short === "FT") return "انتهت";
  if (short === "AET") return "انتهت (إ.ق)";
  if (short === "PEN") return "انتهت (ركلات ترجيح)";
  if (short === "PST") return "مؤجلة";
  if (short === "CANC") return "ملغاة";
  if (["1H", "2H", "ET", "LIVE"].includes(short)) return elapsed ? `${elapsed}'` : "جارية";
  return short;
}
