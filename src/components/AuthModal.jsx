import { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';

const BLOCKED_TEMP_DOMAINS = new Set([
  '10minutemail.com',
  '10minutemail.net',
  '10minutemail.org',
  '10minmail.com',
  '20minutemail.com',
  '33mail.com',
  'anonbox.net',
  'burnermail.io',
  'crazymailing.com',
  'discard.email',
  'dispostable.com',
  'dropmail.me',
  'emailondeck.com',
  'fakeinbox.com',
  'fakemailgenerator.com',
  'getairmail.com',
  'getnada.com',
  'grr.la',
  'guerrillamail.biz',
  'guerrillamail.com',
  'guerrillamail.de',
  'guerrillamail.info',
  'guerrillamail.net',
  'guerrillamail.org',
  'harakirimail.com',
  'inboxbear.com',
  'mailcatch.com',
  'maildrop.cc',
  'mailinator.com',
  'mailinator.net',
  'mailnesia.com',
  'mintemail.com',
  'moakt.com',
  'mohmal.com',
  'mytemp.email',
  'nada.email',
  'sharklasers.com',
  'spam4.me',
  'spamgourmet.com',
  'temp-mail.de',
  'temp-mail.io',
  'temp-mail.org',
  'temp-mail.ru',
  'tempail.com',
  'tempemail.net',
  'tempinbox.com',
  'tempmail.com',
  'tempmail.net',
  'tempmail.org',
  'tempmail.plus',
  'tempmailaddress.com',
  'tempmailo.com',
  'throwawaymail.com',
  'tmpmail.net',
  'tmpmail.org',
  'trashmail.com',
  'trashmail.me',
  'trashmail.net',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
]);

const TEMP_PATTERNS = [
  /tempmail/i,
  /temp-mail/i,
  /10min(?:ute)?mail/i,
  /guerrillamail/i,
  /mailinator/i,
  /yopmail/i,
  /throwaway/i,
  /trashmail/i,
  /fakeinbox/i,
  /disposable/i,
  /burnermail/i,
  /maildrop/i,
  /getnada/i,
  /sharklasers/i,
];

function isBlockedTempEmail(rawEmail = '') {
  const email = String(rawEmail).toLowerCase().trim();
  const domain = email.split('@')[1] || '';
  if (!domain) return false;
  if (BLOCKED_TEMP_DOMAINS.has(domain)) return true;
  const parts = domain.split('.');
  for (let i = 1; i < parts.length - 1; i += 1) {
    if (BLOCKED_TEMP_DOMAINS.has(parts.slice(i).join('.'))) return true;
  }
  return TEMP_PATTERNS.some((re) => re.test(domain));
}

export function AuthModal({
  open,
  subtitle = 'Log in to save outfits to your personal Wishlist.',
  onClose,
  onLogin,
  onRegister,
}) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, submitting, onClose]);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (isBlockedTempEmail(email)) {
      setError('Temporary or disposable email addresses are not allowed. Please use a permanent email.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await onLogin({ email, password });
      } else {
        await onRegister({ name, email, password });
      }
      setPassword('');
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to Soulfindfit"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/50 p-5 sm:p-6 backdrop-blur-sm"
      onClick={() => !submitting && onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[2rem] border border-[#080808]/15 bg-[#FFF9D9] p-6 sm:p-8 shadow-2xl space-y-6 animate-fade-up"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#080808]/15 bg-[#FFFDF2] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#080808]">
              <Heart className="h-3 w-3" />
              <span>Wishlist Access</span>
            </div>
            <h2 className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#080808]">
              {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h2>
            <p className="text-xs leading-relaxed text-[#4A483E]">{subtitle}</p>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close login modal"
            className="rounded-full p-2 text-[#080808] hover:bg-[#080808]/8"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="grid grid-cols-2 gap-1.5 rounded-full border border-[#080808]/12 bg-[#FFFDF2] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-full py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all ${mode === 'login' ? 'bg-[#080808] text-[#FFF9D9]' : 'text-[#4A483E] hover:text-[#080808]'
              }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-full py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all ${mode === 'register' ? 'bg-[#080808] text-[#FFF9D9]' : 'text-[#4A483E] hover:text-[#080808]'
              }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-[0.14em] text-[#080808]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm text-[#080808] focus:border-[#080808] focus:outline-none"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-[0.14em] text-[#080808]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                const next = e.target.value;
                setEmail(next);
                if (isBlockedTempEmail(next)) {
                  setError('Temporary or disposable emails are not allowed.');
                } else if (error) {
                  setError('');
                }
              }}
              placeholder="you@gmail.com"
              className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm text-[#080808] focus:border-[#080808] focus:outline-none"
            />
            <p className="text-[11px] text-[#4A483E]">
              Use a permanent email address (temporary/disposable emails are blocked).
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium uppercase tracking-[0.14em] text-[#080808]">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-[#080808]/15 bg-[#FFFDF2] px-4 py-2.5 text-sm text-[#080808] focus:border-[#080808] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#080808] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FFF9D9] transition-colors hover:bg-[#1E1E1E] disabled:opacity-60"
          >
            {submitting ? 'Please wait...' : mode === 'login' ? 'Log In & Continue' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}