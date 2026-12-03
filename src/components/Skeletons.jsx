export function StyleCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[#080808]/10 bg-[#FFFDF2]/75">
      <div className="relative aspect-[3/4] w-full skeleton-warm">
        <div className="absolute top-4 left-4 h-6 w-20 rounded-full bg-[#FFF9D9]/70" />
        <div className="absolute inset-x-5 bottom-5 space-y-2">
          <div className="h-5 w-1/2 rounded-full bg-[#FFF9D9]/75" />
          <div className="h-3 w-4/5 rounded-full bg-[#FFF9D9]/60" />
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3.5">
        <div className="h-3 w-20 rounded-full skeleton-warm" />
        <div className="h-3 w-12 rounded-full skeleton-warm" />
      </div>
    </div>
  );
}

export function LookCardSkeleton({ compact = false }) {
  return (
    <div
      className={`flex flex-col overflow-hidden border border-[#080808]/10 bg-[#FFFDF2]/80 ${
        compact ? 'rounded-2xl' : 'rounded-3xl'
      }`}
    >
      <div className={`relative w-full skeleton-warm ${compact ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}>
        <div
          className={`absolute rounded-full bg-[#FFF9D9]/75 ${
            compact ? 'top-2.5 left-2.5 h-4 w-14' : 'top-4 left-4 h-6 w-20'
          }`}
        />
        <div
          className={`absolute rounded-full bg-[#FFF9D9]/75 ${
            compact ? 'top-2.5 right-2.5 h-8 w-8' : 'top-4 right-4 h-10 w-10'
          }`}
        />
      </div>

      <div className={compact ? 'p-3 sm:p-3.5 space-y-2' : 'p-5 sm:p-6 space-y-3'}>
        <div className={`rounded-full skeleton-warm ${compact ? 'h-4 w-4/5' : 'h-5 w-3/4'}`} />
        <div className={`rounded-full skeleton-warm ${compact ? 'h-3 w-full' : 'h-3.5 w-full'}`} />
        {!compact && <div className="h-3.5 w-2/3 rounded-full skeleton-warm" />}
        <div
          className={`flex items-center justify-between border-t border-[#080808]/8 ${
            compact ? 'pt-2' : 'pt-3.5'
          }`}
        >
          <div className="h-3 w-16 rounded-full skeleton-warm" />
          <div className="h-3 w-12 rounded-full skeleton-warm" />
        </div>
      </div>
    </div>
  );
}

export function StyleFinderResultSkeleton() {
  return (
    <div className="pt-8 space-y-10">
      <div className="grid gap-8 rounded-3xl border border-[#080808]/10 bg-[#FFF9D9]/65 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="h-3 w-32 rounded-full skeleton-warm" />
          <div className="h-8 w-64 rounded-full skeleton-warm" />
          <div className="h-4 w-full rounded-full skeleton-warm" />
          <div className="h-4 w-4/5 rounded-full skeleton-warm" />
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4 space-y-2">
              <div className="h-2.5 w-14 rounded-full skeleton-warm" />
              <div className="h-4 w-24 rounded-full skeleton-warm" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <LookCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}

export function WishlistPageSkeleton() {
  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2.5 flex-1">
          <div className="h-3 w-28 rounded-full skeleton-warm" />
          <div className="h-6 w-56 rounded-full skeleton-warm" />
          <div className="h-4 w-80 max-w-full rounded-full skeleton-warm" />
        </div>
        <div className="h-10 w-36 rounded-full skeleton-warm" />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <LookCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}

export function ProfileDrawerSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="flex items-center gap-3.5 rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-2.5"
        >
          <div className="h-16 w-14 shrink-0 rounded-xl skeleton-warm" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-3/4 rounded-full skeleton-warm" />
            <div className="h-3 w-1/2 rounded-full skeleton-warm" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-5 space-y-3">
            <div className="h-3 w-20 rounded-full skeleton-warm" />
            <div className="h-8 w-12 rounded-full skeleton-warm" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-5 space-y-4">
            <div className="flex gap-4">
              <div className="h-32 w-24 shrink-0 rounded-2xl skeleton-warm" />
              <div className="flex-1 space-y-2.5">
                <div className="h-4 w-20 rounded-full skeleton-warm" />
                <div className="h-5 w-4/5 rounded-full skeleton-warm" />
                <div className="h-3 w-full rounded-full skeleton-warm" />
                <div className="h-3 w-2/3 rounded-full skeleton-warm" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#080808]/8 pt-3">
              <div className="h-6 w-20 rounded-full skeleton-warm" />
              <div className="flex gap-2">
                <div className="h-8 w-8 rounded-full skeleton-warm" />
                <div className="h-8 w-8 rounded-full skeleton-warm" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
