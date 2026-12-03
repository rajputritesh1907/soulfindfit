import { ArrowUpRight, Mail, Sparkles } from 'lucide-react';

export function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16">
      <header className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
            The Soulfindfit Manifesto
          </p>
          <h1 className="font-[var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#080808] sm:text-5xl">
            Dressing is self-recognition, not chasing algorithms.
          </h1>
          <p className="text-base leading-relaxed text-[#4A483E]">
            Soulfindfit is a minimalist fashion discovery destination crafted for people who value calm silhouettes, intentional colour palettes, and enduring personal style over fast-moving noise.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/style-finder')}
              className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Find Your Style</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/styles')}
              className="inline-flex items-center gap-2 rounded-full border border-[#080808]/25 bg-[#FFFDF2] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#080808]"
            >
              <span>Explore Styles</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border border-[#080808]/10 bg-[#F4ECC5] shadow-[0_24px_60px_-28px_rgba(8,8,8,0.22)]">
            <img
              src="/images/about-atelier.jpg"
              alt="Soulfindfit editorial atelier"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Three Editorial Pillars */}
      <section className="grid gap-6 border-t border-[#080808]/10 pt-12 md:grid-cols-3">
        {[
          {
            num: '01',
            title: 'Aesthetic Clarity',
            body: 'Eight distinct visual languages—Old Money, Quiet Luxury, Minimalist, Streetwear, Korean Fashion, Vintage, Casual, and Chic—curated without clutter.',
          },
          {
            num: '02',
            title: 'Direct Discovery',
            body: 'Inspect fabric notes, garment foundations, pricing, and direct external store links so inspiration translates cleanly into your real wardrobe.',
          },
          {
            num: '03',
            title: 'Personal Archive',
            body: 'Save outfits and take our 4-step Style Finder quiz to articulate your colour palette, preferred silhouette, and signature identity.',
          },
        ].map((pillar) => (
          <div
            key={pillar.num}
            className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-6 sm:p-8 space-y-3"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#4A483E]">
              {pillar.num}
            </p>
            <h2 className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
              {pillar.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#4A483E]">{pillar.body}</p>
          </div>
        ))}
      </section>

      {/* Contact Atelier Block */}
      <section className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-6 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#4A483E]">
            Studio Contact
          </p>
          <h2 className="font-[var(--font-display)] text-2xl font-medium text-[#080808]">
            Editorial collaborations &amp; brand curation
          </h2>
          <p className="text-sm text-[#4A483E]">
            Monday – Friday &middot; 10:00 – 18:00 IST
          </p>
        </div>

        <a
          href="mailto:studio@soulfindfit.com"
          className="inline-flex items-center gap-2.5 self-start rounded-full bg-[#080808] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9]"
        >
          <Mail className="h-4 w-4" />
          <span>studio@soulfindfit.com</span>
        </a>
      </section>
    </div>
  );
}
