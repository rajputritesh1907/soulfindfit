import { useEffect } from 'react';
import { X, Heart, Sparkles, LogOut, Lock } from 'lucide-react';
import { ProfileDrawerSkeleton } from './Skeletons.jsx';
import { resolveAssetUrl } from '../lib/api.js';

export function ProfileDrawer({
  open,
  user = null,
  loading = false,
  savedLooks = [],
  styleProfile = null,
  onClose,
  onToggleSave,
  onInspectLook,
  onJumpToStyleFinder,
  onOpenSavedPage,
  onOpenAuth,
  onLogout,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Soulfindfit Wishlist & Style Space"
      className="fixed inset-0 z-50 flex justify-end bg-[#080808]/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#080808]/12 bg-[#FFF9D9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#080808]/10 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A483E]">
              Personal Space
            </p>
            <h2 className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
              {user ? user.name : 'Wishlist & Style Space'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile drawer"
            className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7 sm:py-7 space-y-8">
          {/* Style Identity Card */}
          <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#4A483E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Style Identity</span>
            </div>
            {styleProfile ? (
              <>
                <h3 className="font-[var(--font-display)] text-lg font-medium text-[#080808]">
                  {styleProfile.identityTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[#4A483E]">
                  {styleProfile.primaryAesthetic} &times; {styleProfile.secondaryAesthetic}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToStyleFinder();
                  }}
                  className="text-xs font-medium underline underline-offset-4 text-[#080808]"
                >
                  View or update style quiz
                </button>
              </>
            ) : (
              <>
                <p className="text-xs leading-relaxed text-[#4A483E]">
                  Complete the interactive Style Finder to define your personal fashion archetype.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onJumpToStyleFinder();
                  }}
                  className="rounded-full bg-[#080808] px-4 py-2 text-xs font-medium text-[#FFF9D9]"
                >
                  Take Style Quiz
                </button>
              </>
            )}
          </div>

          {/* Wishlist Section (Login Required) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#080808]">
                Your Wishlist {user ? `(${savedLooks.length})` : ''}
              </h3>
              {user && onOpenSavedPage && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSavedPage();
                  }}
                  className="text-xs font-medium underline underline-offset-4 text-[#080808]"
                >
                  Open Wishlist Page
                </button>
              )}
            </div>

            {loading ? (
              <ProfileDrawerSkeleton />
            ) : !user ? (
              <div className="rounded-3xl border border-[#080808]/12 bg-[#FFFDF2] p-6 text-center space-y-4">
                <Lock className="mx-auto h-5 w-5 text-[#4A483E]" strokeWidth={1.6} />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#080808]">Login required for Wishlist</p>
                  <p className="text-xs text-[#4A483E]">
                    Log in or create an account to save outfits to your personal Wishlist across devices.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuth();
                  }}
                  className="w-full rounded-full bg-[#080808] py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9]"
                >
                  Log In / Sign Up
                </button>
              </div>
            ) : savedLooks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#080808]/20 p-6 text-center text-xs text-[#4A483E]">
                Tap the heart icon on any look to add it to your Wishlist.
              </div>
            ) : (
              <div className="space-y-3">
                {savedLooks.map((look) => (
                  <div
                    key={look._id}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onInspectLook(look);
                        onClose();
                      }}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <img
                        src={resolveAssetUrl(look.imageUrl)}
                        alt={look.title}
                        className="h-16 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#080808]">{look.title}</p>
                        <p className="truncate text-xs text-[#4A483E]">
                          {look.styleCategory}
                          {look.price ? ` · ${look.price}` : ''}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSave(look._id)}
                      aria-label={`Remove ${look.title} from wishlist`}
                      className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
                    >
                      <Heart className="h-4 w-4 fill-[#080808]" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account Footer when logged in */}
          {user && (
            <div className="border-t border-[#080808]/10 pt-5 flex items-center justify-between">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#080808]">{user.name}</p>
                <p className="truncate text-xs text-[#4A483E]">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#080808]/20 bg-[#FFFDF2] px-4 py-2 text-xs font-medium text-[#080808] hover:border-[#080808]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
