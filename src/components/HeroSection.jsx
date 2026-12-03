import { ArrowUpRight, Sparkles } from 'lucide-react';

export function HeroSection({ onExploreClick, onStyleFinderClick }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-20 pt-6 pb-16 sm:pt-12 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle organic editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#F5EBA9]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[340px] w-[340px] rounded-full bg-[#FFFDF2]/80 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6 sm:space-y-8">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#080808]/14 bg-[#FFFDF2]/75 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#080808]/80">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Curated Fashion Identity</span>
          </div>

          <div className="space-y-5 animate-fade-up-delay-1">
            <h1 className="font-[var(--font-display)] text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[#080808] sm:text-5xl lg:text-[4.25rem]">
              Find the Fit That Feels Like You.
            </h1>
            <p className="hidden sm:block max-w-lg text-base leading-relaxed text-[#4A483E] sm:text-lg">
              Discover your style. Express your soul. Find your fit. An intentional fashion discovery space designed around silhouette, mood, and timeless personal identity.
            </p>
          </div>

          <div className="animate-fade-up-delay-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStyleFinderClick}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#080808] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF9D9] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1E1E1E] hover:shadow-[0_14px_30px_-10px_rgba(8,8,8,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#080808]"
            >
              <span>Discover Your Style</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 rounded-full border border-[#080808]/25 bg-[#FFFDF2]/60 px-7 py-3.5 text-sm font-medium tracking-wide text-[#080808] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#080808] hover:bg-[#FFFDF2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#080808]"
            >
              <span>Explore Fashion</span>
            </button>
          </div>

          {/* Minimalist Editorial Metrics */}
          <div className="animate-fade-up-delay-2 grid max-w-md grid-cols-3 gap-6 border-t border-[#080808]/12 pt-7">
            <div>
              <p className="text-xl font-medium tracking-tight text-[#080808] sm:text-2xl">08</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#4A483E]">Aesthetics</p>
            </div>
            <div>
              <p className="text-xl font-medium tracking-tight text-[#080808] sm:text-2xl">16+</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#4A483E]">Curated Looks</p>
            </div>
            <div>
              <p className="text-xl font-medium tracking-tight text-[#080808] sm:text-2xl">1:1</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#4A483E]">Style Match</p>
            </div>
          </div>
        </div>

        {/* Right Editorial Imagery Composition */}
        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 overflow-hidden rounded-[2rem] border border-[#080808]/10 bg-[#F4ECC5] shadow-[0_24px_60px_-24px_rgba(8,8,8,0.22)]">
                <img
                  src="/images/hero-editorial.jpg"
                  alt="Editorial model wearing an oversized butter-cream tailored wool coat over black trousers"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="col-span-4 space-y-4">
                <div className="overflow-hidden rounded-[1.5rem] border border-[#080808]/10 bg-[#F4ECC5] shadow-[0_18px_40px_-20px_rgba(8,8,8,0.2)] animate-soft-float">
                  <img
                    src="/images/style-quiet-luxury.jpg"
                    alt="Quiet luxury tonal oatmeal silk trench editorial"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2]/90 p-4 backdrop-blur-sm">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A483E]">
                    Season Edit
                  </p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#080808]">
                    Butter Cream &amp; Deep Noir Tailoring
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
