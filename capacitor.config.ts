import type { CapacitorConfig } from "@capacitor/cli";

// ملاحظة: غيّر "url" بالرابط الحقيقي لموقعك بعد نشره على Vercel
// مثال: https://wesa3a-koora.vercel.app
const config: CapacitorConfig = {
  appId: "com.wesa3a.koora",
  appName: "وصلة كورة",
  webDir: "dist",
  server: {
    url: "https://REPLACE-WITH-YOUR-VERCEL-URL.vercel.app",
    androidScheme: "https",
  },
  android: {
    backgroundColor: "#08111f",
  },
};

export default config;
