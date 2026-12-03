import { useState } from 'react';
import { Globe } from 'lucide-react';

function getHostname(productUrl = '') {
  const raw = String(productUrl || '').trim();
  if (!raw) return '';
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).hostname;
  } catch {
    return '';
  }
}

function getKnownKey(sourceSite = '', hostname = '') {
  const combined = `${sourceSite} ${hostname}`.toLowerCase();
  if (combined.includes('flipkart') || combined.includes('fkrt')) return 'flipkart';
  if (combined.includes('amazon') || combined.includes('amzn')) return 'amazon';
  if (combined.includes('meesho') || combined.includes('misho') || combined.includes('msho')) return 'meesho';
  if (combined.includes('myntra')) return 'myntra';
  if (combined.includes('ajio')) return 'ajio';
  if (combined.includes('zara')) return 'zara';
  if (combined.includes('h&m') || /\bhm\b/.test(combined) || combined.includes('hm.com')) return 'hm';
  if (/\bcos\b/.test(combined) || combined.includes('cos.com')) return 'cos';
  if (combined.includes('nykaa')) return 'nykaa';
  if (combined.includes('uniqlo')) return 'uniqlo';
  if (combined.includes('mango')) return 'mango';
  if (combined.includes('asos')) return 'asos';
  return '';
}

function BuiltInSiteIcon({ siteKey, sizeClass }) {
  switch (siteKey) {
    case 'flipkart':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#2874F0] text-[#FFE500] font-bold leading-none ${sizeClass}`}
          title="Flipkart"
        >
          f
        </span>
      );
    case 'amazon':
      return (
        <svg viewBox="0 0 24 24" className={`shrink-0 ${sizeClass}`} aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#111111" />
          <text x="12" y="13.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="sans-serif">
            a
          </text>
          <path d="M7 16.5C10 18.5 14 18.5 17 16.3" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'meesho':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#570A57] text-[#F43397] font-bold leading-none ${sizeClass}`}
          title="Meesho"
        >
          m
        </span>
      );
    case 'myntra':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#FF3F6C] text-white font-bold leading-none ${sizeClass}`}
          title="Myntra"
        >
          M
        </span>
      );
    case 'ajio':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#2C4152] text-white font-bold leading-none ${sizeClass}`}
          title="AJIO"
        >
          A
        </span>
      );
    case 'zara':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#080808] text-[#FFF9D9] font-serif font-bold leading-none ${sizeClass}`}
          title="Zara"
        >
          Z
        </span>
      );
    case 'hm':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#CC071E] text-white font-bold leading-none text-[8px] ${sizeClass}`}
          title="H&M"
        >
          H
        </span>
      );
    case 'cos':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#080808] text-white font-semibold leading-none ${sizeClass}`}
          title="COS"
        >
          C
        </span>
      );
    case 'nykaa':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#FC2779] text-white font-bold leading-none ${sizeClass}`}
          title="Nykaa"
        >
          N
        </span>
      );
    case 'uniqlo':
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-sm bg-[#FF0000] text-white font-bold leading-none ${sizeClass}`}
          title="Uniqlo"
        >
          U
        </span>
      );
    default:
      return null;
  }
}

export function WebsiteLogoBadge({ sourceSite = '', productUrl = '', compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hostname = getHostname(productUrl);
  const siteKey = getKnownKey(sourceSite, hostname);
  const sizeClass = compact ? 'h-4 w-4 text-[9px]' : 'h-[18px] w-[18px] text-[10px]';

  if (siteKey) {
    return <BuiltInSiteIcon siteKey={siteKey} sizeClass={sizeClass} />;
  }

  if (hostname && !imgFailed) {
    return (
      <img
        src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`}
        alt=""
        onError={() => setImgFailed(true)}
        className={`shrink-0 rounded-full object-contain bg-white border border-[#080808]/10 ${sizeClass}`}
      />
    );
  }

  const initial = (sourceSite || hostname || '').trim().charAt(0).toUpperCase();
  if (initial) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#080808] text-[#FFF9D9] font-semibold leading-none ${sizeClass}`}
      >
        {initial}
      </span>
    );
  }

  return <Globe className={compact ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'} />;
}
