import { useEffect } from 'react';
import { Heart, X, ExternalLink } from 'lucide-react';
import { WebsiteLogoBadge } from './WebsiteLogoBadge.jsx';
import { resolveAssetUrl } from '../lib/api.js';

export function LookDetailModal({ look, isSaved, onClose, onToggleSave, onFilterStyle }) {
  useEffect(() => {
    if (!look) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [look, onClose]);

  if (!look) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={look.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/50 p-5 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] shadow-2xl md:grid-cols-12 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-[#F4ECC5]">
          <img
            src={resolveAssetUrl(look.imageUrl)}
            alt={look.title}
            className="h-full max-h-[540px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 md:col-span-6 space-y-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onFilterStyle(look.styleSlug);
                    onClose();
                  }}
                  className="rounded-full border border-[#080808]/20 bg-[#FFFDF2] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#080808] hover:border-[#080808]"
                >
                  {look.styleCategory}
                </button>
                <h2 className="mt-3 font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#080808]">
                  {look.title}
                </h2>
                {(look.brand || look.price || look.sourceSite) && (
                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm font-medium text-[#080808]">
                    {(look.brand || look.price) && (
                      <span>{[look.brand, look.price].filter(Boolean).join(' · ')}</span>
                    )}
                    {(look.brand || look.price) && look.sourceSite && <span>·</span>}
                    {look.sourceSite && (
                      <span className="inline-flex items-center gap-1.5 text-[#4A483E]">
                        <span>via</span>
                        <WebsiteLogoBadge sourceSite={look.sourceSite} productUrl={look.productUrl} compact />
                        <span className="text-[#080808]">{look.sourceSite}</span>
                      </span>
                    )}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close look details"
                className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-[#4A483E]">
              {look.editorialNote || look.description}
            </p>

            {look.garments?.length > 0 && (
              <div className="space-y-2 border-t border-[#080808]/10 pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#080808]">
                  Key Wardrobe Pieces
                </p>
                <ul className="flex flex-wrap gap-2">
                  {look.garments.map((piece) => (
                    <li
                      key={piece}
                      className="rounded-full border border-[#080808]/12 bg-[#FFFDF2] px-3 py-1.5 text-xs text-[#080808]"
                    >
                      {piece}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 border-t border-[#080808]/10 pt-4 text-xs">
              <div>
                <p className="uppercase tracking-[0.14em] text-[#4A483E]">Occasion</p>
                <p className="mt-1 font-medium text-[#080808]">{look.occasion}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] text-[#4A483E]">Silhouette</p>
                <p className="mt-1 font-medium text-[#080808]">{look.silhouette}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#080808]/10 pt-5">
            <button
              type="button"
              onClick={() => onToggleSave(look._id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                isSaved
                  ? 'border border-[#080808] bg-[#FFFDF2] text-[#080808]'
                  : 'bg-[#080808] text-[#FFF9D9] hover:bg-[#1E1E1E]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#080808]' : ''}`} />
              <span>{isSaved ? 'In Your Wishlist' : 'Add to Wishlist'}</span>
            </button>

            {look.productUrl && (
              <a
                href={look.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#080808] bg-[#FFFDF2] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#080808] transition-colors hover:bg-[#080808] hover:text-[#FFF9D9]"
              >
                <WebsiteLogoBadge sourceSite={look.sourceSite} productUrl={look.productUrl} compact />
                <span>View on {look.sourceSite || 'Store'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function StyleGuideModal({ style, onClose, onSelectStyle }) {
  useEffect(() => {
    if (!style) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [style, onClose]);

  if (!style) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${style.name} Aesthetic Guide`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/50 p-5 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] shadow-2xl md:grid-cols-12 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 bg-[#F4ECC5]">
          <img src={resolveAssetUrl(style.imageUrl)} alt={style.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 md:col-span-7 space-y-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A483E]">
                  Aesthetic Guide
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-2xl font-medium text-[#080808]">
                  {style.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close guide"
                className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm font-medium text-[#080808]">{style.tagline}</p>
            <p className="text-sm leading-relaxed text-[#4A483E]">{style.description}</p>

            <div className="space-y-2 border-t border-[#080808]/10 pt-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#080808]">
                Signature Wardrobe Foundations
              </p>
              <ul className="flex flex-wrap gap-2">
                {(style.keyPieces || []).map((piece) => (
                  <li
                    key={piece}
                    className="rounded-full border border-[#080808]/12 bg-[#FFFDF2] px-3 py-1.5 text-xs text-[#080808]"
                  >
                    {piece}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectStyle(style.slug);
              onClose();
            }}
            className="w-full rounded-full bg-[#080808] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
          >
            Explore {style.name} Looks
          </button>
        </div>
      </div>
    </div>
  );
}

export function InfoModal({ mode, onClose }) {
  if (!mode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'contact' ? 'Contact Soulfindfit' : 'Privacy Policy'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/45 p-5 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] p-6 sm:p-8 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-[var(--font-display)] text-2xl font-medium text-[#080808]">
            {mode === 'contact' ? 'Contact Atelier' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {mode === 'contact' ? (
          <div className="space-y-3 text-sm leading-relaxed text-[#4A483E]">
            <p>
              For editorial collaborations, stylist submissions, or partnership inquiries, reach our studio directly:
            </p>
            <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4 text-[#080808]">
              <p className="font-medium">studio@soulfindfit.com</p>
              <p className="mt-1 text-xs text-[#4A483E]">Monday – Friday &middot; 10:00 – 18:00</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-[#4A483E]">
            <p>
              Soulfindfit stores only your selected aesthetic preferences, style quiz matches, and saved outfit archive in MongoDB so your personal lookbook remains intact across sessions.
            </p>
            <p>
              We never sell personal data or display third-party behavioral advertising.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
