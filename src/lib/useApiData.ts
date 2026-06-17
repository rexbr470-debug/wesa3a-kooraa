import { useEffect, useRef, useState } from "react";

interface UseApiDataOptions {
  /** فترة التحديث التلقائي بالملي ثانية. لو undefined مفيش تحديث تلقائي */
  refreshMs?: number;
}

export function useApiData<T>(
  fetcher: () => Promise<T>,
  deps: unknown[],
  options: UseApiDataOptions = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  useEffect(() => {
    let cancelled = false;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    async function load(isBackground: boolean) {
      if (!isBackground) setLoading(true);
      try {
        const result = await fetcherRef.current();
        if (!cancelled) {
          setData(result);
          setError(null);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "خطأ غير معروف");
      } finally {
        if (!cancelled && !isBackground) setLoading(false);
      }
    }

    load(false);

    if (options.refreshMs) {
      intervalId = setInterval(() => load(true), options.refreshMs);
    }

    return () => {
      cancelled = true;
      if (intervalId) clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, reload: () => fetcherRef.current() };
}
