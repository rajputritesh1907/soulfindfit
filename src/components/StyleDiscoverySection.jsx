import { ArrowRight } from 'lucide-react';
import { StyleCardSkeleton } from './Skeletons.jsx';
import { resolveAssetUrl } from '../lib/api.js';

export function StyleDiscoverySection({
  styles = [],
  loading = false,
  selectedStyle = 'all',
  onSelectStyle,
  onInspectStyle,
}) {
  return (
    <section id="discover" className="scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-[#080808]/10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-12 sm:mb-14">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
              Style Discovery
            </p>
            <h2 className="font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#080808] sm:text-4xl lg:text-[2.75rem]">
              Discover Your Aesthetic
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4A483E]">
            Select an aesthetic direction to explore curated silhouettes, colour codes, and wardrobe foundations.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <StyleCardSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {styles.map((style) => {
              const isActive = selectedStyle === style.slug;
              return (
                <article
                  key={style.slug}
                  className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-400 ${
                    isActive
                      ? 'border-[#080808] bg-[#FFFDF2] shadow-[0_20px_45px_-22px_rgba(8,8,8,0.28)]'
                      : 'border-[#080808]/10 bg-[#FFFDF2]/65 hover:-translate-y-1 hover:border-[#080808]/30 hover:bg-[#FFFDF2] hover:shadow-[0_20px_45px_-24px_rgba(8,8,8,0.22)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectStyle(style.slug)}
                    className="relative aspect-[3/4] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#080808]"
                    aria-label={`Filter looks by ${style.name}`}
                  >
                    <img
                      src={resolveAssetUrl(style.imageUrl)}
                      alt={`${style.name} fashion aesthetic`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-[#080808]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    {/* Palette dots */}
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-[#FFF9D9]/85 px-2.5 py-1.5 backdrop-blur-md">
                      {(style.palette || []).slice(0, 4).map((hex) => (
                        <span
                          key={hex}
                          className="h-2.5 w-2.5 rounded-full border border-[#080808]/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFF9D9]">
                      <h3 className="font-[var(--font-display)] text-xl font-medium tracking-tight">
                        {style.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#FFF9D9]/85 line-clamp-2">
                        {style.tagline}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center justify-between px-5 py-3.5 text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectStyle(style.slug)}
                      className="font-medium uppercase tracking-[0.14em] text-[#080808] hover:underline focus-visible:outline-2 focus-visible:outline-[#080808]"
                    >
                      {isActive ? 'Selected Aesthetic' : 'Filter Looks'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectStyle(style)}
                      aria-label={`Read ${style.name} style guide`}
                      className="inline-flex items-center gap-1 text-[#4A483E] transition-colors hover:text-[#080808] focus-visible:outline-2 focus-visible:outline-[#080808]"
                    >
                      <span>Guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
