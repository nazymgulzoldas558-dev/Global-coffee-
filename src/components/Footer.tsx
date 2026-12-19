import { ArrowRight, Instagram, Smartphone } from 'lucide-react';
import { GOOGLE_PLAY_URL, INSTAGRAM_URL, Lang, UI_DICT } from '../data/coffeeData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  lang: Lang;
  onOrderClick: () => void;
}

export function Footer({ lang, onOrderClick }: FooterProps) {
  const t = UI_DICT[lang];

  return (
    <footer id="footer" className="mt-16 border-t border-[#DFB471]/25 bg-[#090604] pt-10">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-8 pb-8 md:grid-cols-[1.2fr_1fr_auto]">
          <div className="flex items-center gap-3.5">
            <BrandMark size={48} />
            <div>
              <div className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-[0.05em] text-[#F7EFE4]">
                GLOBAL COFFEE
              </div>
              <div className="font-[family-name:var(--font-script)] text-[24px] leading-tight text-[#DFB471]">
                {t.hero_script}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-xs text-[#C4B3A0]">
              <span className="font-semibold text-[#F7EFE4]">{t.footer_hours_label}</span>
              <span className="mx-2 text-[#DFB471]/60" aria-hidden="true">·</span>
              <span className="tabular-nums">{t.footer_hours_val}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFB471]/30 bg-[#19120D] px-4 text-[13px] font-semibold text-[#F7EFE4] transition-colors hover:border-[#DFB471] hover:bg-[#221811] hover:text-[#F0CA86]"
              >
                <Instagram className="h-4 w-4 text-[#DFB471]" />
                <span>@global_coffee_kz</span>
              </a>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFB471]/30 bg-[#19120D] px-4 text-[13px] font-semibold text-[#F7EFE4] transition-colors hover:border-[#DFB471] hover:bg-[#221811] hover:text-[#F0CA86]"
              >
                <Smartphone className="h-4 w-4 text-[#DFB471]" />
                <span>Google Play</span>
              </a>
            </div>
          </div>

          <div className="flex md:justify-end">
            <button
              type="button"
              onClick={onOrderClick}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#F0CA86] to-[#DFB471] px-6 text-sm font-bold text-[#140E0A] whitespace-nowrap shadow-[0_8px_24px_rgba(223,180,113,0.2)] transition-transform duration-150 hover:-translate-y-px hover:brightness-105 cursor-pointer"
            >
              <span>{t.footer_cta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="border-t border-[#DFB471]/15 py-5 text-center text-xs text-[#C4B3A0]">
          {t.footer_copy}
        </div>
      </div>
      <div className="ornament-strip" aria-hidden="true" />
    </footer>
  );
}
