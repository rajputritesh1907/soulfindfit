import { SlidersHorizontal, X } from 'lucide-react';
import { LookCard } from './LookCard.jsx';
import { LookCardSkeleton } from './Skeletons.jsx';

export function TrendingLooksSection({
  looks = [],
  styles = [],
  loading = false,
  selectedStyle = 'all',
  searchQuery = '',
  savedIds = [],
  savingId = null,
  onSelectStyle,
  onClearSearch,
  onToggleSave,
  onInspectLook,
}) {
  return (
    <section id="trending" className="scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-[#080808]/10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10 sm:mb-12">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
              Curated Lookbook
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#080808] sm:text-4xl lg:text-[2.75rem]">
              Trending Looks
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#4A483E]">
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
            <span>
              Showing <strong className="font-medium text-[#080808]">{looks.length}</strong> curated{' '}
              {looks.length === 1 ? 'look' : 'looks'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills + Search Chip */}
        <div className="mb-10 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelectStyle('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#080808] ${
              selectedStyle === 'all'
                ? 'bg-[#080808] text-[#FFF9D9]'
                : 'border border-[#080808]/15 bg-[#FFFDF2]/70 text-[#080808] hover:border-[#080808]/40 hover:bg-[#FFFDF2]'
            }`}
          >
            All Aesthetics
          </button>

          {styles.map((style) => {
            const active = selectedStyle === style.slug;
            return (
              <button
                key={style.slug}
                type="button"
                onClick={() => onSelectStyle(style.slug)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#080808] ${
                  active
                    ? 'bg-[#080808] text-[#FFF9D9]'
                    : 'border border-[#080808]/15 bg-[#FFFDF2]/70 text-[#080808] hover:border-[#080808]/40 hover:bg-[#FFFDF2]'
                }`}
              >
                {style.name}
              </button>
            );
          })}

          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#080808] bg-[#F5ECC2] px-3.5 py-2 text-xs font-medium text-[#080808] hover:bg-[#efe2a8]"
            >
              <span>Search: &ldquo;{searchQuery}&rdquo;</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <LookCardSkeleton key={idx} />
            ))}
          </div>
        ) : looks.length === 0 ? (
          <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2]/70 px-6 py-16 text-center">
            <p className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
              No matching looks found
            </p>
            <p className="mt-2 text-sm text-[#4A483E]">
              Try clearing your filter or searching another fabric, silhouette, or mood.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectStyle('all');
                onClearSearch();
              }}
              className="mt-6 rounded-full bg-[#080808] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
            >
              Reset Discovery Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {looks.map((look) => (
              <LookCard
                key={look._id}
                look={look}
                isSaved={savedIds.includes(look._id)}
                saving={savingId === look._id}
                onToggleSave={onToggleSave}
                onInspectLook={onInspectLook}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
