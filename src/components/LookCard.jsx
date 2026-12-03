import { Heart } from 'lucide-react';
import { resolveAssetUrl } from '../lib/api.js';

export function LookCard({
  look,
  isSaved = false,
  onToggleSave,
  onInspectLook,
  saving = false,
  compact = false,
}) {
  return (
    <article
      className={`group flex flex-col overflow-hidden border border-[#080808]/10 bg-[#FFFDF2]/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#080808]/25 hover:bg-[#FFFDF2] hover:shadow-[0_22px_50px_-24px_rgba(8,8,8,0.22)] ${
        compact ? 'rounded-2xl' : 'rounded-3xl'
      }`}
    >
      <div className={`relative overflow-hidden bg-[#F4ECC5] ${compact ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}>
        <button
          type="button"
          onClick={() => onInspectLook(look)}
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#080808]"
          aria-label={`Inspect ${look.title}`}
        >
          <img
            src={resolveAssetUrl(look.imageUrl)}
            alt={`${look.title} — ${look.styleCategory} outfit`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>

        {/* Top Badges */}
        <div
          className={`pointer-events-none absolute flex flex-wrap gap-1.5 ${
            compact ? 'top-2.5 left-2.5 right-11' : 'top-4 left-4 gap-2'
          }`}
        >
          <span
            className={`rounded-full bg-[#FFF9D9]/90 font-medium uppercase text-[#080808] backdrop-blur-md ${
              compact
                ? 'px-2.5 py-0.5 text-[9px] tracking-[0.12em]'
                : 'px-3 py-1 text-[11px] tracking-[0.14em]'
            }`}
          >
            {look.styleCategory}
          </span>
          {look.price && (
            <span
              className={`rounded-full bg-[#080808]/85 font-medium text-[#FFF9D9] backdrop-blur-md ${
                compact ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-[11px]'
              }`}
            >
              {look.price}
            </span>
          )}
        </div>

        {/* Save / Favourite Button */}
        <button
          type="button"
          onClick={() => onToggleSave(look._id)}
          disabled={saving}
          aria-pressed={isSaved}
          title={isSaved ? 'In Wishlist' : 'Add to Wishlist'}
          aria-label={isSaved ? `Remove ${look.title} from wishlist` : `Add ${look.title} to wishlist`}
          className={`absolute inline-flex items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808] ${
            compact ? 'top-2.5 right-2.5 h-8 w-8' : 'top-4 right-4 h-10 w-10'
          } ${
            isSaved
              ? 'border-[#080808] bg-[#080808] text-[#FFF9D9]'
              : 'border-[#080808]/15 bg-[#FFF9D9]/88 text-[#080808] hover:scale-105 hover:bg-[#FFFDF2]'
          }`}
        >
          <Heart
            className={`transition-transform duration-200 ${
              compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'
            } ${isSaved ? 'fill-[#FFF9D9] scale-105' : ''}`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      <div className={`flex flex-1 flex-col justify-between ${compact ? 'p-3 sm:p-3.5' : 'p-5 sm:p-6'}`}>
        <div>
          <h3
            className={`font-[var(--font-display)] font-medium tracking-tight text-[#080808] ${
              compact ? 'text-sm leading-snug line-clamp-1' : 'text-lg'
            }`}
          >
            <button
              type="button"
              onClick={() => onInspectLook(look)}
              className="text-left hover:underline focus-visible:outline-2 focus-visible:outline-[#080808]"
            >
              {look.title}
            </button>
          </h3>
          <p
            className={`text-[#4A483E] ${
              compact ? 'mt-1 text-xs leading-snug line-clamp-1' : 'mt-2 text-sm leading-relaxed line-clamp-2'
            }`}
          >
            {look.description}
          </p>
        </div>

        <div
          className={`flex items-center justify-between gap-2 border-t border-[#080808]/8 text-[#4A483E] ${
            compact ? 'mt-2.5 pt-2 text-[11px]' : 'mt-5 pt-3.5 text-xs'
          }`}
        >
          <span className="truncate">{look.brand || look.occasion}</span>
          {look.productUrl ? (
            <a
              href={look.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 font-medium text-[#080808] hover:underline"
            >
              {look.sourceSite || 'Shop'}
            </a>
          ) : look.sourceSite ? (
            <span className="shrink-0 font-medium text-[#080808]">{look.sourceSite}</span>
          ) : (
            <span className="shrink-0">{look.likesCount ?? 0} saves</span>
          )}
        </div>
      </div>
    </article>
  );
}
