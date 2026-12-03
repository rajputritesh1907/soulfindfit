import { Heart, Lock, Sparkles } from 'lucide-react';
import { LookCard } from './LookCard.jsx';
import { WishlistPageSkeleton } from './Skeletons.jsx';

export function SavedArchivePage({
  user = null,
  loading = false,
  savedLooks = [],
  savedIds = [],
  savingId = null,
  styleProfile = null,
  onToggleSave,
  onInspectLook,
  onNavigate,
  onOpenAuth,
}) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
      <header className="flex flex-col gap-6 border-b border-[#080808]/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#4A483E]">
            Personal Wishlist
          </p>
          <h1 className="font-[var(--font-display)] text-4xl font-medium tracking-[-0.03em] text-[#080808] sm:text-5xl">
            {user ? `${user.name.split(' ')[0]}’s Wishlist` : 'Your Fashion Wishlist'}
          </h1>
          <p className="text-base leading-relaxed text-[#4A483E]">
            {user
              ? 'Curated outfits and products saved to your account in MongoDB.'
              : 'Log in to save outfits to your personal Wishlist and access them anytime.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/styles')}
          className="self-start rounded-full border border-[#080808]/20 bg-[#FFFDF2] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#080808] hover:border-[#080808]"
        >
          Explore More Looks
        </button>
      </header>

      {loading ? (
        <WishlistPageSkeleton />
      ) : (
        <>
          {/* Style Identity Banner */}
          <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#4A483E]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Your Style Identity</span>
          </div>
          {styleProfile ? (
            <>
              <h2 className="font-[var(--font-display)] text-2xl font-medium text-[#080808]">
                {styleProfile.identityTitle}
              </h2>
              <p className="text-sm leading-relaxed text-[#4A483E]">
                {styleProfile.identitySummary}
              </p>
            </>
          ) : (
            <p className="text-sm text-[#4A483E]">
              You haven&rsquo;t completed the interactive Style Finder quiz yet.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/style-finder')}
          className="shrink-0 self-start rounded-full bg-[#080808] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
        >
          {styleProfile ? 'Update Style Quiz' : 'Take Style Quiz'}
        </button>
      </div>

      {/* Login Gate OR Wishlist Grid */}
      {!user ? (
        <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-12 sm:p-16 text-center space-y-5">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#080808]/15 bg-[#FFF9D9]">
            <Lock className="h-5 w-5 text-[#080808]" strokeWidth={1.6} />
          </div>
          <div className="space-y-2">
            <h3 className="font-[var(--font-display)] text-2xl font-medium text-[#080808]">
              Log in to view your Wishlist
            </h3>
            <p className="mx-auto max-w-md text-sm text-[#4A483E]">
              Your Wishlist is tied to your Soulfindfit account so your saved products stay synced in MongoDB.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="rounded-full bg-[#080808] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
          >
            Log In / Create Account
          </button>
        </div>
      ) : savedLooks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#080808]/20 bg-[#FFFDF2]/70 p-14 text-center space-y-4">
          <Heart className="mx-auto h-7 w-7 text-[#4A483E]" strokeWidth={1.5} />
          <h3 className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
            Your Wishlist is empty
          </h3>
          <p className="mx-auto max-w-md text-sm text-[#4A483E]">
            Tap the heart icon on any look across Soulfindfit to add it to your Wishlist.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/styles')}
            className="rounded-full bg-[#080808] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9]"
          >
            Explore Styles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedLooks.map((look) => (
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
        </>
      )}
    </div>
  );
}
