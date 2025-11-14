import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Instagram, Languages, Mail, MessageCircle, Minus, Moon, Plus, ShoppingCart, Sun, Trash2 } from 'lucide-react';
import catalogCategories from './data/catalog';
import { useI18n } from './i18n/I18nProvider.jsx';

const getEnvValue = (value, fallback = '') => {
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed) return trimmed;
  }
  return fallback;
};

const LANGUAGE_LABEL_KEYS = {
  en: 'language.english',
  es: 'language.spanish',
  it: 'language.italian',
  pt: 'language.portuguese'
};

const AnimatedLogo = ({ className = '', repeat = 'infinite', animated = true }) => {
  const { t } = useI18n();
  const rawId = useId();
  const baseId = useMemo(() => rawId.replace(/:/g, ''), [rawId]);
  const iterationValue = repeat === 'once' ? '1' : repeat;
  const isAnimated = animated !== false;

  const gradientId = `${baseId}-gradient`;
  const shadowId = `${baseId}-shadow`;
  const outerPathId = `${baseId}-outer`;
  const innerPathId = `${baseId}-inner`;
  const coreId = `${baseId}-core`;
  const highlightId = `${baseId}-highlight`;

  return (
    <svg
      className={className}
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={t('global.logoLabel')}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#f2b63c" />
          <stop offset="100%" stopColor="#f59f0b" />
        </linearGradient>
        <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="rgba(15,23,42,0.25)" />
        </filter>
      </defs>

      {isAnimated && (
        <style>{`
        #${outerPathId} {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          fill-opacity: 0;
          stroke-width: 8;
          animation: ${baseId}-outer 6s ease-in-out ${iterationValue} alternate;
          animation-fill-mode: forwards;
        }

        #${innerPathId} {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          fill-opacity: 0;
          stroke-width: 6;
          animation: ${baseId}-inner 7s ease-in-out ${iterationValue} alternate;
          animation-fill-mode: forwards;
        }

        #${coreId} {
          transform-origin: 256px 256px;
          animation: ${baseId}-core 4.2s ease-in-out ${iterationValue};
          animation-fill-mode: forwards;
        }

        #${highlightId} {
          transform-origin: 256px 256px;
          animation: ${baseId}-highlight 3.8s ease-in-out ${iterationValue};
          animation-fill-mode: forwards;
        }

        @keyframes ${baseId}-outer {
          0% {
            stroke-dashoffset: 2000;
            fill-opacity: 0;
            stroke-width: 8;
          }
          20% {
            fill-opacity: 0;
          }
          60% {
            fill-opacity: 0.15;
          }
          100% {
            stroke-dashoffset: 0;
            fill-opacity: 0.3;
            stroke-width: 0;
          }
        }

        @keyframes ${baseId}-inner {
          0% {
            stroke-dashoffset: 1200;
            fill-opacity: 0;
            stroke-width: 6;
          }
          30% {
            fill-opacity: 0;
          }
          80% {
            fill-opacity: 0.85;
          }
          100% {
            stroke-dashoffset: 0;
            fill-opacity: 1;
            stroke-width: 0;
          }
        }

        @keyframes ${baseId}-core {
          0%, 100% {
            transform: scale(1);
            opacity: 0.65;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.82;
          }
        }

        @keyframes ${baseId}-highlight {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }
      `}</style>
      )}

      <rect x="32" y="32" width="448" height="448" rx="96" fill={`url(#${gradientId})`} />

      <g filter={`url(#${shadowId})`}>
        <path
          id={outerPathId}
          d="M256 128c70.7 0 128 57.3 128 128s-57.3 128-128 128S128 326.7 128 256 185.3 128 256 128zm0 48c-44.2 0-80 35.8-80 80s35.8 80 80 80 80-35.8 80-80-35.8-80-80-80z"
          fill="#0f172a"
          fillOpacity="0.3"
          stroke="#0f172a"
          strokeLinecap="butt"
          strokeLinejoin="round"
          strokeMiterlimit="10"
          fillRule="nonzero"
        />
        <path
          id={innerPathId}
          d="M256 152c64 0 116 52 116 116s-52 116-116 116-116-52-116-116 52-116 116-116zm0 60c-31 0-56 25-56 56s25 56 56 56 56-25 56-56-25-56-56-56z"
          fill="#ffffff"
          stroke="#ffffff"
          strokeLinecap="butt"
          strokeLinejoin="round"
          strokeMiterlimit="10"
          fillRule="nonzero"
        />
      </g>

      <circle id={coreId} cx="256" cy="256" r="42" fill="#0f172a" opacity="0.65" />
      <circle id={highlightId} cx="256" cy="256" r="24" fill="#ffffff" opacity="0.9" />
    </svg>
  );
};

