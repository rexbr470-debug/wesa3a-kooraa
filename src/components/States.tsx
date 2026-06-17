export function MatchCardSkeleton() {
  return (
    <div className="bg-panel border border-line rounded-2xl px-4 py-3.5">
      <div className="flex items-center justify-between mb-2.5">
        <div className="shimmer h-3 w-24 rounded" />
        <div className="shimmer h-3 w-12 rounded" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 flex items-center gap-2">
          <div className="shimmer w-8 h-8 rounded-full" />
          <div className="shimmer h-3 w-20 rounded" />
        </div>
        <div className="shimmer h-5 w-10 rounded" />
        <div className="flex-1 flex items-center gap-2 flex-row-reverse">
          <div className="shimmer w-8 h-8 rounded-full" />
          <div className="shimmer h-3 w-20 rounded" />
        </div>
      </div>
    </div>
  );
}

export function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-3 opacity-40">
        <circle cx="24" cy="24" r="20" stroke="#8aa0ad" strokeWidth="1.5" />
        <path d="M24 16v10M24 32h.01" stroke="#8aa0ad" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="text-textHi font-semibold">{title}</p>
      {subtitle && <p className="text-textLo text-sm mt-1">{subtitle}</p>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="mb-3 opacity-60">
        <circle cx="24" cy="24" r="20" stroke="#e64545" strokeWidth="1.5" />
        <path d="M17 17l14 14M31 17 17 31" stroke="#e64545" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="text-textHi font-semibold">حصل خطأ في تحميل البيانات</p>
      <p className="text-textLo text-sm mt-1 max-w-xs">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-5 py-2 rounded-lg bg-brand/15 text-brand text-sm font-semibold hover:bg-brand/25 transition-colors"
        >
          إعادة المحاولة
        </button>
      )}
    </div>
  );
}
