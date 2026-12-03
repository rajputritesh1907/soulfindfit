import { useEffect, useState, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  X,
  Sparkles,
  Flame,
  RefreshCw,
  Upload,
  ExternalLink,
  Wand2,
  Lock,
  LogOut,
  Eye,
  EyeOff,
} from 'lucide-react';
import { api, getAdminToken, setAdminToken, resolveAssetUrl } from '../lib/api.js';
import { Logo } from './Logo.jsx';
import { WebsiteLogoBadge } from './WebsiteLogoBadge.jsx';
import { AdminDashboardSkeleton } from './Skeletons.jsx';

const LOCAL_IMAGE_PRESETS = [
  '/images/hero-editorial.jpg',
  '/images/look-linen-tailoring.jpg',
  '/images/look-ivory-trench.jpg',
  '/images/look-espresso-knit.jpg',
  '/images/style-old-money.jpg',
  '/images/style-quiet-luxury.jpg',
  '/images/style-minimalist.jpg',
  '/images/style-chic.jpg',
  '/images/style-streetwear.jpg',
  '/images/style-casual.jpg',
  '/images/style-vintage.jpg',
  '/images/style-korean-fashion.jpg',
];

const OCCASION_OPTIONS = [
  'Daily Edit',
  'Tailored Workwear',
  'Creative Studio',
  'Evening & Gallery',
  'Weekend Getaway',
];

const SILHOUETTE_OPTIONS = [
  'Relaxed Tailoring',
  'Structured Minimal',
  'Layered Street',
  'Effortless Drape',
];

const KNOWN_WEBSITES = {
  hm: 'H&M',
  cos: 'COS',
  asos: 'ASOS',
  zara: 'Zara',
  uniqlo: 'Uniqlo',
  myntra: 'Myntra',
  ajio: 'AJIO',
  nykaa: 'Nykaa',
  nykaafashion: 'Nykaa Fashion',
  amazon: 'Amazon',
  amzn: 'Amazon',
  flipkart: 'Flipkart',
  fkrt: 'Flipkart',
  meesho: 'Meesho',
  misho: 'Meesho',
  msho: 'Meesho',
  snapdeal: 'Snapdeal',
  tatacliq: 'Tata CLiQ',
  shoppersstop: 'Shoppers Stop',
  mango: 'Mango',
  massimodutti: 'Massimo Dutti',
  urbanic: 'Urbanic',
  savana: 'Savana',
  shein: 'SHEIN',
  zudio: 'Zudio',
  westside: 'Westside',
  fabindia: 'Fabindia',
};

function inferSiteName(url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    const parts = parsed.hostname
      .toLowerCase()
      .split('.')
      .filter((p) => p && !['www', 'www2', 'm', 'mobile', 'dl', 'shop', 'store', 'app', 'link', 'com', 'in', 'co', 'uk', 'org', 'net', 'io', 'it', 'to', 'en', 'us'].includes(p));
    for (const part of parts) {
      if (KNOWN_WEBSITES[part]) return KNOWN_WEBSITES[part];
    }
    const primary = parts[parts.length - 1] || parts[0] || '';
    return primary ? primary.charAt(0).toUpperCase() + primary.slice(1) : '';
  } catch {
    return '';
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read selected file'));
    reader.readAsDataURL(file);
  });
}

