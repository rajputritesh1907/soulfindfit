import { useEffect, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { api, resolveAssetUrl } from '../lib/api.js';

export function SearchOverlay({ open, styles = [], onClose, onSelectQuery, onInspectLook, onSelectStyle }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await api.getLooks({ q: trimmed });
        setResults(data.looks || []);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    onSelectQuery(query.trim());
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Soulfindfit"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#080808]/45 px-5 pt-16 pb-6 sm:px-6 sm:pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#080808]/10 px-6 py-4">
          <Search className="h-5 w-5 text-[#4A483E]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search outfits, fabrics, aesthetics (e.g. linen, trench, Seoul, cashmere)..."
            className="w-full bg-transparent text-sm text-[#080808] placeholder:text-[#4A483E]/70 focus:outline-none sm:text-base"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-6 space-y-6">
          {!query.trim() ? (
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4A483E]">
                Quick Aesthetic Shortcuts
              </p>
              <div className="flex flex-wrap gap-2">
                {styles.map((style) => (
                  <button
                    key={style.slug}
                    type="button"
                    onClick={() => {
                      onSelectStyle(style.slug);
                      onClose();
                    }}
                    className="rounded-full border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2 text-xs font-medium text-[#080808] transition-colors hover:border-[#080808] hover:bg-[#080808] hover:text-[#FFF9D9]"
                  >
                    {style.name}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="flex items-center gap-4 rounded-xl px-2 py-2">
                  <div className="h-14 w-12 shrink-0 rounded-xl skeleton-warm" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/5 rounded-full skeleton-warm" />
                    <div className="h-3 w-2/5 rounded-full skeleton-warm" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#4A483E]">
              No curated looks matched &ldquo;{query}&rdquo;. Try another keyword.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#4A483E]">
                  Matching Looks ({results.length})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectQuery(query.trim());
                    onClose();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#080808] hover:underline"
                >
                  <span>Apply to Grid</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="divide-y divide-[#080808]/10">
                {results.slice(0, 6).map((look) => (
                  <button
                    key={look._id}
                    type="button"
                    onClick={() => {
                      onInspectLook(look);
                      onClose();
                    }}
                    className="flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-[#FFFDF2]/70 rounded-xl px-2"
                  >
                    <img
                      src={resolveAssetUrl(look.imageUrl)}
                      alt={look.title}
                      className="h-14 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#080808]">{look.title}</p>
                      <p className="truncate text-xs text-[#4A483E]">
                        {look.styleCategory} &middot; {look.occasion}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