const ThemeToggle = ({ variant = 'default', className = '' }) => {
  const [isDark, setIsDark] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
  }, [isDark]);

  const buttonClasses =
    variant === 'icon'
      ? 'flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/70 text-slate-600 shadow-md backdrop-blur transition hover:border-brand-200 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-300'
      : 'flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur transition hover:border-brand-300 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-brand-500';

  const iconClass = variant === 'icon' ? 'h-5 w-5' : 'h-4 w-4';

  return (
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
      className={`${buttonClasses} ${className}`.trim()}
      aria-label={isDark ? t('theme.ariaDark') : t('theme.ariaLight')}
    >
      {isDark ? <Moon className={iconClass} /> : <Sun className={iconClass} />}
      {variant === 'default' && <span>{isDark ? t('theme.dark') : t('theme.light')}</span>}
    </button>
  );
};

const LanguageSwitcher = ({ className = '', variant = 'default' }) => {
  const { locale, setLocale, availableLocales, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const options = useMemo(() => {
    return availableLocales
      .map((code) => ({ code, label: t(LANGUAGE_LABEL_KEYS[code] ?? LANGUAGE_LABEL_KEYS.en) }))
      .filter((option) => Boolean(option.label));
  }, [availableLocales, t]);

  const currentOption = useMemo(
    () => options.find((option) => option.code === locale) ?? options[0],
    [locale, options]
  );

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleSelect = useCallback((code) => {
    setLocale(code);
    closeMenu();
  }, [closeMenu, setLocale]);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') {
      return undefined;
    }

    const handleClickOutside = (event) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target) &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeMenu, isOpen]);

  const buttonClasses = variant === 'mobile'
    ? 'h-10 w-10'
    : 'h-11 w-11';

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        ref={triggerRef}
        onClick={toggleMenu}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`group relative flex items-center justify-center rounded-full border border-white/40 bg-white/70 text-slate-600 shadow-md backdrop-blur transition hover:border-brand-200 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-300 ${buttonClasses}`}
      >
        <Languages className="h-5 w-5" />
        <span className="sr-only">{`${t('language.label')}: ${currentOption?.label ?? locale.toUpperCase()}`}</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-transparent transition group-hover:border-brand-200/70 dark:group-hover:border-brand-500/70"
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            ref={menuRef}
            role="listbox"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 z-50 mt-3 w-48 overflow-hidden rounded-2xl border border-white/40 bg-white/90 p-2 text-sm font-medium text-slate-600 shadow-xl shadow-slate-900/10 backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/85 dark:text-slate-200"
          >
            {options.map((option) => {
              const isActive = option.code === locale;
              return (
                <li key={option.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleSelect(option.code)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 transition hover:bg-brand-100/70 hover:text-brand-700 dark:hover:bg-brand-500/20 dark:hover:text-brand-200 ${
                      isActive
                        ? 'bg-brand-100/80 text-brand-700 dark:bg-brand-500/30 dark:text-brand-200'
                        : ''
                    }`}
                  >
                    <span>{option.label}</span>
                    {isActive && <Check className="h-4 w-4" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

const useProductCategories = () => useMemo(() => catalogCategories, []);

const WHATSAPP_BASE_URL = getEnvValue(import.meta.env.VITE_WHATSAPP_BASE_URL, 'https://wa.me/');
const INSTAGRAM_URL = getEnvValue(import.meta.env.VITE_INSTAGRAM_URL, 'https://instagram.com/vijoshop.store');
const EXTRA_CONTACT_LABEL = getEnvValue(import.meta.env.VITE_CONTACT_EXTRA_LABEL);
const EXTRA_CONTACT_URL = getEnvValue(import.meta.env.VITE_CONTACT_EXTRA_URL);
const EXTRA_CONTACT_DESCRIPTION = getEnvValue(import.meta.env.VITE_CONTACT_EXTRA_DESCRIPTION);

const MAX_QTY = 10;
const LOCALE_TO_INTL = {
  en: 'en-US',
  es: 'es-ES',
  it: 'it-IT',
  pt: 'pt-BR'
};

const createCurrencyFormatter = (locale) =>
  new Intl.NumberFormat(LOCALE_TO_INTL[locale] ?? LOCALE_TO_INTL.en, {
    style: 'currency',
    currency: 'USD'
  });

const useCurrencyFormat = () => {
  const { locale } = useI18n();
  const formatter = useMemo(() => createCurrencyFormatter(locale), [locale]);

  return useCallback((value) => formatter.format(value ?? 0), [formatter]);
};

const setGlowPosition = (event) => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  target.style.setProperty('--glow-x', `${x}px`);
  target.style.setProperty('--glow-y', `${y}px`);
};

const clearGlowPosition = (event) => {
  const target = event.currentTarget;
  target.style.removeProperty('--glow-x');
  target.style.removeProperty('--glow-y');
};

const ProductCarousel = ({ category, cart, onIncrement, onDecrement, onRemove, hasCartItems = false }) => {
  const { t } = useI18n();
  const formatCurrency = useCurrencyFormat();
  const items = category?.items ?? [];

  if (!category) {
    return null;
  }

  const gridLayout = hasCartItems
    ? 'mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-2'
    : 'mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4';

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/40 bg-white/70 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl supports-[backdrop-filter]:bg-white/40 dark:border-white/10 dark:bg-slate-900/60 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:bg-slate-100/10 dark:text-slate-300">
            {category.icon} {category.title}
          </span>
          <h3 className="text-3xl font-black text-slate-900 dark:text-slate-50">{t('productCarousel.badge')}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t('productCarousel.subtitle')}
          </p>
        </div>
      </div>

      <div className={gridLayout}>
        {items.map((item) => {
          const selectedEntry = cart[item.id];
          const selectedQty = selectedEntry?.qty ?? 0;
          const isSelected = selectedQty > 0;
          const isMaxed = selectedQty >= MAX_QTY;
          const priceValue = typeof item.price === 'number' ? item.price : Number(item.price) || 0;
          const formattedPrice = item.priceLabel ?? formatCurrency(priceValue);

          return (
            <motion.article
              key={item.id}
              data-product-card="true"
              className={`group relative flex h-full flex-col overflow-hidden rounded-[26px] border p-6 shadow-lg transition min-h-[360px] sm:min-h-[420px] lg:min-h-[460px] ${
                isSelected
                  ? 'border-brand-300 bg-brand-50/90 shadow-brand-500/20 dark:border-brand-500/70 dark:bg-brand-500/10'
                  : 'border-slate-200 bg-white/95 dark:border-slate-700 dark:bg-slate-900/70'
              }`}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="flex flex-1 flex-col gap-5">
                <header className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:bg-slate-100/10 dark:text-slate-300">
                      {category.icon} {category.title}
                    </span>
                    {isSelected && (
                      <button
                        type="button"
                        onClick={() => onRemove?.(item.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-500 transition hover:bg-red-500 hover:text-white dark:border-red-500/60 dark:text-red-300 dark:hover:bg-red-500"
                        aria-label={t('productCarousel.remove', { name: item.name })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                    {item.name}
                  </h4>
                  <p className="text-sm font-medium text-brand-600 dark:text-brand-300">
                    {item.highlight}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <ul className="grid gap-1 text-xs text-slate-500 dark:text-slate-400 sm:grid-cols-2 sm:gap-y-1.5">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500/70"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </header>

                <div className="mt-auto space-y-4 border-t border-slate-200/50 pt-4 dark:border-white/10">
                  <div className="flex items-end justify-between gap-3">
                    <span className="text-lg font-semibold leading-tight text-slate-900 dark:text-slate-50">{formattedPrice}</span>
                    {isSelected ? (
                      priceValue > 0 ? (
                        <span className="flex min-h-[1.25rem] items-center text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                          {t('productCarousel.cartTotalLabel', { amount: formatCurrency(priceValue * selectedQty) })}
                        </span>
                      ) : (
                        <span className="flex min-h-[1.25rem] items-center text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
                          {t('productCarousel.selectedQuantity', { qty: selectedQty })}
                        </span>
                      )
                    ) : (
                      <span className="flex min-h-[1.25rem] items-center text-xs font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{t('productCarousel.available')}</span>
                    )}
                  </div>
                  {isSelected ? (
                    <div className="flex w-full items-center justify-between gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3 py-2 text-sm font-semibold text-brand-600 shadow-sm shadow-brand-500/10 transition dark:border-brand-400/40 dark:bg-brand-500/10 dark:text-brand-100 min-h-[2.75rem]">
                      <button
                        type="button"
                        onClick={() => onDecrement(item)}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-600 shadow transition hover:bg-brand-100 dark:bg-slate-900 dark:text-brand-200 dark:hover:bg-brand-500/30"
                        aria-label={t('productCarousel.decrement')}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[2ch] text-center">{selectedQty}</span>
                      <button
                        type="button"
                        onClick={() => onIncrement(item)}
                        disabled={isMaxed}
                        className={`flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white shadow transition hover:bg-brand-600 ${isMaxed ? 'cursor-not-allowed opacity-50 hover:bg-brand-500' : ''}`}
                        aria-label={t('productCarousel.increment')}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onIncrement(item)}
                      onMouseMove={setGlowPosition}
                      onMouseLeave={clearGlowPosition}
                      className="group relative inline-flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-white/70 bg-white/70 px-5 text-sm font-semibold text-slate-900 shadow-md shadow-brand-500/25 backdrop-blur transition hover:border-brand-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
                    >
                      <span
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        style={{ background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(242, 182, 60, 0.5), rgba(242, 182, 60, 0.12) 65%)' }}
                      />
                      <span className="relative z-10 flex items-center gap-2">
                        {t('buttons.addToCart')}
                        <ShoppingCart className="h-4 w-4" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};

const CartPanel = ({ cart, onIncrement, onDecrement, onRemove, onClear, className = '' }) => {
  const { t } = useI18n();
  const formatCurrency = useCurrencyFormat();
  const items = Object.values(cart);
  const totalUnits = items.reduce((total, entry) => total + entry.qty, 0);
  const subtotal = items.reduce((sum, entry) => {
    const numericPrice = parseFloat(String(entry.price || '').replace(/[^0-9.]+/g, '')) || 0;
    return sum + numericPrice * entry.qty;
  }, 0);
  const formattedSubtotal = formatCurrency(subtotal);

  const whatsappUrl = useMemo(() => {
    const base = WHATSAPP_BASE_URL;
    if (!items.length) return base;
    const summary = items
      .map((entry) => `${entry.qty} × ${entry.name}`)
      .join('\n');
    const totalLine = t('cart.subtotalLabel', { amount: formattedSubtotal });
    const message = t('cart.whatsappMessage', {
      summary,
      total: totalLine
    });
    const separator = base.includes('?') ? '&' : '?';
    return `${base}${separator}text=${encodeURIComponent(message)}`;
  }, [formattedSubtotal, items, t]);

  return (
    <>
      <aside
        className={`hidden lg:block lg:sticky lg:top-28 rounded-[28px] border border-white/40 bg-white/65 p-5 shadow-lg shadow-slate-900/10 backdrop-blur-xl supports-[backdrop-filter]:bg-white/35 dark:border-white/10 dark:bg-slate-900/60 ${className}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('cart.panelTitle')}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('cart.panelSubtitle')}</p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-brand-200 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-200"
              aria-label={t('cartActions.clear')}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-white/40 bg-white/60 p-6 text-sm text-slate-500 shadow-inner dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-400">
            {t('cart.empty')}
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <ul className="space-y-3">
              {items.map((entry) => {
                const unitPrice = formatCurrency(entry.price ?? 0);
                const lineTotal = formatCurrency((entry.price ?? 0) * entry.qty);

                return (
                  <li
                    key={entry.id}
                    className="rounded-2xl border border-white/40 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-slate-900/60"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{entry.name}</p>
                        {entry.highlight && (
                          <p className="text-xs text-brand-600 dark:text-brand-200">{entry.highlight}</p>
                        )}
                        <p className="text-xs text-slate-500 dark:text-slate-400">{entry.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(entry.id)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition hover:border-red-200 hover:text-red-500 dark:border-slate-700 dark:text-slate-500 dark:hover:border-red-500/60 dark:hover:text-red-300"
                        aria-label={t('cartActions.remove')}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                      <div className="space-y-1">
                        <p className="text-xs uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">{t('cart.unitPrice')}</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{unitPrice}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">{t('cart.subtotal', { amount: lineTotal })}</p>
                      </div>
                      <div className="flex items-center justify-end gap-2 rounded-full border border-brand-200 bg-brand-50/80 px-2 py-1 text-sm font-semibold text-brand-600 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-100">
                        <button
                          type="button"
                          onClick={() => onDecrement(entry)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-600 shadow transition hover:bg-brand-100 dark:bg-slate-900 dark:text-brand-200 dark:hover:bg-brand-500/30"
                          aria-label={t('cartActions.decrease')}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[2ch] text-center">{entry.qty}</span>
                        <button
                          type="button"
                          onClick={() => onIncrement(entry)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white shadow transition hover:bg-brand-600"
                          aria-label={t('cartActions.increase')}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="rounded-2xl border border-brand-200/70 bg-brand-50/95 p-4 text-sm text-brand-700 shadow-sm dark:border-brand-500/40 dark:bg-brand-500/15 dark:text-brand-200">
              <div className="flex items-center justify-between">
                <span>{t('cart.totalUnits')}</span>
                <span className="font-semibold">{totalUnits}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-base font-semibold">
                <span>{t('cart.estimatedSubtotal')}</span>
                <span>{formattedSubtotal}</span>
              </div>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onMouseMove={setGlowPosition}
              onMouseLeave={clearGlowPosition}
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-full border border-white/70 bg-white/70 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-brand-500/30 backdrop-blur transition hover:border-brand-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(242, 182, 60, 0.55), rgba(242, 182, 60, 0.12) 65%)' }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {t('buttons.buy')}
                <ShoppingCart className="h-4 w-4" />
              </span>
            </motion.a>
          </div>
        )}
      </aside>

      <div className="fixed inset-x-0 bottom-4 z-50 px-4 lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center gap-4 rounded-3xl border border-white/40 bg-white/80 px-4 py-3 shadow-2xl shadow-slate-900/20 backdrop-blur-xl supports-[backdrop-filter]:bg-white/45 dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex-1 space-y-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {items.length > 0 ? t('cart.itemsCount', { count: totalUnits }) : t('cart.mobileCartEmpty')}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {items.length > 0 ? t('cart.subtotalLabel', { amount: formattedSubtotal }) : t('cart.mobileSelectProducts')}
            </p>
            {items.length > 0 && (
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                {t('cart.mobileLastAdded')}: <span className="font-semibold text-slate-600 dark:text-slate-200">{items[items.length - 1].name}</span>
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-red-200 hover:text-red-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-500/60 dark:hover:text-red-300"
                aria-label={t('cartActions.clear')}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onMouseMove={setGlowPosition}
              onMouseLeave={clearGlowPosition}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/70 bg-white/70 px-5 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-brand-500/30 backdrop-blur transition hover:border-brand-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(242, 182, 60, 0.55), rgba(242, 182, 60, 0.12) 65%)' }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {t('buttons.buy')}
                <ShoppingCart className="h-4 w-4" />
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </>
  );
};

const App = () => {
  const { t } = useI18n();
  const categories = useProductCategories();
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [cart, setCart] = useState({});

  const activeCategory = categories[activeCategoryIndex];
  const cartItemIds = useMemo(() => Object.keys(cart), [cart]);
  const hasCartItems = cartItemIds.length > 0;
  const contactEntries = useMemo(() => {
    const entries = [];

    const whatsappLink = WHATSAPP_BASE_URL && !/^https:\/\/wa\.me\/?$/.test(WHATSAPP_BASE_URL) ? WHATSAPP_BASE_URL : '';
    if (whatsappLink) {
      entries.push({
        id: 'whatsapp',
        href: whatsappLink,
        label: t('contact.whatsappLabel'),
        description: t('contact.whatsappDescription'),
        icon: MessageCircle,
        hoverClass: 'hover:border-[#25D366] hover:text-[#128C7E] dark:hover:border-[#25D366]',
        iconClass:
          'bg-[#25D366]/10 text-[#128C7E] group-hover:bg-[#25D366] group-hover:text-white dark:bg-[#25D366]/20 dark:text-[#25D366]/90 dark:group-hover:bg-[#25D366]'
      });
    }

    if (INSTAGRAM_URL) {
      entries.push({
        id: 'instagram',
        href: INSTAGRAM_URL,
        label: t('contact.instagramLabel'),
        description: t('contact.instagramDescription'),
        icon: Instagram,
        hoverClass: 'hover:border-[#E1306C] hover:text-[#E1306C] dark:hover:border-[#E1306C]',
        iconClass:
          'bg-[#E1306C]/10 text-[#C13584] group-hover:bg-[#E1306C] group-hover:text-white dark:bg-[#E1306C]/20 dark:text-[#E1306C]/90 dark:group-hover:bg-[#E1306C]'
      });
    }

    if (EXTRA_CONTACT_URL) {
      entries.push({
        id: 'extra',
        href: EXTRA_CONTACT_URL,
        label: EXTRA_CONTACT_LABEL || t('contact.extraLabel'),
        description: EXTRA_CONTACT_DESCRIPTION || t('contact.extraDescription'),
        icon: Mail,
        hoverClass: 'hover:border-brand-300 hover:text-brand-600 dark:hover:border-brand-500 dark:hover:text-brand-200',
        iconClass:
          'bg-brand-500/10 text-brand-600 group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/20 dark:text-brand-200 dark:group-hover:bg-brand-500'
      });
    }

    return entries;
  }, [t]);

  const uncategorizedLabel = t('catalog.uncategorized');

  const handleIncrement = useCallback(
    (product) => {
      setCart((prev) => {
        const next = { ...prev };
        const entry = next[product.id] ?? {
          id: product.id,
          name: product.name,
          highlight: product.highlight,
          price: product.price,
          category: activeCategory?.title ?? uncategorizedLabel,
          qty: 0
        };
        entry.name = product.name;
        entry.highlight = product.highlight;
        entry.price = product.price;
        entry.category = activeCategory?.title ?? entry.category ?? uncategorizedLabel;
        entry.qty = Math.min(MAX_QTY, entry.qty + 1);
        next[product.id] = entry;
        return next;
      });
    },
    [activeCategory?.title, uncategorizedLabel]
  );

  const handleDecrement = useCallback((product) => {
    setCart((prev) => {
      if (!prev[product.id]) return prev;
      const next = { ...prev };
      const entry = { ...next[product.id] };
      entry.qty -= 1;
      if (entry.qty <= 0) {
        delete next[product.id];
      } else {
        next[product.id] = entry;
      }
      return next;
    });
  }, []);

  const handleRemove = useCallback((productId) => {
    setCart((prev) => {
      if (!prev[productId]) return prev;
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const handleClear = useCallback(() => {
    setCart({});
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-4 z-50 px-3 sm:px-4">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 rounded-full border border-white/40 bg-white/70 px-4 py-2.5 shadow-xl shadow-slate-900/10 backdrop-blur-xl supports-[backdrop-filter]:bg-white/45 supports-[backdrop-filter]:backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/60 md:flex-nowrap">
          <motion.a
            href="#hero"
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3">
              <AnimatedLogo className="h-12 w-12 drop-shadow-[0_12px_20px_rgba(15,23,42,0.18)]" animated={false} />
              <div className="leading-tight">
                <span className="text-sm font-semibold uppercase tracking-[0.4em] text-brand-600 dark:text-brand-300">
                  VIJOShop
                </span>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('tagline.subtitle')}</p>
              </div>
            </div>
          </motion.a>
          <div className="hidden flex-1 items-center justify-end gap-4 md:flex">
            <div className="flex flex-1 items-center justify-between gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <nav className="flex items-center gap-6">
                <a href="#categories" className="transition hover:text-brand-500">{t('nav.categories')}</a>
                <a href="#featured" className="transition hover:text-brand-500">{t('nav.featured')}</a>
                <a href="#contact" className="transition hover:text-brand-500">{t('nav.contact')}</a>
              </nav>
              <LanguageSwitcher className="shrink-0" />
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                onMouseMove={setGlowPosition}
                onMouseLeave={clearGlowPosition}
                className="group relative hidden overflow-hidden rounded-full border border-white/60 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-900 shadow-lg shadow-brand-500/30 backdrop-blur transition hover:border-brand-200 md:inline-flex dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
              >
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(242, 182, 60, 0.6), rgba(242, 182, 60, 0.1) 65%)' }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  {t('buttons.connect')}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </motion.a>
            </div>
          </div>
        </div>
        <nav className="mx-auto mt-3 flex w-full max-w-6xl items-center gap-3 rounded-full border border-white/30 bg-white/60 px-4 py-2 text-xs font-semibold text-slate-600 shadow-md shadow-slate-900/10 backdrop-blur md:hidden supports-[backdrop-filter]:bg-white/45 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
          <div className="flex flex-1 items-center gap-3 overflow-x-auto">
            <a href="#categories" className="whitespace-nowrap transition hover:text-brand-500">{t('nav.categories')}</a>
            <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true"></span>
            <a href="#featured" className="whitespace-nowrap transition hover:text-brand-500">{t('nav.featured')}</a>
            <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true"></span>
            <a href="#contact" className="whitespace-nowrap transition hover:text-brand-500">{t('nav.contact')}</a>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle variant="icon" className="shrink-0" />
            <LanguageSwitcher variant="mobile" className="shrink-0" />
          </div>
        </nav>
      </header>

      <section
        id="hero"
        className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 pb-16 pt-20 scroll-mt-28 sm:px-6 sm:scroll-mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center"
      >
        <div className="relative z-10 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-600 dark:border-brand-500/40 dark:bg-brand-500/10 dark:text-brand-300"
          >
            {t('hero.badge')}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl md:text-[3.6rem] md:leading-[1.05] dark:text-white"
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {t('hero.subtitle')}
          </motion.p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#categories"
              onMouseMove={setGlowPosition}
              onMouseLeave={clearGlowPosition}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/70 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-brand-500/25 backdrop-blur transition hover:border-brand-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: 'radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(242, 182, 60, 0.55), rgba(242, 182, 60, 0.12) 65%)' }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {t('buttons.exploreCategories')}
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-300"
              href="#featured"
            >
              {t('buttons.viewFeatured')}
            </motion.a>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/40 bg-white/45 p-7 shadow-2xl shadow-brand-500/15 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/30 dark:border-white/10 dark:bg-slate-900/55"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/25 via-purple-500/20 to-blue-500/20 blur-2xl" aria-hidden="true" />
          <div className="relative space-y-6 text-sm text-slate-600 dark:text-slate-200">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-700 backdrop-blur md:text-[11px] dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                {t('hero.previewBadge')}
              </span>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{t('hero.previewTitle')}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {t('hero.previewSubtitle')}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/50 bg-white/50 p-4 text-xs font-medium text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <p className="text-[11px] uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">{t('hero.previewLabels.featured')}</p>
                <p className="mt-2 text-lg font-semibold">{t('hero.previewHighlights.featured')}</p>
              </div>
              <div className="rounded-2xl border border-white/50 bg-white/50 p-4 text-xs font-medium text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                <p className="text-[11px] uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">{t('hero.previewLabels.delivery')}</p>
                <p className="mt-2 text-lg font-semibold">{t('hero.previewHighlights.delivery')}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/40 bg-white/40 p-4 text-xs text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <p>{t('hero.previewDescription')}</p>
            </div>
          </div>
        </motion.div>
      </section>

      <main className="mx-auto w-full max-w-6xl px-4 pb-28 sm:px-6">
        <div className={`grid gap-10 ${hasCartItems ? 'lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]' : ''}`}>
          <div className="space-y-12">
            <section id="categories" className="space-y-6 scroll-mt-28 sm:scroll-mt-32">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{t('catalog.featuredCategories')}</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map((category, index) => {
                  const isActive = index === activeCategoryIndex;
                  return (
                    <motion.button
                      key={category.id}
                      onClick={() => setActiveCategoryIndex(index)}
                      whileHover={{ y: -2 }}
                      className={`group relative overflow-hidden rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'border-brand-400 bg-brand-50 text-brand-700 shadow-brand-500/20 dark:border-brand-500/70 dark:bg-brand-500/10 dark:text-brand-200'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-300'
                      }`}
                    >
                      <span className="mr-2 text-lg">{category.icon}</span>
                      {category.title}
                      {isActive && (
                        <motion.span
                          layoutId="category-pill-glow"
                          className="absolute inset-0 -z-10"
                          style={{ background: category.accent }}
                          transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </section>

            <AnimatePresence mode="wait">
              <motion.section
                key={activeCategory?.id || 'fallback'}
                id="featured"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="space-y-8 scroll-mt-28 sm:scroll-mt-32"
              >
                <ProductCarousel
                  category={activeCategory}
                  activeIndex={activeCategoryIndex}
                  cart={cart}
                  onIncrement={handleIncrement}
                  onDecrement={handleDecrement}
                  onRemove={handleRemove}
                  hasCartItems={hasCartItems}
                />
              </motion.section>
            </AnimatePresence>

            <section id="contact" className="space-y-6 scroll-mt-28 sm:scroll-mt-32">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{t('contact.title')}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {t('contact.subtitle')}
                </p>
              </div>
              {contactEntries.length > 0 && (
                <div
                  className={`grid gap-4 ${contactEntries.length >= 2 ? 'md:grid-cols-2' : ''} ${
                    contactEntries.length >= 3 ? 'lg:grid-cols-3' : ''
                  }`}
                >
                  {contactEntries.map((entry) => {
                    const Icon = entry.icon;
                    return (
                      <a
                        key={entry.id}
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-4 rounded-3xl border border-white/40 bg-white/60 p-5 text-sm text-slate-600 shadow-lg shadow-slate-900/10 transition dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300 ${entry.hoverClass}`}
                      >
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-full transition ${entry.iconClass}`}
                        >
                          <Icon className="h-6 w-6" />
                        </span>
                        <div className="space-y-1">
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{entry.label}</p>
                          {entry.description && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">{entry.description}</p>
                          )}
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {hasCartItems && (
            <CartPanel
              cart={cart}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onRemove={handleRemove}
              onClear={handleClear}
            />
          )}
        </div>
      </main>

      <footer className="relative mt-10 border-t border-white/30 bg-white/70 py-12 text-sm text-slate-600 backdrop-blur-xl supports-[backdrop-filter]:bg-white/45 dark:border-white/10 dark:bg-slate-900/65 dark:text-slate-400">
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-brand-100/60 via-transparent to-brand-200/40 opacity-80 dark:from-brand-500/10 dark:to-brand-500/5" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:grid-cols-[minmax(0,2fr)_repeat(2,minmax(0,1fr))]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AnimatedLogo className="h-16 w-16 drop-shadow-[0_16px_26px_rgba(15,23,42,0.22)]" />
              <div className="leading-tight">
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-brand-600 dark:text-brand-200">VIJOShop</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t('tagline.footer')}</p>
              </div>
            </div>
            <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
              {t('footer.brandDescription')}
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">
              <span className="rounded-full border border-brand-200/60 bg-brand-100/40 px-3 py-1 dark:border-brand-500/40 dark:bg-brand-500/10">{t('tagline.highlight')}</span>
              <span className="rounded-full border border-brand-200/60 bg-brand-100/40 px-3 py-1 dark:border-brand-500/40 dark:bg-brand-500/10">{t('tagline.animation')}</span>
              <span className="rounded-full border border-brand-200/60 bg-brand-100/40 px-3 py-1 dark:border-brand-500/40 dark:bg-brand-500/10">{t('tagline.pwa')}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{t('footer.explore')}</p>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="#categories" className="transition hover:text-brand-600">{t('nav.categories')}</a>
              <a href="#featured" className="transition hover:text-brand-600">{t('nav.featured')}</a>
              <a href="#contact" className="transition hover:text-brand-600">{t('nav.contact')}</a>
            </nav>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{t('footer.contact')}</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={INSTAGRAM_URL || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-brand-600">
                  <Instagram className="h-4 w-4" />
                  {t('contact.instagramLabel')}
                </a>
              </li>
              {contactEntries.find((entry) => entry.id === 'whatsapp') && (
                <li>
                  <a href={contactEntries.find((entry) => entry.id === 'whatsapp')?.href || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-brand-600">
                    <MessageCircle className="h-4 w-4" />
                    {t('contact.whatsappLabel')}
                  </a>
                </li>
              )}
              {contactEntries.find((entry) => entry.id === 'extra') && (
                <li>
                  <a href={contactEntries.find((entry) => entry.id === 'extra')?.href || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-brand-600">
                    <Mail className="h-4 w-4" />
                    {EXTRA_CONTACT_LABEL || t('contact.extraLabel')}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-xs text-slate-500 sm:flex-row sm:justify-between sm:text-left dark:text-slate-400">
          <span>© {new Date().getFullYear()} VIJOShop. {t('footer.rights')}</span>
          <span className="opacity-80">{t('footer.updates')}</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
