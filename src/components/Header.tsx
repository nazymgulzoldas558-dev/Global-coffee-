import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Lang, PageView, UI_DICT } from '../data/coffeeData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  page: PageView;
  lang: Lang;
  cartCount: number;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onLangChange: (lang: Lang) => void;
  onOpenCart: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'kk', label: 'ҚАЗ' },
  { code: 'ru', label: 'РУС' },
  { code: 'en', label: 'ENG' },
];

export function Header({
  page,
  lang,
  cartCount,
  onNavigate,
  onLangChange,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_DICT[lang];

  const handleNav = (target: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(target, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFB471]/25 bg-[#0B0806]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home', 'hero')}
          className="inline-flex shrink-0 items-center gap-3 text-left whitespace-nowrap cursor-pointer"
        >
          <BrandMark size={40} />
          <span className="font-[family-name:var(--font-display)] text-[15px] font-extrabold tracking-[0.06em] text-[#F7EFE4]">
            GLOBAL COFFEE
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          <button
            type="button"
            onClick={() => handleNav('home', 'hero')}
            className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              page === 'home' ? 'text-[#DFB471]' : 'text-[#C4B3A0] hover:text-[#F7EFE4]'
            }`}
          >
            {t.nav_home}
            {page === 'home' && (
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#DFB471]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleNav('menu')}
            className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              page === 'menu' ? 'text-[#DFB471]' : 'text-[#C4B3A0] hover:text-[#F7EFE4]'
            }`}
          >
            {t.nav_menu}
            {page === 'menu' && (
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#DFB471]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'about')}
            className="py-2 text-sm font-semibold text-[#C4B3A0] hover:text-[#F7EFE4] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t.nav_about}
          </button>
          <button
            type="button"
            onClick={() => handleNav('reviews')}
            className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              page === 'reviews' ? 'text-[#DFB471]' : 'text-[#C4B3A0] hover:text-[#F7EFE4]'
            }`}
          >
            {t.nav_reviews}
            {page === 'reviews' && (
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#DFB471]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => handleNav(page, 'footer')}
            className="py-2 text-sm font-semibold text-[#C4B3A0] hover:text-[#F7EFE4] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {t.nav_contacts}
          </button>
        </nav>

        {/* Zone 3: Language + Primary Order CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <div
            className="hidden sm:inline-flex items-center rounded-full border border-[#DFB471]/30 bg-[#19120D]/90 p-1"
            role="group"
            aria-label="Language"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLangChange(opt.code)}
                className={`min-h-[32px] rounded-full px-2.5 text-[11px] font-bold tracking-[0.04em] whitespace-nowrap transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#DFB471] text-[#140E0A]'
                    : 'text-[#C4B3A0] hover:text-[#F7EFE4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-4 sm:px-5 text-[13px] font-bold text-[#140E0A] whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(223,180,113,0.2)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{t.cta_order}</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#140E0A] px-1.5 text-[11px] font-extrabold text-[#F0CA86] tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#DFB471]/30 bg-[#19120D] text-[#DFB471] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DFB471]/20 bg-[#0F0B08] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {[
              { label: t.nav_home, target: 'home' as PageView, section: 'hero', active: page === 'home' },
              { label: t.nav_menu, target: 'menu' as PageView, section: undefined, active: page === 'menu' },
              { label: t.nav_about, target: 'home' as PageView, section: 'about', active: false },
              { label: t.nav_reviews, target: 'reviews' as PageView, section: undefined, active: page === 'reviews' },
              { label: t.nav_contacts, target: page, section: 'footer', active: false },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.target, item.section)}
                className={`flex min-h-[44px] items-center rounded-xl px-4 text-left text-sm font-semibold transition-colors cursor-pointer ${
                  item.active
                    ? 'bg-[#DFB471]/15 text-[#F0CA86]'
                    : 'text-[#C4B3A0] hover:bg-[#19120D] hover:text-[#F7EFE4]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-[#DFB471]/15 pt-4 sm:hidden">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLangChange(opt.code)}
                className={`min-h-[40px] flex-1 rounded-full text-xs font-bold tracking-[0.04em] transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#DFB471] text-[#140E0A]'
                    : 'border border-[#DFB471]/25 bg-[#19120D] text-[#C4B3A0]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
