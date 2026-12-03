import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import { LookCard } from './LookCard.jsx';
import { StyleFinderResultSkeleton } from './Skeletons.jsx';

const AESTHETIC_OPTIONS = [
  { label: 'Old Money', slug: 'old-money' },
  { label: 'Quiet Luxury', slug: 'quiet-luxury' },
  { label: 'Minimalist', slug: 'minimalist' },
  { label: 'Streetwear', slug: 'streetwear' },
  { label: 'Korean Fashion', slug: 'korean-fashion' },
  { label: 'Vintage', slug: 'vintage' },
  { label: 'Casual', slug: 'casual' },
  { label: 'Chic', slug: 'chic' },
];

const COLOR_OPTIONS = [
  { name: 'Butter Cream', hex: '#FFF9D9' },
  { name: 'Ivory', hex: '#FFFDF2' },
  { name: 'Deep Black', hex: '#080808' },
  { name: 'Espresso', hex: '#4B3629' },
  { name: 'Charcoal', hex: '#3D3F43' },
  { name: 'Navy', hex: '#1E2A3A' },
  { name: 'Terracotta', hex: '#B76E4B' },
  { name: 'Monochrome', hex: '#D8D4C3' },
];

const OCCASION_OPTIONS = [
  'Daily Edit',
  'Tailored Workwear',
  'Creative Studio',
  'Evening & Gallery',
  'Weekend Getaway',
];

const SILHOUETTE_OPTIONS = [
  {
    name: 'Relaxed Tailoring',
    note: 'Softly structured blazers, fluid trousers, breathable poise',
  },
  {
    name: 'Structured Minimal',
    note: 'Clean architectural lines, sharp monochrome restraint',
  },
  {
    name: 'Layered Street',
    note: 'Boxy proportions, cropped vests, wide-leg movement',
  },
  {
    name: 'Effortless Drape',
    note: 'Unhurried poplin, elongated trenches, natural fluidity',
  },
];

