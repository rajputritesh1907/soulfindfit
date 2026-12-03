import { Logo } from './Logo.jsx';

export function Footer({ onNavigate, onOpenInfo }) {
  function handleNav(e, path) {
    e.preventDefault();
    onNavigate(path);
  }

  return (
    <footer className="border-t border-[#080808]/12 bg-[#F8F0CA]/75 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              aria-label="SOULFINDFIT Home"
              className="inline-block"
            >
              <Logo heightClass="h-20" />
            </a>
            <p className="text-xs leading-relaxed text-[#4A483E]">
              Discover your style. Express your soul. Find your fit. Curated aesthetic discovery for intentional wardrobes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 text-sm">
            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#080808]">
                Pages
              </p>
              <ul className="space-y-2 text-xs text-[#4A483E]">
                <li>
                  <a href="/styles" onClick={(e) => handleNav(e, '/styles')} className="transition-colors hover:text-[#080808]">
                    Explore Styles
                  </a>
                </li>
                <li>
                  <a href="/style-finder" onClick={(e) => handleNav(e, '/style-finder')} className="transition-colors hover:text-[#080808]">
                    Style Finder
                  </a>
                </li>
                <li>
                  <a href="/wishlist" onClick={(e) => handleNav(e, '/wishlist')} className="transition-colors hover:text-[#080808]">
                    Wishlist
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#080808]">
                Studio
              </p>
              <ul className="space-y-2 text-xs text-[#4A483E]">
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="transition-colors hover:text-[#080808]">
                    About Soulfindfit
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="transition-colors hover:text-[#080808]"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('privacy')}
                    className="transition-colors hover:text-[#080808]"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#080808]">
                Social
              </p>
              <ul className="space-y-2 text-xs text-[#4A483E]">
                <li>
                  <a
                    href="https://www.instagram.com/soulfindfit?bqrl=aHN0MG8yYnp6dnI4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#080808]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#080808]"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#080808]"
                  >
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#080808]/10 pt-6 text-xs text-[#4A483E] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Soulfindfit. All rights reserved.</p>
          <p>Minimalist Fashion Discovery &middot; Cream &amp; Noir Edition</p>
        </div>
      </div>
    </footer>
  );
}
