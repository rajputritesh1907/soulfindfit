export function AboutSection({ onDiscoverClick }) {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-[#080808]/10">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Editorial Atelier Photography */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#080808]/10 bg-[#F4ECC5] shadow-[0_24px_60px_-28px_rgba(8,8,8,0.22)]">
            <img
              src="/images/about-atelier.jpg"
              alt="Soulfindfit editorial atelier with curated cream linen and black tailored garments"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Minimal Editorial Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
            About Soulfindfit
          </p>
          <h2 className="font-[var(--font-display)] text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-[#080808] sm:text-4xl">
            Personal style is quiet clarity, not endless noise.
          </h2>
          <p className="text-base leading-relaxed text-[#4A483E]">
            Soulfindfit was created as an antidote to algorithm fatigue and disposable trends. We help you articulate your visual language—translating silhouette, texture, and colour mood into an intentional wardrobe identity that genuinely feels like you.
          </p>

          <div className="grid grid-cols-1 gap-4 border-t border-[#080808]/10 pt-6 sm:grid-cols-2">
            <div className="space-y-1.5">
              <h3 className="text-sm font-medium text-[#080808]">Editorial Curation</h3>
              <p className="text-xs leading-relaxed text-[#4A483E]">
                Every aesthetic and lookbook frame is selected for timeless proportion and tactile honesty.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-medium text-[#080808]">Identity First</h3>
              <p className="text-xs leading-relaxed text-[#4A483E]">
                Save inspirations, refine your colour palette, and build a personal archive that evolves with you.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onDiscoverClick}
              className="rounded-full border border-[#080808]/25 bg-[#FFFDF2]/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#080808] transition-all hover:border-[#080808] hover:bg-[#FFFDF2]"
            >
              Explore All Aesthetics
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
