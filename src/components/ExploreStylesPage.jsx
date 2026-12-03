import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { LookCard } from './LookCard.jsx';
import { LookCardSkeleton } from './Skeletons.jsx';

const OCCASION_FILTERS = [
  'all',
  'Daily Edit',
  'Tailored Workwear',
  'Creative Studio',
  'Evening & Gallery',
  'Weekend Getaway',
];

const SILHOUETTE_FILTERS = [
  'all',
  'Relaxed Tailoring',
  'Structured Minimal',
  'Layered Street',
  'Effortless Drape',
];

export function ExploreStylesPage({
  styles = [],
  looks = [],
  loading = false,
  selectedStyle = 'all',
  searchQuery = '',
  savedIds = [],
  savingId = null,
  onSelectStyle,
  onSearchChange,
  onToggleSave,
  onInspectLook,
}) {
  const [occasion, setOccasion] = useState('all');
  const [silhouette, setSilhouette] = useState('all');

  const filteredLooks = useMemo(() => {
    return looks.filter((look) => {
      if (occasion !== 'all' && look.occasion !== occasion) return false;
      if (silhouette !== 'all' && look.silhouette !== silhouette) return false;
      return true;
    });
  }, [looks, occasion, silhouette]);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      {/* Header + Inline Search */}
      <header className="flex flex-col gap-6 border-b border-[#080808]/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
            Wardrobe Directory
          </p>
          <h1 className="font-[var(--font-display)] text-4xl font-medium tracking-[-0.03em] text-[#080808] sm:text-5xl">
            Explore Styles &amp; Looks
          </h1>
          <p className="text-base leading-relaxed text-[#4A483E]">
            Filter by aesthetic, occasion, silhouette, or garment keyword to curate your personal outfit library.
          </p>
        </div>

        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#4A483E]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search blazer, trench, Zara, cashmere..."
            className="w-full rounded-full border border-[#080808]/15 bg-[#FFFDF2] py-3 pr-10 pl-11 text-sm text-[#080808] placeholder:text-[#4A483E]/70 focus:border-[#080808] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#4A483E] hover:text-[#080808]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Multi-Facet Filter Bar */}
      <div className="space-y-4 rounded-3xl border border-[#080808]/10 bg-[#FFFDF2]/75 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs font-medium uppercase tracking-[0.16em] text-[#4A483E]">
            Aesthetic:
          </span>
          <button
            type="button"
            onClick={() => onSelectStyle('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedStyle === 'all'
                ? 'bg-[#080808] text-[#FFF9D9]'
                : 'border border-[#080808]/15 bg-[#FFF9D9]/60 text-[#080808] hover:border-[#080808]'
            }`}
          >
            All
          </button>
          {styles.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => onSelectStyle(s.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedStyle === s.slug
                  ? 'bg-[#080808] text-[#FFF9D9]'
                  : 'border border-[#080808]/15 bg-[#FFF9D9]/60 text-[#080808] hover:border-[#080808]'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="grid gap-4 border-t border-[#080808]/8 pt-4 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-medium uppercase tracking-[0.16em] text-[#4A483E]">
              Occasion:
            </label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-4 py-1.5 text-xs font-medium text-[#080808] focus:border-[#080808] focus:outline-none"
            >
              {OCCASION_FILTERS.map((o) => (
                <option key={o} value={o}>
                  {o === 'all' ? 'All Occasions' : o}
                </option>
              ))}
            </select>

            <label className="ml-0 sm:ml-3 text-xs font-medium uppercase tracking-[0.16em] text-[#4A483E]">
              Silhouette:
            </label>
            <select
              value={silhouette}
              onChange={(e) => setSilhouette(e.target.value)}
              className="rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-4 py-1.5 text-xs font-medium text-[#080808] focus:border-[#080808] focus:outline-none"
            >
              {SILHOUETTE_FILTERS.map((s) => (
                <option key={s} value={s}>
                  {s === 'all' ? 'All Silhouettes' : s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#4A483E]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>
              <strong className="font-medium text-[#080808]">{filteredLooks.length}</strong> outfits matched
            </span>
          </div>
        </div>
      </div>

      {/* Looks Grid */}
      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <LookCardSkeleton key={idx} compact />
          ))}
        </div>
      ) : filteredLooks.length === 0 ? (
        <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-14 text-center space-y-4">
          <p className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
            No outfits matched these filters
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectStyle('all');
              onSearchChange('');
              setOccasion('all');
              setSilhouette('all');
            }}
            className="rounded-full bg-[#080808] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {filteredLooks.map((look) => (
            <LookCard
              key={look._id}
              look={look}
              compact
              isSaved={savedIds.includes(look._id)}
              saving={savingId === look._id}
              onToggleSave={onToggleSave}
              onInspectLook={onInspectLook}
            />
          ))}
        </div>
      )}
    </div>
  );
}
