import { useState, useEffect } from 'react';
import { Search, User, Heart, Menu, X } from 'lucide-react';
import { Logo } from './Logo.jsx';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Explore Styles', path: '/styles' },
  { label: 'Style Finder', path: '/style-finder' },
  { label: 'Wishlist', path: '/wishlist' },
  { label: 'About', path: '/about' },
];

export function Navbar({
  currentPath = '/',
  user = null,
  savedCount = 0,
  onNavigate,
  onOpenSearch,
  onOpenProfile,
  onOpenAuth,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLinkClick(e, path) {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9D9]/90 backdrop-blur-md border-b border-[#080808]/10 shadow-[0_6px_28px_-20px_rgba(8,8,8,0.25)]'
          : 'bg-[#FFF9D9]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 py-2 sm:px-6 sm:py-2.5 lg:px-8"
      >
        {/* Left: Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#080808]"
          aria-label="SOULFINDFIT Home"
        >
          <Logo heightClass="h-12 sm:h-14" />
        </a>

        {/* Center: Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide text-[#080808]/75">
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`relative py-1 transition-colors duration-200 hover:text-[#080808] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#080808] after:transition-all after:duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#080808] ${
                    active ? 'text-[#080808] after:w-full' : 'after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Search, Wishlist & Account Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search looks and styles"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#080808]/12 bg-[#FFFDF2]/70 text-[#080808] transition-all duration-200 hover:border-[#080808]/35 hover:bg-[#FFFDF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
          >
            <Search className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/wishlist')}
            aria-label={`Open Wishlist (${savedCount} items)`}
            className="relative inline-flex h-9 sm:h-10 shrink-0 items-center gap-1.5 rounded-full border border-[#080808]/12 bg-[#FFFDF2]/70 px-2.5 sm:px-3 text-[#080808] transition-all duration-200 hover:border-[#080808]/35 hover:bg-[#FFFDF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
          >
            <Heart className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" strokeWidth={1.7} />
            {user && savedCount > 0 && (
              <span className="inline-flex h-4 min-w-4 sm:h-5 sm:min-w-5 items-center justify-center rounded-full bg-[#080808] px-1 sm:px-1.5 text-[10px] sm:text-[11px] font-medium text-[#FFF9D9]">
                {savedCount}
              </span>
            )}
          </button>

          {user ? (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Open your style account drawer"
              className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#080808]/12 bg-[#FFFDF2]/70 px-2.5 sm:px-3.5 text-[#080808] transition-all duration-200 hover:border-[#080808]/35 hover:bg-[#FFFDF2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
            >
              <User className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px] shrink-0" strokeWidth={1.7} />
              <span className="hidden sm:inline text-xs font-medium tracking-wide">
                {user.name.split(' ')[0]}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#080808] px-3 sm:px-4 text-[11px] sm:text-xs font-medium tracking-wide text-[#FFF9D9] transition-colors hover:bg-[#1E1E1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
            >
              <User className="hidden sm:inline h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              <span>Log In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#080808]/12 bg-[#FFFDF2]/70 text-[#080808] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#080808]/10 bg-[#FFF9D9] px-4 pb-6 pt-4 sm:px-6 lg:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  className={`block rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                    currentPath === link.path
                      ? 'bg-[#080808] text-[#FFF9D9]'
                      : 'text-[#080808] hover:bg-[#080808]/5'
                  }`}
                >
                  {link.label}
                  {link.path === '/wishlist' && user && savedCount > 0 ? ` (${savedCount})` : ''}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
