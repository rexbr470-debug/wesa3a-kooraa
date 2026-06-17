// Vercel Serverless Function — يعمل كـ "بروكسي" آمن بين تطبيقك وAPI-Football.
// المفتاح السري بيتقرأ من متغيرات البيئة (Environment Variables) على Vercel،
// مش مكتوب في الكود، فمستخدم التطبيق (أو أي حد يفتح ملف APK) مش هيقدر يشوفه أبداً.
//
// لازم تضيف على Vercel متغير بيئة اسمه: FOOTBALL_API_KEY
// (هنشرح الخطوات بالتفصيل في الرسالة الأخيرة)

const API_BASE = "https://v3.football.api-sports.io";

// كاش بسيط في الذاكرة لتقليل عدد الطلبات لـ API-Football (محدودة بـ 100/يوم في الباقة المجانية)
const cache = new Map();
const CACHE_TTL_LIVE = 60 * 1000; // دقيقة واحدة للمباريات اللايف
const CACHE_TTL_NORMAL = 10 * 60 * 1000; // 10 دقايق لباقي البيانات (جداول، مواعيد مستقبلية)

function getCacheTTL(action) {
  return action === "live" ? CACHE_TTL_LIVE : CACHE_TTL_NORMAL;
}

export default async function handler(req, res) {
  // السماح بطلبات من أي مصدر (الموقع + تطبيق الموبايل المُغلّف)
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const apiKey = process.env.FOOTBALL_API_KEY;
  if (!apiKey) {
    res.status(500).json({
      error: "FOOTBALL_API_KEY غير مُعرّف في إعدادات Vercel. راجع تعليمات النشر.",
    });
    return;
  }

  const { action, league, season, date, team, fixture } = req.query;

  let endpoint = "";
  const params = new URLSearchParams();

  switch (action) {
    case "fixtures":
      endpoint = "/fixtures";
      if (league) params.set("league", String(league));
      if (season) params.set("season", String(season));
      break;
    case "fixturesByDate":
      endpoint = "/fixtures";
      if (date) params.set("date", String(date));
      if (league) params.set("league", String(league));
      break;
    case "live":
      endpoint = "/fixtures";
      // league ممكن يكون رقم واحد أو أرقام متفصلة بفاصلة (مثال: "1-39-140-233")
      params.set("live", league ? String(league) : "all");
      break;
    case "standings":
      endpoint = "/standings";
      if (league) params.set("league", String(league));
      if (season) params.set("season", String(season));
      break;
    case "teamFixtures":
      endpoint = "/fixtures";
      if (team) params.set("team", String(team));
      if (season) params.set("season", String(season));
      break;
    case "fixtureStatistics":
      endpoint = "/fixtures/statistics";
      if (fixture) params.set("fixture", String(fixture));
      break;
    case "fixtureEvents":
      endpoint = "/fixtures/events";
      if (fixture) params.set("fixture", String(fixture));
      break;
    case "fixtureLineups":
      endpoint = "/fixtures/lineups";
      if (fixture) params.set("fixture", String(fixture));
      break;
    default:
      res.status(400).json({ error: "action غير معروف" });
      return;
  }

  const cacheKey = `${endpoint}?${params.toString()}`;
  const cached = cache.get(cacheKey);
  const ttl = getCacheTTL(action);
  if (cached && Date.now() - cached.time < ttl) {
    res.setHeader("X-Cache", "HIT");
    res.status(200).json(cached.data);
    return;
  }

  try {
    const upstream = await fetch(`${API_BASE}${endpoint}?${params.toString()}`, {
      headers: {
        "x-apisports-key": apiKey,
      },
    });

    if (!upstream.ok) {
      const text = await upstream.text();
      res.status(upstream.status).json({ error: "خطأ من مصدر البيانات", detail: text });
      return;
    }

    const data = await upstream.json();

    // API-Football بيرجع كود 200 حتى لو فيه مشكلة (حد الطلبات، باراميتر غلط، إلخ)
    // والمشكلة تكون متوصّفة جوه data.errors - نمررها زي ما هي للفرونت اند
    // عشان نعرف نوضح للمستخدم السبب الحقيقي بدل ما نقول "مفيش بيانات" بس.
    if (data.errors && Object.keys(data.errors).length > 0) {
      res.setHeader("X-Cache", "MISS");
      res.status(200).json({ ...data, _apiErrors: data.errors });
      return;
    }

    cache.set(cacheKey, { data, time: Date.now() });
    res.setHeader("X-Cache", "MISS");
    res.status(200).json(data);
  } catch (err) {
    res.status(502).json({ error: "تعذر الاتصال بمصدر البيانات", detail: String(err) });
  }
}