export function AdminPage({ onBackToStore }) {
  const [adminAuth, setAdminAuth] = useState(Boolean(getAdminToken()));
  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState('looks');
  const [stats, setStats] = useState(null);
  const [looks, setLooks] = useState([]);
  const [styles, setStyles] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Look Modal state
  const [lookModalOpen, setLookModalOpen] = useState(false);
  const [editingLook, setEditingLook] = useState(null);
  const [lookForm, setLookForm] = useState({
    title: '',
    styleSlug: 'minimalist',
    description: '',
    editorialNote: '',
    imageUrl: '/images/look-linen-tailoring.jpg',
    price: '',
    brand: '',
    productUrl: '',
    sourceSite: '',
    occasion: 'Daily Edit',
    silhouette: 'Relaxed Tailoring',
    colors: 'Butter Cream, Deep Black',
    garments: '',
    trending: true,
  });

  // Style Modal state
  const [styleModalOpen, setStyleModalOpen] = useState(false);
  const [editingStyle, setEditingStyle] = useState(null);
  const [styleForm, setStyleForm] = useState({
    name: '',
    tagline: '',
    description: '',
    imageUrl: '/images/style-minimalist.jpg',
    palette: '#FFF9D9, #080808, #D8D4C3',
    keyPieces: '',
    keywords: '',
    featuredOrder: 1,
  });

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [fetchingMeta, setFetchingMeta] = useState(false);
  const [metaNotice, setMetaNotice] = useState('');
  const lastFetchedUrlRef = useRef('');
  const alertAudioRef = useRef(null);

  const fetchOverview = useCallback(async () => {
    if (!getAdminToken()) {
      setAdminAuth(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await api.getAdminOverview();
      setAdminAuth(true);
      setStats(data.stats);
      setLooks(data.looks || []);
      setStyles(data.styles || []);
      setProfiles(data.profiles || []);
    } catch (err) {
      if (err.status === 401 || err.status === 403 || err.code === 'ADMIN_AUTH_REQUIRED') {
        setAdminToken('');
        setAdminAuth(false);
      } else {
        setError(err.message || 'Unable to load Admin Studio data.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  async function handleAdminLogin(e) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await api.adminLogin({ id: loginId.trim(), password: loginPassword });
      setAdminToken(res.token);
      setAdminAuth(true);
      setLoginPassword('');
      toast.success('Admin Studio unlocked');
      await fetchOverview();
    } catch (err) {
      setLoginError(err.message || 'Invalid Admin ID or password.');
      try {
        if (!alertAudioRef.current) {
          alertAudioRef.current = new Audio('/admin-auth-alert.mp3');
        }
        alertAudioRef.current.currentTime = 0;
        await alertAudioRef.current.play();
      } catch {
        // Ignore browser autoplay restrictions if blocked
      }
    } finally {
      setLoggingIn(false);
    }
  }

  function handleAdminLogout() {
    setAdminToken('');
    setAdminAuth(false);
    setStats(null);
    setLooks([]);
    setStyles([]);
    setProfiles([]);
    toast('Logged out from Admin Studio');
  }

  useEffect(() => {
    if (!deleteTarget) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !deleting) setDeleteTarget(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteTarget, deleting]);

  async function handleImageFileUpload(file, target) {
    if (!file) return;
    setUploadingImage(true);
    setError('');
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await api.uploadImage({ filename: file.name, dataUrl });
      if (target === 'look') {
        setLookForm((prev) => ({ ...prev, imageUrl: res.imageUrl }));
      } else {
        setStyleForm((prev) => ({ ...prev, imageUrl: res.imageUrl }));
      }
      toast.success('Image uploaded');
    } catch (err) {
      const msg = err.message || 'Could not upload image';
      setError(msg);
      toast.error(msg);
    } finally {
      setUploadingImage(false);
    }
  }

  function openNewLookModal() {
    setEditingLook(null);
    lastFetchedUrlRef.current = '';
    setMetaNotice('');
    setLookForm({
      title: '',
      styleSlug: styles[0]?.slug || 'minimalist',
      description: '',
      editorialNote: '',
      imageUrl: '/images/look-linen-tailoring.jpg',
      price: '',
      brand: '',
      productUrl: '',
      sourceSite: '',
      occasion: 'Daily Edit',
      silhouette: 'Relaxed Tailoring',
      colors: 'Butter Cream, Deep Black',
      garments: '',
      trending: true,
    });
    setLookModalOpen(true);
  }

  function openEditLookModal(look) {
    setEditingLook(look);
    lastFetchedUrlRef.current = look.productUrl || '';
    setMetaNotice('');
    setLookForm({
      title: look.title || '',
      styleSlug: look.styleSlug || 'minimalist',
      description: look.description || '',
      editorialNote: look.editorialNote || '',
      imageUrl: look.imageUrl || '/images/look-linen-tailoring.jpg',
      price: look.price || '',
      brand: look.brand || '',
      productUrl: look.productUrl || '',
      sourceSite: look.sourceSite || '',
      occasion: look.occasion || 'Daily Edit',
      silhouette: look.silhouette || 'Relaxed Tailoring',
      colors: (look.colors || []).join(', '),
      garments: (look.garments || []).join(', '),
      trending: Boolean(look.trending),
    });
    setLookModalOpen(true);
  }

  async function handleAutoFillFromUrl(rawUrl, { force = false } = {}) {
    const cleanUrl = String(rawUrl || '').trim();
    if (!/^https?:\/\/.+\..+/i.test(cleanUrl)) return;
    if (!force && lastFetchedUrlRef.current === cleanUrl) return;

    lastFetchedUrlRef.current = cleanUrl;
    setFetchingMeta(true);
    setMetaNotice('');
    setError('');
    try {
      const res = await api.fetchProductMeta(cleanUrl);
      const m = res.metadata || {};
      const validStyleSlugs = new Set(styles.map((s) => s.slug));

      setLookForm((prev) => ({
        ...prev,
        productUrl: m.productUrl || cleanUrl,
        sourceSite: m.sourceSite || inferSiteName(cleanUrl) || prev.sourceSite,
        brand: m.brand || prev.brand,
        title: m.title || prev.title,
        description: m.description || prev.description,
        price: m.price || prev.price,
        imageUrl: m.imageUrl || prev.imageUrl,
        styleSlug: m.styleSlug && validStyleSlugs.has(m.styleSlug) ? m.styleSlug : prev.styleSlug,
        occasion: m.occasion || prev.occasion,
        colors: m.colors || prev.colors,
      }));

      setMetaNotice(
        res.warning ||
          `Auto-filled product details from ${m.sourceSite || inferSiteName(cleanUrl) || 'website'}.`
      );
      if (res.warning) {
        toast(res.warning);
      } else {
        toast.success('Product details auto-filled');
      }
    } catch (err) {
      const msg = err.message || 'Could not fetch details from this URL.';
      setMetaNotice(msg);
      toast.error(msg);
    } finally {
      setFetchingMeta(false);
    }
  }

  async function handleSaveLook(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingLook) {
        await api.updateLook(editingLook._id, lookForm);
        toast.success('Look updated in MongoDB');
      } else {
        await api.createLook(lookForm);
        toast.success('New look published to MongoDB');
      }
      setLookModalOpen(false);
      await fetchOverview();
    } catch (err) {
      const msg = err.message || 'Failed to save look';
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleTrending(look) {
    try {
      await api.updateLook(look._id, { trending: !look.trending });
      await fetchOverview();
      toast.success(!look.trending ? 'Marked as Trending' : 'Removed from Trending');
    } catch (err) {
      const msg = err.message || 'Failed to update trending flag';
      setError(msg);
      toast.error(msg);
    }
  }

  function handleDeleteLook(look) {
    setDeleteTarget({ type: 'look', item: look });
  }

  function openNewStyleModal() {
    setEditingStyle(null);
    setStyleForm({
      name: '',
      tagline: '',
      description: '',
      imageUrl: '/images/style-minimalist.jpg',
      palette: '#FFF9D9, #080808, #D8D4C3',
      keyPieces: '',
      keywords: '',
      featuredOrder: styles.length + 1,
    });
    setStyleModalOpen(true);
  }

  function openEditStyleModal(style) {
    setEditingStyle(style);
    setStyleForm({
      name: style.name || '',
      tagline: style.tagline || '',
      description: style.description || '',
      imageUrl: style.imageUrl || '/images/style-minimalist.jpg',
      palette: (style.palette || []).join(', '),
      keyPieces: (style.keyPieces || []).join(', '),
      keywords: (style.keywords || []).join(', '),
      featuredOrder: style.featuredOrder ?? 1,
    });
    setStyleModalOpen(true);
  }

  async function handleReorderStyle(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= styles.length) return;
    const current = styles[index];
    const swapWith = styles[targetIndex];
    try {
      await Promise.all([
        api.updateStyle(current._id, { featuredOrder: swapWith.featuredOrder ?? targetIndex + 1 }),
        api.updateStyle(swapWith._id, { featuredOrder: current.featuredOrder ?? index + 1 }),
      ]);
      await fetchOverview();
      toast.success('Card order updated');
    } catch (err) {
      toast.error(err.message || 'Could not reorder cards');
    }
  }

  async function handleSaveStyle(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingStyle) {
        await api.updateStyle(editingStyle._id, styleForm);
        toast.success('Aesthetic updated in MongoDB');
      } else {
        await api.createStyle(styleForm);
        toast.success('New aesthetic created in MongoDB');
      }
      setStyleModalOpen(false);
      await fetchOverview();
    } catch (err) {
      const msg = err.message || 'Failed to save aesthetic';
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  function handleDeleteStyle(style) {
    setDeleteTarget({ type: 'style', item: style });
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      if (deleteTarget.type === 'look') {
        await api.deleteLook(deleteTarget.item._id);
        toast.success('Look deleted from MongoDB');
      } else {
        await api.deleteStyle(deleteTarget.item._id);
        toast.success('Aesthetic deleted from MongoDB');
      }
      setDeleteTarget(null);
      await fetchOverview();
    } catch (err) {
      const msg = err.message || 'Failed to delete item';
      setError(msg);
      toast.error(msg);
    } finally {
      setDeleting(false);
    }
  }

  if (!adminAuth) {
    return (
      <div className="min-h-screen bg-[#FFF9D9] text-[#080808] flex flex-col justify-between p-5 sm:p-8">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 rounded-full border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2 text-xs font-medium text-[#080808] transition-colors hover:border-[#080808]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Storefront</span>
          </button>
          <Logo heightClass="h-11 sm:h-12" />
        </div>

        <div className="mx-auto my-10 w-full max-w-md rounded-[2rem] border border-[#080808]/15 bg-[#FFFDF2] p-7 sm:p-9 shadow-2xl space-y-6 animate-fade-up">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#080808]">
              <Lock className="h-3 w-3" />
              <span>Private Studio</span>
            </div>
            <h1 className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#080808]">
              Admin Studio Login
            </h1>
            <p className="text-xs leading-relaxed text-[#4A483E]">
              Enter your Admin ID and password to manage looks, prices, and Discover cards.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-[0.14em] text-[#080808]">
                Admin ID
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="Enter admin ID"
                className="w-full rounded-xl border border-[#080808]/15 bg-[#FFF9D9]/60 px-4 py-2.5 text-sm text-[#080808] focus:border-[#080808] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-[0.14em] text-[#080808]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFF9D9]/60 py-2.5 pr-11 pl-4 text-sm text-[#080808] focus:border-[#080808] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#4A483E] hover:text-[#080808]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-[#080808] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] transition-colors hover:bg-[#1E1E1E] disabled:opacity-60"
            >
              {loggingIn ? 'Verifying...' : 'Log In to Studio'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#4A483E]">Soulfindfit Protected Studio Portal</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9D9] text-[#080808]">
      {/* Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#080808]/10 bg-[#FFF9D9]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#080808]/15 bg-[#FFFDF2] px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-medium text-[#080808] transition-colors hover:border-[#080808]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden xs:inline sm:inline">Storefront</span>
            </button>
            <Logo heightClass="h-11 sm:h-12" />
            <span className="hidden md:inline-flex whitespace-nowrap rounded-full bg-[#080808] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF9D9]">
              Admin Studio
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={fetchOverview}
              aria-label="Refresh MongoDB data"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#080808]/15 bg-[#FFFDF2] text-[#080808] hover:border-[#080808]"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleAdminLogout}
              aria-label="Log out from Admin Studio"
              title="Log Out"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#080808]/15 bg-[#FFFDF2] text-[#080808] hover:border-[#080808]"
            >
              <LogOut className="h-4 w-4" />
            </button>

            {tab === 'styles' ? (
              <button
                type="button"
                onClick={openNewStyleModal}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#080808] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
              >
                <Plus className="h-4 w-4" />
                <span>Add Aesthetic</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={openNewLookModal}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#080808] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#FFF9D9] hover:bg-[#1E1E1E]"
              >
                <Plus className="h-4 w-4" />
                <span>Add Look</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-10 sm:space-y-12">
        {loading ? (
          <AdminDashboardSkeleton />
        ) : (
          <>
            {/* KPI Overview */}
        <section aria-label="Database Metrics" className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {[
            { label: 'Curated Looks', value: stats?.totalLooks ?? '—' },
            { label: 'Trending Looks', value: stats?.trendingCount ?? '—' },
            { label: 'Aesthetics', value: stats?.totalStyles ?? '—' },
            { label: 'Total Saves', value: stats?.totalSaves ?? '—' },
            { label: 'Quiz Profiles', value: stats?.completedQuizzes ?? '—' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-5"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A483E]">
                {item.label}
              </p>
              <p className="mt-2 font-[var(--font-display)] text-3xl font-medium tracking-tight text-[#080808]">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {error && (
          <div role="alert" className="rounded-2xl border border-red-800/20 bg-[#FFFDF2] px-5 py-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#080808]/10 pb-4">
          {[
            { id: 'looks', label: `Looks (${looks.length})` },
            { id: 'styles', label: `Discover Cards (${styles.length})` },
            { id: 'profiles', label: `Style Profiles (${profiles.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-all ${
                tab === t.id
                  ? 'bg-[#080808] text-[#FFF9D9]'
                  : 'border border-[#080808]/15 bg-[#FFFDF2] text-[#080808] hover:border-[#080808]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Looks Grid */}
        {tab === 'looks' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {looks.map((look) => (
              <article
                key={look._id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#080808]/10 bg-[#FFFDF2]"
              >
                <div className="flex gap-4 p-5">
                  <img
                    src={resolveAssetUrl(look.imageUrl)}
                    alt={look.title}
                    className="h-32 w-24 shrink-0 rounded-2xl object-cover bg-[#F4ECC5]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]">
                        {look.styleCategory}
                      </span>
                      {look.price && (
                        <span className="text-xs font-semibold text-[#080808]">{look.price}</span>
                      )}
                    </div>
                    <h3 className="font-[var(--font-display)] text-base font-medium text-[#080808] truncate">
                      {look.title}
                    </h3>
                    <p className="text-xs text-[#4A483E] line-clamp-2">{look.description}</p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#4A483E]">
                      {look.brand && (
                        <span className="font-medium text-[#080808]">{look.brand}</span>
                      )}
                      <span>{look.occasion}</span>
                      {look.productUrl && (
                        <a
                          href={look.productUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#080808] underline underline-offset-2"
                        >
                          <WebsiteLogoBadge sourceSite={look.sourceSite} productUrl={look.productUrl} compact />
                          <span>{look.sourceSite || 'Product Link'}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-[#080808]/8 px-5 py-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => handleToggleTrending(look)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition-colors ${
                      look.trending
                        ? 'bg-[#080808] text-[#FFF9D9]'
                        : 'border border-[#080808]/20 text-[#4A483E] hover:text-[#080808]'
                    }`}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>{look.trending ? 'Trending' : 'Standard'}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditLookModal(look)}
                      aria-label={`Edit ${look.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#080808]/15 hover:border-[#080808]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteLook(look)}
                      aria-label={`Delete ${look.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#080808]/15 text-red-700 hover:border-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Aesthetics / Discover Your Aesthetic Cards Tab */}
        {tab === 'styles' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#080808]">
                  Homepage &ldquo;Discover Your Aesthetic&rdquo; Cards
                </p>
                <p className="mt-0.5 text-xs text-[#4A483E]">
                  Edit any card&rsquo;s image, title, tagline, description, palette, or display order—changes update the homepage immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewStyleModal}
                className="self-start rounded-full bg-[#080808] px-4 py-2 text-xs font-medium text-[#FFF9D9] hover:bg-[#1E1E1E]"
              >
                + New Aesthetic Card
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {styles.map((style, index) => (
                <article
                  key={style._id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#080808]/10 bg-[#FFFDF2]"
                >
                  <div className="relative aspect-[4/3] bg-[#F4ECC5]">
                    <img src={resolveAssetUrl(style.imageUrl)} alt={style.name} className="h-full w-full object-cover" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#080808]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#FFF9D9]">
                      #{style.featuredOrder ?? index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div>
                      <h3 className="font-[var(--font-display)] text-lg font-medium text-[#080808]">
                        {style.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#4A483E]">{style.tagline}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#080808]/8 pt-3">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => handleReorderStyle(index, -1)}
                          aria-label={`Move ${style.name} earlier`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#080808]/15 text-xs hover:border-[#080808] disabled:opacity-30"
                        >
                          &larr;
                        </button>
                        <button
                          type="button"
                          disabled={index === styles.length - 1}
                          onClick={() => handleReorderStyle(index, 1)}
                          aria-label={`Move ${style.name} later`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#080808]/15 text-xs hover:border-[#080808] disabled:opacity-30"
                        >
                          &rarr;
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditStyleModal(style)}
                          aria-label={`Edit ${style.name}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#080808]/20 px-3 py-1.5 text-xs font-medium hover:border-[#080808]"
                        >
                          <Pencil className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteStyle(style)}
                          aria-label={`Delete ${style.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#080808]/15 text-red-700 hover:border-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Quiz Profiles Tab */}
        {tab === 'profiles' && (
          <div className="space-y-4">
            {profiles.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#080808]/20 bg-[#FFFDF2] p-10 text-center text-sm text-[#4A483E]">
                No style sessions recorded yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {profiles.map((p) => (
                  <div
                    key={p._id}
                    className="rounded-3xl border border-[#080808]/10 bg-[#FFFDF2] p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs text-[#4A483E]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#080808]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {p.identityTitle || 'Browse Session'}
                      </span>
                      <span>{(p.savedLookIds || []).length} saved</span>
                    </div>
                    {p.primaryAesthetic && (
                      <p className="text-xs text-[#080808]">
                        {p.primaryAesthetic} &times; {p.secondaryAesthetic} &middot; {p.silhouette}
                      </p>
                    )}
                    <p className="text-[11px] text-[#4A483E] truncate">Session: {p.sessionId}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
          </>
        )}
      </main>

      {/* Look Create / Edit Modal */}
      {lookModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/50 p-4 backdrop-blur-sm"
          onClick={() => setLookModalOpen(false)}
        >
          <form
            onSubmit={handleSaveLook}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-[var(--font-display)] text-2xl font-medium">
                {editingLook ? 'Edit Look & Product' : 'Add New Look / Product'}
              </h2>
              <button
                type="button"
                onClick={() => setLookModalOpen(false)}
                className="rounded-full p-2 hover:bg-[#080808]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">
                  External Product URL (Paste link to auto-fill details)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={lookForm.productUrl}
                    onPaste={(e) => {
                      const pasted = e.clipboardData?.getData('text')?.trim();
                      if (pasted && /^https?:\/\/.+\..+/i.test(pasted)) {
                        window.setTimeout(() => handleAutoFillFromUrl(pasted, { force: true }), 10);
                      }
                    }}
                    onChange={(e) => {
                      const nextUrl = e.target.value;
                      const autoSite = inferSiteName(nextUrl);
                      setLookForm((prev) => ({
                        ...prev,
                        productUrl: nextUrl,
                        sourceSite:
                          !prev.sourceSite || prev.sourceSite === inferSiteName(prev.productUrl)
                            ? autoSite
                            : prev.sourceSite,
                      }));
                    }}
                    onBlur={() => {
                      if (/^https?:\/\/.+\..+/i.test(lookForm.productUrl)) {
                        handleAutoFillFromUrl(lookForm.productUrl);
                      }
                    }}
                    placeholder="Paste Flipkart, Amazon, Meesho, Myntra, or Zara link..."
                    className="flex-1 rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={fetchingMeta || !lookForm.productUrl}
                    onClick={() => handleAutoFillFromUrl(lookForm.productUrl, { force: true })}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#080808] px-4 py-2.5 text-xs font-medium text-[#FFF9D9] hover:bg-[#1E1E1E] disabled:opacity-50"
                  >
                    <Wand2 className={`h-3.5 w-3.5 ${fetchingMeta ? 'animate-spin' : ''}`} />
                    <span>{fetchingMeta ? 'Fetching...' : 'Auto-Fill'}</span>
                  </button>
                </div>
                {(fetchingMeta || metaNotice) && (
                  <p className="text-xs text-[#4A483E]">
                    {fetchingMeta ? 'Fetching title, price, image & website details...' : metaNotice}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Title</label>
                <input
                  required
                  value={lookForm.title}
                  onChange={(e) => setLookForm({ ...lookForm, title: e.target.value })}
                  placeholder="e.g. Tailored Wool Blend Blazer"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Price</label>
                <input
                  value={lookForm.price}
                  onChange={(e) => setLookForm({ ...lookForm, price: e.target.value })}
                  placeholder="e.g. ₹3,499 or $145"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">
                  Website Name
                </label>
                <input
                  value={lookForm.sourceSite}
                  onChange={(e) => setLookForm({ ...lookForm, sourceSite: e.target.value })}
                  placeholder="e.g. Flipkart, Amazon, Meesho, Myntra, Zara"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">
                  Brand Name
                </label>
                <input
                  value={lookForm.brand}
                  onChange={(e) => setLookForm({ ...lookForm, brand: e.target.value })}
                  placeholder="e.g. Roadster, Nike, Zara, COS, H&M"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Aesthetic</label>
                <select
                  value={lookForm.styleSlug}
                  onChange={(e) => setLookForm({ ...lookForm, styleSlug: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                >
                  {styles.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image Upload + Preview + URL */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">
                  Product / Look Image
                </label>
                <div className="flex flex-col gap-3 rounded-2xl border border-[#080808]/15 bg-[#FFFDF2] p-4 sm:flex-row sm:items-center">
                  <img
                    src={resolveAssetUrl(lookForm.imageUrl)}
                    alt="Preview"
                    className="h-24 w-20 shrink-0 rounded-xl object-cover bg-[#F4ECC5] border border-[#080808]/10"
                  />
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#080808] px-4 py-2 text-xs font-medium text-[#FFF9D9] hover:bg-[#1E1E1E]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImage}
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e.target.files?.[0], 'look')}
                        />
                      </label>

                      <select
                        value={LOCAL_IMAGE_PRESETS.includes(lookForm.imageUrl) ? lookForm.imageUrl : ''}
                        onChange={(e) => {
                          if (e.target.value) setLookForm({ ...lookForm, imageUrl: e.target.value });
                        }}
                        className="rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-3 py-2 text-xs focus:outline-none"
                      >
                        <option value="">Or choose preset...</option>
                        {LOCAL_IMAGE_PRESETS.map((p) => (
                          <option key={p} value={p}>
                            {p.replace('/images/', '')}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      required
                      value={lookForm.imageUrl}
                      onChange={(e) => setLookForm({ ...lookForm, imageUrl: e.target.value })}
                      placeholder="Image URL or /uploads/..."
                      className="w-full rounded-xl border border-[#080808]/15 bg-[#FFF9D9]/50 px-3.5 py-2 text-xs focus:border-[#080808] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Occasion</label>
                <select
                  value={lookForm.occasion}
                  onChange={(e) => setLookForm({ ...lookForm, occasion: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                >
                  {OCCASION_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Silhouette</label>
                <select
                  value={lookForm.silhouette}
                  onChange={(e) => setLookForm({ ...lookForm, silhouette: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                >
                  {SILHOUETTE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Colors (comma-separated)</label>
                <input
                  value={lookForm.colors}
                  onChange={(e) => setLookForm({ ...lookForm, colors: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Short Description</label>
                <textarea
                  required
                  rows={2}
                  value={lookForm.description}
                  onChange={(e) => setLookForm({ ...lookForm, description: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Key Garments (comma-separated)</label>
                <input
                  value={lookForm.garments}
                  onChange={(e) => setLookForm({ ...lookForm, garments: e.target.value })}
                  placeholder="Linen blazer, Wide trousers, Leather loafers"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm sm:col-span-2">
                <input
                  type="checkbox"
                  checked={lookForm.trending}
                  onChange={(e) => setLookForm({ ...lookForm, trending: e.target.checked })}
                  className="h-4 w-4 accent-[#080808]"
                />
                <span>Feature in Trending Looks</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setLookModalOpen(false)}
                className="rounded-full border border-[#080808]/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploadingImage}
                className="rounded-full bg-[#080808] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9] disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingLook ? 'Update Look' : 'Publish Look'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Style Create / Edit Modal */}
      {styleModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/50 p-4 backdrop-blur-sm"
          onClick={() => setStyleModalOpen(false)}
        >
          <form
            onSubmit={handleSaveStyle}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-[var(--font-display)] text-2xl font-medium">
                  {editingStyle ? 'Edit Discover Aesthetic Card' : 'Add Discover Aesthetic Card'}
                </h2>
                <p className="mt-0.5 text-xs text-[#4A483E]">
                  Displayed in the &ldquo;Discover Your Aesthetic&rdquo; grid on the homepage.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStyleModalOpen(false)}
                className="rounded-full p-2 hover:bg-[#080808]/8"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Aesthetic Title</label>
                <input
                  required
                  value={styleForm.name}
                  onChange={(e) => setStyleForm({ ...styleForm, name: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Card Order</label>
                <input
                  type="number"
                  min={1}
                  value={styleForm.featuredOrder}
                  onChange={(e) => setStyleForm({ ...styleForm, featuredOrder: Number(e.target.value) || 1 })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Tagline</label>
                <input
                  required
                  value={styleForm.tagline}
                  onChange={(e) => setStyleForm({ ...styleForm, tagline: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Description</label>
                <textarea
                  required
                  rows={3}
                  value={styleForm.description}
                  onChange={(e) => setStyleForm({ ...styleForm, description: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-2 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Cover Image</label>
                <div className="flex flex-col gap-3 rounded-2xl border border-[#080808]/15 bg-[#FFFDF2] p-4 sm:flex-row sm:items-center">
                  <img
                    src={resolveAssetUrl(styleForm.imageUrl)}
                    alt="Card preview"
                    className="h-24 w-20 shrink-0 rounded-xl object-cover bg-[#F4ECC5] border border-[#080808]/10"
                  />
                  <div className="flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#080808] px-4 py-2 text-xs font-medium text-[#FFF9D9]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImage}
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e.target.files?.[0], 'style')}
                        />
                      </label>
                      <select
                        value={LOCAL_IMAGE_PRESETS.includes(styleForm.imageUrl) ? styleForm.imageUrl : ''}
                        onChange={(e) => {
                          if (e.target.value) setStyleForm({ ...styleForm, imageUrl: e.target.value });
                        }}
                        className="rounded-full border border-[#080808]/15 bg-[#FFF9D9] px-3 py-2 text-xs focus:outline-none"
                      >
                        <option value="">Or choose preset...</option>
                        {LOCAL_IMAGE_PRESETS.map((p) => (
                          <option key={p} value={p}>
                            {p.replace('/images/', '')}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      required
                      value={styleForm.imageUrl}
                      onChange={(e) => setStyleForm({ ...styleForm, imageUrl: e.target.value })}
                      className="w-full rounded-xl border border-[#080808]/15 bg-[#FFF9D9]/50 px-3.5 py-2 text-xs focus:border-[#080808] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Palette Hexes (comma-separated)</label>
                <input
                  value={styleForm.palette}
                  onChange={(e) => setStyleForm({ ...styleForm, palette: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Key Wardrobe Pieces</label>
                <input
                  value={styleForm.keyPieces}
                  onChange={(e) => setStyleForm({ ...styleForm, keyPieces: e.target.value })}
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-3">
                <label className="text-xs font-medium uppercase tracking-[0.14em]">Keywords (comma-separated)</label>
                <input
                  value={styleForm.keywords}
                  onChange={(e) => setStyleForm({ ...styleForm, keywords: e.target.value })}
                  placeholder="cashmere, tailored, minimal"
                  className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm focus:border-[#080808] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStyleModalOpen(false)}
                className="rounded-full border border-[#080808]/20 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || uploadingImage}
                className="rounded-full bg-[#080808] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9] disabled:opacity-60"
              >
                {saving ? 'Saving...' : editingStyle ? 'Update Aesthetic' : 'Create Aesthetic'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Custom Delete Confirmation Popup */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm deletion"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/55 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setDeleteTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] p-6 sm:p-7 shadow-2xl space-y-5 animate-fade-up"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-red-800/20 bg-red-800/10 text-red-800">
                <Trash2 className="h-5 w-5" />
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                aria-label="Close confirmation"
                className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8 disabled:opacity-50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="font-[var(--font-display)] text-xl font-medium text-[#080808]">
                Delete {deleteTarget.type === 'look' ? 'this Look' : 'this Aesthetic'}?
              </h2>
              <p className="text-sm leading-relaxed text-[#4A483E]">
                This will permanently remove{' '}
                <strong className="font-medium text-[#080808]">
                  &ldquo;{deleteTarget.item.title || deleteTarget.item.name}&rdquo;
                </strong>{' '}
                from your MongoDB database.
              </p>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[#080808]/10 bg-[#FFFDF2] p-3">
              {deleteTarget.item.imageUrl && (
                <img
                  src={resolveAssetUrl(deleteTarget.item.imageUrl)}
                  alt={deleteTarget.item.title || deleteTarget.item.name}
                  className="h-14 w-12 shrink-0 rounded-xl object-cover bg-[#F4ECC5]"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[#080808]">
                  {deleteTarget.item.title || deleteTarget.item.name}
                </p>
                <p className="truncate text-xs text-[#4A483E]">
                  {deleteTarget.type === 'look'
                    ? `${deleteTarget.item.styleCategory}${deleteTarget.item.price ? ` · ${deleteTarget.item.price}` : ''}`
                    : deleteTarget.item.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#080808]/20 bg-[#FFFDF2] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#080808] hover:border-[#080808] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="rounded-full bg-red-800 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF9D9] transition-colors hover:bg-red-900 disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
