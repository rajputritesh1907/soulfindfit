import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { api, setAuthToken } from './lib/api.js';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { StyleDiscoverySection } from './components/StyleDiscoverySection.jsx';
import { TrendingLooksSection } from './components/TrendingLooksSection.jsx';
import { StyleFinderSection } from './components/StyleFinderSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { Footer } from './components/Footer.jsx';
import { SearchOverlay } from './components/SearchOverlay.jsx';
import { ProfileDrawer } from './components/ProfileDrawer.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { LookDetailModal, StyleGuideModal, InfoModal } from './components/LookDetailModal.jsx';
import { AdminPage } from './components/AdminPage.jsx';
import { ExploreStylesPage } from './components/ExploreStylesPage.jsx';
import { StyleFinderPage } from './components/StyleFinderPage.jsx';
import { SavedArchivePage } from './components/SavedArchivePage.jsx';
import { AboutPage } from './components/AboutPage.jsx';

const ADMIN_PATH = '/studio-portal-sf84x';

const KNOWN_PATHS = new Set([
  '/',
  '/styles',
  '/style-finder',
  '/wishlist',
  '/saved',
  '/about',
  ADMIN_PATH,
]);

function getNormalizedPath() {
  const raw = window.location.pathname.replace(/\/+$/, '') || '/';
  return KNOWN_PATHS.has(raw) ? raw : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(getNormalizedPath);
  const [styles, setStyles] = useState([]);
  const [looks, setLooks] = useState([]);
  const [stylesLoading, setStylesLoading] = useState(true);
  const [looksLoading, setLooksLoading] = useState(true);

  const [selectedStyle, setSelectedStyle] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [user, setUser] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [savedIds, setSavedIds] = useState([]);
  const [savedLooks, setSavedLooks] = useState([]);
  const [styleProfile, setStyleProfile] = useState(null);
  const [savingId, setSavingId] = useState(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingWishlistLookId, setPendingWishlistLookId] = useState(null);
  const [inspectedLook, setInspectedLook] = useState(null);
  const [inspectedStyle, setInspectedStyle] = useState(null);
  const [infoMode, setInfoMode] = useState(null);
  const [apiError, setApiError] = useState('');

  const navigate = useCallback((path) => {
    const target = KNOWN_PATHS.has(path) ? path : '/';
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      setProfileLoading(true);
      const data = await api.getProfile();
      setUser(data.user || null);
      setSavedIds(data.wishlistLookIds || data.savedLookIds || []);
      setSavedLooks(data.wishlistLooks || data.savedLooks || []);
      setStyleProfile(data.styleProfile || null);
    } catch {
      // Keep UI functional even if profile endpoint is temporarily unreachable
    } finally {
      setProfileLoading(false);
    }
  }, []);

  const loadStyles = useCallback(async () => {
    try {
      setStylesLoading(true);
      const data = await api.getStyles();
      setStyles(data.styles || []);
    } catch (err) {
      setApiError(err.message || 'Unable to reach Soulfindfit API.');
    } finally {
      setStylesLoading(false);
    }
  }, []);

  const loadLooks = useCallback(async () => {
    try {
      setLooksLoading(true);
      const data = await api.getLooks({
        style: selectedStyle,
        q: searchQuery,
      });
      setLooks(data.looks || []);
      setApiError('');
    } catch (err) {
      setApiError(err.message || 'Unable to load curated looks.');
    } finally {
      setLooksLoading(false);
    }
  }, [selectedStyle, searchQuery]);

  useEffect(() => {
    loadStyles();
    loadProfile();

    const syncRoute = () => setCurrentPath(getNormalizedPath());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, [loadStyles, loadProfile]);

  useEffect(() => {
    loadLooks();
  }, [loadLooks]);

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSelectStyle(slug) {
    setSelectedStyle(slug);
    if (currentPath === '/') {
      scrollToSection('trending');
    }
  }

  function handleSearchQuery(q) {
    setSearchQuery(q);
    if (q && currentPath === '/') {
      scrollToSection('trending');
    } else if (q && currentPath !== '/styles') {
      navigate('/styles');
    }
  }

  const applyWishlistUpdate = useCallback((res, lookId) => {
    setSavedIds(res.wishlistLookIds || res.savedLookIds || []);
    setSavedLooks(res.wishlistLooks || res.savedLooks || []);
    setLooks((prev) =>
      prev.map((item) =>
        item._id === lookId ? { ...item, likesCount: res.likesCount } : item
      )
    );
    setStyleProfile((prev) =>
      prev?.recommendedLooks
        ? {
            ...prev,
            recommendedLooks: prev.recommendedLooks.map((item) =>
              item._id === lookId ? { ...item, likesCount: res.likesCount } : item
            ),
          }
        : prev
    );
  }, []);

  async function handleToggleSave(lookId) {
    if (!user) {
      setPendingWishlistLookId(lookId);
      setAuthModalOpen(true);
      toast('Please log in to add looks to your Wishlist');
      return;
    }

    setSavingId(lookId);
    try {
      const res = await api.toggleWishlist(lookId);
      applyWishlistUpdate(res, lookId);
      if (res.wishlisted ?? res.saved) {
        toast.success('Added to your Wishlist');
      } else {
        toast('Removed from your Wishlist');
      }
    } catch (err) {
      if (err.status === 401 || err.code === 'AUTH_REQUIRED') {
        setUser(null);
        setAuthToken('');
        setPendingWishlistLookId(lookId);
        setAuthModalOpen(true);
        toast('Please log in to use your Wishlist');
      } else {
        toast.error(err.message || 'Could not update your Wishlist');
      }
    } finally {
      setSavingId(null);
    }
  }

  async function completeAuthSuccess(authRes, welcomePrefix) {
    setAuthToken(authRes.token);
    setUser(authRes.user);
    setAuthModalOpen(false);

    if (pendingWishlistLookId) {
      const lookId = pendingWishlistLookId;
      setPendingWishlistLookId(null);
      try {
        const res = await api.toggleWishlist(lookId);
        applyWishlistUpdate(res, lookId);
        toast.success(`${welcomePrefix}! Added to your Wishlist`);
        return;
      } catch {
        // Fall through to profile reload
      }
    }

    await loadProfile();
    toast.success(`${welcomePrefix}, ${authRes.user.name.split(' ')[0]}`);
  }

  async function handleLogin(credentials) {
    const res = await api.login(credentials);
    await completeAuthSuccess(res, 'Welcome back');
  }

  async function handleRegister(details) {
    const res = await api.register(details);
    await completeAuthSuccess(res, 'Account created');
  }

  function handleLogout() {
    setAuthToken('');
    setUser(null);
    setSavedIds([]);
    setSavedLooks([]);
    setProfileOpen(false);
    toast('Logged out');
  }

  async function handleSubmitQuiz(payload) {
    const res = await api.submitStyleFinder(payload);
    setStyleProfile(res.styleProfile);
    toast.success('Your personalized style identity is ready');
  }

  if (currentPath === ADMIN_PATH) {
    return (
      <AdminPage
        onBackToStore={() => {
          loadStyles();
          loadLooks();
          navigate('/');
        }}
      />
    );
  }

  const isWishlistPath = currentPath === '/wishlist' || currentPath === '/saved';

  return (
    <div className="min-h-screen bg-[#FFF9D9] text-[#080808]">
      <Navbar
        currentPath={isWishlistPath ? '/wishlist' : currentPath}
        user={user}
        savedCount={savedIds.length}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {apiError && (
        <div className="mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-6 lg:px-8">
          <div
            role="status"
            className="rounded-2xl border border-[#080808]/15 bg-[#FFFDF2] px-5 py-3.5 text-xs text-[#4A483E]"
          >
            <strong className="font-medium text-[#080808]">Connection Notice:</strong> {apiError} Ensure the Express API and MongoDB are running.
          </div>
        </div>
      )}

      <main>
        {currentPath === '/styles' ? (
          <ExploreStylesPage
            styles={styles}
            looks={looks}
            loading={looksLoading}
            selectedStyle={selectedStyle}
            searchQuery={searchQuery}
            savedIds={savedIds}
            savingId={savingId}
            onSelectStyle={setSelectedStyle}
            onSearchChange={setSearchQuery}
            onToggleSave={handleToggleSave}
            onInspectLook={(look) => setInspectedLook(look)}
          />
        ) : currentPath === '/style-finder' ? (
          <StyleFinderPage
            existingProfile={styleProfile}
            savedIds={savedIds}
            savingId={savingId}
            onSubmitQuiz={handleSubmitQuiz}
            onToggleSave={handleToggleSave}
            onInspectLook={(look) => setInspectedLook(look)}
          />
        ) : isWishlistPath ? (
          <SavedArchivePage
            user={user}
            loading={profileLoading}
            savedLooks={savedLooks}
            savedIds={savedIds}
            savingId={savingId}
            styleProfile={styleProfile}
            onToggleSave={handleToggleSave}
            onInspectLook={(look) => setInspectedLook(look)}
            onNavigate={navigate}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        ) : currentPath === '/about' ? (
          <AboutPage onNavigate={navigate} />
        ) : (
          <>
            <HeroSection
              onExploreClick={() => scrollToSection('discover')}
              onStyleFinderClick={() => scrollToSection('style-finder')}
            />

            <StyleDiscoverySection
              styles={styles}
              loading={stylesLoading}
              selectedStyle={selectedStyle}
              onSelectStyle={handleSelectStyle}
              onInspectStyle={(style) => setInspectedStyle(style)}
            />

            <TrendingLooksSection
              looks={looks}
              styles={styles}
              loading={looksLoading}
              selectedStyle={selectedStyle}
              searchQuery={searchQuery}
              savedIds={savedIds}
              savingId={savingId}
              onSelectStyle={setSelectedStyle}
              onClearSearch={() => setSearchQuery('')}
              onToggleSave={handleToggleSave}
              onInspectLook={(look) => setInspectedLook(look)}
            />

            <StyleFinderSection
              existingProfile={styleProfile}
              savedIds={savedIds}
              savingId={savingId}
              onSubmitQuiz={handleSubmitQuiz}
              onToggleSave={handleToggleSave}
              onInspectLook={(look) => setInspectedLook(look)}
            />

            <AboutSection onDiscoverClick={() => scrollToSection('discover')} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} onOpenInfo={(mode) => setInfoMode(mode)} />

      {/* Overlays & Modals */}
      <SearchOverlay
        open={searchOpen}
        styles={styles}
        onClose={() => setSearchOpen(false)}
        onSelectQuery={handleSearchQuery}
        onSelectStyle={(slug) => {
          setSelectedStyle(slug);
          if (currentPath === '/') scrollToSection('trending');
          else if (currentPath !== '/styles') navigate('/styles');
        }}
        onInspectLook={(look) => setInspectedLook(look)}
      />

      <ProfileDrawer
        open={profileOpen}
        user={user}
        loading={profileLoading}
        savedLooks={savedLooks}
        styleProfile={styleProfile}
        onClose={() => setProfileOpen(false)}
        onToggleSave={handleToggleSave}
        onInspectLook={(look) => setInspectedLook(look)}
        onJumpToStyleFinder={() => navigate('/style-finder')}
        onOpenSavedPage={() => navigate('/wishlist')}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <AuthModal
        open={authModalOpen}
        subtitle={
          pendingWishlistLookId
            ? 'Log in or create an account to save this look to your Wishlist.'
            : 'Log in or create an account to access your personal Wishlist.'
        }
        onClose={() => {
          setAuthModalOpen(false);
          setPendingWishlistLookId(null);
        }}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />

      <LookDetailModal
        look={inspectedLook}
        isSaved={inspectedLook ? savedIds.includes(inspectedLook._id) : false}
        onClose={() => setInspectedLook(null)}
        onToggleSave={handleToggleSave}
        onFilterStyle={(slug) => {
          setSelectedStyle(slug);
          navigate('/styles');
        }}
      />

      <StyleGuideModal
        style={inspectedStyle}
        onClose={() => setInspectedStyle(null)}
        onSelectStyle={(slug) => {
          setSelectedStyle(slug);
          if (currentPath === '/') scrollToSection('trending');
        }}
      />

      <InfoModal mode={infoMode} onClose={() => setInfoMode(null)} />
    </div>
  );
}