export function StyleFinderSection({
  existingProfile = null,
  savedIds = [],
  savingId = null,
  onSubmitQuiz,
  onToggleSave,
  onInspectLook,
}) {
  const [step, setStep] = useState(0);
  const [aesthetics, setAesthetics] = useState(existingProfile?.aesthetics || ['minimalist', 'quiet-luxury']);
  const [colors, setColors] = useState(existingProfile?.colors || ['Butter Cream', 'Deep Black']);
  const [occasions, setOccasions] = useState(existingProfile?.occasions || ['Daily Edit']);
  const [silhouette, setSilhouette] = useState(existingProfile?.silhouette || 'Relaxed Tailoring');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showResults, setShowResults] = useState(Boolean(existingProfile));

  const activeProfile = existingProfile;

  function toggleItem(list, setList, value, max = 4) {
    if (list.includes(value)) {
      if (list.length > 1) setList(list.filter((item) => item !== value));
      return;
    }
    if (list.length >= max) {
      setList([...list.slice(1), value]);
    } else {
      setList([...list, value]);
    }
  }

  async function handleFinish() {
    setSubmitting(true);
    setError('');
    try {
      await onSubmitQuiz({ aesthetics, colors, occasions, silhouette });
      setShowResults(true);
    } catch (err) {
      setError(err.message || 'Could not save your style profile.');
    } finally {
      setSubmitting(false);
    }
  }

  const stepsMeta = [
    { label: '01 / Aesthetics', title: 'Which visual worlds feel closest to you?' },
    { label: '02 / Palette', title: 'Choose the tones you reach for instinctively.' },
    { label: '03 / Occasions', title: 'Where does your wardrobe live most days?' },
    { label: '04 / Silhouette', title: 'Select your preferred outfit proportion.' },
  ];

  return (
    <section id="style-finder" className="scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-[#080808]/10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border border-[#080808]/12 bg-[#FFFDF2] p-6 sm:p-10 lg:p-14 shadow-[0_30px_70px_-40px_rgba(8,8,8,0.2)]">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-[#080808]/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Interactive Style Studio</span>
              </div>
              <h2 className="font-[var(--font-display)] text-3xl font-medium tracking-[-0.025em] text-[#080808] sm:text-4xl lg:text-[2.75rem]">
                Let&rsquo;s Find Your Style.
              </h2>
            </div>

            {showResults && activeProfile ? (
              <button
                type="button"
                onClick={() => {
                  setShowResults(false);
                  setStep(0);
                }}
                className="inline-flex items-center gap-2 self-start rounded-full border border-[#080808]/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#080808] transition-colors hover:border-[#080808] hover:bg-[#FFF9D9]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake Style Quiz</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {stepsMeta.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setStep(idx)}
                    aria-label={`Go to ${item.label}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === step
                        ? 'w-10 bg-[#080808]'
                        : idx < step
                          ? 'w-5 bg-[#080808]/45'
                          : 'w-5 bg-[#080808]/15'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Results View OR Loading Skeleton OR Quiz Steps */}
          {submitting ? (
            <StyleFinderResultSkeleton />
          ) : showResults && activeProfile ? (
            <div className="pt-8 space-y-10 animate-fade-up">
              <div className="grid gap-8 rounded-3xl border border-[#080808]/10 bg-[#FFF9D9]/75 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#4A483E]">
                    Your Soulfindfit Identity
                  </p>
                  <h3 className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#080808] sm:text-3xl">
                    {activeProfile.identityTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A483E] sm:text-base">
                    {activeProfile.identitySummary}
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4">
                    <p className="uppercase tracking-[0.16em] text-[#4A483E]">Primary</p>
                    <p className="mt-1.5 text-sm font-medium text-[#080808]">
                      {activeProfile.primaryAesthetic}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4">
                    <p className="uppercase tracking-[0.16em] text-[#4A483E]">Secondary</p>
                    <p className="mt-1.5 text-sm font-medium text-[#080808]">
                      {activeProfile.secondaryAesthetic}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4">
                    <p className="uppercase tracking-[0.16em] text-[#4A483E]">Palette</p>
                    <p className="mt-1.5 text-sm font-medium text-[#080808] truncate">
                      {(activeProfile.colors || []).join(', ')}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-4">
                    <p className="uppercase tracking-[0.16em] text-[#4A483E]">Silhouette</p>
                    <p className="mt-1.5 text-sm font-medium text-[#080808] truncate">
                      {activeProfile.silhouette || 'Relaxed Tailoring'}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-6 flex items-center justify-between">
                  <h4 className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
                    Personalized Curated Looks
                  </h4>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#4A483E]">
                    Saved to your profile
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {(activeProfile.recommendedLooks || []).map((look) => (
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
              </div>
            </div>
          ) : (
            <div className="pt-8 space-y-8">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#4A483E]">
                  {stepsMeta[step].label}
                </p>
                <h3 className="font-[var(--font-display)] text-xl font-medium text-[#080808] sm:text-2xl">
                  {stepsMeta[step].title}
                </h3>
              </div>

              {/* Step 1: Aesthetics */}
              {step === 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {AESTHETIC_OPTIONS.map((opt) => {
                    const selected = aesthetics.includes(opt.slug);
                    return (
                      <button
                        key={opt.slug}
                        type="button"
                        onClick={() => toggleItem(aesthetics, setAesthetics, opt.slug, 3)}
                        aria-pressed={selected}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200 ${
                          selected
                            ? 'border-[#080808] bg-[#080808] text-[#FFF9D9]'
                            : 'border-[#080808]/15 bg-[#FFF9D9]/55 text-[#080808] hover:border-[#080808]/45 hover:bg-[#FFF9D9]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Step 2: Colours */}
              {step === 1 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {COLOR_OPTIONS.map((opt) => {
                    const selected = colors.includes(opt.name);
                    return (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => toggleItem(colors, setColors, opt.name, 4)}
                        aria-pressed={selected}
                        className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ${
                          selected
                            ? 'border-[#080808] bg-[#080808] text-[#FFF9D9]'
                            : 'border-[#080808]/15 bg-[#FFF9D9]/55 text-[#080808] hover:border-[#080808]/45 hover:bg-[#FFF9D9]'
                        }`}
                      >
                        <span
                          className="h-5 w-5 shrink-0 rounded-full border border-[#080808]/25"
                          style={{ backgroundColor: opt.hex }}
                        />
                        <span className="truncate">{opt.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Step 3: Occasions */}
              {step === 2 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {OCCASION_OPTIONS.map((opt) => {
                    const selected = occasions.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleItem(occasions, setOccasions, opt, 3)}
                        aria-pressed={selected}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200 ${
                          selected
                            ? 'border-[#080808] bg-[#080808] text-[#FFF9D9]'
                            : 'border-[#080808]/15 bg-[#FFF9D9]/55 text-[#080808] hover:border-[#080808]/45 hover:bg-[#FFF9D9]'
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Step 4: Silhouette */}
              {step === 3 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SILHOUETTE_OPTIONS.map((opt) => {
                    const selected = silhouette === opt.name;
                    return (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => setSilhouette(opt.name)}
                        aria-pressed={selected}
                        className={`rounded-2xl border p-5 text-left transition-all duration-200 ${
                          selected
                            ? 'border-[#080808] bg-[#080808] text-[#FFF9D9]'
                            : 'border-[#080808]/15 bg-[#FFF9D9]/55 text-[#080808] hover:border-[#080808]/45 hover:bg-[#FFF9D9]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-[var(--font-display)] text-base font-medium">
                            {opt.name}
                          </span>
                          {selected && <Check className="h-4 w-4" />}
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            selected ? 'text-[#FFF9D9]/80' : 'text-[#4A483E]'
                          }`}
                        >
                          {opt.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              {/* Step Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#080808]/10 pt-6">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 rounded-full border border-[#080808]/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#080808] transition-all hover:border-[#080808] disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                {step < stepsMeta.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(stepsMeta.length - 1, s + 1))}
                    className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] transition-all hover:bg-[#1E1E1E]"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinish}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] transition-all hover:bg-[#1E1E1E] disabled:opacity-60"
                  >
                    <span>{submitting ? 'Curating Your Identity...' : 'Reveal My Style'}</span>
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
