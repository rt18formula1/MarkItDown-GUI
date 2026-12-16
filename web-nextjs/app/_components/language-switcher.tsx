'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  LANGUAGES,
  LANGUAGE_PREFERENCE_KEY,
  languageByCode,
  languageHref,
  matchBrowserLanguage,
  type Lang,
} from '../_lib/languages';

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a13.5 13.5 0 0 1 0 18" />
      <path d="M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/**
 * Language dropdown: a box showing the current language (globe icon +
 * native name + chevron) that opens a scrollable listbox of every
 * supported language, generated from LANGUAGES in _lib/languages.ts.
 *
 * The current language always comes from the URL (the `lang` prop).
 * With `autoRedirect` (header instance only), a first visit to the root
 * (Japanese top page) with no saved preference is redirected client-side
 * to the browser language's top page when it is supported. Deep links
 * (any other path, or a #anchor) never redirect, and a manually chosen
 * language is saved to localStorage, after which no redirect happens.
 */
export default function LanguageSwitcher({
  lang,
  placement = 'bottom',
  autoRedirect = false,
}: {
  lang: Lang;
  placement?: 'bottom' | 'top';
  autoRedirect?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const currentIndex = Math.max(
    0,
    LANGUAGES.findIndex((language) => language.code === lang)
  );
  const [activeIndex, setActiveIndex] = useState(currentIndex);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const focusOnOpenRef = useRef(false);
  const listboxId = useId().replace(/:/g, '');
  const current = languageByCode(lang);

  // First-visit browser-language redirect, root page only.
  useEffect(() => {
    if (!autoRedirect || lang !== 'ja') return;
    if (window.location.pathname !== '/' || window.location.hash) return;
    try {
      const saved = window.localStorage.getItem(LANGUAGE_PREFERENCE_KEY);
      if (saved && LANGUAGES.some((language) => language.code === saved)) {
        return;
      }
    } catch {
      // Storage unavailable: fall through to browser-language detection.
    }
    const detected = matchBrowserLanguage(
      navigator.languages?.length ? navigator.languages : [navigator.language]
    );
    if (detected && detected !== 'ja') {
      window.location.replace(languageHref(detected));
    }
  }, [autoRedirect, lang]);

  // Close on outside pointer down.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  // When opened from the keyboard, move focus to the current language
  // and scroll it into view inside the menu.
  useEffect(() => {
    if (!open || !focusOnOpenRef.current) return;
    focusOnOpenRef.current = false;
    const option = optionRefs.current[activeIndex];
    option?.focus({ preventScroll: true });
    option?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIndex]);

  const openMenu = (focusOption: boolean) => {
    setActiveIndex(currentIndex);
    focusOnOpenRef.current = focusOption;
    setOpen(true);
  };

  const closeMenu = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  const focusOption = (index: number) => {
    const next = (index + LANGUAGES.length) % LANGUAGES.length;
    setActiveIndex(next);
    const option = optionRefs.current[next];
    option?.focus({ preventScroll: true });
    option?.scrollIntoView({ block: 'nearest' });
  };

  const savePreference = (code: Lang) => {
    try {
      window.localStorage.setItem(LANGUAGE_PREFERENCE_KEY, code);
    } catch {
      // Storage unavailable: navigation still proceeds.
    }
  };

  const onButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (open) {
        focusOption(activeIndex + (event.key === 'ArrowDown' ? 1 : -1));
      } else {
        openMenu(true);
      }
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      closeMenu(false);
    }
  };

  const onOptionKeyDown = (
    event: KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusOption(index + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusOption(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusOption(0);
        break;
      case 'End':
        event.preventDefault();
        focusOption(LANGUAGES.length - 1);
        break;
      case 'Escape':
        event.preventDefault();
        closeMenu(true);
        break;
      case 'Tab':
        setOpen(false);
        break;
      case ' ':
        // Anchors activate on Enter natively; make Space work too.
        event.preventDefault();
        event.currentTarget.click();
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`Language / 言語: ${current.nativeName}`}
        onClick={(event) => {
          if (open) {
            closeMenu(false);
          } else {
            // detail === 0 means keyboard activation (Enter/Space).
            openMenu(event.detail === 0);
          }
        }}
        onKeyDown={onButtonKeyDown}
        className="inline-flex min-h-11 max-w-40 items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-100 hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50"
      >
        <GlobeIcon className="h-4.5 w-4.5 shrink-0 text-stone-500" />
        <span lang={current.hrefLang} className="truncate">
          {current.nativeName}
        </span>
        <ChevronIcon
          className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        hidden={!open}
        className={`absolute end-0 z-50 w-60 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl shadow-stone-900/10 ${
          placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
        }`}
      >
        <div
          aria-hidden="true"
          className="px-4 pt-3 pb-1 text-xs font-medium tracking-wide text-stone-400"
        >
          Language / 言語
        </div>
        <ul
          role="listbox"
          id={listboxId}
          aria-label="Language / 言語"
          className="max-h-[min(22rem,65vh)] overflow-y-auto overscroll-contain p-1.5"
        >
          {LANGUAGES.map((language, index) => {
            const isCurrent = language.code === lang;
            return (
              <li key={language.code} role="none">
                <a
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  role="option"
                  id={`${listboxId}-option-${language.code}`}
                  aria-selected={isCurrent}
                  href={languageHref(language.code)}
                  hrefLang={language.hrefLang}
                  lang={language.hrefLang}
                  tabIndex={open && index === activeIndex ? 0 : -1}
                  onClick={() => savePreference(language.code)}
                  onKeyDown={(event) => onOptionKeyDown(event, index)}
                  className={`flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-stone-100 focus:bg-amber-50 focus:text-stone-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500 ${
                    isCurrent
                      ? 'bg-stone-100 font-semibold text-stone-900'
                      : 'text-stone-700'
                  }`}
                >
                  <span dir="auto" className="truncate">
                    {language.nativeName}
                  </span>
                  <span className="flex w-4 shrink-0 justify-center text-amber-600">
                    {isCurrent && <CheckIcon className="h-4 w-4" />}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
